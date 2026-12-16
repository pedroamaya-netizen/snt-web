const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/html2canvas-DCcDvdvP.js","assets/rolldown-runtime-hePW80VL.js","assets/jspdf.es.min-CyMZxnj0.js","assets/preload-helper-Czpn1I53.js"])))=>i.map(i=>d[i]);
import{r as e}from"./rolldown-runtime-hePW80VL.js";import{O as t,k as n}from"./useResource-Dqc0iPjj.js";import{I as r}from"./chunk-62JRHF6Z-FLvuof1D.js";import{t as i}from"./preload-helper-Czpn1I53.js";async function a(e){try{let t=await(await fetch(e)).blob();return new Promise(n=>{let r=new FileReader;r.onloadend=()=>n(r.result),r.onerror=()=>n(e),r.readAsDataURL(t)})}catch{return e}}function o(e){return`La condición de este contribuyente requiere la retención del ${e?`75`:`100`} % del impuesto causado.`}function s(e,t){return t?`${e} / ${t}`:e}function c(e){let t=n(e);return`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Comprobante RIF – SENIAT</title>
  <style>
    @page { size: Letter portrait; margin: 0; }
    @media print {
      html, body { margin: 0; padding: 0; }
      * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: Georama, Roboto, "Helvetica Neue", Arial, sans-serif;
      background: #f0f2f8;
      color: #17203A;
    }
    .page {
      width: 8.5in;
      min-height: 11in;
      padding: 0.5in;
      background: white;
      margin: 0 auto;
    }
    .card {
      border: 1px solid #D8DDEA;
      border-radius: 8px;
      padding: 32px;
    }
    .hdr {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 32px;
    }
    .hdr-logo img { height: 44px; object-fit: contain; display: block; margin-bottom: 4px; }
    .hdr-right { text-align: right; }
    .hdr-right .title { font-size: 11px; font-weight: 700; text-transform: uppercase; color: #24285A; }
    .hdr-right .caption { font-size: 11px; color: #687087; line-height: 1.6; }
    .rif-box {
      text-align: center;
      margin-bottom: 32px;
      padding: 24px;
      border-radius: 8px;
      background: #EEF3FF;
      border: 2px solid rgba(49, 88, 184, 0.2);
    }
    .rif-box .overline { font-size: 11px; letter-spacing: 1px; text-transform: uppercase; color: #3158B8; }
    .rif-box .rif { font-size: 32px; font-weight: 800; color: #10154F; word-break: break-all; margin-top: 4px; }
    .rif-box .name { font-size: 14px; font-weight: 600; color: #687087; margin-top: 8px; }
    .grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      column-gap: 32px;
      row-gap: 16px;
      margin-bottom: 32px;
    }
    .grid .label { display: block; font-size: 11px; font-weight: 600; color: #687087; margin-bottom: 2px; }
    .grid .value { font-size: 14px; font-weight: 500; color: #17203A; }
    .grid .full { grid-column: 1 / -1; }
    .grid .signatures { margin: 0; padding-left: 18px; }
    .section {
      border-top: 1px solid #D8DDEA;
      padding-top: 16px;
      margin-bottom: 32px;
    }
    .section .label { display: block; font-size: 11px; font-weight: 600; color: #687087; margin-bottom: 8px; }
    .section .value { font-size: 14px; color: #17203A; }
    .sig-row {
      display: flex;
      align-items: flex-start;
      gap: 24px;
      border-top: 1px solid #D8DDEA;
      padding-top: 24px;
      margin-bottom: 32px;
    }
    .sig-row .qr img { width: 144px; height: 144px; border-radius: 4px; display: block; }
    .sig-text { flex: 1; }
    .sig-code { font-size: 14px; font-weight: 700; letter-spacing: 0.02em; color: #17203A; }
    .sig-label { display: block; font-size: 11px; font-weight: 600; color: #687087; margin-top: 2px; margin-bottom: 12px; }
    .legal { font-size: 11px; line-height: 1.6; color: #687087; margin-bottom: 8px; }
    .legal strong { color: #24285A; }
    .footer {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      border-top: 1px solid #D8DDEA;
      padding-top: 20px;
    }
    .footer img { height: 40px; max-width: 220px; object-fit: contain; display: block; }
    .footer-txt { text-align: right; }
    .footer-txt .line1 { font-size: 11px; font-weight: 500; color: #687087; }
    .footer-txt .line2 { font-size: 11px; color: #9AA1B4; }
  </style>
</head>
<body>
  <div class="page">
    <div class="card">
      <div class="hdr">
        <div class="hdr-logo">
          <img src="${t.seniatLogoDataUrl}" alt="SENIAT">
        </div>
        <div class="hdr-right">
          <div class="title">Comprobante de RIF</div>
          <div class="caption">Fecha de emisión: ${r(t.emissionDate)}</div>
          <div class="caption">Nro.: ${t.certificateNumber}</div>
        </div>
      </div>

      <div class="rif-box">
        <div class="overline">Registro de Información Fiscal</div>
        <div class="rif">${t.rif}</div>
        <div class="name">${t.fullName}</div>
      </div>

      <div class="grid">
        <div>
          <span class="label">Fecha de inscripción</span>
          <div class="value">${r(t.fechaInscripcion)}</div>
        </div>
        <div>
          <span class="label">Última actualización</span>
          <div class="value">${r(t.ultimaActualizacion)}</div>
        </div>
        <div>
          <span class="label">Unidad de adscripción</span>
          <div class="value">${s(t.regionalOffice,t.regionalOfficeHeadquarters)}</div>
        </div>
        <div>
          <span class="label">Tipo de Contribuyente</span>
          <div class="value">${t.taxpayerType}</div>
        </div>${t.exporterRegistrationNumber?`
        <div>
          <span class="label">Número registro nacional de exportadores</span>
          <div class="value">${t.exporterRegistrationNumber}</div>
        </div>`:``}${t.personalSignatureNames&&t.personalSignatureNames.length>0?`
        <div class="full">
          <span class="label">Firmas personales: ${t.personalSignatureNames.length}</span>
          <ul class="value signatures">${t.personalSignatureNames.map(e=>`<li>${e}</li>`).join(``)}</ul>
        </div>`:``}
      </div>

      <div class="section">
        <span class="label">Domicilio fiscal</span>
        <div class="value">${t.address}</div>
      </div>

      <div class="sig-row">
        <div class="qr">
          <img src="${t.qrDataUrl}" alt="Código QR de verificación">
        </div>
        <div class="sig-text">
          <div class="sig-code">${t.signatureCode}</div>
          <span class="sig-label">Firma autorizada</span>
          <div class="legal">
            <strong>Condición: ${t.condition??t.vatClass}.</strong> ${t.retentionNote}
          </div>
          <div class="legal">
            La validez de este comprobante debe verificarse a través de www.seniat.gob.ve, Sistemas en Línea, mediante la opción "Consulta Comprobante Digital RIF". No requiere sello húmedo.
          </div>
        </div>
      </div>

      <div class="footer">
        <img src="${t.mppLogoDataUrl}" alt="Ministerio del Poder Popular de Economía y Finanzas">
        <div class="footer-txt">
          <div class="line1">Servicio Nacional Integrado de Administración Aduanera y Tributaria</div>
          <div class="line2">RIF Digital v2.0</div>
        </div>
      </div>
    </div>
  </div>
</body>
</html>`}var l=null;function u(){if(l!==null)return l;if(typeof CSSFontFaceRule>`u`)return``;let e=[];for(let t of Array.from(document.styleSheets)){let n;try{n=t.cssRules}catch{continue}for(let t of Array.from(n))t instanceof CSSFontFaceRule&&e.push(t.cssText)}let t=e.join(`
`);return(t||document.readyState===`complete`)&&(l=t),t}var d=`.nowrap { white-space: nowrap; }`;function f(e){if(e.includes(`data-app-fonts`))return e;let t=`<style data-app-fonts>${u()}\n${d}</style>`;return e.includes(`</head>`)?e.replace(`</head>`,`${t}</head>`):`${t}${e}`}async function p(e){e.fonts&&(await Promise.all([`400`,`500`,`600`,`700`,`800`].flatMap(t=>[`${t} 16px Georama`,`italic ${t} 16px Georama`].map(t=>e.fonts.load(t).catch(()=>[])))),await e.fonts.ready)}var m=8.5,h=11,g=.4;function _(e,t,n,r){if(e<=n)return[{start:0,end:e}];let i=[...new Set(t.filter(t=>t>0&&t<e))].sort((e,t)=>e-t),a=[],o=0;for(;o<e;){let t=a.length===0?n-r:n-2*r;if(e-o<=t){a.push({start:o,end:e});break}let s=o+t,c=[...i].reverse().find(e=>e>o&&e<=s)??s;a.push({start:o,end:c}),o=c}return a}function v(e,t,n,r){let i=[],a=t-n,o=-1,s=0,c=0,l=t=>{o+=1,s=n;let a=o>0?e[t].headerHeight:0;a>0&&(i.push({sheet:o,block:t,start:0,end:a,header:!0,y:s}),s+=a+r),c=s};return e.forEach((e,t)=>{(o<0||e.newSheet&&s>c)&&l(t);let n=[...new Set(e.breaks.filter(t=>t>e.start&&t<e.end))].sort((e,t)=>e-t),u=e.start;for(;e.end-u>.5;){let d=a-s;if(e.end-u<=d){i.push({sheet:o,block:t,start:u,end:e.end,y:s}),s+=e.end-u+r;break}let f=[...n].reverse().find(e=>e>u&&e<=u+d);if(f===void 0){if(s>c){l(t);continue}f=u+d}i.push({sheet:o,block:t,start:u,end:f,y:s}),u=f,l(t)}}),i}function y(e){let t=e.getBoundingClientRect().top;return Array.from(e.querySelectorAll(`tr, .section-bar, .subsection-bar, .id-row, .meta-row, .hdr, table, p, h1, h2, h3`)).map(e=>e.getBoundingClientRect().bottom-t)}function b(e){let t=e.ownerDocument.createRange();return t.selectNodeContents(e),typeof t.getBoundingClientRect==`function`?t.getBoundingClientRect().bottom:e.getBoundingClientRect().bottom}function x(e){let t=Array.from(e.children);return t.length>0&&(t.every(e=>e.tagName===`TH`)||t.some(e=>e.classList.contains(`group-head`)))}function S(e){let t=e.getBoundingClientRect().top,n=e=>e.getBoundingClientRect().bottom-t,r=[];e.querySelectorAll(`table`).forEach(e=>{let t=Array.from(e.querySelectorAll(`tbody tr`));t.forEach((e,i)=>{(i>0||t.length===1)&&!x(e)&&r.push(n(e))}),r.push(n(e))}),e.querySelectorAll(`p, .id-row:not(.running-header), .meta-row:not(.running-header), .hdr, .reajuste-block`).forEach(e=>{let i=n(e),a=e.tagName===`P`?e.closest(`td`):null;a&&Array.from(a.parentElement?.children??[]).some(e=>e!==a&&b(e)-t>i)||r.push(i)});let i=e.querySelector(`.footer`);if(i){let e=i.getBoundingClientRect().top-t-C;return r.filter(t=>t<e)}return r}var C=96;function w(e){let t=e.getBoundingClientRect().top,n=Array.from(e.children),r=n.length?Math.max(...n.map(e=>e.getBoundingClientRect().bottom-t)):e.offsetHeight;return Math.min(e.offsetHeight,r)}var T=.15,E=2,D=1e4,O=new Set([`TR`,`TD`,`TH`,`TBODY`,`THEAD`,`TFOOT`,`COL`,`COLGROUP`,`CAPTION`]);async function k(){let[{default:t},{default:n}]=await Promise.all([i(()=>import(`./html2canvas-DCcDvdvP.js`).then(t=>e(t.default,1)),__vite__mapDeps([0,1])),i(()=>import(`./jspdf.es.min-CyMZxnj0.js`).then(e=>e.t),__vite__mapDeps([2,1,3]))]);return{html2canvas:t,JsPdf:n}}function A(e,t){t.querySelector(`.running-header`)?.setAttribute(`data-repeated`,``)}function j(e,t,n,r){let i=t.getBoundingClientRect().top,a=Math.max(1,r-n),o;return async function(s,c,l){o??=e(t,{scale:E,useCORS:!0,backgroundColor:`#ffffff`,y:n,height:a,onclone:A,ignoreElements:e=>{if(O.has(e.tagName))return!1;let t=e.getBoundingClientRect();return t.height>0&&t.top-i>=r}});let u=await o,d=u.height/a,f=Math.max(1,Math.round(l*d));s.drawImage(u,0,Math.round((c-n)*d),u.width,f,0,0,s.canvas.width,f)}}function M(e,t,n,r){let i=t.offsetHeight,a=t.getBoundingClientRect().top,o=new Map,s=n=>{let r=o.get(n);if(!r){let s=n*D,c=Math.max(1,Math.min(D,i-s));r=e(t,{scale:E,useCORS:!0,backgroundColor:`#ffffff`,y:s,height:c,ignoreElements:e=>{if(O.has(e.tagName))return!1;let t=e.getBoundingClientRect();return t.height>0&&t.top-a>=s+c}}),o.set(n,r)}return r};return async function(e,t,a){let c=Math.max(0,Math.floor(t/D)),l=Math.max(c,Math.floor((t+a-1)/D)),u=Math.floor(n/D),d=Math.floor((r-1)/D);for(let e of Array.from(o.keys()))e<c&&!(r>n&&e>=u&&e<=d)&&o.delete(e);for(let n=c;n<=l;n++){let r=await s(n),o=n*D,c=Math.max(1,Math.min(D,i-o)),l=r.height/c,u=Math.max(t,o),d=Math.min(t+a,o+c);if(d<=u)continue;let f=Math.round((u-o)*l),p=Math.max(1,Math.round((d-u)*l)),m=Math.round((u-t)*E);e.drawImage(r,0,f,r.width,p,0,m,e.canvas.width,p)}}}async function N(e,t,n){let r=n[0].offsetWidth/m,i=n.map((t,n)=>{let r=t.getBoundingClientRect().top,i=parseFloat(getComputedStyle(t).paddingTop)||0,a=t.querySelector(`.running-header`),o=a?a.getBoundingClientRect().top-r:0,s=a?a.getBoundingClientRect().bottom-r:0,c=a!==null&&!a.hasAttribute(`data-first-sheet-only`);return{block:{start:c&&n>0?s:i,end:w(t),breaks:S(t),headerHeight:c?s-o:0,newSheet:t.hasAttribute(`data-new-sheet`)},headerTop:o,paint:c?M(e,t,o,s):M(e,t,0,0),repeatPaint:c&&a.querySelector(`[data-on-repeat]`)?j(e,t,o,s):null,width:Math.round(t.offsetWidth*E)}}),a=v(i.map(e=>e.block),h*r,g*r,T*r),o=0;for(let e of a){e.sheet>o&&(t.addPage(),o=e.sheet);let{paint:n,repeatPaint:a,headerTop:s,width:c}=i[e.block],l=e.header?s+e.start:e.start,u=e.end-e.start,d=document.createElement(`canvas`);d.width=c,d.height=Math.max(1,Math.round(u*E));let f=d.getContext(`2d`);f.fillStyle=`#ffffff`,f.fillRect(0,0,d.width,d.height),await(e.header&&a?a:n)(f,l,u),t.addImage(d.toDataURL(`image/jpeg`,.92),`JPEG`,0,e.y/r,m,u/r)}}async function P(e,t,n,r){let i=await e(n,{scale:2,useCORS:!0,backgroundColor:`#ffffff`}),a=i.height*m/i.width;r||t.addPage();let o=n.offsetWidth,s=a>h&&o>0?_(n.offsetHeight,y(n),o*h/m,o*g/m):null,c=s&&s.length>1?document.createElement(`canvas`).getContext(`2d`):null;if(s&&s.length>1&&c){let e=i.height/n.offsetHeight;s.forEach((n,r)=>{let a=document.createElement(`canvas`);a.width=i.width,a.height=Math.max(1,Math.round((n.end-n.start)*e));let o=a.getContext(`2d`);o.fillStyle=`#ffffff`,o.fillRect(0,0,a.width,a.height),o.drawImage(i,0,Math.round(n.start*e),i.width,a.height,0,0,a.width,a.height),r>0&&t.addPage();let s=r===0?0:g;t.addImage(a.toDataURL(`image/jpeg`,.92),`JPEG`,0,s,m,a.height*m/a.width)});return}let l=i.toDataURL(`image/jpeg`,.92),u=a,d=0;for(t.addImage(l,`JPEG`,0,d,m,a),u-=h;u>0;)d=u-a,t.addPage(),t.addImage(l,`JPEG`,0,d,m,a),u-=h}function F(e){for(let n of[!0,!1]){let r=document.createElement(`iframe`);r.style.position=`fixed`,r.style.left=`-10000px`,r.style.top=`0`,r.style.width=`${m}in`,r.style.height=`${h}in`,r.style.border=`none`,n&&r.setAttribute(`sandbox`,t),document.body.appendChild(r);try{let t=r.contentDocument;if(!t)throw Error(`No access to the frame document`);return t.open(),t.write(f(e)),t.close(),{iframe:r,doc:t}}catch{r.remove()}}throw Error(`No se pudo preparar el documento del comprobante.`)}function I(e,t){let n=e.getNumberOfPages(),r=h-g/2;for(let i=1;i<=n;i++)e.setPage(i),e.setFont(`helvetica`,`normal`),e.setFontSize(7),e.setTextColor(104,112,135),t&&e.text(t,m/2,r,{align:`center`}),e.text(`Pág ${i} / ${n}`,8.1,r,{align:`right`})}async function L(e){let t=k();await new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(()=>e())));let{html2canvas:n,JsPdf:r}=await t,{iframe:i,doc:a}=F(e);try{await new Promise(e=>{a.readyState===`complete`?e():i.addEventListener(`load`,()=>e(),{once:!0})}),await Promise.all(Array.from(a.images).map(e=>e.decode?e.decode().catch(()=>void 0):Promise.resolve())),await p(a);let e=Array.from(a.querySelectorAll(`.page`)),t=e.length>0?e:[a.body],o=new r({unit:`in`,format:`letter`});if((t.length>1||t[0].querySelector(`.running-header`)!==null)&&t[0].offsetWidth>0)await N(n,o,t);else for(let e=0;e<t.length;e++)await P(n,o,t[e],e===0);let s=a.body.getAttribute(`data-sheet-footer`);return s!==null&&I(o,s),o}finally{document.body.removeChild(i)}}async function R(e,t){(await L(e)).save(t)}async function z(e){let t=(await L(e)).output(`bloburl`),n=document.createElement(`iframe`);n.style.position=`fixed`,n.style.right=`0`,n.style.bottom=`0`,n.style.width=`0`,n.style.height=`0`,n.style.border=`none`;let r=e=>new Promise(t=>setTimeout(t,e));await new Promise(e=>{let r=()=>e();n.onload=r,n.src=t,document.body.appendChild(n),setTimeout(r,3e3)}),await r(400),n.contentWindow?.focus(),n.contentWindow?.print(),await r(500),setTimeout(()=>n.remove(),6e4)}async function B(e){let t=(await L(e)).output(`bloburl`);window.open(t,`_blank`,`noopener`)}export{a,f as c,o as i,c as n,B as o,R as r,z as s,s as t};