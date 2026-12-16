/**
 * Nueva factura: tarjeta «Ítems» + tarjeta «Resumen de la factura», con moneda de referencia BCV opcional.
 *
 * - Arranca SIEMPRE en bolívares: «Precio unitario (Bs.)», «Monto (Bs.)», totales en Bs. y sin leyendas de divisa.
 * - En la cabecera de «Ítems» el selector «Moneda» permite, de forma opcional, cargar los precios en USD, EUR,
 *   CNY, TRY o RUB a la tasa BCV del día; al lado aparece «Tasa BCV del día: 939,3233 Bs./USD».
 * - Con divisa: cada monto muestra «≈ X Bs.»; el resumen muestra cada ítem en la divisa y en Bs.; el total a pagar
 *   prevalece en Bs. con el total referencial en la divisa y la tasa debajo.
 * - El resumen desglosa base e IVA por ítem y los subtotales por alícuota (Exento, 8 %, 16 %, 16 % + 15 % adicional).
 * - Sin el símbolo de dólar en ningún texto: solo códigos ISO y «Bs.».
 *
 * Stack del portal: React 19 + MUI v7 (tema con tipografía Georama). En el repo `snt-design`, reemplazar
 * `Card`, `MoneyField` y `AliquotSelector` por SectionCard, el campo de monto y el selector de IVA existentes.
 * La lógica (tasas, conversiones exactas, IVA, leyenda) vive en ./bcvCurrency.ts y tiene pruebas.
 */
import { useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { Box, Button, IconButton, MenuItem, TextField, ToggleButton, ToggleButtonGroup } from '@mui/material';
import AddRounded from '@mui/icons-material/AddRounded';
import DeleteOutlineRounded from '@mui/icons-material/DeleteOutlineRounded';
import {
  ALIQUOT_LABEL, CURRENCY_OPTIONS, DEFAULT_CURRENCY, foreignReference, formatAmount, formatMoney, isForeign,
  legalLegend, parseAmount, priceFromForeign, rateBadge, rateOf, repriceItems, subtotalsByAliquot, summarizeItem,
} from './bcvCurrency';
import type { Aliquot, DraftItem, ForeignCurrency, ForeignReference, InvoiceCurrency } from './bcvCurrency';

/* Colores institucionales del portal (tokens de facturación). */
const C = {
  primary: '#1A1F53',
  info: '#3158B8',
  infoBg: '#EEF3FF',
  gold: '#FFC60A',
  border: '#E3E6EF',
  subtle: 'rgb(241 242 249 / 0.8)',
  muted: '#687087',
  danger: '#C12037',
  brand900: '#24285A',
} as const;

export type Rates = Partial<Record<ForeignCurrency, string>>;

/* ------------------------------------------------------------------ */
/* Piezas de interfaz                                                  */
/* ------------------------------------------------------------------ */

function Card({ title, subtitle, action, children, padding = '20px' }: {
  title: string; subtitle?: string; action?: ReactNode; children: ReactNode; padding?: string;
}) {
  return (
    <Box component="section" aria-label={title}
      sx={{ overflow: 'hidden', borderRadius: '16px', bgcolor: 'common.white', border: `1px solid ${C.border}`, boxShadow: '0 1px 2px rgb(16 21 79 / 0.06)' }}>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: 2, px: '20px', py: '14px', borderBottom: `1px solid ${C.border}`, bgcolor: C.subtle }}>
        <Box sx={{ flex: action ? '1 1 260px' : 1, minWidth: 0 }}>
          <Box component="h2" sx={{ m: 0, fontSize: 16, lineHeight: '24px', fontWeight: 600, color: C.brand900 }}>{title}</Box>
          {subtitle && <Box sx={{ mt: '2px', fontSize: 13, lineHeight: '20px', color: 'text.secondary' }}>{subtitle}</Box>}
        </Box>
        {action}
      </Box>
      <Box sx={{ p: padding }}>{children}</Box>
    </Box>
  );
}

/** Campo de monto: acepta "1.234,56"; al salir del campo lo deja con formato venezolano. */
function MoneyField({ label, value, onChange, ariaLabel }: {
  label: string; value: string; onChange: (v: string) => void; ariaLabel: string;
}) {
  return (
    <TextField size="small" fullWidth label={label} value={value} placeholder="0,00"
      onChange={e => onChange(e.target.value.replace(/[^\d.,]/g, ''))}
      onBlur={() => value.trim() && onChange(formatAmount(parseAmount(value)))}
      slotProps={{ htmlInput: { inputMode: 'decimal', 'aria-label': ariaLabel, style: { textAlign: 'right' } } }} />
  );
}

const ALIQUOT_OPTIONS: { value: Aliquot; label: string }[] = [
  { value: 'A', label: '16 % + 15 %' },
  { value: 'G', label: '16 %' },
  { value: 'R', label: '8 %' },
  { value: 'E', label: 'Exento' },
];

function AliquotSelector({ value, onChange, label }: { value: Aliquot; onChange: (a: Aliquot) => void; label: string }) {
  return (
    <ToggleButtonGroup exclusive size="small" value={value} aria-label={label}
      onChange={(_, v: Aliquot | null) => v && onChange(v)}
      sx={{ flexWrap: 'wrap', '& .MuiToggleButton-root': { textTransform: 'none', fontFamily: 'inherit', px: 1.5, fontWeight: 600 } }}>
      {ALIQUOT_OPTIONS.map(o => <ToggleButton key={o.value} value={o.value}>{o.label}</ToggleButton>)}
    </ToggleButtonGroup>
  );
}

/** Selector opcional en la cabecera de «Ítems» + badge de la tasa BCV (solo con divisa). */
export function CurrencySelector({ value, onChange, rates }: {
  value: InvoiceCurrency; onChange: (c: InvoiceCurrency) => void; rates?: Rates;
}) {
  // Siempre en su propia fila, debajo del subtítulo y alineado a la izquierda (también con Bs.).
  return (
    <Box sx={{ display: 'flex', flexBasis: '100%', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'flex-start', gap: 1 }}>
      <TextField select size="small" label="Moneda" value={value}
        onChange={e => onChange(e.target.value as InvoiceCurrency)}
        sx={{ minWidth: 190, bgcolor: 'common.white' }}
        slotProps={{ htmlInput: { 'aria-label': 'Moneda de referencia para cargar los precios' } }}>
        {CURRENCY_OPTIONS.map(o => <MenuItem key={o.code} value={o.code}>{o.label}</MenuItem>)}
      </TextField>
      {isForeign(value) && (
        <Box role="status" data-testid="bcv-rate-badge"
          sx={{ px: 1.25, py: 0.5, borderRadius: 999, bgcolor: C.infoBg, color: C.info, fontSize: 12, fontWeight: 700, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}>
          {rateBadge(value, rateOf(value, rates))}
        </Box>
      )}
    </Box>
  );
}

/* ------------------------------------------------------------------ */
/* Tarjeta «Ítems»                                                     */
/* ------------------------------------------------------------------ */

export function InvoiceItemsCard({ items, currency, rates, onItemChange, onAdd, onRemove, onCurrencyChange }: {
  items: DraftItem[];
  currency: InvoiceCurrency;
  rates?: Rates;
  onItemChange: (key: number, patch: Partial<DraftItem>) => void;
  onAdd: () => void;
  onRemove: (key: number) => void;
  onCurrencyChange: (c: InvoiceCurrency) => void;
}) {
  const foreign = isForeign(currency) ? currency : null;
  const unit = foreign ?? 'Bs.';
  return (
    <Card title="Ítems" subtitle="Escribe el precio sin IVA: el IVA se suma al final y el resumen muestra el total a pagar."
      action={<CurrencySelector value={currency} onChange={onCurrencyChange} rates={rates} />}>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
        {foreign && (
          <Box role="note" sx={{ p: '10px 14px', borderRadius: '10px', bgcolor: C.infoBg, fontSize: 13, color: C.brand900 }}>
            Cargas los precios en {foreign} solo como referencia. La factura se emite en bolívares: cada precio se
            convierte a la tasa BCV y ese monto en Bs. es el que queda en el documento.
          </Box>
        )}
        {items.map((item, ix) => {
          const n = ix + 1;
          const s = summarizeItem(item, currency);
          return (
            <Box key={item.key} role="group" aria-label={`Ítem ${n}`} sx={{ p: '14px 16px', borderRadius: '12px', border: `1px solid ${C.border}` }}>
              <Box sx={{ display: 'flex', gap: 1, alignItems: 'flex-end' }}>
                <TextField size="small" fullWidth label={`Ítem ${n} · Descripción del bien o servicio`} value={item.descripcion}
                  onChange={e => onItemChange(item.key, { descripcion: e.target.value.slice(0, 250) })} />
                <IconButton aria-label={`Eliminar el ítem ${n}`} disabled={items.length === 1} onClick={() => onRemove(item.key)} sx={{ color: C.danger }}>
                  <DeleteOutlineRounded fontSize="small" />
                </IconButton>
              </Box>
              <Box sx={{ mt: 1.5, display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '120px 180px 1fr' }, gap: 1.5, alignItems: 'center' }}>
                <TextField size="small" label="Cantidad" value={item.cantidad}
                  onChange={e => onItemChange(item.key, { cantidad: e.target.value.replace(/[^\d,]/g, '') })}
                  slotProps={{ htmlInput: { inputMode: 'decimal', 'aria-label': `Cantidad del ítem ${n}`, style: { textAlign: 'center' } } }} />
                {foreign ? (
                  <MoneyField label={`Precio unitario (${foreign})`} ariaLabel={`Precio unitario del ítem ${n} en ${foreign}`}
                    value={item.precioDivisa ?? ''}
                    onChange={v => onItemChange(item.key, priceFromForeign(v, foreign, rateOf(foreign, rates)))} />
                ) : (
                  <MoneyField label="Precio unitario (Bs.)" ariaLabel={`Precio unitario del ítem ${n}`}
                    value={item.precio} onChange={v => onItemChange(item.key, { precio: v })} />
                )}
                <Box sx={{ textAlign: 'right' }}>
                  <Box sx={{ fontSize: 12, color: 'text.secondary' }}>{`Monto (${unit})`}</Box>
                  <Box data-testid={`item-amount-${n}`} sx={{ fontSize: 17, fontWeight: 700, color: C.info, fontVariantNumeric: 'tabular-nums' }}>
                    {formatAmount(foreign ? s.amountForeign ?? 0n : s.amountBs)}
                  </Box>
                  {foreign && (
                    <Box data-testid={`item-amount-bs-${n}`} sx={{ fontSize: 12, color: 'text.secondary', fontVariantNumeric: 'tabular-nums' }}>
                      ≈ {formatAmount(s.amountBs)} Bs.
                    </Box>
                  )}
                </Box>
              </Box>
              <Box sx={{ mt: 1.5 }}>
                <Box sx={{ fontSize: 12, fontWeight: 600, color: 'text.secondary', mb: 0.75 }}>IVA</Box>
                <AliquotSelector value={item.alicuota} label={`Alícuota del IVA del ítem ${n}`} onChange={a => onItemChange(item.key, { alicuota: a })} />
              </Box>
            </Box>
          );
        })}
        <Button variant="outlined" color="secondary" startIcon={<AddRounded fontSize="small" />} onClick={onAdd}>Otro producto</Button>
      </Box>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* Tarjeta «Resumen de la factura»                                     */
/* ------------------------------------------------------------------ */

function Row({ label, value, strong, muted }: { label: ReactNode; value: ReactNode; strong?: boolean; muted?: boolean }) {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 1, fontSize: muted ? 12 : 14, fontWeight: strong ? 700 : muted ? 400 : 600, color: muted ? 'text.secondary' : C.brand900 }}>
      <span>{label}</span>
      <Box component="span" sx={{ fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }}>{value}</Box>
    </Box>
  );
}

export interface SummaryExtras {
  /** Promociones y regalos (rebajan el total a pagar, no la base ni el IVA), en céntimos. */
  promotions?: bigint;
  /** IGTF 3 % (solo contribuyentes especiales), en céntimos. */
  igtf?: bigint;
}

export function computeTotals(items: DraftItem[], currency: InvoiceCurrency, extras: SummaryExtras = {}, rates?: Rates) {
  const lines = items.map(i => summarizeItem(i, currency));
  const groups = subtotalsByAliquot(lines);
  const base = groups.reduce((s, g) => s + g.base, 0n);
  const vat = groups.reduce((s, g) => s + g.vat + g.additional, 0n);
  const promotions = extras.promotions ?? 0n;
  const igtf = extras.igtf ?? 0n;
  const totalBs = base + vat - (promotions > base + vat ? base + vat : promotions) + igtf;
  const reference: ForeignReference | null = isForeign(currency) ? foreignReference(totalBs, currency, rates) : null;
  return { lines, groups, base, vat, promotions, igtf, totalBs, reference };
}

export function InvoiceSummaryCard({ items, currency, rates, extras, totalLabel = 'Total a pagar' }: {
  items: DraftItem[]; currency: InvoiceCurrency; rates?: Rates; extras?: SummaryExtras; totalLabel?: string;
}) {
  const t = useMemo(() => computeTotals(items, currency, extras, rates), [items, currency, extras, rates]);
  const foreign = isForeign(currency) ? currency : null;
  const shareBase = t.totalBs > 0n ? Number((t.base * 10000n) / t.totalBs) / 100 : 0;
  const caption = ['Base imponible', 'I.V.A.', t.igtf > 0n ? 'IGTF' : null].filter(Boolean).join(' + ') + (t.promotions > 0n ? ' − promociones' : '');

  return (
    <Card title="Resumen de la factura" padding="16px">
      {/* Desglose por ítem: base imponible e IVA de cada línea */}
      <Box component="ol" aria-label="Ítems de la factura" sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        {t.lines.map((l, ix) => (
          <Box component="li" key={l.key} data-testid={`summary-item-${ix + 1}`} sx={{ pb: 1.25, borderBottom: `1px dashed ${C.border}`, fontSize: 12 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 1, fontWeight: 600, color: C.brand900 }}>
              <Box component="span" sx={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {l.cantidad.replace(/,0+$/, '')} × {l.descripcion || `Ítem ${ix + 1}`}
              </Box>
              <Box component="span" sx={{ textAlign: 'right', fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }}>
                {foreign ? formatMoney(l.amountForeign ?? 0n, foreign) : formatMoney(l.amountBs, 'BS')}
              </Box>
            </Box>
            {foreign && <Row muted label="Equivalente" value={`≈ ${formatMoney(l.amountBs, 'BS')}`} />}
            <Row muted label={l.aliquot === 'E' ? 'Monto exento' : 'Base imponible'} value={formatMoney(l.amountBs, 'BS')} />
            {l.aliquot === 'A' ? (
              <>
                <Row muted label="IVA 16 %" value={formatMoney(l.vat.vat, 'BS')} />
                <Row muted label="IVA 15 % adicional" value={formatMoney(l.vat.additional, 'BS')} />
              </>
            ) : l.aliquot !== 'E' && <Row muted label={`IVA ${l.aliquotLabel}`} value={formatMoney(l.vat.total, 'BS')} />}
          </Box>
        ))}
      </Box>

      {/* Subtotales agrupados por alícuota */}
      <Box sx={{ mt: 2, pt: 2, borderTop: `1px solid ${C.border}`, display: 'flex', flexDirection: 'column', gap: 1 }}>
        <Box sx={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', color: 'text.secondary' }}>Por alícuota</Box>
        {t.groups.map(g => g.aliquot === 'E'
          ? <Row key={g.aliquot} label="Monto exento" value={formatMoney(g.base, 'BS')} />
          : (
            <Box key={g.aliquot} sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
              <Row label={`Base imponible ${ALIQUOT_LABEL[g.aliquot]}`} value={formatMoney(g.base, 'BS')} />
              {g.aliquot === 'A' ? (
                <>
                  <Row label="I.V.A. 16 % (base adicional)" value={formatMoney(g.vat, 'BS')} />
                  <Row label="I.V.A. 15 % adicional" value={formatMoney(g.additional, 'BS')} />
                </>
              ) : <Row label={`I.V.A. ${ALIQUOT_LABEL[g.aliquot]}`} value={formatMoney(g.vat, 'BS')} />}
            </Box>
          ))}
        {t.promotions > 0n && <Row label="Promociones y regalos" value={formatMoney(-t.promotions, 'BS')} />}
        {t.igtf > 0n && <Row label="IGTF 3 %" value={formatMoney(t.igtf, 'BS')} />}
      </Box>

      {/* Total a pagar: prevalece en bolívares */}
      <Box sx={{ mt: 2, p: '14px', borderRadius: '12px', bgcolor: C.infoBg, border: `1px solid ${C.border}` }}>
        <Box sx={{ fontSize: 14, fontWeight: 700, color: C.brand900 }}>{totalLabel}</Box>
        <Box sx={{ fontSize: 12, color: 'text.secondary' }}>{caption}</Box>
        <Box data-testid="summary-total" sx={{ mt: '6px', fontSize: 24, fontWeight: 800, color: C.brand900, fontVariantNumeric: 'tabular-nums' }}>
          {formatMoney(t.totalBs, 'BS')}
        </Box>
        {t.reference && (
          <Box data-testid="summary-total-reference" sx={{ mt: 0.5, fontSize: 13, color: C.brand900, fontVariantNumeric: 'tabular-nums' }}>
            Referencial: <strong>{formatMoney(t.reference.totalDivisa, t.reference.codigo)}</strong>
            <Box sx={{ fontSize: 12, color: 'text.secondary' }}>{rateBadge(t.reference.codigo, rateOf(t.reference.codigo, rates))}</Box>
          </Box>
        )}
        <Box aria-hidden="true" sx={{ mt: 1, height: 8, borderRadius: 999, overflow: 'hidden', bgcolor: C.gold, display: 'flex' }}>
          <Box sx={{ width: `${Math.min(100, shareBase)}%`, bgcolor: C.info }} />
        </Box>
        <Box sx={{ mt: '6px', display: 'flex', gap: 2, fontSize: 11, color: 'text.secondary' }}>
          <Box component="span" sx={{ display: 'flex', alignItems: 'center', gap: '4px', '&::before': { content: '""', width: 7, height: 7, borderRadius: '50%', bgcolor: C.info } }}>Base imponible</Box>
          <Box component="span" sx={{ display: 'flex', alignItems: 'center', gap: '4px', '&::before': { content: '""', width: 7, height: 7, borderRadius: '50%', bgcolor: C.gold } }}>
            I.V.A.{t.igtf > 0n ? ' e IGTF' : ''}
          </Box>
        </Box>
      </Box>
      {t.reference && (
        <Box role="note" sx={{ mt: 1.5, fontSize: 11, lineHeight: 1.45, color: 'text.secondary' }}>
          Al emitirla, la factura queda en bolívares con este monto (no cambia aunque cambie la tasa) y lleva al pie:
          «{legalLegend(t.reference)}»
        </Box>
      )}
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* Paso «Ítems» de Nueva factura: las dos columnas                     */
/* ------------------------------------------------------------------ */

const emptyItem = (key: number): DraftItem => ({ key, descripcion: '', cantidad: '1', precio: '', alicuota: 'G' });

export interface InvoiceItemsValue { currency: InvoiceCurrency; items: DraftItem[] }

/**
 * Solicitud al backend: los precios viajan SIEMPRE en Bs.; la divisa va aparte, solo como referencia,
 * con su tasa BCV del día (4 decimales) y el total referencial congelado al emitir.
 */
export function toInvoiceRequest(value: InvoiceItemsValue, extras?: SummaryExtras, rates?: Rates) {
  const t = computeTotals(value.items, value.currency, extras, rates);
  return {
    items: value.items.map(i => ({
      descripcion: i.descripcion.trim(),
      cantidad: Number(i.cantidad.replace(',', '.')),
      precio: Number(parseAmount(i.precio)) / 100,
      alicuota: i.alicuota,
      ...(t.reference ? { precioDivisa: Number(parseAmount(i.precioDivisa ?? '')) / 100 } : {}),
    })),
    ...(t.reference
      ? { monedaReferencia: { codigo: t.reference.codigo, tasa: t.reference.tasa, totalDivisa: Number(t.reference.totalDivisa) / 100 } }
      : {}),
  };
}

export default function NewInvoiceItemsAndSummary({ rates, extras, defaultValue, onChange }: {
  rates?: Rates;
  extras?: SummaryExtras;
  defaultValue?: InvoiceItemsValue;
  onChange?: (v: InvoiceItemsValue) => void;
}) {
  const [value, setValue] = useState<InvoiceItemsValue>(() => defaultValue ?? { currency: DEFAULT_CURRENCY, items: [emptyItem(1)] });
  const update = (fn: (v: InvoiceItemsValue) => InvoiceItemsValue) => setValue(v => { const next = fn(v); onChange?.(next); return next; });

  return (
    <Box sx={{ fontFamily: 'Georama, system-ui, sans-serif', display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1fr) 300px' }, gap: 2.5, alignItems: 'start' }}>
      <InvoiceItemsCard
        items={value.items}
        currency={value.currency}
        rates={rates}
        onCurrencyChange={c => update(v => ({ currency: c, items: repriceItems(v.items, c, rates) }))}
        onItemChange={(key, patch) => update(v => ({ ...v, items: v.items.map(i => (i.key === key ? { ...i, ...patch } : i)) }))}
        onAdd={() => update(v => ({ ...v, items: [...v.items, emptyItem(Math.max(0, ...v.items.map(i => i.key)) + 1)] }))}
        onRemove={key => update(v => ({ ...v, items: v.items.filter(i => i.key !== key) }))}
      />
      <Box sx={{ position: { md: 'sticky' }, top: { md: 16 } }}>
        <InvoiceSummaryCard items={value.items} currency={value.currency} rates={rates} extras={extras} />
      </Box>
    </Box>
  );
}
