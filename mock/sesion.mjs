// Ingreso SIMULADO para el modo demostración (`node server.mjs --demo`).
//
// Cuándo se usa:
//   · El backend de desarrollo no responde (error 5xx / sin red) al ingresar → se abre una sesión simulada.
//   · O siempre, si se arranca con `--sin-backend` (no se intenta el backend).
// Un ingreso con credenciales rechazadas por el backend (401/403…) se respeta tal cual: no se simula.
//
// La sesión simulada es una cookie `demo_sesion=1` en localhost. Mientras exista, este módulo contesta lo mínimo que el
// portal pide después de ingresar (identidad, perfil del contribuyente, catálogos, tasa BCV). Lo demás que no tenga mock
// responde 404 «no disponible en modo demostración». Nada de esto toca el backend ni tiene validez fiscal.
//
// Datos: la empresa de demostración es la misma que emite las facturas de mock/documents.mjs (J-50123456-7).

export const COOKIE = 'demo_sesion';
export const tieneSesion = req => new RegExp(`(?:^|;\\s*)${COOKIE}=1(?:;|$)`).test(req.headers.cookie || '');

const RIF = 'J-50123456-7';

// Tasa BCV de demostración (la misma tabla del prototipo: prototype/invoice/react/bcvCurrency.ts).
const TASA = { moneda: 'USD', tasa: 939.3233, fechaValor: '2026-12-11', fuente: 'demostración', consultadaEn: '2026-12-11T09:00:00-04:00' };

const desc = (code, description) => ({ code, description });

// Respuesta cruda de GET /api/taxpayers/profile/me (la misma forma que lee el portal).
const PERFIL = {
  rif: RIF, firstName: 'Comercial Demo, C.A.', lastName: '', nationalId: null, email: 'facturacion@demo.example',
  personhood: desc('3', 'Persona jurídica'), taxpayerType: { id: '20', description: 'Contribuyente Ordinario' },
  companyClass: 'COMPAÑÍA ANÓNIMA', companyType: desc('3', 'Compañía anónima'), vatClass: desc('1', 'Contribuyente Ordinario'),
  vatWithholdingAgent: false, shareholders: [], personalSignatures: [], taxObligations: [],
  adscriptionOffice: 'Gerencia Regional de Tributos Internos Región Capital', adscriptionHeadquarters: 'Sede Caracas',
  economicSector: 'Comercio al por mayor y al por menor', economicActivity: '4659 - Venta al por mayor de otros tipos de maquinaria y equipo',
  activityType: desc('1', 'Comercial'), fiscalYearEnd: '2026-12-31', registrationDate: '2020-03-02', lastUpdatedOn: '2026-12-01',
  certificateNumber: 'DEMO-0001', certificateIssuedOn: '2026-12-01', authorizedSignature: 'DEMO-FIRMA',
  fiscalAddress: {
    addressType: desc('1', 'Domicilio fiscal'), fiscal: true,
    city: desc('1', 'Caracas'), state: desc('1', 'Distrito Capital'), municipality: desc('1', 'Libertador'), parish: desc('1', 'Chacao'),
    sectorType: desc('1', 'Urbanización'), roadType: desc('1', 'Avenida'), buildingType: desc('1', 'Torre'), premisesType: desc('1', 'Piso'),
    primaryPhone: '02125550000', secondaryPhone: '', reference: 'Av. Francisco de Miranda, Torre Demo, piso 3', postalCode: '1060',
  },
};

const CLAIMS = { subject: 1, userRif: RIF, roles: ['CONTRIBUYENTE'], empresas: [], tipoContribuyente: '20', personalidad: 'JURIDICA' };

const TIPOS_CONTRIBUYENTE = [
  { codigoTipoContribuyente: '20', descripcionTipoContribuyente: 'Contribuyente Ordinario' },
  { codigoTipoContribuyente: '10', descripcionTipoContribuyente: 'Contribuyente Especial' },
];
const TIPOS_SOCIEDAD = [{ codigoTipoSociedad: '3', descripcionTipoSociedad: 'Compañía anónima', indHabilitado: 'HABILITADO' }];
const CATALOGOS = {
  'tipos-vialidad': [{ codigo: '1', descripcion: 'Avenida' }, { codigo: '2', descripcion: 'Calle' }],
  'tipos-edificacion': [{ codigo: '1', descripcion: 'Torre' }, { codigo: '2', descripcion: 'Edificio' }],
  'tipos-local': [{ codigo: '1', descripcion: 'Piso' }, { codigo: '2', descripcion: 'Local' }],
  'tipos-sector': [{ codigo: '1', descripcion: 'Urbanización' }, { codigo: '2', descripcion: 'Zona industrial' }],
  estados: [{ codigo: '1', descripcion: 'Distrito Capital' }],
  municipios: [{ codigo: '1', descripcion: 'Libertador' }],
  parroquias: [{ codigo: '1', descripcion: 'Chacao' }],
  ciudades: [{ codigo: '1', descripcion: 'Caracas' }],
  'oficinas-registro': [{ codigo: '1', descripcion: 'Registro Mercantil Primero del Distrito Capital' }],
};

const json = (res, status, body, extra = {}) => {
  res.writeHead(status, { 'content-type': 'application/json', 'x-demo-data': '1', 'access-control-expose-headers': 'x-demo-data', ...extra });
  res.end(JSON.stringify(body));
};
export const cookieAbrir = `${COOKIE}=1; Path=/; SameSite=Lax; Max-Age=28800`;
export const cookieCerrar = `${COOKIE}=; Path=/; SameSite=Lax; Max-Age=0`;
export const titularDemo = () => PERFIL.firstName;

// Responde la petición si es de la sesión simulada y devuelve true; si no, false (el servidor sigue con su flujo).
// Directorio de demostración para «Consultar» (RIF o cédula → nombre y domicilio).
const DIRECTORIO = {
  J412345670: { name: 'INVERSIONES LARA 2020, C.A.', fiscalAddress: { line: 'Av. Lara, Barquisimeto, Lara' }, phone: '02512345678' },
  J304567891: { name: 'COMERCIAL LOS ANDES C.A.', fiscalAddress: { line: 'Calle 5, Mérida, Mérida' }, phone: '02741234567' },
  J309876541: { name: 'COMERCIAL ORIENTE C.A.', fiscalAddress: { line: 'Calle 8, Maracay, Aragua' }, phone: null },
  J298765432: { name: 'PAPELERÍA CENTRAL C.A.', fiscalAddress: { line: 'Av. Bolívar, Valencia, Carabobo' }, phone: null },
  V12345678: { name: 'PEDRO JOSÉ PÉREZ GÓMEZ', fiscalAddress: { line: 'Caracas' }, phone: null },
  V14567890: { name: 'JOSÉ RODRÍGUEZ', fiscalAddress: { line: 'Valencia' }, phone: null },
};
export function responder(req, res, url) {
  if (!tieneSesion(req)) return false;
  const p = url.pathname, m = req.method;
  const ok = (body, status = 200) => { console.log(`[mock] ${m} ${p} -> ${status} (sesión simulada)`); json(res, status, body); return true; };

  if (m === 'GET' && p === '/api/auth/me') return ok(CLAIMS);
  if (p.startsWith('/api/auth/') && m !== 'GET') {
    // refresh, cambio de empresa, cierre de sesión… todo responde bien; el cierre además borra la cookie.
    if (/log-?out|sign-?out|close|signout/i.test(p)) { console.log(`[mock] ${m} ${p} -> 200 (se cierra la sesión simulada)`); json(res, 200, {}, { 'set-cookie': cookieCerrar }); return true; }
    return ok({});
  }
  if (m === 'GET' && p === '/api/taxpayers/profile/me') return ok(PERFIL);
  if (m === 'GET' && p === '/api/taxpayers/addresses/me') return ok([{ ...PERFIL.fiscalAddress, id: 1, roadType: PERFIL.fiscalAddress.roadType, road: undefined }]);
  if (m === 'GET' && /^\/api\/taxpayers\/(family-dependents|heirs)\/me$/.test(p)) return ok([]);
  if (m === 'GET' && p === '/api/types/contribuitor') return ok(TIPOS_CONTRIBUYENTE);
  if (m === 'GET' && p === '/api/types/society') return ok(TIPOS_SOCIEDAD);
  const cat = m === 'GET' && p.match(/^\/api\/v1\/catalogos\/([^/]+)$/);
  if (cat) return ok(CATALOGOS[cat[1]] ?? []);
  if (m === 'GET' && p === '/api/invoicing/exchange-rate') return ok(TASA);
  // Consulta de RIF o cédula (autocompletar nombre): un directorio pequeño de demostración; lo demás responde 404 como el servicio real.
  const bp = m === 'GET' && p.match(/^\/api\/taxpayers\/billing-parties\/([A-Za-z0-9]+)$/);
  if (bp) { const e = DIRECTORIO[bp[1].toUpperCase()]; return e ? ok({ rif: bp[1].toUpperCase(), ...e }) : (console.log('[mock] GET ' + p + ' -> 404 (sesión simulada)'), json(res, 404, { title: 'No encontrado', status: 404, detail: 'No encontramos ese contribuyente.' }), true); }
  return false;
}

// Lo que no tiene mock y no puede ir al backend (la sesión no existe allá).
export function noDisponible(req, res, url) {
  console.log(`[mock] ${req.method} ${url.pathname} -> 404 (no disponible en la sesión simulada)`);
  json(res, 404, { status: 404, title: 'No disponible', detail: 'Esta función necesita el backend: no está disponible en la sesión simulada.' });
}
