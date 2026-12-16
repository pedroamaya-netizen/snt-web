import{r as e}from"./rolldown-runtime-hePW80VL.js";import{B as t,Cn as n,D as r,I as i,j as a,jn as o,k as s,lt as c,st as l}from"./useResource-Dqc0iPjj.js";import{n as u}from"./PageHeader-BC-_vTgJ.js";import{l as d,n as f,t as p}from"./DataTableShell-EYJ5yqqX.js";import{t as m}from"./Typography-C4TKfp4M.js";import{L as h,f as ee,m as te}from"./chunk-62JRHF6Z-FLvuof1D.js";import{$t as g,Ft as _,On as v,Rt as y,Zt as ne,fn as b,on as x,sn as S,tn as re}from"./index-CVFu6HZY.js";import{t as C}from"./seniat-logo-vertical-positivo-BD6J4EkU.js";import{a as w}from"./rifDocument-n0Dl5AxM.js";import{t as ie}from"./GppGoodOutlined-CgdGpLv9.js";import{t as ae}from"./TaxpayerDataNotice-vzsvt-al.js";import{t as T}from"./PdfDocumentButtons-uLCQXaCg.js";import{n as oe,t as E}from"./DeclarationsHistoryGate-CvJ6a8eP.js";import{t as se}from"./MockupNotice-B8lHqH0n.js";import{t as D}from"./RecordSection-xhtKA1mg.js";import{t as O}from"./SampleDeclarationsHistoryTable-uY5oBe0-.js";import{t as k}from"./JuridicaOnly-Drk-8l22.js";var A=e(o(),1),j=`DOCUMENTO DE EJEMPLO – SIN VALIDEZ: maqueta sin conexión con el SENIAT`,M=`<style>
    .page { position: relative; }
    .sample-banner { border: 2px solid #B42318; color: #B42318; font: 700 11px Arial, Helvetica, sans-serif; text-align: center; padding: 6px; margin-bottom: 10px; }
    .sample-watermark { position: absolute; top: 42%; left: 0; right: 0; text-align: center; font: 700 120px Arial, Helvetica, sans-serif; color: #B42318; opacity: 0.08; transform: rotate(-30deg); pointer-events: none; }
  </style>
</head>`,N=`<div class="page">`;function P(e){if(e.split(N).length!==2||e.split(`</head>`).length!==2)throw Error(`El documento de ejemplo no tiene una sola página que marcar.`);return e.replace(`</head>`,M).replace(N,`${N}\n    <div class="sample-banner">${j}</div>\n    <div class="sample-watermark" aria-hidden="true">EJEMPLO</div>`)}var F=.7,ce=[`Definitiva`],I=[`Tasas`,`Contribuciones`,`Tarifas`,`Comisiones`,`Recargos`,`Precios públicos`],L=[`AED (Dírham de los Emiratos Árabes Unidos)`,`AFA (Afgani)`,`ALL (Lek albanés)`,`AN1 (Curazao)`,`ANG (Florín de las Antillas Neerlandesas)`,`DEM (Marco alemán)`,`DO2 (Rep. Dominicana preferencial import.)`,`US1 (E.U.A.)`],R=[`Ene`,`Feb`,`Mar`,`Abr`,`May`,`Jun`,`Jul`,`Ago`,`Sep`,`Oct`,`Nov`,`Dic`];function z(e=new Date,t=12){return Array.from({length:t},(t,n)=>{let r=new Date(e.getFullYear(),e.getMonth()-1-n,1),i=new Date(r.getFullYear(),r.getMonth()+1,0),a=String(r.getMonth()+1).padStart(2,`0`);return{value:`${r.getFullYear()}${a}`,label:`${R[r.getMonth()]} ${r.getFullYear()}`,start:h(r),end:h(i)}})}function B(e){let t=Math.round(e.reduce((e,t)=>e+(Number.isFinite(t)&&t>0?t:0),0)*100);return{base:t/100,total:Math.round(t*F)/100}}var V=`EJEMPLO`;function H(e,t=new Date){let{base:n,total:r}=B(e.resources.map(e=>e.amount));return x({numeroDeclaracion:V,numeroCertificado:V,fechaDeclaracion:h(t),fechaDesde:e.period.start,fechaHasta:e.period.end,baseImponible:n,alicuota:F,totalAPagar:r,ejemplo:!0},{delayMs:1200})}var U={id:`resource-remittance-resources`,title:`Recursos`,fields:[{key:`resource`,label:`Recurso`,kind:`select`,options:I},{key:`currency`,label:`Divisa`,kind:`select`,options:L},{key:`amount`,label:`Monto (Bs.)`,kind:`amount`}],amountKey:`amount`,totalLabel:`Base imponible`,emptyMessage:`Aún no has agregado recursos.`};function W(e){return e.map(e=>({resource:e.values.resource??``,currency:e.values.currency??``,amount:i(e.values.amount??``)}))}var G=`<style>
    @page { size: Letter portrait; margin: 0; }
    @media print {
      html, body { margin: 0; padding: 0; }
      * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: Arial, Helvetica, sans-serif; background: #f0f2f8; color: #000; }
    .page { width: 8.5in; min-height: 11in; padding: 0.6in; background: white; margin: 0 auto; }
    .hdr { display: flex; align-items: center; gap: 16px; border-bottom: 2px solid #000; padding-bottom: 12px; }
    .hdr img { height: 56px; object-fit: contain; }
    .hdr .org { flex: 1; text-align: center; font-size: 11px; font-weight: 700; line-height: 1.5; }
    .hdr .sub { margin-top: 8px; font-size: 13px; }
    table { width: 100%; border-collapse: collapse; margin-top: 14px; }
    td { border: 1px solid #000; padding: 6px 8px; font-size: 11px; }
    td.ttl { background: #E6E6E6; font-weight: 700; text-align: center; }
    td.lbl { font-weight: 700; }
    td.num { text-align: right; }
    .nro { margin-top: 24px; text-align: right; font-size: 12px; }
    .title { margin-top: 22px; text-align: center; font-size: 13px; font-weight: 700; line-height: 1.5; }
    .body { margin-top: 26px; font-size: 12px; line-height: 1.7; text-align: justify; }
    .notes { margin-top: 24px; font-size: 10.5px; line-height: 1.6; }
  </style>`;function K(e){let t=e.resources.map(e=>`<tr><td>${e.resource}</td><td>${e.currency}</td><td class="num">${a(e.amount)}</td></tr>`).join(`
      `);return`
    <table>
      <tr><td class="lbl" style="width:50%">FORMA ERSEP – 99008</td><td class="num"><b>N° DECLARACIÓN</b> ${e.result.numeroDeclaracion}</td></tr>
    </table>
    <table>
      <tr><td class="ttl" colspan="3">DATOS DEL CONTRIBUYENTE</td></tr>
      <tr><td class="lbl">N° R.I.F.</td><td class="lbl">NOMBRE O RAZÓN SOCIAL</td><td class="lbl">Fecha de declaración</td></tr>
      <tr><td>${e.rif}</td><td>${e.name}</td><td>${e.result.fechaDeclaracion}</td></tr>
      <tr><td class="ttl" colspan="3">PERÍODO DE LA DECLARACIÓN</td></tr>
      <tr><td colspan="2"><b>Fecha desde:</b> ${e.result.fechaDesde}</td><td><b>Fecha hasta:</b> ${e.result.fechaHasta}</td></tr>
    </table>
    <table>
      <tr><td class="ttl" colspan="3">DATOS DEL ENTERAMIENTO</td></tr>
      <tr><td class="lbl">Concepto</td><td class="lbl">Divisa</td><td class="lbl num">Monto Bs.</td></tr>
      ${t}
    </table>
    <table>
      <tr><td class="ttl" colspan="3">MONTO A PAGAR</td></tr>
      <tr><td class="lbl">Total ingresos Bs.</td><td class="lbl">Alícuota</td><td class="lbl num">Total a pagar Bs.</td></tr>
      <tr><td>${a(e.result.baseImponible)}</td><td>${a(e.result.alicuota)}</td><td class="num"><b>${a(e.result.totalAPagar)}</b></td></tr>
    </table>`}function q(e){return`
    <div class="nro"><b>N°:</b> ${e.result.numeroCertificado}</div>
    <div class="title">RECEPCIÓN DECLARACIÓN DEL ENTERAMIENTO DE RECURSOS<br>GENERADOS POR SERVICIOS Y ENTES PÚBLICOS</div>
    <p class="body">
      El Servicio Nacional Integrado de Administración Aduanera y Tributaria (SENIAT) certifica la recepción de la Declaración del
      Enteramiento de Recursos Generados por Servicios y Entes Públicos (Forma: 99008) según formulario electrónico
      No. <b>${e.result.numeroDeclaracion}</b>, del período desde <b>${e.result.fechaDesde}</b> hasta <b>${e.result.fechaHasta}</b>, correspondiente al
      contribuyente: <b>${e.name}</b>, R.I.F.: <b>${e.rif}</b>, procesada vía internet en fecha <b>${e.result.fechaDeclaracion}</b>.
    </p>
    <div class="notes">
      <b>Notas:</b>
      <div>1. Si lo desea, puede imprimir el presente certificado como comprobante de recepción de la declaración por parte de la Administración Tributaria. Si no opta por su impresión, se recomienda tomar nota del número de certificado.</div>
    </div>`}function J(e){let t=s(e),n=t.kind===`declaration`,r=n?`Declaración Forma 99008`:`Certificado Forma 99008`,i=n?`ENTERAMIENTO DE RECURSOS GENERADOS POR SERVICIOS Y ENTES PÚBLICOS`:`CERTIFICADO ELECTRÓNICO DE RECEPCIÓN`,a=n?K(t):q(t),o=`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${r} – SENIAT</title>
  ${G}
</head>
<body>
  <div class="page">
    <div class="hdr">
      <img src="${t.logo}" alt="SENIAT">
      <div class="org">
        <div>REPÚBLICA BOLIVARIANA DE VENEZUELA</div>
        <div>SERVICIO NACIONAL INTEGRADO DE ADMINISTRACIÓN ADUANERA Y TRIBUTARIA (SENIAT)</div>
        <div class="sub">${i}</div>
      </div>
    </div>
${a}
  </div>
</body>
</html>`;return e.result.ejemplo?P(o):o}async function le(e,t,n){let r=await w(C);return J({kind:`declaration`,resources:e.resources,result:t,rif:n.rif,name:n.fullName,logo:r})}async function Y(e,t){let n=await w(C);return J({kind:`certificate`,resources:[],result:e,rif:t.rif,name:t.fullName,logo:n})}var X=n(),Z=[`Inicio`,`Recursos`];function Q({label:e,value:t}){return(0,X.jsxs)(c,{children:[(0,X.jsx)(m,{sx:{display:`block`,mb:.25,fontSize:14,color:`text.secondary`},children:e}),(0,X.jsx)(m,{variant:`body2`,sx:{fontWeight:600,color:`text.primary`,overflowWrap:`anywhere`},children:t||`—`})]})}function ue({base:e,total:t}){let n=[{label:`Base imponible (Bs.)`,value:a(e)},{label:`Alícuota`,value:a(F)},{label:`Monto a pagar (Bs.)`,value:a(t),highlighted:!0}];return(0,X.jsx)(f,{size:`small`,rowCount:n.length,columns:[{label:`Concepto`},{label:`Resultado`,align:`right`}],children:n.map(e=>(0,X.jsxs)(p,{variant:e.highlighted?`total`:`normal`,children:[(0,X.jsx)(d,{children:e.label}),(0,X.jsx)(d,{align:`right`,sx:{fontWeight:e.highlighted?700:600,whiteSpace:`nowrap`},"aria-live":e.highlighted?`polite`:void 0,children:e.value})]},e.label))})}function $(){let e=oe(),n=ee(),{user:i}=te(),[o,s]=(0,A.useState)(0),[d,f]=(0,A.useState)(``),[p,h]=(0,A.useState)(``),[x,C]=(0,A.useState)([]),[w,E]=(0,A.useState)(!1),[O,k]=(0,A.useState)(!1),[j,M]=(0,A.useState)(null),{loading:N,error:P,run:F}=_(),[I,L]=(0,A.useState)(!1),R=(0,A.useMemo)(()=>z(),[]),V=R.find(e=>e.value===p),G=W(x),{base:K,total:q}=B(G.map(e=>e.amount)),J=e=>{s(e),y()},$=async()=>{if(k(!1),!V)return;let e={declarationType:d,period:V,resources:G},t=await F(()=>H(e));t.ok&&(M({payload:e,result:t.data}),s(Z.length),y())};if(o===Z.length&&j){let{payload:e,result:r}=j;return(0,X.jsxs)(l,{spacing:2,sx:{alignItems:`center`,textAlign:`center`,py:8,px:2},children:[(0,X.jsx)(ie,{sx:{fontSize:48,color:`success.main`}}),(0,X.jsx)(m,{variant:`h5`,component:`h1`,children:r.ejemplo?`Declaración registrada (de ejemplo)`:`Declaración registrada`}),(0,X.jsxs)(m,{variant:`body2`,sx:{color:`text.secondary`},children:[`Enteramiento de recursos — Forma 99008 · Período `,e.period.label,` · N.º `,r.numeroDeclaracion]}),(0,X.jsxs)(m,{variant:`body2`,children:[`Base imponible: Bs. `,a(r.baseImponible),` — Total a pagar: `,(0,X.jsxs)(`strong`,{children:[`Bs. `,a(r.totalAPagar)]})]}),r.ejemplo&&(0,X.jsx)(m,{variant:`body2`,sx:{color:`text.secondary`,maxWidth:560},children:`Es una maqueta: no se registró nada en el SENIAT. La declaración y el certificado llevan la marca de documento de ejemplo.`}),(0,X.jsx)(T,{noun:`declaración`,disabled:I,onBusyChange:L,fileName:`enteramiento-recursos-declaracion-99008-${r.numeroDeclaracion}.pdf`,buildHtml:t=>le(e,r,t)}),(0,X.jsx)(T,{emphasis:`secondary`,noun:`certificado`,disabled:I,onBusyChange:L,fileName:`enteramiento-recursos-certificado-99008-${r.numeroCertificado}.pdf`,buildHtml:e=>Y(r,e)}),(0,X.jsxs)(l,{direction:`row`,spacing:1.5,sx:{flexWrap:`wrap`,justifyContent:`center`,rowGap:1.5},children:[!r.ejemplo&&(0,X.jsx)(t,{variant:`contained`,color:`secondary`,disabled:I,onClick:()=>n(`/inquiries/payment-commitments`),children:`Ir a Compromisos de Pago`}),(0,X.jsx)(t,{variant:`outlined`,disabled:I,onClick:()=>n(`/dashboard`),children:`Volver al inicio`})]})]})}return(0,X.jsxs)(c,{sx:{display:`flex`,flexDirection:`column`,minHeight:`100%`},children:[(0,X.jsx)(u,{eyebrow:`Procesos tributarios · Forma 99008`,title:`Enteramiento de recursos generados por servicios y entes públicos`,maxWidth:1024,children:(0,X.jsx)(ne,{steps:Z,current:o})}),(0,X.jsxs)(l,{spacing:2.5,sx:{maxWidth:1024,mx:`auto`,width:`100%`,p:{xs:2,sm:4},flex:1},children:[(0,X.jsx)(se,{}),o===0&&(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)(ae,{columns:3}),(0,X.jsx)(b,{title:`Declaración`,children:(0,X.jsxs)(l,{spacing:2.5,children:[(0,X.jsx)(re,{label:`Tipo de declaración`,options:[...ce],value:d,onChange:f}),(0,X.jsx)(c,{sx:{width:{xs:`100%`,sm:224}},children:(0,X.jsx)(g,{label:`Período`,placeholder:`Seleccione`,size:`sm`,fullWidth:!0,required:!0,options:R.map(({value:e,label:t})=>({value:e,label:t})),value:p,onChange:h})})]})})]}),o===1&&(0,X.jsxs)(X.Fragment,{children:[P&&(0,X.jsx)(r,{message:P,onRetry:()=>k(!0),retryLabel:`Reintentar registro`}),(0,X.jsx)(c,{"aria-busy":N,sx:{pointerEvents:N?`none`:void 0},children:(0,X.jsx)(b,{title:`Declaración ${d.toLowerCase()}, período ${V?.label??``}`,titleComponent:`h3`,children:(0,X.jsx)(D,{config:U,rows:x,onChange:C})})}),(0,X.jsx)(b,{title:`Determinación del monto a pagar`,titleComponent:`h3`,children:(0,X.jsx)(ue,{base:K,total:q})})]})]}),(0,X.jsx)(v,{onBack:N?void 0:o>0?()=>J(o-1):e??(()=>n(`/dashboard`)),backLabel:o>0?`Atrás`:`Regresar`,onContinue:o===0?()=>E(!0):()=>k(!0),continueLabel:o===0?`Continuar`:`Declarar`,continueDisabled:o===0?!d||!V:x.length===0||q<=0,loading:N}),(0,X.jsx)(S,{open:w,title:`Confirma tus datos`,confirmLabel:`Sí`,cancelLabel:`No`,onConfirm:()=>{E(!1),J(1)},onCancel:()=>E(!1),children:(0,X.jsxs)(l,{spacing:2,children:[(0,X.jsx)(m,{variant:`body2`,children:`La declaración se registrará con esta información fiscal:`}),(0,X.jsxs)(l,{spacing:1.5,sx:{p:2,borderRadius:`12px`,border:1,borderColor:`divider`,bgcolor:`action.hover`},children:[(0,X.jsx)(Q,{label:`RIF`,value:i?.rif??``}),(0,X.jsx)(Q,{label:`Razón social`,value:i?.fullName??``}),(0,X.jsx)(Q,{label:`Correo electrónico`,value:i?.email??``})]}),(0,X.jsx)(m,{variant:`body2`,sx:{fontWeight:600},children:`¿Deseas continuar con el proceso de declaración?`})]})}),(0,X.jsxs)(S,{open:O,title:`Confirmar declaración`,confirmLabel:`Sí, declarar`,cancelLabel:`No`,onConfirm:$,onCancel:()=>k(!1),children:[`¿Confirmas que la información es correcta? Vas a declarar el período `,(0,X.jsx)(`strong`,{children:V?.label}),` con un monto a pagar de`,` `,(0,X.jsxs)(`strong`,{children:[`Bs. `,a(q)]}),`. Es una maqueta: no se registra nada en el SENIAT.`]})]})}function de(){return(0,X.jsx)(k,{subject:`El enteramiento de recursos`,children:(0,X.jsx)(E,{eyebrow:`Procesos Tributarios`,title:`Enteramiento de recursos generados por servicios y entes públicos`,history:e=>(0,X.jsx)(O,{onAddNew:e}),children:(0,X.jsx)($,{})})})}export{$ as ResourceRemittancePage,de as default};