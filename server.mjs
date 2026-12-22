// Local server for the mirrored build of the Portal del Contribuyente.
// - Serves ./site exactly as deployed (no file is modified on disk).
// - SPA fallback: any unknown route returns index.html (same as CloudFront).
// - /config.js is served with API_URL pointing to this local server.
// - By default login is SIMULATED (any user and password, not sent anywhere). `--backend` restores the real login.
// - /api/* without a mock is proxied to the dev backend.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = fileURLToPath(new URL('.', import.meta.url));
const ROOT = join(HERE, 'site');
// Archivos modificados (prototipos). Si existe aquí, se sirve en lugar del de site/.
const OVERRIDES = join(HERE, 'overrides');
const REMOTE = process.env.REMOTE_ORIGIN || 'https://d38qgt4tt9l9li.cloudfront.net';
const PORT = Number(process.env.PORT || 5180);
// Por defecto el ingreso es SIMULADO: entra cualquier usuario y clave y no se consulta el backend (ver mock/sesion.mjs). Vercel corre así.
// --backend: ingreso real contra el backend. Con --backend --demo: se intenta el backend y, si responde 5xx o no hay red, sesión simulada.
// --demo (o --mock-books): libros y documentos de demostración (ver mock/).
const SIN_BACKEND = !process.argv.includes('--backend');
const MOCK_BOOKS = process.argv.includes('--mock-books') || process.argv.includes('--demo') || SIN_BACKEND;
const mockBooks = MOCK_BOOKS ? await import('./mock/books.mjs') : null;
const mockDocs = MOCK_BOOKS ? await import('./mock/documents.mjs') : null;
const mockDispatch = MOCK_BOOKS ? await import('./mock/dispatch.mjs') : null;
const mockFirmas = MOCK_BOOKS ? await import('./mock/firmas.mjs') : null;
const mockSesion = MOCK_BOOKS ? await import('./mock/sesion.mjs') : null;
const mockCatalog = SIN_BACKEND ? await import('./mock/catalog.mjs') : null;
mockDispatch?.seed(mockDocs.getDocument);

// Factura con las guías de despacho que ampara (art. 13 Prov. 0071): campo propuesto + leyenda.
function withGuias(d) {
  const guias = d.tipo === 'FACTURA' ? mockDispatch.guiasDeFactura(d.id) : [];
  if (!guias.length) return d;
  const fecha = iso => new Date(iso).toLocaleDateString('es-VE', { timeZone: 'America/Caracas', day: '2-digit', month: '2-digit', year: 'numeric' });
  return {
    ...d,
    guiasDespacho: guias.map(g => ({ id: g.id, numero: g.numero, numeroControl: g.numeroControl, fechaEmision: g.fechaEmision })),
    leyendas: [...guias.map(g => `Ref. ${g.tipo === 'GUIA_DESPACHO' ? 'Guía de Despacho' : 'Orden de Entrega'} N° ${g.numero} de fecha ${fecha(g.fechaEmision)}.`), ...d.leyendas],
  };
}

async function readJson(req) {
  const chunks = [];
  for await (const c of req) chunks.push(c);
  try { return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'); } catch { return null; }
}

function sendJson(res, status, body) {
  res.writeHead(status, { 'content-type': 'application/json', ...DEMO_HEADERS });
  res.end(JSON.stringify(body));
}

// /api/invoicing/dispatches/** y /api/invoicing/documents/{id}/dispatches (contrato del core; reglas en prototype/dispatch/dispatch-core.mjs)
async function serveMockDispatch(req, res, url) {
  const path = url.pathname.replace(/^\/api\/invoicing/, '');
  const body = ['POST', 'PUT'].includes(req.method) ? await readJson(req) : null;
  const r = mockDispatch.operarDispatch(req.method, path, body, mockDocs.getDocument, url.searchParams, req.headers);
  if (r.xml !== undefined) { res.writeHead(r.status, { 'content-type': 'application/xml; charset=utf-8', ...DEMO_HEADERS }); res.end(r.xml); }
  else sendJson(res, r.status, r.json);
  console.log(`[mock] ${req.method} ${url.pathname} -> ${r.status} (datos de demostración)`);
}
const DEMO_HEADERS = { 'x-demo-data': '1', 'access-control-expose-headers': 'x-demo-data' };

// GET /api/invoicing/documents[?rol|tipo], /documents/demo-*, /documents/demo-*/xml. Lo demás va al backend.
function serveMockDocuments(res, url) {
  const m = url.pathname.match(/^\/api\/invoicing\/documents(?:\/([^/]+)(\/xml)?)?$/);
  const id = m[1] && decodeURIComponent(m[1]);
  if (!id) {
    res.writeHead(200, { 'content-type': 'application/json', ...DEMO_HEADERS });
    res.end(JSON.stringify(mockDocs.listDocuments(url.searchParams).map(withGuias)));
  } else {
    const d = mockDocs.getDocument(id);
    if (!d) {
      res.writeHead(404, { 'content-type': 'application/json' });
      return res.end(JSON.stringify({ status: 404, title: 'No encontrado', detail: 'Documento de demostración inexistente' }));
    }
    res.writeHead(200, { 'content-type': m[2] ? 'application/xml; charset=utf-8' : 'application/json', ...DEMO_HEADERS });
    res.end(m[2] ? mockDocs.documentXml(d) : JSON.stringify(withGuias(d)));
  }
  console.log(`[mock] GET ${url.pathname}${url.search} -> 200 (datos de demostración)`);
}
const isMockDocs = url => /^\/api\/invoicing\/documents(\/demo-[^/]+(\/xml)?)?$/.test(url.pathname);

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif', '.ico': 'image/x-icon',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.pdf': 'application/pdf', '.wasm': 'application/wasm',
};

async function readFrom(base, urlPath) {
  const p = normalize(join(base, decodeURIComponent(urlPath)));
  if (!p.startsWith(base + sep)) return null;
  try { if ((await stat(p)).isFile()) return { path: p, body: await readFile(p) }; } catch {}
  return null;
}

async function readSiteFile(urlPath) {
  const o = await readFrom(OVERRIDES, urlPath);
  if (o) return { ...o, override: true };
  return readFrom(ROOT, urlPath);
}

function serveMockBook(res, url) {
  const periodo = url.searchParams.get('periodo') || '';
  if (!/^\d{4}(0[1-9]|1[0-2])$/.test(periodo)) {
    res.writeHead(400, { 'content-type': 'application/json' });
    return res.end(JSON.stringify({ status: 400, title: 'Solicitud incorrecta', detail: 'periodo inválido' }));
  }
  const book = url.pathname.endsWith('/sales') ? mockBooks.salesBook('DEMO', periodo) : mockBooks.purchaseBook('DEMO', periodo);
  res.writeHead(200, { 'content-type': 'application/json', 'x-demo-data': '1', 'access-control-expose-headers': 'x-demo-data' });
  res.end(JSON.stringify(book));
  console.log(`[mock] GET ${url.pathname}?periodo=${periodo} -> 200 (datos de demostración)`);
}

async function proxy(req, res, url, preBody) {
  const headers = { ...req.headers };
  delete headers.host; delete headers.connection; delete headers['accept-encoding'];
  if (headers.origin) headers.origin = REMOTE;
  if (headers.referer) headers.referer = REMOTE + new URL(headers.referer).pathname;
  let body = preBody;
  if (body === undefined) {
    const chunks = [];
    for await (const c of req) chunks.push(c);
    body = chunks.length ? Buffer.concat(chunks) : undefined;
  }
  if (preBody !== undefined) delete headers['content-length'];
  try {
    // Tiempo máximo: si las conexiones guardadas hacia el backend quedan colgadas (cambio de red, suspensión del equipo),
    // en vez de girar para siempre se responde 504 y las lecturas (GET) se reintentan una vez.
    const pedir = () => fetch(REMOTE + url.pathname + url.search, {
      method: req.method, headers, body: ['GET', 'HEAD'].includes(req.method) ? undefined : body, redirect: 'manual',
      signal: AbortSignal.timeout(25000),
    });
    let r;
    try { r = await pedir(); }
    catch (e) { if (['GET', 'HEAD'].includes(req.method)) r = await pedir(); else throw e; }
    const out = {};
    r.headers.forEach((v, k) => {
      if (['content-encoding', 'content-length', 'transfer-encoding', 'set-cookie', 'connection'].includes(k)) return;
      out[k] = k === 'location' ? v.replace(REMOTE, '') : v;
    });
    // Cookies: drop Domain so the browser stores them for localhost.
    const cookies = r.headers.getSetCookie?.() || [];
    if (cookies.length) out['set-cookie'] = cookies.map(c => c.replace(/;\s*Domain=[^;]+/i, ''));
    const buf = Buffer.from(await r.arrayBuffer());
    if (r.status >= 400 && !['GET', 'HEAD'].includes(req.method)) {
      // Diagnóstico: qué campos mandó el portal y qué respondió el backend (sin valores del usuario).
      let campos = '';
      try { const j = JSON.parse(body.toString('utf8')); campos = Object.keys(j).join(',') + (j.solicitud ? ' | solicitud: ' + Object.keys(j.solicitud).join(',') : ''); } catch {}
      console.log(`[api] ${req.method} ${url.pathname} rechazado ${r.status}: ${buf.toString('utf8').slice(0, 300)}${campos ? '  campos: ' + campos : ''}`);
    }
    res.writeHead(r.status, out);
    res.end(buf);
    console.log(`[api] ${req.method} ${url.pathname} -> ${r.status}`);
  } catch (e) {
    res.writeHead(502, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ error: 'proxy_error', detail: String(e) }));
    console.error(`[api] ${req.method} ${url.pathname} failed:`, e.message);
  }
}

// Demo: firma de facturas simulada (/api/v1/firmas). Otras operaciones siguen al backend.
async function serveMockFirmas(req, res, url) {
  const mm = url.pathname.match(/^\/api\/v1\/firmas(?:\/([^/]+)(?:\/([^/]+))?)?$/);
  const [, id, sub] = mm ?? [];
  if (req.method === 'POST' && !id) {
    const chunks = [];
    for await (const c of req) chunks.push(c);
    const raw = Buffer.concat(chunks);
    let body = null;
    try { body = JSON.parse(raw.toString('utf8')); } catch {}
    const f = body && mockFirmas.crearFirma(body);
    if (!f) return proxy(req, res, url, raw.length ? raw : undefined);
    console.log(`[mock] POST ${url.pathname} EMITIR_FACTURA -> ${f.id} (firma de demostración)`);
    return sendJson(res, 201, mockFirmas.publicFirma(f));
  }
  if (!id?.startsWith('demo-firma-')) return proxy(req, res, url);
  let f;
  if (req.method === 'GET' && !sub) f = mockFirmas.getFirma(id);
  else if (req.method === 'POST' && (sub === 'simulacion-confirmacion' || sub === 'confirmacion-pin')) f = mockFirmas.confirmarFirma(id, sub === 'confirmacion-pin' ? 'PIN' : 'BIOMETRIA_APP');
  else if (req.method === 'DELETE' && !sub) f = mockFirmas.cancelarFirma(id);
  console.log(`[mock] ${req.method} ${url.pathname} -> ${f ? f.estado : 404} (firma de demostración)`);
  return f ? sendJson(res, 200, mockFirmas.publicFirma(f)) : sendJson(res, 404, { status: 404, title: 'No encontrado', detail: 'Firma de demostración inexistente.' });
}

// Demo: el módulo de facturación responde con un certificado ACTIVO de demostración para poder abrir
// los editores (nueva factura, proforma, notas). La firma real sigue dependiendo del backend.
async function serveMockModule(req, res, url) {
  let base = {};
  if (!mockSesion.tieneSesion(req)) try {
    const h = { ...req.headers }; delete h.host; delete h.connection; delete h['accept-encoding'];
    const r = await fetch(REMOTE + url.pathname, { headers: h });
    if (r.status === 401) { res.writeHead(401, { 'content-type': 'application/json' }); return res.end(await r.text()); }
    if (r.ok) base = await r.json();
  } catch {}
  const out = {
    ...base,
    certificado: { estado: 'ACTIVO', serie: 'DEMO-0001', validoHasta: '2027-12-31', bloqueadoHasta: null, estadoServidor: 'ACTIVO', estadoDispositivo: 'ACTIVO', demo: true },
    accionesDisponibles: ['CREAR_PROFORMA', 'EMITIR_FACTURA', 'EMITIR_NOTAS', 'EMITIR_NOTA_CREDITO', 'EMITIR_NOTA_DEBITO', 'ANULAR_FACTURA', 'VER_EMITIDAS', 'VER_RECIBIDAS', 'GENERAR_RETENCIONES', 'EMITIR_RETENCIONES'],
  };
  res.writeHead(200, { 'content-type': 'application/json', ...DEMO_HEADERS });
  res.end(JSON.stringify(out));
  console.log(`[mock] GET ${url.pathname} -> certificado ACTIVO (demostración)`);
}

// Ingreso en modo demostración: primero el backend real; si no puede (5xx / sin red) o con --sin-backend, sesión simulada.
async function ingresoDemo(req, res, url) {
  const chunks = [];
  for await (const c of req) chunks.push(c);
  const raw = Buffer.concat(chunks);
  if (!SIN_BACKEND) {
    const cap = { status: 0, headers: {}, body: undefined, writeHead(s, h) { this.status = s; this.headers = h || {}; }, end(b) { this.body = b; } };
    await proxy(req, cap, url, raw);
    if (cap.status && cap.status < 500) {
      const sc = [].concat(cap.headers['set-cookie'] || []);
      if (cap.status < 300) sc.push(mockSesion.cookieCerrar);   // ingresó de verdad: se descarta una sesión simulada previa
      res.writeHead(cap.status, { ...cap.headers, ...(sc.length ? { 'set-cookie': sc } : {}) });
      return res.end(cap.body);
    }
    console.log(`[mock] el backend no permitió ingresar (${cap.status || 'sin respuesta'}): se abre una sesión SIMULADA`);
  } else console.log('[mock] ingreso simulado: se abre una sesión SIMULADA');
  res.writeHead(200, { 'content-type': 'application/json', 'x-demo-data': '1', 'set-cookie': mockSesion.cookieAbrir });
  res.end('{}');
}

createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  if (mockSesion && req.method === 'POST' && url.pathname === '/api/auth/signin') return ingresoDemo(req, res, url);
  if (mockSesion && mockSesion.responder(req, res, url)) return;
  if (MOCK_BOOKS && req.method === 'GET' && url.pathname === '/api/invoicing/module') return serveMockModule(req, res, url);
  if (MOCK_BOOKS && req.method === 'GET' && url.pathname === '/api/invoicing/certificate') {
    let titular = 'Titular de demostración';
    if (mockSesion.tieneSesion(req)) titular = mockSesion.titularDemo();
    else try {
      const h = { ...req.headers }; delete h.host; delete h.connection; delete h['accept-encoding'];
      const r = await fetch(REMOTE + '/api/taxpayers/profile/me', { headers: h });
      if (r.ok) { const p = await r.json(); titular = [p.firstName, p.lastName].filter(Boolean).join(' ') || p.name || titular; }
    } catch {}
    res.writeHead(200, { 'content-type': 'application/json', ...DEMO_HEADERS });
    return res.end(JSON.stringify({ estado: 'ACTIVO', serie: 'DEMO-0001', titular, revision: 1, validoDesde: '2026-01-01', validoHasta: '2027-12-31', custodia: 'SERVIDOR', demo: true }));
  }
  if (mockCatalog && /^\/api\/invoicing\/catalog(\/|$)/.test(url.pathname)) {
    const [st, js] = mockCatalog.handleCatalog(req.method, url.pathname, ['POST', 'PUT'].includes(req.method) ? (await readJson(req)) ?? {} : null);
    if (js === null) { res.writeHead(st); return res.end(); }
    return sendJson(res, st, js);
  }
  if (MOCK_BOOKS && req.method === 'GET' && /^\/api\/invoicing\/books\/(sales|purchases)$/.test(url.pathname)) return serveMockBook(res, url);
  if (MOCK_BOOKS && req.method === 'GET' && isMockDocs(url)) return serveMockDocuments(res, url);
  if (MOCK_BOOKS && /^\/api\/invoicing\/(dispatches(\/|$)|documents\/[^/]+\/dispatches$)/.test(url.pathname)) return serveMockDispatch(req, res, url);
  if (MOCK_BOOKS && /^\/api\/v1\/firmas(\/|$)/.test(url.pathname)) return serveMockFirmas(req, res, url);
  // Demo: proforma que el editor guarda antes de firmar en la app, y su conversión en factura.
  if (MOCK_BOOKS && req.method === 'POST' && url.pathname === '/api/invoicing/proformas') {
    const cuerpo = await readJson(req) ?? {};
    // Si la proforma cita una orden o guía (despachoReferido), se valida como el core: existe, es venta pendiente y las líneas coinciden.
    const cita = mockDispatch.problemaDeCita(cuerpo, mockDocs.getDocument);
    if (cita) { console.log(`[mock] POST ${url.pathname} -> ${cita.status} ${cita.json.codigo} (cita de despacho)`); return sendJson(res, cita.status, cita.json); }
    const d = mockDocs.createProforma(cuerpo);
    console.log(`[mock] POST ${url.pathname} -> ${d.id} (proforma de demostración)`);
    return sendJson(res, 201, d);
  }
  const prf = MOCK_BOOKS && req.method === 'POST' && url.pathname.match(/^\/api\/invoicing\/proformas\/(demo-prf-[^/]+)\/(simulacion-app|conversion)$/);
  if (prf) {
    const citado = mockDocs.getDocument(prf[1])?.solicitud;
    // Antes de firmar: el despacho citado pudo anularse o facturarse mientras la proforma esperaba; se revisa otra vez (como el core) y no se gasta número.
    const cita = citado && mockDispatch.problemaDeCita(citado, mockDocs.getDocument);
    if (cita) { console.log(`[mock] POST ${url.pathname} -> ${cita.status} ${cita.json.codigo} (el despacho citado ya no sirve)`); return sendJson(res, cita.status, cita.json); }
    const f = mockDocs.convertProforma(prf[1], prf[2] === 'conversion' ? 'PIN' : 'BIOMETRIA_APP');
    // La factura emitida vincula el despacho que citaba, en la misma operación (como el core).
    if (f) mockDispatch.vincularAlEmitir(citado?.despachoReferido ?? citado?.guiaReferida, f);
    console.log(`[mock] POST ${url.pathname} -> ${f ? f.id : 404} (firma simulada)`);
    return f ? sendJson(res, 200, f) : sendJson(res, 404, { status: 404, title: 'No encontrado', detail: 'Proforma de demostración inexistente.' });
  }
  if (mockSesion && mockSesion.tieneSesion(req) && url.pathname.startsWith('/api/')) return mockSesion.noDisponible(req, res, url);
  if (url.pathname.startsWith('/api/')) return proxy(req, res, url);

  if (url.pathname === '/config.js') {
    const f = await readSiteFile('/config.js');
    const local = `http://${req.headers.host}`;
    let body = f.body.toString('utf8').replace(/API_URL:\s*"[^"]*"/, `API_URL: "${local}"`);
    // Solo con los mocks locales (--demo) se envían los campos propios del prototipo; el backend real los rechaza.
    if (MOCK_BOOKS) body = body.replace('window.__ENV__ = {', 'window.__ENV__ = { PROTOTIPO_CAMPOS: "true",');
    res.writeHead(200, { 'content-type': TYPES['.js'], 'cache-control': 'no-cache' });
    return res.end(body);
  }

  const file = url.pathname !== '/' && await readSiteFile(url.pathname);
  if (file) {
    res.writeHead(200, {
      'content-type': TYPES[extname(file.path).toLowerCase()] || 'application/octet-stream',
      // no-cache (y no no-store): así reemplaza en caché la copia "immutable" del original y se revalida siempre.
      'cache-control': file.override ? 'no-cache' : url.pathname.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'no-cache',
    });
    return res.end(file.body);
  }
  // Missing static asset -> 404; any other route -> SPA index.html
  if (url.pathname.startsWith('/assets/')) { res.writeHead(404); return res.end('Not found'); }
  const index = await readSiteFile('/index.html');
  res.writeHead(200, { 'content-type': TYPES['.html'], 'cache-control': 'no-cache' });
  res.end(index.body);
}).listen(PORT, () => console.log(`Portal local en http://localhost:${PORT}  (API -> ${REMOTE})${MOCK_BOOKS ? '  [libros y documentos de demostración]' : ''}`));
