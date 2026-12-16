// Documentos de demostración para /api/invoicing/documents (solo con `npm run demo`).
// Sirven para probar el flujo de notas de crédito sin certificado de facturación.
// Todos los id empiezan por "demo-": el servidor solo intercepta esos (y los listados).
//
// Campos que el prototipo propone y el backend real todavía NO envía (ver README):
//   nota de crédito: tipoAjuste ('DEVOLUCION'|'ANULACION'|'ERROR_PRECIO'), reversoIgtf {modo, monto}
//   ítem de la nota: lineaFactura (línea de la factura que ajusta), cantidadFacturada

import * as bcv from '../prototype/invoice/react/bcvCurrency.ts';
import { deflateRawSync, inflateRawSync } from 'node:zlib';

const r2 = n => Math.round(n * 100) / 100;
const RATES = { G: 0.16, R: 0.08, A: 0.31, E: 0 };
const ETQ = { G: '16 % (general)', R: '8 % (reducida)', A: '16 % + 15 % adicional', E: 'Exento (E)' };

const EMISOR = {
  rif: 'J-50123456-7', nombre: 'Comercial Demo, C.A.', domicilio: 'Av. Francisco de Miranda, Torre Demo, piso 3, Caracas',
  telefono: '0212-5550000', correo: 'facturacion@demo.example', especial: false,
};

function totals(items, formaPago = 'BOLIVARES') {
  const base = { G: 0, R: 0, A: 0, E: 0 };
  for (const it of items) base[it.alicuota] = r2(base[it.alicuota] + it.monto);
  const iva = Object.fromEntries(Object.entries(base).map(([k, v]) => [k, r2(v * RATES[k])]));
  const ivaTotal = r2(iva.G + iva.R + iva.A);
  const subtotal = r2(base.G + base.R + base.A + base.E);
  const total = r2(subtotal + ivaTotal);
  const igtf = formaPago === 'DIVISAS' ? r2(total * 0.03) : 0;
  return {
    baseGeneral: base.G, baseReducida: base.R, montoExento: base.E, ivaGeneral: iva.G, ivaReducida: iva.R,
    baseAdicional: base.A, ivaAdicional: iva.A, ivaTotal, subtotal, total, igtf, totalPagar: r2(total + igtf),
  };
}

const item = (linea, descripcion, cantidad, precio, alicuota, extra = {}) =>
  ({ linea, descripcion, cantidad, precio, alicuota, alicuotaEtiqueta: ETQ[alicuota], monto: r2(cantidad * precio), ...extra });

function doc({ id, tipo, numero, control, fecha, receptor, items, formaPago = 'BOLIVARES', tasaBcv = null, referencia = null, motivo = null, tipoAjuste = null }) {
  const t = totals(items, formaPago);
  return {
    id, tipo, tipoEtiqueta: { FACTURA: 'Factura', NOTA_CREDITO: 'Nota de crédito' }[tipo], numero, numeroControl: control,
    estado: 'EMITIDO', fechaEmision: fecha, lugarEmision: 'Caracas', emisor: EMISOR, receptor, items,
    formaPago, medioPago: formaPago === 'DIVISAS' ? 'Transferencia en divisas' : 'Transferencia bancaria',
    condicionPago: 'CONTADO', diasCredito: null, banco: null, tasaBcv,
    equivalenteDivisas: tasaBcv ? r2(t.totalPagar / tasaBcv) : null, montoDivisas: null,
    totales: t,
    firma: { firmante: 'Usuario Demo', enNombreDe: null, fecha, metodo: 'PIN', certificado: 'CERTIFICADO DE DEMOSTRACIÓN' },
    huella: 'demo0000000000000000000000000000000000000000000000000000000000000'.slice(0, 64),
    qrUrl: null, leyendas: ['Documento de demostración (prototipo): no tiene validez fiscal.'],
    referencia, motivo, tipoAjuste, vigenciaDias: null, venceEl: null, facturaId: null,
  };
}

const AVILA = { rif: 'J-40123456-7', nombre: 'Distribuidora El Ávila, C.A.', domicilio: 'Zona Industrial Castillito, Valencia', telefono: null, correo: null, especial: true };
const MARIA = { rif: 'V-12345678-9', nombre: 'María Pérez', domicilio: null, telefono: null, correo: null, especial: false };

const FAC1 = doc({
  id: 'demo-fac-0101', tipo: 'FACTURA', numero: '00000101', control: '00-00000101', fecha: '2026-12-02T14:30:00-04:00',
  receptor: AVILA, formaPago: 'DIVISAS', tasaBcv: 250,
  items: [
    item(1, 'Silla ergonómica', 5, 120, 'G'),
    item(2, 'Escritorio de oficina', 2, 350, 'G'),
    item(3, 'Reloj de pulsera (bien suntuario)', 1, 900, 'A'),
    item(4, 'Harina de maíz precocida (caja)', 10, 30, 'R'),
    item(5, 'Libro técnico', 3, 40, 'E'),
  ],
});

const FAC2 = doc({
  id: 'demo-fac-0102', tipo: 'FACTURA', numero: '00000102', control: '00-00000102', fecha: '2026-12-04T10:05:00-04:00',
  receptor: MARIA, items: [item(1, 'Servicio de mantenimiento de equipos', 1, 450, 'G'), item(2, 'Filtro de aire', 2, 35, 'G')],
});

// Venta de parte de lo que salió en consignación con la guía de despacho Nº 00000001 (mock/dispatch.mjs).
const PROCERES = { rif: 'J-30111222-3', nombre: 'Tienda Los Próceres, C.A.', domicilio: 'C.C. Los Próceres, local 12, Caracas', telefono: null, correo: null, especial: false };
const FAC3 = doc({
  id: 'demo-fac-0104', tipo: 'FACTURA', numero: '00000104', control: '00-00000104', fecha: '2026-12-08T16:20:00-04:00',
  receptor: PROCERES, items: [item(1, 'Reloj de pulsera (bien suntuario)', 2, 900, 'A'), item(2, 'Libro técnico', 6, 40, 'E')],
});

const refTo = f => ({ id: f.id, tipo: f.tipo, numero: f.numero, numeroControl: f.numeroControl, fechaEmision: f.fechaEmision, total: f.totales.total });

// Devolución parcial ya emitida sobre FAC1: 1 silla. Deja saldo para nuevas notas.
const NC1 = doc({
  id: 'demo-nc-0001', tipo: 'NOTA_CREDITO', numero: '00000001', control: '00-00000103', fecha: '2026-12-05T09:15:00-04:00',
  receptor: AVILA, tasaBcv: 250, referencia: refTo(FAC1), motivo: 'Ajuste', tipoAjuste: 'DEVOLUCION',
  items: [item(1, 'Silla ergonómica', 1, 120, 'G', { lineaFactura: 1, cantidadFacturada: 5 })],
});

const DOCS = [FAC1, FAC2, FAC3, NC1];

/* ---------- Facturas nuevas emitidas en el simulador de firma (mock/firmas.mjs) ---------- */
// Migración desde imprenta digital: la numeración de facturas de cada emisor arranca en 00000001.
// El número de control sigue el correlativo del último asignado (pendiente de validar con el SENIAT).
const SERIES = new Map();
let ultimoControl = 105;
const pad8 = n => String(n).padStart(8, '0');

// Totales con promociones (rebajan el total a pagar, no la base ni el IVA) e IGTF solo para especiales.
export function invoiceTotals(items, s) {
  const t = totals(items, 'BOLIVARES');
  const P = Math.min(r2((s.promociones ?? []).reduce((a, p) => a + Number(p.monto || 0), 0)), t.total);
  const neto = r2(t.total - P);
  const especial = s.emisorTipo === 'ESPECIAL';
  const parteDivisasBs = s.formaPago === 'DIVISAS' ? neto
    : s.formaPago === 'MIXTO' && s.tasaBcv ? r2(Number(s.montoDivisas || 0) * s.tasaBcv) : 0;
  const igtf = especial ? r2(parteDivisasBs * 0.03) : 0;
  return { ...t, ...(P > 0 ? { promociones: P, totalNeto: neto } : {}), igtf, totalPagar: r2(neto + igtf) };
}

// Moneda de referencia BCV: el total referencial queda congelado con la tasa del momento de emitir.
function monedaReferencia(s, totalPagar) {
  const r = s.monedaReferencia;
  if (!r || !bcv.isForeign(r.codigo)) return null;
  const ref = bcv.foreignReference(bcv.parseAmount(Number(totalPagar)), r.codigo, r.tasa ? { [r.codigo]: r.tasa } : undefined);
  return { codigo: ref.codigo, tasa: ref.tasa, totalDivisa: Number(ref.totalDivisa) / 100 };
}

export function buildInvoice(s) {
  const items = s.items.map((it, i) => ({
    ...item(i + 1, it.descripcion, Number(it.cantidad), Number(it.precio), it.alicuota),
    ...(it.precioDivisa != null && s.monedaReferencia ? { precioDivisa: Number(it.precioDivisa) } : {}),
  }));
  const receptor = s.clienteGeneral
    ? { rif: '-1', nombre: 'Cliente', domicilio: null, telefono: null, correo: null, especial: false }
    : { telefono: null, correo: null, domicilio: null, ...s.receptor };
  const t = invoiceTotals(items, s);
  return {
    tipo: 'FACTURA', tipoEtiqueta: 'Factura', estado: 'EMITIDO', lugarEmision: s.lugarEmision || 'Caracas',
    // El editor manda el RIF del emisor en `emisorRif` (el objeto `emisor` puede venir sin él): la pantalla de la proforma lo necesita.
    emisor: { ...s.emisor, rif: s.emisor?.rif ?? s.emisorRif, especial: s.emisorTipo === 'ESPECIAL', tipoContribuyente: s.emisorTipo ?? 'ORDINARIO', contribuyenteFormal: s.emisorTipo === 'FORMAL' },
    receptor, items,
    promociones: (s.promociones ?? []).map(p => ({ descripcion: p.descripcion, monto: r2(Number(p.monto)), lineaRegalo: p.lineaRegalo })),
    formaPago: s.formaPago, medioPago: s.medioPago ?? (s.formaPago === 'BOLIVARES' ? 'Transferencia bancaria' : 'Transferencia en divisas'),
    condicionPago: s.condicionPago ?? 'CONTADO', diasCredito: s.diasCredito ?? null, banco: null,
    tasaBcv: s.tasaBcv ?? null, equivalenteDivisas: s.tasaBcv ? r2(t.totalPagar / s.tasaBcv) : null,
    montoDivisas: s.formaPago === 'MIXTO' ? Number(s.montoDivisas || 0) : null,
    monedaReferencia: monedaReferencia(s, t.totalPagar),
    totales: t, qrUrl: null, leyendas: [], referencia: null, motivo: null, tipoAjuste: null, vigenciaDias: null, venceEl: null, facturaId: null,
  };
}

// Proforma de demostración: el editor la guarda antes de pedir la firma en la app SENIAT (contrato CONVERSION).
// Los id de lo que se crea aquí llevan los datos para reconstruir el documento ("demo-prf-00000001.<datos>"): así
// funcionan aunque el servidor se reinicie o la petición siguiente la atienda otra instancia (p. ej. Vercel, sin
// memoria compartida). La memoria solo sirve para que aparezcan en los listados de la misma instancia.
const sello = o => deflateRawSync(JSON.stringify(o)).toString('base64url');
const desello = txt => { try { return JSON.parse(inflateRawSync(Buffer.from(txt, 'base64url')).toString('utf8')); } catch { return null; } };

let prfSeq = 0;
export function createProforma(s) {
  const n = ++prfSeq;
  const d = buildProforma(s, n, new Date().toISOString());
  DOCS.unshift(d);
  return d;
}

function buildProforma(s, n, fecha) {
  const ahora = new Date(fecha);
  const dias = Number(s.vigenciaDias) || 15;
  return {
    ...buildInvoice(s), id: `demo-prf-${pad8(n)}.${sello({ s, n, fecha })}`, tipo: 'PROFORMA', tipoEtiqueta: 'Proforma', estado: 'PROFORMA_VIGENTE',
    numero: `P-${pad8(n)}`, numeroControl: null, fechaEmision: ahora.toISOString(), vigenciaDias: dias,
    venceEl: new Date(ahora.getTime() + dias * 864e5).toISOString(), firma: null, huella: null, solicitud: s,
  };
}

// La "app" firmó: se emite la factura y la proforma queda convertida.
export function convertProforma(id, metodo = 'BIOMETRIA_APP') {
  const p = DOCS.find(d => d.id === id && d.tipo === 'PROFORMA') ?? getDocument(id);
  if (!p || p.tipo !== 'PROFORMA') return null;
  if (p.estado !== 'PROFORMA_VIGENTE') return getDocument(p.facturaId);
  const f = issueInvoice({ ...p.solicitud, emisor: { ...p.solicitud.emisor, rif: p.solicitud.emisorRif ?? p.solicitud.emisor?.rif } }, p.solicitud.emisor?.nombre ?? 'Usuario Demo', metodo);
  Object.assign(p, { estado: 'PROFORMA_CONVERTIDA', facturaId: f.id });
  return f;
}

export function issueInvoice(s, firmante, metodo = 'BIOMETRIA_APP') {
  const rif = String(s.emisor?.rif ?? s.emisorRif ?? '').replace(/-/g, '');
  const n = (SERIES.get(rif) ?? 0) + 1;
  SERIES.set(rif, n);
  ultimoControl += 1;
  const d = buildIssued({ s, firmante, metodo, n, control: ultimoControl, fecha: new Date().toISOString() });
  DOCS.unshift(d);
  return d;
}

function buildIssued({ s, firmante, metodo, n, control, fecha }) {
  const base = buildInvoice(s);
  const rif = String(s.emisor?.rif ?? s.emisorRif ?? '').replace(/-/g, '');
  return {
    ...base, id: `demo-fac-n${pad8(n)}-${rif.toLowerCase()}.${sello({ s, firmante, metodo, n, control, fecha })}`,
    numero: pad8(n), numeroControl: `00-${pad8(control)}`,
    fechaEmision: fecha, fechaAsignacionControl: fecha,
    firma: { firmante, enNombreDe: null, fecha, metodo, certificado: 'CERTIFICADO DE DEMOSTRACIÓN' },
    huella: 'demo' + Date.parse(fecha).toString(16).padStart(60, '0'),
  };
}

export function listDocuments(params) {
  const rol = params.get('rol'), tipo = params.get('tipo');
  if (rol === 'RECIBIDOS') return [];
  return DOCS.filter(d => !tipo || d.tipo === tipo);
}

export function getDocument(id) {
  const guardado = DOCS.find(d => d.id === id);
  if (guardado) return guardado;
  // No está en memoria (reinicio u otra instancia): se reconstruye con los datos que lleva el propio id.
  const m = /^demo-(prf|fac)-[^.]+\.([\w-]+)$/.exec(String(id ?? ''));
  const o = m && desello(m[2]);
  if (!o) return null;
  const d = m[1] === 'prf' ? buildProforma(o.s, o.n, o.fecha) : buildIssued(o);
  if (d.id !== id) return null;
  DOCS.unshift(d);
  return d;
}

const esc = s => String(s ?? '').replace(/[<>&"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' })[c]);

// XML ilustrativo (no es el esquema oficial): muestra dónde viajan motivo, tipo de ajuste y cantidades.
export function documentXml(d) {
  const ref = d.referencia
    ? `\n  <DocumentoAfectado numero="${esc(d.referencia.numero)}" numeroControl="${esc(d.referencia.numeroControl)}" fecha="${esc(d.referencia.fechaEmision)}" total="${d.referencia.total.toFixed(2)}"/>
  <TipoAjuste>${esc(d.tipoAjuste)}</TipoAjuste>
  <Motivo>${esc(d.motivo)}</Motivo>` : '';
  const lines = d.items.map(i => `    <Item linea="${i.linea}"${i.lineaFactura ? ` lineaFactura="${i.lineaFactura}"` : ''}>
      <Descripcion>${esc(i.descripcion)}</Descripcion>
      <Cantidad>${i.cantidad}</Cantidad>
      <PrecioUnitario moneda="VES">${i.precio.toFixed(2)}</PrecioUnitario>
      <Alicuota codigo="${i.alicuota}">${esc(ETQ[i.alicuota])}</Alicuota>
      <Monto moneda="VES">${i.monto.toFixed(2)}</Monto>
    </Item>`).join('\n');
  const t = d.totales;
  return `<?xml version="1.0" encoding="UTF-8"?>
<!-- Documento de demostración (prototipo): no tiene validez fiscal -->
<Documento tipo="${d.tipo}" numero="${esc(d.numero)}" numeroControl="${esc(d.numeroControl)}" fecha="${esc(d.fechaEmision)}">
  <Emisor rif="${esc(d.emisor.rif)}">${esc(d.emisor.nombre)}</Emisor>
  <Receptor rif="${esc(d.receptor.rif)}">${esc(d.receptor.nombre)}</Receptor>${ref}
  <Items>
${lines}
  </Items>
  <Totales moneda="VES">
    <BaseGeneral16>${t.baseGeneral.toFixed(2)}</BaseGeneral16>
    <IvaGeneral16>${t.ivaGeneral.toFixed(2)}</IvaGeneral16>
    <BaseReducida8>${t.baseReducida.toFixed(2)}</BaseReducida8>
    <IvaReducida8>${t.ivaReducida.toFixed(2)}</IvaReducida8>
    <BaseAdicional16Mas15>${t.baseAdicional.toFixed(2)}</BaseAdicional16Mas15>
    <IvaAdicional16>${r2(t.baseAdicional * 0.16).toFixed(2)}</IvaAdicional16>
    <IvaAdicional15>${r2(t.ivaAdicional - r2(t.baseAdicional * 0.16)).toFixed(2)}</IvaAdicional15>
    <Exento>${t.montoExento.toFixed(2)}</Exento>
    <Total>${t.total.toFixed(2)}</Total>
  </Totales>
</Documento>
`;
}
