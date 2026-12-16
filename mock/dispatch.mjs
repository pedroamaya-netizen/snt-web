// Órdenes de entrega y guías de despacho de demostración (solo con `npm run demo`).
// Contrato alineado con el core-facturador (rama feature/fe_despacho-flujo-unico) y con la demo local de Guillermo
// (demo-oe-gd-local.zip, 15/12/2026). Los datos viven en memoria: se pierden al reiniciar.
// Las reglas viven en prototype/dispatch/dispatch-core.mjs (las mismas que usa el respaldo local del navegador).
//
// Rutas (gateway `/api/invoicing`):
//   GET    /dispatches[?tipo=ORDEN_ENTREGA|GUIA_DESPACHO&estado=…&facturacion=PENDIENTE|FACTURADA|NO_APLICA]
//   POST   /dispatches                       (cabecera Idempotency-Key obligatoria; emite y firma)
//   GET    /dispatches/{id}
//   GET    /dispatches/{id}/xml
//   POST   /dispatches/{id}/delivery         (marca entregada)
//   POST   /dispatches/{id}/void             { motivo }   (anula)
//   POST   /dispatches/{id}/invoice          { facturaId } (vincula la factura que lo cita)
//   GET    /documents/{facturaId}/dispatches (entregado y pendiente por línea, más los despachos de la factura)

import { dpcEmitir, dpcOperar, dpcFacturar, dpcFalla, dpcVista, dpcCitar, dpcAlFacturar, dpcCaracasIso, DPC_MOTIVOS } from '../prototype/dispatch/dispatch-core.mjs';

const EMISOR = {
  rif: 'J-50123456-7', nombre: 'Comercial Demo, C.A.',
  domicilio: 'Av. Francisco de Miranda, Torre Demo, piso 3, Caracas',
};
export const MOTIVOS = DPC_MOTIVOS;
// Certificado de firma de la demostración: el PIN es el de la cuenta demo (README) y se bloquea 15 min tras 5 fallos, como el core.
export const CERT = { serie: 'CERTIFICADO DE DEMOSTRACIÓN', titular: 'Usuario Demo', pin: 'Fact#2026x', intentosFallidos: 0, bloqueadoHasta: null };
const STORE = [];
const IDEM = new Map();
let controlSeq = 300; // los números de control continúan la serie de los documentos electrónicos del emisor
const idSeq = { ORDEN_ENTREGA: 0, GUIA_DESPACHO: 0 };

const ctxDe = (getDocument, ahora) => ({
  getFactura: id => (id ? getDocument(id) : null) ?? null,
  emisorDe: () => EMISOR,
  firmante: 'Usuario Demo',
  certificado: CERT,
  ahora: ahora ?? dpcCaracasIso(new Date()),   // hora de Caracas con -04:00, como el core
  nuevoId: tipo => `demo-${tipo === 'GUIA_DESPACHO' ? 'gd' : 'oe'}-${String(++idSeq[tipo]).padStart(4, '0')}`,
  siguienteControl: () => `00-${String(++controlSeq).padStart(8, '0')}`,
  leyendas: ['Documento de demostración (prototipo): no tiene validez fiscal.'],
});

// Datos iniciales (dependen de las facturas de mock/documents.mjs).
export function seed(getDocument) {
  if (STORE.length) return;
  const fac1 = getDocument('demo-fac-0101');
  const fac2 = getDocument('demo-fac-0102');
  const emitir = (body, fecha) => dpcEmitir(STORE, { ...body, firmaDispositivo: 'demo' }, ctxDe(getDocument, fecha));
  const transporte = { placa: 'A12BC3D', vehiculo: 'Camión Ford Cargo 815, blanco', conductorCedula: 'V-14567890', conductorNombre: 'José Rodríguez' };
  const emisor = { nombre: EMISOR.nombre, domicilio: EMISOR.domicilio };
  const dirFac1 = 'Galpón 4, Zona Industrial Castillito, Valencia, Carabobo';
  // Entregas de la factura 101 (mercancía ya facturada): una orden y una guía, ambas por partes; los precios salen de la factura, sin IVA.
  emitir({
    tipo: 'ORDEN_ENTREGA', facturaId: fac1.id, direccionDestino: dirFac1, transporte,
    lineas: [{ lineaFactura: 1, cantidad: 2, unidad: 'UND', pesoUnitarioKg: 7.5 }, { lineaFactura: 2, cantidad: 1, unidad: 'UND', pesoUnitarioKg: 32 }],
  }, '2026-12-03T08:10:00-04:00');
  emitir({
    tipo: 'GUIA_DESPACHO', facturaId: fac1.id, direccionDestino: dirFac1, transporte,
    lineas: [{ lineaFactura: 4, cantidad: 4, unidad: 'CAJA', pesoUnitarioKg: 12 }],
  }, '2026-12-03T15:20:00-04:00');
  // Guía de venta pendiente de facturar: 10 sillas con precio y peso.
  emitir({
    tipo: 'GUIA_DESPACHO', motivo: 'VENTA', emisor, destinatario: { rif: 'J-30456789-1', nombre: 'COMERCIAL LOS ANDES C.A.' },
    direccionDestino: 'Av. Las Américas, Mérida', transporte: { ...transporte, placa: 'AB123CD' }, conPrecios: true,
    lineas: [{ cantidad: 10, unidad: 'UND', descripcion: 'Silla plástica blanca', precioUnitario: 1500, pesoUnitarioKg: 7.5 }],
  }, '2026-12-14T09:00:00-04:00');
  // Orden de venta pendiente: cajas de harina (peso total de báscula) y bultos de arroz.
  emitir({
    tipo: 'ORDEN_ENTREGA', motivo: 'VENTA', emisor, destinatario: { rif: 'J-41234567-0', nombre: 'INVERSIONES LARA 2020, C.A.' },
    direccionDestino: 'Av. Lara, Barquisimeto', transporte, conPrecios: true,
    lineas: [
      { cantidad: 4, unidad: 'CAJA', descripcion: 'Harina de maíz (caja de 20 kg)', precioUnitario: 620, pesoTotalKg: 81.2 },
      { cantidad: 2, unidad: 'BULTO', descripcion: 'Arroz blanco (bulto de 24 kg)', precioUnitario: 840, pesoUnitarioKg: 24 },
    ],
  }, '2026-12-13T08:30:00-04:00');
  // Venta con guía, ya facturada en la factura 102 (la factura cita este documento).
  const gd2 = emitir({
    tipo: 'GUIA_DESPACHO', motivo: 'VENTA', emisor, destinatario: { rif: fac2.receptor.rif, nombre: fac2.receptor.nombre },
    direccionDestino: 'Urb. El Paraíso, calle 3, casa 15, Caracas', transporte: { ...transporte, placa: 'AC456EF', vehiculo: 'Moto Empire Horse 150' }, conPrecios: true,
    lineas: [{ cantidad: 2, unidad: 'UND', descripcion: 'Filtro de aire', precioUnitario: 35, pesoUnitarioKg: 0.4 }],
  }, '2026-12-04T08:00:00-04:00');
  dpcFacturar(STORE, gd2.id, { facturaId: fac2.id }, ctxDe(getDocument));
  // Traslado entre almacenes: sin precios ni destinatario; ya entregado.
  const t = emitir({
    tipo: 'GUIA_DESPACHO', motivo: 'TRASLADO_ALMACENES', emisor, direccionDestino: 'Galpón 2, Zona Industrial La Yaguara, Caracas', transporte,
    lineas: [{ cantidad: 12, unidad: 'CAJA', descripcion: 'Resmas de papel carta', pesoUnitarioKg: 25 }, { cantidad: 150, unidad: 'KG', descripcion: 'Material de embalaje', pesoUnitarioKg: 1 }],
  }, '2026-12-09T09:00:00-04:00');
  t.entregadaEn = '2026-12-10T10:00:00-04:00';
  // Reparación, sin precios.
  emitir({
    tipo: 'ORDEN_ENTREGA', motivo: 'REPARACION', emisor, destinatario: { rif: 'J-29876543-2', nombre: 'PAPELERÍA CENTRAL C.A.' },
    direccionDestino: 'Av. Urdaneta, Caracas', transporte,
    lineas: [{ cantidad: 1, unidad: 'UND', descripcion: 'Impresora láser para reparación', pesoTotalKg: 18.4 }],
  }, '2026-12-11T09:30:00-04:00');
  // Consignación anulada, con su motivo.
  const anulada = emitir({
    tipo: 'ORDEN_ENTREGA', motivo: 'CONSIGNACION', emisor, destinatario: { rif: 'J-30987654-1', nombre: 'COMERCIAL ORIENTE C.A.' },
    direccionDestino: 'Av. 5 de Julio, Puerto La Cruz', transporte,
    lineas: [{ cantidad: 20, unidad: 'PAQ', descripcion: 'Cuadernos de 100 hojas (paquete de 10)', pesoUnitarioKg: 3.2 }],
  }, '2026-12-08T11:00:00-04:00');
  Object.assign(anulada, { vigencia: 'ANULADA', anuladaEn: '2026-12-08T15:00:00-04:00', motivoAnulacion: 'El cliente canceló el pedido antes del traslado.' });
}

const TITULOS = { 404: 'No encontrado', 409: 'Conflicto', 423: 'Firma bloqueada' };
const problema = ex => { const status = ex.status ?? 500; return { title: TITULOS[status] ?? 'Solicitud inválida', status, codigo: ex.codigo ?? null, detail: ex.message, ...(ex.campos ? { campos: ex.campos } : {}) }; };

// Un solo punto de entrada para el servidor. Devuelve { status, json } o { status, xml }; los errores salen como problema JSON.
export function operarDispatch(method, path, body, getDocument, query, headers = {}) {
  try {
    if (method === 'POST' && path === '/dispatches') {
      const key = headers['idempotency-key'];
      if (!key) throw dpcFalla(422, 'Falta la cabecera Idempotency-Key.', 'IDEMPOTENCY_KEY_REQUERIDA');
      if (IDEM.has(key)) return { status: 200, json: dpcVista(STORE.find(d => d.id === IDEM.get(key))) };
      const r = dpcOperar(STORE, method, path, body, ctxDe(getDocument), query);
      IDEM.set(key, r.id);
      return { status: 201, json: r };
    }
    const r = dpcOperar(STORE, method, path, body, ctxDe(getDocument), query);
    return typeof r === 'string' ? { status: 200, xml: r } : { status: 200, json: r };
  } catch (ex) {
    return { status: ex.status ?? 500, json: problema(ex) };
  }
}
export const getDispatch = id => STORE.find(d => d.id === id) ?? null;

// Proforma que cita un despacho (despachoReferido / guiaReferida): se valida al guardarla. Lanza el problema del core, o devuelve la referencia (o null).
export function citarDespacho(body, getDocument) {
  seed(getDocument);
  return dpcCitar(STORE, body);
}
// Devuelve { status, json } listo para enviar si la cita no es válida; null si está bien.
export function problemaDeCita(body, getDocument) {
  try { citarDespacho(body, getDocument); return null; } catch (ex) { return { status: ex.status ?? 500, json: problema(ex) }; }
}
// Al emitir la factura de una proforma que citaba un despacho, lo vincula (misma operación).
export const vincularAlEmitir = (despachoId, factura) => dpcAlFacturar(STORE, despachoId, factura, dpcCaracasIso(new Date()));

// Documentos que una factura cita en su encabezado (art. 13): solo los de venta con factura posterior que sigan vigentes.
export const guiasDeFactura = facturaId => STORE.filter(d => !d.origenFactura && d.factura?.id === facturaId && d.vigencia !== 'ANULADA');
