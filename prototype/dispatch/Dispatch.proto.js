/* =============================================================================
 * PROTOTIPO · Órdenes de entrega y guías de despacho electrónicas — FLUJO ÚNICO
 * Alineado con el contrato del core-facturador (rama feature/fe_despacho-flujo-unico) y con la demo local de Guillermo
 * (demo-oe-gd-local.zip, 15/12/2026). Base normativa (sin verificar contra la Gaceta): Providencia SNAT/2011/0071, arts. 13, 22 y 23.
 *
 * Las reglas de negocio (modelo, validaciones, pesos, precios, facturación, entregas) viven en dispatch-core.mjs, que el build inserta
 * delante de este archivo (funciones dpc*, constantes DPC_*) y que también usa mock/dispatch.mjs.
 *
 * - La orden de entrega y la guía de despacho son el MISMO documento: el tipo solo cambia el nombre y la numeración. Las dos pueden
 *   salir de una factura ya emitida (toda o por partes) o ir antes de ella (venta por facturar) o amparar un traslado sin venta.
 * - Tres datos independientes: vigencia (Emitida/Anulada), facturación (Pendiente/Facturada/No aplica) y entrega (entregadaEn).
 * - Precio: obligatorio con motivo Venta, ausente en el traslado entre almacenes, opcional en los demás; con factura se copia sin IVA.
 * - Peso obligatorio cuando la unidad no es de medida (KG, TON, LT, M3).
 * - Sin «Marcar entregada» (se quitó el 16/12/2026), borradores ni «cerrar sin factura». Anular deja 15 s para deshacer.
 * - Ninguna de las dos genera débito fiscal ni se registra en el Libro de Ventas.
 *
 * Se concatena detrás de CreditNote.proto.js dentro de DocumentsRoute-D1lkfvub.js (usa ncEl y las
 * variables del chunk; además: k = useSearchParams, fn = descargar blob, cn = ícono de descarga,
 * Ot = logo, Tn = carga de imagen, ne = carga diferida, $ = colores del PDF, Q = márgenes, qr = ancho
 * de página carta). Rutas: /invoicing/issued?despacho=lista | nueva&tipo=…[&factura=…] | ver&id=…
 * ========================================================================== */

const DP_TIPOS = {
  ORDEN_ENTREGA: { label: `Orden de entrega`, plural: `Órdenes de entrega`, nueva: `Nueva orden de entrega`, tone: `info` },
  GUIA_DESPACHO: { label: `Guía de despacho`, plural: `Guías de despacho`, nueva: `Nueva guía de despacho`, tone: `warning` },
};
const DP_GRACIA_S = 15;   // segundos para deshacer «Marcar entregada» (y, además, una anulación) antes de que quede firme
const DP_MOTIVOS = Object.entries(DPC_MOTIVOS).map(([value, label]) => ({ value, label }));
const DP_MOTIVO = DPC_MOTIVOS;
const DP_UNIDAD_ETQ = { UND: `Unidad`, CAJA: `Caja`, BULTO: `Bulto`, PAQ: `Paquete`, DOC: `Docena`, PAR: `Par`, KG: `Kilogramo`, TON: `Tonelada`, LT: `Litro`, M3: `Metro cúbico` };
const DP_PESO_BASE = { KG: 1, TON: 1000 };
const DP_RIF_CI = /^[VEJGPC]-?\d{6,9}(-?\d)?$/i;
const DP_PLACA = /^[A-Z0-9]{5,8}$/;
const DP_CEDULA = /^[VEP]-?\d{6,9}$/i;
// Leyenda normativa del documento (parametrizable sin recompilar con window.__ENV__.DESPACHO_LEYENDA).
const dpLeyendaNorma = () => (window.__ENV__ && window.__ENV__.DESPACHO_LEYENDA)
  || `El número de control lo asigna el Sistema de Facturación Electrónica del SENIAT.`;
const DP_LEYENDAS = [
  `Este documento debe acompañar la mercancía durante todo el traslado (impreso o en formato digital verificable).`,
  `No genera débito fiscal ni se registra en el Libro de Ventas.`,
];
const DP_LEYENDA_PRECIOS = `Este documento no da derecho a crédito fiscal ni sustituye la factura.`;
// Pie del documento (modelo de Teo, foto del 16/12/2026; por confirmar). Configurable con window.__ENV__.DESPACHO_PIE.
const DP_PIE = (typeof window !== `undefined` && window.__ENV__ && window.__ENV__.DESPACHO_PIE) ? [window.__ENV__.DESPACHO_PIE] : [
  `Este documento no da derecho a crédito fiscal. Emitido conforme a las Providencias Administrativas SNAT/2011/00071 y SNAT/2024/000102.`,
  `Imprenta digital autorizada mediante Providencia SENIAT/INTI/2021 000001 de fecha 19-01-2021. CORPORACIÓN UNIDIGITAL 1220, ITFB, C.A. J-40148330-5, Av. Francisco de Miranda, Edif. Torre Europa, piso 8, of. 8B1, Urb. Campo Alegre, Caracas (Chacao), Miranda, zona postal 1060. Tel. +58 (212) 650-2030.`,
];
const dpHoraLarga = iso => (iso ? new Date(iso).toLocaleTimeString(`es-VE`, { timeZone: `America/Caracas`, hour: `2-digit`, minute: `2-digit`, second: `2-digit` }) : `—`);
// «Consultar»: nombre (y domicilio) de un RIF o cédula. null = no existe; undefined = no se pudo consultar.
async function dpConsultar(rif) {
  const id = String(rif ?? ``).replace(/[\s-]/g, ``).toUpperCase();
  try {
    const r = await fetch(`/api/taxpayers/billing-parties/${encodeURIComponent(id)}`, { credentials: `include`, headers: { Accept: `application/json` } });
    if (r.status === 404) return null;
    if (!r.ok) return undefined;
    const j = await r.json();
    return { nombre: j.namePrefix ? `${j.namePrefix} ${j.name}` : j.name, domicilio: j.fiscalAddress?.line ?? null };
  } catch { return undefined; }
}

const dpUrl = q => `/invoicing/issued?${new URLSearchParams({ despacho: `lista`, ...q }).toString()}`;
const dpFecha = iso => (iso ? new Date(iso).toLocaleDateString(`es-VE`, { timeZone: `America/Caracas`, day: `2-digit`, month: `2-digit`, year: `numeric` }) : `—`);
const dpHora = iso => (iso ? new Date(iso).toLocaleTimeString(`es-VE`, { timeZone: `America/Caracas`, hour: `2-digit`, minute: `2-digit` }) : `—`);
const dpFechaCorta = s => (s ? (/^\d{4}-\d{2}-\d{2}$/.test(s) ? s.split(`-`).reverse().join(`/`) : dpFecha(s)) : `—`);
const dpHoy = () => new Date().toLocaleDateString(`en-CA`, { timeZone: `America/Caracas` });
const dpQty = q => (Number(q) || 0).toLocaleString(`es-VE`, { maximumFractionDigits: 3 });
// Pesos: siempre con decimales (mínimo 2, hasta 3). dpDecStr = texto para un campo (sin separador de miles).
const dpPeso = q => (Number(q) || 0).toLocaleString(`es-VE`, { minimumFractionDigits: 2, maximumFractionDigits: 3 });
const dpDecStr = (q, dec) => (Number(q) || 0).toLocaleString(`es-VE`, { minimumFractionDigits: dec ?? 2, maximumFractionDigits: dec ?? 3, useGrouping: false });
const dpMonto = q => (Number(q) || 0).toLocaleString(`es-VE`, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const dpPlaca = s => String(s ?? ``).toUpperCase().replace(/[\s-]/g, ``);
const dpEnc = encodeURIComponent;
// Tipo de vehículo en texto (null si el documento es anterior y solo trae «vehiculo»).
const dpTipoVehiculo = tr => DPC_TIPOS_VEHICULO.find(t => t.valor === tr?.tipoVehiculo)?.etiqueta ?? null;
// Texto de la relación con la factura (igual en pantalla y PDF).
const dpTextoFactura = d => (d.factura
  ? (d.origenFactura ? `Entrega de la factura Nº ${d.factura.numero} · control ${d.factura.numeroControl ?? `—`} · ${dpFecha(d.factura.fechaEmision)}` : `Facturada en la factura Nº ${d.factura.numero} del ${dpFecha(d.factura.fechaEmision)}`)
  : d.vigencia === `ANULADA` ? `No aplica (documento anulado)` : d.facturacion === `NO_APLICA` ? `No aplica (traslado sin venta)` : `Pendiente: la factura debe indicar el número y la fecha de este documento`);

/* ---------- Respaldo local ----------
 * Si el backend no tiene /api/invoicing/dispatches (404/405/5xx o sin red), las órdenes y guías se guardan en este navegador
 * (localStorage) con las MISMAS reglas del mock (dispatch-core.mjs). El resto de errores (401, 422…) se muestran tal cual.
 * Son documentos de demostración, sin validez fiscal. */
const DP_KEY = `snt.despachos.v2`;
const DP_KEY_PESOS = `snt.despachos.pesos.v1`;
let dpCuenta = { rif: ``, nombre: `` };
const dpClaves = new Map();   // Idempotency-Key -> id (respaldo local)
const dpLoad = () => { try { return JSON.parse(localStorage.getItem(DP_KEY) || `[]`); } catch { return []; } };
const dpSave = l2 => { try { localStorage.setItem(DP_KEY, JSON.stringify(l2)); } catch {} };
// Peso unitario que se usó la última vez con cada descripción (sustituye al catálogo, que aquí no guarda pesos).
const dpPesosMem = () => { try { return JSON.parse(localStorage.getItem(DP_KEY_PESOS) || `{}`); } catch { return {}; } };
const dpClaveDesc = d => String(d ?? ``).trim().toLowerCase().normalize(`NFD`).replace(/[̀-ͯ]/g, ``);
const dpRecordarPesos = filas => { const m = dpPesosMem(); for (const f of filas) { const u = ncParse(f.pesoU); if (f.descripcion?.trim() && u > 0) m[dpClaveDesc(f.descripcion)] = u; } try { localStorage.setItem(DP_KEY_PESOS, JSON.stringify(m)); } catch {} };

// Datos del emisor (domicilio fiscal) desde el perfil del RIF; vacío si no se encuentra (el formulario lo pide).
async function dpEmisorLocal() {
  let domicilio = ``;
  try {
    const r = await fetch(`/api/taxpayers/profile/me`, { credentials: `include` });
    const pf = r.ok ? await r.json() : null;
    const ad = pf?.fiscalAddress ?? pf?.address;
    if (ad) domicilio = [`building`, `buildingType`, `roadType`, `road`, `sector`, `sectorType`, `parish`, `municipality`, `city`, `state`].map(x => ad[x]).filter(v => typeof v === `string` && v.trim()).join(`, `);
  } catch {}
  return { rif: dpCuenta.rif || ``, nombre: dpCuenta.nombre || ``, domicilio };
}
async function dpFacturas() { try { return (await Yt.get()) ?? []; } catch { return []; } }

async function dpLocalApi(path, method, body, clave) {
  const store = dpLoad();
  const [facturas, emisor] = await Promise.all([dpFacturas(), dpEmisorLocal()]);
  const ctx = {
    getFactura: id => facturas.find(f => f.id === id) ?? null,
    emisorDe: () => emisor,
    firmante: dpCuenta.nombre || `Usuario`, ahora: dpcCaracasIso(new Date()),
    nuevoId: tipo => `local-${tipo === `GUIA_DESPACHO` ? `gd` : `oe`}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 4)}`,
    siguienteControl: () => `00-${String(900000 + store.filter(d => d.numeroControl).length + 1).padStart(8, `0`)}`,
    leyendas: [`Documento de demostración (prototipo): no tiene validez fiscal.`],
  };
  const [ruta, qs] = path.split(`?`);
  if (method === `POST` && ruta === `/dispatches` && clave && dpClaves.has(clave)) { const d = store.find(x => x.id === dpClaves.get(clave)); if (d) return dpcVista(d); }
  const r = dpcOperar(store, method, ruta, body, ctx, new URLSearchParams(qs ?? ``));
  if (method !== `GET`) dpSave(store);
  if (method === `POST` && ruta === `/dispatches` && clave) dpClaves.set(clave, r.id);
  return r;
}

// `texto`: pide el XML. `clave`: Idempotency-Key (obligatoria al emitir).
async function dpApi(path, { method = `GET`, body, signal, texto, clave } = {}) {
  const base = (window.__ENV__ && window.__ENV__.API_URL) || ``;
  let res = null;
  try {
    res = await fetch(`${base}/api/invoicing${path}`, {
      method, credentials: `include`, signal,
      headers: { Accept: texto ? `application/xml` : `application/json`, ...(body ? { 'Content-Type': `application/json` } : {}), ...(clave ? { 'Idempotency-Key': clave } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch (ex) { if (ex?.name === `AbortError`) throw ex; }
  // Sin endpoint (404/405/5xx) o sin red: respaldo local. El resto de errores (401, 422…) se muestra tal cual.
  if (!res || [404, 405, 501].includes(res.status) || res.status >= 500) return { data: await dpLocalApi(path, method, body, clave), demo: `local` };
  if (texto) return { data: res.ok ? await res.text() : ``, demo: res.headers.get(`x-demo-data`) === `1` };
  const data = await res.json().catch(() => null);
  if (!res.ok) throw Object.assign(new Error(data?.detail || data?.message || `No se pudo completar la operación. Inténtalo de nuevo.`), { codigo: data?.codigo ?? null });
  return { data, demo: res.headers.get(`x-demo-data`) === `1` };
}
const dpApiXml = async path => { const r = await dpApi(path, { texto: true }); return typeof r.data === `string` ? r.data : dpcXml(r.data); };

/* ---------- piezas ---------- */
function DpChip({ tone, children }) {
  const col = { info: [J.info, J.infoBg], warning: [`#8A5A00`, `#FFF4DE`], success: [`#1C7A4D`, `#EEF8F2`], neutral: [c[600], c[100]] }[tone] ?? [c[600], c[100]];
  return ncEl(p, { component: `span`, sx: { display: `inline-block`, px: `6px`, py: `1px`, borderRadius: `6px`, fontSize: 11, fontWeight: 700, color: col[0], bgcolor: col[1], whiteSpace: `nowrap` } }, children);
}

// Estado en tres datos: vigencia, facturación y entrega.
const DP_FACT_ETQ = { PENDIENTE: [`warning`, `Pendiente por facturar`], FACTURADA: [`success`, `Facturada`], NO_APLICA: [`neutral`, `No se factura`] };
function DpEstado({ doc }) {
  if (doc.vigencia === `ANULADA`) return ncEl(DpChip, { tone: `neutral` }, `Anulada`);
  const f = DP_FACT_ETQ[doc.facturacion] ?? DP_FACT_ETQ.NO_APLICA;
  return ncEl(g, { direction: `row`, sx: { gap: 0.5, flexWrap: `wrap` } }, ncEl(DpChip, { tone: f[0] }, f[1]));
}

function DpDato({ label, value }) {
  return ncEl(p, { sx: { minWidth: 0 } },
    ncEl(p, { sx: { fontSize: 11, color: `text.secondary` } }, label),
    ncEl(p, { sx: { fontSize: 13, color: c[900], overflowWrap: `anywhere` } }, value || `—`));
}

// Interruptor accesible (role=switch).
function DpInterruptor({ checked, onChange, label, hint, testid, disabled }) {
  return ncEl(p, { component: `button`, type: `button`, role: `switch`, 'aria-checked': !!checked, 'data-testid': testid, disabled, onClick: () => onChange(!checked),
    sx: { display: `flex`, alignItems: `flex-start`, gap: 1.5, textAlign: `left`, background: `none`, border: 0, p: 0, cursor: disabled ? `default` : `pointer`, font: `inherit`, color: `inherit`, opacity: disabled ? 0.5 : 1 } },
    ncEl(p, { component: `span`, sx: { position: `relative`, width: 36, height: 20, mt: `1px`, borderRadius: `10px`, bgcolor: checked ? J.info : c[600], flexShrink: 0, transition: `background .15s` } },
      ncEl(p, { component: `span`, sx: { position: `absolute`, top: 2, left: checked ? 18 : 2, width: 16, height: 16, borderRadius: `50%`, bgcolor: `common.white`, transition: `left .15s` } })),
    ncEl(p, { component: `span` },
      ncEl(p, { component: `span`, sx: { display: `block`, fontSize: 14, fontWeight: 600, color: c[900] } }, label),
      hint && ncEl(p, { component: `span`, sx: { display: `block`, fontSize: 12, color: `text.secondary` } }, hint)));
}

// Columnas según el documento (precios solo si se incluyeron; peso solo si alguna línea lo tiene).
const dpColumnas = doc => ({ precios: !!doc.conPrecios, peso: (doc.lineas ?? []).some(it => dpcPesoLinea(it) > 0) });

// Vista del documento en pantalla (mismo contenido que el PDF). Mismo formato que los demás documentos emitidos (factura, notas):
// recuadro con emisor y destinatario, datos del traslado, vehículo y conductor, y SOLO DESPUÉS el detalle de los ítems.
function DpDocumento({ doc }) {
  const t = DP_TIPOS[doc.tipo];
  const cols = dpColumnas(doc), tot = dpcTotales(doc);
  const tr = doc.transporte ?? {};
  const sec = title => ncEl(p, { sx: { fontSize: 12, fontWeight: 700, letterSpacing: `0.04em`, textTransform: `uppercase`, color: J.info, mb: 0.5 } }, title);
  const lin = (label, value) => ncEl(p, { key: label, sx: { fontSize: 13, lineHeight: `19px`, color: c[900], overflowWrap: `anywhere` } }, ncEl(`strong`, null, `${label}: `), value || `—`);
  const par = (a, b) => ncEl(p, { key: a[0], sx: { display: `flex`, flexWrap: `wrap`, columnGap: 3, fontSize: 13, lineHeight: `19px`, color: c[900] } }, [a, b].map(([k, v]) => ncEl(p, { key: k, component: `span`, sx: { overflowWrap: `anywhere` } }, ncEl(`strong`, null, `${k}: `), v || `—`)));
  const th = (txt, right) => ncEl(`th`, { style: right ? { textAlign: `right`, paddingLeft: 12 } : undefined }, txt);
  const num2 = v => ({ textAlign: `right`, paddingLeft: 12, fontVariantNumeric: `tabular-nums`, whiteSpace: `nowrap`, ...v });
  return ncEl(p, { component: `article`, 'aria-label': t.label, 'data-testid': `dp-document`, sx: { p: { xs: 2, sm: 4 }, bgcolor: `common.white`, borderRadius: `12px`, border: `1px solid ${c[200]}`, display: `flex`, flexDirection: `column`, gap: 2 } },
    ncEl(p, { sx: { display: `flex`, justifyContent: `space-between`, gap: 2, flexWrap: `wrap` } },
      ncEl(p, { component: `img`, src: Ot, alt: `SENIAT`, sx: { height: 36, objectFit: `contain` } }),
      ncEl(p, { sx: { textAlign: `right` } },
        ncEl(p, { sx: { fontSize: 18, fontWeight: 800, color: l[900], letterSpacing: `0.03em` } }, t.label.toUpperCase()),
        doc.vigencia === `ANULADA` && ncEl(p, { sx: { fontSize: 12, fontWeight: 800, color: J.danger } }, `ANULADA${doc.motivoAnulacion ? ` · ${doc.motivoAnulacion}` : ``}`),
        ncEl(p, { sx: { fontSize: 15, fontWeight: 800, color: l[900] } }, doc.numero ? `Nº ${doc.numero}` : `Nº se asigna al emitir`),
        // Referencia cruzada: la factura asociada va en el encabezado (como en las notas de crédito y débito).
        doc.factura && ncEl(p, { sx: { fontSize: 12, fontWeight: 700, color: c[900] }, 'data-testid': `dp-ref-factura` }, `Factura asociada: Nº ${doc.factura.numero} del ${dpFecha(doc.factura.fechaEmision)}`),
        ncEl(p, { sx: { fontSize: 12, color: `text.secondary` } }, `Nº de control: `, ncEl(`strong`, null, doc.numeroControl ?? `se asigna al emitir`)),
        ncEl(p, { sx: { fontSize: 12, color: `text.secondary` } }, `Fecha de emisión: `, ncEl(`strong`, null, dpFecha(doc.fechaEmision))),
        ncEl(p, { sx: { fontSize: 12, color: `text.secondary` } }, `Hora de emisión: `, ncEl(`strong`, null, dpHoraLarga(doc.fechaEmision))))),
    ncEl(p, { 'data-testid': `dp-recuadro-partes`, sx: { display: `grid`, gridTemplateColumns: { xs: `1fr`, sm: `1fr 1fr` }, gap: 2.5, p: 2, borderRadius: `12px`, border: `1px solid ${c[200]}` } },
      ncEl(p, null, sec(`Emisor`),
        lin(`Nombre o Razón Social`, doc.emisor?.nombre), lin(`RIF/CI`, doc.emisor?.rif), lin(`Domicilio Fiscal`, doc.emisor?.domicilio)),
      ncEl(p, null, sec(`Destinatario`),
        lin(`Nombre o Razón Social`, doc.destinatario?.nombre), lin(`RIF/CI`, doc.destinatario?.rif), lin(`Dirección de destino`, doc.direccionDestino))),
    // Traslado, vehículo y conductor en su propio recuadro (igual que emisor y destinatario), antes del detalle de ítems.
    ncEl(p, { 'data-testid': `dp-datos-traslado`, sx: { display: `grid`, gridTemplateColumns: { xs: `1fr`, sm: `1fr 1fr` }, gap: 2.5, p: 2, borderRadius: `12px`, border: `1px solid ${c[200]}` } },
      ncEl(p, { sx: { gridColumn: { sm: `1 / -1` } } }, sec(`Traslado`),
        lin(`Motivo del traslado`, `${DP_MOTIVO[doc.motivo] ?? doc.motivo ?? `—`}${doc.motivoDescripcion ? `: ${doc.motivoDescripcion}` : ``}`), lin(`Factura`, dpTextoFactura(doc))),
      ncEl(p, null, sec(`Vehículo`),
        dpTipoVehiculo(tr) ? lin(`Tipo`, dpTipoVehiculo(tr)) : lin(`Vehículo`, tr.vehiculo),
        par([`Marca`, tr.marca], [`Modelo`, tr.modelo]), par([`Placa`, tr.placa], [`Nº de transporte`, tr.numeroTransporte])),
      ncEl(p, null, sec(`Conductor`),
        lin(`Nombre`, tr.conductorNombre), par([`Identificación`, tr.conductorCedula], [`Tipo de licencia`, tr.licencia]), lin(`Nro. de contacto`, tr.contacto))),
    ncEl(p, null,
      ncEl(p, { sx: { overflowX: `auto` } },
        ncEl(p, { component: `table`, 'aria-label': `Ítems trasladados`, sx: { width: `100%`, borderCollapse: `collapse`, fontSize: 13, '& th': { fontSize: 13, fontWeight: 700, color: c[900], textAlign: `left`, pb: 0.75, borderBottom: `1px solid ${c[200]}` }, '& td': { py: 0.75, borderBottom: `1px solid ${c[100]}`, verticalAlign: `top` } } },
          ncEl(`thead`, null, ncEl(`tr`, null, th(`Cant.`), th(`Concepto / Descripción`), th(`Unidad`), cols.peso && th(`Peso (kg)`, true), cols.precios && th(`Precio unit. (Bs.)`, true), cols.precios && th(`Subtotal ref. (Bs.)`, true))),
          ncEl(`tbody`, null, (doc.lineas ?? []).map((it, i) => ncEl(`tr`, { key: i },
            ncEl(`td`, { style: { whiteSpace: `nowrap`, paddingRight: 12, fontWeight: 700, fontVariantNumeric: `tabular-nums` } }, dpQty(it.cantidad)),
            ncEl(`td`, null, it.descripcion),
            ncEl(`td`, { style: { paddingRight: 12 } }, it.unidad),
            cols.peso && ncEl(`td`, { style: num2() }, dpcPesoLinea(it) ? dpPeso(dpcPesoLinea(it)) : `—`),
            cols.precios && ncEl(`td`, { style: num2() }, it.precioUnitario ? dpMonto(it.precioUnitario) : `—`),
            cols.precios && ncEl(`td`, { style: num2() }, it.precioUnitario ? dpMonto(dpcSubtotal(it)) : `—`)))))),
      doc.conPrecios
        ? ncEl(p, { sx: { mt: 1, textAlign: `right` } },
          ncEl(p, { sx: { fontSize: 13, color: c[900] } }, `Total referencial: `, ncEl(`strong`, null, `Bs. ${dpMonto(tot.total)}`)),
          ncEl(p, { sx: { fontSize: 11, fontWeight: 700, color: c[900] } }, DP_LEYENDA_PRECIOS))
        : ncEl(p, { sx: { mt: 0.75, fontSize: 11, color: `text.secondary` } }, `Documento sin precios ni IVA: solo ampara el traslado de los ítems.`)),
    ncEl(p, { sx: { fontSize: 11, lineHeight: `17px`, color: `text.secondary`, borderTop: `1px solid ${c[200]}`, pt: 1.5 } },
      DP_PIE.map((x, i) => ncEl(p, { key: `pie` + i, sx: { fontWeight: i === 0 ? 700 : 400, color: i === 0 ? c[900] : `text.secondary` } }, x)),
      ncEl(p, { sx: { fontWeight: 700, color: c[900] } }, doc.firma ? `DOCUMENTO EMITIDO ELECTRÓNICAMENTE · NO REQUIERE SELLO HÚMEDO` : `Documento sin emitir (vista previa)`),
      doc.firma && ncEl(p, null, `Firmado por ${doc.firma.firmante} el ${dpFecha(doc.firma.fecha)} ${dpHora(doc.firma.fecha)} · ${doc.firma.certificado}`),
      doc.huella && ncEl(p, { sx: { overflowWrap: `anywhere` } }, `Huella (SHA-256): ${doc.huella}`),
      ncEl(p, null, dpLeyendaNorma()),
      DP_LEYENDAS.map((x, i) => ncEl(p, { key: i }, x)),
      (doc.leyendas ?? []).map((x, i) => ncEl(p, { key: `l${i}` }, x))));
}

/* ---------- PDF (carta vertical) ---------- */
async function dpPdf(doc) {
  const [{ default: JsPdf }, logo] = await Promise.all([
    ne(() => import(`./jspdf.es.min-CyMZxnj0.js`).then(e => e.t), __vite__mapDeps([0, 1, 2])), Tn(Ot)]);
  const t = DP_TIPOS[doc.tipo];
  const cols = dpColumnas(doc), tot = dpcTotales(doc);
  const pdf = new JsPdf({ orientation: `portrait`, unit: `pt`, format: `letter` });
  pdf.setProperties({ title: `${t.label} Nº ${doc.numero}`, author: doc.emisor?.nombre ?? ``, creator: `SENIAT Portal Web` });
  const W = qr, L = Q.left, R = W - Q.right, CW = R - L;
  let y = Q.top;
  if (logo) pdf.addImage(logo.dataUrl, `PNG`, L, y, logo.width / logo.height * 30, 30);
  else { pdf.setFont(`helvetica`, `bold`); pdf.setFontSize(14); pdf.setTextColor(...$.brand); pdf.text(`SENIAT`, L, y + 16); }
  // La denominación legal exacta va siempre en el encabezado, lleve o no precios.
  pdf.setFont(`helvetica`, `bold`); pdf.setTextColor(...$.brand); pdf.setFontSize(13); pdf.text(t.label.toUpperCase(), R, y + 8, { align: `right` });
  pdf.setFontSize(12); pdf.text(`Nº ${doc.numero}`, R, y + 22, { align: `right` });
  pdf.setFont(`helvetica`, `normal`); pdf.setFontSize(7.5); pdf.setTextColor(...$.ink);
  pdf.text(`Nº de control: ${doc.numeroControl}`, R, y + 33, { align: `right` });
  pdf.text(`Fecha de emisión: ${dpFecha(doc.fechaEmision)}`, R, y + 43, { align: `right` });
  pdf.text(`Hora de emisión: ${dpHoraLarga(doc.fechaEmision)}`, R, y + 53, { align: `right` });
  let yh = y + 53;
  if (doc.factura) { yh += 10; pdf.setFont(`helvetica`, `bold`); pdf.text(`Factura asociada: Nº ${doc.factura.numero} del ${dpFecha(doc.factura.fechaEmision)}`, R, yh, { align: `right` }); pdf.setFont(`helvetica`, `normal`); }
  if (doc.vigencia === `ANULADA`) { yh += 10; pdf.setFont(`helvetica`, `bold`); pdf.setTextColor(193, 32, 55); pdf.text(`ANULADA`, R, yh, { align: `right` }); pdf.setTextColor(...$.ink); }
  y = Math.max(y + 60, yh + 8);
  const block = (title, rows, x, w, y0) => {
    pdf.setFillColor(...$.shade); pdf.rect(x, y0 - 9, w, 13, `F`);
    pdf.setFont(`helvetica`, `bold`); pdf.setFontSize(7.5); pdf.setTextColor(...$.brand); pdf.text(title, x + 4, y0);
    let yy = y0 + 13;
    for (const row of rows) {
      if (Array.isArray(row[0])) {   // dos campos en la misma línea
        let xx = x + 4;
        for (const [k2, v2] of row) {
          pdf.setFont(`helvetica`, `bold`); pdf.setTextColor(...$.ink); const l2 = `${k2}: `; pdf.text(l2, xx, yy);
          pdf.setFont(`helvetica`, `normal`); const t2 = String(v2 || `—`); pdf.text(t2, xx + pdf.getTextWidth(l2), yy);
          xx += pdf.getTextWidth(l2 + t2) + 18;
        }
        yy += 10; continue;
      }
      const [k, v] = row;
      pdf.setFont(`helvetica`, `bold`); pdf.setTextColor(...$.ink); const lab = `${k}: `; pdf.text(lab, x + 4, yy);
      pdf.setFont(`helvetica`, `normal`);
      const lines = pdf.splitTextToSize(String(v ?? `—`), w - 8 - pdf.getTextWidth(lab));
      lines.forEach((ln, i) => pdf.text(ln, x + 4 + pdf.getTextWidth(lab), yy + i * 10)); yy += Math.max(1, lines.length) * 10;
    }
    return yy;
  };
  const half = (CW - 12) / 2;
  const y1 = block(`EMISOR`, [[`Nombre o razón social`, doc.emisor?.nombre], [`RIF`, doc.emisor?.rif], [`Domicilio fiscal`, doc.emisor?.domicilio]], L, half, y);
  const y2 = block(`DESTINATARIO`, [[`Nombre o razón social`, doc.destinatario?.nombre], [`RIF`, doc.destinatario?.rif], [`Dirección de destino`, doc.direccionDestino]], L + half + 12, half, y);
  y = Math.max(y1, y2) + 12;
  const tv = doc.transporte ?? {};
  // Reunión 16/12 (tarde): toda la información (traslado, vehículo y conductor) va antes del detalle de los ítems.
  y = block(`TRASLADO`, [[`Motivo del traslado`, `${DP_MOTIVO[doc.motivo] ?? doc.motivo}${doc.motivoDescripcion ? `: ${doc.motivoDescripcion}` : ``}`], [`Factura`, dpTextoFactura(doc)]], L, CW, y) + 8;
  y = block(`VEHÍCULO`, [dpTipoVehiculo(tv) ? [`Tipo`, dpTipoVehiculo(tv)] : [`Vehículo`, tv.vehiculo], [[`Marca`, tv.marca], [`Modelo`, tv.modelo]], [[`Placa`, tv.placa], [`Nº de transporte`, tv.numeroTransporte]]], L, CW, y) + 8;
  y = block(`CONDUCTOR`, [[`Nombre`, tv.conductorNombre], [[`Identificación`, tv.conductorCedula], [`Tipo de licencia`, tv.licencia]], [`Nro. de contacto`, tv.contacto]], L, CW, y) + 12;
  // Tabla de bienes: Cant., Concepto / Descripción, Unidad (más el peso y los precios si los hay).
  pdf.setFillColor(...$.shade); pdf.rect(L, y - 9, CW, 13, `F`);
  pdf.setFont(`helvetica`, `bold`); pdf.setFontSize(7.5); pdf.setTextColor(...$.brand); pdf.text(`ÍTEMS TRASLADADOS`, L + 4, y);
  y += 14; pdf.setFontSize(7); pdf.setTextColor(...$.ink);
  let x = R; const col = {};
  if (cols.precios) { col.sub = x; x -= 72; col.pre = x; x -= 72; }
  if (cols.peso) { col.peso = x; x -= 56; }
  const cU = x - 64, cC = L, cD = L + 46, wD = cU - 6 - cD;
  const head = () => {
    pdf.setFont(`helvetica`, `bold`);
    pdf.text(`Cant.`, cC, y); pdf.text(`Concepto / Descripción`, cD, y); pdf.text(`Unidad`, cU, y);
    if (cols.peso) pdf.text(`Peso (kg)`, col.peso, y, { align: `right` });
    if (cols.precios) { pdf.text(`Precio unit. (Bs.)`, col.pre, y, { align: `right` }); pdf.text(`Subtotal ref. (Bs.)`, col.sub, y, { align: `right` }); }
    y += 4; pdf.setDrawColor(...$.rule); pdf.setLineWidth(0.5); pdf.line(L, y, R, y); y += 10;
  };
  head();
  for (const it of doc.lineas ?? []) {
    pdf.setFont(`helvetica`, `normal`);
    const lines = pdf.splitTextToSize(String(it.descripcion), wD);
    const h = Math.max(1, lines.length) * 9 + 3;
    if (y + h > 792 - 130) { pdf.addPage(); y = Q.top + 8; head(); pdf.setFont(`helvetica`, `normal`); }
    pdf.setFont(`helvetica`, `bold`); pdf.text(dpQty(it.cantidad), cC, y); pdf.setFont(`helvetica`, `normal`);
    lines.forEach((ln, i) => pdf.text(ln, cD, y + i * 9));
    pdf.text(String(it.unidad), cU, y);
    if (cols.peso) pdf.text(dpcPesoLinea(it) ? dpPeso(dpcPesoLinea(it)) : `—`, col.peso, y, { align: `right` });
    if (cols.precios) { pdf.text(it.precioUnitario ? dpMonto(it.precioUnitario) : `—`, col.pre, y, { align: `right` }); pdf.text(it.precioUnitario ? dpMonto(dpcSubtotal(it)) : `—`, col.sub, y, { align: `right` }); }
    y += h;
  }
  pdf.setDrawColor(...$.rule); pdf.line(L, y - 4, R, y - 4); y += 8;
  if (doc.conPrecios) {
    // Total REFERENCIAL: nunca se llama «Factura» ni se desglosa IVA ni crédito fiscal.
    pdf.setFont(`helvetica`, `bold`); pdf.setFontSize(8); pdf.text(`Total referencial: Bs. ${dpMonto(tot.total)}`, R, y, { align: `right` }); y += 10;
    pdf.setFontSize(7); pdf.text(DP_LEYENDA_PRECIOS, R, y, { align: `right` }); y += 14;
  } else y += 4;
  if (y > 792 - 120) { pdf.addPage(); y = Q.top + 8; }   // el pie necesita sitio
  pdf.setFont(`helvetica`, `bold`); pdf.setFontSize(7.5); pdf.setTextColor(...$.ink);
  pdf.text(`DOCUMENTO EMITIDO ELECTRÓNICAMENTE · NO REQUIERE SELLO HÚMEDO`, L, y); y += 10;
  pdf.setFont(`helvetica`, `normal`); pdf.setFontSize(6.8); pdf.setTextColor(...$.secondary);
  const foot = [
    ...DP_PIE,
    doc.firma ? `Firmado por ${doc.firma.firmante} el ${dpFecha(doc.firma.fecha)} ${dpHora(doc.firma.fecha)} · ${doc.firma.certificado}` : null,
    doc.huella ? `Huella (SHA-256): ${doc.huella}` : null,
    dpLeyendaNorma(), ...DP_LEYENDAS, ...(doc.conPrecios ? [DP_LEYENDA_PRECIOS] : []), ...(doc.leyendas ?? []),
  ].filter(Boolean);
  for (const f of foot) { const ls = pdf.splitTextToSize(f, CW); ls.forEach(ln => { if (y > 792 - 40) { pdf.addPage(); y = Q.top + 8; pdf.setFont(`helvetica`, `normal`); pdf.setFontSize(6.8); pdf.setTextColor(...$.secondary); } pdf.text(ln, L, y); y += 8.5; }); }
  return pdf.output(`blob`);
}

/* ---------- lista ---------- */
const DP_FILTROS = [
  [``, `Todos los estados`], [`PENDIENTE`, `Pendiente por facturar`], [`FACTURADA`, `Facturada`], [`NO_APLICA`, `No se factura`],
  [`ANULADA`, `Anulada`],
];
const dpPasaFiltro = (d, f) => !f || (f === `ANULADA` ? d.vigencia === `ANULADA` : d.vigencia !== `ANULADA` && (f === `POR_ENTREGAR` ? !d.entregadaEn : f === `ENTREGADA` ? !!d.entregadaEn : d.facturacion === f));

function DpLista() {
  const nav = te();
  const [sp] = k();
  const tipoF = sp.get(`tipo`) ?? ``, estadoF = sp.get(`estado`) ?? ``;
  const list = mt();
  const { run } = list;
  (0, Y.useEffect)(() => { Tt(); run(sig => dpApi(`/dispatches`, { signal: sig })); }, [run]);
  const todos = list.data?.data ?? [];
  const docs = todos.filter(d => (!tipoF || d.tipo === tipoF) && dpPasaFiltro(d, estadoF));
  const porFacturar = todos.filter(dpcPuedeFacturar).length;
  const ir = q => nav(dpUrl(q), { replace: true });
  const acciones = ncEl(g, { direction: `row`, sx: { gap: 1, flexWrap: `wrap` } },
    ncEl(n, { variant: `contained`, color: `secondary`, onClick: () => nav(dpUrl({ despacho: `nueva`, tipo: `GUIA_DESPACHO` })) }, DP_TIPOS.GUIA_DESPACHO.nueva),
    ncEl(n, { variant: `outlined`, color: `secondary`, onClick: () => nav(dpUrl({ despacho: `nueva`, tipo: `ORDEN_ENTREGA` })) }, DP_TIPOS.ORDEN_ENTREGA.nueva));
  return ncEl(p, null,
    ncEl(b, { eyebrow: `Facturación electrónica`, title: `Órdenes y guías de despacho`, subtitle: `Amparan el traslado de la mercancía: sin IVA (el precio, si lo llevan, es referencial) y fuera del libro de ventas.`, maxWidth: o.wide, meta: acciones }),
    ncEl(g, { spacing: 2.5, sx: { maxWidth: o.wide, mx: `auto`, px: { xs: 2, sm: 4 }, py: 3 } },
      ncEl(t, { severity: `info` }, `La orden de entrega y la guía de despacho amparan lo mismo: el tipo solo cambia el nombre del documento y su numeración. Amparan la mercancía que sale de una factura emitida (toda o por partes), la venta que facturas después o un traslado sin venta. No generan débito fiscal ni se registran en el Libro de Ventas.`),
      porFacturar > 0 && ncEl(t, { severity: `warning` }, ncEl(`strong`, null, `${porFacturar} ${porFacturar === 1 ? `documento pendiente por facturar` : `documentos pendientes por facturar`}. `), `Ábrelo y usa «Facturar»: la factura indicará su número y fecha. Debe emitirse en el mismo período en que salió la mercancía.`),
      ncEl(g, { direction: { xs: `column`, sm: `row` }, sx: { gap: 1.5 } },
        ncEl(y, { select: true, size: `small`, label: `Documento`, value: tipoF, sx: { width: { xs: `100%`, sm: 240 } }, onChange: ev => ir({ ...(ev.target.value ? { tipo: ev.target.value } : {}), ...(estadoF ? { estado: estadoF } : {}) }) },
          [[``, `Todos los documentos`], [`ORDEN_ENTREGA`, `Órdenes de entrega`], [`GUIA_DESPACHO`, `Guías de despacho`]].map(([v, lb]) => ncEl(E, { key: v, value: v }, lb))),
        ncEl(y, { select: true, size: `small`, label: `Estado`, value: estadoF, sx: { width: { xs: `100%`, sm: 240 } }, onChange: ev => ir({ ...(tipoF ? { tipo: tipoF } : {}), ...(ev.target.value ? { estado: ev.target.value } : {}) }) },
          DP_FILTROS.map(([v, lb]) => ncEl(E, { key: v, value: v }, lb)))),
      list.error ? ncEl(i, { message: list.error, onRetry: () => run(sig => dpApi(`/dispatches`, { signal: sig })) })
        : !list.data ? ncEl(p, { sx: { display: `flex`, justifyContent: `center`, py: 6 } }, ncEl(h, { color: `secondary`, 'aria-label': `Cargando` }))
        : ncEl(p, { sx: { borderRadius: `16px`, border: `1px solid ${c[200]}`, bgcolor: `common.white`, overflowX: `auto` } },
          ncEl(p, { component: `table`, sx: { width: `100%`, minWidth: 760, borderCollapse: `collapse`, fontSize: 13, '& th': { fontSize: 11, fontWeight: 600, color: `text.secondary`, textAlign: `left`, px: 2, py: 1.25, borderBottom: `1px solid ${c[200]}` }, '& td': { px: 2, py: 1.25, borderBottom: `1px solid ${c[100]}`, verticalAlign: `top` } } },
            ncEl(`thead`, null, ncEl(`tr`, null, [`Documento`, `Nº de control`, `Fecha`, `Destinatario`, `Motivo`, `Factura`, ``].map(hd => ncEl(`th`, { key: hd }, hd)))),
            ncEl(`tbody`, null,
              docs.length === 0 ? ncEl(`tr`, null, ncEl(`td`, { colSpan: 7, style: { textAlign: `center`, padding: 32, color: c[600] } }, todos.length === 0 ? `Todavía no has emitido órdenes ni guías de despacho.` : `Ningún despacho coincide con el filtro.`))
                : docs.map(d => ncEl(`tr`, { key: d.id, 'data-testid': `dp-row` },
                  ncEl(`td`, null, ncEl(p, { sx: { fontWeight: 600, color: c[900], whiteSpace: `nowrap` } }, `Nº ${d.numero}`),
                    ncEl(g, { direction: `row`, sx: { gap: 0.5, mt: 0.5, flexWrap: `wrap` } }, ncEl(DpChip, { tone: DP_TIPOS[d.tipo].tone }, DP_TIPOS[d.tipo].label), ncEl(DpEstado, { doc: d }))),
                  ncEl(`td`, { style: { color: J.info, whiteSpace: `nowrap` } }, d.numeroControl ?? `—`),
                  ncEl(`td`, { style: { whiteSpace: `nowrap` } }, dpFecha(d.fechaEmision)),
                  ncEl(`td`, null, ncEl(p, { sx: { color: c[900] } }, d.destinatario?.nombre || `—`), ncEl(p, { sx: { fontSize: 11, color: `text.secondary` } }, d.destinatario?.rif)),
                  ncEl(`td`, null, DP_MOTIVO[d.motivo] ?? d.motivo ?? `—`),
                  ncEl(`td`, { style: { whiteSpace: `nowrap` } }, d.factura ? `Nº ${d.factura.numero}` : d.facturacion === `PENDIENTE` ? `Sin factura todavía` : `No aplica`),
                  ncEl(`td`, { style: { textAlign: `right` } }, ncEl(n, { variant: `outlined`, color: `secondary`, size: `small`, onClick: () => nav(dpUrl({ despacho: `ver`, id: d.id })) }, `Ver`)))))))));
}

/* ---------- nuevo documento ---------- */
const dpOk = s => { const v = ncParse(s); return Number.isFinite(v) && v > 0 ? v : 0; };
const dpNumStr = v => String(Math.round(v * 1000) / 1000).replace(`.`, `,`);
const dpFilaVacia = () => ({ descripcion: ``, cant: ``, unidad: `UND`, precio: ``, pesoU: ``, pesoT: ``, pesoManual: false });
// Cambia un campo de la fila y mantiene coherentes cantidad, peso unitario y peso total:
//  · peso unitario o cantidad → peso total = cantidad × unitario;
//  · peso total escrito a mano (lote pesado en báscula) → manda, se limpia el unitario y la cantidad ya no lo recalcula.
function dpFilaCambia(f, campo, valor) {
  const x = { ...f, [campo]: valor };
  if (campo === `pesoT`) { x.pesoManual = valor !== ``; if (x.pesoManual) x.pesoU = ``; }
  else if (campo === `pesoU`) x.pesoManual = false;
  else if (campo === `unidad` && !dpOk(x.pesoU) && DP_PESO_BASE[valor] && !x.pesoManual) x.pesoU = dpDecStr(DP_PESO_BASE[valor]);
  if (campo !== `pesoT` && !x.pesoManual) { const u = dpOk(x.pesoU), q = dpOk(x.cant); x.pesoT = u && q ? dpDecStr(u * q) : ``; }
  return x;
}
// Campos de una fila: cantidad, unidad, (precio), peso unitario y peso total.
function DpCamposMedida({ fila, cambiar, modoPrecio, precioFijo, errCant, helperCant, errPrecio, errPeso, etiqueta }) {
  const solo = v => v.replace(/[^\d.,]/g, ``);
  const campo = (label, value, onChange, extra = {}) => ncEl(y, { size: `small`, label, value, onChange: ev => onChange(solo(ev.target.value)), slotProps: { htmlInput: { inputMode: `decimal`, 'aria-label': `${label}${etiqueta ? ` de ${etiqueta}` : ``}` } }, ...extra });
  const pesoReq = dpcPesoRequerido(fila.unidad);
  // Al salir del campo se completan los decimales (precio: 2; pesos: 2 a 3). Un peso total escrito a mano sigue siendo «medido».
  const completar = (k, v, dec) => { const num = ncParse(v); if (!(num > 0)) return; const nuevo = dpDecStr(num, dec); if (nuevo !== v) cambiar(k, nuevo); };
  return ncEl(p, { sx: { display: `flex`, gap: 1.5, flexWrap: `wrap`, alignItems: `flex-start` } },
    campo(`Cantidad`, fila.cant, v => cambiar(`cant`, v), { error: !!errCant, helperText: errCant ?? helperCant, sx: { width: 150 } }),
    ncEl(y, { select: true, size: `small`, label: `Unidad de medida`, value: fila.unidad, onChange: ev => cambiar(`unidad`, ev.target.value), sx: { width: 190 } },
      Object.keys(DP_UNIDAD_ETQ).map(u => ncEl(E, { key: u, value: u }, `${u} · ${DP_UNIDAD_ETQ[u]}`))),
    modoPrecio === `copiado`
      ? ncEl(y, { size: `small`, label: `Precio unitario (Bs.)`, value: precioFijo != null ? dpMonto(precioFijo) : ``, disabled: true, helperText: `Copiado de la factura, sin IVA`, sx: { width: 180 } })
      : modoPrecio !== `ninguno` && campo(`Precio unitario (Bs.)`, fila.precio, v => cambiar(`precio`, v), { onBlur: () => completar(`precio`, fila.precio, 2), error: !!errPrecio, helperText: errPrecio ?? `Referencial, sin IVA`, sx: { width: 180 } }),
    campo(`Peso unitario (kg)`, fila.pesoU, v => cambiar(`pesoU`, v), { onBlur: () => completar(`pesoU`, fila.pesoU, undefined), error: !!errPeso, helperText: errPeso ?? (pesoReq ? `Obligatorio: ${fila.unidad} no es de medida` : `Opcional`), sx: { width: 170 } }),
    campo(`Peso total (kg)`, fila.pesoT, v => cambiar(`pesoT`, v), { onBlur: () => completar(`pesoT`, fila.pesoT, undefined), helperText: fila.pesoManual ? `Medido: no se recalcula` : `Cantidad × peso unitario`, sx: { width: 170 } }));
}

function DpNueva({ tipo: tipoInicial, facturaId }) {
  const nav = te();
  const docs = mt(), desp = mt();
  const { run: runDocs } = docs, { run: runDesp } = desp;
  (0, Y.useEffect)(() => { Tt(); runDocs(() => Yt.get()); runDesp(sig => dpApi(`/dispatches`, { signal: sig })); }, [runDocs, runDesp]);
  const [tipo, setTipo] = (0, Y.useState)(tipoInicial);
  const [conFac, setConFac] = (0, Y.useState)(!!facturaId);     // mercancía YA facturada
  const [facId, setFacId] = (0, Y.useState)(facturaId ?? ``);
  const [dest, setDest] = (0, Y.useState)({ rif: ``, nombre: `` });
  const [direccion, setDireccion] = (0, Y.useState)(``);
  const [motivo, setMotivo] = (0, Y.useState)(`VENTA`);
  const [motivoDetalle, setMotivoDetalle] = (0, Y.useState)(``);
  const [trans, setTrans] = (0, Y.useState)({ tipoVehiculo: ``, marca: ``, modelo: ``, placa: ``, numeroTransporte: ``, contacto: ``, conductorCedula: ``, conductorNombre: `` });
  const [busq, setBusq] = (0, Y.useState)(``);          // buscador de factura
  const [consulta, setConsulta] = (0, Y.useState)({});    // clave -> { busy, msg }
  const [domicilio, setDomicilio] = (0, Y.useState)(``);
  const [conPreciosSel, setConPrecios] = (0, Y.useState)(false);   // solo cuenta en los motivos de precio libre
  const [entregas, setEntregas] = (0, Y.useState)({});      // con factura: linea -> fila (cantidad vacía = no sale ahora)
  const [libres, setLibres] = (0, Y.useState)([dpFilaVacia()]);
  const [step, setStep] = (0, Y.useState)(0);
  const [showErrors, setShowErrors] = (0, Y.useState)(false);
  const [confirmado, setConfirmado] = (0, Y.useState)(false);
  const [saving, setSaving] = (0, Y.useState)(false);
  const [saveError, setSaveError] = (0, Y.useState)(null);
  const clave = (0, Y.useRef)(null);
  // El domicilio fiscal sale del perfil del RIF; si no se encuentra, se escribe aquí.
  (0, Y.useEffect)(() => { let vivo = true; dpEmisorLocal().then(e => { if (vivo && e.domicilio) setDomicilio(d => d || e.domicilio); }); return () => { vivo = false; }; }, []);

  const facturas = (docs.data ?? []).filter(d => d.tipo === `FACTURA` && d.estado !== `ANULADO`);
  const factura = facturas.find(f => f.id === facId) ?? null;
  const modo = dpcModoPrecio(motivo, conFac);
  const conPrecios = modo === `copiado` || modo === `fijo` || (modo === `libre` && conPreciosSel);
  const pend = factura ? dpcPendientes(factura, desp.data?.data ?? []) : null;
  const qb = busq.trim().toLowerCase();
  const resultados = qb && !factura ? facturas.filter(f => [String(f.numero), String(f.numeroControl ?? ``), f.receptor.nombre, dpFecha(f.fechaEmision), String(f.fechaEmision ?? ``).slice(0, 10)].join(` `).toLowerCase().includes(qb)).slice(0, 6) : [];
  const sinPendiente = !!pend && [...pend.values()].every(x => x.pendiente <= 0);

  // Al elegir la factura se parte de cero: el destinatario es el cliente de la factura y la dirección se propone (editable).
  const elegirFactura = id => {
    setConFac(true); setBusq(``); setFacId(id); setEntregas({}); setShowErrors(false);
    const f = facturas.find(x => x.id === id);
    if (f && !direccion) setDireccion(f.receptor.domicilio ?? ``);
  };
  const quitarFactura = () => { setConFac(false); setEntregas({}); setFacId(``); setShowErrors(false); };
  // «Consultar»: completa el nombre desde el RIF o la cédula (clave: dest | cond).
  const consultar = async (clave, rif, alEncontrar) => {
    setConsulta(x => ({ ...x, [clave]: { busy: true } }));
    const r = await dpConsultar(rif);
    if (r) alEncontrar(r);
    setConsulta(x => ({ ...x, [clave]: { msg: r ? `Datos completados.` : r === null ? `No encontramos ese RIF o cédula: escribe el nombre.` : `No se pudo consultar ahora: escribe el nombre.` } }));
  };
  const consultable = v => /^[VEPJGC]-?\d{6,9}(-?\d)?$/i.test(String(v).trim());
  const cambiarEntrega = (linea, campo, valor) => setEntregas(prev => ({ ...prev, [linea]: dpFilaCambia(prev[linea] ?? dpFilaVacia(), campo, valor) }));
  const cambiarLibre = (ix, campo, valor) => setLibres(ls => ls.map((x, j) => (j === ix ? dpFilaCambia(x, campo, valor) : x)));
  const recordarPeso = ix => setLibres(ls => ls.map((x, j) => {
    if (j !== ix || x.pesoManual || dpOk(x.pesoU)) return x;
    const m = dpPesosMem()[dpClaveDesc(x.descripcion)];
    return m > 0 ? dpFilaCambia(x, `pesoU`, dpDecStr(m)) : x;
  }));
  const todoPendiente = () => setEntregas(() => Object.fromEntries((factura?.items ?? []).filter(it => (pend.get(it.linea)?.pendiente ?? 0) > 0).map(it => [it.linea, dpFilaCambia(dpFilaVacia(), `cant`, dpNumStr(pend.get(it.linea).pendiente))])));

  // Líneas y validación (mismos mensajes que el core).
  const errs = {};
  const lineas = [];
  const errPeso = (fila, kk) => { if (fila.pesoU && !dpOk(fila.pesoU)) errs[`w${kk}`] = `Peso mayor que cero, hasta 3 decimales.`; else if (fila.pesoT && !dpOk(fila.pesoT)) errs[`w${kk}`] = `Peso mayor que cero, hasta 3 decimales.`; else if (!dpOk(fila.pesoU) && !dpOk(fila.pesoT) && dpcPesoRequerido(fila.unidad)) errs[`w${kk}`] = `Indica el peso: ${fila.unidad} no es de peso ni de volumen.`; };
  const pesos = fila => ({ ...(dpOk(fila.pesoU) ? { pesoUnitarioKg: dpOk(fila.pesoU) } : {}), ...(dpOk(fila.pesoT) ? { pesoTotalKg: dpOk(fila.pesoT) } : {}) });
  if (conFac) {
    if (!factura) errs.factura = `Elige la factura que se entrega.`;
    else {
      for (const it of factura.items) {
        const e = entregas[it.linea]; if (!e || !e.cant.trim()) continue;
        const pp = pend.get(it.linea), q = ncParse(e.cant);
        if (!(q > 0)) errs[`l${it.linea}`] = `Cantidad mayor que cero, hasta 6 decimales.`;
        else if (q > pp.pendiente + 1e-9) errs[`l${it.linea}`] = pp.pendiente > 0 ? `Pasa de lo pendiente por despachar (${dpQty(pp.pendiente)}).` : `Ya se despachó todo lo facturado en esta línea.`;
        else lineas.push({ lineaFactura: it.linea, cantidad: q, unidad: e.unidad || `UND`, descripcion: it.descripcion, precioUnitario: dpcPrecioNeto(factura, it), ...pesos(e) });
        errPeso(e, `l${it.linea}`);
      }
      if (!lineas.length && !Object.keys(errs).some(x => x.startsWith(`l`))) errs.items = sinPendiente ? `Esta factura no tiene mercancía pendiente por despachar.` : `Indica la cantidad de al menos una línea de la factura.`;
    }
  } else {
    libres.forEach((it, ix) => {
      const vacia = !it.descripcion.trim() && !it.cant;
      if (vacia && libres.length > 1) return;
      const q = ncParse(it.cant);
      if (!it.descripcion.trim()) errs[`f${ix}`] = `Describe el ítem.`;
      else if (!(q > 0)) errs[`f${ix}`] = `Cantidad mayor que cero, hasta 6 decimales.`;
      else lineas.push({ cantidad: q, unidad: it.unidad || `UND`, descripcion: it.descripcion.trim(), ...(conPrecios ? { precioUnitario: dpOk(it.precio) } : {}), ...pesos(it) });
      if (conPrecios && !dpOk(it.precio)) errs[`p${ix}`] = modo === `fijo` ? `En una venta, indica el precio unitario.` : `Indica el precio o desactiva «Incluir precios».`;
      errPeso(it, `f${ix}`);
    });
    if (!lineas.length && !Object.keys(errs).some(x => x.startsWith(`f`))) errs.items = `Indica al menos un ítem a trasladar con su cantidad.`;
    if (!domicilio.trim()) errs.domicilio = `Falta tu domicilio fiscal: sin él no se emite el despacho.`;
    const destOpcional = motivo === `TRASLADO_ALMACENES`;
    if (!destOpcional || dest.rif.trim() || dest.nombre.trim()) {
      if (!DP_RIF_CI.test(dest.rif.trim())) errs.rif = `RIF no válido (ejemplo: J-41234567-8).`;
      if (!dest.nombre.trim()) errs.nombre = `Escribe el nombre o razón social de quien recibe.`;
    }
    if (motivo === `OTRO` && !motivoDetalle.trim()) errs.motivo = `Describe el motivo del traslado.`;
  }
  if (!direccion.trim()) errs.direccion = `Escribe la dirección de destino.`;
  if (!trans.tipoVehiculo) errs.tipoVehiculo = `Elige el tipo de vehículo.`;
  if (trans.contacto.trim() && !/^\d{7,15}$/.test(trans.contacto.replace(/[\s-]/g, ``))) errs.contacto = `Solo números (teléfono de contacto).`;
  if (!DP_PLACA.test(dpPlaca(trans.placa))) errs.placa = `Placa inválida (5 a 8 letras o números).`;
  if (!trans.conductorNombre.trim()) errs.conductorNombre = `Escribe el nombre del conductor.`;
  if (!DP_CEDULA.test(trans.conductorCedula.trim())) errs.conductorCedula = `Documento inválido (p. ej. V-12345678 o P-123456789).`;
  const hayErrores = Object.keys(errs).length > 0;
  const err = key => (showErrors ? errs[key] : undefined);

  const solicitud = {
    tipo,
    ...(conFac ? { facturaId: facId } : {
      emisor: { nombre: dpCuenta.nombre || `—`, domicilio: domicilio.trim() }, motivo, conPrecios,
      ...(motivo === `OTRO` ? { motivoDescripcion: motivoDetalle.trim() } : {}),
      ...(dest.rif.trim() || dest.nombre.trim() ? { destinatario: { rif: dest.rif.trim().toUpperCase(), nombre: dest.nombre.trim() } } : {}),
    }),
    direccionDestino: direccion.trim(),
    transporte: {
      placa: dpPlaca(trans.placa), tipoVehiculo: trans.tipoVehiculo,
      ...(trans.marca.trim() ? { marca: trans.marca.trim() } : {}), ...(trans.modelo.trim() ? { modelo: trans.modelo.trim() } : {}),
      ...(trans.numeroTransporte.trim() ? { numeroTransporte: trans.numeroTransporte.trim() } : {}), ...(trans.contacto.trim() ? { contacto: trans.contacto.replace(/[\s-]/g, ``) } : {}),
      conductorCedula: trans.conductorCedula.trim().toUpperCase(), conductorNombre: trans.conductorNombre.trim(),
    },
    lineas: lineas.map(({ descripcion, precioUnitario, ...r }) => (conFac ? r : { ...r, descripcion, ...(precioUnitario !== undefined ? { precioUnitario } : {}) })),
  };
  // Vista previa del documento (sin número ni firma) con los mismos cálculos del core.
  const preview = {
    tipo, numero: null, numeroControl: null, fechaEmision: new Date().toISOString(), firma: null, vigencia: `EMITIDA`, entregadaEn: null,
    facturacion: conFac ? `FACTURADA` : motivo === `VENTA` ? `PENDIENTE` : `NO_APLICA`, origenFactura: conFac ? facId : null,
    motivo: conFac ? `VENTA` : motivo, motivoDescripcion: motivo === `OTRO` && !conFac ? motivoDetalle.trim() : null, conPrecios,
    emisor: conFac && factura ? factura.emisor : { nombre: dpCuenta.nombre || `(datos de tu RIF)`, rif: dpCuenta.rif || `—`, domicilio: domicilio || `—` },
    destinatario: conFac && factura ? { rif: factura.receptor.rif, nombre: factura.receptor.nombre } : motivo === `TRASLADO_ALMACENES` && !dest.rif.trim() ? { rif: dpCuenta.rif, nombre: dpCuenta.nombre } : { rif: dest.rif.trim().toUpperCase(), nombre: dest.nombre.trim() },
    direccionDestino: direccion.trim(),
    transporte: { placa: dpPlaca(trans.placa), tipoVehiculo: trans.tipoVehiculo || null, marca: trans.marca.trim() || null, modelo: trans.modelo.trim() || null, numeroTransporte: trans.numeroTransporte.trim() || null, licencia: dpcLicencia(trans.tipoVehiculo), contacto: trans.contacto.replace(/[\s-]/g, ``) || null, conductorCedula: trans.conductorCedula.trim().toUpperCase(), conductorNombre: trans.conductorNombre.trim() },
    factura: conFac && factura ? { id: factura.id, numero: factura.numero, numeroControl: factura.numeroControl, fechaEmision: factura.fechaEmision } : null,
    lineas: lineas.map((l, ix) => ({ ...l, linea: ix + 1, pesoKg: dpcPesoLinea(l) || null })), leyendas: [],
  };
  const filasMem = (conFac ? Object.values(entregas) : libres).map(f => ({ ...f }));
  const tt = dpcTotales(preview);

  const emitir = async () => {
    setSaving(true); setSaveError(null);
    clave.current ??= (window.crypto?.randomUUID?.() ?? `k-${Date.now()}-${Math.random().toString(36).slice(2)}`);
    try {
      const { data } = await dpApi(`/dispatches`, { method: `POST`, body: { ...solicitud, firmaDispositivo: `demo` }, clave: clave.current });
      dpRecordarPesos(filasMem); Yt.invalidate?.();
      nav(dpUrl({ despacho: `ver`, id: data.id }), { replace: true });
    } catch (ex) { clave.current = null; setSaveError(ex.message); } finally { setSaving(false); }
  };
  const tt0 = DP_TIPOS[tipo];
  const header = ncEl(b, { eyebrow: `Facturación electrónica · Despacho`, title: tt0.nueva, maxWidth: o.wide },
    ncEl(p, { sx: { maxWidth: 420, mx: `auto`, mt: 1 } }, ncEl(At, { steps: [`Datos del traslado`, `Revisión y firma`], current: step, onStepClick: s => s < step && setStep(s) })));
  if (docs.error || desp.error) return ncEl(p, null, header, ncEl(p, { sx: { maxWidth: o.wide, mx: `auto`, px: { xs: 2, sm: 4 }, py: 3 } }, ncEl(i, { message: docs.error ?? desp.error, onRetry: () => { runDocs(() => Yt.get()); runDesp(sig => dpApi(`/dispatches`, { signal: sig })); } })));
  if (!docs.data || !desp.data) return ncEl(p, null, header, ncEl(p, { sx: { display: `flex`, justifyContent: `center`, py: 6 } }, ncEl(h, { color: `secondary`, 'aria-label': `Cargando` })));

  const field = (label, value, onChange, key, extra = {}) => ncEl(y, { size: `small`, label, value, onChange: ev => onChange(ev.target.value), error: !!err(key), helperText: err(key) ?? extra.helperText, required: true, fullWidth: true, ...extra });
  const ayudaDest = motivo === `TRASLADO_ALMACENES` ? `Si lo dejas vacío, eres tú mismo (traslado entre tus almacenes).` : null;

  return ncEl(p, { sx: { display: `flex`, flexDirection: `column`, minHeight: `100%` } }, header,
    ncEl(p, { sx: { width: `100%`, maxWidth: o.wide, mx: `auto`, px: { xs: 2, sm: 4 }, py: 3, flex: 1 } },
      step === 0 && ncEl(g, { spacing: 2.5 },
        ncEl(xn, { title: `Tipo de documento` },
          ncEl(g, { spacing: 1.5 },
            ncEl(y, { select: true, size: `small`, label: `¿Qué vas a emitir?`, value: tipo, onChange: ev => { setTipo(ev.target.value); setShowErrors(false); }, sx: { width: { xs: `100%`, sm: 320 } } },
              Object.entries(DP_TIPOS).map(([v, x]) => ncEl(E, { key: v, value: v }, x.label))),
            ncEl(p, { sx: { fontSize: 13, color: `text.secondary` } }, `Los dos documentos piden los mismos datos: el tipo solo cambia el nombre y la numeración.`))),
        ncEl(xn, { title: `Factura (opcional)`, subtitle: `Si la mercancía ya tiene factura, búscala: el sistema controla lo pendiente de cada línea. Sin factura, deja el campo vacío.` },
          ncEl(g, { spacing: 1 },
            !factura && ncEl(y, { size: `small`, label: `Buscar factura`, placeholder: `Número, número de control, nombre del cliente o fecha`, value: busq, onChange: ev => setBusq(ev.target.value), 'data-testid': `dp-buscar-factura`, sx: { width: { xs: `100%`, sm: 520 } },
              helperText: busq.trim() && !resultados.length ? `Ninguna factura coincide.` : undefined }),
            !factura && resultados.length > 0 && ncEl(p, { role: `listbox`, 'aria-label': `Facturas encontradas`, sx: { width: { xs: `100%`, sm: 520 }, border: `1px solid ` + c[200], borderRadius: `12px`, overflow: `hidden` } },
              resultados.map(f => ncEl(p, { key: f.id, component: `button`, type: `button`, role: `option`, 'data-testid': `dp-factura-opcion`, onClick: () => elegirFactura(f.id), sx: { display: `block`, width: `100%`, textAlign: `left`, background: `none`, border: 0, borderBottom: `1px solid ` + c[100], px: 1.5, py: 1, cursor: `pointer`, font: `inherit`, color: `inherit`, '&:hover': { bgcolor: c[100] } } },
                ncEl(p, { sx: { fontSize: 14, fontWeight: 600, color: c[900] } }, `Nº ${f.numero} · ${f.receptor.nombre}`),
                ncEl(p, { sx: { fontSize: 12, color: `text.secondary` } }, `Control ${f.numeroControl ?? `—`} · ${dpFecha(f.fechaEmision)}`)))),
            factura && ncEl(p, { sx: { display: `flex`, alignItems: `center`, justifyContent: `space-between`, gap: 1, flexWrap: `wrap`, p: `10px 14px`, borderRadius: `12px`, border: `1px solid ` + c[200] } },
              ncEl(p, null, ncEl(p, { sx: { fontSize: 14, fontWeight: 600, color: c[900] } }, `Factura Nº ${factura.numero} · ${factura.receptor.nombre}`),
                ncEl(p, { sx: { fontSize: 12, color: sinPendiente ? J.danger : `text.secondary` } }, sinPendiente ? `Ya se despachó todo lo facturado: no queda nada pendiente.` : `Destinatario: el cliente de la factura (${factura.receptor.rif}). Control ${factura.numeroControl ?? `—`} · ${dpFecha(factura.fechaEmision)}.`)),
              ncEl(n, { variant: `text`, color: `secondary`, size: `small`, onClick: quitarFactura }, `Quitar factura`)),
            showErrors && errs.factura && ncEl(p, { role: `alert`, sx: { fontSize: 13, color: J.danger } }, errs.factura))),
        !conFac && ncEl(xn, { title: `Motivo del traslado` },
          ncEl(g, { spacing: 1.5 },
            ncEl(p, { sx: { display: `grid`, gridTemplateColumns: { xs: `1fr`, sm: `260px 1fr` }, gap: 1.5 } },
              ncEl(y, { select: true, size: `small`, label: `Motivo`, value: motivo, onChange: ev => { setMotivo(ev.target.value); setConPrecios(false); } },
                DP_MOTIVOS.map(m => ncEl(E, { key: m.value, value: m.value }, m.label))),
              motivo === `OTRO` && field(`Describe el motivo`, motivoDetalle, v => setMotivoDetalle(v.slice(0, 250)), `motivo`)),
            ncEl(p, { sx: { fontSize: 12, color: `text.secondary` } }, motivo === `VENTA` ? `Una venta se factura después: desde el documento emitido tendrás el botón «Facturar». El precio es obligatorio.`
              : motivo === `TRASLADO_ALMACENES` ? `Un traslado entre almacenes no lleva precios ni hace falta destinatario.`
              : motivo === `OTRO` ? DPC_AYUDA_OTRO : `Un traslado sin venta no se factura. Los precios son opcionales.`))),
        ncEl(xn, { title: `Ítems que se trasladan`, subtitle: conFac ? `Escribe cuánto sale en este despacho de cada línea; deja vacía la que no sale ahora.` : `Qué y cuánto, con su peso. Sin IVA: el precio, si lo incluyes, es referencial.` },
          ncEl(g, { spacing: 1.5 },
            !conFac && modo !== `oculto` && ncEl(DpInterruptor, { testid: `dp-con-precios`, checked: conPrecios, disabled: modo === `fijo`, onChange: v => setConPrecios(v),
              label: `Incluir precios`,
              hint: modo === `fijo` ? `En una venta el precio va en todas las líneas: referencial, en bolívares y sin IVA.` : conPrecios ? `Se muestran precio unitario y subtotal referencial, con la leyenda «${DP_LEYENDA_PRECIOS}»` : `Opcional. Apagado: el documento solo lleva descripción, unidad, cantidad y peso.` }),
            conFac && factura && ncEl(p, { sx: { fontSize: 12, color: `text.secondary` } }, `Los precios se copian de la factura (referenciales, sin IVA): no se cambian aquí.`),
            conFac && factura && !sinPendiente && ncEl(n, { variant: `text`, color: `secondary`, size: `small`, sx: { alignSelf: `flex-start` }, onClick: todoPendiente }, `Despachar todo lo pendiente`),
            conFac && factura && factura.items.map(it => {
              const pp = pend.get(it.linea); const e = entregas[it.linea] ?? dpFilaVacia();
              const agotado = pp.pendiente <= 0;
              return ncEl(p, { key: it.linea, 'data-testid': `dp-line`, sx: { p: `10px 14px`, borderRadius: `12px`, border: `1px solid ${e.cant ? J.border : c[200]}`, opacity: agotado ? 0.6 : 1 } },
                ncEl(p, { sx: { fontSize: 14, fontWeight: 600, color: c[900] } }, `${it.linea}. ${it.descripcion}`),
                ncEl(p, { sx: { fontSize: 12, color: `text.secondary`, mb: agotado ? 0 : 1 } }, `Facturado: ${dpQty(pp.facturado)} · Ya despachado: ${dpQty(pp.entregado)} · Pendiente: ${dpQty(pp.pendiente)}`),
                !agotado && ncEl(DpCamposMedida, { fila: e, cambiar: (campo, v) => cambiarEntrega(it.linea, campo, v), modoPrecio: `copiado`, precioFijo: dpcPrecioNeto(factura, it), etiqueta: it.descripcion,
                  errCant: err(`l${it.linea}`), helperCant: `Máximo ${dpQty(pp.pendiente)}`, errPeso: err(`wl${it.linea}`) }));
            }),
            !conFac && libres.map((it, ix) => ncEl(p, { key: ix, 'data-testid': `dp-free-line`, sx: { p: `10px 14px`, borderRadius: `12px`, border: `1px solid ${c[200]}`, display: `flex`, flexDirection: `column`, gap: 1.5 } },
              ncEl(p, { sx: { display: `grid`, gridTemplateColumns: { xs: `1fr`, sm: `1fr auto` }, gap: 1.5, alignItems: `start` } },
                ncEl(y, { size: `small`, label: `Descripción detallada`, value: it.descripcion, error: !!err(`f${ix}`), helperText: err(`f${ix}`), onChange: ev => cambiarLibre(ix, `descripcion`, ev.target.value.slice(0, 250)), onBlur: () => recordarPeso(ix) }),
                ncEl(n, { color: `inherit`, size: `small`, disabled: libres.length === 1, onClick: () => setLibres(ls => ls.filter((_, j) => j !== ix)), sx: { mt: 0.5 } }, `Quitar`)),
              ncEl(DpCamposMedida, { fila: it, cambiar: (campo, v) => cambiarLibre(ix, campo, v), modoPrecio: conPrecios ? `libre` : `ninguno`, etiqueta: it.descripcion || `la línea ${ix + 1}`,
                errPrecio: err(`p${ix}`), errPeso: err(`wf${ix}`) }))),
            !conFac && ncEl(n, { variant: `text`, color: `secondary`, sx: { alignSelf: `flex-start` }, onClick: () => setLibres(ls => [...ls, dpFilaVacia()]) }, `+ Agregar ítem`),
            showErrors && errs.items && ncEl(p, { role: `alert`, sx: { fontSize: 13, color: J.danger } }, errs.items))),
        // Emisor y Receptor separados (uno al lado del otro en escritorio, con una flecha entre ambos).
        ncEl(p, { sx: { display: `grid`, gridTemplateColumns: { xs: `1fr`, md: `1fr auto 1fr` }, gap: { xs: 2.5, md: 1.5 }, alignItems: `stretch` }, 'data-testid': `dp-emisor-receptor` },
          ncEl(xn, { title: `Emisor`, subtitle: `Quien despacha la mercancía.` },
            ncEl(g, { spacing: 1.5 },
              ncEl(DpDato, { label: `Nombre o razón social`, value: conFac && factura ? factura.emisor?.nombre : dpCuenta.nombre }),
              ncEl(DpDato, { label: `RIF`, value: conFac && factura ? factura.emisor?.rif : dpCuenta.rif }),
              conFac ? ncEl(DpDato, { label: `Domicilio fiscal`, value: factura?.emisor?.domicilio })
                : field(`Domicilio fiscal`, domicilio, v => setDomicilio(v.slice(0, 250)), `domicilio`, { helperText: `Sale del perfil de tu RIF; corrígelo ahí si está desactualizado.` }))),
          ncEl(p, { 'aria-hidden': `true`, 'data-testid': `dp-flecha`, sx: { display: { xs: `none`, md: `flex` }, alignItems: `center`, justifyContent: `center`, fontSize: 28, color: c[600] } }, `→`),
          ncEl(xn, { title: `Receptor`, subtitle: `A quién y adónde va la mercancía.` },
            ncEl(g, { spacing: 1.5 },
              conFac && factura && ncEl(DpDato, { label: `Nombre o razón social`, value: factura.receptor?.nombre }),
              conFac && factura && ncEl(DpDato, { label: `RIF`, value: factura.receptor?.rif }),
              !conFac && ncEl(p, { sx: { display: `flex`, gap: 1, alignItems: `flex-start`, flexWrap: `wrap` } },
                ncEl(p, { sx: { flex: `1 1 260px`, minWidth: 0 } }, ncEl(RifCampo, { label: `RIF o cédula del destinatario`, value: dest.rif, onChange: v => { setDest(d => ({ ...d, rif: v })); setConsulta(x => ({ ...x, dest: undefined })); }, error: !!err(`rif`), helperText: err(`rif`) ?? consulta.dest?.msg ?? ayudaDest ?? undefined, required: motivo !== `TRASLADO_ALMACENES` })),
                ncEl(n, { variant: `outlined`, color: `secondary`, size: `small`, 'data-testid': `dp-consultar-destinatario`, disabled: !consultable(dest.rif) || consulta.dest?.busy, onClick: () => consultar(`dest`, dest.rif, r => { setDest(d => ({ ...d, nombre: (r.nombre ?? ``).slice(0, 150) })); if (r.domicilio && !direccion) setDireccion(r.domicilio.slice(0, 250)); }), sx: { height: 44, minWidth: 104, mt: 0, flexShrink: 0 } }, consulta.dest?.busy ? `Consultando…` : `Consultar`)),
              !conFac && field(`Nombre o razón social`, dest.nombre, v => setDest(d => ({ ...d, nombre: v.slice(0, 150) })), `nombre`, { required: motivo !== `TRASLADO_ALMACENES` }),
              field(`Dirección de destino`, direccion, v => setDireccion(v.slice(0, 250)), `direccion`)))),
        ncEl(xn, { title: `Vehículo y conductor`, subtitle: `El vehículo que traslada la mercancía y quien lo conduce.` },
          ncEl(g, { spacing: 1.5 },
            ncEl(p, { sx: { display: `grid`, gridTemplateColumns: { xs: `1fr`, sm: `1fr 1fr 1fr` }, gap: 1.5 } },
              ncEl(y, { select: true, size: `small`, label: `Tipo de vehículo`, value: trans.tipoVehiculo, required: true, onChange: ev => setTrans(x => ({ ...x, tipoVehiculo: ev.target.value })), error: !!err(`tipoVehiculo`), helperText: err(`tipoVehiculo`), 'data-testid': `dp-tipo-vehiculo` },
                DPC_TIPOS_VEHICULO.map(t2 => ncEl(E, { key: t2.valor, value: t2.valor }, t2.etiqueta))),
              field(`Marca`, trans.marca, v => setTrans(x => ({ ...x, marca: v.slice(0, 60) })), `marca`, { required: false }),
              field(`Modelo`, trans.modelo, v => setTrans(x => ({ ...x, modelo: v.slice(0, 60) })), `modelo`, { required: false }),
              field(`Placa`, trans.placa, v => setTrans(x => ({ ...x, placa: v.toUpperCase().slice(0, 15) })), `placa`),
              field(`Número de transporte (opcional)`, trans.numeroTransporte, v => setTrans(x => ({ ...x, numeroTransporte: v.slice(0, 30) })), `numeroTransporte`, { required: false }),
              ncEl(y, { size: `small`, label: `Tipo de licencia`, value: dpcLicencia(trans.tipoVehiculo) ?? ``, disabled: true, helperText: `Según el tipo de vehículo`, 'data-testid': `dp-licencia` })),
            ncEl(p, { sx: { display: `grid`, gridTemplateColumns: { xs: `1fr`, sm: `1fr 1fr 1fr` }, gap: 1.5 } },
              ncEl(p, { sx: { display: `flex`, gap: 1, alignItems: `flex-start`, gridColumn: { sm: `1 / 3` } } },
                ncEl(p, { sx: { flex: 1, minWidth: 0 } }, ncEl(RifCampo, { label: `Cédula del conductor`, tipos: [`V`, `E`, `P`], value: trans.conductorCedula, onChange: v => { setTrans(x => ({ ...x, conductorCedula: v })); setConsulta(x => ({ ...x, cond: undefined })); }, error: !!err(`conductorCedula`), helperText: err(`conductorCedula`) ?? consulta.cond?.msg, required: true })),
                ncEl(n, { variant: `outlined`, color: `secondary`, size: `small`, 'data-testid': `dp-consultar-conductor`, disabled: !consultable(trans.conductorCedula) || consulta.cond?.busy, onClick: () => consultar(`cond`, trans.conductorCedula, r => setTrans(x => ({ ...x, conductorNombre: (r.nombre ?? ``).slice(0, 150) }))), sx: { height: 44, minWidth: 104, mt: 0, flexShrink: 0 } }, consulta.cond?.busy ? `Consultando…` : `Consultar`)),
            ),
            ncEl(p, { sx: { display: `grid`, gridTemplateColumns: { xs: `1fr`, sm: `2fr 1fr` }, gap: 1.5 } },
              field(`Nombre del conductor`, trans.conductorNombre, v => setTrans(x => ({ ...x, conductorNombre: v.slice(0, 150) })), `conductorNombre`),
              field(`Nro. de contacto (opcional)`, trans.contacto, v => setTrans(x => ({ ...x, contacto: v.replace(/[^\d]/g, ``).slice(0, 15) })), `contacto`, { required: false, inputProps: { inputMode: `numeric` } }))),
          ncEl(p, { sx: { mt: 1.5, fontSize: 13, color: `text.secondary` }, 'data-testid': `dp-totales` },
            `Total ítems / unidades: `, ncEl(`strong`, null, dpQty(tt.unidades)),
            conPrecios && tt.total ? ` · Total referencial: Bs. ${dpMonto(tt.total)}` : ``))),
      step === 1 && ncEl(g, { spacing: 2.5 },
        ncEl(t, { severity: `warning` }, ncEl(`strong`, null, `Revisa antes de emitir.`), ` Una vez emitido, el documento no se modifica (solo se puede facturar o anular). Imprímelo o llévalo en formato digital: debe acompañar la mercancía durante el traslado. En esta demostración la firma es simulada.`),
        ncEl(DpDocumento, { doc: preview }),
        saveError && ncEl(t, { severity: `error` }, saveError))),
    ncEl(p, { sx: { position: `sticky`, bottom: 0, zIndex: th => th.zIndex.appBar } },
      step === 1 && ncEl(p, { sx: { display: `flex`, justifyContent: `flex-end`, px: 3, pt: 1, bgcolor: `background.paper`, borderTop: `1px solid ${J.border}` } },
        ncEl(T, { control: ncEl(en, { checked: confirmado, onChange: ev => setConfirmado(ev.target.checked) }), label: `Confirmo los ítems, el destino y el transporte` })),
      ncEl(xt, { onBack: step === 0 ? () => nav(dpUrl({})) : () => setStep(0), backLabel: step === 0 ? `Cancelar` : `Atrás`,
        onContinue: step === 0 ? () => { setShowErrors(true); if (!hayErrores) { setStep(1); Tt(); } } : emitir,
        continueLabel: step === 0 ? `Continuar` : saving ? `Emitiendo…` : `Firmar y emitir`, continueDisabled: step === 1 && (!confirmado || saving) })));
}

/* ---------- detalle ---------- */
// «Facturar esta guía/orden»: lleva a «Nueva factura» con el cliente y los bienes del documento (descripción y cantidad no se cambian; el
// precio y el cliente sí). Al firmar la factura, la vincula sola (la factura dice «Ref. Guía de despacho Nº … de fecha …», art. 13).
// Una factura cita un solo documento. Ver InvBannerDespacho en NewInvoice.proto.js.
function dpGenerarFactura(d, nav) {
  const enlazar = async facturaId => {
    try { await dpApi(`/dispatches/${dpEnc(d.id)}/invoice`, { method: `POST`, body: { facturaId } }); } catch {}
    window.__sntDesdeDespacho = null; Yt.invalidate?.();
  };
  window.__sntDesdeDespacho = {
    id: d.id, tipo: d.tipo, etiqueta: DP_TIPOS[d.tipo].label, numero: d.numero, fecha: d.fechaEmision, rif: d.destinatario?.rif ?? ``, montajes: 0,
    items: (d.lineas ?? []).map(it => ({ descripcion: it.descripcion, cantidad: dpNumStr(it.cantidad), precio: it.precioUnitario ? dpNumStr(it.precioUnitario) : `` })),
    alFirmar: enlazar,
  };
  window.__sntClienteAnterior = d.destinatario?.rif ?? ``;
  nav(`/invoicing/new`);
}

function DpVer({ id }) {
  const nav = te();
  const doc = mt();
  const { run } = doc;
  const load = (0, Y.useCallback)(() => run(sig => dpApi(`/dispatches/${dpEnc(id)}`, { signal: sig })), [run, id]);
  (0, Y.useEffect)(() => { Tt(); load(); }, [load]);
  const [pdfBusy, setPdfBusy] = (0, Y.useState)(null);
  const [accionError, setAccionError] = (0, Y.useState)(null);
  const [panel, setPanel] = (0, Y.useState)(null);            // `entrega` | `anula`: panel de confirmación abierto
  const [motivoAnul, setMotivoAnul] = (0, Y.useState)(``);
  const [aceptoPeriodo, setAceptoPeriodo] = (0, Y.useState)(false);
  // Acciones con ventana de gracia: al confirmar corre una cuenta regresiva de DP_GRACIA_S segundos; «Deshacer» la cancela y, si se
  // agota, la operación se envía y queda firme. Salir de la pantalla con la cuenta en marcha la confirma.
  const [pend, setPend] = (0, Y.useState)(null);     // { accion: `entrega`|`anula`, motivo, fin }
  const [seg, setSeg] = (0, Y.useState)(DP_GRACIA_S);
  const pendRef = (0, Y.useRef)(null); pendRef.current = pend;
  const enviar = (0, Y.useCallback)(pd => dpApi(`/dispatches/${dpEnc(id)}/${pd.accion === `entrega` ? `delivery` : `void`}`, { method: `POST`, ...(pd.accion === `anula` ? { body: { motivo: pd.motivo } } : {}) }).then(() => { Yt.invalidate?.(); }), [id]);
  (0, Y.useEffect)(() => {
    if (!pend) return undefined;
    let fin = false;
    const tick = () => {
      const s = Math.ceil((pend.fin - Date.now()) / 1000);
      if (s > 0) { setSeg(s); return; }
      if (fin) return; fin = true; clearInterval(iv);
      enviar(pend).catch(ex => setAccionError(ex.message)).finally(() => { setPend(null); load(); });
    };
    const iv = setInterval(tick, 250); tick();
    const antes = ev => { ev.preventDefault(); ev.returnValue = ``; };
    window.addEventListener(`beforeunload`, antes);
    return () => { fin = true; clearInterval(iv); window.removeEventListener(`beforeunload`, antes); };
  }, [pend, enviar, load]);
  (0, Y.useEffect)(() => () => { if (pendRef.current) enviar(pendRef.current).catch(() => {}); }, [enviar]);
  const d = doc.data?.data;
  const volver = ncEl(n, { variant: `outlined`, color: `secondary`, onClick: () => nav(dpUrl({})) }, `Volver al listado`);
  if (!d) return ncEl(p, null, ncEl(b, { eyebrow: `Facturación electrónica · Despacho`, title: `Detalle del documento`, meta: volver, maxWidth: o.wide }),
    ncEl(p, { sx: { maxWidth: o.wide, mx: `auto`, px: { xs: 2, sm: 4 }, py: 3 } }, doc.error ? ncEl(i, { message: doc.error, onRetry: load }) : ncEl(p, { sx: { display: `flex`, justifyContent: `center`, py: 6 } }, ncEl(h, { color: `secondary` }))));
  const tp = DP_TIPOS[d.tipo];
  const anulada = d.vigencia === `ANULADA`;
  const noSeAnula = dpcNoSeAnula(d, { getFactura: () => null });   // la sincronización con la factura la hace el servidor al leer
  const puedeAnular = !noSeAnula && !pend;
  const puedeEntregar = false;   // «Marcar entregada» se quitó (reunión del 16/12/2026); el servicio /delivery sigue en la API
  const puedeFacturar = dpcPuedeFacturar(d);
  const periodoCerrado = puedeFacturar && dpcPeriodoCerrado(d, new Date().toISOString());
  const rotulo = `${tp.label} N° ${d.numero} de fecha ${dpFecha(d.fechaEmision)}`;
  const mesDe = iso => new Date(iso).toLocaleDateString(`es-VE`, { timeZone: `America/Caracas`, month: `long`, year: `numeric` });
  const nombreArchivo = ext => `${d.tipo === `GUIA_DESPACHO` ? `guia-despacho` : `orden-entrega`}-${d.numero}.${ext}`;
  const descargarPdf = async () => { setPdfBusy(`pdf`); try { fn(await dpPdf(d), nombreArchivo(`pdf`)); } catch { setAccionError(`No pudimos preparar el archivo. Inténtalo de nuevo.`); } finally { setPdfBusy(null); } };
  const descargarXml = async () => { setPdfBusy(`xml`); try { fn(new Blob([await dpApiXml(`/dispatches/${dpEnc(d.id)}/xml`)], { type: `application/xml` }), nombreArchivo(`xml`)); } catch { setAccionError(`No pudimos preparar el archivo. Inténtalo de nuevo.`); } finally { setPdfBusy(null); } };
  const empezar = (accion, motivo) => { setAccionError(null); setSeg(DP_GRACIA_S); setPend({ accion, motivo, fin: Date.now() + DP_GRACIA_S * 1000 }); setPanel(null); };
  const textosNo = { DESPACHO_ENTREGADO: `Ya se entregó: no se puede anular.`, DESPACHO_FACTURADO: `Es una venta ya facturada y su factura está vigente: anula primero la factura con una nota de crédito.` };
  return ncEl(p, null,
    ncEl(b, { eyebrow: `Facturación electrónica · ${tp.plural}`, title: `${tp.label} Nº ${d.numero}`, subtitle: `Para ${d.destinatario?.nombre || `—`} · ${dpFecha(d.fechaEmision)} ${dpHora(d.fechaEmision)}`, meta: volver, maxWidth: o.wide },
      ncEl(g, { direction: `row`, sx: { gap: 1, mt: 1.5, flexWrap: `wrap`, alignItems: `center` } },
        ncEl(DpChip, { tone: tp.tone }, tp.label), ncEl(DpEstado, { doc: d }),
        ncEl(n, { variant: `outlined`, color: `secondary`, startIcon: ncEl(cn, {}), loading: pdfBusy === `pdf`, disabled: !!pdfBusy, onClick: descargarPdf }, `Descargar PDF`),
        ncEl(n, { variant: `outlined`, color: `secondary`, loading: pdfBusy === `xml`, disabled: !!pdfBusy, onClick: descargarXml }, `Descargar XML`))),
    ncEl(g, { spacing: 2.5, sx: { maxWidth: o.wide, mx: `auto`, px: { xs: 2, sm: 4 }, py: 3 } },
      accionError && ncEl(t, { severity: `error`, onClose: () => setAccionError(null) }, accionError),

      pend?.accion === `entrega` && ncEl(t, { severity: `info`, 'data-testid': `dp-entregando` }, `Marcada como entregada · se guarda en ${seg} s. Puedes deshacerla hasta entonces.`),
      pend?.accion === `anula` && ncEl(t, { severity: `warning`, 'data-testid': `dp-anulando` }, ncEl(`strong`, null, `Anulación en curso.`), ` Queda firme en ${seg} s; hasta entonces puedes deshacerla.`),
      anulada && ncEl(t, { severity: `warning` }, ncEl(`strong`, null, `${tp.label} anulada`), d.anuladaEn ? ` el ${dpFecha(d.anuladaEn)}` : ``, d.motivoAnulacion ? `: ${d.motivoAnulacion}.` : `.`, ` El documento se conserva; ya no se entrega ni se factura.`, d.origenFactura ? ` Las cantidades vuelven a estar pendientes de entregar.` : ``),
      d.entregadaEn && !anulada && ncEl(t, { severity: `success` }, ncEl(`strong`, null, `Entregada`), ` el ${dpFecha(d.entregadaEn)} ${dpHora(d.entregadaEn)}. Una vez entregada no se puede anular.`),

      d.factura && !anulada && ncEl(t, { severity: `info`, action: ncEl(n, { color: `inherit`, size: `small`, onClick: () => nav(It(`issued`, d.factura.id)) }, `Ver la factura`) },
        d.origenFactura ? `Entrega de mercancía de la factura Nº ${d.factura.numero} del ${dpFecha(d.factura.fechaEmision)}.`
          : `Facturada en la factura Nº ${d.factura.numero} del ${dpFecha(d.factura.fechaEmision)}. La factura indica: «Ref. ${rotulo}». Mientras esa factura esté vigente no se puede facturar de nuevo ni anular este documento.`),

      !pend && !anulada && (puedeFacturar || puedeEntregar || !noSeAnula || (noSeAnula && textosNo[noSeAnula])) && ncEl(xn, { title: `Acciones` },
        ncEl(g, { spacing: 1.5 },
          puedeFacturar && periodoCerrado && ncEl(t, { severity: `warning` }, ncEl(`strong`, null, `La mercancía salió en ${mesDe(d.fechaEmision)}, un mes ya cerrado.`), ` La factura debe emitirse en el mismo período de imposición en que salió la mercancía. Si la emites ahora, consulta antes con tu contador.`,
            ncEl(p, null, ncEl(T, { control: ncEl(en, { checked: aceptoPeriodo, onChange: ev => setAceptoPeriodo(ev.target.checked) }), label: `Entiendo el riesgo y quiero facturar igualmente` }))),
          ncEl(g, { direction: `row`, sx: { gap: 1, flexWrap: `wrap`, alignItems: `center` } },
            puedeFacturar && ncEl(n, { variant: `contained`, color: `secondary`, 'data-testid': `dp-generar-factura`, disabled: periodoCerrado && !aceptoPeriodo, onClick: () => dpGenerarFactura(d, nav) }, d.tipo === `ORDEN_ENTREGA` ? `Facturar esta orden` : `Facturar esta guía`),
            !noSeAnula && ncEl(n, { variant: `outlined`, color: `error`, 'data-testid': `dp-anular`, onClick: () => setPanel(panel === `anula` ? null : `anula`) }, `Anular`)),
          puedeFacturar && ncEl(p, { sx: { fontSize: 12, color: `text.secondary` } }, `Se copian el cliente y los bienes con sus precios (sin IVA); en la factura la descripción y la cantidad no se cambian, el precio y el cliente sí. Al firmarla queda vinculada a este documento.`),
          noSeAnula && textosNo[noSeAnula] && ncEl(p, { sx: { fontSize: 12, color: `text.secondary` } }, textosNo[noSeAnula]),
          panel === `anula` && ncEl(g, { spacing: 1.5 },
            ncEl(t, { severity: `warning` }, ncEl(`strong`, null, `Vas a anular la ${rotulo}.`), ` Queda anulada y se conserva: ya no se entrega, no se factura y no cuenta en lo pendiente de una factura. Después de confirmar tendrás ${DP_GRACIA_S} segundos para deshacerla; pasado ese tiempo queda firme.`),
            ncEl(g, { direction: { xs: `column`, sm: `row` }, sx: { gap: 1.5, alignItems: { sm: `flex-start` } } },
              ncEl(y, { size: `small`, label: `Motivo de la anulación`, value: motivoAnul, onChange: ev => setMotivoAnul(ev.target.value.slice(0, 250)), sx: { width: { xs: `100%`, sm: 440 } } }),
              ncEl(n, { variant: `contained`, color: `error`, 'data-testid': `dp-confirmar-anulacion`, disabled: !motivoAnul.trim(), onClick: () => empezar(`anula`, motivoAnul.trim()) }, `Anular`),
              ncEl(n, { color: `inherit`, onClick: () => setPanel(null) }, `Cancelar`))))),
      pend && ncEl(p, { role: `status`, 'aria-live': `polite`, 'data-testid': `dp-deshacer`, sx: { position: `fixed`, left: `50%`, bottom: 24, transform: `translateX(-50%)`, zIndex: 2000, width: { xs: `calc(100% - 32px)`, sm: 460 }, bgcolor: c[900], color: `common.white`, borderRadius: `12px`, boxShadow: `0 8px 24px rgba(0,0,0,.28)`, overflow: `hidden` } },
        ncEl(p, { sx: { display: `flex`, alignItems: `center`, gap: 2, px: 2, py: 1.25 } },
          ncEl(p, { sx: { flex: 1, fontSize: 14 } }, pend.accion === `entrega` ? `Marcando como entregada la ${tp.label.toLowerCase()} Nº ${d.numero}… se guarda en ` : `Anulando la ${tp.label.toLowerCase()} Nº ${d.numero}… queda firme en `, ncEl(`strong`, null, `${seg} s`)),
          ncEl(n, { color: `inherit`, 'data-testid': `dp-deshacer-btn`, sx: { fontWeight: 700, textDecoration: `underline` }, onClick: () => { setPend(null); setPanel(null); } }, `Deshacer`)),
        ncEl(p, { sx: { height: 4, bgcolor: `rgba(255,255,255,.25)` } }, ncEl(p, { sx: { height: 4, bgcolor: pend.accion === `entrega` ? J.info : J.danger, width: `${Math.max(0, seg - 1) / DP_GRACIA_S * 100}%`, transition: `width 1s linear` } }))),

      ncEl(DpDocumento, { doc: d })));
}

/* ---------- tarjeta en el detalle de la factura ---------- */
const DP_ENTREGA_ETQ = { SIN_ENTREGAS: `Sin despachos`, PARCIAL: `Despachada en parte`, COMPLETA: `Despachada completa` };
function DpFacturaCard({ factura }) {
  const nav = te();
  const ent = mt();
  const { run } = ent;
  (0, Y.useEffect)(() => { run(sig => dpApi(`/documents/${dpEnc(factura.id)}/dispatches`, { signal: sig })); }, [run, factura.id]);
  if (ent.error || !ent.data) return null; // sin backend del módulo no se muestra nada
  const e = ent.data.data;
  const vigentes = e.ordenes.filter(d => d.vigencia !== `ANULADA`);
  const citadas = vigentes.filter(d => !d.origenFactura);
  const pendiente = e.lineas.reduce((s, x) => s + x.pendiente, 0);
  return ncEl(p, { className: `no-print`, 'data-testid': `dp-factura-card` },
    ncEl(xn, { title: `Despacho de la mercancía`, subtitle: `Si despachas después o por partes, cada salida se ampara con una orden de entrega o una guía de despacho (son equivalentes).` },
      ncEl(g, { spacing: 1.25 },
        ncEl(g, { direction: `row`, sx: { gap: 1, alignItems: `center`, flexWrap: `wrap`, fontSize: 13 } },
          ncEl(DpChip, { tone: e.estado === `COMPLETA` ? `success` : e.estado === `PARCIAL` ? `warning` : `neutral` }, DP_ENTREGA_ETQ[e.estado]),
          ncEl(p, { component: `span`, sx: { color: `text.secondary` } }, e.estado === `COMPLETA` ? `Todo lo facturado ya está despachado.` : `Quedan ${dpQty(pendiente)} por despachar.`)),
        ncEl(p, { sx: { overflowX: `auto` } },
          ncEl(p, { component: `table`, sx: { width: `100%`, borderCollapse: `collapse`, fontSize: 12, '& th': { fontSize: 11, fontWeight: 600, color: `text.secondary`, textAlign: `left`, py: 0.5, borderBottom: `1px solid ${c[200]}` }, '& td': { py: 0.5, borderBottom: `1px solid ${c[100]}` }, '& .n': { textAlign: `right`, fontVariantNumeric: `tabular-nums`, pl: 2 } } },
            ncEl(`thead`, null, ncEl(`tr`, null, ncEl(`th`, null, `Línea`), ncEl(`th`, { className: `n` }, `Facturado`), ncEl(`th`, { className: `n` }, `Despachado`), ncEl(`th`, { className: `n` }, `Pendiente`))),
            ncEl(`tbody`, null, e.lineas.map(x => ncEl(`tr`, { key: x.linea }, ncEl(`td`, null, `${x.linea}. ${x.descripcion}`), ncEl(`td`, { className: `n` }, dpQty(x.facturado)), ncEl(`td`, { className: `n` }, dpQty(x.entregado)), ncEl(`td`, { className: `n` }, dpQty(x.pendiente))))))),
        vigentes.length > 0 && ncEl(p, { sx: { fontSize: 13, color: `text.secondary` } }, `${vigentes.length === 1 ? `Documento` : `Documentos`}: `, vigentes.map((d, ix) => ncEl(Y.Fragment, { key: d.id }, ix ? `, ` : ``, ncEl(`a`, { href: dpUrl({ despacho: `ver`, id: d.id }), onClick: ev => { ev.preventDefault(); nav(dpUrl({ despacho: `ver`, id: d.id })); }, style: { color: `inherit` } }, `${DP_TIPOS[d.tipo].label} Nº ${d.numero}`)))),
        citadas.length > 0 && ncEl(p, { sx: { fontSize: 13, color: `text.secondary` } }, `Ref. ${citadas.map(g2 => `${DP_TIPOS[g2.tipo].label} N° ${g2.numero} de fecha ${dpFecha(g2.fechaEmision)}`).join(`; `)}.`),
        ncEl(g, { direction: `row`, sx: { gap: 1, flexWrap: `wrap` } },
          ncEl(n, { variant: `outlined`, color: `secondary`, size: `small`, disabled: pendiente <= 0, onClick: () => nav(dpUrl({ despacho: `nueva`, tipo: `ORDEN_ENTREGA`, factura: factura.id })) }, `Nueva orden de entrega`),
          ncEl(n, { variant: `outlined`, color: `secondary`, size: `small`, disabled: pendiente <= 0, onClick: () => nav(dpUrl({ despacho: `nueva`, tipo: `GUIA_DESPACHO`, factura: factura.id })) }, `Nueva guía de despacho`),
          vigentes.length > 0 && ncEl(n, { variant: `text`, color: `secondary`, size: `small`, onClick: () => nav(dpUrl({})) }, `Ver órdenes y guías`)))));
}

/* ---------- enrutado dentro de /invoicing/issued ---------- */
function DespachoRoute() {
  const [sp] = k();
  const cta = Mt();
  dpCuenta = { rif: cta.rif ?? ``, nombre: cta.accountName ?? `` };
  const modo = sp.get(`despacho`);
  if (modo === `nueva`) {
    const tipo = sp.get(`tipo`) === `GUIA_DESPACHO` ? `GUIA_DESPACHO` : `ORDEN_ENTREGA`;
    const factura = sp.get(`factura`) || undefined;
    return ncEl(DpNueva, { key: `${tipo}-${factura ?? ``}`, tipo, facturaId: factura });
  }
  if (modo === `ver` && sp.get(`id`)) return ncEl(DpVer, { key: sp.get(`id`), id: sp.get(`id`) });
  return ncEl(DpLista, null);
}

function ii(props) {
  const [sp] = k();
  if (sp.get(`retencion`) && props.direction === `received`) return ncEl(RetencionRoute, null); // ver Retention.proto.js
  if (sp.get(`perfiles`) && props.direction === `issued`) return ncEl(PerfilesRoute, null); // ver Profiles.proto.js
  return sp.get(`despacho`) && props.direction === `issued` ? ncEl(DespachoRoute, null) : ncEl(iiOriginal, props);
}

if (typeof window !== `undefined` && /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
  window.__dpProto = { dpPdf, DP_MOTIVOS, DP_TIPOS, dpFilaCambia, dpApi };
}
