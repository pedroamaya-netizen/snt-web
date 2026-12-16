// Simulador de firma de facturas (solo con `npm run demo`): /api/v1/firmas con operacion EMITIR_FACTURA.
// Imita el flujo de la app SENIAT: la firma queda PENDIENTE y se confirma con «Simular confirmación en la app»
// (o con la clave). Al confirmar se emite la factura de demostración (mock/documents.mjs).
import { buildInvoice, issueInvoice } from './documents.mjs';

const FIRMAS = new Map();
let seq = 0;

export function crearFirma({ operacion, solicitud }) {
  if (operacion !== 'EMITIR_FACTURA') return null;
  const preview = buildInvoice(solicitud);
  const id = `demo-firma-${++seq}`;
  const ahora = new Date();
  const f = {
    id, operacion, estado: 'PENDIENTE', codigoQr: `https://demo.invalid/firma/${id}`,
    creadaEl: ahora.toISOString(), venceEl: new Date(ahora.getTime() + 10 * 60000).toISOString(),
    resumen: { tipo: 'FACTURA', receptorNombre: preview.receptor.nombre, receptorRif: preview.receptor.rif, totalPagar: preview.totales.totalPagar, referenciaNumero: null },
    certificado: { serie: 'DEMO-0001', titular: solicitud.emisor?.nombre ?? 'Titular de demostración' },
    documentoId: null, firmante: null, metodo: null, solicitud,
  };
  FIRMAS.set(id, f);
  return f;
}

export const getFirma = id => FIRMAS.get(id) ?? null;

export function confirmarFirma(id, metodo = 'BIOMETRIA_APP') {
  const f = FIRMAS.get(id);
  if (!f || f.estado !== 'PENDIENTE') return f ?? null;
  const d = issueInvoice(f.solicitud, f.certificado.titular);
  Object.assign(f, { estado: 'CONFIRMADA', documentoId: d.id, metodo });
  return f;
}

export function cancelarFirma(id) {
  const f = FIRMAS.get(id);
  if (f && f.estado === 'PENDIENTE') f.estado = 'CANCELADA';
  return f ?? null;
}

const pub = f => { const { solicitud, ...rest } = f; return rest; };
export { pub as publicFirma };
