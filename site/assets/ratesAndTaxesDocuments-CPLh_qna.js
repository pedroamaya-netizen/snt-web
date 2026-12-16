import{E as e,j as t,k as n,n as r,w as i}from"./useResource-Dqc0iPjj.js";import{I as a}from"./chunk-62JRHF6Z-FLvuof1D.js";import{Ht as o}from"./index-CVFu6HZY.js";import{t as s}from"./seniat-logo-vertical-positivo-BD6J4EkU.js";import{c,o as l}from"./certificateVisibility-CfhrRfyI.js";import{a as u}from"./rifDocument-n0Dl5AxM.js";import{o as d}from"./paymentCommitmentDocument-B6mkpWTr.js";var f={STAMP:`Timbre fiscal`,FEE:`Tasa`};function p(e){let r=n(e),i=r.form,o=i.items.map(e=>`<tr>
        <td class="nowrap">${e.code}</td>
        <td>${e.description}</td>
        <td>${f[e.levy]??e.levy}</td>
        <td class="num">${t(e.operationAmount)}</td>
        <td class="num">${t(e.factor)}</td>
        <td class="num">${t(e.amount)}</td>
      </tr>`).join(``);return`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Forma 99016 – SENIAT</title>
  <style>
    @page { size: Letter portrait; margin: 0; }
    @media print { html, body { margin: 0; padding: 0; } * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; } }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: Georama, Roboto, "Helvetica Neue", Arial, sans-serif; background: #f0f2f8; color: #17203A; }
    .page { width: 8.5in; min-height: 11in; padding: 0.4in; background: white; margin: 0 auto; }
    .hdr { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; margin-bottom: 16px; }
    .hdr img { height: 64px; object-fit: contain; display: block; }
    .hdr-title { text-align: center; flex: 1; }
    .hdr-title .forma { font-size: 11px; font-weight: 700; color: #3158B8; }
    .hdr-title h1 { font-size: 11px; font-weight: 700; margin-top: 8px; line-height: 1.4; }
    .hdr-title .estado { display: inline-block; margin-top: 8px; font-size: 10px; font-weight: 700; border: 1px solid #17203A; padding: 2px 8px; }
    .hdr-right { text-align: right; font-size: 10px; color: #687087; line-height: 1.5; }
    .hdr-right strong { display: block; color: #17203A; font-size: 12px; }
    .section-bar { background: #EEF3FF; border: 1px solid #D8DDEA; font-size: 10px; font-weight: 700; color: #24285A; padding: 3px 8px; margin-top: 10px; }
    table { width: 100%; border-collapse: collapse; margin-top: 2px; font-size: 10px; }
    th, td { border: 1px solid #D8DDEA; padding: 4px 8px; text-align: left; vertical-align: top; }
    th { background: #F0F2F8; font-size: 8.5px; font-weight: 700; color: #687087; text-transform: uppercase; }
    td.num, th.num { text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; }
    tr.total td { background: #F0F2F8; font-weight: 700; font-size: 11px; }
    .nowrap { white-space: nowrap; }
    .footer { display: flex; align-items: center; justify-content: space-between; border-top: 1px solid #D8DDEA; padding-top: 10px; margin-top: 16px; }
    .footer img { height: 30px; max-width: 180px; object-fit: contain; display: block; }
    .footer-note { font-size: 9px; color: #9AA1B4; text-align: right; }
  </style>
</head>
<body>
  <div class="page">
    <div class="hdr">
      <img src="${r.seniatLogoDataUrl}" alt="SENIAT">
      <div class="hdr-title">
        <div class="forma">FORMA 99016</div>
        <h1>${i.title}</h1>
        <div class="estado">${i.statusLabel}</div>
      </div>
      <div class="hdr-right">N.º de Declaración<strong class="nowrap">${i.number}</strong></div>
    </div>

    <div class="section-bar">I.- DATOS DEL CONTRIBUYENTE</div>
    <table>
      <tr><th>N.º R.I.F.</th><th colspan="3">Nombre del Contribuyente o Razón Social</th></tr>
      <tr><td class="nowrap">${i.taxpayer.rif}</td><td colspan="3">${i.taxpayer.name}</td></tr>
      <tr><th>Período</th><th>Desde</th><th>Hasta</th><th>Fecha de Vencimiento</th></tr>
      <tr>
        <td class="nowrap">${i.month}/${i.year}</td>
        <td class="nowrap">${i.from}</td>
        <td class="nowrap">${i.to}</td>
        <td class="nowrap">${i.dueDate?a(i.dueDate):`—`}</td>
      </tr>
      <tr><th>N.º de Compromiso</th><th colspan="3">Dependencia</th></tr>
      <tr><td class="nowrap">${i.commitmentNumber??`—`}</td><td colspan="3">${i.dependency??`—`}</td></tr>
    </table>

    <div class="section-bar">II.- INFORMACIÓN DEL PAGO DE TIMBRES FISCALES Y TASAS</div>
    <table>
      <tr>
        <th>Ítem</th><th>Descripción</th><th>Tipo</th>
        <th class="num">B. Monto de la operación</th><th class="num">C. Factor de cálculo</th><th class="num">D = B × C</th>
      </tr>
      ${o}
    </table>

    <div class="section-bar">III.- DETERMINACIÓN DEL IMPUESTO A PAGAR</div>
    <table>
      <tr><th>Concepto</th><th>Plan Único de Cuenta</th><th class="num">Monto (Bs.)</th></tr>
      <tr><td>Timbres fiscales</td><td class="nowrap">${i.stampAccountingConcept??`—`}</td><td class="num">${t(i.stampAmount)}</td></tr>
      <tr><td>Tasas</td><td class="nowrap">${i.feeAccountingConcept??`—`}</td><td class="num">${t(i.feeAmount)}</td></tr>
      <tr class="total"><td colspan="2">Monto Total a Pagar</td><td class="num">${t(i.amount)}</td></tr>
    </table>

    <div class="footer">
      <img src="${r.mppLogoDataUrl}" alt="Ministerio del Poder Popular de Economía y Finanzas">
      <div class="footer-note">Servicio Nacional Integrado de Administración Aduanera y Tributaria</div>
    </div>
  </div>
</body>
</html>`}var m=`/api/timbres-fiscales`,h=`${m}/declarations`;function g(t,n){if(t instanceof e)return t;if(t instanceof i){let r=t.response?.data;return new e(`validation`,r?.message??r?.detail??n)}return new e(`validation`,n)}async function _(e,t){try{return(await e()).data}catch(e){throw g(e,t)}}function v(){return _(()=>r.get(`${h}/items`),`No se pudo consultar los conceptos de tasas e impuestos.`)}function y(){return _(()=>r.post(h),`No se pudo iniciar la declaración de tasas e impuestos.`)}function b(e,t,n){return _(()=>r.put(`${h}/${e}/items/${t}`,n),`No se pudo guardar el concepto.`)}function x(e,t){return _(()=>r.delete(`${h}/${e}/items/${t}`),`No se pudo quitar el concepto.`)}function S(e,t){return _(()=>r.post(`${h}/${e}/close`,void 0,{headers:{"Idempotency-Key":t}}),`No se pudo registrar la declaración.`)}function C(){return _(()=>r.get(h),`No se pudo consultar tus declaraciones de tasas e impuestos.`)}function w(e){return _(()=>r.get(`${h}/${e}/form`),`No se pudo consultar la planilla de la declaración.`)}function T(e){return _(()=>r.get(`${h}/${e}/commitment`),`No se pudo consultar el compromiso de pago.`)}function E(e){return _(()=>r.get(`${h}/${e}/certificate`),`No se pudo consultar el certificado de la declaración.`)}function D(){return _(()=>r.get(`${m}/annulment-reasons`),`No se pudo consultar los motivos de anulación.`)}function O(e,t,n){return _(()=>r.post(`${h}/${e}/annulment-requests`,{reasonId:t,justification:n}),`No se pudo solicitar la anulación.`)}var k=`16`,A={STAMP:`Timbres fiscales`,FEE:`Tasas`};async function j(e){let[t,n,r]=await Promise.all([w(e),u(s),u(o)]);return p({seniatLogoDataUrl:n,mppLogoDataUrl:r,form:t})}async function M(n,r){let[i,o]=await Promise.all([T(n),u(s)]),c=i.planLines.filter(e=>e.amount>0);if(c.length===0)throw new e(`validation`,`Este compromiso no tiene montos por pagar.`);let l=Number(i.year),f=Number(i.month),p=new Date(l,f,0).getDate(),m=String(f).padStart(2,`0`);return d({seniatLogoDataUrl:o,rif:r.rif,fullName:r.fullName,taxpayerType:i.taxpayerKindLabel,regionalOffice:r.regionalOffice??``,documentNumber:i.number,periodStart:`01/${m}/${l}`,periodEnd:`${String(p).padStart(2,`0`)}/${m}/${l}`,dueDate:a(i.dueDate),amount:t(i.amount),formNumber:`99016`,portion:`1 DE 1`,pucCode:String(c[0].accountingConcept),rows:c.map(e=>({codigo:String(e.accountingConcept),descripcion:A[e.levy]??e.levy,monto:t(e.amount)}))})}async function N(t,n){let r=c(k);if(!r)throw new e(`validation`,`No se pudo generar el certificado de esta declaración.`);let[i,o]=await Promise.all([E(t),u(s)]);return l({seniatLogoDataUrl:o,certificateNumber:i.number,tituloImpuesto:r.tituloImpuesto,impuestoDescripcion:r.impuestoDescripcion,forma:r.forma,formularioNumero:String(n),periodStart:i.from,periodEnd:i.to,fullName:i.name,rif:i.rif,processedDate:a(i.registeredAt)})}var P=(e,t)=>`tasas-impuestos-99016-${e}-${t}.pdf`;export{S as a,v as c,b as d,y as f,P as i,C as l,M as n,x as o,j as r,D as s,N as t,O as u};