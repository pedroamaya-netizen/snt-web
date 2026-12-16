import{E as e,j as t,k as n,n as r,w as i}from"./useResource-Dqc0iPjj.js";import{$ as a,I as o,J as s,Q as c,U as l,V as u,X as d,Z as f}from"./chunk-62JRHF6Z-FLvuof1D.js";import{t as p}from"./seniat-logo-vertical-positivo-BD6J4EkU.js";import{a as m}from"./rifDocument-n0Dl5AxM.js";import{a as h}from"./paymentCommitmentDocument-B6mkpWTr.js";function g(e){let r=n(e),i=r.property,a=r.sellers.map(e=>`<tr><td>${e.name}</td><td class="ctr">${e.birthDate}</td><td class="ctr">${e.rif}</td><td class="num">${e.tax===null?``:t(e.tax)}</td></tr>`).join(``),o=r.buyers.length?r.buyers.map(e=>`<tr><td>${e.name}</td><td class="ctr">${e.birthDate}</td><td class="ctr">${e.nationalId}</td><td class="ctr">${e.rif}</td></tr>`).join(``):`<tr><td colspan="4" class="ctr empty">Sin adquirientes registrados</td></tr>`;return`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Forma 99033 – SENIAT</title>
  <style>
    @page { size: Letter portrait; margin: 0; }
    @media print { html, body { margin: 0; padding: 0; } * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; } }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: Arial, Helvetica, sans-serif; background: #fff; color: #000; }
    .page { width: 8.5in; min-height: 11in; padding: 0.4in; background: white; margin: 0 auto; }
    table { width: 100%; border-collapse: collapse; font-size: 10px; }
    th, td { border: 1px solid #000; padding: 4px 6px; vertical-align: middle; }
    th { font-weight: 400; text-align: center; }
    .hdr td { height: 88px; }
    .hdr img { height: 64px; object-fit: contain; display: block; margin: 0 auto; }
    .hdr .title { width: 40%; text-align: center; font-weight: 700; font-size: 11px; line-height: 1.35; }
    .hdr .title .forma { margin-top: 12px; }
    .hdr .no { width: 30%; text-align: center; font-weight: 700; font-size: 11px; vertical-align: bottom; }
    .section-title { text-align: center; font-size: 12px; margin: 10px 0 4px; }
    .ctr { text-align: center; }
    .num { text-align: right; font-variant-numeric: tabular-nums; }
    .box { text-align: center; }
    /* Fixed columns, so each box and its label take the same share of the row, as the legacy: thirds in B, halves in C. */
    table.grid { table-layout: fixed; }
    .empty { color: #555; font-style: italic; }
    .address td { height: 34px; vertical-align: top; }
    .juradas { display: flex; gap: 8px; margin-top: 40px; font-size: 9px; }
    .juradas div { flex: 1; border: 1px solid #000; padding: 4px 6px; min-height: 64px; display: flex; flex-direction: column; justify-content: space-between; }
  </style>
</head>
<body>
  <div class="page">
    <table class="hdr">
      <tr>
        <td><img src="${r.seniatLogoDataUrl}" alt="SENIAT"></td>
        <td class="title">DECLARACIÓN Y PAGO DE<br>ENAJENACIÓN DE INMUEBLES PARA<br>PERSONAS NATURALES Y JURÍDICAS<div class="forma">FORMA 99033</div></td>
        <td class="no">N°<br>${r.numeroDeclaracion}</td>
      </tr>
    </table>

    <div class="section-title">A.- IDENTIFICACIÓN DEL ENAJENANTE</div>
    <table>
      <tr><th>APELLIDOS Y NOMBRES O RAZÓN SOCIAL</th><th style="width:16%">FECHA DE<br>NACIMIENTO</th><th style="width:20%">RIF</th><th style="width:14%">IMPUESTO</th></tr>
      ${a}
    </table>

    <div class="section-title">B.- DATOS DEL INMUEBLE O DERECHO INMOBILIARIO OBJETO A ENAJENACIÓN</div>
    <table class="grid">
      <colgroup><col style="width:5%"><col style="width:28.33%"><col style="width:5%"><col style="width:28.33%"><col style="width:5%"><col></colgroup>
      <tr><th class="box">20</th><th>UBICACIÓN DE INMUEBLE</th><th class="box">21</th><th>TIPO DE INMUEBLE</th><th class="box">22</th><th>FECHA ADQUISICIÓN</th></tr>
      <tr><td colspan="2" class="ctr">${i.location}</td><td colspan="2" class="ctr">${i.propertyType}</td><td colspan="2" class="ctr">${i.acquisitionDate}</td></tr>
      <tr><th class="box">23</th><th>UBICACIÓN DEL REGISTRO, JUZGADO O NOTARÍA DONDE SE REGISTRÓ LA OPERACIÓN</th><th class="box">24</th><th>NÚMERO DEL DOCUMENTO</th><th class="box">25</th><th>NÚMERO DE TOMO</th></tr>
      <tr><td colspan="2" class="ctr">${i.registryOffice}</td><td colspan="2" class="ctr">${i.documentNumber}</td><td colspan="2" class="ctr">${i.volume}</td></tr>
      <tr><th class="box">26</th><th>NÚMERO DE PROTOCOLO</th><th class="box">27</th><th>CIUDAD O LUGAR</th><th class="box">28</th><th>FECHA REGISTRO</th></tr>
      <tr><td colspan="2" class="ctr">${i.protocol}</td><td colspan="2" class="ctr">${i.cityOrPlace}</td><td colspan="2" class="ctr">${i.registrationDate}</td></tr>
      <tr><th colspan="6">DIRECCIÓN</th></tr>
      <tr class="address"><td colspan="6">${i.address}</td></tr>
    </table>

    <div class="section-title">C.- TIPO DE OPERACIÓN</div>
    <table class="grid">
      <colgroup><col style="width:7%"><col style="width:43%"><col style="width:7%"><col></colgroup>
      <tr><th class="box">29</th><th>TIPO OPERACIÓN</th><th class="box">30</th><th>FORMA PAGO</th></tr>
      <tr><td colspan="2" class="ctr">${r.operationType}</td><td colspan="2" class="ctr">${r.paymentMethod}</td></tr>
    </table>

    <div class="section-title">D.- IDENTIFICACIÓN DEL ADQUIRIENTE</div>
    <table>
      <tr><th>APELLIDOS Y NOMBRES O RAZÓN SOCIAL</th><th style="width:15%">FECHA DE<br>NACIMIENTO</th><th style="width:15%">CÉDULA DE<br>IDENTIDAD</th><th style="width:16%">NÚMERO DE RIF</th></tr>
      ${o}
    </table>

    <div class="section-title">E.- DETERMINACIÓN DEL IMPUESTO A PAGAR</div>
    <table>
      <tr><td class="box" style="width:5%">40</td><td>MONTO DE LA ENAJENACIÓN</td><td class="box" style="width:7%">121</td><td class="num" style="width:30%">${t(r.amount)}</td></tr>
      <tr><td class="box">41</td><td>TOTAL IMPUESTO A PAGAR: 0,5% SOBRE EL PRECIO DE LA ENAJENACIÓN</td><td class="box">90</td><td class="num">${t(r.tax)}</td></tr>
    </table>

    <div class="juradas">
      <div>
        <span>Juro que los datos contenidos en esta declaración han sido determinados con base a las disposiciones legales y examinados por mi persona: ${r.declarantName}</span>
        <span>Fecha: ${r.fechaDeclaracion}</span>
      </div>
      <div>
        <span>Yo, ${r.declarantName}, con el RIF N° ${r.declarantRif}. Declaro que los datos y cifras que aparecen en la declaración son una copia fiel y exacta de los datos contenidos en los registros de contabilidad y control tributario que han sido llenados conforme a la ley</span>
      </div>
    </div>
  </div>
</body>
</html>`}var _=`/api/enajenacion/declarations`;function v(t,n){if(t instanceof e)return t;if(t instanceof i){let r=t.response?.data;return new e(`validation`,r?.message??r?.detail??n)}return new e(`validation`,n)}async function y(e,t){try{return(await e()).data}catch(e){throw v(e,t)}}function b(e){return y(()=>r.get(`${_}/catalogs`,{params:{nombre:e}}),`No se pudo consultar el catálogo.`)}function x(e){return y(()=>r.post(_,e?{periodo:e}:{}),`No se pudo abrir la declaración.`)}function S(e){return y(()=>r.get(`${_}/${e}`),`No se pudo consultar la declaración.`)}function C(e,t,n){return y(()=>r.put(`${_}/${e}/operation`,{tipoOperacion:t,formaPago:n}),`No se pudo guardar el tipo de operación.`)}function w(e,t,n){return y(()=>r.post(`${_}/${e}/${t}`,{documento:n}),t===`sellers`?`No se pudo agregar el enajenante.`:`No se pudo agregar el adquiriente.`)}async function T(e,t,n){await y(()=>r.delete(`${_}/${e}/${t}/${encodeURIComponent(n)}`),t===`sellers`?`No se pudo quitar el enajenante.`:`No se pudo quitar el adquiriente.`)}function E(e,t){return y(()=>r.put(`${_}/${e}/property`,t),`No se pudieron guardar los datos del inmueble.`)}function D(e,t,n){return y(()=>r.post(`${_}/${e}/tax-preview`,{montoEnajenacion:t},{signal:n}),`No se pudo calcular el impuesto.`)}function O(e,t){return y(()=>r.put(`${_}/${e}/amount`,{montoEnajenacion:t}),`No se pudo guardar el monto.`)}function k(e){return y(()=>r.post(`${_}/${e}/definitive`),`No se pudo registrar la declaración.`)}function A(e){return y(()=>r.get(`${_}/${e}/payment-slip`),`No se pudo consultar la planilla de pago.`)}function j(e={}){let t=Object.fromEntries(Object.entries(e).filter(([,e])=>e!==void 0&&e!==``));return y(()=>r.get(`${_}/history`,{params:t}),`No se pudo consultar el historial.`)}var M=e=>(e??``).trim().toLocaleUpperCase(`es-VE`),N=(e,t)=>{let n=t==null?``:String(t);return e?.find(e=>e.code===n)?.description??n},P=e=>e().catch(()=>null);async function F(e){let t=e.estado??``,n=e.municipio??``,[r,i,o,p,m,h,g]=await Promise.all([P(a),t?P(()=>l(t)):Promise.resolve(null),t&&n?P(()=>s(t,n)):Promise.resolve(null),P(f),P(c),P(u),P(d)]);return{estado:N(r,e.estado),municipio:N(i,e.municipio),parroquia:N(o,e.parroquia),tipoVialidad:N(p,e.tipoVialidad),tipoSector:N(m,e.tipoSector),tipoEdificacion:N(h,e.tipoEdificacion),oficinaRegistro:N(g,e.oficinaRegistro)}}function I(e,t){return[t.municipio&&`Municipio ${t.municipio}`,t.parroquia&&`Parroquia ${t.parroquia}`,`${t.tipoVialidad} ${e.descripcionVialidad??``}`,`${t.tipoSector} ${e.descripcionSector??``}`,e.descripcionEdificacion,e.direccion].map(M).filter(Boolean).join(`, `)}function L(e,t,n){let r=e.inmueble,i=e.montoImpuestoPagar??0,a=e=>e?o(e):``;return{seniatLogoDataUrl:n,numeroDeclaracion:String(e.numero),fechaDeclaracion:a(e.fechaRegistro),declarantName:M(e.declarante.nombre),declarantRif:e.declarante.rif,sellers:e.enajenantes.map(t=>({name:M(t.nombre),birthDate:``,rif:t.rif,tax:t.rif===e.declarante.rif?i:null})),property:{location:M(t?.estado??r?.estado),propertyType:M(t?.tipoEdificacion??r?.tipoEdificacion),acquisitionDate:a(r?.fechaAdquisicion),registryOffice:M(t?.oficinaRegistro??String(r?.oficinaRegistro??``)),documentNumber:M(r?.numeroDocumento),volume:M(r?.tomo),protocol:M(r?.protocolo),cityOrPlace:M(r?.ciudad),registrationDate:a(r?.fechaRegistro),address:r&&t?I(r,t):``},operationType:M(e.descripcionTipoOperacion),paymentMethod:M(e.descripcionFormaPago),buyers:e.adquirientes.map(e=>({name:M(e.nombre),birthDate:``,nationalId:``,rif:e.rif})),amount:e.montoEnajenacion??0,tax:i}}async function R(e){let[t,n]=await Promise.all([S(e),m(p)]);return g(L(t,t.inmueble?await F(t.inmueble):null,n))}async function z(e){let[n,r]=await Promise.all([A(e),m(p)]);return h({seniatLogoDataUrl:r,rif:n.rif,fullName:n.nombreContribuyente??``,taxpayerType:n.claseContribuyente??`—`,regionalOffice:n.gerencia??`—`,documentNumber:n.numeroCompromiso,periodStart:o(n.desde),periodEnd:o(n.hasta),dueDate:o(n.fechaVencimiento),amount:t(n.monto),pucCode:n.codigoPlanUnicoCuenta,pucDescription:n.descripcionPlanUnicoCuenta})}var B=e=>`enajenacion-inmuebles-declaracion-99033-${e}.pdf`,V=e=>`enajenacion-inmuebles-forma-99033-${e}.pdf`;export{w as a,b as c,D as d,T as f,E as h,V as i,j as l,C as m,z as n,k as o,O as p,B as r,S as s,R as t,x as u};