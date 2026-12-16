/* =============================================================================
 * PROTOTIPO · Nota de crédito (reglas de emisión, cantidades devueltas,
 * control de saldo por base imponible, alícuota adicional desglosada, IGTF).
 *
 * Este fragmento reemplaza el componente `Pr` del chunk DocumentsRoute-D1lkfvub.js
 * para la NOTA DE CRÉDITO (la nota de débito sigue con el componente original,
 * renombrado `PrOriginal`). Lo inserta prototype/build-overrides.mjs. Usa las mismas
 * variables que ese chunk:
 *   Y = React, X = jsx-runtime, p = Box, g = Stack, t = Alert, n = Button, y = TextField,
 *   E = MenuItem, T = FormControlLabel, en = Checkbox, h = CircularProgress, i = ErrorState,
 *   b = PageHeader, o = anchos, c/l = paletas, J = colores de facturación, xn = SectionCard,
 *   At = pasos, xt = barra inferior, On = vista previa del documento (PDF), kn = diálogo de firma,
 *   te = useNavigate, Mt = cuenta y estado del módulo, Me = modo de firma, Ae/Jt = bloqueo de clave,
 *   mt = useAsync, vt = flujo de firma, Re = clave de idempotencia, tt = solicitar la nota,
 *   Yt = caché de documentos emitidos, It = ruta de un documento, Tt = subir al inicio,
 *   P = normaliza RIF, de = anulada, K = fecha, W = monto en Bs., ot = redondeo, Fe = medios de pago,
 *   Ar = nombres de los pasos, fe = aviso de llave bloqueada.
 * ========================================================================== */

function ncEl(type, props, ...kids) {
  const { key, ...pr } = props || {};
  const list = kids.flat().filter(k => k !== undefined && k !== null && k !== false);
  if (list.length > 1) return (0, X.jsxs)(type, { ...pr, children: list }, key);
  if (list.length === 1) return (0, X.jsx)(type, { ...pr, children: list[0] }, key);
  return (0, X.jsx)(type, pr, key);
}
const ncR2 = x => Math.round((Number(x) || 0) * 100 + Math.sign(Number(x) || 0) * 1e-9) / 100;
const ncR3 = x => Math.round((Number(x) || 0) * 1000) / 1000;

/* ---------- reglas (parametrizables) ---------- */
// Únicos casos de uso admitidos. Los descuentos posteriores a la venta NO se documentan con nota de crédito.
const NC_CASOS = [
  { value: `DEVOLUCION`, label: `Devolución de bienes o servicios`,
    help: `Indica cuántas unidades devuelve tu cliente en cada ítem. Se acredita esa cantidad al precio unitario de la factura.` },
  { value: `ANULACION`, label: `Anulación de la operación`,
    help: `Se acredita todo lo que queda por acreditar de la factura: todas las líneas, con sus cantidades pendientes.` },
  { value: `ERROR_PRECIO`, label: `Error en el precio (facturé de más)`,
    help: `Indica cuántas unidades tienen el precio errado y cuánto se cobró de más por unidad, sin IVA.` },
];
const NC_CASO = Object.fromEntries(NC_CASOS.map(c => [c.value, c]));
const NC_MOTIVO_DEFECTO = `Ajuste`;
const NC_MOTIVO_MAX = 250;
const NC_PROHIBIDO = /descuento|rebaja|bonificaci[oó]n/i;

// Reverso del IGTF (3 %) en pagos en divisas o mixtos: a la espera de la definición del Equipo Tributario.
//   PENDIENTE    → no se incluye en la nota; se informa el monto proporcional como referencia (por defecto)
//   PROPORCIONAL → se reversa la parte del IGTF proporcional al total acreditado
//   NO_REVERSAR  → el IGTF no se reversa
// Se cambia sin recompilar con window.__ENV__.NC_IGTF_REVERSO (config.js).
const NC_IGTF_MODOS = [`PENDIENTE`, `PROPORCIONAL`, `NO_REVERSAR`];
const ncIgtfModo = () => {
  const m = String((window.__ENV__ && window.__ENV__.NC_IGTF_REVERSO) || ``).toUpperCase();
  return NC_IGTF_MODOS.includes(m) ? m : `PENDIENTE`;
};

// Alícuota: siempre en porcentaje legible; la suntuaria es 16 % + 15 % adicional (nunca "31 %"), sin marcas (G)/(R)/(A).
const NC_ALIC = { G: `16 %`, R: `8 %`, A: `16 % + 15 % adicional`, E: `Exento` };
const NC_TASA = { G: 0.16, R: 0.08, A: 0.31, E: 0 };
const ncAlic = a => NC_ALIC[a] ?? a;

/* ---------- números ---------- */
function ncParse(s) {
  const x = String(s ?? ``).trim().replace(/\s/g, ``);
  if (!x) return NaN;
  const norm = x.includes(`,`) ? x.replace(/\./g, ``).replace(`,`, `.`) : x;
  return /^\d+(\.\d+)?$/.test(norm) ? Number(norm) : NaN;
}
const ncQty = q => (Number(q) || 0).toLocaleString(`es-VE`, { maximumFractionDigits: 3 });
const ncUsd = (bs, tasa) => `${(bs / tasa).toLocaleString(`es-VE`, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD`;

/* ---------- datos ---------- */
async function ncFetchDoc(id, signal) {
  const base = (window.__ENV__ && window.__ENV__.API_URL) || ``;
  const res = await fetch(`${base}/api/invoicing/documents/${encodeURIComponent(id)}`, {
    credentials: `include`, headers: { Accept: `application/json` }, signal,
  });
  if (!res.ok) throw new Error(`No se pudo consultar la factura.`);
  return { ...(await res.json()), __demo: res.headers.get(`x-demo-data`) === `1` };
}

// Notas de crédito vigentes sobre la factura y lo que ya consumieron (por línea y en total).
function ncConsumo(inv, docs) {
  const notas = (docs ?? []).filter(d => d.tipo === `NOTA_CREDITO` && d.estado !== `ANULADO` && d.referencia?.id === inv.id)
    .sort((a, b) => String(a.fechaEmision).localeCompare(String(b.fechaEmision)));
  const porLinea = new Map(inv.items.map(i => [i.linea, { cant: 0, base: 0 }]));
  let base = 0;
  for (const nc of notas) {
    base += Number(nc.totales?.subtotal) || 0;
    for (const it of nc.items ?? []) {
      const linea = it.lineaFactura ?? inv.items.find(x => x.descripcion === it.descripcion && x.alicuota === it.alicuota)?.linea;
      const c = porLinea.get(linea);
      if (!c) continue;
      c.base += Number(it.monto ?? it.cantidad * it.precio) || 0;
      // Solo devoluciones y anulaciones consumen unidades; un error de precio no "devuelve" unidades.
      if (nc.tipoAjuste === `DEVOLUCION` || nc.tipoAjuste === `ANULACION`) c.cant += Number(it.cantidad) || 0;
    }
  }
  const lineas = new Map(inv.items.map(i => {
    const c = porLinea.get(i.linea);
    const monto = Number(i.monto ?? i.cantidad * i.precio) || 0;
    return [i.linea, { cant: ncR3(Math.max(0, i.cantidad - c.cant)), base: ncR2(Math.max(0, monto - c.base)), devuelto: ncR3(c.cant), acreditado: ncR2(c.base) }];
  }));
  const baseFactura = ncR2(inv.totales.subtotal);
  return { notas, lineas, baseFactura, acreditado: ncR2(base), saldo: ncR2(Math.max(0, baseFactura - base)) };
}

/* ---------- cálculo de una línea ---------- */
function ncLinea(caso, item, disp, d) {
  const precioFact = Number(item.precio) || 0;
  if (caso === `ANULACION`) {
    if (disp.base <= 0) return null;
    const q = disp.cant > 0 ? disp.cant : item.cantidad;
    return { cantidad: q, precio: ncR2(disp.base / q), monto: disp.base, error: null };
  }
  const q = ncParse(d.cant);
  const qErr = !(q > 0) ? (caso === `DEVOLUCION` ? `Indica cuántas unidades se devuelven.` : `Indica cuántas unidades tienen el precio errado.`)
    : ncR3(q) !== q ? `Usa como máximo 3 decimales.` : null;
  if (qErr) return { cantidad: 0, precio: 0, monto: 0, error: qErr };
  if (caso === `DEVOLUCION`) {
    if (q > disp.cant) return { cantidad: q, precio: precioFact, monto: 0,
      error: disp.cant > 0 ? `Solo quedan ${ncQty(disp.cant)} por devolver de ${ncQty(item.cantidad)} facturadas.` : `Ya se devolvieron todas las unidades de esta línea.` };
    const monto = ncR2(q * precioFact);
    if (monto > disp.base + 0.005) return { cantidad: q, precio: precioFact, monto, error: `Supera el saldo de esta línea (${W(disp.base)}).` };
    return { cantidad: q, precio: precioFact, monto, error: null };
  }
  // ERROR_PRECIO
  if (q > item.cantidad) return { cantidad: q, precio: 0, monto: 0, error: `La factura tiene ${ncQty(item.cantidad)} unidades en esta línea.` };
  const dif = ncParse(d.precio);
  if (!(dif > 0)) return { cantidad: q, precio: 0, monto: 0, error: `Indica cuánto se cobró de más por unidad.` };
  if (dif >= precioFact) return { cantidad: q, precio: dif, monto: 0, error: `La diferencia debe ser menor al precio facturado (${W(precioFact)}). Si no se debía cobrar nada, usa devolución o anulación.` };
  const monto = ncR2(q * dif);
  if (monto > disp.base + 0.005) return { cantidad: q, precio: dif, monto, error: `Supera el saldo de esta línea (${W(disp.base)}).` };
  return { cantidad: q, precio: ncR2(dif), monto, error: null };
}

// Totales en el mismo formato que De() del módulo de facturación.
function ncTotales(lineas) {
  const base = { G: 0, R: 0, A: 0, E: 0 };
  for (const l of lineas) base[l.alicuota] = ncR2(base[l.alicuota] + l.monto);
  const iva = Object.fromEntries(Object.keys(base).map(k => [k, ncR2(base[k] * NC_TASA[k])]));
  const ivaTotal = ncR2(iva.G + iva.R + iva.A);
  const subtotal = ncR2(base.G + base.R + base.A + base.E);
  const total = ncR2(subtotal + ivaTotal);
  return { baseGeneral: base.G, baseReducida: base.R, montoExento: base.E, ivaGeneral: iva.G, ivaReducida: iva.R,
    baseAdicional: base.A, ivaAdicional: iva.A, ivaTotal, subtotal, total, igtf: 0, totalPagar: total };
}
const ncIva16Ad = t => ncR2(t.baseAdicional * 0.16);
const ncIva15Ad = t => ncR2(t.ivaAdicional - ncIva16Ad(t));

function ncIgtf(inv, total) {
  const pagadoEnDivisas = inv.formaPago === `DIVISAS` || inv.formaPago === `MIXTO`;
  const igtfFactura = Number(inv.totales?.igtf) || 0;
  if (!pagadoEnDivisas || igtfFactura <= 0) return null;
  const totalFactura = Number(inv.totales.total) || 0;
  const proporcional = totalFactura > 0 ? ncR2(igtfFactura * Math.min(1, total / totalFactura)) : 0;
  const modo = ncIgtfModo();
  return { modo, igtfFactura, proporcional, reverso: modo === `PROPORCIONAL` ? proporcional : 0 };
}

/* ---------- piezas de interfaz ---------- */
function NcDato({ label, value }) {
  return ncEl(p, { sx: { minWidth: 0 } },
    ncEl(p, { sx: { fontSize: 12, color: `text.secondary` } }, label),
    ncEl(p, { sx: { fontSize: 14, color: c[900], overflowWrap: `anywhere` } }, value));
}

function NcFila({ label, value, strong, sub, negative }) {
  return ncEl(p, { sx: { display: `flex`, justifyContent: `space-between`, gap: 2, fontSize: sub ? 12 : 13, pl: sub ? 1.5 : 0 } },
    ncEl(p, { component: `span`, sx: { color: strong ? c[900] : `text.secondary`, fontWeight: strong ? 700 : 400 } }, label),
    ncEl(p, { component: `span`, sx: { fontWeight: strong ? 800 : sub ? 400 : 600, fontVariantNumeric: `tabular-nums`, whiteSpace: `nowrap`, color: negative ? J.danger : undefined } }, value));
}

// Cantidad con botones − / +, igual que en «Nueva factura» (paso de 1 unidad, sin pasar del máximo permitido).
function NcCantidad({ label, value, max, helperText, itemLabel, onChange }) {
  const n = Number(String(value ?? ``).replace(/\./g, ``).replace(`,`, `.`)) || 0;
  const fmt = x => String(ncR3(x)).replace(`.`, `,`);
  const paso = {
    width: 40, height: 40, boxSizing: `border-box`, mt: 0, flexShrink: 0, p: 0, display: `inline-flex`, alignItems: `center`, justifyContent: `center`, cursor: `pointer`,
    border: `1px solid ${c[300]}`, borderRadius: `10px`, bgcolor: `common.white`, color: c[900], fontFamily: `inherit`,
    '&:hover:not(:disabled)': { bgcolor: c[50] }, '&:disabled': { opacity: 0.4, cursor: `default` },
    '&:focus-visible': { outline: `2px solid ${c[500]}`, outlineOffset: 2 },
  };
  const icono = d => ncEl(`svg`, { viewBox: `0 0 24 24`, width: 18, height: 18, 'aria-hidden': true, fill: `currentColor` }, ncEl(`path`, { d }));
  return ncEl(p, { sx: { display: `flex`, alignItems: `flex-start`, gap: 0.75 } },
    ncEl(p, { component: `button`, type: `button`, 'aria-label': `Restar uno a la cantidad de ${itemLabel}`, disabled: n <= 1, sx: paso,
      onClick: () => onChange(fmt(n - 1)) }, icono(`M19 13H5v-2h14v2z`)),
    ncEl(y, { size: `small`, label, value, onChange: e => onChange(e.target.value.replace(/[^\d.,]/g, ``).slice(0, 12)), helperText,
      slotProps: { htmlInput: { inputMode: `decimal`, 'aria-label': `Cantidad de ${itemLabel}`, style: { textAlign: `center` } } }, sx: { width: 150 } }),
    ncEl(p, { component: `button`, type: `button`, 'aria-label': `Sumar uno a la cantidad de ${itemLabel}`, disabled: n >= max, sx: paso,
      onClick: () => onChange(fmt(Math.min(max, n + 1))) }, icono(`M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z`)));
}

function NcLineaCard({ caso, item, disp, draft, calc, onChange, showErrors }) {
  const locked = caso === `ANULACION`;
  const sinSaldo = disp.base <= 0;
  const selected = locked ? !sinSaldo : draft.selected;
  const err = showErrors && selected && calc?.error;
  return ncEl(p, { 'data-testid': `nc-line`, sx: { p: `12px 14px`, borderRadius: `12px`, border: `1px solid ${selected ? J.border : c[200]}`, bgcolor: sinSaldo ? c[50] : `common.white`, opacity: sinSaldo ? 0.7 : 1 } },
    ncEl(T, { sx: { alignItems: `flex-start`, m: 0 },
      control: ncEl(en, { checked: selected, disabled: locked || sinSaldo, onChange: e => onChange({ selected: e.target.checked }) }),
      label: ncEl(p, { sx: { pt: `9px` } },
        ncEl(p, { sx: { fontSize: 14, fontWeight: 600, color: c[900] } }, item.descripcion),
        ncEl(p, { sx: { fontSize: 12, color: `text.secondary` } },
          `Facturado: ${ncQty(item.cantidad)} × ${W(item.precio)} · ${ncAlic(item.alicuota)} · ${W(item.monto)}`),
        (disp.devuelto > 0 || disp.acreditado > 0) && ncEl(p, { sx: { fontSize: 12, color: J.info } },
          `Ya acreditado en notas anteriores: ${disp.devuelto > 0 ? `${ncQty(disp.devuelto)} devueltas · ` : ``}${W(disp.acreditado)}. Saldo: ${ncQty(disp.cant)} unidades · ${W(disp.base)}`),
        sinSaldo && ncEl(p, { sx: { fontSize: 12, color: `text.secondary` } }, `Esta línea ya no tiene saldo por acreditar.`)) }),
    selected && ncEl(p, { sx: { mt: 1, pl: { sm: 5 }, display: `flex`, flexWrap: `wrap`, gap: 1.5, alignItems: `flex-start` } },
      locked
        ? ncEl(p, { sx: { fontSize: 13, color: c[900] } }, `Se acreditan `, ncEl(`strong`, null, `${ncQty(calc.cantidad)} unidades`), ` · ${W(calc.monto)} sin IVA`)
        : [
          ncEl(NcCantidad, { key: `q`, label: caso === `DEVOLUCION` ? `Cantidad devuelta` : `Unidades afectadas`, value: draft.cant,
            max: caso === `DEVOLUCION` ? disp.cant : item.cantidad, itemLabel: item.descripcion,
            onChange: v => onChange({ cant: v }),
            helperText: caso === `DEVOLUCION` ? `Máximo ${ncQty(disp.cant)}` : `Máximo ${ncQty(item.cantidad)}` }),
          caso === `ERROR_PRECIO` && ncEl(y, { key: `p`, size: `small`, label: `Cobrado de más por unidad (Bs., sin IVA)`, value: draft.precio,
            onChange: e => onChange({ precio: e.target.value.replace(/[^\d.,]/g, ``).slice(0, 15) }),
            helperText: `Precio facturado: ${W(item.precio)}`,
            slotProps: { htmlInput: { inputMode: `decimal`, 'aria-label': `Diferencia por unidad de ${item.descripcion}` } }, sx: { width: 270 } }),
          calc && !calc.error && ncEl(p, { key: `r`, sx: { fontSize: 13, color: c[900], pt: 1 } },
            ncEl(`strong`, null, `${ncQty(calc.cantidad)} × ${W(calc.precio)}`), ` = ${W(calc.monto)} sin IVA`),
        ]),
    err && ncEl(p, { role: `alert`, sx: { mt: `4px`, pl: { sm: 5 }, fontSize: 12, color: J.danger } }, calc.error));
}

function NcResumen({ lineas, totales, igtf, tasa }) {
  const tt = totales;
  return ncEl(xn, { title: `Resumen de la nota de crédito` },
    ncEl(g, { spacing: 0.75 },
      lineas.length === 0
        ? ncEl(p, { sx: { fontSize: 13, color: `text.secondary` } }, `Aún no hay ítems.`)
        : lineas.map(l => ncEl(p, { key: l.linea, sx: { display: `flex`, justifyContent: `space-between`, gap: 1, fontSize: 13 } },
          ncEl(p, { component: `span`, sx: { minWidth: 0 } },
            ncEl(`strong`, null, `${ncQty(l.cantidad)} ×`), ` ${l.descripcion}`,
            ncEl(p, { component: `span`, sx: { display: `block`, fontSize: 11, color: `text.secondary` } }, `${W(l.precio)} c/u · ${ncAlic(l.alicuota)}`)),
          ncEl(p, { component: `span`, sx: { fontWeight: 600, whiteSpace: `nowrap`, fontVariantNumeric: `tabular-nums` } }, W(l.monto)))),
      ncEl(p, { sx: { borderTop: `1px solid ${c[200]}`, mt: 1, pt: 1, display: `flex`, flexDirection: `column`, gap: 0.5 } },
        tt.baseGeneral > 0 && ncEl(NcFila, { label: `Base imponible 16 %`, value: W(tt.baseGeneral) }),
        tt.baseGeneral > 0 && ncEl(NcFila, { label: `IVA 16 %`, value: W(tt.ivaGeneral) }),
        tt.baseReducida > 0 && ncEl(NcFila, { label: `Base imponible 8 %`, value: W(tt.baseReducida) }),
        tt.baseReducida > 0 && ncEl(NcFila, { label: `IVA 8 %`, value: W(tt.ivaReducida) }),
        tt.baseAdicional > 0 && ncEl(NcFila, { label: `Base imponible 16 % + 15 % adicional`, value: W(tt.baseAdicional) }),
        tt.baseAdicional > 0 && ncEl(NcFila, { label: `IVA 16 %`, value: W(ncIva16Ad(tt)), sub: true }),
        tt.baseAdicional > 0 && ncEl(NcFila, { label: `IVA 15 % adicional`, value: W(ncIva15Ad(tt)), sub: true }),
        tt.montoExento > 0 && ncEl(NcFila, { label: `Exento`, value: W(tt.montoExento) }),
        ncEl(NcFila, { label: `IVA reversado`, value: W(tt.ivaTotal) }),
        igtf && igtf.modo === `PROPORCIONAL` && ncEl(NcFila, { label: `Reverso IGTF 3 %`, value: W(igtf.reverso) }),
        ncEl(p, { sx: { mt: 0.5, pt: 0.75, borderTop: `1px solid ${c[200]}` } },
          ncEl(NcFila, { label: `Total de la nota de crédito`, value: W(tt.totalPagar), strong: true })),
        tasa > 0 && tt.totalPagar > 0 && ncEl(p, { sx: { fontSize: 11, color: `text.secondary`, textAlign: `right` } },
          `Referencia informativa: ${ncUsd(tt.totalPagar, tasa)} a la tasa de la factura`))));
}

function NcSolicitudDemo({ solicitud }) {
  return ncEl(t, { severity: `info`, variant: `outlined` },
    ncEl(`strong`, null, `Modo demostración: la nota no se firma ni se envía.`),
    ncEl(p, { sx: { fontSize: 13, mt: 0.5 } }, `Esta es la solicitud que el portal enviaría al backend (incluye los campos nuevos que propone el prototipo):`),
    ncEl(p, { component: `pre`, 'data-testid': `nc-request`, sx: { m: 0, mt: 1, p: 1.5, bgcolor: c[50], borderRadius: `8px`, fontSize: 11, overflowX: `auto`, maxHeight: 320 } },
      JSON.stringify(solicitud, null, 2)));
}

/* ---------- página ---------- */
function NcEditor({ invoiceId: e }) {
  const r = `NOTA_CREDITO`;
  const a = te();
  const s = jr[r];
  const { rif: cRif, accountName: l, status: u, error: d, reload: f } = Mt();
  const m = Me(u?.module);
  const lockUntil = Ae && m === `clave` ? u?.module.certificado.bloqueadoHasta : null;
  const lockInfo = Jt(lockUntil);
  const inv = mt();
  const docs = mt();
  const { error: signError, run: runSign, reset: resetSign } = vt({ loadingTitle: `Preparando la firma` });
  const [step, setStep] = (0, Y.useState)(0);
  const [caso, setCaso] = (0, Y.useState)(`DEVOLUCION`);
  const [motivo, setMotivo] = (0, Y.useState)(NC_MOTIVO_DEFECTO);
  const [drafts, setDrafts] = (0, Y.useState)({});
  const [showErrors, setShowErrors] = (0, Y.useState)(false);
  const [confirmed, setConfirmed] = (0, Y.useState)(false);
  const [signature, setSignature] = (0, Y.useState)(null);
  const idem = (0, Y.useRef)(null);
  const { run: runInv } = inv, { run: runDocs } = docs;

  (0, Y.useEffect)(() => { Tt(); runInv(sig => ncFetchDoc(e, sig)); runDocs(() => Yt.get()); }, [e, runInv, runDocs]);

  const I = inv.data;
  const consumo = (0, Y.useMemo)(() => (I ? ncConsumo(I, docs.data ?? []) : null), [I, docs.data]);
  const draftOf = it => drafts[it.linea] ?? { selected: false, cant: ``, precio: `` };
  const calcs = (0, Y.useMemo)(() => {
    if (!I || !consumo) return [];
    return I.items.map(it => {
      const disp = consumo.lineas.get(it.linea);
      const dr = draftOf(it);
      const selected = caso === `ANULACION` ? disp.base > 0 : dr.selected && disp.base > 0;
      return { item: it, disp, selected, calc: selected ? ncLinea(caso, it, disp, dr) : null };
    });
  }, [I, consumo, drafts, caso]);
  const lineas = calcs.filter(x => x.selected && x.calc && !x.calc.error && x.calc.monto > 0).map(x => ({
    linea: x.item.linea, descripcion: x.item.descripcion, alicuota: x.item.alicuota,
    cantidad: x.calc.cantidad, precio: x.calc.precio, monto: x.calc.monto, cantidadFacturada: x.item.cantidad,
  }));
  const base = ncTotales(lineas);
  const igtf = I ? ncIgtf(I, base.total) : null;
  const totales = igtf?.reverso ? { ...base, igtf: igtf.reverso, totalPagar: ncR2(base.total + igtf.reverso) } : base;

  const R = It(`issued`, e);
  const title = I ? `${s.label} sobre la factura Nº ${I.numero}` : s.label;
  const goStep = k => { setStep(k); resetSign(); Tt(); };
  const header = ncEl(b, { eyebrow: `Facturación electrónica`, title, subtitle: cRif ? `${l} · ${cRif}` : void 0, maxWidth: o.wide },
    I && ncEl(p, { sx: { maxWidth: 420, mx: `auto`, mt: 1 } }, ncEl(At, { steps: Ar, current: step, onStepClick: k => k < step && goStep(k) })));

  const loadError = d ?? inv.error;
  if (loadError || !u || !I || !consumo) {
    return ncEl(p, null, header,
      ncEl(p, { sx: { maxWidth: o.wide, mx: `auto`, px: { xs: 2, sm: 4 }, py: 3 } },
        loadError
          ? ncEl(i, { message: loadError, onRetry: () => (d ? f() : runInv(sig => ncFetchDoc(e, sig))) })
          : ncEl(p, { sx: { display: `flex`, justifyContent: `center`, py: 6 } }, ncEl(h, { color: `secondary`, 'aria-label': `Cargando la factura` }))));
  }

  const demo = !!I.__demo;
  const bloqueo = I.tipo !== `FACTURA` ? `Las notas solo se emiten sobre una factura.`
    : de(I) ? `La factura está anulada: ya no admite notas.`
    : consumo.saldo <= 0 ? `La factura ya no tiene saldo por acreditar: sus notas de crédito suman toda la base imponible.`
    : demo ? null
    : u.module.certificado.estado !== `ACTIVO` ? `Necesitas un certificado de facturación activo para firmar la nota.`
    : m === `bloqueado` ? fe
    : P(I.emisor.rif) !== cRif ? `Las notas solo se emiten sobre una factura que emitiste tú.` : null;
  if (bloqueo) {
    return ncEl(p, null, header,
      ncEl(p, { sx: { maxWidth: o.medium, mx: `auto`, px: { xs: 2, sm: 4 }, py: 3 } },
        ncEl(t, { severity: `warning`, action: ncEl(n, { color: `inherit`, size: `small`, onClick: () => a(R) }, `Volver a la factura`) }, bloqueo)));
  }

  const setDraft = (linea, patch) => setDrafts(prev => ({ ...prev, [linea]: { ...(prev[linea] ?? { selected: false, cant: ``, precio: `` }), ...patch } }));
  const motivoLimpio = motivo.trim().replace(/\s+/g, ` `);
  const motivoError = !motivoLimpio ? `Escribe el motivo.`
    : NC_PROHIBIDO.test(motivoLimpio) ? `Los descuentos posteriores a la venta no se documentan con nota de crédito. Usa devolución, anulación o error en el precio.`
    : null;
  const seleccion = calcs.filter(x => x.selected);
  const lineaError = seleccion.find(x => x.calc?.error)?.calc.error ?? null;
  const seleccionError = seleccion.length === 0 ? `Elige al menos un ítem de la factura.` : null;
  const saldoError = base.subtotal > consumo.saldo + 0.005
    ? `La base de esta nota (${W(base.subtotal)}) supera el saldo de la factura (${W(consumo.saldo)}).` : null;
  const formError = motivoError || seleccionError || lineaError || saldoError;

  const reference = { id: I.id, tipo: I.tipo, numero: I.numero, numeroControl: I.numeroControl, fechaEmision: I.fechaEmision, total: ot(I.totales.total) };
  const items = lineas.map(x => ({ descripcion: x.descripcion, cantidad: x.cantidad, precio: x.precio, alicuota: x.alicuota, lineaFactura: x.linea, cantidadFacturada: x.cantidadFacturada }));
  const solicitud = {
    facturaId: I.id, emisorRif: cRif ?? I.emisor.rif, tipoAjuste: caso, motivo: motivoLimpio, items,
    lineas: lineas.map(x => [x.linea, Math.round(x.monto * 100)]),
    ...(igtf ? { reversoIgtf: { modo: igtf.modo, monto: igtf.reverso } } : {}),
  };

  const onContinue = () => { setShowErrors(true); if (!formError) goStep(1); };
  const onSign = async () => {
    if (demo) return;
    const content = JSON.stringify(solicitud);
    if (idem.current?.content !== content) idem.current = { content, key: Re() };
    const res = await runSign(() => tt(r, solicitud, { idempotencyKey: idem.current.key }));
    if (res.ok) setSignature(res.data);
  };

  const casoHelp = NC_CASO[caso].help;
  const tasa = Number(I.tasaBcv) || 0;

  return ncEl(p, { sx: { display: `flex`, flexDirection: `column`, minHeight: `100%` } },
    header,
    ncEl(p, { sx: { width: `100%`, maxWidth: o.wide, mx: `auto`, px: { xs: 2, sm: 4 }, py: 3, flex: 1 } },
      step === 0 && ncEl(g, { spacing: 2.5 },
        demo && ncEl(t, { severity: `info`, variant: `outlined` }, ncEl(`strong`, null, `Datos de demostración.`), ` La factura y sus notas son de prueba: puedes recorrer el flujo completo, pero no se firma ni se envía nada.`),
        ncEl(t, { severity: `info` }, ncEl(`strong`, null, `¿Cuándo se emite una nota de crédito?`),
          ` Solo por devolución de bienes o servicios, anulación de la operación o error en el precio. Los descuentos posteriores a la venta no se documentan con nota de crédito. Puedes emitir varias notas sobre la misma factura hasta agotar su base imponible.`),
        ncEl(xn, { title: `Factura que se ajusta` },
          ncEl(p, { sx: { display: `grid`, gridTemplateColumns: { xs: `1fr 1fr`, sm: `repeat(4, 1fr)` }, gap: 2 } },
            ncEl(NcDato, { label: `Factura Nº`, value: I.numero }),
            ncEl(NcDato, { label: `Nº de control`, value: I.numeroControl ?? `—` }),
            ncEl(NcDato, { label: `Fecha`, value: K(I.fechaEmision) }),
            ncEl(NcDato, { label: `Total`, value: W(I.totales.total) }),
            ncEl(NcDato, { label: `Base imponible`, value: W(consumo.baseFactura) }),
            ncEl(NcDato, { label: `Ya acreditado (${consumo.notas.length} ${consumo.notas.length === 1 ? `nota` : `notas`})`, value: W(consumo.acreditado) }),
            ncEl(NcDato, { label: `Saldo por acreditar`, value: ncEl(`strong`, null, W(consumo.saldo)) }),
            tasa > 0 && ncEl(NcDato, { label: `Tasa BCV de la factura`, value: `${W(tasa)} Bs./USD` }),
            ncEl(p, { sx: { gridColumn: `1 / -1` } }, ncEl(NcDato, { label: `Cliente`, value: `${I.receptor.nombre} · ${I.receptor.rif}` })),
            consumo.notas.length > 0 && ncEl(p, { sx: { gridColumn: `1 / -1`, fontSize: 12, color: `text.secondary` } },
              `Notas anteriores: `, consumo.notas.map(nc => `Nº ${nc.numero} (${K(nc.fechaEmision)}, base ${W(nc.totales.subtotal)})`).join(` · `)))),
        ncEl(xn, { title: `Tipo de ajuste y motivo` },
          ncEl(g, { spacing: 2 },
            ncEl(y, { select: true, size: `small`, label: `Tipo de ajuste`, value: caso, onChange: ev => { setCaso(ev.target.value); setShowErrors(false); },
              helperText: casoHelp, sx: { width: { xs: `100%`, sm: 420 } } },
              NC_CASOS.map(cs => ncEl(E, { key: cs.value, value: cs.value }, cs.label))),
            ncEl(y, { size: `small`, label: `Motivo`, value: motivo, required: true,
              onChange: ev => setMotivo(ev.target.value.slice(0, NC_MOTIVO_MAX)),
              error: showErrors && !!motivoError,
              helperText: showErrors && motivoError ? motivoError : `Texto libre que aparece en la nota (pantalla, PDF y XML). ${motivo.length}/${NC_MOTIVO_MAX}`,
              sx: { width: { xs: `100%`, sm: 560 } } }))),
        ncEl(p, { sx: { display: `grid`, gridTemplateColumns: { xs: `1fr`, md: `minmax(0, 1fr) 340px` }, gap: 2.5, alignItems: `start` } },
          ncEl(g, { spacing: 2 },
            ncEl(xn, { title: `Ítems que se ajustan`, subtitle: caso === `ANULACION` ? `Se acredita todo el saldo de la factura.` : `Marca los ítems y escribe las cantidades. Los montos son en Bs., sin IVA; el IVA se calcula solo.` },
              ncEl(g, { spacing: 1.5 },
                calcs.map(x => ncEl(NcLineaCard, { key: x.item.linea, caso, item: x.item, disp: x.disp, draft: draftOf(x.item), calc: x.calc, showErrors,
                  onChange: patch => setDraft(x.item.linea, patch) })),
                showErrors && seleccionError && ncEl(p, { role: `alert`, sx: { fontSize: 13, color: J.danger } }, seleccionError))),
            showErrors && saldoError && ncEl(t, { severity: `error` }, ncEl(`strong`, null, `Supera lo que se puede acreditar.`), ` `, saldoError),
            igtf && ncEl(t, { severity: igtf.modo === `PENDIENTE` ? `warning` : `info`, variant: `outlined` },
              ncEl(`strong`, null, igtf.modo === `PENDIENTE` ? `Reverso del IGTF pendiente de definición. ` : igtf.modo === `PROPORCIONAL` ? `Se reversa el IGTF proporcional. ` : `El IGTF no se reversa. `),
              `La factura se pagó en ${I.formaPago === `MIXTO` ? `forma mixta` : `divisas`} y causó ${W(igtf.igtfFactura)} de IGTF (3 %). `,
              igtf.modo === `PENDIENTE` ? `Esta nota no lo incluye mientras el Equipo Tributario define el tratamiento. Referencia proporcional: ${W(igtf.proporcional)}.`
                : igtf.modo === `PROPORCIONAL` ? `Esta nota incluye ${W(igtf.reverso)}, proporcional al total acreditado.` : ``)),
          ncEl(p, { sx: { position: { md: `sticky` }, top: { md: 16 } } },
            ncEl(NcResumen, { lineas, totales, igtf, tasa })))),
      step === 1 && ncEl(g, { spacing: 2.5 },
        lockInfo && ncEl(vn, { until: lockInfo }),
        !demo && ncEl(t, { severity: `warning` }, ncEl(`strong`, null, `Revisa antes de firmar.`), ` Una vez firmada, la nota no se puede modificar y `, I.receptor.nombre, ` la recibirá de inmediato.`),
        ncEl(On, { kind: r, adjusted: { reference, motivo: motivoLimpio, tipoAjuste: NC_CASO[caso].label }, issuer: Mr(I.emisor), receiver: Mr(I.receptor),
          place: I.lugarEmision, paymentForm: `BOLIVARES`, paymentMethod: Fe.BOLIVARES[0], paymentCondition: `CONTADO`, bcvRate: I.tasaBcv,
          lines: lineas.map(x => ({ descripcion: x.descripcion, cantidad: x.cantidad, precio: x.precio, alicuota: x.alicuota, monto: x.monto })), totals: totales }),
        demo && ncEl(NcSolicitudDemo, { solicitud }),
        signError && ncEl(t, { severity: `error` }, signError))),
    ncEl(p, { sx: { position: `sticky`, bottom: 0, zIndex: th => th.zIndex.appBar } },
      step === 1 && !demo && ncEl(p, { sx: { display: `flex`, justifyContent: `flex-end`, px: 3, pt: 1, bgcolor: `background.paper`, borderTop: `1px solid ${J.border}` } },
        ncEl(T, { control: ncEl(en, { checked: confirmed, onChange: ev => setConfirmed(ev.target.checked) }), label: `Confirmo motivo, cantidades y montos` })),
      ncEl(xt, { onBack: step === 0 ? () => a(R) : () => goStep(0), backLabel: step === 0 ? `Cancelar` : `Atrás`,
        onContinue: step === 1 ? onSign : onContinue, continueLabel: step === 1 ? (demo ? `Firmar y emitir (no disponible en demo)` : `Firmar y emitir`) : `Continuar`,
        continueDisabled: step === 1 && (demo || !confirmed || !!lockInfo) })),
    signature && ncEl(kn, { signature, lockedUntil: lockUntil, onClose: () => setSignature(null), onConfirmed: id => a(It(`issued`, id)) }));
}

// La nota de débito sigue con el componente original.
function Pr(props) {
  return props.kind === `NOTA_CREDITO` ? ncEl(NcEditor, props) : ncEl(PrOriginal, props);
}

if (typeof window !== `undefined` && /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
  window.__ncProto = { ncConsumo, ncLinea, ncTotales, ncIgtf, ncParse, NC_CASOS, ncIgtfModo };
}
