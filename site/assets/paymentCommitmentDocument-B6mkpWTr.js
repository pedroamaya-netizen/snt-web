import{k as e}from"./useResource-Dqc0iPjj.js";import{I as t}from"./chunk-62JRHF6Z-FLvuof1D.js";import{n,t as r}from"./officialForms-BPkRs7mY.js";function i(e){return x({...e,formNumber:`99030`,title:`Planilla de Pago`,periodLabel:`Período de Imposición`,portionCell:null,rows:[{codigo:e.pucCode||`301020321`,descripcion:n(`99030`),monto:e.amount}],showTotalRow:!0})}function a(e){return x({...e,formNumber:e.formNumber,title:`Planilla de Pago`,periodLabel:`Período de Pago`,portionCell:e.portion,rows:e.rows?.length?e.rows:[{codigo:e.pucCode,descripcion:r[e.formNumber]??``,monto:e.amount}],showTotalRow:!0})}var o={99080:`301100128`,79084:`511030104`},s={5001:`ADUANA PRINCIPAL DE LA GUAIRA`},c=new Set([`99081`]);function l(e){return/^\d{4}(\d{4})\//.exec(e??``)?.[1]??``}function u(e){let t=e.aduanaCodigo||l(e.expediente);return x({...e,formNumber:e.formNumber,title:`Planilla de Pago`,periodLabel:``,portionCell:null,accountLine:e.accountLine||(e.formNumber===`79084`?`Para depositar en la cuenta corriente del SENIAT`:`Para abonar a la cuenta del Tesoro Nacional`),rows:e.rows?.length?e.rows:[{codigo:o[e.formNumber]??``,descripcion:r[e.formNumber]??``,monto:e.amount}],showTotalRow:!0,customs:{aduanaCodigo:t,aduanaNombre:e.aduanaNombre||s[t]||``,expediente:e.expediente??``,fechaAutoliquidacion:e.fechaAutoliquidacion,planilla:e.portion,block:c.has(e.formNumber)?`Liquidación`:`Autoliquidación`}})}function d(e){return x({...e,formNumber:`99019`,title:`Planilla de Pago`,periodLabel:`Período de Pago`,portionCell:`1 DE 1`,rows:[{codigo:e.pucCode,descripcion:n(`99019`),monto:e.amount}],showTotalRow:!0})}function f(e){return x({...e,formNumber:`99033`,title:`Planilla de Pago`,periodLabel:`Período de Pago`,portionCell:null,rows:[{codigo:e.pucCode,descripcion:e.pucDescription?.trim()||n(`99033`),monto:e.amount}],showTotalRow:!0})}var p={25:{declaration:`99025`,portions:`99225`},26:{declaration:`99026`},28:{declaration:`99028`,portions:`99228`},29:{declaration:`99029`,portions:`99229`},44:{declaration:`99044`,portions:`99244`},74:{declaration:`99074`},75:{declaration:`99075`},76:{declaration:`99076`},35:{declaration:`99035`},21:{declaration:`99021`},62:{declaration:`99262`},65:{declaration:`99265`},22:{declaration:`99022`}};function m(e,t){let n=p[e];return n?Number(/^\s*(\d+)\s+DE\b/i.exec(t)?.[1]??`1`)>1&&n.portions?n.portions:n.declaration:null}var h=[`Efectivo`,`Cheque de Gerencia`];function g(e){return[e.slice(0,2),e.slice(2)].filter(e=>e.length).map(e=>`<tr class="forma-pago"><td colspan="2" style="padding:0;border:0"><table style="table-layout:fixed"><tr>${e.map(e=>`<td><span class="casilla">${e}</span></td>`).join(``)}</tr></table></td></tr>`).join(``)}var _=new Set([`svg`,`g`,`rect`,`path`,`line`,`polyline`,`polygon`,`title`,`desc`]);function v(e){let t=e?.trim();if(!(!t||!/^<svg[\s>]/i.test(t))){for(let[,e]of t.matchAll(/<\/?\s*([a-zA-Z][\w:-]*)/g))if(!_.has(e.toLowerCase()))return;if(!(/\s(on[a-z]+|href|xlink:href|style)\s*=/i.test(t)||/<!|<\?|javascript:/i.test(t)))return t}}function y(e){return`    <div class="section">
      <table>
        <tr>
          <th colspan="4">N&deg; Declaraci&oacute;n</th>
          <th colspan="2">${e.periodLabel}</th>
          <th rowspan="2" class="ctr">Fecha Vencimiento</th>
          ${e.portionCell===null?``:`<th rowspan="2" class="ctr">Porci&oacute;n</th>`}
        </tr>
        <tr>
          <th class="ctr small">&nbsp;</th>
          <th class="ctr small">Forma</th>
          <th class="ctr small">&nbsp;</th>
          <th class="ctr small">N&deg; de Documento</th>
          <th class="ctr small">Desde</th>
          <th class="ctr small">Hasta</th>
        </tr>
        <tr>
          <td class="ctr">888</td>
          <td class="ctr">${e.formNumber}</td>
          <td class="ctr">777</td>
          <td class="ctr">${e.documentNumber}</td>
          <td class="ctr">${t(e.periodStart)}</td>
          <td class="ctr">${t(e.periodEnd)}</td>
          <td class="ctr">${t(e.dueDate)}</td>
          ${e.portionCell===null?``:`<td class="ctr">${e.portionCell}</td>`}
        </tr>
      </table>
    </div>`}function b(e,n,r){return`<div class="section">
      <table>
        <tr><th colspan="5" class="ctr">${e.block}</th></tr>
        <tr>
          <th class="ctr small">Nro. Expediente</th>
          <th class="ctr small">Nro. ${e.block}</th>
          <th class="ctr small">Per&iacute;odo/Fecha ${e.block}</th>
          <th class="ctr small">Planilla</th>
          <th class="ctr small">Fecha Vencimiento</th>
        </tr>
        <tr>
          <td class="ctr">${e.expediente}</td>
          <td class="ctr">${n}</td>
          <td class="ctr">${t(e.fechaAutoliquidacion)}</td>
          <td class="ctr">${e.planilla}</td>
          <td class="ctr">${t(r)}</td>
        </tr>
      </table>
    </div>`}function x(t){let n={...e(t),barcodeSvg:v(t.barcodeSvg)};return`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${n.title}${n.formNumber?` &mdash; Forma ${n.formNumber}`:``}</title>
  <style>
    @page { size: Letter portrait; margin: 0; }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #fff; color: #000; font-family: Arial, Helvetica, sans-serif; }
    .page { width: 8.5in; min-height: 11in; padding: 28px 32px; }
    table { width: 100%; border-collapse: collapse; font-size: 11px; }
    th, td { border: 1px solid #000; padding: 4px 8px; vertical-align: middle; }
    th { font-weight: 700; text-align: left; background: #f2f2f2; }
    .hdr { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 14px; }
    /* The stacked SENIAT logo of the payment slips (text under the mark), sized like the official 99019 header. */
    .hdr img { height: 76px; width: auto; flex-shrink: 0; }
    .hdr-title { text-align: center; font-size: 11px; font-weight: 700; text-transform: uppercase; line-height: 1.5; flex: 1; }
    .hdr-title .form-label { font-size: 13px; }
    .hdr-title .form-desc { font-size: 10px; }
    .hdr-fn { text-align: right; font-size: 11px; }
    .hdr-fn .barcode { margin-top: 4px; font-family: monospace; font-size: 20px; letter-spacing: 1px; border: 1px solid #000; padding: 6px 10px; }
    .hdr-fn .barcode-img { margin: 4px 0 2px auto; width: 220px; }
    .hdr-fn .barcode-img svg { width: 100%; height: auto; display: block; }
    .section { margin-bottom: 10px; }
    .amt { text-align: right; }
    .ctr { text-align: center; }
    .small { font-size: 9px; font-weight: 400; text-transform: none; }
    .casilla { font-size: 8px; font-weight: 700; display: block; }
    .forma-pago td { height: 36px; vertical-align: top; }
    .firma td { height: 36px; vertical-align: top; }
    .validacion { background: #d8d8d8; text-align: center; font-weight: 700; padding: 6px; }
  </style>
</head>
<body>
  <div class="page">
    <div class="hdr">
      <img src="${n.seniatLogoDataUrl}" alt="SENIAT">
      <div class="hdr-title">
        <div class="form-label">${n.title}</div>
        ${n.formNumber?`<div>Forma ${n.formNumber}</div>`:``}
        ${r[n.formNumber]?`<div class="form-desc">${r[n.formNumber]}</div>`:``}
        <div class="small">${n.accountLine??`Para abonar a la cuenta del Tesoro Nacional`}</div>
      </div>
      <div class="hdr-fn">
        <div>N&deg; de Documento:</div>
        ${n.barcodeSvg?`<div class="barcode-img">${n.barcodeSvg}</div><div>${n.documentNumber}</div>`:`<div class="barcode">${n.documentNumber}</div>`}
        ${n.securityCode?`<div class="small">C&oacute;digo Seguridad: ${n.securityCode}</div>`:``}
      </div>
    </div>

    <div class="section">
      <table>
        <tr><th style="width:18%">N&deg; R.I.F.</th><th>Nombre Contribuyente o Raz&oacute;n Social</th></tr>
        <tr><td class="nowrap">${n.rif}</td><td>${n.fullName}</td></tr>
        ${n.customs?`<tr><th>C&oacute;digo de Aduana/Dependencia</th><th>Nombre de Aduana/Dependencia</th></tr>
        <tr><td>${n.customs.aduanaCodigo}</td><td>${n.customs.aduanaNombre}</td></tr>`:`<tr><th>Tipo de Contribuyente</th><th>Unidad de Adscripci&oacute;n</th></tr>
        <tr><td>${n.taxpayerType}</td><td>${n.regionalOffice}</td></tr>`}
      </table>
    </div>

    ${n.customs?b(n.customs,n.documentNumber,n.dueDate):y(n)}

    <div class="section">
      <table>
        <tr><th colspan="3" class="ctr">Plan &Uacute;nico de Cuenta</th></tr>
        <tr>
          <th style="width:18%">C&oacute;digo N&deg;</th>
          <th>Descripci&oacute;n del C&oacute;digo</th>
          <th class="ctr" style="width:20%">Monto en Bs.</th>
        </tr>
        ${n.rows.map(e=>`<tr>
          <td class="ctr">${e.codigo}</td>
          <td>${e.descripcion}</td>
          <td class="amt">${e.monto}</td>
        </tr>`).join(``)}
        ${n.showTotalRow?`<tr>
          <td colspan="2" style="font-weight:700">Total a Pagar</td>
          <td class="amt" style="font-weight:700">${n.amount}</td>
        </tr>`:``}
      </table>
    </div>

    <div class="section">
      <table>
        <tr><th colspan="2" class="ctr">Para ser llenado por el Contribuyente o Representante Legal</th></tr>
        <tr><th colspan="2" class="ctr small">Forma de Pago</th></tr>
        ${n.paymentMethods?.length?g(n.paymentMethods):`<tr class="forma-pago">
          <td style="width:50%"><span class="casilla">${h[0]}</span></td>
          <td><span class="casilla">${h[1]}</span></td>
        </tr>`}
      </table>
    </div>
${n.guaranteeable?`    <div class="section" style="font-size:11px;font-weight:700">NOTA: Compromiso de pago garantizable</div>
`:``}

    <div class="section">
      <table>
        <tr class="firma">
          <td style="width:50%"><span class="casilla">Ciudad:</span></td>
          <td><span class="casilla">Firma Pagador:</span></td>
        </tr>
      </table>
    </div>

    <div class="validacion">Validaci&oacute;n Terminal Banco Receptor</div>
  </div>
</body>
</html>`}function S(e){let t=/^(\d{2})\/(\d{4})$/.exec(e);if(t){let[,e,n]=t,r=new Date(Number(n),Number(e),0).getDate();return{start:`01/${e}/${n}`,end:`${String(r).padStart(2,`0`)}/${e}/${n}`}}let n=/^(\d{4})$/.exec(e);if(n){let[,e]=n;return{start:`01/01/${e}`,end:`31/12/${e}`}}return null}function C(e){let t=/Porcion:\s*(\d+)\/(\d+)/i.exec(e);return t?`${t[1]} DE ${t[2]}`:`1 DE 1`}var w={44:`301010200`,74:``,75:``,76:``,35:``,21:`302060100`,62:`301020321`,65:`301020321`,22:`301020406`};export{f as a,C as c,i,m as l,u as n,a as o,d as r,S as s,w as t};