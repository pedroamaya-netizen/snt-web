const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/browser-Cpc4qo6y.js","assets/rolldown-runtime-hePW80VL.js","assets/jspdf.es.min-CyMZxnj0.js","assets/preload-helper-Czpn1I53.js","assets/pdf-BlSus-3f.js"])))=>i.map(i=>d[i]);
import{r as e}from"./rolldown-runtime-hePW80VL.js";import{A as t,B as n,Cn as r,E as i,Mt as a,Q as o,X as s,ct as c,ft as l,j as u,jn as d,lt as f,n as p,st as m,ut as h}from"./useResource-Dqc0iPjj.js";import{D as g,c as ee}from"./PageHeader-BC-_vTgJ.js";import{t as _}from"./useMediaQuery-uQxtWyNh.js";import{n as v}from"./Skeleton-Daod7dgV.js";import{t as y}from"./chunk-62JRHF6Z-FLvuof1D.js";import{t as b}from"./preload-helper-Czpn1I53.js";import{D as x,Dn as te,Dr as S,Er as C,Fn as ne,Gn as w,Kn as T,L as E,Nn as D,Tr as O,Un as re,Vn as ie,Xn as k,Zn as A,_r as j,cr as M,ct as N,dr as ae,dt as P,er as F,fr as I,gr as L,hr as oe,i as se,ir as R,l as ce,pr as z,qn as B,sn as V,sr as le,t as H,tr as ue,tt as de,wr as U,x as fe,xn as W,yn as pe}from"./invoicingTokens-BavwB38w.js";import{Ht as me,I as he,Pn as ge,Vt as _e,n as ve,r as ye,sn as be}from"./index-CVFu6HZY.js";import{E as xe,h as Se,m as Ce,p as we}from"./invoiceDraft-D5UcNzwD.js";import{n as Te}from"./PinLockNotice-81ajCXyn.js";import{t as Ee}from"./SectionCard-D-Y9dDxQ.js";import{t as De}from"./QrCode-CURjWFb4.js";var G=r(),Oe=a((0,G.jsx)(`path`,{d:`M18 13H6c-.55 0-1-.45-1-1s.45-1 1-1h12c.55 0 1 .45 1 1s-.45 1-1 1`}),`RemoveRounded`),K=e(d(),1),q=612,ke=792,J={left:32,top:28,right:32,bottom:24},Y=q-J.left-J.right,X={brand:[11,37,107],info:[0,87,168],ink:[17,24,39],secondary:[107,114,128],faint:[156,163,175],rule:[229,231,235],danger:[198,40,40]},Ae=`se asigna al firmar`,je=`se asigna al guardar`;function Me(e,invD){let t=le(e),n=[{label:`SubTotal`,amount:e.subtotal,strong:!1},{label:`Exento`,amount:e.montoExento,strong:!1},{label:`Descuento`,amount:0,strong:!1},{label:`Base imponible 16,00 %`,amount:e.baseGeneral,strong:!1}];return e.baseReducida!==0&&n.push({label:`Base imponible 8,00 %`,amount:e.baseReducida,strong:!1}),t.base!==0&&n.push({label:`Base imponible 16 % + 15 % adic.`,amount:t.base,strong:!1}),n.push({label:`IVA 16,00 %`,amount:e.ivaGeneral,strong:!1}),e.ivaReducida!==0&&n.push({label:`IVA 8,00 %`,amount:e.ivaReducida,strong:!1}),t.iva!==0&&n.push({label:`IVA 16,00 % (base adicional)`,amount:Math.round(t.base*16)/100,strong:!1},{label:`IVA 15,00 % adicional`,amount:Math.round(t.iva*100-Math.round(t.base*16))/100,strong:!1}),(invD&&!invD.emisor?.especial&&!(e.igtf>0))||e.promociones>0&&n.push({label:`Promociones y regalos`,amount:-e.promociones,strong:!1}),n.push({label:`IGTF (3 %)`,amount:e.igtf,strong:!1}),n.push({label:`Total`,amount:e.totalPagar,strong:!0}),n}var Ne=new Map;function Pe(e){let t=Ne.get(e);if(t)return t;let n=(async()=>{if(typeof window>`u`||typeof Image>`u`)return null;try{let t=await fetch(e);if(!t.ok)return null;let n=await t.blob(),r=await new Promise((e,t)=>{let r=new FileReader;r.onload=()=>e(String(r.result)),r.onerror=()=>t(r.error),r.readAsDataURL(n)});return{dataUrl:r,...await new Promise(e=>{let t=new Image;t.onload=()=>e({width:t.naturalWidth||1,height:t.naturalHeight||1}),t.onerror=()=>e({width:1,height:1}),t.src=r})}}catch{return null}})();return Ne.set(e,n),n}async function Fe(t){if(!t)return null;try{return await(await b(()=>import(`./browser-Cpc4qo6y.js`).then(t=>e(t.t(),1)),__vite__mapDeps([0,1]))).toDataURL(t,{margin:0,width:256,errorCorrectionLevel:`M`})}catch{return null}}function Ie(e){return e.tipo===`NOTA_CREDITO`||e.tipo===`NOTA_DEBITO`}function Le(e){let t=e.referencia;return[[`Nº de Factura Afectada`,t?.numero??`—`],[`Nº de control`,t?.numeroControl??`—`],[`Fecha de Factura Afectada`,t?oe(t.fechaEmision):`—`],[`Monto de Factura Afectada`,t?.total==null?`—`:`Bs. ${u(t.total)}`],...(e.tipoAjuste?[[`Tipo de ajuste`,({DEVOLUCION:`Devolución de bienes o servicios`,ANULACION:`Anulación de la operación`,ERROR_PRECIO:`Error en el precio`})[e.tipoAjuste]??e.tipoAjuste]]:[]),[`Motivo`,e.motivo??`—`]]}function Re(e){let t=e.tipo;if(t===`PROFORMA`)return{title:`FACTURA PROFORMA`,subtitle:`DOCUMENTO PREVIO A LA FACTURA · SIN VALIDEZ FISCAL`};let n=`${(W[t]??e.tipoEtiqueta).toUpperCase()} ELECTRÓNICA`;return Ie(e)?{title:n,subtitle:e.referencia?`SOBRE LA FACTURA Nº ${e.referencia.numero}`:null}:{title:n,subtitle:ne(e)?`ANULADA · COMPENSADA CON NOTA DE CRÉDITO`:null}}function ze(e){let t=e.firma?.firmante??e.emisor.nombre;return C(t,e.firma?.enNombreDe,!/^[VE]/i.test(e.emisor.rif))}function Be(e){return u(e).replace(/,00$/,``)}function Ve(e){return e.vigenciaDias?e.vigenciaDias:e.venceEl?Math.round((new Date(e.venceEl).getTime()-new Date(e.fechaEmision).getTime())/864e5):15}function He(e,t,n,r,i,a,o=7.5,s=10){let c=a&&a.trim()!==``?a.trim():`—`,l=`${i}: `;e.setFont(`helvetica`,`bold`),e.setFontSize(o),e.setTextColor(...X.ink);let u=e.getTextWidth(l),d=`${l}${c}`,f=e.splitTextToSize(d,r);if(f.length<=1)return e.text(l,t,n),e.setFont(`helvetica`,`normal`),e.text(c,t+u,n),n+s;let p=f[0].slice(l.length);e.text(l,t,n),e.setFont(`helvetica`,`normal`),e.text(p,t+u,n);let m=n+s;for(let n=1;n<f.length;n++)e.text(f[n],t,m),m+=s;return m}function Z(e,t,n,r,i,a=7.5){e.setFontSize(a),e.setFont(`helvetica`,`bold`);let o=e.getTextWidth(i);return e.setTextColor(...X.ink),e.text(i,t,n,{align:`right`}),e.setFont(`helvetica`,`normal`),e.setTextColor(...X.secondary),e.text(`${r}: `,t-o,n,{align:`right`}),n+10}function Ue(e,t){let n=!t&&e.domicilio?.trim()?[[`Domicilio Fiscal`,e.domicilio]]:[];return[[`Nombre o Razón Social`,e.nombre],[`RIF/CI`,e.rif],...t?[[`Domicilio Fiscal`,e.domicilio],[`Teléfono`,e.telefono],[`Correo`,e.correo]]:n,...e.especial?[[`Contribuyente especial`,`Sí`]]:[]]}function We(e,t,n,r,i,a,o){let s=n;e.setFont(`helvetica`,`bold`),e.setFontSize(6.5),e.setTextColor(...X.info),e.text(i.toUpperCase(),t,s),s+=10;for(let[n,i]of Ue(a,o))s=He(e,t,s,r,n,i);return s}function Ge(e,t,n,r){let i=1,a=Ue(n,r);e.setFont(`helvetica`,`normal`),e.setFontSize(7.5);for(let[n,r]of a){let a=`${n}: ${r&&r.trim()!==``?r.trim():`—`}`;i+=e.splitTextToSize(a,t).length}return i*10+4}async function Ke(e){let invL=await(window.__sntInv?.logoPdf?.(e)??null);let[{default:t},n,r,i]=await Promise.all([b(()=>import(`./jspdf.es.min-CyMZxnj0.js`).then(e=>e.t),__vite__mapDeps([2,1,3])),Pe(_e),Pe(me),Fe(e.qrUrl)]),a=new t({orientation:`portrait`,unit:`pt`,format:`letter`});a.setProperties({title:te(e),author:e.emisor.nombre,creator:`SENIAT Portal Web`});let o=D(e),s=Ie(e),c=(L=>window.__sntInv?.leyendasPdf(L,o)??L)(!o&&e.leyendas&&e.leyendas.length>0?e.leyendas:[]),l=c.length>=3?c[c.length-1]:null,d=(l?16:4)+24,f=ke-J.bottom-d,p=()=>{let e=ke-J.bottom-d+4;a.setDrawColor(...X.rule),a.setLineWidth(.6),a.line(J.left,e,q-J.right,e);let t=e+10;if(l){a.setFont(`helvetica`,`normal`),a.setFontSize(6.5),a.setTextColor(...X.ink);let e=a.splitTextToSize(l,Y);a.text(e[0],q/2,t,{align:`center`}),t+=10}if(r){let e=r.width/r.height*16;a.addImage(r.dataUrl,`PNG`,J.left,t-4,e,16)}a.setFont(`helvetica`,`normal`),a.setFontSize(6),a.setTextColor(...X.faint),a.text(`Servicio Nacional Integrado de Administración Aduanera y Tributaria · Facturación Electrónica v1.0`,q-J.right,t+6,{align:`right`})},m=J.top,{title:h,subtitle:g}=Re(e),{date:ee,time:_}=z(e.fechaEmision),v=!o&&e.fechaAsignacionControl?z(e.fechaAsignacionControl):null;if(n){let e=n.width/n.height*30;a.addImage(n.dataUrl,`PNG`,J.left,m,e,30)}else a.setFont(`helvetica`,`bold`),a.setFontSize(14),a.setTextColor(...X.brand),a.text(`SENIAT`,J.left,m+16);if(invL){let w=Math.min(invL.w/invL.h*30,110);a.addImage(invL.dataUrl,invL.fmt,J.left+(n?n.width/n.height*30:60)+14,m,w,30)}let y=i?64:0,x=i?q-J.right-y-14:q-J.right,S=m+8;if(a.setFont(`helvetica`,`bold`),a.setFontSize(8.5),a.setTextColor(...X.brand),a.text(h,x,S,{align:`right`}),S+=10,g&&(a.setFont(`helvetica`,`normal`),a.setFontSize(6.5),a.setTextColor(...X.secondary),a.text(g,x,S,{align:`right`}),S+=10),a.setFont(`helvetica`,`bold`),a.setFontSize(14),a.setTextColor(...X.brand),a.text(e.numero?`Nº ${e.numero}`:`Nº ${o?je:Ae}`,x,S+4,{align:`right`}),S+=15,S=Z(a,x,S,`Fecha de emisión`,ee),o?e.venceEl&&(S=Z(a,x,S,`Válida hasta`,`${oe(e.venceEl)} (${Ve(e)} días)`)):(S=Z(a,x,S,`Hora de emisión`,_),S=Z(a,x,S,`Nº de control`,e.numeroControl??(e.numero?`—`:Ae)),v&&(S=Z(a,x,S,`Fecha de asignación`,v.date),S=Z(a,x,S,`Hora de asignación`,v.time))),i){let e=q-J.right-y-6;a.setDrawColor(...X.rule),a.setLineWidth(.6),a.roundedRect(e,m,y+6,y+6,4,4),a.addImage(i,`PNG`,e+3,m+3,y,y)}m=Math.max(S,m+(i?y+10:38))+6;let C=(Y-16-14)/2,w=Ge(a,C,e.emisor,!0),T=Ge(a,C,e.receptor,!1),E=Math.max(w,T)+16;a.setDrawColor(...X.rule),a.setLineWidth(.6),a.roundedRect(J.left,m,Y,E,5,5),We(a,J.left+8,m+8+6,C,`Emisor`,e.emisor,!0),We(a,J.left+8+C+14,m+8+6,C,s?`Adquirente`:`Adquirente / Cliente`,e.receptor,!1),m+=E+10;let re=[[`Lugar de emisión`,e.lugarEmision],[`Condición de pago`,e.condicionPago===`CREDITO`?`Crédito a ${e.diasCredito??0} días`:`Contado`],[`Forma de pago`,R[e.formaPago]??e.formaPago],...e.formaPago===`MIXTO`&&e.montoDivisas?[[`Pagado en divisas`,j(e.montoDivisas)]]:[],[`Medio de pago`,e.medioPago],...e.banco?[[`Banco`,e.banco]]:[]],ie=e=>{let t=J.left;for(let[n,r]of e){a.setFontSize(7.5),a.setFont(`helvetica`,`bold`);let e=a.getTextWidth(`${n}: `);a.setFont(`helvetica`,`normal`);let i=e+a.getTextWidth(r)+16;t>J.left&&t+i>q-J.right&&(t=J.left,m+=11),a.setFont(`helvetica`,`bold`),a.setTextColor(...X.ink),a.text(`${n}: `,t,m),a.setFont(`helvetica`,`normal`),a.text(r,t+e,m),t+=i}m+=12};ie(re),s&&ie(Le(e)),ne(e)&&(a.setDrawColor(...X.danger),a.setLineWidth(1.2),a.rect(J.left,m-4,Y,16),a.setFont(`helvetica`,`bold`),a.setFontSize(7.5),a.setTextColor(...X.danger),a.text(`FACTURA ANULADA · SIN EFECTOS FISCALES`,q/2,m+6.5,{align:`center`}),m+=20);if(window.__sntInv?.esFormal(e)){a.setDrawColor(...X.brand),a.setLineWidth(.8),a.rect(J.left,m-4,Y,16),a.setFont(`helvetica`,`bold`),a.setFontSize(7.5),a.setTextColor(...X.brand),a.text(window.__sntInv.leyendaFormal(),q/2,m+6.5,{align:`center`}),m+=20}let k={qty:{x:J.left,w:30,align:`left`},desc:{x:J.left+32,w:Y-32-72-42-32-72,align:`left`},unit:{x:q-J.right-72-32-42,w:70,align:`right`},disc:{x:q-J.right-72-32,w:40,align:`right`},aliq:{x:q-J.right-72,w:30,align:`right`},total:{x:q-J.right,w:70,align:`right`}},A=()=>{a.setFont(`helvetica`,`bold`),a.setFontSize(6.5),a.setTextColor(...X.ink),(e.tipo===`NOTA_CREDITO`?(a.setFontSize(5.5),a.text(`Cant. dev.`,k.qty.x,m),a.setFontSize(6.5)):a.text(`Cant.`,k.qty.x,m)),a.text(`Concepto / Descripción`,k.desc.x,m),a.text(`Precio Unitario`,k.unit.x,m,{align:`right`}),a.text(`% Desc.`,k.disc.x,m,{align:`right`}),a.text(`Alíc.`,k.aliq.x,m,{align:`right`}),a.text(`Total`,k.total.x,m,{align:`right`}),m+=4,a.setDrawColor(...X.rule),a.setLineWidth(.5),a.line(J.left,m,q-J.right,m),m+=10};A();for(let t of e.items){let e=t.alicuota===`E`?`${t.descripcion} (E)`:t.descripcion;a.setFont(`helvetica`,`normal`),a.setFontSize(7);let n=a.splitTextToSize(e,k.desc.w-4),r=Math.max(1,n.length)*9+3;m+r>f&&(p(),a.addPage(),m=J.top+8,A()),a.setTextColor(...X.ink),a.text(Be(t.cantidad),k.qty.x,m),n.forEach((e,t)=>a.text(e,k.desc.x,m+t*9)),a.text(`${u(t.precio)} Bs.`,k.unit.x,m,{align:`right`}),a.text(`0,00 %`,k.disc.x,m,{align:`right`}),(t.alicuota===`A`&&a.setFontSize(5.5),a.text(({G:`16 %`,R:`8 %`,A:`16%+15%`,E:`Exento`})[t.alicuota]??t.alicuota,k.aliq.x,m,{align:`right`}),a.setFontSize(7)),a.text(`${u(t.monto)} Bs.`,k.total.x,m,{align:`right`}),m+=r}for(let t of e.promociones??[]){a.setFont(`helvetica`,`normal`),a.setFontSize(7);let e=a.splitTextToSize(t.descripcion,k.desc.w-4),n=Math.max(1,e.length)*9+3;m+n>f&&(p(),a.addPage(),m=J.top+8,A()),a.setTextColor(...X.ink),a.text(`—`,k.qty.x,m),e.forEach((e,t)=>a.text(e,k.desc.x,m+t*9)),a.text(`—`,k.aliq.x,m,{align:`right`}),a.text(`-${u(t.monto)} Bs.`,k.total.x,m,{align:`right`}),m+=n}a.setDrawColor(...X.rule),a.setLineWidth(.5),a.line(J.left,m-2,q-J.right,m-2),m+=10;let M=Me(e.totales,e),N=M.length*11+8,ae=N+(()=>{if(a.setFont(`helvetica`,`normal`),a.setFontSize(6.5),o)return 26;if(c.length===0)return 32;if(c.length<3)return a.splitTextToSize(c.join(` `),Y).length*8.5+8;let e=a.splitTextToSize(c[0],Y).length*8.5,t=a.splitTextToSize(c[1].toUpperCase(),Y).length*9+6,n=c.slice(2,-1).reduce((e,t)=>e+a.splitTextToSize(t,Y).length*8.5+4,0);return e+t+n+10})()+14;m+ae>f?(p(),a.addPage(),m=J.top+8):m=Math.max(m,f-ae);let P=Y-250-14,F=q-J.right-250,I=e.tasaBcv!=null&&e.tasaBcv>0,se=q-J.right,ce=se-78,B=m;for(let t of M)t.strong&&(a.setDrawColor(...X.brand),a.setLineWidth(.6),a.line(F,B-7,se,B-7),B+=2),a.setFont(`helvetica`,t.strong?`bold`:`normal`),a.setFontSize(7.5),a.setTextColor(...X.ink),a.text(`${t.label}:`,F,B),I&&e.tasaBcv&&a.text(`${u(U(t.amount/e.tasaBcv))} USD`,ce,B,{align:`right`}),a.text(`${u(t.amount)} Bs.`,se,B,{align:`right`}),B+=11;let V=m+Math.max(0,N-52);if(e.firma){a.setFont(`helvetica`,`bold`),a.setFontSize(6.5),a.setTextColor(...X.ink),a.text(`DOCUMENTO EMITIDO ELECTRÓNICAMENTE · NO REQUIERE SELLO HÚMEDO`,J.left,V),V+=9,a.setFont(`helvetica`,`normal`),a.setFontSize(6),a.setTextColor(...X.secondary);let t=`Firmado por ${ze(e)} el ${L(e.firma.fecha)} · ${O(e.firma.metodo)} · certificado ${e.firma.certificado}`,n=a.splitTextToSize(t,P);for(let e of n)a.text(e,J.left,V),V+=8;if(e.huella){a.setFontSize(5.5),a.setTextColor(...X.faint);let t=a.splitTextToSize(`Huella: ${e.huella}`,P);for(let e of t)a.text(e,J.left,V),V+=7}}else a.setFont(`helvetica`,`normal`),a.setFontSize(7),a.setTextColor(...X.secondary),a.text(`Documento sin firmar.`,J.left,V),V+=10;if(I&&e.tasaBcv&&(V+=2,V=(m=>{let mix=e.formaPago===`MIXTO`,d=mix?Number(e.montoDivisas)||0:e.totales.totalPagar/e.tasaBcv,b=mix?Math.round(d*e.tasaBcv*100)/100:e.totales.totalPagar;for(let[l,v]of[[`Monto recibido en divisas`,`${u(d)} USD`],[`Tasa BCV aplicada`,`Bs. ${wt(e.tasaBcv)}`],[`Equivalente en moneda nacional`,`Bs. ${u(b)}`]])m=He(a,J.left,m,P,l,v,7,9);return m})(V),V+=1,a.setFont(`helvetica`,`normal`),a.setFontSize(6),a.setTextColor(...X.secondary),a.splitTextToSize(window.__sntInv?.leyendaDivisas(e)??``,P).forEach(e=>{a.text(e,J.left,V),V+=7.5})),m=Math.max(B,V)+8,o){a.setFont(`helvetica`,`normal`),a.setFontSize(6.5),a.setTextColor(...X.secondary);let t=`Esta proforma es un documento previo a la factura: no tiene validez fiscal, no lleva número de control ni da derecho a crédito fiscal. Vigencia: ${Ve(e)} días desde su emisión.`,n=a.splitTextToSize(t,Y);for(let e of n)a.text(e,J.left,m),m+=8.5}else if(c.length===0){a.setFont(`helvetica`,`normal`),a.setFontSize(6.5),a.setTextColor(...X.secondary);let e=a.splitTextToSize(window.__sntInv?.leyendaNorma()??`Emitido conforme a las Providencias Administrativas SNAT/2011/00071 y SNAT/2024/000102.`,Y);for(let t of e)a.text(t,J.left,m),m+=8.5}else if(c.length<3){a.setFont(`helvetica`,`normal`),a.setFontSize(6.5),a.setTextColor(...X.ink);let e=a.splitTextToSize(c.join(` `),Y);for(let t of e)a.text(t,J.left,m),m+=8.5}else{a.setFont(`helvetica`,`normal`),a.setFontSize(6.5),a.setTextColor(...X.ink);for(let e of a.splitTextToSize(c[0],Y))a.text(e,J.left,m),m+=8.5;m+=4,a.setFont(`helvetica`,`bold`),a.setFontSize(7);for(let e of a.splitTextToSize(c[1].toUpperCase(),Y))a.text(e,q/2,m,{align:`center`}),m+=9;a.setFont(`helvetica`,`normal`),a.setFontSize(6.5);for(let e of c.slice(2,-1)){m+=3;for(let t of a.splitTextToSize(e,Y))a.text(t,q/2,m,{align:`center`}),m+=8.5}}return p(),a.output(`blob`)}var qe=a((0,G.jsx)(`path`,{d:`M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z`}),`Close`),Je=a((0,G.jsx)(`path`,{d:`M15.5 14h-.79l-.28-.27c1.2-1.4 1.82-3.31 1.48-5.34-.47-2.78-2.79-5-5.59-5.34-4.23-.52-7.78 3.04-7.27 7.27.34 2.8 2.56 5.12 5.34 5.59 2.03.34 3.94-.28 5.34-1.48l.27.28v.79l4.26 4.25c.41.41 1.07.41 1.48 0l.01-.01c.41-.41.41-1.07 0-1.48zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14m0-7c-.28 0-.5.22-.5.5V9H7.5c-.28 0-.5.22-.5.5s.22.5.5.5H9v1.5c0 .28.22.5.5.5s.5-.22.5-.5V10h1.5c.28 0 .5-.22.5-.5s-.22-.5-.5-.5H10V7.5c0-.28-.22-.5-.5-.5`}),`ZoomInRounded`),Ye=1400;function Xe(){return b(()=>import(`./pdf-BlSus-3f.js`),__vite__mapDeps([4,3]))}async function Ze(e){let[t,{default:n}]=await Promise.all([Xe(),b(()=>import(`./pdf.worker.min-BTSlrQqR.js`),[])]);t.GlobalWorkerOptions.workerPort??=new n;let r=t.getDocument({data:new Uint8Array(await e.arrayBuffer())});try{let e=await r.promise,t=[];for(let n=1;n<=e.numPages;n++){let r=await e.getPage(n),i=r.getViewport({scale:1}),a=r.getViewport({scale:Ye/i.width}),o=window.document.createElement(`canvas`);o.width=Math.ceil(a.width),o.height=Math.ceil(a.height),await r.render({canvas:o,viewport:a}).promise,t.push({image:o.toDataURL(`image/png`),text:await r.getTextContent(),viewport:i}),r.cleanup()}return t}finally{await r.destroy()}}function Qe(e,t){let n=null,r=!1;return Xe().then(({TextLayer:i})=>{if(r)return;e.replaceChildren();let a=new i({textContentSource:t.text,container:e,viewport:t.viewport});return n=a,a.render()}).catch(()=>void 0),()=>{r=!0,n?.cancel()}}var $e={position:`absolute`,inset:0,overflow:`clip`,lineHeight:1,textAlign:`initial`,transformOrigin:`0 0`,zIndex:0,"--scale-round-x":`1px`,"--scale-round-y":`1px`,"--text-scale-factor":`calc(var(--total-scale-factor) * var(--min-font-size))`,"--min-font-size-inv":`calc(1 / var(--min-font-size))`,"& :is(span, br)":{color:`transparent`,position:`absolute`,whiteSpace:`pre`,cursor:`text`,transformOrigin:`0% 0%`,userSelect:`text`},"& > :not(.markedContent), & .markedContent span:not(.markedContent)":{zIndex:1,fontSize:`calc(var(--text-scale-factor) * var(--font-height))`,transform:`rotate(var(--rotate, 0deg)) scaleX(var(--scale-x, 1)) scale(var(--min-font-size-inv))`},"& .markedContent":{display:`contents`},"& ::selection":{background:`rgba(0, 0, 255, 0.25)`,color:`transparent`}};function et({page:e,alt:t}){let n=(0,K.useRef)(null);return(0,K.useEffect)(()=>{let t=n.current,r=t?.parentElement;if(!t||!r)return;let i=()=>t.style.setProperty(`--total-scale-factor`,String(r.clientWidth/e.viewport.width));i();let a=typeof ResizeObserver>`u`?null:new ResizeObserver(i);a?.observe(r);let o=Qe(t,e);return()=>{a?.disconnect(),o()}},[e]),(0,G.jsxs)(f,{sx:{position:`relative`,bgcolor:`#fff`},children:[(0,G.jsx)(f,{component:`img`,src:e.image,alt:t,"data-testid":`invoice-pdf-page`,draggable:!1,sx:{display:`block`,width:`100%`,height:`auto`,userSelect:`none`}}),(0,G.jsx)(f,{ref:n,"data-testid":`invoice-pdf-text`,sx:$e})]})}var tt=`612 / 792`;function nt({source:e,build:t,label:n}){let[r,i]=(0,K.useState)(null),[a,o]=(0,K.useState)(0);(0,K.useEffect)(()=>{let n=!0;return Promise.resolve().then(()=>t(e)).then(Ze).then(t=>n&&i({source:e,attempt:a,status:`ready`,pages:t})).catch(()=>n&&i({source:e,attempt:a,status:`error`})),()=>{n=!1}},[e,t,a]);let s=r&&r.source===e&&r.attempt===a?r:{status:`loading`};return(0,G.jsx)(f,{component:`article`,"aria-label":n,"aria-busy":s.status===`loading`,children:s.status===`error`?(0,G.jsx)(rt,{onRetry:()=>o(e=>e+1)}):s.status===`loading`?(0,G.jsx)(v,{variant:`rounded`,"data-testid":`invoice-pdf-loading`,"aria-label":`Cargando el documento`,sx:{width:`100%`,height:`auto`,aspectRatio:tt}}):(0,G.jsx)(it,{pages:s.pages})})}function rt({onRetry:e}){return(0,G.jsxs)(m,{spacing:1.5,"data-testid":`invoice-pdf-error`,children:[(0,G.jsxs)(h,{severity:`error`,children:[(0,G.jsx)(`strong`,{children:`No pudimos mostrar el documento.`}),` Inténtalo de nuevo. Si sigue pasando, descárgalo en PDF.`]}),(0,G.jsx)(f,{children:(0,G.jsx)(c,{variant:`outlined`,color:`secondary`,size:`small`,onClick:e,children:`Reintentar`})})]})}function it({pages:e}){let[t,n]=(0,K.useState)(!1);return(0,G.jsxs)(m,{spacing:1.5,"data-testid":`invoice-pdf`,children:[e.map((e,t)=>(0,G.jsx)(f,{sx:{border:`1px solid ${o[200]}`,borderRadius:`8px`,overflow:`hidden`},children:(0,G.jsx)(et,{page:e,alt:``})},t)),(0,G.jsx)(f,{sx:{display:`flex`,justifyContent:`center`},children:(0,G.jsx)(c,{variant:`outlined`,color:`secondary`,size:`small`,startIcon:(0,G.jsx)(Je,{fontSize:`small`}),onClick:()=>n(!0),children:`Ver en grande`})}),(0,G.jsx)(g,{fullScreen:!0,open:t,onClose:()=>n(!1),slotProps:{paper:{"aria-label":`Documento en grande`,sx:{bgcolor:o[900]}}},children:(0,G.jsxs)(f,{"data-testid":`invoice-pdf-zoom`,sx:{position:`relative`,flexShrink:0,p:{xs:1,sm:3}},children:[(0,G.jsx)(l,{"aria-label":`Cerrar`,onClick:()=>n(!1),sx:{position:`fixed`,top:12,right:12,zIndex:2,bgcolor:`#fff`,"&:hover":{bgcolor:o[100]}},children:(0,G.jsx)(qe,{})}),(0,G.jsx)(m,{spacing:2,sx:{maxWidth:1100,mx:`auto`},children:e.map((t,n)=>(0,G.jsx)(et,{page:t,alt:`Página ${n+1} de ${e.length}`},n))})]})})]})}function at({document:e,label:t}){return(0,G.jsx)(nt,{source:e,build:Ke,label:t})}var ot=a((0,G.jsx)(`path`,{d:`M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5zm7 10c0 4.52-2.98 8.69-7 9.93-4.02-1.24-7-5.41-7-9.93V6.3l7-3.11 7 3.11zm-11.59.59L6 13l4 4 8-8-1.41-1.42L10 14.17z`}),`VerifiedUserOutlined`),Q={status:`waiting`,documentId:null,networkError:!1,rateLimited:!1};function st(e,t,n={}){let{onDone:r,pollMs:i=T,maxMs:a=w,rateLimitedMs:o=B}=n,[s,c]=(0,K.useState)(Q),[l,u]=(0,K.useState)(0),d=(0,K.useRef)(r),f=(0,K.useRef)(t);(0,K.useEffect)(()=>{d.current=r,f.current=t},[r,t]),(0,K.useEffect)(()=>{if(!e)return;let t=!1,n=!1,r=!1,s,l=0,u=document.visibilityState===`visible`?Date.now():null,p=()=>l+(u===null?0:Date.now()-u),m=()=>{window.clearTimeout(s),s=void 0},h=e=>{n=!0,m(),c(e)},g=e=>{m(),!t&&!n&&document.visibilityState===`visible`&&(s=window.setTimeout(ee,e))};async function ee(){if(s=void 0,t||n||r)return;if(p()>=a){h({...Q,status:`timeout`});return}r=!0;let e=i;try{let e=await f.current();if(t)return;if(e.kind===`done`){h({...Q,status:`done`,documentId:e.documentId}),d.current?.(e.documentId);return}if(e.kind!==`waiting`){h({...Q,status:e.kind});return}c(Q)}catch(n){if(t)return;let r=n instanceof A?n.status:null;if(r===404){h({...Q,status:`gone`});return}if(r===401){h({...Q,status:`unauthorized`});return}r===429?(e=Math.max(i,o),c({...Q,rateLimited:!0})):c({...Q,networkError:!0})}finally{r=!1}g(e)}let _=()=>{t||n||(document.visibilityState===`visible`?(u===null&&(u=Date.now()),r||g(0)):(u!==null&&(l+=Date.now()-u),u=null,m()))};return document.addEventListener(`visibilitychange`,_),g(0),()=>{t=!0,m(),document.removeEventListener(`visibilitychange`,_)}},[e,l,i,a,o]);let p=(0,K.useCallback)(()=>{c(Q),u(e=>e+1)},[]);return{...s,checkNow:p}}function ct(e,t={}){let{onConverted:n,pollMs:r,maxMs:i}=t,{status:a,documentId:o,...s}=st(e,(0,K.useCallback)(async()=>{let t=V(await fe(e??``));return t.kind===`converted`?{kind:`done`,documentId:t.facturaId}:t},[e]),{onDone:n,pollMs:r,maxMs:i});return{status:a===`done`?`converted`:a,facturaId:o,...s}}function lt(e,t={}){let{onIssued:n,pollMs:r=k,maxMs:i}=t,a=(0,K.useCallback)(async()=>{if(!e)return{kind:`waiting`};let t=pe(await E(e.kind),e);return t?{kind:`done`,documentId:t.id}:{kind:`waiting`}},[e]);return st(e?.key??null,a,{onDone:n,pollMs:r,maxMs:i})}var ut={VENCIDA:`El código venció sin que se confirmara la firma. Cierra esta ventana e inténtalo de nuevo.`,CANCELADA:`La firma se canceló. Cierra esta ventana e inténtalo de nuevo.`},dt={expired:`La proforma venció sin que se firmara la factura. Para facturar, haz una nueva.`,gone:`No encontramos esta proforma en tu cuenta. Revisa tus facturas emitidas.`,invalid:`Esta proforma ya no se puede convertir en factura. Revísala en tus facturas emitidas.`,unauthorized:`Tu sesión terminó. Entra de nuevo y revisa tus facturas emitidas antes de volver a firmar.`},ft={gone:`No pudimos consultar tus notas emitidas. Revisa la factura antes de volver a firmar.`,unauthorized:`Tu sesión terminó. Entra de nuevo y revisa las notas de la factura antes de volver a firmar.`},pt=e=>/\b(C\.\s?A|S\.\s?A|S\.\s?R\.\s?L)\.?$/i.test(e.trim());function mt({operacion:e,resumen:t}){let n=(0,G.jsx)(`strong`,{children:t.receptorNombre}),r=(0,G.jsx)(`strong`,{children:I(t.totalPagar)}),i=t.referenciaNumero??`—`;switch(e){case`EMITIR_NOTA_CREDITO`:case`EMITIR_NOTA_DEBITO`:{let t=e===`EMITIR_NOTA_CREDITO`?`nota de crédito`:`nota de débito`;return{title:`Firmar la ${t}`,what:`la ${t}`,summary:(0,G.jsxs)(G.Fragment,{children:[t===`nota de crédito`?`Nota de crédito`:`Nota de débito`,` a `,n,` por `,r,`, sobre la factura Nº `,i,`.`]})}}case`ANULAR_FACTURA`:return{title:`Firmar la anulación`,what:`la anulación`,summary:(0,G.jsxs)(G.Fragment,{children:[`Anular la factura Nº `,(0,G.jsx)(`strong`,{children:i}),` a `,n,`: se emite una nota de crédito por `,r,`.`]})};case`ENVIAR_PROFORMA`:return{title:`Firmar la proforma`,what:`la proforma`,summary:(0,G.jsxs)(G.Fragment,{children:[`Proforma Nº `,i,` a `,n,` por `,r,` (total estimado). Al firmarla se la enviamos.`]})};case`EMITIR_RETENCIONES`:{let e=t.cantidad??0;return{title:`Firmar los comprobantes`,what:`los comprobantes de retención`,summary:(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(`strong`,{children:e}),` `,e===1?`comprobante`:`comprobantes`,` de retención del `,t.porcentaje??75,` % por un total de `,r,`.`]})}}case`CONVERTIR_PROFORMA`:return{title:`Firmar la factura`,what:`la factura`,summary:(0,G.jsxs)(G.Fragment,{children:[`Factura a `,n,` por `,r,`, con los datos de la proforma Nº `,i,`.`]})};default:return{title:`Firmar la factura`,what:`la factura`,summary:(0,G.jsxs)(G.Fragment,{children:[`Factura a `,n,` por `,r,`.`]})}}}function ht({signature:e,onConfirmed:r,onClose:a,pollIntervalMs:c=2e3,method:l,lockedUntil:u}){let[d,p]=(0,K.useState)(e),[m,h]=(0,K.useState)(!1),[g,v]=(0,K.useState)(null),[b,te]=(0,K.useState)(``),[S,ne]=(0,K.useState)(null),w=(0,K.useRef)(null),T=(0,K.useRef)(!1),E=e.contrato?.tipo===`CONVERSION`?e.contrato:null,D=e.contrato?.tipo===`NOTA`?e.contrato.qr??null:null,O=(l??(E&&ie||D?`app`:re?`pin`:`app`))===`pin`,k=ye(O?S??u:null),j=!O&&E!==null,M=!O&&D!==null,N=j||M,F=j&&!!E?.sinLlaveTelefono,I=_(`(max-width: 767.98px), (pointer: coarse)`),L=e=>{T.current||(p(e),e.estado===`CONFIRMADA`&&e.documentoId&&(T.current=!0,r(e.documentoId)))},oe=e=>{T.current||P(),L({...d,estado:`CONFIRMADA`,documentoId:e,metodo:`BIOMETRIA_APP`})},R=ct(j&&!F?E?.proformaId??null:null,{onConverted:oe}),z=lt(M?D:null,{onIssued:oe}),B=M?{...z,signed:z.status===`done`}:{...R,signed:R.status===`converted`},V=!O&&!e.contrato;Te(()=>x(e.id).then(e=>{e.estado===`CONFIRMADA`&&!T.current&&P(),L(e)},()=>void 0),c,V&&d.estado===`PENDIENTE`);let le=async()=>{if(!(b.length===0||m||k)){h(!0),v(null);try{L(await ce(d,b))}catch(e){e instanceof A&&e.codigo===`PIN_BLOQUEADO`&&e.bloqueadoHasta?ne(e.bloqueadoHasta):v(e instanceof i?e.message:`No se pudo firmar con la clave.`),te(``),w.current?.focus()}finally{h(!1)}}},H=async()=>{h(!0),v(null);try{L(await de(e.id))}catch(e){v(e instanceof i?e.message:`No se pudo confirmar la firma.`)}finally{h(!1)}},ue=()=>{T.current=!0,d.estado===`PENDIENTE`&&!d.contrato&&se(e.id).catch(()=>void 0),a()},U=ut[d.estado]??(j?dt[R.status]:M?ft[z.status]:void 0),fe=N&&(B.status===`gone`||B.status===`invalid`||B.status===`unauthorized`)?`error`:`warning`,W=mt(d);return(0,G.jsx)(be,{open:!0,title:W.title,onCancel:ue,cancelLabel:U||F?`Cerrar`:`Cancelar`,children:(0,G.jsxs)(f,{sx:{display:`flex`,flexDirection:`column`,alignItems:`center`,gap:2,textAlign:`center`},children:[(0,G.jsxs)(f,{sx:{alignSelf:`stretch`,p:`12px 14px`,borderRadius:`12px`,bgcolor:s[50],textAlign:`left`,color:o[600]},children:[W.summary,d.operacion===`EMITIR_FACTURA`&&d.contrato&&(0,G.jsx)(f,{sx:{mt:`6px`,fontSize:13},children:`Ya la guardamos como proforma: si no la firmas ahora, la encuentras en tus emitidas.`})]}),U?(0,G.jsx)(t,{severity:fe,sx:{textAlign:`left`},children:U}):F?(0,G.jsxs)(t,{severity:`info`,sx:{alignSelf:`stretch`,textAlign:`left`},children:[(0,G.jsx)(`strong`,{children:`El certificado se pide desde la app.`}),` La factura se firma en la app SENIAT con el certificado de tu teléfono, y tu cuenta todavía no lo tiene. Pídelo desde la app; mientras tanto, la proforma queda guardada.`,` `,(0,G.jsx)(ge,{component:y,to:`/invoicing/certificate`,color:`inherit`,sx:{fontWeight:600},children:`Ir al certificado`})]}):O?(0,G.jsxs)(f,{component:`form`,"aria-label":`Firmar ${W.what} con la clave`,onSubmit:e=>{e.preventDefault(),le()},sx:{alignSelf:`stretch`,display:`flex`,flexDirection:`column`,gap:1.5,textAlign:`left`},children:[k&&(0,G.jsxs)(t,{severity:`warning`,sx:{textAlign:`left`},children:[`Tu firma está bloqueada por intentos fallidos de la clave. Podrás firmar de nuevo a las `,(0,G.jsx)(`strong`,{children:ve(k)}),`.`]}),(0,G.jsx)(ee,{inputRef:w,label:`Clave de firma`,type:`password`,autoFocus:!0,value:b,onChange:e=>te(e.target.value.slice(0,64)),helperText:`La que creaste al solicitar el certificado. Después de 5 intentos fallidos la firma se bloquea 15 minutos.`,slotProps:{htmlInput:{autoComplete:`off`}},disabled:m||!!k}),(0,G.jsx)(n,{type:`submit`,variant:`contained`,color:`secondary`,disabled:b.length===0||m||!!k,children:m?`Firmando…`:`Firmar ${W.what}`})]}):(0,G.jsxs)(G.Fragment,{children:[(0,G.jsx)(De,{value:d.codigoQr,size:150,label:`Código QR para firmar ${W.what} en la app SENIAT`}),(0,G.jsxs)(f,{children:[(0,G.jsx)(f,{sx:{fontWeight:600,color:s[900]},children:`Escanea el código con la app SENIAT`}),(0,G.jsx)(f,{sx:{fontSize:13,lineHeight:`19px`,mt:`4px`},children:N?`Ahí revisas ${W.what} y la firmas con tu biometría. En la web no se piden claves: esta ventana se actualiza sola cuando la firmes.`:`Ahí confirmas con tu biometría. En la web no se piden claves: el documento se firma con tu certificado en el servidor.`})]}),N?(0,G.jsxs)(G.Fragment,{children:[(String(d.contrato?.proformaId??``).startsWith(`demo-`)||window.__sntSim?.activo&&d.contrato?.proformaId)&&(0,G.jsx)(n,{variant:`contained`,color:`secondary`,disabled:m,onClick:()=>{h(!0),(String(d.contrato.proformaId).startsWith(`demo-`)?fetch(`/api/invoicing/proformas/${d.contrato.proformaId}/simulacion-app`,{method:`POST`}):window.__sntSim.simular(d.contrato.proformaId)).then(()=>B.checkNow?.()).catch(e=>alert(e?.message??`No se pudo simular la firma.`)).finally(()=>h(!1))},children:`Simular la firma en la app (demostración)`}),I&&(0,G.jsx)(n,{variant:`contained`,color:`secondary`,href:d.codigoQr,children:`Abrir en la app SENIAT`}),B.status===`timeout`?(0,G.jsx)(t,{severity:`info`,sx:{alignSelf:`stretch`,textAlign:`left`},action:(0,G.jsx)(n,{color:`inherit`,size:`small`,onClick:B.checkNow,children:`Consultar ahora`}),children:`Dejamos de consultar después de 10 minutos. Si ya la firmaste en la app, consulta ahora.`}):(0,G.jsx)(f,{role:`status`,sx:{fontSize:13,fontWeight:600,color:o[600]},children:B.signed?M?`Nota emitida. Abriéndola…`:`Factura firmada. Abriéndola…`:`Esperando la firma en la app…`}),B.networkError&&B.status===`waiting`&&(0,G.jsx)(t,{severity:`info`,sx:{alignSelf:`stretch`,textAlign:`left`},children:`No pudimos consultar si ya la firmaste. Lo intentamos de nuevo en unos segundos.`}),B.rateLimited&&B.status===`waiting`&&(0,G.jsx)(t,{severity:`info`,sx:{alignSelf:`stretch`,textAlign:`left`},children:`Consultamos muy seguido: esperamos un poco antes de volver a consultar.`})]}):(0,G.jsx)(he,{onClick:H,loading:m,children:`Simular confirmación en la app`})]}),g&&(0,G.jsx)(t,{severity:`error`,sx:{alignSelf:`stretch`,textAlign:`left`},children:g}),(0,G.jsxs)(f,{sx:{alignSelf:`stretch`,display:`flex`,gap:1.5,alignItems:`center`,p:`12px 14px`,borderRadius:`12px`,border:`1px solid ${o[200]}`,textAlign:`left`},children:[(0,G.jsx)(f,{sx:{width:32,height:32,flexShrink:0,borderRadius:`8px`,bgcolor:s[50],color:s[700],display:`flex`,alignItems:`center`,justifyContent:`center`},children:(0,G.jsx)(ot,{sx:{fontSize:18}})}),(0,G.jsxs)(f,{sx:{flex:1,minWidth:0,fontSize:12,lineHeight:`17px`,overflowWrap:`break-word`},children:[`Se firma con el certificado de facturación electrónica de `,ae(d.certificado.titular,pt(d.certificado.titular)),O&&`, guardado en el módulo de seguridad (HSM) del SENIAT`,d.firmante&&` · firmas tú, ${C(d.firmante.nombre,d.firmante.enNombreDe,!0)}`,(0,G.jsx)(f,{sx:{fontSize:14,fontWeight:700,color:o[900],overflowWrap:`anywhere`,wordBreak:`break-word`},children:d.certificado.serie})]})]})]})})}var gt=e=>({rif:e.rif,nombre:e.nombre,domicilio:e.domicilio,correo:e.correo,telefono:e.telefono,especial:e.especial});function _t(e){let t=e.validityDays?new Date(e.issuedAt.getTime()+e.validityDays*864e5).toISOString():null;return{id:`draft`,tipo:e.kind,tipoEtiqueta:W[e.kind],numero:e.number??``,numeroControl:null,estado:`BORRADOR`,fechaEmision:e.issuedAt.toISOString(),lugarEmision:e.place,emisor:gt(e.issuer),receptor:{...gt(e.receiver),domicilio:xe(e.receiver),correo:null,telefono:null},items:e.lines.map((e,t)=>({linea:t+1,descripcion:e.descripcion,cantidad:e.cantidad,precio:e.precio,alicuota:e.alicuota,alicuotaEtiqueta:M(e.alicuota).label,monto:e.monto})),formaPago:e.paymentForm,medioPago:e.paymentMethod,condicionPago:e.paymentCondition,diasCredito:e.paymentCondition===`CREDITO`?e.creditDays??null:null,banco:e.bank??null,tasaBcv:e.bcvRate,equivalenteDivisas:null,montoDivisas:e.paymentForm===`MIXTO`?e.foreignAmount??null:null,totales:e.totals,firma:null,huella:null,qrUrl:null,leyendas:[],promociones:e.promotions??[],contribuyenteFormal:!!e.formal,monedaReferencia:e.currencyRef??null,referencia:e.adjusted?.reference??null,motivo:e.adjusted?.motivo??null,tipoAjuste:e.adjusted?.tipoAjuste??null,vigenciaDias:e.validityDays??null,venceEl:t}}function vt(e){let[t]=(0,K.useState)(()=>new Date),n=JSON.stringify(e),r=(0,K.useMemo)(()=>_t({...e,issuedAt:t}),[n,t]);return(0,G.jsx)(at,{document:r,label:`Vista previa de la ${W[e.kind].toLowerCase()}`})}function $({label:e,value:t}){return(0,G.jsxs)(f,{sx:{display:`flex`,justifyContent:`space-between`,gap:1,fontSize:14,fontWeight:600,color:o[900]},children:[(0,G.jsx)(`span`,{children:e}),(0,G.jsx)(f,{component:`span`,sx:{fontVariantNumeric:`tabular-nums`,whiteSpace:`nowrap`},children:I(t)})]})}
/* Prototipo: «Resumen de la factura» con desglose por ítem y moneda de referencia BCV opcional.
 * Se inserta en exchangeRate-C-tI7Z4_.js antes del resumen original `yt` (que se parchea para usar estas piezas).
 * Usa los locales del chunk: G (jsx), f (Box), u (número "1.234,56"), I ("Bs. 1.234,56"), o y s (paletas), H (tokens).
 * La lógica vive en window.__sntBcv (prototype/invoice/react/bcvCurrency.ts) y window.__sntInv.
 */

const invBcv = () => window.__sntBcv;
const invEsDivisa = m => !!invBcv()?.isForeign(m);
const invCent = n => Number(n) / 100;

function InvFila({ label, value, muted }) {
  return (0, G.jsxs)(f, {
    sx: { display: 'flex', justifyContent: 'space-between', gap: 1, fontSize: muted ? 11.5 : 12, color: muted ? 'text.secondary' : o[900], fontWeight: muted ? 400 : 600 },
    children: [(0, G.jsx)('span', { children: label }), (0, G.jsx)(f, { component: 'span', sx: { fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }, children: value })],
  });
}

// Cada ítem con su monto (en la divisa y en Bs. si hay moneda de referencia), su base imponible y su IVA.
function InvResumenItems({ items, moneda }) {
  const B = invBcv();
  if (!B) return null; // sin la lógica de monedas no se dibuja el desglose (nunca debería pasar)
  const code = invEsDivisa(moneda) ? moneda : null;
  return (0, G.jsx)(f, {
    component: 'ol', 'aria-label': 'Ítems de la factura',
    sx: { listStyle: 'none', m: 0, p: 0, display: 'flex', flexDirection: 'column', gap: 1.25 },
    children: items.map((it, ix) => {
      const l = B.summarizeItem({ ...it, alicuota: it.alicuota || 'G' }, code ?? 'BS');
      const desc = it.descripcion.trim() || `Ítem ${ix + 1}`;
      return (0, G.jsxs)(f, {
        component: 'li', 'data-testid': `summary-item-${ix + 1}`,
        sx: { pb: 1.25, borderBottom: `1px dashed ${o[200]}` },
        children: [
          (0, G.jsxs)(f, {
            sx: { display: 'flex', justifyContent: 'space-between', gap: 1, fontSize: 12, fontWeight: 600, color: o[900] },
            children: [
              (0, G.jsx)(f, { component: 'span', sx: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }, children: `${String(it.cantidad).replace(/,0+$/, '')} × ${desc}` }),
              (0, G.jsx)(f, {
                component: 'span', sx: { fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' },
                children: code ? `${u(invCent(l.amountForeign ?? 0n))} ${code}` : I(invCent(l.amountBs)),
              }),
            ],
          }),
          code && (0, G.jsx)(InvFila, { muted: !0, label: 'Equivalente', value: `≈ ${u(invCent(l.amountBs))} Bs.` }),
          (0, G.jsx)(InvFila, { muted: !0, label: l.aliquot === 'E' ? 'Monto exento' : 'Base imponible', value: I(invCent(l.amountBs)) }),
          l.aliquot === 'A'
            ? [
              (0, G.jsx)(InvFila, { muted: !0, label: 'IVA 16 %', value: I(invCent(l.vat.vat)) }, 'g'),
              (0, G.jsx)(InvFila, { muted: !0, label: 'IVA 15 % adicional', value: I(invCent(l.vat.additional)) }, 'a'),
            ]
            : l.aliquot !== 'E' && (0, G.jsx)(InvFila, { muted: !0, label: `IVA ${l.aliquotLabel}`, value: I(invCent(l.vat.total)) }),
        ],
      }, it.key ?? ix);
    }),
  });
}

// Dentro de la caja «Total a pagar»: total referencial en la divisa y tasa BCV aplicada (el total legal es en Bs.).
function InvResumenReferencia({ moneda, total }) {
  if (!invEsDivisa(moneda)) return null;
  const B = invBcv(), inv = window.__sntInv;
  const ref = inv.referenciaDoc({ monedaReferencia: { codigo: moneda }, totales: { totalPagar: total } });
  return (0, G.jsxs)(f, {
    'data-testid': 'summary-total-reference',
    sx: { mt: 0.5, fontSize: 13, color: s[900], fontVariantNumeric: 'tabular-nums' },
    children: [
      'Referencial: ', (0, G.jsx)('strong', { children: `${B.formatAmount(ref.totalDivisa)} ${moneda}` }),
      (0, G.jsx)(f, { sx: { fontSize: 12, color: 'text.secondary' }, children: B.rateBadge(moneda, B.parseRate(ref.tasa)) }),
    ],
  });
}

// Bajo el resumen: qué leyenda lleva la factura al emitirse.
function InvResumenLeyenda({ moneda, total }) {
  if (!invEsDivisa(moneda)) return null;
  const inv = window.__sntInv;
  const doc = { monedaReferencia: { codigo: moneda }, totales: { totalPagar: total } };
  return (0, G.jsxs)(f, {
    role: 'note', 'data-testid': 'summary-legal-legend',
    sx: { mt: 1.5, fontSize: 11, lineHeight: 1.45, color: 'text.secondary' },
    children: ['Al emitirla, la factura queda en bolívares con este monto (no cambia aunque cambie la tasa) y lleva al pie: «', inv.leyendaDivisas(doc), '»'],
  });
}

function yt({moneda:invMon,items:e,totals:t,totalLabel:n=`Total a pagar`,totalCaption:r}){let i=le(t),a=t.baseGeneral+t.baseReducida+i.base+t.montoExento,c=t.baseGeneral>0||t.baseReducida===0&&i.base===0,l=t.totalPagar>0?a/t.totalPagar*100:0,d=t.montoExento>0,p=[`Base imponible`,d?`montos sin IVA`:null,`I.V.A.`,t.igtf>0?`IGTF`:null].filter(Boolean).join(` + `)+(t.promociones>0?` − promociones`:``);return(0,G.jsxs)(Ee,{title:/^Total de la nota de d/.test(n)?`Resumen de la nota de débito`:/^Total de la nota de c/.test(n)?`Resumen de la nota de crédito`:`Resumen de la factura`,"aria-label":/^Total de la nota/.test(n)?`Resumen de la nota`:`Resumen de la factura`,padding:`16px`,children:[(0,G.jsx)(InvResumenItems,{items:e,moneda:invMon}),(0,G.jsxs)(f,{sx:{mt:2,pt:2,borderTop:`1px solid ${o[200]}`,display:`flex`,flexDirection:`column`,gap:1},children:[(0,G.jsx)(f,{sx:{fontSize:11,fontWeight:700,textTransform:`uppercase`,color:`text.secondary`},children:`Por alícuota`}),d&&(0,G.jsx)($,{label:`Monto exento`,value:t.montoExento}),c&&(0,G.jsx)($,{label:`Base imponible 16 %`,value:t.baseGeneral}),t.baseReducida>0&&(0,G.jsx)($,{label:`Base imponible 8 %`,value:t.baseReducida}),i.base>0&&(0,G.jsx)($,{label:`Base imponible 16 % + 15 % adicional`,value:i.base}),c&&(0,G.jsx)($,{label:`I.V.A. 16 %`,value:t.ivaGeneral}),t.baseReducida>0&&(0,G.jsx)($,{label:`I.V.A. 8 %`,value:t.ivaReducida}),i.base>0&&(0,G.jsx)($,{label:`I.V.A. 16 % (base adicional)`,value:Math.round(i.base*16)/100}),i.base>0&&(0,G.jsx)($,{label:`I.V.A. 15 % adicional`,value:Math.round(i.iva*100-Math.round(i.base*16))/100}),t.promociones>0&&(0,G.jsx)($,{label:`Promociones y regalos`,value:-t.promociones}),t.igtf>0&&(0,G.jsx)($,{label:`IGTF 3 %`,value:t.igtf})]}),(0,G.jsxs)(f,{sx:{mt:2,p:`14px`,borderRadius:`12px`,bgcolor:H.infoBg,border:`1px solid ${s[200]}`},children:[(0,G.jsx)(f,{sx:{fontSize:14,fontWeight:700,color:s[900]},children:n}),(0,G.jsx)(f,{sx:{fontSize:12,color:`text.secondary`},children:r??p}),(0,G.jsx)(f,{"data-testid":`summary-total`,sx:{mt:`6px`,fontSize:24,fontWeight:800,color:s[900],fontVariantNumeric:`tabular-nums`},children:I(t.totalPagar)}),(0,G.jsx)(InvResumenReferencia,{moneda:invMon,total:t.totalPagar}),(0,G.jsx)(f,{"aria-hidden":`true`,sx:{mt:1,height:8,borderRadius:999,overflow:`hidden`,bgcolor:H.gold,display:`flex`},children:(0,G.jsx)(f,{sx:{width:`${l}%`,bgcolor:H.info}})}),(0,G.jsxs)(f,{sx:{mt:`6px`,display:`flex`,gap:2,fontSize:11,color:`text.secondary`},children:[(0,G.jsx)(f,{component:`span`,sx:{display:`flex`,alignItems:`center`,gap:`4px`,"&::before":{content:`""`,width:7,height:7,borderRadius:`50%`,bgcolor:H.info}},children:`Base imponible`}),(0,G.jsxs)(f,{component:`span`,sx:{display:`flex`,alignItems:`center`,gap:`4px`,"&::before":{content:`""`,width:7,height:7,borderRadius:`50%`,bgcolor:H.gold}},children:[`I.V.A.`,t.igtf>0?` e IGTF`:``]})]})]}),(0,G.jsx)(InvResumenLeyenda,{moneda:invMon,total:t.totalPagar})]})}var bt=`Hoy no hay tasa BCV publicada: por ahora solo puedes facturar en bolívares.`,xt={moneda:`USD`,tasa:918.7662,fechaValor:`2026-11-20`,fuente:`mock`,consultadaEn:`2026-11-23T10:05:00-04:00`};async function St(){if(!S)return{disponible:!0,tasa:xt};try{let{data:e}=await p.get(`/api/invoicing/exchange-rate`);return{disponible:!0,tasa:e}}catch(e){let t=N(e,`No se pudo consultar la tasa BCV.`);if(Ct(t,`TASA_BCV_NO_DISPONIBLE`))return{disponible:!1,detalle:t.message};throw t}}function Ct(e,t){return e instanceof A&&e.codigo===t}function wt(e){let[t,n]=e.toFixed(4).split(`.`);return`${t.replace(/\B(?=(\d{3})+(?!\d))/g,`.`)},${n}`}function Tt(e){let[t,n,r]=e.split(`-`);return r&&n&&t?`${r}/${n}/${t}`:e}function Et(e){return`Tasa BCV: Bs. ${wt(e.tasa)} (${Tt(e.fechaValor)})`}async function Dt(e,t){try{return await e()}catch(e){throw Ct(e,`TASA_BCV_DESACTUALIZADA`)&&await t(),e}}export{yt as a,at as c,Pe as d,Oe as f,Dt as i,nt as l,Et as n,vt as o,St as r,ht as s,bt as t,Ke as u};
(() => {
/**
 * Moneda de referencia opcional (tasas BCV) para la factura electrónica.
 *
 * Reglas:
 *  - La factura SIEMPRE se emite en bolívares (Bs.). La divisa es solo una ayuda para cotizar o cargar precios.
 *  - Por defecto la moneda es Bs.; solo se puede elegir USD, EUR, CNY, TRY o RUB, con su tasa oficial BCV.
 *  - Se trabaja con 4 decimales en las tasas: se guardan como texto y se calculan con enteros (BigInt), sin flotantes.
 *  - Las tasas son las del BCV DEL DÍA (se actualizan cada día; ver BCV_RATES_DATE y window.__ENV__.BCV_TASAS).
 *  - Los montos se manejan en céntimos (enteros) y se muestran al estilo venezolano: 250.000,00.
 *  - Nunca se usa el símbolo de dólar: solo códigos ISO (USD, EUR, CNY, TRY, RUB) y "Bs.".
 *
 * TypeScript "solo tipos" (sin enum ni namespace): Node lo ejecuta directo y el build del prototipo lo
 * convierte a JavaScript con stripTypeScriptTypes.
 */

                                                                    
                                                     
                                            

/** Moneda con la que arranca toda factura nueva. */
const DEFAULT_CURRENCY                  = 'BS';

/** Fecha (AAAA-MM-DD) de las tasas de BCV_RATES. Hay que cambiarla junto con las tasas cada día. */
const BCV_RATES_DATE = '2026-12-11';

/** Tasas oficiales BCV del día: 1 unidad de la divisa = X Bs. (4 decimales). */
const BCV_RATES                                            = {
  EUR: '1014.0371',
  CNY: '140.6446',
  TRY: '18.3834',
  RUB: '11.4028',
  USD: '939.3233',
};

const CURRENCY_OPTIONS                                                          = [
  { code: 'BS', label: 'Bs. (Por defecto)' },
  { code: 'USD', label: 'USD · Dólar estadounidense' },
  { code: 'EUR', label: 'EUR · Euro' },
  { code: 'CNY', label: 'CNY · Yuan chino' },
  { code: 'TRY', label: 'TRY · Lira turca' },
  { code: 'RUB', label: 'RUB · Rublo ruso' },
];

function isForeign(code                           )                          {
  return code != null && Object.prototype.hasOwnProperty.call(BCV_RATES, code);
}

/* ------------------------------------------------------------------ */
/* Aritmética exacta                                                   */
/* ------------------------------------------------------------------ */

const RATE_DECIMALS = 4;
const RATE_SCALE = 10_000n; // 4 decimales
const QTY_SCALE = 1_000_000n; // la cantidad admite hasta 6 decimales

/** División entera redondeando la mitad hacia arriba (en valor absoluto). */
function roundDiv(a        , b        )         {
  const neg = (a < 0n) !== (b < 0n);
  const x = a < 0n ? -a : a;
  const y = b < 0n ? -b : b;
  const q = (x * 2n + y) / (2n * y);
  return neg ? -q : q;
}

/** "938.4037" (o 938,4037) → 9384037n, escala 1e4. Si trae más decimales se redondea a 4. */
function parseRate(rate                 )         {
  const s = typeof rate === 'number' ? rate.toFixed(RATE_DECIMALS + 4) : String(rate).trim().replace(',', '.');
  const m = /^(\d+)(?:\.(\d*))?$/.exec(s);
  if (!m) throw new Error(`Tasa BCV inválida: ${rate}`);
  const dec = (m[2] ?? '').padEnd(RATE_DECIMALS + 1, '0');
  const base = BigInt(m[1]) * RATE_SCALE + BigInt(dec.slice(0, RATE_DECIMALS));
  return base + (Number(dec[RATE_DECIMALS]) >= 5 ? 1n : 0n);
}

/** Tasa de una divisa, con posibles sobreescrituras (p. ej. la publicada ese día por el BCV). */
function rateOf(code                 , overrides                                           )         {
  return parseRate(overrides?.[code] ?? BCV_RATES[code]);
}

/**
 * Texto de un campo de monto del portal → céntimos.
 * Acepta formato venezolano ("1.234,56", "5.000", "12,5"); más de 2 decimales se redondean.
 */
function parseAmount(input                                    )         {
  if (typeof input === 'number') return Number.isFinite(input) ? BigInt(Math.round(input * 100)) : 0n;
  const s = String(input ?? '').trim().replace(/\s/g, '');
  if (!s) return 0n;
  const neg = s.startsWith('-');
  const clean = s.replace(/^-/, '').replace(/\./g, '');
  const m = /^(\d*)(?:,(\d*))?$/.exec(clean);
  if (!m || (m[1] === '' && !m[2])) return 0n;
  const dec = (m[2] ?? '').padEnd(3, '0');
  // Céntimos + redondeo por el tercer decimal (mitad hacia arriba).
  const cents = BigInt(m[1] || '0') * 100n + BigInt(dec.slice(0, 2)) + (Number(dec[2]) >= 5 ? 1n : 0n);
  return neg ? -cents : cents;
}

/** Cantidad ("2", "1,5") → millonésimas. */
function parseQuantity(input                                    )         {
  const s = typeof input === 'number' ? String(input) : String(input ?? '').trim().replace(',', '.');
  const m = /^(\d*)(?:\.(\d*))?$/.exec(s);
  if (!m || (m[1] === '' && !m[2])) return 0n;
  return BigInt(m[1] || '0') * QTY_SCALE + BigInt((m[2] ?? '').slice(0, 6).padEnd(6, '0') || '0');
}

/** Céntimos en divisa → céntimos en Bs. a la tasa BCV. */
function toBolivares(foreignCents        , rateScaled        )         {
  return roundDiv(foreignCents * rateScaled, RATE_SCALE);
}

/** Céntimos en Bs. → céntimos en divisa (solo referencial). */
function toForeign(bsCents        , rateScaled        )         {
  return rateScaled === 0n ? 0n : roundDiv(bsCents * RATE_SCALE, rateScaled);
}

/** Monto de la línea: cantidad × precio unitario, en céntimos. */
function lineAmount(quantity                 , unitPriceCents        )         {
  return roundDiv(parseQuantity(quantity) * unitPriceCents, QTY_SCALE);
}

/* ------------------------------------------------------------------ */
/* Formato venezolano                                                  */
/* ------------------------------------------------------------------ */

function groupThousands(int        )         {
  return int.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

/** 25000000n → "250.000,00" */
function formatAmount(cents                 )         {
  const c = typeof cents === 'number' ? BigInt(Math.round(cents)) : cents;
  const neg = c < 0n;
  const abs = neg ? -c : c;
  const int = (abs / 100n).toString();
  const dec = (abs % 100n).toString().padStart(2, '0');
  return `${neg ? '-' : ''}${groupThousands(int)},${dec}`;
}

/** 9384037n → "938,4037" (4 decimales) */
function formatRate(rateScaled        )         {
  const int = (rateScaled / RATE_SCALE).toString();
  const dec = (rateScaled % RATE_SCALE).toString().padStart(RATE_DECIMALS, '0');
  return `${groupThousands(int)},${dec}`;
}

/** "1.234,56 Bs." o "5,33 USD" — nunca con símbolo de dólar. */
function formatMoney(cents                 , currency                 )         {
  return `${formatAmount(cents)} ${currency === 'BS' ? 'Bs.' : currency}`;
}

/** "Tasa BCV del día: 938,4037 Bs./USD" */
function rateBadge(code                 , rateScaled        )         {
  return `Tasa BCV del día: ${formatRate(rateScaled)} Bs./${code}`;
}

/* ------------------------------------------------------------------ */
/* IVA por ítem y por alícuota                                         */
/* ------------------------------------------------------------------ */

const ALIQUOT_LABEL                                    = {
  E: 'Exento',
  R: '8 %',
  G: '16 %',
  A: '16 % + 15 % adicional',
};

/** Orden en que se muestran los subtotales. */
const ALIQUOT_ORDER                     = ['E', 'R', 'G', 'A'];

                               
               
                                                                                               
              
                                                    
                     
                
 

/** IVA de una base. La adicional se calcula como 31 % y se separa en 16 % + 15 % (igual que el portal). */
function vatOf(base        , aliquot         )               {
  if (aliquot === 'E') return { base, vat: 0n, additional: 0n, total: 0n };
  if (aliquot === 'R') { const v = roundDiv(base * 8n, 100n); return { base, vat: v, additional: 0n, total: v }; }
  if (aliquot === 'G') { const v = roundDiv(base * 16n, 100n); return { base, vat: v, additional: 0n, total: v }; }
  const total = roundDiv(base * 31n, 100n);
  const vat = roundDiv(base * 16n, 100n);
  return { base, vat, additional: total - vat, total };
}

/* ------------------------------------------------------------------ */
/* Ítems del editor                                                    */
/* ------------------------------------------------------------------ */

/** Ítem del borrador. `precio` es SIEMPRE el precio unitario en Bs. (lo que viaja al backend). */
                            
              
                      
                   
                 
                                                                                                       
                        
                    
 

/**
 * El usuario escribe el precio en la divisa: se guarda lo escrito y el precio en Bs. que irá en la factura
 * (precio en divisa × tasa BCV, redondeado al céntimo). Así cantidad × precio Bs. = monto Bs. del documento.
 */
function priceFromForeign(input        , code                 , rateScaled        )                                             {
  if (String(input ?? '').trim() === '') return { precio: '', precioDivisa: '' };
  return { precioDivisa: input, precio: formatAmount(toBolivares(parseAmount(input), rateScaled)) };
}

/** Cambio de moneda de referencia: convierte los precios ya cargados. */
function repriceItems                     (
  items              ,
  to                 ,
  rates                                           ,
)      {
  return items.map(item => {
    if (!isForeign(to)) {
      const { precioDivisa: _omit, ...rest } = item;
      return rest     ;
    }
    if (String(item.precio ?? '').trim() === '') return { ...item, precioDivisa: '' };
    const rate = rateOf(to, rates);
    const foreign = toForeign(parseAmount(item.precio), rate);
    return { ...item, precioDivisa: formatAmount(foreign), precio: formatAmount(toBolivares(foreign, rate)) };
  });
}

                              
              
                      
                   
                   
                       
                                                                  
                   
                                                  
                               
                    
 

function summarizeItem(item           , currency                 )              {
  const amountBs = lineAmount(item.cantidad, parseAmount(item.precio));
  return {
    key: item.key,
    descripcion: item.descripcion.trim(),
    cantidad: item.cantidad,
    aliquot: item.alicuota,
    aliquotLabel: ALIQUOT_LABEL[item.alicuota],
    amountBs,
    amountForeign: isForeign(currency) ? lineAmount(item.cantidad, parseAmount(item.precioDivisa ?? '')) : null,
    vat: vatOf(amountBs, item.alicuota),
  };
}

                                                                                                                   

/** Subtotales por alícuota: el IVA se calcula sobre la base agrupada (no sumando el IVA de cada línea). */
function subtotalsByAliquot(items                        )                    {
  return ALIQUOT_ORDER.flatMap(a => {
    const lines = items.filter(i => i.aliquot === a);
    if (!lines.length) return [];
    const base = lines.reduce((s, i) => s + i.amountBs, 0n);
    const v = vatOf(base, a);
    return [{ aliquot: a, label: ALIQUOT_LABEL[a], base, vat: v.vat, additional: v.additional }];
  });
}

/* ------------------------------------------------------------------ */
/* Total y leyenda legal                                               */
/* ------------------------------------------------------------------ */

                                   
                          
                                                                       
               
                                                                 
                      
 

/** Referencia que se guarda con la factura emitida: el total en Bs. ya no cambia aunque cambie la tasa. */
function foreignReference(totalBsCents        , code                 , rates                                           )                   {
  const rate = rateOf(code, rates);
  return { codigo: code, tasa: formatRateRaw(rate), totalDivisa: toForeign(totalBsCents, rate) };
}

function formatRateRaw(rateScaled        )         {
  return `${rateScaled / RATE_SCALE}.${(rateScaled % RATE_SCALE).toString().padStart(RATE_DECIMALS, '0')}`;
}

/** Leyenda al pie de la factura emitida cuando se usó una divisa de referencia. */
function legalLegend(ref                  )         {
  const rate = parseRate(ref.tasa);
  return 'Documento emitido en moneda de curso legal (Bolívares - Bs.) de conformidad con el Art. 128 de la Ley del BCV, ' +
    'Art. 25 de la Ley del IVA y las Providencias Administrativas SNAT/2011/00071 y SNAT/2024/000102. ' +
    `Monto referencial en ${ref.codigo}: ${formatAmount(ref.totalDivisa)} a la tasa oficial BCV del día de Bs. ${formatRate(rate)} por ${ref.codigo}.`;
}

window.__sntBcv = { DEFAULT_CURRENCY, BCV_RATES_DATE, BCV_RATES, CURRENCY_OPTIONS, isForeign, parseRate, rateOf, parseAmount, parseQuantity, toBolivares, toForeign, lineAmount, formatAmount, formatRate, formatMoney, rateBadge, ALIQUOT_LABEL, ALIQUOT_ORDER, vatOf, priceFromForeign, repriceItems, summarizeItem, subtotalsByAliquot, foreignReference, legalLegend };
})();
