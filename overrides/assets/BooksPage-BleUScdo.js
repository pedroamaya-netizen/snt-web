const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/jspdf.es.min-CyMZxnj0.js","assets/rolldown-runtime-hePW80VL.js","assets/preload-helper-Czpn1I53.js"])))=>i.map(i=>d[i]);
import{r as e}from"./rolldown-runtime-hePW80VL.js";import{A as t,B as n,Cn as r,D as i,E as a,K as o,Q as s,X as c,jn as l,lt as u,nt as d,st as f}from"./useResource-Dqc0iPjj.js";import{a as p,c as m,n as h}from"./PageHeader-BC-_vTgJ.js";import{i as g,l as _,n as ee}from"./DataTableShell-EYJ5yqqX.js";import{r as v}from"./Skeleton-Daod7dgV.js";import{f as te,p as ne}from"./chunk-62JRHF6Z-FLvuof1D.js";import{t as y}from"./preload-helper-Czpn1I53.js";import{$t as re,Bt as b,Dr as ie,Gt as x,Ht as ae,Jt as S,Kt as C,Lt as w,P as oe,Qt as se,Rt as T,Ut as ce,Vt as E,Wt as le,Xt as ue,Yt as D,Zt as O,an as de,en as k,f as A,fr as j,g as M,gt as N,h as P,hr as F,in as fe,nn as I,o as L,on as pe,qt as me,rn as he,t as R,tn as z,vt as B,zt as V}from"./invoicingTokens-BavwB38w.js";import{At as ge,Ct as _e,St as ve,V as ye,Xt as H,dt as be,en as xe,lt as Se}from"./index-CVFu6HZY.js";import{t as U}from"./InfoOutlined-B2oeTrUj.js";import{t as W}from"./CheckCircleOutlineRounded-1RlpusVS.js";import{t as Ce}from"./FileDownloadOutlined-DpQ8WBA_.js";import{c as we,r as Te,s as Ee}from"./documentFiles-QzPnjgq6.js";import{t as G}from"./InvoicingDialog-RXMW3aja.js";var K=e(l(),1),q=r();function De({period:e,agentWithheld:t=0}){let r=e.estado===`CERRADO`&&e.declarado,i=r?e.declarado:e.resumen,a=z(e.periodo),o=C(i),l=b(t),f=k(e.periodo),[p,m]=(0,K.useState)(!1);return(0,q.jsxs)(u,{component:`aside`,"aria-label":r?`Lo que declaraste en ${f}`:`Lo que declaras en ${f}`,sx:{alignSelf:`start`,borderRadius:`16px`,border:`1px solid ${s[200]}`,bgcolor:`common.white`,boxShadow:d.card,overflow:`hidden`},children:[(0,q.jsxs)(u,{sx:{px:2,py:1.5,bgcolor:R.subtle,borderBottom:`1px solid ${c[100]}`},children:[(0,q.jsx)(u,{component:`h2`,sx:{m:0,fontSize:16,fontWeight:600,color:c[900]},children:r?`Lo que declaraste en ${f}`:`Lo que declaras en ${f}`}),(0,q.jsx)(u,{sx:{mt:`2px`,fontSize:12,lineHeight:`17px`,color:`text.secondary`},children:`Sale de tus dos libros y de lo que quedó a tu favor el mes anterior (Reglamento de la Ley del IVA, art. 72).`})]}),(0,q.jsxs)(u,{sx:{px:2,py:1.5,display:`flex`,flexDirection:`column`,gap:1.5},children:[(0,q.jsxs)(u,{sx:{borderRadius:`8px`,border:`1px solid ${R.totalBorder}`,bgcolor:R.totalBg,px:1.5,py:1.25},children:[(0,q.jsx)(u,{sx:{fontSize:11,fontWeight:700,letterSpacing:`0.04em`,color:R.totalText},children:`SALDO A PAGAR AL SENIAT`}),(0,q.jsx)(u,{"data-testid":`summary-saldo`,sx:{mt:`2px`,fontSize:20,fontWeight:800,color:c[900],fontVariantNumeric:`tabular-nums`},children:j(i.saldoAPagar)})]}),(0,q.jsx)(n,{variant:`text`,color:`secondary`,size:`small`,"aria-expanded":p,"aria-controls":`book-summary-calculation`,endIcon:(0,q.jsx)(H,{sx:{transform:p?`rotate(180deg)`:`none`,transition:`transform 0.2s`}}),onClick:()=>m(e=>!e),sx:{alignSelf:`flex-start`},children:p?`Ocultar el cálculo`:`Ver el cálculo`}),p&&(0,q.jsx)(u,{id:`book-summary-calculation`,sx:{display:`flex`,flexDirection:`column`,gap:1.5},children:de(i).map(e=>(0,q.jsxs)(u,{"data-testid":`summary-${e.key}`,sx:{display:`flex`,alignItems:`flex-start`,gap:1,...e.highlight&&{bgcolor:R.subtle,borderRadius:`8px`,px:1,py:.75}},children:[(0,q.jsxs)(u,{sx:{flex:1,minWidth:0},children:[(0,q.jsxs)(u,{sx:{fontSize:13,fontWeight:600,color:s[900]},children:[e.sign&&`${e.sign} `,e.label]}),e.hint&&(0,q.jsx)(u,{sx:{fontSize:11,lineHeight:`15px`,color:`text.secondary`},children:e.hint})]}),(0,q.jsx)(u,{sx:{fontSize:13,fontWeight:700,color:s[900],whiteSpace:`nowrap`,fontVariantNumeric:`tabular-nums`},children:j(e.value)})]},e.key))}),l&&(0,q.jsx)(u,{"data-testid":`summary-agent-withheld`,sx:{fontSize:12,color:`text.secondary`},children:l}),o.map(e=>(0,q.jsx)(u,{sx:{fontSize:12,color:`text.secondary`},children:e},e)),(0,q.jsx)(u,{sx:{fontSize:13,fontWeight:500,color:s[600]},children:r?`Cerraste ${a} el ${F(e.cerradoEl)}: es lo que quedó guardado como declarado.`:`Aún no declaras ${a}: así quedaría tu declaración con lo que hay hoy en los libros.`}),r&&e.requiereSustitutiva&&(0,q.jsxs)(u,{sx:{fontSize:12,color:R.danger},children:[`Con lo registrado después del cierre, hoy los libros dan un saldo de `,j(e.resumen.saldoAPagar),`: presenta una declaración sustitutiva.`]})]})]})}function Oe({rif:e,period:r,onClose:i,onClosed:o}){let[s,c]=(0,K.useState)(!1),[l,d]=(0,K.useState)(null),f=z(r.periodo),p=r.resumen;return(0,q.jsxs)(G,{title:`Cerrar el período ${f}`,onClose:s?()=>void 0:i,actions:(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(n,{variant:`outlined`,color:`secondary`,onClick:i,disabled:s,children:`Cancelar`}),(0,q.jsx)(n,{variant:`contained`,color:`secondary`,onClick:async()=>{c(!0),d(null);try{o(await L(e,r.periodo))}catch(e){d(e instanceof a?e.message:`No se pudo cerrar el período.`),c(!1)}},loading:s,children:`Cerrar el período`})]}),children:[(0,q.jsx)(u,{component:`p`,sx:{m:0,mb:1},children:`Queda guardado lo que dicen los libros hoy, que es lo que declaras:`}),(0,q.jsxs)(u,{"data-testid":`close-summary`,sx:{display:`flex`,flexDirection:`column`,gap:`2px`,mb:1},children:[(0,q.jsxs)(`span`,{children:[`Débito fiscal: `,(0,q.jsx)(`strong`,{children:j(p.debitoFiscal)})]}),(0,q.jsxs)(`span`,{children:[`Crédito fiscal: `,(0,q.jsx)(`strong`,{children:j(p.creditoFiscal)})]}),(0,q.jsxs)(`span`,{children:[`Crédito a favor del mes anterior: `,(0,q.jsx)(`strong`,{children:j(p.creditoMesAnterior)})]}),(0,q.jsxs)(`span`,{children:[`Retenciones descontadas: `,(0,q.jsx)(`strong`,{children:j(p.retencionesDescontadas)})]}),(0,q.jsxs)(`span`,{children:[`A pagar: `,(0,q.jsx)(`strong`,{children:j(p.saldoAPagar)})]})]}),(0,q.jsxs)(u,{component:`p`,sx:{m:0},children:[`Si después se registra algo de `,f,` (una factura de contingencia), se marcará y habrá que presentar una declaración sustitutiva.`]}),l&&(0,q.jsx)(t,{severity:`error`,sx:{mt:1.5},children:l})]})}function ke({period:e}){let[r,i]=(0,K.useState)(1),[o,l]=(0,K.useState)(!1),[p,h]=(0,K.useState)(null),g=async()=>{l(!0),h(null);try{let t=await A(e,r===0?void 0:r);Te(t.content,t.fileName)}catch(e){h(e instanceof a?e.message:`No se pudo descargar el archivo de retenciones.`)}finally{l(!1)}};return(0,q.jsxs)(u,{component:`section`,"aria-label":`Retenciones de IVA para declarar`,sx:{p:`14px 16px`,borderRadius:`16px`,border:`1px solid ${s[200]}`,bgcolor:`common.white`,boxShadow:d.card},children:[(0,q.jsxs)(u,{component:`h2`,sx:{m:0,fontSize:15,fontWeight:600,color:c[900]},children:[`Retenciones de IVA para declarar · `,I(e)]}),(0,q.jsx)(u,{sx:{mt:`2px`,fontSize:13,color:`text.secondary`},children:`El archivo TXT con los comprobantes que emitiste, para cargarlo en la declaración de retenciones de IVA (forma 35).`}),(0,q.jsxs)(f,{direction:`row`,sx:{mt:1.5,flexWrap:`wrap`,gap:1,alignItems:`center`},children:[(0,q.jsx)(m,{select:!0,size:`small`,label:`Período del archivo`,value:r,onChange:e=>i(Number(e.target.value)),sx:{width:260},children:N.map(e=>(0,q.jsx)(v,{value:e.value,children:e.label},e.value))}),(0,q.jsx)(n,{variant:`contained`,color:`secondary`,startIcon:(0,q.jsx)(Ce,{}),loading:o,disabled:o,onClick:()=>void g(),children:`Descargar TXT`})]}),(0,q.jsx)(t,{severity:`info`,variant:`outlined`,sx:{mt:1.5},children:B}),p&&(0,q.jsx)(t,{severity:`error`,sx:{mt:1.5},children:p})]})}
function $({tone:e,title:t,children:n}){let r={warning:{border:R.warningBorder,bg:R.warningBg,color:R.warning,Icon:p},info:{border:c[100],bg:R.infoBg,color:R.info,Icon:U},success:{border:R.successBorder,bg:R.successBg,color:R.success,Icon:W}}[e],{Icon:i}=r;return(0,q.jsxs)(u,{component:`section`,"aria-label":t,sx:{display:`flex`,gap:1.5,p:`14px 16px`,borderRadius:`16px`,border:`1px solid ${r.border}`,bgcolor:r.bg},children:[(0,q.jsx)(i,{sx:{fontSize:20,color:r.color,mt:`2px`}}),(0,q.jsxs)(u,{sx:{minWidth:0},children:[(0,q.jsx)(u,{sx:{fontSize:14,fontWeight:600,color:s[900]},children:t}),n]})]})}function Fe({period:e,onClose:t}){let r=I(e.periodo),i=F(e.cerradoEl);if(e.estado===`CERRADO`){if(x(e)){let t=e.declarado??e.resumen,n=e.posterioresAlCierre,r=n===1?`Entró un asiento`:`Entraron ${S(n)}`;return(0,q.jsx)($,{tone:`warning`,title:`Ya no coincide con lo declarado`,children:(0,q.jsxs)(u,{sx:{fontSize:13,color:R.warning,mt:`2px`},children:[r,` después del cierre del `,i,`. Declaraste `,j(t.saldoAPagar),` a pagar y ahora los libros dan`,` `,j(e.resumen.saldoAPagar),`. Presenta una declaración sustitutiva.`]})})}return(0,q.jsx)($,{tone:`success`,title:`${r} está cerrado`,children:(0,q.jsxs)(u,{sx:{fontSize:13,color:R.success,mt:`2px`},children:[`Lo cerraste el `,i,`. Coincide con lo declarado.`]})})}return e.terminado?(0,q.jsxs)($,{tone:`warning`,title:`${r} terminó y sigue abierto`,children:[(0,q.jsx)(u,{sx:{fontSize:13,color:R.warning,mt:`2px`},children:`Ciérralo cuando declares el IVA. Antes, revisa que estén las facturas de contingencia.`}),(0,q.jsx)(n,{variant:`contained`,color:`secondary`,size:`small`,sx:{mt:1.25},onClick:t,children:`Cerrar el mes`})]}):(0,q.jsx)($,{tone:`info`,title:`Mes en curso`,children:(0,q.jsx)(u,{sx:{fontSize:13,color:R.info,mt:`2px`},children:`El libro se arma solo con cada factura, nota y retención. Al terminar el mes, lo revisas, declaras y cierras.`})})}
import{t as bkSubRow}from"./DataTableShell-EYJ5yqqX.js";
(() => {
// Datos de demostración para /api/invoicing/books/{sales,purchases}.
// Solo se usan con `npm run demo`. Los totales y el resumen se calculan a partir de los renglones
// para que todo cuadre como lo haría el backend.
//
// Campos que el backend real todavía NO envía por renglón y que el prototipo propone (ver README):
//   ventas:  contribuyente (bool), exportacion (monto), tipoDocumento ('FAC'|'ND'|'NC'|'RZ'),
//            numeroReporteZ, facturaDesde, facturaHasta
//   compras: tipoDocumento ('FAC'|'ND'|'NC'|'IMP'), importacion (bool), numeroPlanillaImportacion,
//            sinDerechoCredito (monto)

const r2 = n => Math.round(n * 100) / 100;
// Redondea a 2 decimales todos los números de un objeto (recorre objetos y listas; deja intactos textos, null, etc.).
const fix = o => Array.isArray(o) ? o.map(fix)
  : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, fix(v)]))
  : typeof o === 'number' ? r2(o) : o;
const TT = {
  '01': { codigo: '01', descripcion: 'Registro' },
  '02': { codigo: '02', descripcion: 'Complemento' },
  '03': { codigo: '03', descripcion: 'Anulación' },
  '04': { codigo: '04', descripcion: 'Ajuste' },
};

// Cada documento: datos comunes + líneas por alícuota. Montos SIEMPRE positivos (el signo lo pone el tipo).
const SALES = [
  { dia: 3, tipo: 'FAC', num: '00000001', control: '00-00000001', rif: 'J401234567', nombre: 'Distribuidora Ávila, C.A.', contribuyente: true,
    ret: { num: '20261100000012', dia: 5, monto: 120 }, lineas: [{ alic: 16, base: 1000 }] },
  { dia: 5, tipo: 'FAC', num: '00000002', control: '00-00000002', rif: '-1', nombre: 'Consumidor final', contribuyente: false,
    exentas: 50, lineas: [{ alic: 16, base: 200 }] },
  { dia: 8, tipo: 'FAC', num: '00000003', control: '00-00000003', rif: 'J309876543', nombre: 'Joyería Caracas, C.A.', contribuyente: true,
    lineas: [{ alic: 31, base: 500 }] },
  { dia: 10, tipo: 'FAC', num: '00000004', control: '00-00000004', rif: 'V123456789', nombre: 'María Pérez', contribuyente: false,
    lineas: [{ alic: 8, base: 300 }] },
  { dia: 12, tipo: 'NC', num: '00000001', control: '00-00000005', afecta: '00000001', tt: '04', rif: 'J401234567', nombre: 'Distribuidora Ávila, C.A.', contribuyente: true,
    lineas: [{ alic: 16, base: 100 }] },
  { dia: 15, tipo: 'ND', num: '00000001', control: '00-00000006', afecta: '00000004', rif: 'V123456789', nombre: 'María Pérez', contribuyente: false,
    lineas: [{ alic: 16, base: 50 }] },
  { dia: 20, tipo: 'FAC', num: '00000005', control: '00-00000007', rif: 'J298765432', nombre: 'Andes Trading LLC (exportación)', contribuyente: true,
    exportacion: 2000, lineas: [] },
  { dia: 25, tipo: 'FAC', num: '00000006', control: '00-00000008', rif: 'J501112223', nombre: 'Servicios Integrales Delta, C.A.', contribuyente: true,
    exentas: 20, ret: { num: '20261100000031', dia: 27, monto: 54 }, lineas: [{ alic: 16, base: 400 }, { alic: 8, base: 100 }] },
  { dia: 30, tipo: 'RZ', num: '0045', rif: '', nombre: 'Consumidor final (Reporte Z)', contribuyente: false,
    z: { desde: '00000101', hasta: '00000180' }, exentas: 80, lineas: [{ alic: 16, base: 1500 }] },
];

const PURCHASES = [
  { dia: 2, tipo: 'FAC', num: 'A-000123', control: '00-00012345', rif: 'J299998881', nombre: 'Papelería Central, C.A.',
    ret: { num: '20261100000001', dia: 4, monto: 30 }, lineas: [{ alic: 16, base: 250 }] },
  { dia: 6, tipo: 'IMP', num: 'C-2026-00456', rif: 'G200003030', nombre: 'Aduana Principal de La Guaira', importacion: true,
    lineas: [{ alic: 16, base: 3000 }] },
  { dia: 9, tipo: 'FAC', num: 'B-000045', control: '00-00067890', rif: 'J312345678', nombre: 'Electro Hogar, C.A.',
    exentas: 120, lineas: [{ alic: 16, base: 800 }] },
  { dia: 14, tipo: 'NC', num: 'NC-000010', control: '00-00067901', afecta: 'B-000045', tt: '04', rif: 'J312345678', nombre: 'Electro Hogar, C.A.',
    lineas: [{ alic: 16, base: 100 }] },
  { dia: 18, tipo: 'FAC', num: '000789', control: '00-00000789', rif: 'V155556660', nombre: 'Taller Mecánico Rodríguez',
    sinDerecho: 450, lineas: [] },
  { dia: 22, tipo: 'ND', num: 'ND-000003', control: '00-00012399', afecta: 'A-000123', rif: 'J299998881', nombre: 'Papelería Central, C.A.',
    lineas: [{ alic: 16, base: 50 }] },
  { dia: 27, tipo: 'FAC', num: '0001122', control: '00-00001122', rif: 'J407778889', nombre: 'Licores del Este, C.A.',
    ret: { num: '20261100000002', dia: 28, monto: 139.5 }, lineas: [{ alic: 31, base: 600 }] },
];


// ---- Volumen de prueba: ~300 documentos mezclados por libro (facturas, NC, ND, anuladas, retenciones de 14 dígitos, reportes Z) ----
// Determinista (misma lista en cada carga) y en orden cronológico; se mezcla con los casos especiales de arriba.
function generar(libro, total) {
  let seed = libro === 'v' ? 7 : 13;
  const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
  const pick = a => a[Math.floor(rnd() * a.length)];
  const clientes = libro === 'v'
    ? [['J401234567', 'Distribuidora Ávila, C.A.', true], ['J309876543', 'Joyería Caracas, C.A.', true], ['J501112223', 'Servicios Integrales Delta, C.A.', true],
       ['J298765432', 'Inversiones Nohemí RJ, C.A.', true], ['J312345678', 'Ferretería El Tornillo, C.A.', true], ['V123456789', 'María Pérez', false],
       ['V155556660', 'José Rodríguez', false], ['V201234567', 'Luisa Fernández', false], ['-1', 'Consumidor final', false]]
    : [['J299998881', 'Papelería Central, C.A.', true], ['J312345678', 'Electro Hogar, C.A.', true], ['J407778889', 'Licores del Este, C.A.', true],
       ['J501234560', 'Alimentos Polar Distribución, C.A.', true], ['J308765430', 'Transporte Los Andes, C.A.', true], ['V155556660', 'Taller Mecánico Rodríguez', false]];
  const docs = [], facs = [];
  let nFac = 100, nNc = 100, nNd = 100, ctl = 1000, sec = 100;
  for (let k = 0; k < total; k++) {
    const dia = 1 + Math.floor(k * 28 / total), x = rnd();
    const [rif, nombre, contrib] = pick(clientes);
    const ctrl = '00-' + String(++ctl).padStart(8, '0');
    const base = Math.round((50 + rnd() * 2500) * 100) / 100;
    const alic = pick([16, 16, 16, 16, 8, 31]);
    const lineas = rnd() < 0.2 ? [{ alic: 16, base }, { alic: 8, base: Math.round(base / 3 * 100) / 100 }] : [{ alic, base }];
    const exentas = rnd() < 0.15 ? Math.round(rnd() * 300 * 100) / 100 : 0;
    if (x < 0.03) { // factura anulada: conserva su lugar y su número, en cero
      docs.push({ dia, tipo: 'FAC', num: String(nFac++).padStart(8, '0'), control: ctrl, rif, nombre, contribuyente: contrib, anulada: true, lineas: [] });
    } else if (x < 0.07 && facs.length) { // nota de crédito: resta y apunta a una factura anterior
      const f = pick(facs);
      docs.push({ dia, tipo: 'NC', num: String(nNc++).padStart(8, '0'), control: ctrl, afecta: f.num, tt: '04', rif: f.rif, nombre: f.nombre, contribuyente: f.contribuyente,
        lineas: [{ alic: 16, base: Math.round(base / 4 * 100) / 100 }] });
    } else if (x < 0.09 && facs.length) { // nota de débito: suma y apunta a una factura anterior
      const f = pick(facs);
      docs.push({ dia, tipo: 'ND', num: String(nNd++).padStart(8, '0'), control: ctrl, afecta: f.num, rif: f.rif, nombre: f.nombre, contribuyente: f.contribuyente,
        lineas: [{ alic: 16, base: Math.round(base / 6 * 100) / 100 }] });
    } else {
      const d = { dia, tipo: 'FAC', num: String(nFac++).padStart(8, '0'), control: ctrl, rif, nombre, contribuyente: contrib, exentas: exentas || undefined, lineas };
      if (contrib && rnd() < 0.3) { // retención: comprobante AAAAMMSSSSSSSS (14 dígitos)
        const iva = lineas.reduce((a, l) => a + l.base * l.alic / 100, 0);
        d.ret = { sec: String(++sec).padStart(8, '0'), dia: Math.min(28, dia + 2), monto: Math.round(iva * 0.75 * 100) / 100 };
      }
      docs.push(d); facs.push(d);
    }
  }
  return docs;
}
SALES.push(...generar('v', 300));
PURCHASES.push(...generar('c', 300));
SALES.sort((a, b) => a.dia - b.dia);
PURCHASES.sort((a, b) => a.dia - b.dia);

const fecha = (periodo, dia) => `${periodo.slice(0, 4)}-${periodo.slice(4)}-${String(dia).padStart(2, '0')}`;
const sign = tipo => (tipo === 'NC' ? -1 : 1);

function salesRows(periodo) {
  const rows = [];
  SALES.forEach((d, i) => {
    const docId = `demo-v-${i + 1}`;
    const extra = { exentas: d.exentas ?? 0, exportacion: d.exportacion ?? 0, ret: d.ret?.monto ?? 0 };
    const lineas = d.lineas.length ? d.lineas : [{ alic: null, base: 0 }];
    const retNum = d.ret ? (d.ret.num ?? periodo + d.ret.sec) : null;
    lineas.forEach((l, j) => {
      const impuesto = l.alic ? r2(l.base * l.alic / 100) : 0;
      const first = j === 0;
      const exentas = first ? extra.exentas : 0, exportacion = first ? extra.exportacion : 0;
      rows.push({
        numeroOperacion: i + 1, documentoId: docId, fecha: fecha(periodo, d.dia), rif: d.rif, nombre: d.nombre,
        tipoDocumento: d.tipo, contribuyente: d.contribuyente,
        numeroFactura: d.tipo === 'FAC' ? d.num : null, numeroNotaCredito: d.tipo === 'NC' ? d.num : null,
        numeroNotaDebito: d.tipo === 'ND' ? d.num : null, numeroReporteZ: d.tipo === 'RZ' ? d.num : null,
        facturaDesde: d.z?.desde ?? null, facturaHasta: d.z?.hasta ?? null,
        numeroControl: d.control ?? null, numeroDocumentoAfectado: d.afecta ?? null, tipoTransaccion: TT[d.tt ?? '01'],
        totalVentasConIva: r2(l.base + impuesto + exentas + exportacion), exentas, exoneradasNoSujetas: 0, exportacion,
        baseImponible: l.base, alicuota: l.alic, impuesto,
        ivaRetenido: first ? extra.ret : 0,
        numeroComprobanteRetencion: retNum, anulada: !!d.anulada, fechaComprobanteRetencion: d.ret ? fecha(periodo, d.ret.dia) : null,
      });
    });
  });
  return rows;
}

function purchaseRows(periodo) {
  const rows = [];
  PURCHASES.forEach((d, i) => {
    const docId = `demo-c-${i + 1}`;
    const lineas = d.lineas.length ? d.lineas : [{ alic: null, base: 0 }];
    const retNum = d.ret ? (d.ret.num ?? periodo + d.ret.sec) : null;
    lineas.forEach((l, j) => {
      const impuesto = l.alic ? r2(l.base * l.alic / 100) : 0;
      const first = j === 0;
      const exentas = first ? d.exentas ?? 0 : 0, sinDerecho = first ? d.sinDerecho ?? 0 : 0;
      rows.push({
        numeroOperacion: i + 1, documentoId: docId, fecha: fecha(periodo, d.dia), rif: d.rif, nombre: d.nombre,
        tipoDocumento: d.tipo, importacion: !!d.importacion, numeroPlanillaImportacion: d.importacion ? d.num : null,
        numeroFactura: ['FAC', 'IMP'].includes(d.tipo) ? d.num : null, numeroNotaCredito: d.tipo === 'NC' ? d.num : null,
        numeroNotaDebito: d.tipo === 'ND' ? d.num : null,
        numeroControl: d.control ?? null, numeroDocumentoAfectado: d.afecta ?? null, tipoTransaccion: TT[d.tt ?? '01'],
        totalComprasConIva: r2(l.base + impuesto + exentas + sinDerecho), exentas, exoneradas: 0, noSujetas: 0,
        sinDerechoCredito: sinDerecho, baseImponible: l.base, alicuota: l.alic, impuesto,
        ivaRetenido: first ? d.ret?.monto ?? 0 : 0,
        numeroComprobanteRetencion: retNum, anulada: !!d.anulada, fechaAplicacionRetencion: d.ret ? fecha(periodo, d.ret.dia) : null,
      });
    });
  });
  return rows;
}

const tipoDe = r => r.tipoDocumento;
const etiqueta = p => {
  const m = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
  return `${m[Number(p.slice(4)) - 1]} - ${p.slice(0, 4)}`;
};

function salesBook(rif, periodo) {
  const renglones = salesRows(periodo);
  const grupo = () => ({ exentas: 0, exoneradasNoSujetas: 0, baseImponible: 0, impuesto: 0 });
  const tot = { totalVentasConIva: 0, contribuyente: grupo(), noContribuyente: grupo(), exportaciones: 0, ivaRetenido: 0 };
  const alic = { 16: [0, 0], 8: [0, 0], 31: [0, 0] };
  for (const r of renglones) {
    const s = sign(tipoDe(r));
    const g = r.contribuyente ? tot.contribuyente : tot.noContribuyente;
    tot.totalVentasConIva += s * r.totalVentasConIva;
    g.exentas += s * r.exentas; g.baseImponible += s * r.baseImponible; g.impuesto += s * r.impuesto;
    tot.exportaciones += s * r.exportacion; tot.ivaRetenido += r.ivaRetenido;
    if (r.alicuota) { alic[r.alicuota][0] += s * r.baseImponible; alic[r.alicuota][1] += s * r.impuesto; }
  }
  const par = a => ({ baseImponible: r2(a[0]), debitoFiscal: r2(a[1]) });
  return fix({
    rif, nombre: null, periodo: { codigo: periodo, etiqueta: etiqueta(periodo) }, emitidoEl: new Date().toISOString(),
    documentos: SALES.length, renglones, totales: tot,
    resumen: {
      ventasInternasNoGravadas: tot.contribuyente.exentas + tot.noContribuyente.exentas,
      ventasExportacion: tot.exportaciones,
      alicuotaGeneral: par(alic[16]), alicuotaReducida: par(alic[8]), alicuotaGeneralAdicional: par(alic[31]),
      debitoFiscalTotal: alic[16][1] + alic[8][1] + alic[31][1], ivaRetenido: tot.ivaRetenido, ajusteDebitosAnteriores: 0,
    },
  });
}

function purchaseBook(rif, periodo) {
  const renglones = purchaseRows(periodo);
  const tot = { totalComprasConIva: 0, comprasSinDerechoCredito: 0, exentas: 0, exoneradas: 0, noSujetas: 0, baseImponible: 0, impuesto: 0, ivaRetenido: 0 };
  const imp = { 16: [0, 0], 8: [0, 0], 31: [0, 0] }, int = { 16: [0, 0], 8: [0, 0], 31: [0, 0] };
  for (const r of renglones) {
    const s = sign(tipoDe(r));
    tot.totalComprasConIva += s * r.totalComprasConIva; tot.comprasSinDerechoCredito += s * r.sinDerechoCredito;
    tot.exentas += s * r.exentas; tot.baseImponible += s * r.baseImponible; tot.impuesto += s * r.impuesto; tot.ivaRetenido += r.ivaRetenido;
    if (r.alicuota) { const t = r.importacion ? imp : int; t[r.alicuota][0] += s * r.baseImponible; t[r.alicuota][1] += s * r.impuesto; }
  }
  const par = a => ({ baseImponible: r2(a[0]), creditoFiscal: r2(a[1]) });
  const credito = [imp, int].reduce((s, t) => s + t[16][1] + t[8][1] + t[31][1], 0);
  return fix({
    rif, nombre: null, periodo: { codigo: periodo, etiqueta: etiqueta(periodo) }, emitidoEl: new Date().toISOString(),
    documentos: PURCHASES.length, renglones, totales: tot,
    resumen: {
      importacionGeneral: par(imp[16]), importacionGeneralAdicional: par(imp[31]), importacionReducida: par(imp[8]), importacionExentasExoneradas: 0,
      internasGeneral: par(int[16]), internasGeneralAdicional: par(int[31]), internasReducida: par(int[8]),
      internasExentas: tot.exentas, exoneradas: 0, noSujetas: 0, sinDerechoCredito: tot.comprasSinDerechoCredito,
      totalGeneral: tot.totalComprasConIva, creditosTotalmenteDeducibles: credito, creditosParcialmenteDeducibles: 0,
      totalCreditosDeducibles: credito, ivaRetenidoVendedor: tot.ivaRetenido, ivaRetenidoImportacion: 0, ajusteCreditosAnteriores: 0,
    },
  });
}

window.__sntDemoBooks = { salesBook, purchaseBook };
})();
/* =============================================================================
 * PROTOTIPO · Libros de Compras y Ventas (Reglamento General de la Ley del IVA,
 * arts. 70-78; Providencias SNAT/2011/0071 y SNAT/2015/0049).
 *
 * Este fragmento se concatena (prototype/build-overrides.mjs) detrás de las
 * importaciones y los componentes que se conservan del chunk original
 * BooksPage-BleUScdo.js. Usa las mismas variables que ese chunk:
 *   K = React, q = jsx-runtime, u = Box, f = Stack, n = Button, t = Alert,
 *   i = ErrorState, g = TableRow, _ = TableCell, ee = DataTableShell, h = PageHeader,
 *   m = TextField, v = MenuItem, te = useNavigate, ne = useSearchParams,
 *   ge = useAsync, _e = useAccount, R = colores de facturación, s/c = paletas,
 *   d = sombras, o = anchos, T = metadatos de libro, z = "MM/AAAA", re = período
 *   por defecto, se = valida período, ye = clave de período en la URL,
 *   Se = URL del libro, xe = selector segmentado, O = monto o "—", F = fecha,
 *   Ee = etiqueta (chip), Ce/we = íconos, Te = descargar blob, me = descargar
 *   texto, M = resumen del período, oe = períodos, ke/Fe/De/Oe = componentes
 *   originales (TXT de retenciones, estado del período, panel y cierre).
 * ========================================================================== */

/* ---------- utilidades ---------- */
function bkEl(type, props, ...kids) {
  const { key, ...p } = props || {};
  const list = kids.filter(k => k !== undefined);
  if (list.length > 1) return (0, q.jsxs)(type, { ...p, children: list }, key);
  if (list.length === 1) return (0, q.jsx)(type, { ...p, children: list[0] }, key);
  return (0, q.jsx)(type, p, key);
}
const bkNum = x => (typeof x === `number` && Number.isFinite(x) ? x : Number(x) || 0);
const bkR2 = x => Math.round(bkNum(x) * 100 + Math.abs(bkNum(x)) * 1e-11) / 100;
const BK_ALIC_GENERAL = 0.16; // la alícuota adicional se desglosa en 16 % general + 15 % adicional

const BK_TIPO = { FAC: `Factura`, ND: `Nota de débito`, NC: `Nota de crédito`, RZ: `Reporte Z`, IMP: `Planilla de importación` };
const BK_TIPO_TONE = { FAC: `info`, ND: `warning`, NC: `success`, RZ: `neutral`, IMP: `neutral` };
const BK_TT = { '01': `Registro`, '02': `Complemento`, '03': `Anulación`, '04': `Ajuste` };

function bkRif(rif) {
  const x = String(rif ?? ``).trim().toUpperCase();
  if (!x || x === `-1`) return `—`;
  const m = x.replace(/[^A-Z0-9]/g, ``).match(/^([VEJGPC])(\d{8})(\d)$/);
  return m ? `${m[1]}-${m[2]}-${m[3]}` : x;
}

/* ---------- datos: lectura directa de la API (renglones completos) ---------- */
async function bkFetch(libro, periodo, signal) {
  const base = (window.__ENV__ && window.__ENV__.API_URL) || ``;
  const path = libro === `VENTAS` ? `sales` : `purchases`;
  const local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) && localStorage.getItem(`snt.sim.forzar`) !== `1`; // «forzar»: solo para probarlo en localhost
  const msg = libro === `VENTAS` ? `No se pudo consultar tu libro de ventas.` : `No se pudo consultar tu libro de compras.`;
  let res = null, body = null;
  try {
    res = await fetch(`${base}/api/invoicing/books/${path}?periodo=${encodeURIComponent(periodo)}`, {
      credentials: `include`, headers: { Accept: `application/json` }, signal,
    });
    if (res.ok) body = await res.json();
  } catch (e) { if (e && e.name === `AbortError`) throw e; }
  // Si el libro viene vacío (en Vercel / GitHub no hay servidor de demostración, y en local con el backend real tampoco hay documentos):
  // para poder ver cómo queda el libro se muestra un ejemplo (mock/books.mjs, incrustado en el navegador), claramente marcado.
  const sinSesion = res && (res.status === 401 || res.status === 403);
  const vacio = !body || !(body.renglones && body.renglones.length);
  if (vacio && !sinSesion && window.__sntDemoBooks) {
    const ej = libro === `VENTAS` ? window.__sntDemoBooks.salesBook(body?.rif ?? ``, periodo) : window.__sntDemoBooks.purchaseBook(body?.rif ?? ``, periodo);
    return { ...ej, __demo: true, __ejemplo: true };
  }
  if (!body) throw new Error(msg);
  return { ...body, __demo: res.headers.get(`x-demo-data`) === `1` };
}

async function bkLoad(rif, periodo, signal) {
  const [ventas, compras, period, periods] = await Promise.all([
    bkFetch(`VENTAS`, periodo, signal), bkFetch(`COMPRAS`, periodo, signal), M(rif, periodo), oe(rif),
  ]);
  return { requestedPeriod: periodo, VENTAS: ventas, COMPRAS: compras, period, periods };
}

/* ---------- modelo: un asiento por documento, con signos y columnas legales ---------- */
const BK_MONTOS = [`total`, `noGravadas`, `exportacion`, `baseImp`, `ivaImp`, `base16`, `iva16`, `base8`, `iva8`, `baseAd`, `iva16Ad`, `iva15Ad`, `retenido`];
const bkZero = () => Object.fromEntries(BK_MONTOS.map(k => [k, 0]));

function bkTipo(r) {
  const x = String(r.tipoDocumento ?? ``).toUpperCase();
  if (BK_TIPO[x]) return x;
  if (r.numeroReporteZ) return `RZ`;
  if (r.importacion || r.numeroPlanillaImportacion) return `IMP`;
  if (r.numeroNotaCredito) return `NC`;
  if (r.numeroNotaDebito) return `ND`;
  return `FAC`;
}

// Contribuyente vs. no contribuyente: usa el dato del backend si viene en el renglón;
// si no, lo estima (RIF jurídico o con comprobante de retención = contribuyente).
function bkContribuyente(r, ret) {
  if (typeof r.contribuyente === `boolean`) return { value: r.contribuyente, estimado: false };
  const rif = String(r.rif ?? ``).trim().toUpperCase();
  if (!rif || rif === `-1`) return { value: false, estimado: true };
  return { value: /^[JGC]/.test(rif) || !!ret, estimado: true };
}

function bkEntries(raw, libro) {
  if (!raw) return [];
  const docs = new Map();
  for (const r of raw.renglones ?? []) {
    const k = r.documentoId ?? `op-${r.numeroOperacion}`;
    if (!docs.has(k)) docs.set(k, []);
    docs.get(k).push(r);
  }
  const out = [];
  for (const rows of docs.values()) {
    const t = rows[0], tipo = bkTipo(t), sg = tipo === `NC` ? -1 : 1, mo = bkZero();
    const conRet = rows.find(r => r.numeroComprobanteRetencion);
    const ret = conRet ? { numero: conRet.numeroComprobanteRetencion, fecha: conRet.fechaComprobanteRetencion ?? conRet.fechaAplicacionRetencion ?? null } : null;
    let alicuotaNoPrevista = false;
    const anulada = rows.some(r => r.anulada === true);
    for (const r of rows) {
      if (anulada) break; // factura anulada: conserva su lugar y su número, con montos en cero
      // Notas de crédito restan y notas de débito suman, venga el monto con o sin signo.
      const S = x => sg * Math.abs(bkNum(x));
      mo.total += S(libro === `VENTAS` ? r.totalVentasConIva : r.totalComprasConIva);
      mo.noGravadas += S(libro === `VENTAS`
        ? bkNum(r.exentas) + bkNum(r.exoneradasNoSujetas)
        : bkNum(r.exentas) + bkNum(r.exoneradas) + bkNum(r.noSujetas) + bkNum(r.sinDerechoCredito));
      mo.exportacion += S(r.exportacion ?? r.ventasExportacion);
      mo.retenido += Math.abs(bkNum(r.ivaRetenido));
      if (r.alicuota == null) continue;
      const al = Math.round(bkNum(r.alicuota)), base = S(r.baseImponible), iva = S(r.impuesto);
      if (libro === `COMPRAS` && (r.importacion || tipo === `IMP`)) { mo.baseImp += base; mo.ivaImp += iva; continue; }
      if (al === 16) { mo.base16 += base; mo.iva16 += iva; }
      else if (al === 8) { mo.base8 += base; mo.iva8 += iva; }
      else if (al === 31) { const g16 = bkR2(base * BK_ALIC_GENERAL); mo.baseAd += base; mo.iva16Ad += g16; mo.iva15Ad += bkR2(iva - g16); }
      else if (al === 0) { mo.noGravadas += base; }
      else { alicuotaNoPrevista = true; mo.base16 += base; mo.iva16 += iva; }
    }
    for (const k of BK_MONTOS) mo[k] = bkR2(mo[k]);
    const numero = tipo === `RZ` ? t.numeroReporteZ : tipo === `NC` ? t.numeroNotaCredito : tipo === `ND` ? t.numeroNotaDebito
      : tipo === `IMP` ? t.numeroPlanillaImportacion ?? t.numeroFactura : t.numeroFactura;
    const cls = bkContribuyente(t, ret);
    out.push({
      n: t.numeroOperacion, id: t.documentoId, tipo, numero: numero ?? ``, numeroControl: t.numeroControl ?? ``,
      fecha: t.fecha, rif: t.rif, nombre: t.nombre || (tipo === `RZ` ? `Consumidor final` : ``),
      afectado: t.numeroDocumentoAfectado ?? ``, ret,
      tt: t.tipoTransaccion?.codigo ?? `01`, contribuyente: cls.value, clasificacionEstimada: cls.estimado,
      z: tipo === `RZ` ? { desde: t.facturaDesde ?? ``, hasta: t.facturaHasta ?? `` } : null,
      alicuotaNoPrevista, anulada, montos: mo,
    });
  }
  // Art. 71: orden cronológico estricto (fecha de emisión) y, a igual fecha, por número de operación.
  out.sort((a, b) => String(a.fecha).localeCompare(String(b.fecha)) || bkNum(a.n) - bkNum(b.n));
  return out;
}

function bkSum(entries) {
  const s = bkZero();
  for (const e of entries) for (const k of BK_MONTOS) s[k] += e.montos[k];
  for (const k of BK_MONTOS) s[k] = bkR2(s[k]);
  return s;
}

/* ---------- columnas (Art. 72 ventas / Art. 74 compras) ---------- */
const BK_TXT = {
  VENTAS: [
    { key: `n`, label: `N° Oper.`, pdf: 20, get: e => String(e.n ?? ``) },
    { key: `fecha`, label: `Fecha del documento`, short: `Fecha`, pdf: 34, get: e => (e.fecha ? F(e.fecha) : ``) },
    { key: `rif`, label: `RIF`, pdf: 46, get: e => bkRif(e.rif) },
    { key: `nombre`, label: `Nombre o razón social`, short: `Nombre o razón social`, pdf: 92, get: e => (e.z ? `Fact. ${e.z.desde}–${e.z.hasta} (${e.nombre})` : e.nombre) },
    { key: `ret`, label: `N° de comprobante de retención`, short: `N° comprob. retención`, pdf: 52, get: e => e.ret?.numero ?? `` },
    { key: `retFecha`, label: `Fecha comprobante de retención`, short: `Fecha comprob.`, pdf: 34, get: e => (e.ret?.fecha ? F(e.ret.fecha) : ``) },
    { key: `tipo`, label: `Tipo de documento`, short: `Tipo`, pdf: 20, get: e => e.tipo },
    { key: `numero`, label: `N° de documento`, short: `N° documento`, pdf: 46, get: e => e.numero },
    { key: `control`, label: `N° de control`, short: `N° control`, pdf: 40, get: e => e.numeroControl },
    { key: `afectado`, label: `N° doc. afectado`, short: `N° doc. afectado`, pdf: 38, get: e => e.afectado },
  ],
  COMPRAS: [
    { key: `n`, label: `N° Oper.`, pdf: 20, get: e => String(e.n ?? ``) },
    { key: `fecha`, label: `Fecha del documento`, short: `Fecha`, pdf: 34, get: e => (e.fecha ? F(e.fecha) : ``) },
    { key: `rif`, label: `RIF`, pdf: 46, get: e => bkRif(e.rif) },
    { key: `nombre`, label: `Nombre o razón social`, short: `Nombre o razón social`, pdf: 88, get: e => e.nombre },
    { key: `ret`, label: `N° de comprobante de retención`, short: `N° comprob. retención`, pdf: 52, get: e => e.ret?.numero ?? `` },
    { key: `retFecha`, label: `Fecha comprobante de retención`, short: `Fecha comprob.`, pdf: 34, get: e => (e.ret?.fecha ? F(e.ret.fecha) : ``) },
    { key: `tipo`, label: `Tipo de documento`, short: `Tipo`, pdf: 20, get: e => e.tipo },
    { key: `numero`, label: `N° de factura / documento`, short: `N° documento`, pdf: 46, get: e => e.numero },
    { key: `control`, label: `N° de control`, short: `N° control`, pdf: 40, get: e => e.numeroControl },
    { key: `afectado`, label: `N° doc. afectado`, short: `N° doc. afectado`, pdf: 38, get: e => e.afectado },
    { key: `tt`, label: `Tipo de transacción`, short: `Tipo transacción`, pdf: 34, get: e => `${e.tt}-${BK_TT[e.tt] ?? ``}` },
  ],
};

// group = encabezado superior; label = encabezado en pantalla; full = nombre completo (Excel/PDF).
const BK_MONEY = {
  VENTAS: [
    { key: `total`, group: `Ventas`, label: `Total con IVA`, full: `Total ventas incluyendo IVA` },
    { key: `noGravadas`, group: `Ventas`, label: `Internas no gravadas`, full: `Ventas internas no gravadas (exentas, exoneradas, no sujetas)` },
    { key: `exportacion`, group: `Ventas`, label: `Exportación`, full: `Ventas de exportación` },
    { key: `base16`, group: `Alícuota general 16 %`, label: `Base imponible`, full: `Base imponible alícuota general 16 %` },
    { key: `iva16`, group: `Alícuota general 16 %`, label: `IVA 16 %`, full: `Débito fiscal 16 %` },
    { key: `base8`, group: `Alícuota reducida 8 %`, label: `Base imponible`, full: `Base imponible alícuota reducida 8 %` },
    { key: `iva8`, group: `Alícuota reducida 8 %`, label: `IVA 8 %`, full: `Débito fiscal 8 %` },
    { key: `baseAd`, group: `General + adicional (16 % + 15 %)`, label: `Base imponible`, full: `Base imponible alícuota general + adicional` },
    { key: `iva16Ad`, group: `General + adicional (16 % + 15 %)`, label: `IVA 16 %`, full: `Débito fiscal 16 % (bienes y servicios suntuarios)` },
    { key: `iva15Ad`, group: `General + adicional (16 % + 15 %)`, label: `IVA 15 % adic.`, full: `Débito fiscal 15 % adicional` },
    { key: `retenido`, group: `Retención`, label: `IVA retenido`, full: `IVA retenido por el comprador` },
  ],
  COMPRAS: [
    { key: `total`, group: `Compras`, label: `Total con IVA`, full: `Total compras incluyendo IVA` },
    { key: `noGravadas`, group: `Compras`, label: `Sin derecho a crédito`, full: `Compras exentas, exoneradas, no sujetas o sin derecho a crédito fiscal` },
    { key: `baseImp`, group: `Importaciones`, label: `Base imponible`, full: `Base imponible importaciones` },
    { key: `ivaImp`, group: `Importaciones`, label: `IVA`, full: `Crédito fiscal importaciones` },
    { key: `base16`, group: `Internas 16 %`, label: `Base imponible`, full: `Base imponible compras internas 16 %` },
    { key: `iva16`, group: `Internas 16 %`, label: `IVA 16 %`, full: `Crédito fiscal 16 %` },
    { key: `base8`, group: `Internas 8 %`, label: `Base imponible`, full: `Base imponible compras internas 8 %` },
    { key: `iva8`, group: `Internas 8 %`, label: `IVA 8 %`, full: `Crédito fiscal 8 %` },
    { key: `baseAd`, group: `Internas general + adicional (16 % + 15 %)`, label: `Base imponible`, full: `Base imponible compras internas general + adicional` },
    { key: `iva16Ad`, group: `Internas general + adicional (16 % + 15 %)`, label: `IVA 16 %`, full: `Crédito fiscal 16 % (bienes y servicios suntuarios)` },
    { key: `iva15Ad`, group: `Internas general + adicional (16 % + 15 %)`, label: `IVA 15 % adic.`, full: `Crédito fiscal 15 % adicional` },
    { key: `retenido`, group: `Retención`, label: `IVA retenido`, full: `IVA retenido al vendedor` },
  ],
};

function bkGroups(cols) {
  const out = [];
  for (const c of cols) {
    const last = out[out.length - 1];
    if (last && last.label === c.group) last.span++;
    else out.push({ label: c.group, span: 1 });
  }
  return out;
}

// Ventas: separación obligatoria contribuyentes / no contribuyentes. Compras: una sola sección.
function bkSections(libro, entries) {
  if (libro === `COMPRAS`) return [{ key: `todas`, title: null, entries }];
  return [
    { key: `contrib`, title: `Operaciones con contribuyentes`, entries: entries.filter(e => e.contribuyente) },
    { key: `nocontrib`, title: `Operaciones con no contribuyentes (consumidores finales)`, entries: entries.filter(e => !e.contribuyente) },
  ];
}

/* ---------- cuadro resumen (Art. 73 ventas / Art. 75 compras) ---------- */
function bkSplitAd(base, iva) {
  const g16 = bkR2(bkNum(base) * BK_ALIC_GENERAL);
  return { g16, a15: bkR2(bkNum(iva) - g16) };
}

function bkResumenLines(libro, raw, entries) {
  const sum = bkSum(entries);
  const rs = raw?.resumen ?? {};
  const nd = bkSum(entries.filter(e => e.tipo === `ND`)), nc = bkSum(entries.filter(e => e.tipo === `NC`));
  const ivaDe = s => bkR2(s.iva16 + s.iva8 + s.iva16Ad + s.iva15Ad + s.ivaImp);
  const baseDe = s => bkR2(s.base16 + s.base8 + s.baseAd + s.baseImp);
  const L = [];
  if (libro === `VENTAS`) {
    const gen = rs.alicuotaGeneral ?? { baseImponible: sum.base16, debitoFiscal: sum.iva16 };
    const red = rs.alicuotaReducida ?? { baseImponible: sum.base8, debitoFiscal: sum.iva8 };
    const ad = rs.alicuotaGeneralAdicional ?? { baseImponible: sum.baseAd, debitoFiscal: bkR2(sum.iva16Ad + sum.iva15Ad) };
    const sp = bkSplitAd(ad.baseImponible, ad.debitoFiscal);
    const totalDebito = rs.debitoFiscalTotal ?? bkR2(gen.debitoFiscal + red.debitoFiscal + ad.debitoFiscal);
    L.push({ label: `Ventas internas no gravadas (exentas, exoneradas y no sujetas)`, base: rs.ventasInternasNoGravadas ?? sum.noGravadas });
    L.push({ label: `Ventas de exportación`, base: rs.ventasExportacion ?? sum.exportacion });
    L.push({ label: `Ventas internas gravadas · alícuota general 16 %`, base: gen.baseImponible, iva: gen.debitoFiscal });
    L.push({ label: `Ventas internas gravadas · alícuota reducida 8 %`, base: red.baseImponible, iva: red.debitoFiscal });
    L.push({ label: `Ventas internas gravadas · alícuota general + adicional`, base: ad.baseImponible, iva: ad.debitoFiscal });
    L.push({ label: `IVA alícuota general 16 %`, iva: sp.g16, sub: true });
    L.push({ label: `IVA alícuota adicional 15 %`, iva: sp.a15, sub: true });
    L.push({ label: `Total débito fiscal`, base: bkR2(bkNum(gen.baseImponible) + bkNum(red.baseImponible) + bkNum(ad.baseImponible)), iva: totalDebito, strong: true });
    L.push({ label: `Ajustes del período · notas de débito emitidas (suman)`, base: baseDe(nd), iva: ivaDe(nd), note: true });
    L.push({ label: `Ajustes del período · notas de crédito emitidas (restan)`, base: baseDe(nc), iva: ivaDe(nc), note: true });
    if (bkNum(rs.ajusteDebitosAnteriores) !== 0) L.push({ label: `Ajuste a los débitos fiscales de períodos anteriores`, iva: rs.ajusteDebitosAnteriores });
    L.push({ label: `IVA retenido por los compradores (contribuyentes especiales)`, iva: rs.ivaRetenido ?? sum.retenido, strong: true });
  } else {
    const p = (o, b, i) => o ? { b: o.baseImponible, i: o.creditoFiscal } : { b, i };
    const iG = p(rs.importacionGeneral, sum.baseImp, sum.ivaImp), iR = p(rs.importacionReducida, 0, 0), iA = p(rs.importacionGeneralAdicional, 0, 0);
    const nG = p(rs.internasGeneral, sum.base16, sum.iva16), nR = p(rs.internasReducida, sum.base8, sum.iva8);
    const nA = p(rs.internasGeneralAdicional, sum.baseAd, bkR2(sum.iva16Ad + sum.iva15Ad));
    const exentas = rs.internasExentas != null ? bkR2(bkNum(rs.internasExentas) + bkNum(rs.exoneradas) + bkNum(rs.noSujetas)) : null;
    const credito = rs.totalCreditosDeducibles ?? bkR2(ivaDe(sum));
    L.push({ label: `Compras exentas, exoneradas y no sujetas`, base: exentas ?? bkR2(sum.noGravadas) });
    L.push({ label: `Compras sin derecho a crédito fiscal`, base: rs.sinDerechoCredito ?? 0 });
    if (bkNum(rs.importacionExentasExoneradas) !== 0) L.push({ label: `Importaciones exentas o exoneradas`, base: rs.importacionExentasExoneradas });
    L.push({ label: `Importaciones gravadas · alícuota general 16 %`, base: iG.b, iva: iG.i });
    L.push({ label: `Importaciones gravadas · alícuota reducida 8 %`, base: iR.b, iva: iR.i });
    L.push({ label: `Importaciones gravadas · alícuota general + adicional`, base: iA.b, iva: iA.i });
    if (bkNum(iA.b) !== 0) { const s1 = bkSplitAd(iA.b, iA.i); L.push({ label: `IVA alícuota general 16 %`, iva: s1.g16, sub: true }, { label: `IVA alícuota adicional 15 %`, iva: s1.a15, sub: true }); }
    L.push({ label: `Compras internas gravadas · alícuota general 16 %`, base: nG.b, iva: nG.i });
    L.push({ label: `Compras internas gravadas · alícuota reducida 8 %`, base: nR.b, iva: nR.i });
    L.push({ label: `Compras internas gravadas · alícuota general + adicional`, base: nA.b, iva: nA.i });
    const s2 = bkSplitAd(nA.b, nA.i);
    L.push({ label: `IVA alícuota general 16 %`, iva: s2.g16, sub: true }, { label: `IVA alícuota adicional 15 %`, iva: s2.a15, sub: true });
    L.push({ label: `Total crédito fiscal deducible`, base: bkR2([iG, iR, iA, nG, nR, nA].reduce((a, x) => a + bkNum(x.b), 0)), iva: credito, strong: true });
    if (bkNum(rs.creditosParcialmenteDeducibles) !== 0) L.push({ label: `de ellos, créditos parcialmente deducibles (prorrata)`, iva: rs.creditosParcialmenteDeducibles, sub: true });
    L.push({ label: `Ajustes del período · notas de débito recibidas (suman)`, base: baseDe(nd), iva: ivaDe(nd), note: true });
    L.push({ label: `Ajustes del período · notas de crédito recibidas (restan)`, base: baseDe(nc), iva: ivaDe(nc), note: true });
    if (bkNum(rs.ajusteCreditosAnteriores) !== 0) L.push({ label: `Ajuste a los créditos fiscales de períodos anteriores`, iva: rs.ajusteCreditosAnteriores });
    L.push({ label: `IVA retenido a proveedores`, iva: rs.ivaRetenidoVendedor ?? sum.retenido, strong: true });
    if (bkNum(rs.ivaRetenidoImportacion) !== 0) L.push({ label: `IVA retenido en importaciones`, iva: rs.ivaRetenidoImportacion });
  }
  return L;
}

// Ventas: totales por tipo de comprador, tal como los entrega el backend.
function bkPorComprador(raw, entries) {
  const tc = raw?.totales;
  const desde = list => { const s = bkSum(list); return { noGravadas: s.noGravadas, base: bkR2(s.base16 + s.base8 + s.baseAd), iva: bkR2(s.iva16 + s.iva8 + s.iva16Ad + s.iva15Ad) }; };
  const back = g => g ? { noGravadas: bkR2(bkNum(g.exentas) + bkNum(g.exoneradasNoSujetas)), base: bkR2(g.baseImponible), iva: bkR2(g.impuesto) } : null;
  const calc = { c: desde(entries.filter(e => e.contribuyente)), n: desde(entries.filter(e => !e.contribuyente)) };
  const api = { c: back(tc?.contribuyente), n: back(tc?.noContribuyente) };
  const same = (a, b) => !a || !b || [`noGravadas`, `base`, `iva`].every(k => Math.abs(a[k] - b[k]) < 0.01);
  return { c: api.c ?? calc.c, n: api.n ?? calc.n, cuadra: same(api.c, calc.c) && same(api.n, calc.n) };
}

/* ---------- exportación: Excel (CSV) y PDF con las mismas columnas legales ---------- */
const bkCsvNum = x => (bkNum(x) === 0 ? `0,00` : bkR2(x).toFixed(2).replace(`.`, `,`));
const bkCsvCell = x => { const v = String(x ?? ``); return /[;"\r\n]/.test(v) ? `"${v.replace(/"/g, `""`)}"` : v; };
const bkCsvRow = cells => cells.map(bkCsvCell).join(`;`);
const bkFileName = (libro, rif, periodo, ext) => `${T[libro].fileName}-${String(rif ?? ``).replace(/[^A-Z0-9]/gi, ``)}-${periodo.slice(0, 4)}-${periodo.slice(4)}.${ext}`;

function bkCsv({ libro, raw, entries, holder, rif, periodo }) {
  const txt = BK_TXT[libro], money = BK_MONEY[libro];
  const lines = [
    bkCsvRow([`${T[libro].title} · Período ${z(periodo)}`]),
    bkCsvRow([`Contribuyente`, holder ?? ``]), bkCsvRow([`RIF`, rif ?? ``]),
    bkCsvRow([`Reglamento General de la Ley del IVA, ${libro === `VENTAS` ? `arts. 72 y 73` : `arts. 74 y 75`}`]), ``,
    bkCsvRow([...txt.map(c => c.label), ...money.map(c => c.full)]),
  ];
  for (const sec of bkSections(libro, entries)) {
    if (sec.title) lines.push(bkCsvRow([sec.title]));
    for (const e of sec.entries) lines.push(bkCsvRow([...txt.map(c => c.get(e)), ...money.map(c => bkCsvNum(e.montos[c.key]))]));
    if (sec.title) { const s = bkSum(sec.entries); lines.push(bkCsvRow([`Subtotal · ${sec.title}`, ...txt.slice(1).map(() => ``), ...money.map(c => bkCsvNum(s[c.key]))])); }
  }
  const tot = bkSum(entries);
  lines.push(bkCsvRow([`Totales del período`, ...txt.slice(1).map(() => ``), ...money.map(c => bkCsvNum(tot[c.key]))]), ``);
  lines.push(bkCsvRow([`Resumen del período (${libro === `VENTAS` ? `art. 73` : `art. 75`})`, `Base imponible`, libro === `VENTAS` ? `Débito fiscal` : `Crédito fiscal`]));
  for (const l of bkResumenLines(libro, raw, entries)) lines.push(bkCsvRow([(l.sub ? `   ` : ``) + l.label, l.base == null ? `` : bkCsvNum(l.base), l.iva == null ? `` : bkCsvNum(l.iva)]));
  if (libro === `VENTAS`) {
    const pc = bkPorComprador(raw, entries);
    lines.push(``, bkCsvRow([`Por tipo de comprador`, `Ventas no gravadas`, `Base imponible`, `Débito fiscal`]));
    lines.push(bkCsvRow([`Contribuyentes`, bkCsvNum(pc.c.noGravadas), bkCsvNum(pc.c.base), bkCsvNum(pc.c.iva)]));
    lines.push(bkCsvRow([`No contribuyentes`, bkCsvNum(pc.n.noGravadas), bkCsvNum(pc.n.base), bkCsvNum(pc.n.iva)]));
  }
  lines.push(``, bkCsvRow([`Notas de débito suman; notas de crédito restan (en negativo). Las proformas no son documentos fiscales y no entran en el libro.`]));
  return `﻿${lines.join(`\r\n`)}\r\n`;
}

async function bkPdf({ libro, raw, entries, holder, rif, periodo }) {
  const { default: JsPDF } = await y(async () => { const { default: e } = await import(`./jspdf.es.min-CyMZxnj0.js`).then(e => e.t); return { default: e }; }, __vite__mapDeps([0, 1, 2]));
  const W = 1008, H = 612, MG = 20; // oficio (legal) horizontal, en puntos
  const doc = new JsPDF({ orientation: `landscape`, unit: `pt`, format: `legal` });
  const title = `${T[libro].title} · Período ${z(periodo)}`;
  doc.setProperties({ title, author: holder ?? ``, creator: `SENIAT Portal Web` });
  const txt = BK_TXT[libro], money = BK_MONEY[libro];
  const txtW = txt.reduce((a, c) => a + c.pdf, 0), mW = (W - 2 * MG - txtW) / money.length;
  const ink = [17, 24, 39], muted = [107, 114, 128], brand = [11, 37, 107], shade = [243, 244, 246], rule = [229, 231, 235];
  const fmt = x => O(bkR2(x));
  let yy = 0, page = 1;
  const footer = () => {
    doc.setDrawColor(...rule); doc.setLineWidth(0.5); doc.line(MG, H - MG - 10, W - MG, H - MG - 10);
    doc.setFont(`helvetica`, `normal`); doc.setFontSize(5.5); doc.setTextColor(...muted);
    doc.text(`Libro llevado por medios electrónicos conforme al Reglamento General de la Ley del IVA (arts. 71 al 75). Notas de débito suman y notas de crédito restan. Sin tachaduras ni espacios en blanco.`, MG, H - MG - 2);
    doc.text(`Página ${page}`, W - MG, H - MG - 2, { align: `right` });
  };
  const header = () => {
    yy = MG;
    doc.setFont(`helvetica`, `bold`); doc.setFontSize(11); doc.setTextColor(...brand); doc.text(title, MG, yy + 8);
    doc.setFont(`helvetica`, `normal`); doc.setFontSize(7.5); doc.setTextColor(...muted);
    doc.text(`${holder ?? ``} · RIF ${rif ?? ``} · ${entries.length} ${entries.length === 1 ? `documento` : `documentos`}`, MG, yy + 19);
    yy += 28;
    // fila de grupos
    doc.setFillColor(...shade); doc.rect(MG, yy, W - 2 * MG, 30, `F`);
    doc.setFont(`helvetica`, `bold`); doc.setFontSize(5); doc.setTextColor(...ink);
    let x = MG + txtW;
    for (const g of bkGroups(money)) { doc.text(doc.splitTextToSize(g.label, g.span * mW - 4)[0], x + (g.span * mW) / 2, yy + 7, { align: `center` }); x += g.span * mW; }
    x = MG;
    for (const c of txt) { doc.text(doc.splitTextToSize(c.label, c.pdf - 3).slice(0, 3), x + 1.5, yy + 15); x += c.pdf; }
    for (const c of money) { doc.text(doc.splitTextToSize(c.label, mW - 3).slice(0, 2), x + mW - 1.5, yy + 15, { align: `right` }); x += mW; }
    yy += 38;
  };
  const ensure = hgt => { if (yy + hgt > H - MG - 16) { footer(); doc.addPage(); page++; header(); } };
  const row = (cells, values, { bold = false, fill = null } = {}) => {
    ensure(10);
    if (fill) { doc.setFillColor(...fill); doc.rect(MG, yy - 6.5, W - 2 * MG, 9.5, `F`); }
    doc.setFont(`helvetica`, bold ? `bold` : `normal`); doc.setFontSize(5.5); doc.setTextColor(...ink);
    let x = MG;
    if (cells.length === 1) { doc.text(doc.splitTextToSize(String(cells[0]), txtW - 3)[0], x + 1.5, yy); x += txtW; } // rótulo que ocupa todas las columnas de texto
    else txt.forEach((c, i) => { const v = cells[i] ?? ``; if (v) doc.text(doc.splitTextToSize(String(v), c.pdf - 3)[0], x + 1.5, yy); x += c.pdf; });
    for (const c of money) { doc.text(fmt(values[c.key]), x + mW - 1.5, yy, { align: `right` }); x += mW; }
    doc.setDrawColor(...rule); doc.setLineWidth(0.3); doc.line(MG, yy + 3, W - MG, yy + 3);
    yy += 9.5;
  };
  const band = label => { ensure(12); doc.setFillColor(232, 236, 248); doc.rect(MG, yy - 6.5, W - 2 * MG, 9.5, `F`); doc.setFont(`helvetica`, `bold`); doc.setFontSize(6); doc.setTextColor(...brand); doc.text(label, MG + 2, yy); yy += 9.5; };

  header();
  for (const sec of bkSections(libro, entries)) {
    if (sec.title) band(`${sec.title} · ${sec.entries.length}`);
    for (const e of sec.entries) row(txt.map(c => c.get(e)), e.montos);
    if (sec.title) row([`Subtotal · ${sec.title}`], bkSum(sec.entries), { bold: true, fill: shade });
  }
  row([`Totales del período`], bkSum(entries), { bold: true, fill: [236, 239, 248] });

  // Cuadro resumen
  const lines = bkResumenLines(libro, raw, entries);
  ensure(24 + lines.length * 9);
  yy += 10;
  doc.setFont(`helvetica`, `bold`); doc.setFontSize(8); doc.setTextColor(...brand);
  doc.text(`Resumen del período · ${libro === `VENTAS` ? `art. 73` : `art. 75`} (base para la Forma 30)`, MG, yy); yy += 10;
  const cx = [MG, MG + 300, MG + 400];
  doc.setFontSize(6); doc.setTextColor(...muted);
  doc.text(`Base imponible`, cx[1] + 90, yy, { align: `right` }); doc.text(libro === `VENTAS` ? `Débito fiscal` : `Crédito fiscal`, cx[2] + 90, yy, { align: `right` }); yy += 8;
  for (const l of lines) {
    ensure(9);
    doc.setFont(`helvetica`, l.strong ? `bold` : `normal`); doc.setFontSize(6); doc.setTextColor(...(l.note ? muted : ink));
    doc.text((l.sub ? `      ` : ``) + l.label, cx[0], yy);
    if (l.base != null) doc.text(fmt(l.base), cx[1] + 90, yy, { align: `right` });
    if (l.iva != null) doc.text(fmt(l.iva), cx[2] + 90, yy, { align: `right` });
    yy += 8.5;
  }
  if (libro === `VENTAS`) {
    const pc = bkPorComprador(raw, entries);
    ensure(36); yy += 6;
    doc.setFont(`helvetica`, `bold`); doc.setFontSize(6.5); doc.setTextColor(...brand); doc.text(`Por tipo de comprador`, MG, yy); yy += 8;
    doc.setFont(`helvetica`, `normal`); doc.setFontSize(6); doc.setTextColor(...muted);
    [[`No gravadas`, 0], [`Base imponible`, 1], [`Débito fiscal`, 2]].forEach(([t2, k]) => doc.text(t2, MG + 230 + k * 90, yy, { align: `right` })); yy += 8;
    doc.setTextColor(...ink);
    for (const [lbl, v] of [[`Contribuyentes`, pc.c], [`No contribuyentes`, pc.n]]) {
      doc.text(lbl, MG, yy);
      [v.noGravadas, v.base, v.iva].forEach((n2, k) => doc.text(fmt(n2), MG + 230 + k * 90, yy, { align: `right` }));
      yy += 8.5;
    }
  }
  footer();
  return doc.output(`blob`);
}

// Solo en local: expone las funciones para probarlas desde la consola (exportaciones incluidas).
if (typeof location !== `undefined` && location.hostname === `localhost`) window.__bkProto = { bkFetch, bkEntries, bkSum, bkResumenLines, bkPorComprador, bkCsv, bkPdf };

/* ---------- pantalla ---------- */
const bkNumSx = { whiteSpace: `nowrap`, fontVariantNumeric: `tabular-nums`, fontSize: 12 };
const bkHeadSx = { py: `6px`, fontSize: 11, fontWeight: 700, lineHeight: `14px`, color: `text.secondary`, bgcolor: `background.default`, whiteSpace: `nowrap`, borderBottom: `none` };

function BkResumen({ libro, raw, entries }) {
  const lines = bkResumenLines(libro, raw, entries);
  const pc = libro === `VENTAS` ? bkPorComprador(raw, entries) : null;
  const cell = (v, sx) => bkEl(u, { sx: { textAlign: `right`, ...bkNumSx, fontSize: 13, ...sx } }, v == null ? `` : O(bkR2(v)));
  return bkEl(u, {
    component: `section`, 'aria-label': `Resumen del período`, 'data-testid': `book-summary`,
    sx: { borderRadius: `16px`, border: `1px solid ${s[200]}`, bgcolor: `common.white`, boxShadow: d.card, overflow: `hidden` },
  },
    bkEl(u, { sx: { px: 2, py: 1.5, bgcolor: R.subtle, borderBottom: `1px solid ${c[100]}` } },
      bkEl(u, { component: `h2`, sx: { m: 0, fontSize: 16, fontWeight: 600, color: c[900] } }, `Resumen del período`),
      bkEl(u, { sx: { mt: `2px`, fontSize: 12, color: `text.secondary` } },
        libro === `VENTAS`
          ? `Totales acumulados del Libro de Ventas por alícuota (Reglamento de la Ley del IVA, art. 73). Son los montos que se trasladan a la Forma 30.`
          : `Totales acumulados del Libro de Compras por alícuota (Reglamento de la Ley del IVA, art. 75). Son los montos que se trasladan a la Forma 30.`)),
    bkEl(u, { sx: { px: 2, py: 1.5, display: `grid`, gridTemplateColumns: `minmax(0,1fr) 150px 150px`, columnGap: 2, rowGap: `6px`, alignItems: `baseline` } },
      bkEl(u, { sx: { fontSize: 11, fontWeight: 700, color: `text.secondary` } }, `CONCEPTO`),
      bkEl(u, { sx: { fontSize: 11, fontWeight: 700, color: `text.secondary`, textAlign: `right` } }, `BASE IMPONIBLE`),
      bkEl(u, { sx: { fontSize: 11, fontWeight: 700, color: `text.secondary`, textAlign: `right` } }, libro === `VENTAS` ? `DÉBITO FISCAL` : `CRÉDITO FISCAL`),
      ...lines.flatMap((l, idx) => {
        const sx = l.strong ? { fontWeight: 700, color: s[900] } : l.note ? { color: `text.secondary` } : { color: s[900] };
        const bg = l.strong ? { bgcolor: R.subtle, mx: -1, px: 1, py: `4px`, borderRadius: `6px` } : {};
        return [
          bkEl(u, { key: `l${idx}`, 'data-testid': `summary-line`, sx: { fontSize: 13, pl: l.sub ? 3 : 0, ...sx } }, l.sub ? `↳ ${l.label}` : l.label),
          bkEl(u, { key: `b${idx}` }, cell(l.base, sx)),
          bkEl(u, { key: `i${idx}` }, cell(l.iva, sx)),
        ];
      })),
    pc && bkEl(u, { sx: { px: 2, pb: 1.5 } },
      bkEl(u, { sx: { borderTop: `1px solid ${s[200]}`, pt: 1.5, fontSize: 13, fontWeight: 600, color: s[900] } }, `Por tipo de comprador`),
      bkEl(u, { sx: { mt: 1, display: `grid`, gridTemplateColumns: `minmax(0,1fr) 150px 150px 150px`, columnGap: 2, rowGap: `6px` } },
        ...[`TIPO`, `NO GRAVADAS`, `BASE IMPONIBLE`, `DÉBITO FISCAL`].map((h2, k) => bkEl(u, { key: `h${k}`, sx: { fontSize: 11, fontWeight: 700, color: `text.secondary`, textAlign: k ? `right` : `left` } }, h2)),
        ...[[`Contribuyentes`, pc.c], [`No contribuyentes`, pc.n]].flatMap(([lbl, v]) => [
          bkEl(u, { key: `t${lbl}`, sx: { fontSize: 13, color: s[900] } }, lbl),
          bkEl(u, { key: `a${lbl}` }, cell(v.noGravadas)), bkEl(u, { key: `b${lbl}` }, cell(v.base)), bkEl(u, { key: `c${lbl}` }, cell(v.iva)),
        ])),
      !pc.cuadra && bkEl(t, { severity: `warning`, sx: { mt: 1.5 } }, `La separación por renglón no coincide con los totales por tipo de comprador del backend: el backend debe indicar en cada renglón si el comprador es contribuyente.`)));
}

/* ---------- Flechas de desplazamiento horizontal ----------
 * Las tablas de los libros son más anchas que la pantalla. Dos botones circulares flotan a los lados y desplazan la tabla;
 * cada uno aparece solo si hay más contenido en ese sentido, y quedan a media altura de la parte visible de la tabla
 * (aunque la página sea larga). La barra de desplazamiento y el desplazamiento con trackpad siguen funcionando. */
function BkFlechas({ children }) {
  const caja = (0, K.useRef)(null);
  const [est, setEst] = (0, K.useState)({ izq: false, der: false, top: 120 });
  (0, K.useEffect)(() => {
    const box = caja.current; if (!box) return undefined;
    let sc = null, raf = 0;
    const medir = () => {
      raf = 0;
      sc = box.querySelector(`.MuiTableContainer-root`);
      if (!sc) return;
      const r = box.getBoundingClientRect(), vt = Math.max(r.top, 0), vb = Math.min(r.bottom, window.innerHeight);
      const top = vb > vt ? (vt + vb) / 2 - r.top : r.height / 2;
      const izq = sc.scrollLeft > 2, der = sc.scrollLeft + sc.clientWidth < sc.scrollWidth - 2;
      setEst(p0 => (p0.izq === izq && p0.der === der && Math.abs(p0.top - top) < 1 ? p0 : { izq, der, top }));
    };
    const pedir = () => { if (!raf) raf = requestAnimationFrame(medir); };
    medir();
    const ro = new ResizeObserver(pedir); ro.observe(box); if (sc) ro.observe(sc);
    const mo = new MutationObserver(() => { const nuevo = box.querySelector(`.MuiTableContainer-root`); if (nuevo !== sc) { sc?.removeEventListener(`scroll`, pedir); sc = nuevo; sc?.addEventListener(`scroll`, pedir, { passive: true }); } pedir(); });
    mo.observe(box, { childList: true, subtree: true });
    sc?.addEventListener(`scroll`, pedir, { passive: true });
    window.addEventListener(`scroll`, pedir, { passive: true }); window.addEventListener(`resize`, pedir);
    return () => { ro.disconnect(); mo.disconnect(); sc?.removeEventListener(`scroll`, pedir); window.removeEventListener(`scroll`, pedir); window.removeEventListener(`resize`, pedir); if (raf) cancelAnimationFrame(raf); };
  }, []);
  const mover = dir => { const sc = caja.current?.querySelector(`.MuiTableContainer-root`); sc?.scrollBy({ left: dir * Math.max(240, sc.clientWidth * 0.75), behavior: `smooth` }); };
  const boton = (dir, visible) => visible && bkEl(u, { component: `button`, type: `button`, 'data-testid': dir < 0 ? `tabla-izquierda` : `tabla-derecha`,
    'aria-label': dir < 0 ? `Desplazar la tabla a la izquierda` : `Desplazar la tabla a la derecha`, onClick: () => mover(dir),
    sx: { position: `absolute`, top: est.top, [dir < 0 ? `left` : `right`]: dir < 0 ? `calc(var(--bk-fijo, 0px) + 12px)` : 12, transform: `translateY(-50%)`, zIndex: 3, width: 48, height: 48, borderRadius: `50%`, border: `1px solid ${s[200]}`, bgcolor: `common.white`,
      color: R.ink ?? s[900], boxShadow: `0 4px 14px rgba(20, 30, 70, 0.22)`, display: `flex`, alignItems: `center`, justifyContent: `center`, cursor: `pointer`, p: 0, transition: `box-shadow .15s, transform .15s`,
      '&:hover': { boxShadow: `0 6px 18px rgba(20, 30, 70, 0.3)` }, '&:focus-visible': { outline: `3px solid ${R.info ?? '#3158B8'}`, outlineOffset: 2 } } },
    bkEl(`svg`, { width: 22, height: 22, viewBox: `0 0 24 24`, fill: `none`, stroke: `currentColor`, strokeWidth: 2.4, strokeLinecap: `round`, strokeLinejoin: `round`, 'aria-hidden': true },
      bkEl(`path`, { d: dir < 0 ? `M15 5l-7 7 7 7` : `M9 5l7 7-7 7` })));
  return bkEl(u, { ref: caja, sx: { position: `relative` } }, children, boton(-1, est.izq), boton(1, est.der));
}

/* ---------- columnas fijas: N° Oper., Fecha, RIF y Nombre quedan a la izquierda al desplazar la tabla ---------- */
const BK_FIJAS = 4;
function BkFijas({ children }) {
  const caja = (0, K.useRef)(null);
  (0, K.useEffect)(() => {
    const box = caja.current; if (!box) return undefined;
    let raf = 0, visto = null;
    const medir = () => {
      raf = 0;
      const sc = box.querySelector(`.MuiTableContainer-root`), tabla = box.querySelector(`table`);
      if (!sc || !tabla) return;
      if (tabla !== visto) { visto = tabla; ro.observe(tabla); }
      const ths = [...tabla.querySelectorAll(`thead tr:last-of-type > th`)].slice(0, BK_FIJAS);
      let x = 0;
      ths.forEach((th, i) => { box.style.setProperty(`--bk-l${i + 1}`, `${x}px`); x += th.getBoundingClientRect().width; });
      // En pantallas angostas no se fija nada: las columnas fijas taparían los montos.
      const fijar = sc.clientWidth >= x + 200;
      box.toggleAttribute(`data-fijas`, fijar);
      box.style.setProperty(`--bk-fijo`, fijar ? `${x}px` : `0px`);
    };
    const pedir = () => { if (!raf) raf = requestAnimationFrame(medir); };
    const ro = new ResizeObserver(pedir), mo = new MutationObserver(pedir);
    ro.observe(box); mo.observe(box, { childList: true, subtree: true });
    medir();
    return () => { ro.disconnect(); mo.disconnect(); if (raf) cancelAnimationFrame(raf); };
  }, []);
  const fila = `&[data-fijas] tr[data-testid="book-row"]`, cab = `&[data-fijas] thead tr:last-of-type > th`;
  const sx = {
    '& .bk-fija-txt': { position: `sticky`, left: 16, display: `inline-block` },
    '&[data-fijas] thead tr:first-of-type > th:first-of-type': { position: `sticky`, left: 0, zIndex: 3, backgroundColor: `#f7f8fb` },
  };
  for (let i = 1; i <= BK_FIJAS; i++) {
    const sombra = i === BK_FIJAS ? { boxShadow: `6px 0 8px -6px rgba(23,32,58,.25)` } : {};
    sx[`${cab}:nth-of-type(${i})`] = { position: `sticky`, left: `var(--bk-l${i})`, zIndex: 3, backgroundColor: `#f7f8fb`, ...sombra };
    sx[`${fila} > td:nth-of-type(${i})`] = { position: `sticky`, left: `var(--bk-l${i})`, zIndex: 1, backgroundColor: `#fff`, ...sombra };
    sx[`${fila}[data-anulada] > td:nth-of-type(${i})`] = { backgroundColor: s[50] };
  }
  return bkEl(u, { ref: caja, sx, 'data-testid': `book-fijas` }, children);
}

function BkTable({ libro, entries, all, page, pageSize, loading, demo, onOpen }) {
  const txt = BK_TXT[libro], money = BK_MONEY[libro];
  const ncols = txt.length + money.length + 1;
  const columns = [...txt.map(c => ({ label: c.short ?? c.label })), ...money.map(c => ({ label: c.label, align: `right` })), { label: `Acción`, align: `right` }];
  const headerRows = bkEl(g, { sx: { bgcolor: `background.default` } },
    bkEl(_, { colSpan: BK_FIJAS, sx: bkHeadSx }, ``),
    bkEl(_, { colSpan: txt.length - BK_FIJAS, sx: bkHeadSx }, ``),
    ...bkGroups(money).map((gr, k) => bkEl(_, { key: `g${k}`, colSpan: gr.span, align: `center`, sx: { ...bkHeadSx, color: c[900], borderLeft: `1px solid ${s[200]}` } }, gr.label)),
    bkEl(_, { sx: bkHeadSx }, ``));
  const moneyCells = (vals, sx, cero) => money.map(col => bkEl(_, { key: col.key, align: `right`, sx: { ...bkNumSx, ...sx } }, cero ? `0,00` : O(vals[col.key])));
  // Paginación de pantalla: el libro oficial (PDF) y el resumen siempre usan el 100 % del período.
  const paginado = entries.length > pageSize;
  const slice = entries.slice((page - 1) * pageSize, page * pageSize);
  const sections = bkSections(libro, slice);
  const rows = [];
  for (const sec of sections) {
    if (sec.title) {
      const est = sec.entries.some(e => e.clasificacionEstimada);
      rows.push(bkEl(g, { key: `h-${sec.key}`, 'data-testid': `book-section` },
        bkEl(_, { colSpan: ncols, sx: { bgcolor: R.subtle, fontSize: 13, fontWeight: 700, color: c[900], py: 1 } },
          bkEl(u, { component: `span`, className: `bk-fija-txt` }, `${sec.title} · ${sec.entries.length} ${sec.entries.length === 1 ? `documento` : `documentos`}`),
          est && bkEl(u, { component: `span`, sx: { ml: 1, fontSize: 11, fontWeight: 500, color: `text.secondary` } }, `(clasificación estimada por RIF)`))));
      if (sec.entries.length === 0) rows.push(bkEl(g, { key: `e-${sec.key}` }, bkEl(_, { colSpan: ncols, sx: { color: `text.secondary`, fontSize: 13 } }, `Sin operaciones en el período.`)));
    }
    for (const e of sec.entries) {
      const neg = e.tipo === `NC`;
      rows.push(bkEl(g, { key: `${sec.key}-${e.id}`, hover: true, 'data-testid': `book-row`, 'data-anulada': e.anulada ? `1` : void 0, sx: { verticalAlign: `top`, ...(e.anulada ? { bgcolor: s[50], '& td': { color: `text.disabled` } } : {}) } },
        ...txt.map(col => {
          if (col.key === `ret`) return bkEl(_, { key: col.key, sx: { whiteSpace: `nowrap`, fontSize: 12, minWidth: 130, fontFamily: `ui-monospace, Consolas, monospace`, letterSpacing: `.2px` } }, e.ret?.numero || `—`);
          if (col.key === `tipo`) return bkEl(_, { key: col.key, sx: { whiteSpace: `nowrap` } }, bkEl(Ee, { tone: BK_TIPO_TONE[e.tipo] }, BK_TIPO[e.tipo] ?? e.tipo),
            e.anulada && bkEl(u, { component: `span`, 'data-testid': `book-anulada`, sx: { ml: .75, px: .75, py: `1px`, borderRadius: `6px`, bgcolor: `#FDE8E8`, color: R.danger, fontSize: 11, fontWeight: 700 } }, `ANULADA`));
          if (col.key === `nombre`) return bkEl(_, { key: col.key, sx: { minWidth: 170, fontSize: 12 } }, e.nombre,
            e.z && bkEl(u, { sx: { fontSize: 11, color: `text.secondary` } }, `Facturas ${e.z.desde} a ${e.z.hasta}`),
            e.alicuotaNoPrevista && bkEl(u, { sx: { fontSize: 11, color: R.danger } }, `Alícuota no prevista: revisar`));
          return bkEl(_, { key: col.key, sx: { whiteSpace: `nowrap`, fontSize: 12, color: col.key === `n` ? `text.secondary` : s[900] } }, col.get(e) || `—`);
        }),
        ...moneyCells(e.montos, neg ? { color: R.danger } : {}, e.anulada),
        bkEl(_, { align: `right` }, [`FAC`, `ND`, `NC`].includes(e.tipo) && !demo
          ? bkEl(n, { variant: `outlined`, color: `secondary`, size: `small`, 'aria-label': `Ver ${BK_TIPO[e.tipo]} Nº ${e.numero}`, onClick: () => onOpen(e) }, `Ver`)
          : bkEl(u, { component: `span`, sx: { color: `text.disabled`, fontSize: 12 } }, `—`))));
    }
    if (sec.title && !paginado) rows.push(bkEl(bkSubRow, { key: `st-${sec.key}`, variant: `subtotal`, 'data-testid': `book-subtotal` },
      bkEl(_, { colSpan: txt.length, sx: { fontWeight: 600, fontSize: 12, color: s[900], whiteSpace: `nowrap` } }, bkEl(u, { component: `span`, className: `bk-fija-txt` }, `Subtotal · ${sec.title}`)),
      ...moneyCells(bkSum(sec.entries), { fontWeight: 600 }), bkEl(_, {})));
  }
  if (paginado && slice.length) rows.push(bkEl(bkSubRow, { key: `st-pagina`, variant: `subtotal`, 'data-testid': `book-subtotal` },
    bkEl(_, { colSpan: txt.length, sx: { fontWeight: 600, fontSize: 12, color: s[900], whiteSpace: `nowrap` } }, bkEl(u, { component: `span`, className: `bk-fija-txt` }, `Subtotal de esta página (${slice.length} documentos)`)),
    ...moneyCells(bkSum(slice), { fontWeight: 600 }), bkEl(_, {})));
  const tot = bkSum(all);
  return bkEl(BkFijas, null, bkEl(BkFlechas, null, bkEl(ee, {
    columns, headerRows, loading, rowCount: entries.length, emptyMessage: entries.length === all.length ? `No hay documentos en el período.` : `Ningún documento coincide con la búsqueda.`,
    footer: bkEl(bkSubRow, { variant: `total`, 'data-testid': `book-totals` },
      bkEl(_, { colSpan: txt.length, sx: { fontWeight: 700, color: s[900], whiteSpace: `nowrap` } }, bkEl(u, { component: `span`, className: `bk-fija-txt` }, `Totales del período (100 %) · ${all.length} ${all.length === 1 ? `documento` : `documentos`}`)),
      ...moneyCells(tot, { fontWeight: 700, color: s[900] }), bkEl(_, {})),
  }, ...rows)));
}

/* ---------- búsqueda, paginación y resumen fijo (solo afectan la pantalla; el libro oficial usa el 100 %) ---------- */
const bkNorm = x => String(x ?? ``).normalize(`NFD`).replace(/[\u0300-\u036f]/g, ``).toLowerCase();
const BK_TIPOS_FILTRO = [{ v: `TODOS`, l: `Todos los tipos` }, { v: `FAC`, l: `Facturas` }, { v: `NC`, l: `Notas de crédito` }, { v: `ND`, l: `Notas de débito` }, { v: `ANULADA`, l: `Anuladas` }, { v: `RETENCION`, l: `Con retención` }];
function bkFiltrar(entries, q, tipo) {
  const t = bkNorm(q).trim();
  return entries.filter(e => {
    if (tipo === `ANULADA` && !e.anulada) return false;
    if (tipo === `RETENCION` && !e.ret) return false;
    if ([`FAC`, `NC`, `ND`].includes(tipo) && e.tipo !== tipo) return false;
    if (!t) return true;
    return bkNorm([e.numero, e.numeroControl, e.rif, bkRif(e.rif), e.nombre, e.afectado, e.ret?.numero, BK_TIPO[e.tipo]].join(` `)).includes(t);
  });
}
function BkPager({ total, page, pageSize, onPage, onSize }) {
  const pages = Math.max(1, Math.ceil(total / pageSize)), a = total ? (page - 1) * pageSize + 1 : 0, b = Math.min(total, page * pageSize);
  return bkEl(u, { 'data-testid': `book-pager`, sx: { display: `flex`, alignItems: `center`, justifyContent: `space-between`, flexWrap: `wrap`, gap: 1.5, fontSize: 13, color: `text.secondary` } },
    bkEl(u, {}, `Mostrando ${a.toLocaleString(`es-VE`)}–${b.toLocaleString(`es-VE`)} de ${total.toLocaleString(`es-VE`)} documentos`),
    bkEl(u, { sx: { display: `flex`, alignItems: `center`, gap: 1 } },
      bkEl(m, { select: !0, size: `small`, label: `Filas`, value: pageSize, sx: { width: 92 }, onChange: ev => onSize(Number(ev.target.value)) },
        ...[20, 50, 100].map(x => bkEl(v, { key: x, value: x }, x))),
      bkEl(n, { variant: `outlined`, color: `secondary`, size: `small`, disabled: page <= 1, onClick: () => onPage(1), 'aria-label': `Primera página` }, `«`),
      bkEl(n, { variant: `outlined`, color: `secondary`, size: `small`, disabled: page <= 1, onClick: () => onPage(page - 1) }, `Anterior`),
      bkEl(u, { component: `span`, sx: { px: 1, whiteSpace: `nowrap`, color: s[900], fontWeight: 600 } }, `Página ${page} de ${pages}`),
      bkEl(n, { variant: `outlined`, color: `secondary`, size: `small`, disabled: page >= pages, onClick: () => onPage(page + 1) }, `Siguiente`),
      bkEl(n, { variant: `outlined`, color: `secondary`, size: `small`, disabled: page >= pages, onClick: () => onPage(pages), 'aria-label': `Última página` }, `»`)));
}
// Barra fija al pie: totales del período completo (nunca solo de la página que se ve).
function BkResumenFijo({ libro, entries }) {
  const t = bkSum(entries), iva = bkR2(t.iva16 + t.iva8 + t.iva16Ad + t.iva15Ad + (t.ivaImp ?? 0)), anul = entries.filter(e => e.anulada).length;
  const item = (l, x) => bkEl(u, { key: l, sx: { minWidth: 0 } }, bkEl(u, { sx: { fontSize: 11, color: `text.secondary` } }, l), bkEl(u, { sx: { ...bkNumSx, fontSize: 14, fontWeight: 700, color: s[900] } }, x));
  return bkEl(u, { 'data-testid': `book-sticky-summary`, sx: { position: `sticky`, bottom: 0, zIndex: 3, display: `flex`, flexWrap: `wrap`, alignItems: `center`, gap: { xs: 2, md: 4 }, px: 2, py: 1.25,
      borderRadius: `14px`, border: `1px solid ${s[200]}`, bgcolor: `common.white`, boxShadow: `0 -6px 18px rgba(23,32,58,.10)` } },
    bkEl(u, { sx: { fontSize: 12, fontWeight: 700, color: c[900], maxWidth: 190 } }, `Resumen del período · 100 % de los documentos`),
    item(`Documentos`, entries.length.toLocaleString(`es-VE`) + (anul ? ` (${anul} anuladas)` : ``)),
    item(`Total con IVA`, O(t.total)), item(libro === `VENTAS` ? `Débito fiscal` : `Crédito fiscal`, O(iva)), item(`IVA retenido`, O(t.retenido)));
}

function BooksProto() {
  const nav = te(), [sp] = ne();
  const { rif, accountName, withholdingAgent, error: accErr } = _e();
  const { data, error: loadErr, run } = ge();
  const libro = sp.get(`libro`) === `compras` ? `COMPRAS` : `VENTAS`;
  const qp = sp.get(ye), periodo = se(qp) ? qp : re();
  const [closing, setClosing] = (0, K.useState)(!1);
  const meta = T[libro], periodoTxt = z(periodo);
  const load = (0, K.useCallback)(() => { rif && run(sig => bkLoad(rif, periodo, sig)); }, [rif, periodo, run]);
  (0, K.useEffect)(() => { load(); }, [load]);
  const cur = data && data.requestedPeriod === periodo ? data : null;
  const raw = cur?.[libro] ?? null;
  const entries = (0, K.useMemo)(() => bkEntries(raw, libro), [raw, libro]);
  const demo = !!raw?.__demo;
  const [q, setQ] = (0, K.useState)(``), [tipoF, setTipoF] = (0, K.useState)(`TODOS`), [page, setPage] = (0, K.useState)(1), [pageSize, setPageSize] = (0, K.useState)(50);
  (0, K.useEffect)(() => { setPage(1); }, [q, tipoF, pageSize, libro, periodo]);
  const view = (0, K.useMemo)(() => bkFiltrar(entries, q, tipoF), [entries, q, tipoF]);
  const filtrando = q.trim() !== `` || tipoF !== `TODOS`;
  const cerrado = cur?.period?.estado === `CERRADO`;
  const err = accErr ?? loadErr, loading = !cur && !err;
  const periods = (0, K.useMemo)(() => {
    const list = data?.periods ?? [];
    return list.some(p => p.periodo === periodo) ? list : [{ periodo, estado: `ABIERTO`, terminado: !0, cerradoEl: null }, ...list];
  }, [data, periodo]);
  const tabLabel = k => { const b = cur?.[k]; return b ? `${T[k].tab} (${b.documentos ?? 0})` : T[k].tab; };
  const open = e => nav(be(libro === `VENTAS` ? `issued` : `received`, e.id));
  const exportArgs = { libro, raw, entries, holder: accountName, rif, periodo };

  return bkEl(u, {},
    bkEl(h, {
      eyebrow: `Facturación electrónica`, title: `Libros de compra y venta`, subtitle: rif ? `${accountName} · ${rif}` : void 0, maxWidth: o.wide,
      meta: bkEl(m, { select: !0, size: `small`, label: `Período`, value: periodo, sx: { width: 190 },
        onChange: ev => nav(Se(libro === `VENTAS` ? `ventas` : `compras`, ev.target.value)) },
        ...periods.map(p => bkEl(v, { key: p.periodo, value: p.periodo }, z(p.periodo), p.estado === `CERRADO` ? ` · cerrado` : p.terminado ? `` : ` · en curso`))),
    }),
    bkEl(f, { spacing: 2.5, sx: { maxWidth: o.wide, mx: `auto`, px: { xs: 2, sm: 4 }, py: 3 } },
      bkEl(u, { role: `group`, 'aria-label': `Libro`, sx: { display: `inline-flex`, alignSelf: `flex-start` } },
        bkEl(xe, { options: [{ value: `VENTAS`, label: tabLabel(`VENTAS`) }, { value: `COMPRAS`, label: tabLabel(`COMPRAS`) }], value: libro,
          onChange: x => x !== libro && nav(Se(x === `VENTAS` ? `ventas` : `compras`, periodo)) })),
      demo && bkEl(t, { severity: `info`, variant: `outlined` }, raw?.__ejemplo ? `Ejemplo de cómo se vería el libro: tu libro de este período no tiene documentos, así que se muestran datos de demostración. No son documentos reales ni se envían al SENIAT.` : `Datos de demostración del servidor local (npm run demo). No son documentos reales.`),
      err ? bkEl(i, { message: err, onRetry: load }) : bkEl(f, { spacing: 2, sx: { minWidth: 0 } },
        cur?.period && bkEl(Fe, { period: cur.period, onClose: () => setClosing(!0) }),
        ie && withholdingAgent && libro === `COMPRAS` && bkEl(ke, { period: periodo }),
        bkEl(u, {},
          bkEl(u, { component: `h2`, sx: { m: 0, fontSize: 18, fontWeight: 700, color: c[900], display: `flex`, alignItems: `center`, flexWrap: `wrap`, gap: 1 } }, `${meta.title} · ${periodoTxt}`,
            cerrado && bkEl(u, { component: `span`, 'data-testid': `book-cerrado`, sx: { px: 1, py: `2px`, borderRadius: `8px`, bgcolor: s[100], border: `1px solid ${s[300] ?? s[200]}`, color: s[900], fontSize: 12, fontWeight: 700 } }, `🔒 Período cerrado · solo lectura`)),
          bkEl(u, { sx: { mt: `2px`, fontSize: 13, color: `text.secondary` } },
            libro === `VENTAS`
              ? `Facturas, notas y reportes Z que emitiste, en orden cronológico, separados entre contribuyentes y no contribuyentes (Reglamento de la Ley del IVA, art. 72).`
              : `Facturas, notas y planillas de importación que recibiste, en orden cronológico (Reglamento de la Ley del IVA, art. 74).`),
          bkEl(f, { direction: `row`, sx: { mt: 1.25, flexWrap: `wrap`, gap: 1 } },
            bkEl(n, { variant: `outlined`, color: `secondary`, size: `small`, startIcon: bkEl(Ce, {}), disabled: !raw,
              onClick: () => raw && me(bkFileName(libro, rif, periodo, `csv`), bkCsv(exportArgs), `text/csv;charset=utf-8`) }, `Excel (libro completo)`),
            bkEl(n, { variant: `contained`, color: `secondary`, size: `small`, startIcon: bkEl(we, {}), disabled: !raw, 'data-testid': `book-export-oficial`,
              onClick: async () => { if (raw) Te(await bkPdf(exportArgs), bkFileName(libro, rif, periodo, `pdf`)); } }, `Exportar Libro Oficial (PDF)`),
            bkEl(n, { variant: `text`, color: `secondary`, size: `small`, disabled: !raw || !filtrando || !view.length, 'data-testid': `book-export-filtrado`,
              onClick: () => raw && me(bkFileName(libro, rif, periodo, `csv`).replace(/\.csv$/, `-VISTA-FILTRADA-NO-OFICIAL.csv`), bkCsv({ ...exportArgs, entries: view }), `text/csv;charset=utf-8`) }, `Exportar vista filtrada — No oficial`))),
        // Buscador y filtros (solo afectan lo que se ve en pantalla).
        raw && bkEl(u, { sx: { display: `flex`, flexWrap: `wrap`, gap: 1.5, alignItems: `center` } },
          bkEl(m, { size: `small`, label: `Buscar`, placeholder: `N° de documento, N° de control, RIF, razón social…`, value: q, onChange: ev => setQ(ev.target.value), sx: { flex: `1 1 340px`, maxWidth: 520 }, slotProps: { htmlInput: { 'aria-label': `Buscar en el libro`, 'data-testid': `book-search` } } }),
          bkEl(m, { select: !0, size: `small`, label: `Tipo`, value: tipoF, onChange: ev => setTipoF(ev.target.value), sx: { width: 200 } },
            ...BK_TIPOS_FILTRO.map(o2 => bkEl(v, { key: o2.v, value: o2.v }, o2.l))),
          filtrando && bkEl(n, { variant: `text`, color: `secondary`, size: `small`, onClick: () => { setQ(``); setTipoF(`TODOS`); } }, `Limpiar filtros`)),
        raw && filtrando && bkEl(t, { severity: `warning`, variant: `outlined`, 'data-testid': `book-filtro-aviso` }, `Los filtros solo afectan la vista en pantalla (${view.length.toLocaleString(`es-VE`)} de ${entries.length.toLocaleString(`es-VE`)} documentos). El Libro Oficial (PDF) y el Resumen del período incluyen siempre el 100 % de los documentos, en orden cronológico.`),
        bkEl(BkTable, { libro, entries: view, all: entries, page, pageSize, loading, demo, onOpen: open }),
        raw && bkEl(BkPager, { total: view.length, page, pageSize, onPage: setPage, onSize: setPageSize }),
        raw && bkEl(BkResumen, { libro, raw, entries }),
        raw && bkEl(BkResumenFijo, { libro, entries }),
        bkEl(u, { sx: { fontSize: 12, color: `text.secondary` } },
          `Libro llevado por medios electrónicos (Reglamento de la Ley del IVA, arts. 71 al 75): se registra en orden cronológico, sin espacios en blanco, y se imprime al cierre de cada período. Las notas de débito suman y las notas de crédito restan (se muestran en negativo). La alícuota adicional se desglosa en 16 % general y 15 % adicional. Las proformas no son documentos fiscales y no entran.`)),
      cur?.period && bkEl(De, { period: cur.period, agentWithheld: cur.COMPRAS?.totales?.ivaRetenido ?? 0 })),
    closing && cur?.period && rif && bkEl(Oe, { rif, period: cur.period, onClose: () => setClosing(!1), onClosed: () => { setClosing(!1); load(); } }));
}

export{BooksProto as default};