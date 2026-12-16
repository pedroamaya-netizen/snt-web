import{E as e,F as t,I as n,j as r,k as i,n as a,w as o}from"./useResource-Dqc0iPjj.js";import{I as s}from"./chunk-62JRHF6Z-FLvuof1D.js";import{n as c}from"./officialForms-BPkRs7mY.js";import{f as l,p as u}from"./useDeclarationWizard-0HbEfS7d.js";var d=[{item:1,concept:`Ventas internas no gravadas`,baseBox:40},{item:2,concept:`Ventas de exportación`,baseBox:41},{item:3,concept:`Ventas internas gravadas por alícuota general`,baseBox:42,taxBox:43,ali:!0},{item:4,concept:`Ventas internas gravadas por alícuota general más alícuota adicional`,baseBox:442,taxBox:452,ali:!0,adicional:!0},{item:5,concept:`Ventas internas gravadas por alícuota reducida`,baseBox:443,taxBox:453,taxCalculated:!0},{item:6,concept:`Total ventas y débitos fiscales para efectos de determinación`,baseBox:46,taxBox:47,calculated:!0},{item:7,concept:`Ajustes a los débitos fiscales de períodos anteriores`,taxBox:48},{item:8,concept:`Certificados de débitos fiscales exonerados (recibos de entes exonerados) registrados en el período`,taxBox:80},{item:9,concept:`Total débitos fiscales`,taxBox:49,calculated:!0}],f=[{item:10,concept:`Compras no gravadas y/o sin derecho a crédito fiscal`,baseBox:30},{item:11,concept:`Importaciones gravadas por alícuota general`,baseBox:31,taxBox:32,ali:!0},{item:12,concept:`Importaciones gravadas por alícuota general más alícuota adicional`,baseBox:312,taxBox:322,ali:!0,adicional:!0},{item:13,concept:`Importaciones gravadas por alícuota reducida`,baseBox:313,taxBox:323,taxCalculated:!0},{item:14,concept:`Compras internas gravadas por alícuota general`,baseBox:33,taxBox:34,ali:!0},{item:15,concept:`Compras internas gravadas por alícuota general más alícuota adicional`,baseBox:332,taxBox:342,ali:!0,adicional:!0},{item:16,concept:`Compras internas gravadas por alícuota reducida`,baseBox:333,taxBox:343,taxCalculated:!0},{item:17,concept:`Total compras y créditos fiscales del período`,baseBox:35,taxBox:36,calculated:!0},{item:18,concept:`Créditos fiscales totalmente deducibles`,taxBox:70},{item:19,concept:`Créditos fiscales producto de la aplicación del porcentaje de la prorrata`,taxBox:37,requiresExemptSales:!0},{item:20,concept:`Total créditos fiscales deducibles (realice la operación (70+37))`,taxBox:71,calculated:!0},{item:21,concept:`Excedente de créditos fiscales del mes anterior (ítem 60 de la declaración anterior)`,taxBox:20,carriedOver:!0},{item:22,concept:`Reintegro solicitado (solo exportadores)`,taxBox:21},{item:23,concept:`Reintegro solicitado por suministro de bienes o servicios a entes exonerados`,taxBox:81},{item:24,concept:`Ajustes a los créditos fiscales de períodos anteriores`,taxBox:38,signed:!0},{item:25,concept:`Certificados de débitos fiscales exonerados emitidos por entes exonerados y registrados en el período`,taxBox:82},{item:26,concept:`Total créditos fiscales`,taxBox:39,calculated:!0}],p=[{item:27,concept:`Total cuota tributaria del período`,box:53,kind:`calculated`},{item:28,concept:`Excedente de crédito fiscal para el mes siguiente`,box:60,kind:`calculated`},{item:29,concept:`Impuesto pagado en declaraciones sustituidas`,box:22,kind:`disabled`},{item:30,concept:`Retenciones descontadas en declaraciones sustituidas`,box:51,kind:`disabled`},{item:31,concept:`Percepciones descontadas en declaraciones sustituidas`,box:24,kind:`disabled`},{item:32,concept:`Subtotal impuesto a pagar`,box:78,kind:`calculated`},{item:33,concept:`Retenciones acumuladas por descontar`,box:54,kind:`carriedOver`},{item:34,concept:`Retenciones del período`,box:66,kind:`editable`},{item:35,concept:`Créditos adquiridos por cesión de retenciones`,box:72,kind:`disabled`},{item:36,concept:`Recuperación de retenciones solicitada (saldo con antigüedad mayor a dos períodos impositivos)`,box:73,kind:`disabled`},{item:37,concept:`Total retenciones`,box:74,kind:`calculated`},{item:38,concept:`Retenciones soportadas y descontadas en esta declaración`,box:55,kind:`calculated`},{item:39,concept:`Saldo de retenciones de IVA no aplicado`,box:67,kind:`calculated`},{item:40,concept:`Subtotal impuesto a pagar`,box:56,kind:`calculated`},{item:41,concept:`Percepciones acumuladas en importaciones por descontar`,box:57,kind:`disabled`},{item:42,concept:`Percepciones del período`,box:68,kind:`disabled`},{item:43,concept:`Créditos adquiridos por cesión de percepciones`,box:75,kind:`disabled`},{item:44,concept:`Recuperación de percepciones solicitada (saldo con antigüedad mayor a dos períodos impositivos)`,box:76,kind:`disabled`},{item:45,concept:`Total percepciones`,box:77,kind:`disabled`},{item:46,concept:`Percepciones en aduanas descontadas en esta declaración`,box:58,kind:`calculated`},{item:47,concept:`Saldo de percepciones en aduanas no aplicado`,box:69,kind:`calculated`},{item:48,concept:`Total a pagar`,box:90,kind:`calculated`,highlight:!0}];function m(e,t,i){let a=t[String(i)];return a===void 0?r(n(e[String(i)]??``)):a}function h(e,t){return r(n(e[String(t)]??``))}function g(e,n){return t(e,n.casillas)}var _=15;function v(e){return n(e[40]??``)>0}function y(e,t){let i=t=>n(e[String(t)]??``),a=e=>(t[String(e)]??[]).reduce((e,t)=>e+n(t.base),0),o=e=>(t[String(e)]??[]).reduce((e,t)=>e+n(t.base)*n(t.aliquot)/100,0),s=e=>(t[String(e)]??[]).reduce((e,t)=>e+n(t.base)*(n(t.aliquot)+_)/100,0),c=.08,l=i(40),u=i(41),d=a(42),f=o(42),p=a(442),m=s(442),h=i(443),g=h*c,y=i(48),b=i(80),x=l+u+d+p+h,S=f+m+g,C=S+y-b,w=i(30),T=a(31),E=o(31),D=a(312),O=s(312),k=i(313),A=k*c,j=a(33),M=o(33),N=a(332),P=s(332),F=i(333),I=F*c,L=w+T+D+k+j+N+F,R=E+O+A+M+P+I,z=i(70),B=v(e)?i(37):0,V=z===0&&B===0?R:z+B,H=i(20),U=i(21),ee=i(81),te=i(38),ne=i(82),W=V+H-U-ee+te-ne,re=i(22),G=i(51),ie=i(24),ae=i(54),oe=i(66),se=i(72),ce=i(73),K=i(57)+i(68)+i(75)-i(76),q=Math.max(C-W,0),le=Math.max(W-C,0),J=Math.max(q-(re+G+ie),0),Y=ae+oe+se-ce-G,X=Math.min(Y,J),ue=Math.max(Y-X,0),Z=Math.max(J-X,0),Q=Math.min(K,Z),de=K-Q,fe=Math.max(Z-Q,0),$=r;return{43:$(f),452:$(m),453:$(g),46:$(x),47:$(S),49:$(C),32:$(E),322:$(O),323:$(A),34:$(M),342:$(P),343:$(I),35:$(L),36:$(R),71:$(V),39:$(W),53:$(q),60:$(le),78:$(J),74:$(Y),55:$(X),67:$(ue),56:$(Z),58:$(Q),69:$(de),90:$(fe)}}var b=[{alicuota:.16,sufijo:`16`}];function x(e){return String(Math.round(e.alicuota*1e4)/100).replace(`.`,`,`)}function S(e,t,n){return n.length===1?e:e.filter(e=>e.aliquot===x(t))}var C=new Set([...[...d,...f].filter(e=>e.carriedOver&&e.taxBox).map(e=>String(e.taxBox)),...p.filter(e=>e.kind===`carriedOver`).map(e=>String(e.box))]);function w(e){return C.has(String(e))}function T(e){return{casillas:Object.fromEntries(Object.entries(e.casillas).filter(([e])=>!w(e))),desgloses:e.desgloses.filter(e=>!w(e.casilla))}}function E(e,t,r,i=b){let a={},o=[];for(let s of e)if(!s.calculated){if(s.ali){let e=r[String(s.baseBox)]??[];o.push({casilla:String(s.baseBox),montos:i.map(t=>({alicuota:t.alicuota,monto:S(e,t,i).reduce((e,t)=>e+n(t.base),0)}))});continue}if(s.baseBox&&(a[String(s.baseBox)]=n(t[String(s.baseBox)]??`0`)),s.requiresExemptSales&&!v(t)){s.taxBox&&(a[String(s.taxBox)]=0);continue}s.taxBox&&!s.taxCalculated&&!s.carriedOver&&(a[String(s.taxBox)]=n(t[String(s.taxBox)]??`0`))}return{casillas:a,desgloses:o}}function D(e){let t={};for(let r of p)r.kind===`editable`&&(t[String(r.box)]=n(e[String(r.box)]??`0`));return{casillas:t,desgloses:[]}}function O(e,t,n=b){let r=E(d,e,t,n),i=E(f,e,t,n),a=D(e);return{casillas:{...r.casillas,...i.casillas,...a.casillas},desgloses:[...r.desgloses,...i.desgloses]}}var k=[...d,...f].filter(e=>e.ali&&e.baseBox);function A(e,t,i=b){let a=new Set(i.map(x)),o={...e};for(let s of k){let c=String(s.baseBox);if(t[c]===void 0)continue;let l=n(t[c]),u=e[c]??[],d=u.reduce((e,t)=>e+n(t.base),0);if(Math.abs(d-l)<.005&&u.every(e=>a.has(e.aliquot)))continue;let f=i.some(e=>t[`${c}${e.sufijo}`]!==void 0),p=i.flatMap((e,i)=>{let a=f?n(t[`${c}${e.sufijo}`]??`0`):i===0?l:0;return a===0?[]:[{id:`server-${c}-${e.sufijo}`,base:r(a),aliquot:x(e)}]});p.length===0?delete o[c]:o[c]=p}return o}function j(e,t){let n=e.baseBox?`<td class="num">${e.baseBox}</td><td class="amt">${t(e.baseBox)}</td>`:`<td class="num"></td><td class="amt"></td>`,r=e.taxBox?`<td class="num">${e.taxBox}</td><td class="amt">${t(e.taxBox)}</td>`:`<td class="num"></td><td class="amt"></td>`;return`<tr${e.calculated?` class="total"`:``}><td class="item">${e.item}</td><td class="concept">${e.concept}</td>${n}${r}</tr>`}function M(e){let t=i(e),n=d.map(e=>j(e,t.getBoxValue)).join(``),r=f.map(e=>j(e,t.getBoxValue)).join(``),a=p.map(e=>`<tr${e.highlight?` class="total"`:``}><td class="item">${e.item}</td><td class="concept">${e.concept}</td><td class="num">${e.box}</td><td class="amt">${t.getBoxValue(e.box)}</td></tr>`).join(``);return`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Forma IVA 99030 – SENIAT</title>
  <style>
    @page { size: Letter portrait; margin: 0; }
    @media print {
      html, body { margin: 0; padding: 0; }
      * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: Georama, Roboto, "Helvetica Neue", Arial, sans-serif; background: #f0f2f8; color: #17203A; }
    .page { width: 8.5in; min-height: 11in; padding: 0.4in; background: white; margin: 0 auto; }
    ${u}
    .hdr { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 16px; }
    .hdr-logo img { height: 64px; object-fit: contain; display: block; margin-bottom: 4px; }
    .hdr-title { text-align: center; }
    .hdr-title .forma { font-size: 11px; font-weight: 700; color: #3158B8; }
    .hdr-title h1 { font-size: 13px; font-weight: 700; color: #17203A; margin-top: 2px; }
    .hdr-right { text-align: right; font-size: 10px; color: #687087; }
    .hdr-right .cert-no { font-weight: 700; color: #17203A; font-size: 12px; }
    .period { border: 1px solid #D8DDEA; border-radius: 4px; padding: 4px 8px; margin-top: 4px; display: inline-block; }
    .period table { border-collapse: collapse; }
    .period td { font-size: 10px; padding: 2px 6px; text-align: center; }
    .period .label { color: #687087; border-bottom: 1px solid #D8DDEA; }
    .meta-row { border: 1px solid #D8DDEA; display: flex; font-size: 10px; margin-bottom: 4px; }
    .meta-row .left { flex: 1; padding: 4px 8px; border-right: 1px solid #D8DDEA; }
    .meta-row .right { padding: 4px 8px; min-width: 160px; }
    .meta-row .right strong { display: block; font-size: 11px; }
    .section-bar { background: #EEF3FF; border: 1px solid #D8DDEA; font-size: 10px; font-weight: 700; color: #24285A; padding: 3px 8px; }
    .id-row { border: 1px solid #D8DDEA; border-top: none; padding: 4px 8px; font-size: 11px; font-weight: 600; }
    table.fiscal { width: 100%; border-collapse: collapse; margin-top: 8px; font-size: 10px; }
    table.fiscal th, table.fiscal td { border: 1px solid #D8DDEA; padding: 3px 6px; }
    table.fiscal th { background: #F0F2F8; font-size: 9px; text-transform: uppercase; color: #687087; }
    /* «Ítem» is the code of each concept (40, 42, 43…), the column beside each amount — not the consecutive line
       number on the left (certification 04/11 and QA 10/11/2026). */
    table.fiscal th.sub { text-align: center; }
    /* Same row as «Ítem», only as wide as the amount column below it (QA 10/11/2026). */
    table.fiscal th.amt-head { text-align: right; }
    table.fiscal td.item { text-align: center; width: 22px; color: #687087; }
    table.fiscal td.num { text-align: center; width: 36px; color: #3158B8; font-weight: 600; }
    table.fiscal td.amt { text-align: right; font-variant-numeric: tabular-nums; width: 90px; }
    table.fiscal tr.total td { font-weight: 700; background: #F6F8FC; }
    .group-head { text-align: left; font-weight: 700; background: #DCE4FB; }
    .footer { display: flex; align-items: center; justify-content: space-between; border-top: 1px solid #D8DDEA; padding-top: 10px; margin-top: 16px; }
    .footer img { height: 30px; max-width: 180px; object-fit: contain; display: block; }
    .footer-note { font-size: 9px; color: #9AA1B4; text-align: right; }
  </style>
</head>
<body>
  <div class="page">
    <div class="hdr">
      <div class="hdr-logo">
        <img src="${t.seniatLogoDataUrl}" alt="SENIAT">
      </div>
      <div class="hdr-title">
        <div class="forma">FORMA IVA 99030</div>
        <h1>${c(`99030`)}</h1>
      </div>
      <div class="hdr-right">
        <div>N.º: <span class="nowrap">${t.declarationNumber}</span></div>
        <div class="cert-no">Certificado:<br><span class="nowrap">${t.certificateNumber}</span></div>
        <div class="period">
          <table>
            <tr><td class="label">Mes</td><td class="label">Año</td></tr>
            <tr><td>${t.periodMonth}</td><td>${t.periodYear}</td></tr>
          </table>
        </div>
      </div>
    </div>

    <div class="meta-row">
      <div class="left">
        <strong>Si esta es una declaración sustitutiva, N.º / Fecha</strong><br>
        ${l(t)}
      </div>
      <div class="right"><strong>Fecha</strong>${s(t.declarationDate)}</div>
    </div>

    <div class="section-bar">A.- DATOS DEL CONTRIBUYENTE</div>
    <div class="id-row">${t.fullName}</div>
    <div class="id-row" style="border-top:none; font-weight:400;">N.º RIF <span class="nowrap">${t.rif}</span></div>
${t.isNaturalPerson?``:`
    <div class="section-bar">B.- DATOS DEL APODERADO O REPRESENTANTE LEGAL</div>
    <div class="id-row">N.º RIF ${t.representativeRif??`—`}</div>
`}
    <table class="fiscal">
      <tr><td colspan="6" class="group-head">DÉBITOS FISCALES</td></tr>
      <tr><th></th><th></th><th class="sub">Ítem</th><th class="amt-head">Base Imponible</th><th class="sub">Ítem</th><th class="amt-head">Débito Fiscal</th></tr>
      ${n}
      <tr><td colspan="6" class="group-head">CRÉDITOS FISCALES</td></tr>
      <tr><th></th><th></th><th class="sub">Ítem</th><th class="amt-head">Base Imponible</th><th class="sub">Ítem</th><th class="amt-head">Crédito Fiscal</th></tr>
      ${r}
    </table>
  </div>

  <div class="page">
    <div class="meta-row running-header" style="margin-bottom: 0;">
      <div class="left"><strong>${t.fullName}</strong> — N.º RIF <span class="nowrap">${t.rif}</span></div>
      <div class="right"><strong>Forma IVA 99030</strong> · Período ${t.periodMonth}/${t.periodYear}</div>
    </div>

    <table class="fiscal" style="margin-top: 16px;">
      <tr><td colspan="4" class="group-head">AUTOLIQUIDACIÓN</td></tr>
      <tr><th></th><th></th><th class="sub">Ítem</th><th></th></tr>
      ${a}
    </table>

    <div class="footer">
      <img src="${t.mppLogoDataUrl}" alt="Ministerio del Poder Popular de Economía y Finanzas">
      <div class="footer-note">https://contribuyente.seniat.gob.ve/declaracioniva/impresionDeclaracion.jsp</div>
    </div>
  </div>
</body>
</html>`}function N(t,n){if(t instanceof o){let r=t.response?.data;return new e(`validation`,r?.message??r?.detail??n)}return new e(`validation`,n)}async function P(){try{let{data:e}=await a.get(`/api/iva/declarations/selection-context`,{params:{tipo:`ORIGINARIA`}});return e}catch(e){throw N(e,`No se pudieron consultar los períodos declarables.`)}}async function F(e){try{let{data:t}=await a.post(`/api/iva/declarations`,e);return t}catch(e){throw N(e,`No se pudo iniciar la declaración de IVA.`)}}async function I(e,t,n){try{let{data:r}=await a.put(`/api/iva/declarations/sections/${t}`,T(n),{params:{id:e}});return r}catch(e){throw N(e,`No se pudieron guardar los datos de la declaración.`)}}async function L(e){try{let{data:t}=await a.post(`/api/iva/declarations/register`,void 0,{params:{id:e}});return t}catch(e){throw N(e,`No se pudo registrar la declaración.`)}}async function R(){try{let{data:e}=await a.get(`/api/iva/declarations/taxpayer-profile`);return e}catch(e){throw N(e,`No se pudo consultar el perfil del contribuyente.`)}}async function z(e){try{let{data:t}=await a.get(`/api/iva/declarations`,{params:{id:e}});return t}catch(e){throw N(e,`No se pudo consultar la declaración.`)}}async function B(e){try{let{data:t}=await a.post(`/api/iva/declarations/validation`,void 0,{params:{id:e}});return t}catch(e){throw N(e,`No se pudo validar la declaración.`)}}async function V(e){try{let{data:t}=await a.post(`/api/iva/declarations/substitutions`,{declaracionOriginalId:e});return t}catch(e){throw N(e,`No se pudo preparar la declaración sustitutiva.`)}}async function H(e,t,n){try{let{data:r}=await a.post(`/api/iva/declarations/substitutions/calculation`,{declaracionOriginalId:e,seccion:t,...T(n)});return r}catch(e){throw N(e,`No se pudo calcular la declaración sustitutiva.`)}}async function U(e,t){try{let{data:n}=await a.post(`/api/iva/declarations/substitutions/register`,{declaracionOriginalId:e,...T(t)});return n}catch(e){throw N(e,`No se pudo registrar la declaración sustitutiva.`)}}export{h as C,m as S,g as T,x as _,U as a,D as b,F as c,M as d,f,A as g,p as h,R as i,V as l,b as m,z as n,L as o,d as p,P as r,I as s,H as t,B as u,O as v,w,y as x,E as y};