/* =============================================================================
 * PROTOTIPO · Firma simulada de la factura FUERA del servidor local (Vercel / GitHub)
 *
 * En local (`node server.mjs --demo`) el servidor de demostración confirma la firma «desde el teléfono» (mock/firmas.mjs + mock/documents.mjs).
 * En Vercel no corre ese servidor: la proforma la guarda el backend real y la firma real exige la app SENIAT con el certificado, así que la
 * prueba de experiencia se quedaba en «Esperando la firma en la app…». Aquí se simula SOLO en el navegador:
 *   · se recuerda la solicitud que se envió al guardar la proforma (POST /api/invoicing/proformas);
 *   · el botón «Simular la firma en la app (demostración)» arma la factura emitida en el navegador (misma forma que mock/documents.mjs);
 *   · el cliente HTTP (axios) contesta la consulta de la proforma como «convertida» y entrega esa factura; también la mezcla en los
 *     listados de emitidas. Todo vive en localStorage; no se envía nada al backend y el documento lleva la leyenda «simulado».
 * Se activa solo si la página no es localhost (allí ya lo hace el servidor). Se inserta en useResource-Dqc0iPjj.js (donde vive axios).
 * ========================================================================== */
// `localStorage.setItem('snt.sim.forzar','1')` lo fuerza también en localhost (solo para probarlo).
const SIM_ACTIVO = typeof location !== `undefined` && (!/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) || localStorage.getItem(`snt.sim.forzar`) === `1`);
const SIM_KEY = `snt.sim.firma.v1`;
const simLeer = () => { try { return JSON.parse(localStorage.getItem(SIM_KEY) || `{}`); } catch { return {}; } };
const simGuardar = o => { try { localStorage.setItem(SIM_KEY, JSON.stringify(o)); } catch {} };
const simR2 = n => Math.round(n * 100) / 100;
const SIM_TASA = { G: 0.16, R: 0.08, A: 0.31, E: 0 };
const SIM_ETQ = { G: `16 % (general)`, R: `8 % (reducida)`, A: `16 % + 15 % adicional`, E: `Exento (E)` };
const simPad8 = n => String(n).padStart(8, `0`);

function simTotales(items, s) {
  const base = { G: 0, R: 0, A: 0, E: 0 };
  for (const it of items) base[it.alicuota] = simR2(base[it.alicuota] + it.monto);
  const iva = Object.fromEntries(Object.entries(base).map(([k, v]) => [k, simR2(v * SIM_TASA[k])]));
  const ivaTotal = simR2(iva.G + iva.R + iva.A);
  const subtotal = simR2(base.G + base.R + base.A + base.E);
  const total = simR2(subtotal + ivaTotal);
  const P = Math.min(simR2((s.promociones ?? []).reduce((a, p) => a + Number(p.monto || 0), 0)), total);
  const neto = simR2(total - P);
  const especial = s.emisorTipo === `ESPECIAL`;
  const parteDivisasBs = s.formaPago === `DIVISAS` ? neto : s.formaPago === `MIXTO` && s.tasaBcv ? simR2(Number(s.montoDivisas || 0) * s.tasaBcv) : 0;
  const igtf = especial ? simR2(parteDivisasBs * 0.03) : 0;
  return {
    baseGeneral: base.G, baseReducida: base.R, montoExento: base.E, ivaGeneral: iva.G, ivaReducida: iva.R, baseAdicional: base.A, ivaAdicional: iva.A,
    ivaTotal, subtotal, total, ...(P > 0 ? { promociones: P, totalNeto: neto } : {}), igtf, totalPagar: simR2(neto + igtf),
  };
}

function simMonedaReferencia(s, totalPagar) {
  const B = window.__sntBcv, r = s.monedaReferencia;
  if (!B || !r || !B.isForeign(r.codigo)) return null;
  const ref = B.foreignReference(B.parseAmount(Number(totalPagar)), r.codigo, r.tasa ? { [r.codigo]: r.tasa } : undefined);
  return { codigo: ref.codigo, tasa: ref.tasa, totalDivisa: Number(ref.totalDivisa) / 100 };
}

// Misma forma que buildInvoice/buildIssued de mock/documents.mjs.
function simArmarFactura(s, n, fecha) {
  const items = (s.items ?? []).map((it, i) => ({
    linea: i + 1, descripcion: it.descripcion, cantidad: Number(it.cantidad), precio: Number(it.precio), alicuota: it.alicuota, alicuotaEtiqueta: SIM_ETQ[it.alicuota],
    monto: simR2(Number(it.cantidad) * Number(it.precio)),
    ...(it.precioDivisa != null && s.monedaReferencia ? { precioDivisa: Number(it.precioDivisa) } : {}),
  }));
  const receptor = s.clienteGeneral
    ? { rif: `-1`, nombre: `Cliente`, domicilio: null, telefono: null, correo: null, especial: false }
    : { telefono: null, correo: null, domicilio: null, ...s.receptor };
  const t = simTotales(items, s);
  const rif = String(s.emisor?.rif ?? s.emisorRif ?? ``);
  return {
    id: `sim-fac-${simPad8(n)}-${rif.replace(/-/g, ``).toLowerCase()}`, tipo: `FACTURA`, tipoEtiqueta: `Factura`, estado: `EMITIDO`, lugarEmision: s.lugarEmision || `Caracas`,
    emisor: { ...s.emisor, rif, especial: s.emisorTipo === `ESPECIAL`, tipoContribuyente: s.emisorTipo ?? `ORDINARIO`, contribuyenteFormal: s.emisorTipo === `FORMAL` },
    receptor, items,
    promociones: (s.promociones ?? []).map(p => ({ descripcion: p.descripcion, monto: simR2(Number(p.monto)), lineaRegalo: p.lineaRegalo })),
    formaPago: s.formaPago, medioPago: s.medioPago ?? (s.formaPago === `BOLIVARES` ? `Transferencia bancaria` : `Transferencia en divisas`),
    condicionPago: s.condicionPago ?? `CONTADO`, diasCredito: s.diasCredito ?? null, banco: null,
    tasaBcv: s.tasaBcv ?? null, equivalenteDivisas: s.tasaBcv ? simR2(t.totalPagar / s.tasaBcv) : null,
    montoDivisas: s.formaPago === `MIXTO` ? Number(s.montoDivisas || 0) : null,
    monedaReferencia: simMonedaReferencia(s, t.totalPagar),
    totales: t, qrUrl: null, referencia: null, motivo: null, tipoAjuste: null, vigenciaDias: null, venceEl: null, facturaId: null,
    numero: simPad8(n), numeroControl: `00-${simPad8(n)}`, fechaEmision: fecha, fechaAsignacionControl: fecha,
    firma: { firmante: s.emisor?.nombre ?? `Usuario`, enNombreDe: null, fecha, metodo: `BIOMETRIA_APP`, certificado: `FIRMA SIMULADA (DEMOSTRACIÓN)` },
    huella: `sim` + Date.parse(fecha).toString(16).padStart(61, `0`),
    leyendas: [`Documento simulado (demostración): no existe en el SENIAT ni tiene validez fiscal.`],
  };
}

const simRuta = c => { try { return new URL(c.url, c.baseURL || location.origin).pathname; } catch { return String(c.url ?? ``); } };
const simJson = d => { if (typeof d !== `string`) return d; try { return JSON.parse(d); } catch { return null; } };
const simRespuesta = (c, data) => ({ data, status: 200, statusText: `OK`, headers: {}, config: c, request: {} });

// Adaptador de axios: contesta lo simulado y deja pasar el resto al adaptador normal (`real`).
async function invSimAdapter(c, real) {
  if (!SIM_ACTIVO) return real();
  const ruta = simRuta(c), metodo = String(c.method ?? `get`).toLowerCase();
  const st = simLeer();
  // 1) Al guardar la proforma se recuerda la solicitud (se necesita para armar la factura simulada).
  const m = /^\/api\/invoicing\/proformas(?:\/([^/]+))?$/.exec(ruta);
  if (m && (metodo === `post` || metodo === `put`)) {
    const resp = await real();
    const id = m[1] ?? simJson(resp.data)?.id;
    const body = simJson(c.data);
    if (id && body) { const o = simLeer(); o.solicitudes = { ...(o.solicitudes ?? {}), [id]: body }; simGuardar(o); }
    return resp;
  }
  const d = /^\/api\/invoicing\/documents\/([^/]+)$/.exec(ruta);
  if (d && metodo === `get`) {
    const id = decodeURIComponent(d[1]);
    if (id.startsWith(`sim-fac-`)) { const f = st.docs?.find(x => x.id === id); if (f) return simRespuesta(c, f); }
    const facId = st.convertidas?.[id];
    if (facId) {   // la proforma ya «la firmó el teléfono»: se contesta como convertida
      const resp = await real();
      const prf = simJson(resp.data);
      if (prf && typeof prf === `object`) return { ...resp, data: { ...prf, estado: `PROFORMA_CONVERTIDA`, facturaId: facId } };
      return resp;
    }
  }
  // 2) Listados de emitidas: se agregan las facturas simuladas.
  if (ruta === `/api/invoicing/documents` && metodo === `get` && st.docs?.length) {
    const resp = await real();
    const lista = simJson(resp.data);
    const p = c.params ?? {};
    if (Array.isArray(lista) && p.rol !== `RECIBIDOS`) {
      const propias = st.docs.filter(x => !p.tipo || x.tipo === p.tipo);
      return { ...resp, data: [...propias, ...lista] };
    }
    return resp;
  }
  return real();
}

// Botón «Simular la firma en la app (demostración)»: arma la factura con la solicitud guardada y marca la proforma como convertida.
async function invSimularFirma(proformaId) {
  const o = simLeer();
  let s = o.solicitudes?.[proformaId];
  if (!s || !Array.isArray(s.items)) {   // proforma guardada antes de esta versión: se arma con el documento que devuelve el backend
    const r = await fetch(`/api/invoicing/documents/${encodeURIComponent(proformaId)}`, { credentials: `include`, headers: { Accept: `application/json` } }).catch(() => null);
    const doc = r && r.ok ? await r.json().catch(() => null) : null;
    if (!doc || !Array.isArray(doc.items)) throw new Error(`No se pudo leer la proforma para simular la firma: vuelve a pedir la firma.`);
    s = { ...doc, emisorRif: doc.emisor?.rif, emisorTipo: doc.emisor?.tipoContribuyente };
  }
  o.docs = o.docs ?? [];
  const n = 900001 + (o.seq ?? 0);
  const f = simArmarFactura(s, n, new Date().toISOString());
  o.seq = (o.seq ?? 0) + 1;
  o.docs.unshift(f);
  o.convertidas = { ...(o.convertidas ?? {}), [proformaId]: f.id };
  simGuardar(o);
  return f;
}
window.__sntSim = { activo: SIM_ACTIVO, simular: invSimularFirma };
