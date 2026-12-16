import{j as e,k as t}from"./useResource-Dqc0iPjj.js";import{I as n}from"./chunk-62JRHF6Z-FLvuof1D.js";import{Ht as r}from"./index-CVFu6HZY.js";import{t as i}from"./seniat-logo-vertical-positivo-BD6J4EkU.js";import{a}from"./rifDocument-n0Dl5AxM.js";import{n as o}from"./customsFeesService-exxURNZw.js";function s(r){let i=t(r),a=i.form,o=a.textos;return`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Forma ${a.forma} – SENIAT</title>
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
    .hdr-right { text-align: right; font-size: 10px; color: #687087; line-height: 1.5; }
    .hdr-right strong { display: block; color: #17203A; font-size: 12px; }
    .section-bar { background: #EEF3FF; border: 1px solid #D8DDEA; font-size: 10px; font-weight: 700; color: #24285A; padding: 3px 8px; margin-top: 10px; }
    table { width: 100%; border-collapse: collapse; margin-top: 2px; font-size: 10px; }
    th, td { border: 1px solid #D8DDEA; padding: 4px 8px; text-align: left; vertical-align: top; }
    th { background: #F0F2F8; font-size: 8.5px; font-weight: 700; color: #687087; text-transform: uppercase; width: 30%; }
    td.num { text-align: right; font-variant-numeric: tabular-nums; width: 180px; }
    tr.total td { background: #F0F2F8; font-weight: 700; font-size: 11px; }
    .nowrap { white-space: nowrap; }
    .leyenda { margin-top: 14px; border: 1px solid #17203A; padding: 6px 8px; font-size: 10px; line-height: 1.45; text-align: justify; }
    .pie { margin-top: 8px; font-size: 10px; font-weight: 700; text-align: center; }
    .footer { display: flex; align-items: center; justify-content: space-between; border-top: 1px solid #D8DDEA; padding-top: 10px; margin-top: 16px; }
    .footer img { height: 30px; max-width: 180px; object-fit: contain; display: block; }
    .footer-note { font-size: 9px; color: #9AA1B4; text-align: right; }
  </style>
</head>
<body>
  <div class="page">
    <div class="hdr">
      <img src="${i.seniatLogoDataUrl}" alt="SENIAT">
      <div class="hdr-title">
        <div class="forma">FORMA ${a.forma}</div>
        <h1>${o.titulo}</h1>
      </div>
      <div class="hdr-right">
        N.º de Autoliquidación<strong class="nowrap">${a.numeroAutoliquidacion}</strong>
        Expediente<strong class="nowrap">${a.expediente}</strong>
      </div>
    </div>

    <div class="section-bar">DATOS DEL CONTRIBUYENTE</div>
    <table>
      <tr><th>N.º R.I.F.</th><td class="nowrap">${a.contribuyente.rif}</td></tr>
      <tr><th>Nombre o Razón Social</th><td>${a.contribuyente.nombre}</td></tr>
      <tr><th>Domicilio Fiscal</th><td>${a.contribuyente.direccion}</td></tr>
    </table>

    ${a.agente?`<div class="section-bar">${o.tituloBloqueAgente}</div>
    <table>
      <tr><th>N.º R.I.F.</th><td class="nowrap">${a.agente.rif}</td></tr>
      <tr><th>${o.etiquetaNombreAgente}</th><td>${a.agente.nombre}</td></tr>
    </table>`:``}

    <div class="section-bar">DATOS DE LA OPERACIÓN</div>
    <table>
      <tr><th>Dependencia</th><td>${a.dependencia}</td></tr>
      <tr><th>Unidad de Adscripción</th><td>${a.unidadAdscripcion}</td></tr>
      <tr><th>Fecha de Autoliquidación</th><td class="nowrap">${n(a.fechaAutoliquidacion)}</td></tr>
      <tr><th>${o.encabezadoCodigo}</th><td class="nowrap">${a.codigoOperacion.formato}</td></tr>
      <tr><th>Concepto</th><td>${a.concepto}</td></tr>
    </table>

    <table style="margin-top: 14px">
      <tr><td>${o.etiquetaValorUt}</td><td class="num">Bs. ${e(a.valorUt)}</td></tr>
      <tr class="total"><td>Total a Pagar (Bs.)</td><td class="num">${e(a.monto)}</td></tr>
    </table>

    <div class="leyenda">${o.leyenda}</div>
    <div class="pie">${o.pie}</div>

    <div class="footer">
      <img src="${i.mppLogoDataUrl}" alt="Ministerio del Poder Popular de Economía y Finanzas">
      <div class="footer-note">Vista previa generada por el Portal del Contribuyente</div>
    </div>
  </div>
</body>
</html>`}var c={tipoConsulta:`ARANCELARIA`,title:`Por consulta de clasificación arancelaria`,byQuery:`por consulta de clasificación arancelaria`,choosesService:!0},l={tipoConsulta:`VALOR`,title:`Por consulta de valor`,byQuery:`por consulta de valor`,choosesService:!1};function u(e){return e.toUpperCase().replace(/[^A-Z0-9]/g,``)}function d(e){return/^[VEPJG]\d{9}$/.test(u(e))}function f(e){let t=e.forma===`79084`?`tasa por servicio de aduana SENIAT`:`tributos nacionales`;return e.tipo===`COMPROMISO_PAGO`?`Compromiso de pago de la autoliquidación de ${t}`:`Autoliquidación de ${t}`}async function p(e){let[t,n,c]=await Promise.all([o(e),a(i),a(r)]);return s({seniatLogoDataUrl:n,mppLogoDataUrl:c,form:t})}export{d as a,f as i,l as n,u as o,p as r,c as t};