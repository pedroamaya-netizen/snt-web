// Catálogo de demostración (solo con la sesión simulada --sin-backend): productos, secciones y combos en memoria.
let seq = 100;
const nid = p => `${p}-${++seq}`;
const SEC = [{ id: 'sec-1', nombre: 'Víveres' }, { id: 'sec-2', nombre: 'Servicios' }];
const PROD = [
  { id: 'prd-1', nombre: 'Harina de maíz precocida 1 kg', alicuota: 'R', seccionId: 'sec-1', codigo: 'HAR-001', usos: 5 },
  { id: 'prd-2', nombre: 'Servicio de mantenimiento de equipos', alicuota: 'G', seccionId: 'sec-2', codigo: null, usos: 2 },
];
const COMBO = [];

export function handleCatalog(method, path, body) {
  const m = path.replace('/api/invoicing/catalog', '');
  if (m === '' && method === 'GET') return [200, { secciones: SEC, productos: PROD, combos: COMBO }];
  let r;
  if (m === '/products' && method === 'POST') { const p = { id: nid('prd'), usos: 0, ...body }; PROD.push(p); return [201, p]; }
  if ((r = /^\/products\/([^/]+)$/.exec(m))) {
    const i = PROD.findIndex(p => p.id === r[1]);
    if (i < 0) return [404, { detail: 'No existe el producto' }];
    if (method === 'PUT') { PROD[i] = { ...PROD[i], ...body }; return [200, PROD[i]]; }
    if (method === 'DELETE') { PROD.splice(i, 1); return [204, null]; }
  }
  if (m === '/sections' && method === 'POST') { const s = { id: nid('sec'), nombre: body.nombre }; SEC.push(s); return [201, s]; }
  return [404, { detail: 'No disponible en la demostración' }];
}
