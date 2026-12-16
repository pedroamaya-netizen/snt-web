import{E as e,I as t,j as n,k as r,n as i,w as a}from"./useResource-Dqc0iPjj.js";import{I as o,T as s}from"./chunk-62JRHF6Z-FLvuof1D.js";import{t as c}from"./seniat-logo-vertical-positivo-BD6J4EkU.js";import{c as l,o as u}from"./certificateVisibility-CfhrRfyI.js";import{a as d}from"./rifDocument-n0Dl5AxM.js";import{n as f}from"./officialForms-BPkRs7mY.js";import{r as p}from"./paymentCommitmentDocument-B6mkpWTr.js";var m=[`ENERO`,`FEBRERO`,`MARZO`,`ABRIL`,`MAYO`,`JUNIO`,`JULIO`,`AGOSTO`,`SEPTIEMBRE`,`OCTUBRE`,`NOVIEMBRE`,`DICIEMBRE`];function h(e){return`${m[Number(e.slice(4,6))-1]??e.slice(4,6)} ${e.slice(0,4)}`}function g(e){let t=Number(e.slice(0,4)),n=Number(e.slice(4,6));if(!t||!n)return e;let r=new Date(t,n,0).getDate(),i=String(n).padStart(2,`0`);return`01/${i}/${t} ${String(r).padStart(2,`0`)}/${i}/${t}`}function _(e){let{seniatLogoDataUrl:i,detail:a}=r(e),s=e=>a.items.find(t=>t.idItem===e)?.valor,c=a.nombreContribuyente??`—`,l=a.fechaDeclaracion?o(a.fechaDeclaracion):`—`,u=e=>n(typeof e==`number`?e:t(e??`0`)),d=[[`1`,`Cantidad Empleados`,s(60)??`—`],[`2`,`Total de Salarios y Bonificaciones de carácter no salarial`,u(s(61)??a.montoDeclaracion)],[`90`,`Total a Pagar (Total de Salarios y Bonificaciones de carácter no salarial × Alícuota)`,u(s(59)??a.impuesto)]];return`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Forma 99019 – SENIAT</title>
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
    .hdr-title h1 { font-size: 13px; font-weight: 700; margin-top: 2px; }
    .hdr-right { text-align: right; font-size: 10px; color: #687087; }
    .hdr-right strong { display: block; color: #17203A; font-size: 12px; }
    .section-bar { background: #EEF3FF; border: 1px solid #D8DDEA; font-size: 10px; font-weight: 700; color: #24285A; padding: 3px 8px; margin-top: 10px; }
    table { width: 100%; border-collapse: collapse; margin-top: 2px; font-size: 10px; }
    th, td { border: 1px solid #D8DDEA; padding: 4px 8px; text-align: left; }
    th { background: #F0F2F8; font-size: 8.5px; text-transform: uppercase; color: #687087; }
    td.item { text-align: center; width: 40px; color: #3158B8; font-weight: 600; }
    td.amt { text-align: right; font-variant-numeric: tabular-nums; width: 180px; }
    tr.total td { font-weight: 700; background: #F6F8FC; }
    .nowrap { white-space: nowrap; }
    .jurada { display: grid; grid-template-columns: 1fr 1fr; margin-top: 14px; border: 1px solid #17203A; font-size: 10px; line-height: 1.45; }
    .jurada > div { padding: 6px 8px; text-align: justify; }
    .jurada > div + div { border-left: 1px solid #17203A; }
    .jurada .fecha { display: flex; gap: 48px; margin-top: 10px; }
  </style>
</head>
<body>
  <div class="page">
    <div class="hdr">
      <img src="${i}" alt="SENIAT">
      <div class="hdr-title">
        <div class="forma">FORMA 99019</div>
        <h1>${f(`99019`)}</h1>
      </div>
      <div class="hdr-right">N.º de Declaración<strong class="nowrap">${a.numeroDeclaracion}</strong></div>
    </div>

    <div class="section-bar">DATOS DEL CONTRIBUYENTE</div>
    <table>
      <tr><th>R.I.F.</th><th colspan="3">Nombre o Razón Social</th></tr>
      <tr><td class="nowrap">${a.rif}</td><td colspan="3">${a.nombreContribuyente??`—`}</td></tr>
      <tr><th>Tipo de Declaración</th><th>Período</th><th>Fecha de Declaración</th><th>Fecha de Vencimiento</th></tr>
      <tr><td>${a.descripcionTipoDeclaracion??`ORIGINARIA`}</td><td class="nowrap">${g(a.periodo)}</td><td>${l}</td><td>${a.fechaLimite?o(a.fechaLimite):`—`}${a.extemporaneo?` (extemporánea)`:``}</td></tr>
    </table>

    <div class="section-bar">DETERMINACIÓN DEL APORTE</div>
    <table>
      <tr><th>Ítem</th><th>Descripción</th><th style="text-align:right">Valor</th></tr>
      ${d.map(([e,t,n])=>`<tr${e===`90`?` class="total"`:``}><td class="item">${e}</td><td>${t}</td><td class="amt">${n}</td></tr>`).join(``)}
    </table>

    <div class="jurada">
      <div>
        Juro que los datos contenidos en esta declaración han sido determinados con base a las disposiciones legales y
        examinados por mi persona: ${c}
        <div class="fecha"><span>Fecha:</span><span>${l}</span></div>
      </div>
      <div>
        Yo, ${c}, con el RIF N° ${a.rif}. Declaro que los datos y cifras que aparecen en la declaración son una
        copia fiel y exacta de los datos contenidos en los registros de contabilidad y control tributario que han sido
        llenados conforme a la ley.
      </div>
    </div>
  </div>
</body>
</html>`}var v=`/api/dpp/declarations`;function y(t,n){if(t instanceof e)return t;if(t instanceof a){let r=t.response?.data;return new e(`validation`,r?.message??r?.detail??n)}return new e(`validation`,n)}async function b(e,t){try{return(await e()).data}catch(e){throw y(e,t)}}function x(e){return b(()=>i.get(`${v}/period`,{params:{periodo:e}}),`No se pudo consultar el período.`)}function S(e){return b(()=>i.post(`${v}/calculation`,e),`No se pudo calcular la declaración.`)}function C(e){return b(()=>i.post(v,e),`No se pudo registrar la declaración.`)}function w(e){return b(()=>i.get(`${v}/history`,{params:{anio:e}}),`No se pudo consultar el historial de declaraciones.`)}function T(e){return b(()=>i.get(`${v}/${e}`),`No se pudo consultar la declaración.`)}function E(e){return b(()=>i.get(`${v}/${e}/certificate`),`No se pudo consultar el certificado.`)}function D(e){return b(()=>i.get(`${v}/${e}/payment-slip`),`No se pudo consultar la planilla de pago.`)}async function O(e){let[t,n]=await Promise.all([E(e),d(c)]),r=l(`19`);return u({seniatLogoDataUrl:n,certificateNumber:t.numeroCertificado,tituloImpuesto:r.tituloImpuesto,impuestoDescripcion:r.impuestoDescripcion,forma:r.forma,formularioNumero:t.numeroDeclaracion,periodStart:o(t.desde),periodEnd:o(t.hasta),fullName:t.nombreContribuyente??``,rif:t.rif,processedDate:t.fechaDeclaracion?o(t.fechaDeclaracion):`—`})}async function k(e,t){let[r,i]=await Promise.all([D(e),d(c)]);return p({seniatLogoDataUrl:i,rif:r.rif,fullName:r.nombreContribuyente??``,taxpayerType:s(r.descripcionTipoContribuyente?.trim()||t)||`—`,regionalOffice:r.gerencia??`—`,documentNumber:r.numeroCompromiso,periodStart:o(r.desde),periodEnd:o(r.hasta),dueDate:o(r.fechaVencimiento),amount:n(r.monto),pucCode:r.codigoPlanUnicoCuenta??`—`})}async function A(e,t){let[n,r]=await Promise.all([T(e),d(c)]);return _({seniatLogoDataUrl:r,detail:n,alicuota:t})}export{w as a,h as c,S as i,A as n,x as o,k as r,C as s,O as t};