// Genera overrides/assets/* a partir de los chunks originales (site/) + los prototipos legibles.
//
// 1) BooksPage-BleUScdo.js (libros de compras y ventas): se conservan importaciones, panel del período (De),
//    cierre (Oe), TXT de retenciones (ke), avisos ($) y estado del período (Fe); se reemplazan tabla,
//    exportaciones y página (Ie/je) por prototype/books/BooksPage.proto.js.
// 2) DocumentsRoute-D1lkfvub.js (notas de crédito): el editor original `Pr` pasa a llamarse `PrOriginal`
//    (sigue sirviendo a la nota de débito) y prototype/credit-notes/CreditNote.proto.js define el nuevo `Pr`.
// 3) Parches puntuales de textos (alícuota 16 % + 15 % adicional, motivos, PDF) en chunks compartidos.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { stripTypeScriptTypes } from 'node:module';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const site = name => readFile(join(ROOT, 'site', 'assets', name), 'utf8');
const proto = rel => readFile(join(ROOT, 'prototype', rel), 'utf8');
// Módulo ESM compartido con el mock del servidor (dispatch-core.mjs): se inserta en el chunk sin `export` y dentro de una función,
// para que sus nombres internos no choquen con los identificadores minificados del chunk. Solo salen las funciones exportadas.
async function core(rel) {
  const src = await proto(rel);
  const names = [...src.matchAll(/^export (?:const|function) (\w+)/gm)].map(m => m[1]);
  return `const { ${names.join(', ')} } = (() => {\n${src.replace(/^export /gm, '')}\nreturn { ${names.join(', ')} };\n})();`;
}

async function emit(name, text) {
  await mkdir(join(ROOT, 'overrides', 'assets'), { recursive: true });
  await writeFile(join(ROOT, 'overrides', 'assets', name), text);
  console.log(`overrides/assets/${name} generado (${text.length} bytes)`);
}

// Reemplaza cada `from` (debe aparecer exactamente una vez) por `to`.
function patch(name, text, pairs) {
  for (const [from, to] of pairs) {
    const n = text.split(from).length - 1;
    if (n !== 1) throw new Error(`${name}: se esperaba 1 aparición de ${JSON.stringify(from).slice(0, 80)} y hay ${n}. ¿Cambió el chunk original?`);
    text = text.replace(from, () => to);
  }
  return text;
}

// Moneda de referencia BCV (window.__sntBcv): el mismo bcvCurrency.ts del componente React, sin tipos.
// Se incluye en index (reglas de factura) y en exchangeRate (resumen y PDF), para que el resumen nunca dependa
// de que el navegador tenga cargada la versión más reciente de index.
async function bcvBlock() {
  const js = stripTypeScriptTypes(await proto('invoice/react/bcvCurrency.ts'));
  const nombres = [...js.matchAll(/^export (?:const|function) ([A-Za-z_$][\w$]*)/gm)].map(m => m[1]);
  const cuerpo = js.replace(/^export (?=(const|function) )/gm, '');
  if (/^\s*(export|import)\b/m.test(cuerpo)) throw new Error('bcvCurrency.ts: quedó un import/export.');
  return `(() => {\n${cuerpo}\nwindow.__sntBcv = { ${nombres.join(', ')} };\n})();`;
}

/* ---------- 1) Libros ---------- */
{
  const CHUNK = 'BooksPage-BleUScdo.js';
  const original = await site(CHUNK);
  const cut = (from, to) => {
    const a = original.indexOf(from), b = original.indexOf(to, a);
    if (a < 0 || b < 0) throw new Error(`No se encontró el tramo "${from}" … "${to}" en ${CHUNK}`);
    return original.slice(a, b);
  };
  const head = original.slice(0, original.indexOf('var J=792'));               // imports + De, Oe, ke
  const keep = cut('function $({tone', 'function Ie(');                        // $ y Fe
  if (!head.includes('function ke(')) throw new Error('El chunk original cambió: revisa los cortes.');
  await emit(CHUNK, [
    head, keep,
    'import{t as bkSubRow}from"./DataTableShell-EYJ5yqqX.js";',
    // Libro de ejemplo (mock/books.mjs) para cuando el backend real no tiene documentos (Vercel / GitHub): window.__sntDemoBooks.
    `(() => {\n${(await readFile(join(ROOT, 'mock/books.mjs'), 'utf8')).replace(/^export (?=function )/gm, '')}\nwindow.__sntDemoBooks = { salesBook, purchaseBook };\n})();`,
    await proto('books/BooksPage.proto.js'),
    'export{BooksProto as default};',
  ].join('\n'));
}

/* ---------- 2) Nota de crédito ---------- */
{
  const CHUNK = 'DocumentsRoute-D1lkfvub.js';
  let text = patch(CHUNK, await site(CHUNK), [
    ['function Pr({invoiceId:e,kind:r})', 'function PrOriginal({invoiceId:e,kind:r})'],
    // La nota de débito tampoco manda «Medio de pago» (no forma parte del producto).
    ['paymentMethod:Fe.BOLIVARES[0],', ''],
    ['`Devolución, descuento o un precio menor.`', '`Devolución, anulación o error en el precio.`'],
    // Órdenes de entrega y guías de despacho: el enrutador original pasa a iiOriginal (ver Dispatch.proto.js)…
    ['function ii({direction:e})', 'function iiOriginal({direction:e})'],
    // (16/12: la tarjeta «Despacho de la mercancía» ya no se muestra en el detalle de la factura; el despacho se crea desde su propio menú.)
    // Reunión 16/12: títulos de las listas y botón «Contingencia» marcado como «Próximamente».
    ['title:`Facturas emitidas`,party', 'title:`Documentos emitidos`,party'],
    ['title:`Facturas recibidas`,party', 'title:`Documentos recibidos`,party'],
    ['title:`Llega con otro grupo del diseño`,children:`Contingencia`', 'title:`Próximamente`,children:`Contingencia · Próximamente`'],
  ]);
  const at = text.indexOf('function Fr({children:e})');
  text = `${text.slice(0, at)}\n${await proto('credit-notes/CreditNote.proto.js')}\n${await proto('shared/RifField.proto.js')}\n${await core('dispatch/dispatch-core.mjs')}\n${await proto('dispatch/Dispatch.proto.js')}\n${await proto('retention/Retention.proto.js')}\n${await proto('profiles/Profiles.proto.js')}\n${text.slice(at)}`;
  await emit(CHUNK, text);
}

/* ---------- 3) Textos compartidos ---------- */
{
  const CHUNK = 'invoicingTokens-BavwB38w.js';
  await emit(CHUNK, patch(CHUNK, await site(CHUNK), [
    // Alícuota suntuaria: nunca "31 %".
    ['label:`31 % (adicional suntuario)`,mark:`31 %`', 'label:`16 % + 15 % adicional`,mark:`16 % + 15 %`'],
    ['Base imponible 31,00 % (adicional suntuario)', 'Base imponible 16,00 % + 15,00 % adicional'],
    ['BASE 31 % (ADICIONAL SUNTUARIO)', 'BASE 16 % + 15 % ADICIONAL'],
    ['A:`Adicional 31 %`', 'A:`Adicional 16 % + 15 %`'],
    // Motivos de nota de crédito: sin descuentos posteriores a la venta.
    ['`Descuento posterior`,', ''],
    // «Generar factura» desde una orden o guía: la proforma cita el despacho (`despachoReferido`, como el core). Solo con los mocks
    // locales (PROTOTIPO_CAMPOS): el backend real rechaza campos que no conoce. El servidor valida la cita y vincula al emitir.
    ['s.post(`${V}/proformas`,Rr(e),', 's.post(`${V}/proformas`,{...Rr(e),...(window.__ENV__?.PROTOTIPO_CAMPOS&&window.__sntDesdeDespacho?.id?{despachoReferido:window.__sntDesdeDespacho.id}:{})},'],
    // Nunca el símbolo de dólar: código ISO después del monto ("7,27 USD").
    ['function je(e){return`US$ ${a(e)}`}', 'function je(e){return`${a(e)} USD`}'],
  ]));
}
{
  const CHUNK = 'exchangeRate-C-tI7Z4_.js'; // vista previa / PDF de facturas y notas
  let text = patch(CHUNK, await site(CHUNK), [
    // Logo del emisor (perfil de facturación): se dibuja a la derecha del logo del SENIAT, si el interruptor está encendido.
    ['async function Ke(e){let[', 'async function Ke(e){let invL=await(window.__sntInv?.logoPdf?.(e)??null);let['],
    // Sin «Medio de pago» ni «Banco» en la vista previa, el PDF ni el documento.
    [',[`Medio de pago`,e.medioPago],...e.banco?[[`Banco`,e.banco]]:[]]', ']'],
    ['medioPago:e.paymentMethod,', ''],
    ['banco:e.bank??null,', ''],
    ['a.text(`SENIAT`,J.left,m+16);let y=i?64:0', 'a.text(`SENIAT`,J.left,m+16);if(invL){let w=Math.min(invL.w/invL.h*30,110);a.addImage(invL.dataUrl,invL.fmt,J.left+(n?n.width/n.height*30:60)+14,m,w,30)}let y=i?64:0'],
    // Columna Alíc. del PDF: porcentaje en vez de las marcas (G)/(R)/(A).
    //   (la columna mide 30 pt: la adicional va en letra más pequeña para no pisar "% Desc.")
    ['a.text(`(${t.alicuota})`,k.aliq.x,m,{align:`right`})',
      '(t.alicuota===`A`&&a.setFontSize(5.5),a.text(({G:`16 %`,R:`8 %`,A:`16%+15%`,E:`Exento`})[t.alicuota]??t.alicuota,k.aliq.x,m,{align:`right`}),a.setFontSize(7))'],
    // En la nota de crédito la columna de cantidad es la cantidad devuelta.
    ['a.text(`Cant.`,k.qty.x,m)',
      '(e.tipo===`NOTA_CREDITO`?(a.setFontSize(5.5),a.text(`Cant. dev.`,k.qty.x,m),a.setFontSize(6.5)):a.text(`Cant.`,k.qty.x,m))'],
    // Totales del PDF y de la vista previa: IVA de la alícuota adicional desglosado en 16 % + 15 %.
    ['t.iva!==0&&n.push({label:ue,amount:t.iva,strong:!1})',
      't.iva!==0&&n.push({label:`IVA 16,00 % (base adicional)`,amount:Math.round(t.base*16)/100,strong:!1},{label:`IVA 15,00 % adicional`,amount:Math.round(t.iva*100-Math.round(t.base*16))/100,strong:!1})'],
    // (en el PDF la etiqueta larga pisaba la columna USD: versión corta)
    ['t.base!==0&&n.push({label:F,amount:t.base,strong:!1})', 't.base!==0&&n.push({label:`Base imponible 16 % + 15 % adic.`,amount:t.base,strong:!1})'],
    ['i.base>0&&(0,G.jsx)($,{label:`I.V.A. 16 % + 15 % adicional`,value:i.iva})',
      'i.base>0&&(0,G.jsx)($,{label:`I.V.A. 16 % (base adicional)`,value:Math.round(i.base*16)/100}),i.base>0&&(0,G.jsx)($,{label:`I.V.A. 15 % adicional`,value:Math.round(i.iva*100-Math.round(i.base*16))/100})'],
    ['Base imponible 31 % (adicional suntuario)', 'Base imponible 16 % + 15 % adicional'],
    // Tipo de ajuste (devolución / anulación / error en el precio) junto al motivo.
    ['motivo:e.adjusted?.motivo??null,', 'motivo:e.adjusted?.motivo??null,tipoAjuste:e.adjusted?.tipoAjuste??null,'],
    ['[`Motivo`,e.motivo??`—`]]',
      '...(e.tipoAjuste?[[`Tipo de ajuste`,({DEVOLUCION:`Devolución de bienes o servicios`,ANULACION:`Anulación de la operación`,ERROR_PRECIO:`Error en el precio`})[e.tipoAjuste]??e.tipoAjuste]]:[]),[`Motivo`,e.motivo??`—`]]'],
    // --- Cambios críticos de factura (reglas en prototype/invoice/invoice-rules.js) ---
    // Leyendas del backend: sin citar la Providencia 93 (aún no vigente).
    ['c=!o&&e.leyendas&&e.leyendas.length>0?e.leyendas:[]',
      'c=(L=>window.__sntInv?.leyendasPdf(L,o)??L)(!o&&e.leyendas&&e.leyendas.length>0?e.leyendas:[])'],
    // IGTF en el PDF: solo se dibuja si el emisor es contribuyente especial (o si ya hay IGTF cobrado). Un ordinario no lo percibe
    // y no se muestra una línea en cero ni notas aclaratorias.
    ['function Me(e){let t=le(e),n=[{label:`SubTotal`', 'function Me(e,invD){let t=le(e),n=[{label:`SubTotal`'],
    ['n.push({label:`IGTF (3 %)`,amount:e.igtf,strong:!1}),n.push({label:`Total`', '(invD&&!invD.emisor?.especial&&!(e.igtf>0))||n.push({label:`IGTF (3 %)`,amount:e.igtf,strong:!1}),n.push({label:`Total`'],
    ['let M=Me(e.totales),N=', 'let M=Me(e.totales,e),N='],
    // Prov. SNAT/2011/00071 art. 23: la nota hace referencia a la fecha, número y MONTO de la factura que soportó la operación.
    ['...t?.total==null?[]:[[`Monto de Factura Afectada`,`Bs. ${u(t.total)}`]]', '[`Monto de Factura Afectada`,t?.total==null?`—`:`Bs. ${u(t.total)}`]'],
    ['a.splitTextToSize(`Emitido conforme a la Providencia Administrativa SNAT/2026/00093. El número de control lo asigna el Sistema de Facturación Electrónica del SENIAT y da validez fiscal al documento; su autenticidad se verifica con el código QR.`,Y)',
      'a.splitTextToSize(window.__sntInv?.leyendaNorma()??`Emitido conforme a las Providencias Administrativas SNAT/2011/00071 y SNAT/2024/000102.`,Y)'],
    // Contribuyente formal: leyenda destacada bajo los datos de pago.
    ['let k={qty:{x:J.left,w:30,align:`left`}',
      'if(window.__sntInv?.esFormal(e)){a.setDrawColor(...X.brand),a.setLineWidth(.8),a.rect(J.left,m-4,Y,16),a.setFont(`helvetica`,`bold`),a.setFontSize(7.5),a.setTextColor(...X.brand),a.text(window.__sntInv.leyendaFormal(),q/2,m+6.5,{align:`center`}),m+=20}let k={qty:{x:J.left,w:30,align:`left`}'],
    // Promociones y regalos: líneas negativas tras los ítems…
    ['m+=r}a.setDrawColor(...X.rule),a.setLineWidth(.5),a.line(J.left,m-2,q-J.right,m-2)',
      'm+=r}for(let t of e.promociones??[]){a.setFont(`helvetica`,`normal`),a.setFontSize(7);let e=a.splitTextToSize(t.descripcion,k.desc.w-4),n=Math.max(1,e.length)*9+3;m+n>f&&(p(),a.addPage(),m=J.top+8,A()),a.setTextColor(...X.ink),a.text(`—`,k.qty.x,m),e.forEach((e,t)=>a.text(e,k.desc.x,m+t*9)),a.text(`—`,k.aliq.x,m,{align:`right`}),a.text(`-${u(t.monto)} Bs.`,k.total.x,m,{align:`right`}),m+=n}a.setDrawColor(...X.rule),a.setLineWidth(.5),a.line(J.left,m-2,q-J.right,m-2)'],
    // …y su total, después del IVA (no rebajan la base imponible).
    ['n.push({label:`IGTF (3 %)`,amount:e.igtf,strong:!1})',
      'e.promociones>0&&n.push({label:`Promociones y regalos`,amount:-e.promociones,strong:!1}),n.push({label:`IGTF (3 %)`,amount:e.igtf,strong:!1})'],
    // Divisas: solo referencia informativa; la factura es en bolívares.
    ['He(a,J.left,V,P,`Tipo de cambio BCV a la fecha de emisión`,u(e.tasaBcv),7,9))',
      'V=(m=>{let mix=e.formaPago===`MIXTO`,d=mix?Number(e.montoDivisas)||0:e.totales.totalPagar/e.tasaBcv,b=mix?Math.round(d*e.tasaBcv*100)/100:e.totales.totalPagar;for(let[l,v]of[[`Monto recibido en divisas`,`${u(d)} USD`],[`Tasa BCV aplicada`,`Bs. ${wt(e.tasaBcv)}`],[`Equivalente en moneda nacional`,`Bs. ${u(b)}`]])m=He(a,J.left,m,P,l,v,7,9);return m})(V),V+=1,a.setFont(`helvetica`,`normal`),a.setFontSize(6),a.setTextColor(...X.secondary),a.splitTextToSize(window.__sntInv?.leyendaDivisas(e)??``,P).forEach(e=>{a.text(e,J.left,V),V+=7.5}))'],
    // Resumen en pantalla: promociones y leyenda del total.
    ['t.igtf>0&&(0,G.jsx)($,{label:`IGTF 3 %`,value:t.igtf})',
      't.promociones>0&&(0,G.jsx)($,{label:`Promociones y regalos`,value:-t.promociones}),t.igtf>0&&(0,G.jsx)($,{label:`IGTF 3 %`,value:t.igtf})'],
    ['t.igtf>0?`IGTF`:null].filter(Boolean).join(` + `)',
      't.igtf>0?`IGTF`:null].filter(Boolean).join(` + `)+(t.promociones>0?` − promociones`:``)'],
    // Demo: en la firma por la app (proforma de demostración) se puede simular la confirmación del teléfono.
    ['N?(0,G.jsxs)(G.Fragment,{children:[I&&(0,G.jsx)(n,{variant:`contained`,color:`secondary`,href:d.codigoQr,children:`Abrir en la app SENIAT`}),',
      'N?(0,G.jsxs)(G.Fragment,{children:[(String(d.contrato?.proformaId??``).startsWith(`demo-`)||window.__sntSim?.activo&&d.contrato?.proformaId)&&(0,G.jsx)(n,{variant:`contained`,color:`secondary`,disabled:m,onClick:()=>{h(!0),(String(d.contrato.proformaId).startsWith(`demo-`)?fetch(`/api/invoicing/proformas/${d.contrato.proformaId}/simulacion-app`,{method:`POST`}):window.__sntSim.simular(d.contrato.proformaId)).then(()=>B.checkNow?.()).catch(e=>alert(e?.message??`No se pudo simular la firma.`)).finally(()=>h(!1))},children:`Simular la firma en la app (demostración)`}),I&&(0,G.jsx)(n,{variant:`contained`,color:`secondary`,href:d.codigoQr,children:`Abrir en la app SENIAT`}),'],
    // Vista previa de borradores (proforma): promociones y contribuyente formal.
    ['leyendas:[],referencia:e.adjusted?.reference??null', 'leyendas:[],promociones:e.promotions??[],contribuyenteFormal:!!e.formal,monedaReferencia:e.currencyRef??null,referencia:e.adjusted?.reference??null'],
    // Resumen: moneda de referencia opcional, desglose por ítem (ver InvoiceSummary.proto.js) y total referencial.
    // La tarjeta de resumen también la usan las notas: allí no debe decir «de la factura».
    ['{title:`Resumen de la factura`,"aria-label":`Resumen de la factura`,padding:`16px`', '{title:/^Total de la nota de d/.test(n)?`Resumen de la nota de débito`:/^Total de la nota de c/.test(n)?`Resumen de la nota de crédito`:`Resumen de la factura`,"aria-label":/^Total de la nota/.test(n)?`Resumen de la nota`:`Resumen de la factura`,padding:`16px`'],
    ['function yt({items:e,totals:t,totalLabel:n=`Total a pagar`,totalCaption:r})', 'function yt({moneda:invMon,items:e,totals:t,totalLabel:n=`Total a pagar`,totalCaption:r})'],
    ['children:[d&&(0,G.jsx)($,{label:`Monto exento (E)`,value:t.montoExento})',
      'children:[(0,G.jsx)(f,{sx:{fontSize:11,fontWeight:700,textTransform:`uppercase`,color:`text.secondary`},children:`Por alícuota`}),d&&(0,G.jsx)($,{label:`Monto exento`,value:t.montoExento})'],
    ['"data-testid":`summary-total`,sx:{mt:`6px`,fontSize:24,fontWeight:800,color:s[900],fontVariantNumeric:`tabular-nums`},children:I(t.totalPagar)}),',
      '"data-testid":`summary-total`,sx:{mt:`6px`,fontSize:24,fontWeight:800,color:s[900],fontVariantNumeric:`tabular-nums`},children:I(t.totalPagar)}),(0,G.jsx)(InvResumenReferencia,{moneda:invMon,total:t.totalPagar}),'],
    ['`I.V.A.`,t.igtf>0?` e IGTF`:``]})]})]})]})}', '`I.V.A.`,t.igtf>0?` e IGTF`:``]})]})]}),(0,G.jsx)(InvResumenLeyenda,{moneda:invMon,total:t.totalPagar})]})}'],
  ]);
  // La tabla de ítems del resumen pasa a ser un desglose por ítem (base imponible e IVA de cada línea).
  const ini = text.indexOf('(0,G.jsxs)(f,{component:`table`,sx:{width:`100%`,borderCollapse:`collapse`,tableLayout:`fixed`,fontSize:12}');
  const finTxt = '},e.key))})]}),';
  const fin = text.indexOf(finTxt, ini);
  const otra = text.indexOf('component:`table`', ini + 40);
  if (ini < 0 || fin < 0 || (otra >= 0 && otra < fin)) throw new Error(`${CHUNK}: no se encontró la tabla del resumen.`);
  text = `${text.slice(0, ini)}(0,G.jsx)(InvResumenItems,{items:e,moneda:invMon}),${text.slice(fin + finTxt.length)}`;
  const at = text.indexOf('function yt({moneda:invMon,');
  text = `${text.slice(0, at)}\n${await proto('invoice/InvoiceSummary.proto.js')}\n${text.slice(at)}`;
  await emit(CHUNK, `${text}\n${await bcvBlock()}\n`);
}
{
  const CHUNK = 'invoiceDraft-D5UcNzwD.js'; // modelo del borrador de factura
  await emit(CHUNK, patch(CHUNK, await site(CHUNK), [
    // Sin «Medio de pago» ni «Banco» en el borrador.
    ['pago:{formaPago:`BOLIVARES`,medioPago:n.BOLIVARES[0],condicionPago:`CONTADO`,diasCredito:``,banco:``,', 'pago:{formaPago:`BOLIVARES`,condicionPago:`CONTADO`,diasCredito:``,'],
    ['pago:{formaPago:e.formaPago,medioPago:e.medioPago,condicionPago:e.condicionPago,diasCredito:e.diasCredito?String(e.diasCredito):``,banco:e.banco??``,', 'pago:{formaPago:e.formaPago,condicionPago:e.condicionPago,diasCredito:e.diasCredito?String(e.diasCredito):``,'],
    // IGTF solo para contribuyentes especiales (el monto en divisas se sigue registrando).
    ['function F(e,t){return e.formaPago===`DIVISAS`||', 'function F(e,t){if(window.__sntInv&&!window.__sntInv.igtfAplica())return!1;return e.formaPago===`DIVISAS`||'],
    // Promociones: rebajan el total a pagar después del IVA.
    ['function L(e,t=null){return R(e.items,F(e.pago,t))}', 'function L(e,t=null){let n=F(e.pago,t),r=R(e.items,n);return window.__sntInv?window.__sntInv.totales(r,e,n):r}'],
    ['function k(e){return e.items.length>0&&e.items.every(w)}', 'function k(e){return e.items.length>0&&e.items.every(w)&&(window.__sntInv?.promosValidas(e)??!0)}'],
    // Solicitud al backend: + promociones y tipo de emisor.
    ['function z(e,t,n){let{pago:r}=e;', 'function zOriginal(e,t,n){let{pago:r}=e;'],
    ['export{', 'function z(e,t,n){let r=zOriginal(e,t,n);return window.__sntInv?window.__sntInv.paraBackend(window.__sntInv.payload(r,e)):r}export{'],
    // Proforma → borrador: recupera las promociones.
    ['return{lugarEmision:e.lugarEmision,logo:null,',
      'return{lugarEmision:e.lugarEmision,logo:null,moneda:e.monedaReferencia?.codigo,promociones:(e.promociones??[]).map((p,i)=>({key:i+1,itemKey:p.lineaRegalo,descripcion:p.descripcion,monto:t(p.monto)})),'],
    // …y los precios escritos en la divisa de referencia.
    ['precio:t(e.precio),alicuota:e.alicuota}))', 'precio:t(e.precio),...e.precioDivisa!=null?{precioDivisa:t(e.precioDivisa)}:{},alicuota:e.alicuota}))'],
  ]));
}
{
  const CHUNK = 'NewInvoicePage-C2JnSez3.js';
  let text = patch(CHUNK, await site(CHUNK), [
    ['{value:`A`,label:`31 %`}', '{value:`A`,label:`16 % + 15 %`}'],
    // Catálogo con precio: al elegir un producto el ítem sale con su precio (en Bs.; si está en USD/EUR, a la tasa BCV del día).
    ['function At(e,t,n,r,i){return{...Qe(n),descripcion:t.nombre,cantidad:kt(r),alicuota:t.alicuota,origen:', 'function At(e,t,n,r,i){let invB=window.__sntCatPrecio?.bs(t.id);return{...Qe(n),...(invB?{precio:invB}:{}),descripcion:t.nombre,cantidad:kt(r),alicuota:t.alicuota,origen:'],
    ['function Mt(e,t,n,r){return e.map(e=>e.key===t?{...e,descripcion:r.nombre,alicuota:r.alicuota,origen:', 'function Mt(e,t,n,r){let invB=window.__sntCatPrecio?.bs(r.id);return e.map(e=>e.key===t?{...e,...(invB&&e.precio.trim()===``?{precio:invB}:{}),descripcion:r.nombre,alicuota:r.alicuota,origen:'],
    // Ítems: promociones y regalos + alícuota sugerida.
    ['function en({items:e,onChange:t,onAdd:r,onRemove:i,', 'function en({promociones:invP,onPromocionesChange:invPc,items:e,onChange:t,onAdd:r,onRemove:i,'],
    ['children:`Mi catálogo`})]})]})', 'children:`Mi catálogo`})]})]}),invPc&&(0,J.jsx)(InvPromociones,{items:e,promociones:invP??[],onChange:invPc,moneda:invMon})'],
    ['onChange:e=>t(r.key,{alicuota:e})})})]})', 'onChange:e=>t(r.key,{alicuota:e})})}),(0,J.jsx)(InvSugerencia,{item:r,onUse:e=>t(r.key,{alicuota:e})})]})'],
    ['(0,J.jsx)(en,{items:M.items,onChange:Ye,onAdd:at,onRemove:ct,onItemsChange:st})',
      '(0,J.jsx)(en,{items:M.items,onChange:Ye,onAdd:at,onRemove:ct,onItemsChange:st,promociones:M.promociones??[],onPromocionesChange:e=>N(t=>({...t,promociones:e(t.promociones??[])})),moneda:M.moneda,onMonedaChange:e=>N(t=>window.__sntInv.cambiarMoneda(t,e))})'],
    // Moneda de referencia BCV (opcional, por defecto Bs.): selector en la cabecera de «Ítems»…
    ['function en({promociones:invP,', 'function en({moneda:invMon,onMonedaChange:invMc,promociones:invP,'],
    ['(0,J.jsxs)(K,{title:a,subtitle:o,children:[(0,J.jsxs)(m,{spacing:1.5,children:[e.map(',
      '(0,J.jsxs)(K,{title:a,subtitle:o,action:invMc&&(0,J.jsx)(InvMonedaSelector,{value:invMon,onChange:invMc}),children:[(0,J.jsxs)(m,{spacing:1.5,children:[(0,J.jsx)(InvMonedaNota,{value:invMon}),e.map('],
    // …precio y monto en la divisa elegida, con su equivalente en Bs. (el precio en Bs. es el que va a la factura).
    ['label:`Precio unitario (Bs.)`,"aria-label":`Precio unitario del ítem ${o}`,value:r.precio,onChange:e=>t(r.key,{precio:e}),fullWidth:!0}',
      'label:`Precio unitario (${invEtq(invMon)})`,"aria-label":`Precio unitario del ítem ${o}${invDiv(invMon)?` en ${invMon}`:``}`,value:invDiv(invMon)?r.precioDivisa??``:r.precio,onChange:e=>t(r.key,invDiv(invMon)?window.__sntInv.precioDesdeDivisa(e,invMon):{precio:e}),fullWidth:!0}'],
    ['children:`Monto (Bs.)`}),(0,J.jsx)(f,{"data-testid":`item-amount-${o}`,sx:{fontSize:17,fontWeight:700,color:c[900],fontVariantNumeric:`tabular-nums`},children:u(nt(r))})]})',
      'children:`Monto (${invEtq(invMon)})`}),(0,J.jsx)(f,{"data-testid":`item-amount-${o}`,sx:{fontSize:17,fontWeight:700,color:c[900],fontVariantNumeric:`tabular-nums`},children:invDiv(invMon)?u(invMontoDiv(r)):u(nt(r))}),invDiv(invMon)&&(0,J.jsxs)(f,{"data-testid":`item-amount-bs-${o}`,sx:{fontSize:12,color:`text.secondary`,fontVariantNumeric:`tabular-nums`},children:[`≈ `,u(nt(r)),` Bs.`]})]})'],
    // Resumen (columna derecha y ventana de cobro) en la moneda elegida.
    ['(0,J.jsx)(ft,{items:M.items,totals:G,totalLabel:l?', '(0,J.jsx)(ft,{moneda:M.moneda,items:M.items,totals:G,totalLabel:l?'],
    ['(0,J.jsx)(ft,{items:M.items,totals:G,totalLabel:`Total estimado a pagar`})', '(0,J.jsx)(ft,{moneda:M.moneda,items:M.items,totals:G,totalLabel:`Total estimado a pagar`})'],
    ['function wt({items:e,totals:r,', 'function wt({moneda:invMon,items:e,totals:r,'],
    ['(0,J.jsx)(ft,{items:e,totals:r})', '(0,J.jsx)(ft,{items:e,totals:r,moneda:invMon})'],
    ['(wt,{items:M.items,', '(wt,{moneda:M.moneda,items:M.items,'],
    ['`Cobrar ${pe(G.total)}`', '`Cobrar ${pe(G.totalNeto??G.total)}`'],
    // Emisor: tipo de contribuyente (IGTF y leyendas).
    ['onLogoChange:e=>N(t=>({...t,logo:e}))}),', 'onLogoChange:e=>N(t=>({...t,logo:e}))}),(0,J.jsx)(InvEmisorTipo,{onChange:()=>N(t=>({...t}))}),'],
    // Pago: el IGTF solo lo perciben los contribuyentes especiales.
    ['e.formaPago===`DIVISAS`&&n&&` Al pagar en divisas se suma el IGTF del 3 %.`,e.formaPago===`MIXTO`&&n&&` En el pago mixto el IGTF del 3 % se suma solo sobre la parte en divisas.`',
      'window.__sntInv&&!window.__sntInv.igtfAplica()?e.formaPago!==`BOLIVARES`&&` No se suma IGTF: solo lo perciben los contribuyentes especiales. Lo pagado en divisas queda registrado en la factura.`:[e.formaPago===`DIVISAS`&&n&&` Al pagar en divisas se suma el IGTF del 3 %.`,e.formaPago===`MIXTO`&&n&&` En el pago mixto el IGTF del 3 % se suma solo sobre la parte en divisas.`]'],
    ['` · IGTF 3 % sobre esa parte: `,pe(xe(s))', 'window.__sntInv&&!window.__sntInv.igtfAplica()?` · queda registrado en la factura, sin IGTF.`:[` · IGTF 3 % sobre esa parte: `,pe(xe(s))]'],
    // Vista previa de la proforma: promociones y contribuyente formal.
    ['(0,J.jsx)(gt,{kind:`PROFORMA`,', '(0,J.jsx)(gt,{promotions:window.__sntInv?.payload({},M).promociones??[],formal:!!window.__sntInv?.formal(),currencyRef:window.__sntInv&&window.__sntInv.moneda(M)!==`BS`?{codigo:window.__sntInv.moneda(M)}:null,kind:`PROFORMA`,'],
    // ---- Cliente: prefijo + número, búsqueda al «Continuar» y resumen en el paso 2 ----
    ['(0,J.jsx)(an,{receiver:X,issuerRif:K.rif,onReceiverChange:e=>N(t=>({...t,receptor:e}))})',
     '(0,J.jsx)(InvCliente,{receiver:X,issuerRif:K.rif,onReceiverChange:e=>N(t=>({...t,receptor:e}))})'],
    ['Et=[Je(M)&&!Z,et(M),P&&Tt][A]',
     'Et=[(Je(M)||!!window.__sntCli?.listo()&&M.lugarEmision.trim()!==``)&&!Z,et(M)&&!invClienteIncompleto(X),P&&Tt][A]'],
    ['kt=()=>{if(!Et){ne(!0);return}',
     'kt=()=>{if(!Et){ne(!0),invIrAlFalta(A,M);return}if(A===0&&!Je(M)&&window.__sntCli){window.__sntCli.buscar().then(ok=>ok&&qe(1));return}'],
    ['At=A===$?', 'At=(window.__sntNext=kt,0)||A===$?'],
    ['(0,J.jsxs)(m,{spacing:2.5,children:[(0,J.jsx)(en,{items:M.items,onChange:Ye,',
     '(0,J.jsxs)(m,{spacing:2.5,children:[X&&(0,J.jsx)(InvClienteResumen,{receiver:X,onChange:e=>N(t=>({...t,receptor:e})),onCambiar:()=>{window.__sntClienteAnterior=X.rif;window.__sntFocoCliente=!0;N(t=>({...t,receptor:null}));qe(0)}}),(0,J.jsx)(en,{items:M.items,onChange:Ye,'],
    // ---- Campos que faltan: marco rojo, mensaje con el detalle y scroll al primero ----
    ['children:`Completa la descripción, la cantidad y el precio de cada ítem.`', 'children:invMensajeFaltas(M.items,X)'],
    ['onMonedaChange:e=>N(t=>window.__sntInv.cambiarMoneda(t,e))})', 'onMonedaChange:e=>N(t=>window.__sntInv.cambiarMoneda(t,e)),faltas:te?invFaltas(M.items).set:null})'],
    ['function en({moneda:invMon,', 'function en({faltas:invF,moneda:invMon,'],
    ['onChange:e=>t(r.key,{descripcion:e.target.value.slice(0,250),origen:void 0})})',
     'disabled:!!window.__sntDesdeDespacho,onChange:e=>t(r.key,{descripcion:e.target.value.slice(0,250),origen:void 0}),error:!!invF?.has(r.key+`:desc`),helperText:invF?.has(r.key+`:desc`)?`Escribe la descripción del bien o servicio`:void 0})'],
    ['function Yt({id:e,value:t,onChange:n,sanitize:r,itemLabel:i}){', 'function Yt({error:invE,id:e,value:t,onChange:n,sanitize:r,itemLabel:i}){const invL=!!window.__sntDesdeDespacho;'],
    // Factura desde un despacho: la descripción y la cantidad no se cambian (mismas líneas que el documento); el precio y el cliente sí.
    ['disabled:We(t)<=1,onClick:()=>n(Ue(t,-1))', 'disabled:invL||We(t)<=1,onClick:()=>n(Ue(t,-1))'],
    ['onClick:()=>n(Ue(t,1)),sx:Jt', 'disabled:invL,onClick:()=>n(Ue(t,1)),sx:Jt'],
    ['disabled:e.length===1,onClick:()=>i(r.key)', 'disabled:e.length===1||!!window.__sntDesdeDespacho,onClick:()=>i(r.key)'],
    ['onClick:r,children:l})', 'disabled:!!window.__sntDesdeDespacho,onClick:r,children:l})'],
    ['label:`Cantidad`,value:t,onChange:e=>n(r(e.target.value)),', 'label:`Cantidad`,error:!!invE,disabled:invL,value:t,onChange:e=>n(r(e.target.value)),'],
    ['sanitize:Zt,itemLabel:`del ítem ${o}`})', 'sanitize:Zt,itemLabel:`del ítem ${o}`,error:invF?.has(r.key+`:cant`)})'],
    ['onChange:e=>t(r.key,invDiv(invMon)?window.__sntInv.precioDesdeDivisa(e,invMon):{precio:e}),fullWidth:!0}',
     'onChange:e=>t(r.key,invDiv(invMon)?window.__sntInv.precioDesdeDivisa(e,invMon):{precio:e}),fullWidth:!0,sx:invF?.has(r.key+`:precio`)?window.__sntInv.sxError:void 0}'],
    // ---- Botones − / + iguales al campo de cantidad (44 px, esquina de 12 px) y fila de cantidad / precio / monto que no corta los números ----
    ['var Jt={width:36,height:36,flexShrink:0,border:`1px solid ${s[300]}`,borderRadius:`10px`}',
     'var Jt={width:44,height:44,minWidth:44,p:0,boxSizing:`border-box`,flexShrink:0,border:`1px solid ${s[300]}`,borderRadius:`12px`,color:s[900],"&.Mui-disabled":{color:s[300]}}'],
    ['sx:{mt:1.5,display:`grid`,gridTemplateColumns:{xs:`1fr`,sm:`170px 160px 1fr`},gap:1.5,alignItems:`center`}',
     'sx:{mt:1.5,display:`flex`,flexWrap:`wrap`,gap:1.5,alignItems:`center`,"& > :nth-of-type(1)":{flex:{xs:`1 1 100%`,sm:`0 0 176px`}},"& > :nth-of-type(2)":{flex:{xs:`1 1 100%`,sm:`1 1 160px`},minWidth:{sm:160}},"& > :nth-of-type(3)":{flex:{xs:`1 1 100%`,sm:`0 0 auto`},minWidth:{sm:130},ml:{sm:`auto`},textAlign:`right`,whiteSpace:`nowrap`}}'],
    // «Generar factura» desde una guía de despacho / orden de entrega: bienes precargados y, al firmar, vínculo con el documento (art. 13).
    ['[M,N]=(0,q.useState)(k.draft)', '[M,N]=(0,q.useState)(window.__sntInv?.aplicarDespacho?.(k.draft)??k.draft)'],
    ['onConfirmed:e=>{if(!l){', 'onConfirmed:e=>{window.__sntDesdeDespacho?.alFirmar?.(e);if(!l)window.__sntBorrador?.borrar();if(!l){'],
    // Borrador: botón «Guardar como borrador» a la izquierda de «Continuar / Cobrar» (la barra compartida ya admite onSave).
    ['onContinue:kt,continueLabel:At,', 'onSave:l?void 0:()=>invGuardarBorrador(M,A),saveLabel:`Guardar como borrador`,onContinue:kt,continueLabel:At,'],
    // Ajustes rápidos (perfil, logo en el PDF, precios con IVA incluido) sobre los pasos Cliente e Ítems.
    ['py:3,flex:1},children:[A===0&&(0,J.jsxs)(m,{spacing:2.5,children:[l&&',
      'py:3,flex:1},children:[(0,J.jsx)(InvBannerDespacho,{}),!l&&(0,J.jsx)(InvBorrador,{draft:M,setDraft:N}),A<2&&(0,J.jsx)(InvAjustesRapidos,{draft:M,setDraft:N,paso:A,issuerRif:K.rif}),A===0&&(0,J.jsxs)(m,{spacing:2.5,children:[l&&'],
    // Reunión 16/12 (tarde): sin barra de ajustes ni tarjeta del logo; «Otro ítem»; borrador solo desde el paso de ítems; pago mixto con varias divisas.
    ['A<2&&(0,J.jsx)(InvAjustesRapidos,{draft:M,setDraft:N,paso:A,issuerRif:K.rif})', '(0,J.jsx)(InvAjustesRapidos,{issuerRif:K.rif})'],
    ['(0,J.jsxs)(f,{sx:{display:`flex`,gap:1.5,alignItems:`center`},children:[(0,J.jsx)(l,{onClick:()=>o.current?.click(),', '(0,J.jsxs)(f,{sx:{display:`none`},children:[(0,J.jsx)(l,{onClick:()=>o.current?.click(),'],
    ['addLabel:l=`Otro producto`', 'addLabel:l=`Otro ítem`'],
    ['onSave:l?void 0:()=>invGuardarBorrador(M,A)', 'onSave:l||A===0?void 0:()=>invGuardarBorrador(M,A)'],
    ['function St({payment:e,onChange:t,tasaBcv:n,total:r,showErrors:i}){', 'function St(invA){return(0,J.jsx)(InvPagoMixto,invA)}function invSt0({payment:e,onChange:t,tasaBcv:n,total:r,showErrors:i}){'],
    ['onChange:e=>t({formaPago:e,medioPago:de[e][0],banco:``,montoDivisas:``})', 'onChange:e=>t({formaPago:e,montoDivisas:``,divisasLineas:void 0})'],
    // Sin «Medio de pago» ni «Banco» en la factura (no forman parte del producto): la solicitud al core ya no los lleva.
    ['paymentMethod:de[M.pago.formaPago][0],', ''],
    // Precio unitario: con «IVA incluido» se escribe y se muestra el precio final; la base se despeja sola.
    ['label:`Precio unitario (${invEtq(invMon)})`,"aria-label":`Precio unitario del ítem ${o}${invDiv(invMon)?` en ${invMon}`:``}`,value:invDiv(invMon)?r.precioDivisa??``:r.precio,onChange:e=>t(r.key,invDiv(invMon)?window.__sntInv.precioDesdeDivisa(e,invMon):{precio:e}),',
      'label:`Precio unitario${window.__sntInv.ivaIncluido()?` con IVA`:``} (${invEtq(invMon)})`,"aria-label":`Precio unitario${window.__sntInv.ivaIncluido()?` con IVA`:``} del ítem ${o}${invDiv(invMon)?` en ${invMon}`:``}`,value:window.__sntInv.ivaIncluido()?window.__sntInv.brutoMostrar(r,invMon):invDiv(invMon)?r.precioDivisa??``:r.precio,onChange:e=>t(r.key,window.__sntInv.ivaIncluido()?window.__sntInv.precioBrutoPatch(r,e,invMon):invDiv(invMon)?window.__sntInv.precioDesdeDivisa(e,invMon):{precio:e}),'],
    // Alícuota: respeta el precio final con IVA incluido; el buscador de categorías la sugiere y la limpia si se cambia a mano.
    ['onChange:e=>t(r.key,{alicuota:e})})}),(0,J.jsx)(InvSugerencia,{item:r,onUse:e=>t(r.key,{alicuota:e})})]})',
      'onChange:e=>t(r.key,{...window.__sntInv.alicuotaPatch(r,e,invMon),categoria:void 0,categoriaMotivo:void 0})})}),(0,J.jsx)(InvSugerencia,{item:r,onUse:e=>t(r.key,{...window.__sntInv.alicuotaPatch(r,e,invMon),categoria:void 0,categoriaMotivo:void 0})}),(0,J.jsx)(InvCategoria,{item:r,mon:invMon,onPick:p=>t(r.key,{...window.__sntInv.alicuotaPatch(r,p.alicuota,invMon),categoria:p.categoria,categoriaMotivo:p.motivo}),onClear:()=>t(r.key,{categoria:void 0,categoriaMotivo:void 0})})]})'],
  ]);
  const at = text.indexOf('function fn({mode:e=`invoice`');
  text = `${text.slice(0, at)}\n${await proto('invoice/NewInvoice.proto.js')}\n${text.slice(at)}`;
  await emit(CHUNK, text);
}
{
  const CHUNK = 'index-CVFu6HZY.js'; // menú lateral: acceso a órdenes de entrega y guías de despacho
  const text = patch(CHUNK, await site(CHUNK), [[
    '{label:`Facturas recibidas`,path:`/invoicing/received`,permission:`VER_FACTURAS`},',
    '{label:`Documentos recibidos`,path:`/invoicing/received`,permission:`VER_FACTURAS`},{label:`Comprobantes de retención`,path:`/invoicing/received?retencion=lista`,permission:`VER_FACTURAS`},{label:`Órdenes y guías de despacho`,path:`/invoicing/issued?despacho=lista`,permission:`VER_FACTURAS`},',
  ],
    // Miga de pan: las pantallas de despacho y de retenciones viven en la misma ruta que «Documentos emitidos/recibidos»; con su parámetro
    // se busca la entrada de menú propia (Órdenes y guías de despacho, Comprobantes de retención).
    ['X_[c.pathname]??Y_(c.pathname,', 'X_[c.pathname]??Y_(c.pathname+(c.pathname===`/invoicing/issued`&&/[?&]despacho=/.test(c.search)?`?despacho=lista`:c.pathname===`/invoicing/received`&&/[?&]retencion=/.test(c.search)?`?retencion=lista`:``),'],
    // Diagnóstico del inicio de sesión: si el backend responde sin mensaje, se muestra el estado HTTP (y el código) y se registra el error completo en la consola.
    ['function yg(e,t){if(e instanceof nt){let n=e.response?.data,r=n?.captchaRequired===!0||n?.code===`CAPTCHA_REQUIRED`;throw new gg(n?.message??t,n?.code,r)}throw e}',
     'function yg(e,t){console.error(`[login]`,e?.response?.status,e?.response?.data,e);if(e instanceof nt){let n=e.response?.data,r=n?.captchaRequired===!0||n?.code===`CAPTCHA_REQUIRED`;throw new gg(n?.message??t+(e.response?.status?` (HTTP ${e.response.status}${n?.code?`, ${n.code}`:``})`:``),n?.code,r)}throw new gg(t+` (sin respuesta del servidor: ${e?.name??``} ${e?.message??e})`,void 0,!1)}'],
    // Barra de pasos compartida: etiqueta del botón de guardar configurable (saveLabel) y fondo blanco.
    ['function Eo({onBack:e,onSave:t,', 'function Eo({saveLabel:invSL,onBack:e,onSave:t,'],
    ['sx:a?void 0:To(`startIcon`,`scale(1.18)`),children:`Guardar`}', 'sx:a?{bgcolor:`common.white`}:{bgcolor:`common.white`,...To(`startIcon`,`scale(1.18)`)},children:invSL??`Guardar`}'],
    // Inicio: la tarjeta «Contingencia» dice «Próximamente».
    ['detail:`Registra lo que emitiste en papel`', 'detail:`Próximamente`'],
    // Reunión 16/12: «Documentos emitidos / recibidos» (facturas, notas y, en recibidos, comprobantes de retención).
    ['label:`Facturas emitidas`,path:', 'label:`Documentos emitidos`,path:'],
    ['title:`Facturas emitidas`,detail:`Lo que facturaste y sus notas`', 'title:`Documentos emitidos`,detail:`Facturas y notas que emitiste`'],
    ['title:`Facturas recibidas`,detail:`Lo que te facturaron y las retenciones`', 'title:`Documentos recibidos`,detail:`Facturas, notas y retenciones que recibiste`'],
    // «Facturas emitidas» y «Órdenes y guías de despacho» comparten la ruta /invoicing/issued y solo se distinguen por ?despacho=…:
    // NavLink compara solo la ruta y marcaba las dos. Se decide aquí cuál es la activa.
    ['(0,$.jsx)(J,{component:Cn,to:e.path,end:!0,onClick:t,sx:{...yv,display:`block`,color:mv(.65),"&:hover":{bgcolor:mv(.06),color:`common.white`},"&.active":{',
     '(0,$.jsx)(J,{component:Cn,to:e.path,end:!0,onClick:t,className:((p,l)=>{let[a,q]=p.split(`?`),d=/[?&](despacho|retencion|perfiles)=/.test(l.search);return l.pathname!==a?void 0:q?(new URLSearchParams(l.search).has(q.split(`=`)[0])?`snt-activo`:void 0):(d?void 0:`snt-activo`)})(e.path,gn()),sx:{...yv,display:`block`,color:mv(.65),"&:hover":{bgcolor:mv(.06),color:`common.white`},"&.active":{},"&.snt-activo":{'],
    // Menú de la cuenta: perfiles de demostración (ordinario, especial, formal) para probar cada caso.
    ['},e.rif)})]})]})]}),(0,$.jsx)(so,{open:!!g,', '},e.rif)}),(0,$.jsx)(InvPerfilesDemo,{onPick:()=>f(null)})]})]})]}),(0,$.jsx)(so,{open:!!g,'],
  ]);
  const bcv = await bcvBlock();
  // Reglas de factura compartidas (window.__sntInv): IGTF, promociones, leyendas, alícuota sugerida, moneda.
  await emit(CHUNK, `${text}\n${bcv}\n${await proto('invoice/invoice-rules.js')}\n`);
}
{
  // Cabecera de las tarjetas: si hay acción (p. ej. el selector de moneda) y no cabe, baja a otra fila
  // en vez de aplastar el título y el subtítulo en una columna angosta.
  const CHUNK = 'SectionCard-D-Y9dDxQ.js';
  await emit(CHUNK, patch(CHUNK, await site(CHUNK), [
    ['sx:{display:`flex`,alignItems:`flex-start`,gap:2,px:`20px`,py:`14px`,', 'sx:{display:`flex`,flexWrap:`wrap`,alignItems:`flex-start`,gap:2,px:`20px`,py:`14px`,'],
    ['sx:{flex:1,minWidth:0},children:[(0,a.jsx)(r,{component:`h2`', 'sx:{flex:s?`1 1 260px`:1,minWidth:0},children:[(0,a.jsx)(r,{component:`h2`'],
  ]));
}
{
  const CHUNK = 'useCatalog-C1RUnWeg.js';
  // Catálogo con precio guardado y moneda (ver prototype/invoice/CatalogPrecio.proto.js): campos Precio y Moneda en el formulario del producto.
  let txt = patch(CHUNK, await site(CHUNK), [
    ['A:`31 %`,E:`E`}', 'A:`16 % + 15 %`,E:`E`}'],
    ['return{nombre:n.nombre??``,alicuota:n.alicuota??`G`,seccionId:n.seccionId??``,codigo:n.codigo??``}}',
     'let invP=e?.id?window.__sntCatPrecio?.get(e.id):null;return{nombre:n.nombre??``,alicuota:n.alicuota??`G`,seccionId:n.seccionId??``,codigo:n.codigo??``,precio:invP?.precio??``,moneda:invP?.moneda??`USD`}}'],
    ['try{o(r?await U(r.id,n):await te(n),a??`Producto guardado`),s()}',
     'try{let pv=r?await U(r.id,n):await te(n);window.__sntCatPrecio?.set(pv?.id??r?.id,l.precio,l.moneda);o(pv,a??`Producto guardado`),s()}'],
    ['helperText:`Tu código interno, si usas uno`}),',
     'helperText:`Tu código interno, si usas uno`}),(0,K.jsxs)(C,{sx:{display:`flex`,gap:1.5,alignItems:`flex-start`,flexWrap:`wrap`},children:[(0,K.jsx)(F,{label:`Precio (opcional)`,value:l.precio,onChange:e=>b({precio:e.target.value.replace(/[^0-9,.]/g,``).replace(`.`,`,`).slice(0,14)}),placeholder:`Ej.: 12,50`,slotProps:{htmlInput:{inputMode:`decimal`,"aria-label":`Precio del producto`}},sx:{flex:`1 1 160px`},helperText:`Se carga solo al elegir este producto en una factura. En USD o EUR se convierte a Bs. con la tasa BCV del día.`}),(0,K.jsx)(H,{label:`Moneda del precio`,fullWidth:!1,options:window.__sntCatPrecio.monedas,value:l.moneda,onChange:e=>b({moneda:e}),sx:{flex:`1 1 180px`}})]}),'],
  ]);
  { const at = txt.lastIndexOf('export{'); txt = `${txt.slice(0, at)}\n${await proto('invoice/CatalogPrecio.proto.js')}\n${txt.slice(at)}`; }
  await emit(CHUNK, txt);
}
{
  // Tabla del catálogo: columna «Precio».
  const CHUNK = 'CatalogPage-DehNCtiT.js';
  await emit(CHUNK, patch(CHUNK, await site(CHUNK), [
    ['{label:`IVA`},{label:`Acciones`,align:`right`}],rowCount:Ke.length', '{label:`IVA`},{label:`Precio`},{label:`Acciones`,align:`right`}],rowCount:Ke.length'],
    ['(0,H.jsx)(g,{sx:{whiteSpace:`nowrap`},children:M[t.alicuota]}),(0,H.jsx)(g,{align:`right`,children:(0,H.jsx)(Ve,{name:t.nombre,onEdit:()=>L({product:t})',
     '(0,H.jsx)(g,{sx:{whiteSpace:`nowrap`},children:M[t.alicuota]}),(0,H.jsx)(g,{sx:{whiteSpace:`nowrap`,fontVariantNumeric:`tabular-nums`},children:window.__sntCatPrecio?.etiqueta(t.id)??`—`}),(0,H.jsx)(g,{align:`right`,children:(0,H.jsx)(Ve,{name:t.nombre,onEdit:()=>L({product:t})'],
  ]));
}
{
  // Despliegue en Vercel (https): si config.js trae API_URL con «http://» (p. ej. http://mi-proyecto.vercel.app), el navegador bloquea
  // la petición por contenido mixto y el inicio de sesión falla con «No se pudo iniciar sesión». Se sube a https salvo en localhost.
  const CHUNK = 'useResource-Dqc0iPjj.js';
  let txtUR = patch(CHUNK, await site(CHUNK), [
    ['function Tp(e,t){return e?.API_URL?.trim()||t||``}',
     'function Tp(e,t){let u=e?.API_URL?.trim()||t||``;return globalThis.location?.protocol===`https:`&&u.startsWith(`http://`)&&!u.includes(`localhost`)&&!u.includes(`127.0.0.1`)?`https://`+u.slice(7):u}'],
    // Firma simulada fuera del servidor local (ver prototype/invoice/SimFirma.proto.js): axios pasa por un adaptador que contesta lo simulado.
    ['var Bd={transitional:wd,adapter:[`xhr`,`http`,`fetch`],', 'var Bd={transitional:wd,adapter:e=>invSimAdapter(e,()=>qf.getAdapter([`xhr`,`http`,`fetch`],e)(e)),'],
  ]);
  const atUR = txtUR.indexOf('var Bd={transitional');
  txtUR = `${txtUR.slice(0, atUR)}\n${await proto('invoice/SimFirma.proto.js')}\n${txtUR.slice(atUR)}`;
  await emit(CHUNK, txtUR);
}
