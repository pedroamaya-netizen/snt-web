import{E as e,j as t,k as n,n as r,w as i}from"./useResource-Dqc0iPjj.js";import{I as a}from"./chunk-62JRHF6Z-FLvuof1D.js";function o(e){return`${e.slice(4,6)}/${e.slice(0,4)}`}function s(e,t){let n=Number(e.slice(0,4)),r=Number(e.slice(4,6)),i=String(r).padStart(2,`0`),a=new Date(n,r,0).getDate();return t===1?{desde:`${n}-${i}-01`,hasta:`${n}-${i}-15`}:{desde:`${n}-${i}-16`,hasta:`${n}-${i}-${String(a).padStart(2,`0`)}`}}function c(e){return`${String(e).replace(`.`,`,`)}%`}function l(e){return e.toUpperCase()===`COMPLEMENTARIA`?`COMPLEMENTARIA`:`ORIGINARIA`}function u(e){let r=n(e),i=s(r.periodo,r.quincena),u=r.fechaDeclaracion?a(r.fechaDeclaracion):`—`;return`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Forma 99021 – SENIAT</title>
  <style>
    @page { size: Letter portrait; margin: 0; }
    @media print { html, body { margin: 0; padding: 0; } * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; } }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: Georama, Roboto, "Helvetica Neue", Arial, sans-serif; background: #f0f2f8; color: #17203A; }
    .page { width: 8.5in; min-height: 11in; padding: 0.4in; background: white; margin: 0 auto; }
    .hdr { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; margin-bottom: 16px; }
    .hdr img { height: 64px; object-fit: contain; display: block; }
    .hdr-title { text-align: center; flex: 1; }
    .hdr-title h1 { font-size: 13px; font-weight: 700; }
    .hdr-title .forma { font-size: 11px; font-weight: 700; color: #3158B8; margin-top: 4px; }
    .hdr-right { text-align: right; font-size: 10px; color: #687087; }
    .hdr-right strong { display: block; color: #17203A; font-size: 12px; }
    .section-bar { background: #EEF3FF; border: 1px solid #D8DDEA; font-size: 10px; font-weight: 700; color: #24285A; padding: 3px 8px; margin-top: 10px; text-align: center; }
    table { width: 100%; border-collapse: collapse; margin-top: 2px; font-size: 10px; }
    th, td { border: 1px solid #D8DDEA; padding: 4px 8px; text-align: center; }
    th { background: #F0F2F8; font-size: 8.5px; text-transform: uppercase; color: #687087; }
    td.label { text-align: right; font-weight: 700; }
    td.concept, th.concept { text-align: left; }
    td.num { text-align: right; font-variant-numeric: tabular-nums; }
    tr.total td { background: #F0F2F8; font-size: 11px; }
    td.amt { text-align: right; font-variant-numeric: tabular-nums; width: 180px; font-weight: 700; }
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
      <img src="${r.seniatLogoDataUrl}" alt="SENIAT">
      <div class="hdr-title">
        <h1>IMPUESTO A LAS GRANDES TRANSACCIONES FINANCIERAS</h1>
        <div class="forma">FORMA 99021</div>
      </div>
      <div class="hdr-right">N.º de Declaración<strong class="nowrap">${r.numeroDeclaracion}</strong></div>
    </div>

    <div class="section-bar">DATOS DEL CONTRIBUYENTE</div>
    <table>
      <tr><th>N.º R.I.F.</th><th colspan="4">Nombre del Contribuyente o Razón Social</th></tr>
      <tr><td class="nowrap">${r.rif}</td><td colspan="4">${r.nombre}</td></tr>
      <tr><th>Tipo de Declaración</th><th>Período</th><th>Quincena</th><th>Fecha de Declaración</th><th>Fecha de Vencimiento</th></tr>
      <tr>
        <td>${l(r.tipo)}</td>
        <td class="nowrap">${o(r.periodo)}</td>
        <td class="nowrap">${a(i.desde)} al ${a(i.hasta)}</td>
        <td class="nowrap">${u}</td>
        <td class="nowrap">${r.fechaVencimiento?a(r.fechaVencimiento):`—`}</td>
      </tr>
    </table>

    <div class="section-bar">II.- DETALLE DE LA DECLARACIÓN</div>
    <table>
      <tr><th class="concept">Concepto</th><th>Alícuota</th><th>Cantidad de Operaciones</th><th>Base Imponible</th></tr>
      ${r.items.length>0?r.items.map(e=>`<tr><td class="concept">${e.descripcion}</td><td>${c(e.alicuota)}</td><td class="num">${e.cantidadOperacion}</td><td class="num">${t(e.baseImponible)}</td></tr>`).join(``):`<tr><td colspan="4">Sin operaciones declaradas</td></tr>`}
      <tr class="total"><td class="label" colspan="3">Total Impuesto a Pagar</td><td class="amt">${t(r.impuesto)}</td></tr>
    </table>


    <div class="jurada">
      <div>
        Juro que los datos contenidos en esta declaración han sido determinados con base a las disposiciones legales y
        examinados por mi persona: ${r.nombre}
        <div class="fecha"><span>Fecha:</span><span>${u}</span></div>
      </div>
      <div>
        Yo, ${r.nombre}, con el RIF N° ${r.rif}. Declaro que los datos y cifras que aparecen en la declaración son una
        copia fiel y exacta de los datos contenidos en los registros de contabilidad y control tributario que han sido
        llenados conforme a la ley.
      </div>
    </div>
  </div>
</body>
</html>`}var d=`/api/igtf/declarations`;function f(t,n){if(t instanceof e)return t;if(t instanceof i){let r=t.response?.data;return new e(`validation`,r?.message??r?.detail??n)}return new e(`validation`,n)}async function p(e,t){try{return(await e()).data}catch(e){throw f(e,t)}}function m(){return p(()=>r.get(`${d}/periods`),`No se pudo consultar los períodos del IGTF.`)}function h(){return p(()=>r.get(`${d}/items`),`No se pudo consultar los ítems de la Forma 99021.`)}function g(e,t,n=`ORDINARIA`){let i=n===`COMPLEMENTARIA`?{periodo:e,quincena:t,tipo:n}:{periodo:e,quincena:t};return p(()=>r.post(d,i),`No se pudo iniciar la declaración del IGTF.`)}function _(e){return p(()=>r.get(d,{params:{id:e}}),`No se pudo consultar la declaración del IGTF.`)}function v(e,t){return p(()=>r.put(`${d}/items`,t,{params:{id:e}}),`No se pudieron guardar los ítems de la declaración.`)}function y(e){return p(()=>r.post(`${d}/register`,void 0,{params:{id:e}}),`No se pudo registrar la declaración del IGTF.`)}function b(e){return p(()=>r.get(`${d}/history`,{params:{anio:e}}),`No se pudo consultar el historial de declaraciones.`)}function x(e){return p(()=>r.get(`${d}/${e}`),`No se pudo consultar la declaración del IGTF.`)}export{m as a,v as c,h as i,u as l,_ as n,g as o,b as r,y as s,x as t,s as u};