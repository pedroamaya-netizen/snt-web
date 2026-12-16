import{E as e,k as t}from"./useResource-Dqc0iPjj.js";import{I as n}from"./chunk-62JRHF6Z-FLvuof1D.js";import{r}from"./declarationEstado-Y79bubrw.js";var i={26:{impuestoDescripcion:`Impuesto Sobre La Renta`,forma:`99026`,tituloImpuesto:`ISLR`},25:{impuestoDescripcion:`Impuesto Sobre La Renta`,forma:`99025`,tituloImpuesto:`ISLR`},30:{impuestoDescripcion:`Impuesto Al Valor Agregado`,forma:`99030`,tituloImpuesto:`IVA`},35:{impuestoDescripcion:`Impuesto Al Valor Agregado (Régimen de Retención de IVA)`,forma:`99035`,tituloImpuesto:`IVA`},74:{impuestoDescripcion:`Impuesto Sobre La Renta (Retenciones de Salarios y Otras Retenciones)`,forma:`99074`,tituloImpuesto:`ISLR`},75:{impuestoDescripcion:`Impuesto Sobre La Renta`,forma:`99075`,tituloImpuesto:`ISLR`},76:{impuestoDescripcion:`Impuesto Sobre La Renta`,forma:`99076`,tituloImpuesto:`ISLR`},19:{impuestoDescripcion:`Impuesto Para La Protección De Las Pensiones`,forma:`99019`,tituloImpuesto:`PROTECCIÓN DE PENSIONES`},24:{impuestoDescripcion:`Inversiones En Jurisdicciones De Baja Imposicion Fiscal`,forma:`99024`,tituloImpuesto:`JBIF`},21:{impuestoDescripcion:`Impuesto A Las Grandes Transacciones Financieras`,forma:`99021`,tituloImpuesto:`Impuesto a las Grandes Transacciones Financieras`},22:{impuestoDescripcion:`Juegos De Envite Y Azar`,forma:`99022`,tituloImpuesto:`JEA`},16:{impuestoDescripcion:`Tasas E Impuestos`,forma:`99016`,tituloImpuesto:`TASAS E IMPUESTOS`}};function a(e){return i[e]??null}function o(e){let t=/^(\d{2})\/(\d{4})$/.exec(e);if(!t)return null;let[,n,r]=t,i=new Date(Number(r),Number(n),0).getDate();return{start:`01/${n}/${r}`,end:`${String(i).padStart(2,`0`)}/${n}/${r}`}}function s(e){let t=/^(\d{2})\/(\d{4})$/.exec(e);if(!t)return null;let[,n,r]=t,i=Number(n),a=Number(r),o=new Date(a,i,0).getDate(),s=i===12?1:i+1,c=i===12?a:a-1;return{start:`01/${String(s).padStart(2,`0`)}/${c}`,end:`${String(o).padStart(2,`0`)}/${n}/${a}`}}function c(e,t){return[`30`,`74`,`75`,`76`,`22`].includes(e)?o(t):s(t)}function l(e){let r=t(e);return`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Certificado de Declaración – SENIAT</title>
  <style>
    @page { size: Letter portrait; margin: 0; }
    @media print {
      html, body { margin: 0; padding: 0; }
      * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: Georama, Roboto, "Helvetica Neue", Arial, sans-serif; background: #f0f2f8; color: #17203A; }
    .page { width: 8.5in; min-height: 11in; padding: 0.6in; background: white; margin: 0 auto; }
    .hdr { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 36px; }
    .hdr img { height: 64px; object-fit: contain; display: block; }
    .hdr .nro { font-size: 13px; font-weight: 700; }
    .title { text-align: center; font-size: 16px; font-weight: 700; line-height: 1.6; margin-bottom: 36px; text-transform: uppercase; }
    /* Justified, as SENIAT asked (QA observation 05/11/2026). It was moved to the left for QA-018 (overlapping glyphs
       after each bold value); the real cause was the render iframe missing the Georama font, fixed in withAppFonts. */
    .body { font-size: 13px; line-height: 1.8; text-align: justify; margin-bottom: 56px; }
    .body strong { font-weight: 700; }
    /* Identifiers never split at their hyphens (a RIF used to break into «J-» / «31337166-1»). */
    .body .nowrap { white-space: nowrap; }
    .sig { text-align: center; margin-bottom: 40px; }
    .sig .name { font-style: italic; font-size: 13px; }
    .sig .role { font-size: 13px; margin-top: 2px; }
    .notes { font-size: 11px; line-height: 1.6; color: #17203A; }
    .notes p { margin-bottom: 10px; }
  </style>
</head>
<body>
  <div class="page">
    <div class="hdr">
      <img src="${r.seniatLogoDataUrl}" alt="SENIAT">
      <div class="nro">N°: ${r.certificateNumber}</div>
    </div>

    <div class="title">
      Certificado Electrónico de<br>
      Recepción de Declaración por Internet<br>
      ${r.tituloImpuesto}
    </div>

    <div class="body">
      El Gerente de Recaudación del Servicio Nacional Integrado de Administración Aduanera y Tributaria
      (SENIAT), de conformidad con lo dispuesto en el Artículo 138 del Código Orgánico Tributario,
      certifica la recepción de la Declaración de <strong>${r.impuestoDescripcion}</strong>, (Forma:
      <strong>${r.forma}</strong>) según formulario electrónico N°: <strong class="nowrap">${r.formularioNumero}</strong> del
      período <strong class="nowrap">${n(r.periodStart)}</strong> al <strong class="nowrap">${n(r.periodEnd)}</strong>, correspondiente al
      Contribuyente: <strong>${r.fullName}</strong>, R.I.F.: <strong class="nowrap">${r.rif}</strong>, procesada por usted vía
      internet en fecha <strong class="nowrap">${n(r.processedDate)}</strong>.
    </div>

    <div class="sig">
      <div class="name">ELIZABETH RIVAS CABRERA</div>
      <div class="role">Gerente de Recaudación</div>
    </div>

    <div class="notes">
      <p><strong>Notas:</strong></p>
      <p>
        1. Si lo desea, puede imprimir el presente certificado como comprobante de recepción de la
        declaración por parte de la Administración Tributaria. Si no opta por su impresión, se recomienda
        tomar nota del número del certificado.
      </p>
      <p>
        2. La validez de este certificado puede comprobarse a través de la dirección electrónica
        www.seniat.gob.ve, mediante la opción Sistemas en Línea - Consulta Certificados.
      </p>
    </div>
  </div>
</body>
</html>`}function u(e){return Math.round((e??0)*100)>0}function d(e,t){if(e)return u(t)?void 0:e}function f(e,t){let n=r(e);return n===`PAGADA`||n===`SIN_PAGO`||!!(e.numeroDeclaracion&&t?.has(e.numeroDeclaracion))}function p(e,t,n){if(t)return f(e,n)?t:void 0}function m(t,n){if(!f(t,n))throw new e(`validation`,`El certificado de esta declaración estará disponible una vez pagado su compromiso.`)}export{u as a,a as c,f as i,p as n,l as o,d as r,c as s,m as t};