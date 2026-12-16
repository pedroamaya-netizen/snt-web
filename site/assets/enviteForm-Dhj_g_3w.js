import{E as e,I as t,j as n,k as r,n as i,w as a}from"./useResource-Dqc0iPjj.js";import{I as o}from"./chunk-62JRHF6Z-FLvuof1D.js";import{Ht as s}from"./index-CVFu6HZY.js";import{t as c}from"./seniat-logo-vertical-positivo-BD6J4EkU.js";import{a as l}from"./rifDocument-n0Dl5AxM.js";import{t as u}from"./withholdingCertificate-WKlA3XQq.js";import{o as d,t as f}from"./paymentCommitmentDocument-B6mkpWTr.js";var p=`22`;async function m(t,n){let{numeroCertificado:r,periodo:i}=t;if(!r)throw new e(`validation`,`Esta declaración no tiene número de certificado.`);let a=h(i);if(!a)throw new e(`validation`,`No se pudo generar el certificado de esta declaración. Intenta nuevamente.`);return u({...t,numeroCertificado:r,...a},p,n)}function h(e){let t=/^(\d{4})(0[1-9]|1[0-2])$/.exec(e??``);if(!t)return null;let[,n,r]=t,i=new Date(Number(n),Number(r),0).getDate();return{inicioPeriodo:`${n}-${r}-01`,finPeriodo:`${n}-${r}-${String(i).padStart(2,`0`)}`}}function g(e){return`envite-azar-certificado-99022-${e}.pdf`}var _=`/api/envite-azar/declarations`;function v(t,n){if(t instanceof e)return t;if(t instanceof a){let r=t.response?.data;return new e(`validation`,r?.message??r?.detail??n)}return new e(`validation`,n)}async function y(e,t){try{return(await e()).data}catch(e){throw v(e,t)}}function b(){return y(()=>i.get(`${_}/periods`),`No se pudo consultar los períodos de la declaración.`)}function x(e,t){return y(()=>i.post(_,{periodo:e,tipo:t}),`No se pudo iniciar la declaración de juegos de envite o azar.`)}function S(e,t,n){return y(()=>i.put(`${_}/items`,{periodo:e,tipo:t,bases:n}),`No se pudo guardar la declaración.`)}function C(e,t){return y(()=>i.post(`${_}/register`,{periodo:e,tipo:t}),`No se pudo registrar la declaración.`)}function w(e){return y(()=>i.get(`${_}/${e}`),`No se pudo consultar la declaración de juegos de envite o azar.`)}var T=e=>e.base===null?``:e.quantity?Math.trunc(e.base).toLocaleString(`es-VE`,{maximumFractionDigits:0}):n(e.base);function E(e){let t=r(e),i=t.tipo===`COMP`?`Complementaria`:`Originaria`,a=t.rows.map(e=>`
      <tr class="unit">
        <td class="concept" rowspan="2"><span class="n">${Number(e.item)}</span>${e.label}</td>
        <td colspan="2">${e.unit}</td><td colspan="2"></td>
      </tr>
      <tr>
        <td class="box">${e.baseBox}</td><td class="num">${T(e)}</td>
        <td class="box">${e.taxBox}</td><td class="num">${e.tax===null?``:n(e.tax)}</td>
      </tr>`).join(``);return`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Forma 99022 – SENIAT</title>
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
    .hdr-title h1 { font-size: 12px; font-weight: 700; margin-top: 10px; line-height: 1.35; }
    .hdr-right { text-align: right; font-size: 11px; }
    .hdr-right .no { font-size: 12px; }
    .hdr-right .no strong, .hdr-right .tipo strong { font-weight: 700; }
    .hdr-right .tipo { margin-top: 2px; }
    .periodo { margin: 8px 0 0 auto; width: 160px; }
    .section-bar { background: #EEF3FF; border: 1px solid #D8DDEA; font-size: 10px; font-weight: 700; color: #24285A; padding: 3px 8px; margin-top: 10px; }
    table { width: 100%; border-collapse: collapse; margin-top: 2px; font-size: 10px; }
    th, td { border: 1px solid #D8DDEA; padding: 4px 8px; }
    th { background: #F0F2F8; font-size: 9px; font-weight: 700; color: #687087; text-align: center; }
    .periodo td { text-align: center; }
    .datos td { text-align: left; }
    .datos b { margin-right: 6px; }
    tr.unit td { background: #F7F8FC; color: #687087; font-size: 9px; text-align: center; padding: 2px 8px; }
    td.concept, tr.unit td.concept { text-align: left; background: white; color: #17203A; font-size: 10px; padding: 4px 8px; }
    td.concept .n { display: inline-block; min-width: 14px; font-weight: 700; }
    td.box { width: 36px; text-align: center; font-size: 9px; color: #687087; }
    td.num { width: 150px; text-align: right; font-variant-numeric: tabular-nums; }
    tr.total td { background: #F0F2F8; font-weight: 700; font-size: 11px; }
    tr.total td.label { text-align: right; }
    .nowrap { white-space: nowrap; }
    .footer { display: flex; align-items: center; justify-content: space-between; border-top: 1px solid #D8DDEA; padding-top: 10px; margin-top: 16px; }
    .footer img { height: 30px; max-width: 180px; object-fit: contain; display: block; }
    .footer-note { font-size: 9px; color: #9AA1B4; text-align: right; }
  </style>
</head>
<body>
  <div class="page">
    <div class="hdr">
      <img src="${t.seniatLogoDataUrl}" alt="SENIAT">
      <div class="hdr-title">
        <div class="forma">FORMA 99022</div>
        <h1>DECLARACIÓN DEFINITIVA DE IMPUESTO<br>JUEGOS DE ENVITE O AZAR</h1>
      </div>
      <div class="hdr-right">
        <div class="no nowrap">No. <strong>${t.numeroDeclaracion}</strong></div>
        <div class="tipo">Declaración <strong>${i}</strong></div>
        <table class="periodo">
          <tr><th colspan="2">PERÍODO DE IMPOSICIÓN</th></tr>
          <tr><th>MES</th><th>AÑO</th></tr>
          <tr><td>${t.periodo.slice(4,6)}</td><td>${t.periodo.slice(0,4)}</td></tr>
        </table>
      </div>
    </div>

    <div class="section-bar">DATOS CONTRIBUYENTE</div>
    <table class="datos">
      <tr><td><b>Contribuyente:</b>${t.nombre}</td><td class="nowrap"><b>N.º RIF:</b>${t.rif}</td></tr>
      ${t.representanteLegal?`<tr><td colspan="2"><b>Representante Legal:</b>${t.representanteLegal}</td></tr>`:``}
    </table>

    <table style="margin-top: 14px">
      <tr><th>Concepto</th><th colspan="2">Base Imponible</th><th colspan="2">Impuesto Calculado (Bs.)</th></tr>
      ${a}
      <tr class="total"><td class="label" colspan="3">Total Impuesto a Pagar (Bs.)</td><td class="box">90</td><td class="num">${n(t.total)}</td></tr>
    </table>

    <div class="footer">
      <img src="${t.mppLogoDataUrl}" alt="Ministerio del Poder Popular de Economía y Finanzas">
      <div class="footer-note">Vista previa generada por el Portal del Contribuyente</div>
    </div>
  </div>
</body>
</html>`}var D=[{item:`01`,label:`Explotación de casinos`,baseBox:`101`,unit:`Número de mesas`,taxBox:`102`,quantity:!0},{item:`02`,label:`Explotación de salas de bingo`,baseBox:`112`,unit:`Ingresos brutos`,taxBox:`113`,quantity:!1},{item:`03`,label:`Explotación de máquinas traganíqueles`,baseBox:`114`,unit:`Cantidad de puestos`,taxBox:`115`,quantity:!0},{item:`04`,label:`Explotador u Operador de juegos de lotería`,baseBox:`116`,unit:`Ingresos brutos`,taxBox:`117`,quantity:!1},{item:`05`,label:`Explotador u Operador de espectáculos hípicos`,baseBox:`118`,unit:`Ingresos brutos`,taxBox:`119`,quantity:!1},{item:`06`,label:`Organización en general de juegos de envite o azar`,baseBox:`120`,unit:`Ingresos brutos`,taxBox:`121`,quantity:!1},{item:`07`,label:`Apuesta deportiva`,baseBox:`122`,unit:`Ingresos brutos`,taxBox:`123`,quantity:!1}];function O(e){return`${e.slice(4,6)}/${e.slice(0,4)}`}function k(e){let t=Number(e.primerPeriodo.slice(0,4)),n=Number(e.ultimoPeriodo.slice(0,4)),r=[];for(let e=n;e>=t;--e)r.push(String(e));return r}function A(e,t){let n=[];for(let r=1;r<=12;r+=1){let i=`${t}${String(r).padStart(2,`0`)}`;i>=e.primerPeriodo&&i<=e.ultimoPeriodo&&n.push(String(r).padStart(2,`0`))}return n}function j(e){return[...e.complementarias].sort((e,t)=>t.localeCompare(e))}function M(e){return e.replace(/\D/g,``).slice(0,10)}function N(e){return e?Number(e).toLocaleString(`es-VE`,{maximumFractionDigits:0}):``}function P(e){let n={};for(let r of D){let i=(e[r.baseBox]??``).trim();n[r.baseBox]=i===``?null:r.quantity?Number(i):t(i)}return n}function F(e){return Object.values(P(e)).some(e=>e!==null)}function I(e){let t={};for(let r of D){let i=L(e,r.baseBox);i!==null&&(t[r.baseBox]=r.quantity?String(Math.trunc(i)):n(i))}return t}function L(e,t){return e?.items.find(e=>e.numero===t)?.monto??null}async function R(e,t,r,i){let a=Number(r.slice(0,4)),s=Number(r.slice(4,6)),u=new Date(a,s,0).getDate(),p=String(s).padStart(2,`0`);return d({seniatLogoDataUrl:await l(c),rif:i.rif,fullName:i.fullName,taxpayerType:i.taxpayerType,regionalOffice:i.regionalOffice,documentNumber:e.numeroDocumento,periodStart:`01/${p}/${a}`,periodEnd:`${String(u).padStart(2,`0`)}/${p}/${a}`,dueDate:o(e.fechaVencimiento),amount:n(e.monto),formNumber:e.codigoForma||`99022`,portion:`${e.porcion} DE ${Math.max(t,e.porcion)}`,pucCode:f[22]})}async function z(e,t,n){let[r,i]=await Promise.all([l(c),l(s)]);return E({seniatLogoDataUrl:r,mppLogoDataUrl:i,numeroDeclaracion:t.numeroDeclaracion,tipo:e.tipo,periodo:e.periodo,rif:n.rif,nombre:n.fullName,representanteLegal:n.legalRepresentative,rows:D.map(t=>({item:t.item,label:t.label,unit:t.unit,baseBox:t.baseBox,taxBox:t.taxBox,quantity:t.quantity,base:L(e,t.baseBox),tax:L(e,t.taxBox)})),total:e.total??t.totalAPagar})}function B(e,t){return z({tipo:e.tipo,periodo:e.periodo,items:e.items,total:L(e,`90`)},{numeroDeclaracion:e.numeroDeclaracion,totalAPagar:e.montoAPagar??0},t)}export{x as _,B as a,m as b,k as c,F as d,I as f,b as g,w as h,R as i,O as l,M as m,P as n,j as o,L as p,z as r,A as s,D as t,N as u,C as v,g as x,S as y};