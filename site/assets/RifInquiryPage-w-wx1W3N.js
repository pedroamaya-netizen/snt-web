import{r as e}from"./rolldown-runtime-hePW80VL.js";import{A as t,B as n,Cn as r,D as i,ft as a,jn as o,k as s,lt as c,pt as l,st as u}from"./useResource-Dqc0iPjj.js";import{n as d}from"./PageHeader-BC-_vTgJ.js";import{i as f,l as p,n as m,r as h}from"./DataTableShell-EYJ5yqqX.js";import{n as g,t as ee}from"./Tabs-BR8FpTax.js";import{t as _}from"./Typography-C4TKfp4M.js";import{I as v,Q as y,V as b,W as x,Y as S,Z as C,_ as w,m as te}from"./chunk-62JRHF6Z-FLvuof1D.js";import{At as T,Ft as ne,dn as re,jn as ie,ln as E,on as D,un as O}from"./index-CVFu6HZY.js";import{t as ae}from"./seniat-logo-vertical-positivo-BD6J4EkU.js";import{a as oe,r as se,s as ce}from"./rifDocument-n0Dl5AxM.js";import{t as le}from"./DownloadOutlined-DOh0xeWK.js";import{t as ue}from"./PrintOutlined-BSWfLOne.js";import{t as de}from"./ReceiptLongOutlined-Cp4iKx_x.js";import{t as k}from"./VisibilityOutlined-BmA5_1v5.js";var A=e(o(),1);async function j(){let e=await w();return D(e.rifRecord)}var M=`—`;function N(e){return`<div class="section-bar">${e}</div>`}function P(e,t){let[n,r]=e.split(`-`);return`${r}/${n}/${t}`}function F(e,t){return`<div class="subsection-bar">${t+1}.- CARGA FAMILIAR</div>
  <table class="fiscal">
    <tr><th style="width:35%">Parentesco</th><th style="width:20%">Cédula</th><th>Nombres</th></tr>
    <tr><td>${e.relationship.toUpperCase()}</td><td>${e.document||M}</td><td>${e.name}</td></tr>
    <tr><th>Fecha de Nacimiento</th><th colspan="2">Justificación</th></tr>
    <tr><td>${e.birthDate||M}</td><td colspan="2">${M}</td></tr>
  </table>`}function I(e,t){let n=e.road??{label:`Vialidad`,name:M},r=e.building??e.premises,i=e.building?e.premises:void 0,a=e.sector,o=[e.primaryPhone,e.secondaryPhone].filter(Boolean).join(` / `);return`<div class="subsection-bar">${t+1}.- ${e.typeLabel}</div>
  <table class="fiscal">
    <tr><th colspan="2">${n.label}</th><th colspan="2">${r?.label??``}</th></tr>
    <tr><td colspan="2">${n.name}</td><td colspan="2">${r?.name??``}</td></tr>${i||a?`
    <tr><th colspan="2">${i?.label??``}</th><th colspan="2">${a?.label??``}</th></tr>
    <tr><td colspan="2">${i?.name??``}</td><td colspan="2">${a?.name??``}</td></tr>`:``}
    <tr><th>Estado</th><th>Municipio</th><th>Parroquia</th><th>Ciudad</th></tr>
    <tr><td>${e.state||M}</td><td>${e.municipality||M}</td><td>${e.parish||M}</td><td>${e.city||M}</td></tr>
    <tr><th colspan="2">Punto de Referencia</th><th>Teléfono</th><th>Zona Postal</th></tr>
    <tr><td colspan="2">${e.reference||M}</td><td>${o||M}</td><td>${e.postalCode||M}</td></tr>
  </table>`}function L(e){return`<tr><td>${e.code}</td><td>${e.tax}</td><td>${e.startDate}</td><td>${e.endDate||M}</td></tr>`}function R(e,t){return`<div class="running-header" data-first-sheet-only>
    <div class="hdr-logo"><img src="${e}" alt="SENIAT"></div>
    <div class="hdr-title">REGISTRO DE INFORMACIÓN FISCAL</div>
    <div class="hdr-rif">${t}</div>
  </div>`}function z(){return`<div class="footer">https://contribuyente.seniat.gob.ve/registroinformacionfiscal/imprimir.jsp</div>`}function fe(e){let t=s(e),n=new Date().getFullYear(),r=P(t.fiscalYearEndMonthDay,n),i=`01/01/${n} - ${r}`,a=t.domiciled===void 0?M:t.domiciled?`SI`:`NO`,o=`
    <tr><th colspan="3">Apellidos</th><th colspan="3">Nombres</th></tr>
    <tr><td colspan="3">${t.lastName}</td><td colspan="3">${t.firstName??M}</td></tr>
    <tr><th colspan="3">Cédula</th><th colspan="3">Tipo de Persona</th></tr>
    <tr><td colspan="3">${t.nationalId??M}</td><td colspan="3">${t.personhoodLabel}</td></tr>
    <tr><th colspan="2">Fecha de Nacimiento</th><th colspan="2">Sexo</th><th colspan="2">Estado Civil</th></tr>
    <tr><td colspan="2">${t.birthDate??M}</td><td colspan="2">${t.sex??M}</td><td colspan="2">${t.maritalStatus??M}</td></tr>
    <tr><th colspan="2">¿Domiciliado en el País?</th><th colspan="2">Nacionalidad</th><th colspan="2">Fecha de Cierre Fiscal</th></tr>
    <tr><td colspan="2">${a}</td><td colspan="2">${t.nationality??M}</td><td colspan="2">${r}</td></tr>
    <tr><th colspan="3">Tipo de Actividad</th><th colspan="3">Profesión</th></tr>
    <tr><td colspan="3">${t.activityType??M}</td><td colspan="3">${t.profession??M}</td></tr>
    <tr><th colspan="6">Correo Electrónico</th></tr>
    <tr><td colspan="6">${t.email||M}</td></tr>`,c=`
    <tr><th colspan="3">Apellidos</th><th colspan="3">Nombres</th></tr>
    <tr><td colspan="3">${t.lastName||M}</td><td colspan="3">${t.firstName||M}</td></tr>
    <tr><th colspan="3">Cédula</th><th colspan="3">Tipo de Persona</th></tr>
    <tr><td colspan="3">${t.nationalId||M}</td><td colspan="3">${t.personhoodLabel}</td></tr>
    <tr><th colspan="2">Fecha de Fallecimiento</th><th colspan="2">Sexo</th><th colspan="2">Estado Civil</th></tr>
    <tr><td colspan="2">${t.deathDate||M}</td><td colspan="2">${t.sex||M}</td><td colspan="2">${t.maritalStatus||M}</td></tr>
    <tr><th colspan="2">¿Domiciliado en el País?</th><th colspan="2">Nacionalidad</th><th colspan="2">Fecha de Cierre Fiscal</th></tr>
    <tr><td colspan="2">${a}</td><td colspan="2">${t.nationality||M}</td><td colspan="2">${r}</td></tr>
    <tr><th colspan="6">Correo Electrónico</th></tr>
    <tr><td colspan="6">${t.email||M}</td></tr>`,l=t.commercialRegistry,u=`
    <tr><th colspan="6">Razón Social</th><th colspan="6">Nombre Comercial</th></tr>
    <tr><td colspan="6">${t.lastName}</td><td colspan="6">${l?.commercialName||M}</td></tr>
    <tr><th colspan="4">Tipo de Persona</th><th colspan="4">Siglas</th><th colspan="4">Clase de Empresa</th></tr>
    <tr><td colspan="4">${t.personhoodLabel}</td><td colspan="4">${M}</td><td colspan="4">${t.companyClass||M}</td></tr>
    <tr><th colspan="4">¿Domiciliado en el País?</th><th colspan="4">Nacionalidad</th><th colspan="4">Tipo de Sociedad</th></tr>
    <tr><td colspan="4">${a}</td><td colspan="4">${t.nationality??M}</td><td colspan="4">${t.companyType||M}</td></tr>
    <tr><th colspan="12">Correo Electrónico</th></tr>
    <tr><td colspan="12">${t.email}</td></tr>
    <tr><th colspan="12" class="group">Registro</th></tr>
    <tr><th colspan="12">Oficina de Registro</th></tr>
    <tr><td colspan="12">${l?.registryOffice||M}</td></tr>
    <tr><th colspan="3">Nro Documento</th><th colspan="3">Nro Tomo</th><th colspan="3">Nro Folio</th><th colspan="3">Nro Protocolo</th></tr>
    <tr><td colspan="3">${l?.documentNumber||M}</td><td colspan="3">${l?.volume||M}</td><td colspan="3">${l?.folio||M}</td><td colspan="3">${l?.protocol||M}</td></tr>
    <tr><th colspan="3">Fecha de Inscripción</th><th colspan="3">Fecha de Constitución</th><th colspan="3">Fecha de Inicio Actividad</th><th colspan="3">Fecha de Cierre Fiscal</th></tr>
    <tr><td colspan="3">${l?.registrationDate||M}</td><td colspan="3">${l?.incorporationDate||M}</td><td colspan="3">${l?.activityStartDate||M}</td><td colspan="3">${r}</td></tr>`,d=[...t.legalRepresentative?[{role:t.isSuccession?`REPRESENTANTE DE LA SUCESION`:`REPRESENTANTE LEGAL`,rif:t.legalRepresentativeRif??``,name:t.legalRepresentative,representative:!0}]:[],...(t.authorizedPersons??[]).map(e=>({...e,representative:!1}))].filter((e,t,n)=>n.findIndex(t=>t.rif===e.rif&&t.role===e.role)===t),f=t.taxpayerKind===`juridica`?`${N(`RELACIONES`)}
    ${d.length>0?d.map((e,n)=>`<div class="subsection-bar">${n+1}.- ${e.role||M}</div>
    <table class="fiscal even">
      <tr><th>${t.isSuccession?`Cédula`:`RIF del Contribuyente`}</th><th>Nombres</th></tr>
      <tr><td class="nowrap">${e.rif||M}</td><td>${e.name}</td></tr>${t.isSuccession?e.representative?``:`
      <tr><th colspan="2">Parentesco</th></tr>
      <tr><td colspan="2">${e.kinship||M}</td></tr>`:`
      <tr><th>Cargo del Directivo</th><th>% Participación del Socio</th></tr>
      <tr><td>${O(e.position)}</td><td>${E(e.participation)}</td></tr>`}
    </table>`).join(``):`<table class="fiscal"><tr><td>No tiene relaciones registradas</td></tr></table>`}`:``;return`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Registro de Información Fiscal – SENIAT</title>
  <style>
    @page { size: Letter portrait; margin: 0; }
    @media print {
      html, body { margin: 0; padding: 0; }
      * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: Georama, Roboto, "Helvetica Neue", Arial, sans-serif; background: #f0f2f8; color: #17203A; }
    .page { width: 8.5in; padding: 0.4in; background: white; margin: 0 auto; }
    .hdr-logo img { height: 64px; object-fit: contain; display: block; margin: 0 auto 8px; }
    .hdr-title { text-align: center; font-size: 15px; font-weight: 700; color: #17203A; }
    .hdr-rif { text-align: center; font-size: 13px; font-weight: 700; color: #3158B8; margin-top: 2px; margin-bottom: 14px; }
    .section-bar { background: #DCE4FB; border: 1px solid #D8DDEA; font-size: 11px; font-weight: 700; color: #24285A; text-align: center; padding: 4px 8px; }
    .subsection-bar { background: #EEF3FF; border: 1px solid #D8DDEA; border-top: none; font-size: 10px; font-weight: 700; color: #24285A; padding: 3px 8px; }
    table.fiscal { width: 100%; border-collapse: collapse; margin-bottom: 10px; font-size: 10.5px; }
    table.fiscal th, table.fiscal td { border: 1px solid #D8DDEA; padding: 4px 8px; text-align: left; }
    table.fiscal th { background: #F0F2F8; font-weight: 700; color: #24285A; font-size: 9.5px; text-transform: uppercase; }
    table.fiscal td { color: #17203A; }
    /* Equal columns, so consecutive blocks (one per relation) line up. */
    table.fiscal.even { table-layout: fixed; }
    table.fiscal th.group { background: #EEF3FF; text-align: center; font-size: 10px; }
    .footer { text-align: right; font-size: 9px; color: #9AA1B4; margin-top: 16px; }
  </style>
</head>
<body>
  <div class="page">
    ${R(t.seniatLogoDataUrl,t.rif)}

    ${N(`DATOS BÁSICOS`)}
    <table class="fiscal">${t.taxpayerKind===`natural`?o:t.isSuccession?c:u}</table>

    ${N(`DIRECCIONES`)}
    ${t.addresses&&t.addresses.length>0?t.addresses.map(I).join(``):`<div class="subsection-bar">1.- DOMICILIO FISCAL</div>
    <table class="fiscal">
      <!-- 4-column grid (the Estado/Municipio/Parroquia/Ciudad row): the 2- and 3-cell rows span it too, so no row
           leaves blank space on the right. -->
      <tr><th colspan="2">Avenida</th><th colspan="2">Edificio</th></tr>
      <tr><td colspan="2">${t.address.roadType||M}</td><td colspan="2">${t.address.building||M}</td></tr>
      <tr><th colspan="2">Apartamento</th><th colspan="2">Urbanización</th></tr>
      <tr><td colspan="2">${t.address.unit||M}</td><td colspan="2">${t.address.sector||M}</td></tr>
      <tr><th>Estado</th><th>Municipio</th><th>Parroquia</th><th>Ciudad</th></tr>
      <tr><td>${t.address.state}</td><td>${t.address.municipality}</td><td>${t.address.parish}</td><td>${t.address.city}</td></tr>
      <tr><th colspan="2">Punto de Referencia</th><th>Teléfono</th><th>Zona Postal</th></tr>
      <tr><td colspan="2">${t.address.reference||M}</td><td>${t.address.phone||M} / ${t.address.secondaryPhone||M}</td><td>${t.address.postalCode||M}</td></tr>
    </table>`}

    <!-- One continuous flow (certification 10/11/2026): the second section used to start a new sheet, leaving most of
         the first one blank. The PDF engine cuts between rows only when the next one doesn't fit. -->
    ${t.taxpayerKind===`natural`?`${N(`CARGAS FAMILIARES`)}
    ${t.dependents.length>0?t.dependents.map(F).join(``):`<table class="fiscal"><tr><td>No tiene cargas familiares registradas</td></tr></table>`}`:f}

    ${N(`OBLIGACIONES TRIBUTARIAS`)}
    <table class="fiscal">
      <tr><th>Código</th><th>Impuesto</th><th>Fecha Inicio</th><th>Fecha Fin</th></tr>
      ${t.taxObligations.map(L).join(``)}
    </table>

    ${N(`CLASIFICACIÓN`)}
    <table class="fiscal">
      <tr><th colspan="2">Región</th></tr>
      <tr><td colspan="2">${t.regionalOffice}</td></tr>
      <tr><th>Fecha de Inscripción</th><th>Ejercicio Económico</th></tr>
      <tr><td>${t.registrationDate}</td><td>${i}</td></tr>
      <tr><th>Tipo de Contribuyente</th><th>Clase de Contribuyente IVA</th></tr>
      <tr><td>${t.taxpayerType}</td><td>${t.vatClass}</td></tr>
      <tr><th>Agente de Retención</th><th>Menú de Declaración de IVA Habilitado</th></tr>
      <tr><td>${t.vatWithholdingAgent?`SI`:`NO`}</td><td>${M}</td></tr>
      <tr><th colspan="2">Auxiliar de la Administración</th></tr>
      <tr><th>Tipo de Auxiliar</th><th>Nro de Registro</th></tr>
      <tr><td>${M}</td><td>${M}</td></tr>
      <tr><th>Número de Gaceta / Comprobante</th><th>Fecha de Gaceta / Comprobante</th></tr>
      <tr><td>${M}</td><td>${M}</td></tr>
      <tr><th>Número de Resolución</th><th>Fecha de Resolución</th></tr>
      <tr><td>${M}</td><td>${M}</td></tr>
    </table>

    ${N(`ACTIVIDAD ECONÓMICA`)}
    <table class="fiscal">
      <tr><th>Sector Económico</th><th>Código CIIU</th></tr>
      <tr><td>${t.economicActivityType||M}</td><td>${t.ciiuActivity.code||M}</td></tr>
      <tr><th colspan="2">Descripción de la Actividad</th></tr>
      <tr><td colspan="2">${t.ciiuActivity.description||M}</td></tr>
    </table>

    ${z()}
  </div>
</body>
</html>`}var B=new Set([`de`,`del`,`la`,`las`,`los`,`y`,`o`,`e`,`en`]);function V(e){return e.trim().toLowerCase().split(/\s+/).map((e,t)=>t>0&&B.has(e)?e:e.charAt(0).toUpperCase()+e.slice(1)).join(` `)}var H={road:`Vialidad`,building:`Edificación`,premises:`Local`,sector:`Sector`};function U(e,t,n,r){let i=(t??``).trim();if(!i)return;let a=e?.description?.trim()||n.find(t=>t.code===e?.code)?.description||``;return{label:a?V(a):r,name:i}}function pe(e,t,n){return{key:String(e.id??n),typeLabel:e.addressType?.description?.trim()||(e.fiscal?`DOMICILIO FISCAL`:`DIRECCIÓN`),fiscal:e.fiscal,road:U(e.roadType,e.roadName,t.road,H.road),building:U(e.buildingType,e.buildingName,t.building,H.building),premises:U(e.premisesType,e.premisesName,t.premises,H.premises),sector:U(e.sectorType,e.sectorName,t.sector,H.sector),state:e.state?.description??``,municipality:e.municipality?.description??``,parish:e.parish?.description??``,city:e.city?.description??``,reference:e.reference?.trim()??``,primaryPhone:e.primaryPhone??``,secondaryPhone:e.secondaryPhone??``,postalCode:e.postalCode??``}}async function W(){let e={road:[],building:[],premises:[],sector:[]},t=Promise.all([C(),b(),S(),y()]).then(([e,t,n,r])=>({road:e,building:t,premises:n,sector:r})).catch(()=>e),[n,r]=await Promise.all([x(),t]);return n.map((e,t)=>pe(e,r,t))}function me(e){return[e.primaryPhone,e.secondaryPhone].filter(Boolean).join(` / `)}var G=r(),K=[`Datos Básicos`,`Direcciones`,`Cargas Familiares`,`Obligaciones Tributarias`,`Beneficios Fiscales`,`Clasificación`,`Ver Planilla`,`Actividad Económica`],q=2,J=K.length,Y=K.length+1,X=`-`;function Z({label:e,value:t}){return(0,G.jsxs)(c,{children:[(0,G.jsx)(_,{variant:`caption`,sx:{display:`block`,fontWeight:600,mb:.25,color:`text.secondary`},children:e}),(0,G.jsx)(_,{variant:`body2`,sx:{fontWeight:500,color:`text.primary`},children:t})]})}function Q({value:e}){return(0,G.jsx)(c,{component:`span`,sx:{px:1,py:.25,borderRadius:1,fontSize:`0.75rem`,fontWeight:600,color:e?`success.main`:`text.secondary`,bgcolor:e?`#158A5B1A`:`#F0F2F8`},children:e?`Sí`:`No`})}var $=`—`;function he(e){let t=[e.road,e.building,e.premises,e.sector].filter(e=>e!==void 0);return[[`Tipo de Dirección`,e.typeLabel],...t.map(e=>[e.label,e.name]),[`Estado`,e.state||$],[`Municipio`,e.municipality||$],[`Parroquia`,e.parish||$],[`Ciudad`,e.city||$],[`Punto de Referencia`,e.reference||$],[`Teléfono`,me(e)||$],[`Zona Postal`,e.postalCode||$]]}function ge({address:e}){return(0,G.jsx)(c,{sx:{display:`grid`,gridTemplateColumns:{xs:`1fr`,sm:`1fr 1fr`,lg:`repeat(3, 1fr)`,xl:`repeat(4, 1fr)`},columnGap:3,rowGap:2,p:2,borderRadius:2,border:`1px solid`,borderColor:`divider`,bgcolor:`background.paper`},children:he(e).map(([e,t])=>(0,G.jsxs)(c,{children:[(0,G.jsx)(_,{variant:`caption`,sx:{display:`block`,fontWeight:600,color:`text.secondary`},children:e}),(0,G.jsx)(_,{variant:`body2`,sx:{fontWeight:500,color:`text.primary`},children:t})]},e))})}function _e({title:e,emptyMessage:t,people:n,extras:r}){let i=r===`relations`?[{label:`Cargo`},{label:`% Participación`}]:r===`heirs`?[{label:`Parentesco`}]:[];return(0,G.jsx)(m,{title:e,rowCount:n.length,emptyMessage:t,columns:[{label:`Nombres`},{label:`RIF/Cédula`},{label:`Rol`},...i],children:n.map(e=>(0,G.jsxs)(f,{children:[(0,G.jsx)(p,{sx:{fontWeight:500,color:`text.primary`},children:e.name}),(0,G.jsx)(p,{sx:{color:`text.secondary`},children:e.rif}),(0,G.jsx)(p,{sx:{color:`text.secondary`},children:e.role}),r===`relations`&&(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(p,{sx:{color:`text.secondary`},children:O(e.position)}),(0,G.jsx)(p,{sx:{color:`text.secondary`},children:E(e.participation)})]}),r===`heirs`&&(0,G.jsx)(p,{sx:{color:`text.secondary`},children:e.kinship??`—`})]},`${e.rif}-${e.role}`))})}function ve(){let[e,r]=(0,A.useState)(0),{user:o,loading:s,error:y,retry:b}=te(),x=re(o?.authorizedPersons,{name:o?.legalRepresentative,rif:o?.legalRepresentativeRif}),S=o?.isSuccession?`Herederos o Legatarios`:`Relacionados`,{data:C,loading:w,error:E,run:D}=T(),{loading:O,error:M,run:N}=ne(),P=T(),{run:F}=P,[I,L]=(0,A.useState)(null);(0,A.useEffect)(()=>{D(j),F(W)},[D,F]);let R=s||w,z=y??E,B=()=>{b(),D(j)};async function V(){if(!o||!C)return``;let[e,t]=await Promise.all([oe(ae),P.data?Promise.resolve(P.data):W().catch(()=>void 0)]);return fe({seniatLogoDataUrl:e,rif:o.rif,taxpayerKind:o.taxpayerKind,isSuccession:o.isSuccession,lastName:o.lastName,firstName:(o.taxpayerKind===`natural`||o.isSuccession)&&o.firstName||void 0,nationalId:o.nationalId,personhoodLabel:o.personhoodLabel,companyClass:o.companyClass,companyType:o.companyType,commercialRegistry:o.commercialRegistry,legalRepresentative:o.legalRepresentative,legalRepresentativeRif:o.legalRepresentativeRif,domiciled:o.domiciled,authorizedPersons:o.authorizedPersons,nationality:o.nationality,birthDate:o.birthDate,sex:C.sex,maritalStatus:o.maritalStatus,activityType:o.activityType,profession:C.profession,email:o.email,fiscalYearEndMonthDay:C.fiscalYearEndMonthDay,address:{roadType:o.address.roadType,building:o.address.building,unit:o.address.unit,sector:o.address.sector,state:o.address.state,municipality:o.address.municipality,parish:o.address.parish,city:o.address.city,reference:o.address.reference,phone:o.address.phone,secondaryPhone:o.address.secondaryPhone,postalCode:o.address.postalCode},addresses:t,dependents:C.dependents.map(e=>({relationship:e.relationship,name:e.name,document:e.document,birthDate:e.birthDate?v(e.birthDate):void 0})),taxObligations:C.taxObligations,regionalOffice:o.regionalOffice,registrationDate:C.registrationDate,taxpayerType:o.taxpayerType,vatClass:o.vatClass,vatWithholdingAgent:o.vatWithholdingAgent,economicActivityType:o.economicActivityType,ciiuActivity:o.ciiuActivity})}return(0,G.jsxs)(c,{children:[(0,G.jsx)(d,{eyebrow:`Servicios al Contribuyente`,title:`Consulta de RIF`,subtitle:o?(0,G.jsxs)(G.Fragment,{children:[`RIF consultado: `,(0,G.jsx)(`strong`,{children:o.rif}),`, `,o.fullName]}):void 0,maxWidth:1040,children:(0,G.jsxs)(ee,{value:e,onChange:(e,t)=>r(t),variant:`scrollable`,scrollButtons:`auto`,children:[K.map((e,t)=>t===q&&o?.taxpayerKind===`juridica`?null:(0,G.jsx)(g,{value:t,label:e},e)),o?.taxpayerKind===`juridica`&&(0,G.jsx)(g,{value:J,label:S}),o?.taxpayerKind===`juridica`&&!o.isSuccession&&(0,G.jsx)(g,{value:Y,label:`Personas Autorizadas`})]})}),(0,G.jsxs)(c,{sx:{maxWidth:1040,mx:`auto`,p:{xs:2,sm:4}},children:[R&&(0,G.jsx)(u,{sx:{alignItems:`center`,py:8},children:(0,G.jsx)(l,{color:`secondary`})}),!R&&z&&(0,G.jsx)(i,{message:z,onRetry:B}),!R&&!z&&o&&C&&(0,G.jsxs)(G.Fragment,{children:[e===0&&(0,G.jsxs)(u,{spacing:2.5,children:[C.requiresRegionalOfficeVisit&&(0,G.jsx)(t,{severity:`warning`,children:`Para actualizar o validar esta información, debe acudir a la Gerencia Regional de Tributos Internos correspondiente a su domicilio fiscal.`}),(0,G.jsxs)(h,{variant:`outlined`,sx:{p:3},children:[(0,G.jsx)(_,{variant:`body2`,sx:{fontWeight:700,mb:2.5,color:`primary.main`},children:`Datos Básicos del Contribuyente`}),(0,G.jsxs)(c,{sx:{display:`grid`,gridTemplateColumns:{xs:`1fr 1fr`,md:`1fr 1fr 1fr`},columnGap:4,rowGap:2.5},children:[(0,G.jsx)(Z,{label:`RIF`,value:o.rif}),o.taxpayerKind===`juridica`?(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(Z,{label:`Razón Social`,value:o.fullName}),(0,G.jsx)(Z,{label:`Clase de Empresa`,value:o.companyClass||X}),(0,G.jsx)(Z,{label:`Representante Legal`,value:o.legalRepresentative??X}),(0,G.jsx)(Z,{label:`Registro Mercantil`,value:o.commercialRegistry?`${o.commercialRegistry.registryOffice} — ${o.commercialRegistry.documentNumber}`:X})]}):(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(Z,{label:`Cédula`,value:o.nationalId??``}),(0,G.jsx)(Z,{label:`Apellidos y Nombres`,value:o.fullName}),(0,G.jsx)(Z,{label:`Nacionalidad`,value:o.nationality??X}),(0,G.jsx)(Z,{label:`Sexo`,value:C.sex??X}),(0,G.jsx)(Z,{label:`Estado civil`,value:o.maritalStatus??X}),(0,G.jsx)(Z,{label:`Fecha de nacimiento`,value:o.birthDate??X}),(0,G.jsx)(Z,{label:`Profesión u oficio`,value:C.profession??X})]}),(0,G.jsx)(Z,{label:`Correo electrónico`,value:o.email||X}),(0,G.jsx)(Z,{label:`Cierre fiscal`,value:o.fiscalYearEnd}),(0,G.jsx)(Z,{label:`Tipo de contribuyente`,value:o.taxpayerType}),(0,G.jsx)(Z,{label:`Clase IVA`,value:o.vatClass}),o.taxpayerKind===`natural`&&(0,G.jsx)(Z,{label:`Tipo de actividad`,value:o.activityType??X}),(0,G.jsxs)(c,{children:[(0,G.jsx)(_,{variant:`caption`,sx:{display:`block`,fontWeight:600,mb:.25,color:`text.secondary`},children:`Tiene firmas autorizadas`}),(0,G.jsx)(Q,{value:o.hasAuthorizedSignatures})]}),(0,G.jsxs)(c,{children:[(0,G.jsx)(_,{variant:`caption`,sx:{display:`block`,fontWeight:600,mb:.25,color:`text.secondary`},children:`Agente de retención`}),(0,G.jsx)(Q,{value:o.vatWithholdingAgent})]}),(0,G.jsx)(Z,{label:`Menú IVA habilitado`,value:X}),o.domiciled===void 0?(0,G.jsx)(Z,{label:`¿Domiciliado en el país?`,value:X}):(0,G.jsxs)(c,{children:[(0,G.jsx)(_,{variant:`caption`,sx:{display:`block`,fontWeight:600,mb:.25,color:`text.secondary`},children:`¿Domiciliado en el país?`}),(0,G.jsx)(Q,{value:o.domiciled})]}),(0,G.jsx)(Z,{label:`Unidad de inscripción`,value:X}),(0,G.jsx)(Z,{label:`Unidad de adscripción`,value:o.regionalOffice}),o.regionalOfficeHeadquarters&&(0,G.jsx)(Z,{label:`Sede`,value:o.regionalOfficeHeadquarters}),(0,G.jsx)(Z,{label:`Origen de la información`,value:X}),(0,G.jsx)(Z,{label:`Fecha última actualización`,value:C.lastUpdatedDate}),(0,G.jsx)(Z,{label:`Estado del RIF`,value:C.rifStatus})]})]})]}),e===1&&(P.error?(0,G.jsx)(i,{message:P.error,onRetry:()=>F(W)}):(0,G.jsx)(m,{title:`Direcciones registradas`,loading:P.loading,rowCount:P.data?.length??0,emptyMessage:`No tiene direcciones registradas.`,columns:[{label:`Tipo de Dirección`},{label:`Vialidad`},{label:`Sector`},{label:`Ciudad`},{label:`Estado`},{label:`Acción`,align:`center`}],children:(P.data??[]).map(e=>{let t=I===e.key,n=`direccion-detalle-${e.key}`,r=`${t?`Cerrar`:`Ver`} detalle de dirección`;return[(0,G.jsxs)(f,{children:[(0,G.jsx)(p,{sx:{fontWeight:500,color:`text.primary`},children:e.typeLabel}),(0,G.jsx)(p,{sx:{color:`text.primary`},children:e.road?.name??$}),(0,G.jsx)(p,{sx:{color:`text.secondary`},children:e.sector?.name??$}),(0,G.jsx)(p,{sx:{color:`text.secondary`},children:e.city||$}),(0,G.jsx)(p,{sx:{color:`text.secondary`},children:e.state||$}),(0,G.jsx)(p,{align:`center`,children:(0,G.jsx)(ie,{title:r,children:(0,G.jsx)(a,{size:`small`,"aria-label":r,"aria-expanded":t,"aria-controls":n,onClick:()=>L(t?null:e.key),sx:{border:`1px solid`,borderColor:t?`secondary.main`:`divider`,borderRadius:2,color:`secondary.main`},children:(0,G.jsx)(k,{fontSize:`small`})})})})]},e.key),t&&(0,G.jsx)(f,{id:n,children:(0,G.jsx)(p,{colSpan:6,sx:{bgcolor:`#F6F8FC`},children:(0,G.jsx)(ge,{address:e})})},`${e.key}-detalle`)]})})),e===q&&o.taxpayerKind!==`juridica`&&(0,G.jsx)(m,{title:`Cargas Familiares — ${C.dependents.length} carga(s)`,rowCount:C.dependents.length,columns:[{label:`Parentesco`},{label:`Nombres`},{label:`Cédula`},{label:`Fecha de Nacimiento`,align:`center`}],children:C.dependents.map((e,t)=>(0,G.jsxs)(f,{children:[(0,G.jsx)(p,{sx:{color:`text.primary`},children:e.relationship}),(0,G.jsx)(p,{sx:{fontWeight:500,color:`text.primary`},children:e.name}),(0,G.jsx)(p,{sx:{color:`text.secondary`},children:e.document||`—`}),(0,G.jsx)(p,{align:`center`,sx:{fontSize:`0.75rem`,color:`text.secondary`},children:e.birthDate?v(e.birthDate):`—`})]},t))}),e===3&&(0,G.jsx)(m,{title:`Obligaciones Tributarias`,rowCount:C.taxObligations.length,columns:[{label:`Código`},{label:`Impuesto`},{label:`Fecha Inicio`,align:`center`},{label:`Fecha Fin`,align:`center`}],children:C.taxObligations.map((e,t)=>(0,G.jsxs)(f,{children:[(0,G.jsx)(p,{sx:{fontFamily:`monospace`,fontSize:`0.75rem`,fontWeight:700,color:`secondary.main`},children:e.code}),(0,G.jsx)(p,{sx:{color:`text.primary`},children:e.tax}),(0,G.jsx)(p,{align:`center`,sx:{fontSize:`0.75rem`,color:`text.secondary`},children:e.startDate}),(0,G.jsx)(p,{align:`center`,sx:{fontSize:`0.75rem`,color:`text.secondary`},children:e.endDate||`—`})]},t))}),e===4&&(0,G.jsx)(m,{title:`Beneficios Fiscales`,rowCount:0,emptyMessage:`No existen beneficios cargados`,columns:[{label:`Tipo de Beneficio`},{label:`Vigencia`},{label:`Nro. Registro`},{label:`Fecha Registro`,align:`center`}],children:null}),e===5&&(0,G.jsxs)(h,{variant:`outlined`,sx:{p:3},children:[(0,G.jsx)(_,{variant:`body2`,sx:{fontWeight:700,mb:2.5,color:`primary.main`},children:`Clasificación del Contribuyente`}),(0,G.jsxs)(c,{sx:{display:`grid`,gridTemplateColumns:`1fr 1fr`,columnGap:4,rowGap:2.5},children:[(0,G.jsx)(Z,{label:`Tipo de persona`,value:o.taxpayerKind===`juridica`?`Persona Jurídica`:`Persona Natural`}),(0,G.jsx)(Z,{label:`Tipo de contribuyente`,value:o.taxpayerType}),(0,G.jsx)(Z,{label:`Clasificación IVA`,value:o.vatClass}),(0,G.jsx)(Z,{label:`Categoría`,value:X}),(0,G.jsx)(Z,{label:`Sector económico`,value:o.economicActivityType}),(0,G.jsx)(Z,{label:`Código CIIU principal`,value:`${o.ciiuActivity.code} — ${o.ciiuActivity.description}`})]})]}),e===6&&(0,G.jsxs)(u,{spacing:2,sx:{alignItems:`center`,py:6},children:[(0,G.jsx)(c,{sx:{width:64,height:64,borderRadius:`50%`,display:`flex`,alignItems:`center`,justifyContent:`center`,bgcolor:`#EEF3FF`},children:(0,G.jsx)(de,{sx:{fontSize:32,color:`secondary.main`}})}),(0,G.jsx)(_,{variant:`h6`,children:`Registro de Información Fiscal`}),(0,G.jsxs)(_,{variant:`body2`,sx:{textAlign:`center`,maxWidth:360,color:`text.secondary`},children:[`La planilla de Registro de Información Fiscal de `,o.fullName,` está disponible para descarga e impresión.`]}),M&&(0,G.jsx)(i,{message:M}),(0,G.jsxs)(u,{direction:`row`,spacing:1.5,children:[(0,G.jsx)(n,{variant:`contained`,color:`secondary`,startIcon:(0,G.jsx)(ue,{fontSize:`small`}),disabled:O,onClick:()=>N(async()=>{let e=await V();e&&await ce(e)}),children:O?`Preparando…`:`Imprimir planilla`}),(0,G.jsx)(n,{variant:`outlined`,color:`secondary`,startIcon:(0,G.jsx)(le,{fontSize:`small`}),disabled:O,onClick:()=>N(async()=>{let e=await V();e&&await se(e,`rif-planilla-${o?.rif??``}.pdf`)}),children:`Descargar PDF`})]})]}),e===7&&(0,G.jsxs)(h,{variant:`outlined`,sx:{p:3},children:[(0,G.jsx)(_,{variant:`body2`,sx:{fontWeight:700,mb:2.5,color:`primary.main`},children:`Actividad Económica (Clasificación CIIU)`}),(0,G.jsxs)(c,{sx:{display:`grid`,gridTemplateColumns:`1fr 1fr`,columnGap:4,rowGap:2.5},children:[(0,G.jsx)(Z,{label:`Código CIIU`,value:o.ciiuActivity.code||X}),(0,G.jsx)(Z,{label:`Descripción de la actividad`,value:o.ciiuActivity.description}),(0,G.jsx)(Z,{label:`Sector económico`,value:o.economicActivityType})]})]}),(e===J||e===Y)&&o.taxpayerKind===`juridica`&&(0,G.jsx)(_e,{title:e===J?S:`Personas Autorizadas`,emptyMessage:e===J?o.isSuccession?`No tiene herederos o legatarios registrados`:`No tiene relacionados registrados`:`No tiene personas autorizadas registradas`,people:e===J?x.related:x.authorized,extras:e===J?o.isSuccession?`heirs`:`relations`:`none`})]})]})]})}export{ve as default};