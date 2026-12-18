import{r as e}from"./rolldown-runtime-hePW80VL.js";import{A as t,B as n,Cn as r,D as i,E as a,K as o,Q as s,X as c,ht as l,j as u,jn as d,lt as f,pt as p,st as m}from"./useResource-Dqc0iPjj.js";import{c as h,n as g,s as _}from"./PageHeader-BC-_vTgJ.js";import{n as v}from"./CheckRounded-BL0PcNvK.js";import{r as y}from"./Skeleton-Daod7dgV.js";import{t as b}from"./Popper-BCZNZgJ5.js";import{D as x,E as S,O as C,S as w,T,_ as E,c as D,d as O,g as k,h as A,n as j,o as M,t as N,u as P,v as ee,x as te,y as ne}from"./useCatalog-C1RUnWeg.js";import{d as re,f as ie}from"./chunk-62JRHF6Z-FLvuof1D.js";import{B as ae,Br as F,Jn as oe,Sr as se,Un as ce,Vn as le,Zn as ue,ar as de,br as I,d as fe,fr as pe,ir as me,it as he,lt as ge,m as _e,nt as ve,or as ye,rr as be,t as L,vr as xe,x as Se,xr as Ce}from"./invoicingTokens-BavwB38w.js";import{An as we,At as Te,C as Ee,Dn as R,Fn as z,Ft as De,H as Oe,On as ke,Q as Ae,Rt as je,Tn as Me,Z as Ne,Zt as Pe,_t as Fe,a as Ie,bt as Le,dt as Re,en as B,r as ze,wn as Be}from"./index-CVFu6HZY.js";import{t as Ve}from"./CheckCircleOutlineRounded-1RlpusVS.js";import{t as V}from"./SearchRounded-CJVwfS9Y.js";import{t as H}from"./InvoicingDialog-RXMW3aja.js";import{t as He}from"./AddRounded-B39y-Bnx.js";import{t as U}from"./DeleteOutlineRounded-EnvXHHe7.js";import{C as Ue,S as We,T as W,_ as Ge,a as G,b as Ke,c as qe,d as Je,f as Ye,h as Xe,i as Ze,l as Qe,m as $e,n as et,o as tt,p as nt,r as rt,s as it,t as at,u as ot,v as st,w as ct,x as lt,y as ut}from"./invoiceDraft-D5UcNzwD.js";import{t as dt}from"./PinLockNotice-81ajCXyn.js";import{t as K}from"./SectionCard-D-Y9dDxQ.js";import{a as ft,f as pt,i as mt,n as ht,o as gt,r as _t,s as vt,t as yt}from"./exchangeRate-C-tI7Z4_.js";var q=e(d(),1),J=r(),bt=[`BOLIVARES`,`DIVISAS`,`MIXTO`].map(e=>({value:e,label:me[e]})),xt=[{value:`CONTADO`,label:`Contado`},{value:`CREDITO`,label:`Crédito`}];function Y(e,t,n){return e?`${ht(e)}. Se muestra en la factura como equivalente en divisas.`:t?yt:n?`${n} Por ahora solo puedes facturar en bolívares.`:`Consultando la tasa BCV…`}function St(invA){return(0,J.jsx)(InvPagoMixto,invA)}function invSt0({payment:e,onChange:t,tasaBcv:n,total:r,showErrors:i}){let a=(e.montoDivisas??``).trim()!==``,o=st(e,r,n),s=ut(e,n),c=o&&(a||i)?o:null;return(0,J.jsxs)(f,{children:[(0,J.jsx)(R,{label:`¿Cuánto paga en divisas? (USD)`,value:e.montoDivisas??``,onChange:e=>t({montoDivisas:e})}),(0,J.jsx)(f,{"aria-live":`polite`,sx:{mt:.75,fontSize:13},children:c?(0,J.jsx)(f,{role:`alert`,sx:{color:`error.main`},children:c}):s>0&&(0,J.jsxs)(f,{"data-testid":`mixed-payment-equivalent`,sx:{color:`text.secondary`},children:[`Equivale a `,pe(s),window.__sntInv&&!window.__sntInv.igtfAplica()?` · queda registrado en la factura, sin IGTF.`:[` · IGTF 3 % sobre esa parte: `,pe(xe(s))]]})})]})}function Ct({payment:e,onChange:t,rate:n,rateUnavailable:r=!1,rateError:i=null,showErrors:a=!1,proforma:o=!1,total:s=0}){let c=e.condicionPago===`CREDITO`&&!(Number(e.diasCredito)>0),l=bt.map(e=>Ce(e.value)?{...e,disabled:n===null}:e);return(0,J.jsx)(K,{title:`Pago`,children:(0,J.jsxs)(m,{spacing:2,children:[(0,J.jsxs)(f,{sx:{display:`flex`,flexWrap:`wrap`,gap:3,alignItems:`flex-start`},children:[(0,J.jsxs)(f,{children:[(0,J.jsx)(f,{sx:{fontSize:14,fontWeight:600,mb:1},id:`payment-form-label`,children:`Forma de pago`}),(0,J.jsx)(f,{role:`group`,"aria-labelledby":`payment-form-label`,sx:{display:`inline-flex`},children:(0,J.jsx)(B,{options:l,value:e.formaPago,onChange:e=>t({formaPago:e,medioPago:de[e][0],banco:``,montoDivisas:``,divisasLineas:void 0})})})]}),(0,J.jsxs)(f,{children:[(0,J.jsx)(f,{sx:{fontSize:14,fontWeight:600,mb:1},id:`payment-condition-label`,children:`Condición de pago`}),(0,J.jsx)(f,{role:`group`,"aria-labelledby":`payment-condition-label`,sx:{display:`inline-flex`},children:(0,J.jsx)(B,{options:xt,value:e.condicionPago,onChange:e=>t({condicionPago:e})})})]})]}),e.formaPago===`MIXTO`&&(0,J.jsx)(St,{payment:e,onChange:t,tasaBcv:n?.tasa??null,total:s,showErrors:a}),(e.condicionPago===`CREDITO`||o)&&(0,J.jsxs)(f,{sx:{display:`grid`,gridTemplateColumns:{xs:`1fr`,sm:`repeat(2, minmax(0, 240px))`},gap:1.5},children:[e.condicionPago===`CREDITO`&&(0,J.jsx)(h,{size:`small`,label:`Días de crédito`,value:e.diasCredito,onChange:e=>t({diasCredito:e.target.value.replace(/\D/g,``).slice(0,3)}),error:c&&(a||e.diasCredito!==``),helperText:c?`Indica cuántos días de crédito das.`:void 0,slotProps:{htmlInput:{inputMode:`numeric`}}}),o&&(0,J.jsx)(h,{select:!0,size:`small`,label:`Validez de la proforma`,value:e.vigenciaDias??15,onChange:e=>t({vigenciaDias:Number(e.target.value)}),children:at.map(e=>(0,J.jsxs)(y,{value:e,children:[e,` días`]},e))})]}),(0,J.jsxs)(f,{role:`note`,sx:{fontSize:12,color:n||!(r||i)?`text.secondary`:`warning.dark`},children:[Y(n,r,i),window.__sntInv&&!window.__sntInv.igtfAplica()?e.formaPago!==`BOLIVARES`&&` No se suma IGTF: solo lo perciben los contribuyentes especiales. Lo pagado en divisas queda registrado en la factura.`:[e.formaPago===`DIVISAS`&&n&&` Al pagar en divisas se suma el IGTF del 3 %.`,e.formaPago===`MIXTO`&&n&&` En el pago mixto el IGTF del 3 % se suma solo sobre la parte en divisas.`]]})]})})}var X=`Firmada ya no se puede cambiar. Los errores se corrigen con una nota de crédito o de débito.`;function wt({moneda:invMon,items:e,totals:r,payment:i,onPaymentChange:a,rate:o,rateUnavailable:s,rateError:c,receiverName:l,blocked:u,busy:d,error:p,notice:h,onSign:g,onClose:_}){return(0,J.jsx)(H,{title:`Cobrar y firmar`,onClose:d?()=>void 0:_,fullScreenOnPhone:!0,actions:(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(n,{variant:`outlined`,color:`secondary`,onClick:_,disabled:d,children:`Volver a los ítems`}),(0,J.jsx)(n,{variant:`contained`,color:`secondary`,onClick:g,disabled:u||d,loading:d,children:`Firmar la factura`})]}),children:(0,J.jsxs)(m,{spacing:2,children:[h,(0,J.jsx)(Ct,{payment:i,onChange:a,rate:o,rateUnavailable:s,rateError:c,showErrors:!0,total:r.total}),(0,J.jsx)(ft,{items:e,totals:r,moneda:invMon}),(0,J.jsxs)(f,{"data-testid":`charge-to`,sx:{display:`flex`,justifyContent:`space-between`,gap:1,fontSize:14},children:[(0,J.jsxs)(`span`,{children:[`Para `,(0,J.jsx)(`strong`,{children:l})]}),(0,J.jsxs)(`strong`,{children:[r.igtf>0?`Total con IGTF`:`Total a pagar`,`: `,pe(r.totalPagar)]})]}),(0,J.jsx)(t,{severity:`warning`,children:X}),p&&(0,J.jsx)(t,{severity:`error`,children:p})]})})}function Z({label:e,value:t,span:n}){return(0,J.jsxs)(f,{sx:{gridColumn:n?{sm:`span 2`}:void 0,minWidth:0},children:[(0,J.jsx)(f,{sx:{fontSize:13,color:`text.secondary`,mb:`2px`},children:e}),(0,J.jsx)(f,{sx:{fontSize:14,fontWeight:500,color:`text.primary`,overflowWrap:`anywhere`},children:t||`—`})]})}function Tt({party:e,nameLabel:t=`Nombre`,rifLabel:n=`RIF`,withContact:r=!0}){return(0,J.jsxs)(f,{sx:{display:`grid`,gridTemplateColumns:{xs:`1fr`,sm:`1fr 1fr`},gap:`14px 24px`},children:[(0,J.jsx)(Z,{label:t,value:e.nombre}),(0,J.jsx)(Z,{label:n,value:e.rif}),r&&(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(Z,{label:`Domicilio fiscal`,value:e.domicilio,span:!0}),(0,J.jsx)(Z,{label:`Teléfono`,value:e.telefono}),(0,J.jsx)(Z,{label:`Correo electrónico`,value:e.correo})]})]})}var Et=[`image/png`,`image/jpeg`,`image/webp`],Dt=2097152;function Ot({issuer:e,place:t,onPlaceChange:r,logo:i,onLogoChange:a}){let o=(0,q.useRef)(null),[c,u]=(0,q.useState)(null),d=e=>{if(!e)return;if(!Et.includes(e.type)||e.size>Dt){u(`El logo debe ser una imagen PNG, JPG o WebP de hasta 2 MB.`);return}u(null);let t=new FileReader;t.onload=()=>a(typeof t.result==`string`?t.result:null),t.readAsDataURL(e)};return(0,J.jsxs)(K,{title:`Emisor`,subtitle:`Eres tú: estos datos vienen de tu RIF y no se pueden cambiar aquí.`,children:[(0,J.jsx)(Tt,{party:e}),(0,J.jsxs)(f,{sx:{mt:2.5,display:`flex`,flexDirection:{xs:`column`,sm:`row`},gap:3,alignItems:{sm:`flex-start`},justifyContent:`space-between`},children:[(0,J.jsx)(h,{size:`small`,label:`Lugar de emisión`,required:!0,value:t,onChange:e=>r(e.target.value),helperText:t.trim()===``?`Indica la ciudad donde se emite la factura.`:`Ciudad donde se emite la factura.`,error:t.trim()===``,sx:{width:{xs:`100%`,sm:280}}}),(0,J.jsxs)(f,{sx:{display:`none`},children:[(0,J.jsx)(l,{onClick:()=>o.current?.click(),"aria-label":i?`Cambiar el logo de la factura`:`Agregar el logo de la factura`,sx:{width:64,height:64,flexShrink:0,borderRadius:`12px`,border:`1px dashed ${s[300]}`,display:`flex`,flexDirection:`column`,fontSize:11,color:L.textMuted,overflow:`hidden`,fontFamily:`inherit`},children:i?(0,J.jsx)(f,{component:`img`,src:i,alt:`Logo de la factura`,sx:{width:`100%`,height:`100%`,objectFit:`contain`}}):(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(He,{sx:{fontSize:20}}),`Logo`]})}),(0,J.jsxs)(f,{children:[(0,J.jsxs)(f,{sx:{fontSize:14,fontWeight:600,color:`text.primary`},children:[`Logo de la factura`,` `,(0,J.jsx)(f,{component:`span`,sx:{fontWeight:400,color:`text.secondary`},children:`(opcional)`})]}),(0,J.jsx)(f,{sx:{fontSize:12,color:`text.secondary`},children:`Personaliza tus facturas. PNG, JPG o WebP de hasta 2 MB.`}),i&&(0,J.jsx)(n,{size:`small`,color:`secondary`,sx:{px:0,minWidth:0},onClick:()=>a(null),children:`Quitar el logo`}),c&&(0,J.jsx)(f,{role:`alert`,sx:{fontSize:12,color:L.danger,mt:`4px`},children:c})]}),(0,J.jsx)(`input`,{ref:o,type:`file`,hidden:!0,accept:Et.join(`,`),"data-testid":`logo-input`,onChange:e=>{d(e.target.files?.[0]),e.target.value=``}})]})]})]})}function kt(e){return String(e).replace(`.`,`,`)}function At(e,t,n,r,i){let invB=window.__sntCatPrecio?.bs(t.id);return{...Qe(n),...(invB?{precio:invB}:{}),descripcion:t.nombre,cantidad:kt(r),alicuota:t.alicuota,origen:{productoId:t.id,seccion:T(e,t.seccionId),...i?{combo:i}:{}}}}function jt(e,t,n){let r={id:t.id,nombre:t.nombre,grupo:`combo-${n}`};return P(e,t).map(({product:t,cantidad:i},a)=>At(e,t,n+a,i,r))}function Mt(e,t,n,r){let invB=window.__sntCatPrecio?.bs(r.id);return e.map(e=>e.key===t?{...e,...(invB&&e.precio.trim()===``?{precio:invB}:{}),descripcion:r.nombre,alicuota:r.alicuota,origen:{productoId:r.id,seccion:T(n,r.seccionId)}}:e)}function Nt(e,t,n,r){let i=jt(n,r,lt(e));return e.flatMap(e=>e.key===t?i:[e])}var Pt=e=>e.descripcion.trim()===``&&e.precio.trim()===``;function Ft(e,t,n){let r=lt(e),i=[];for(let{product:e,cantidad:a}of n.productos)i.push(At(t,e,r++,a));for(let e of n.combos){let n=jt(t,e,r);r+=n.length,i.push(...n)}if(i.length===0)return e;let a=e[e.length-1];return[...a&&Pt(a)?e.slice(0,-1):e,...i]}function It(e,t){let n=e.filter(e=>e.origen?.combo?.grupo!==t);return n.length?n:[Qe(lt(e))]}function Lt(e,t){return!e.origen&&e.descripcion.trim().length>=2&&!E(t,e.descripcion)}function Rt(e,t){let n=e[t].origen?.combo;return!n||e.findIndex(e=>e.origen?.combo?.grupo===n.grupo)!==t?null:{nombre:n.nombre,grupo:n.grupo,lines:e.filter(e=>e.origen?.combo?.grupo===n.grupo).length}}function zt(e){let t=new Set,n=new Set;for(let r of e)r.origen&&(t.add(r.origen.productoId),r.origen.combo&&n.add(r.origen.combo.id));return{productos:[...t],combos:[...n]}}var Q=`__combos`,Bt=`__sin`,Vt=null;function Ht(e,t){return t===Q||t===Bt||t&&e.secciones.some(e=>e.id===t)?t:null}function Ut({id:e,checked:t,onChange:n,name:r,detail:i}){return(0,J.jsxs)(f,{component:`label`,htmlFor:e,sx:{display:`flex`,alignItems:`flex-start`,gap:1.5,minHeight:44,px:1.5,py:1,cursor:`pointer`,borderRadius:`12px`,border:`1px solid ${t?c[300]:s[200]}`,bgcolor:t?c[50]:`common.white`},children:[(0,J.jsx)(Be,{id:e,checked:t,onChange:e=>n(e.target.checked),sx:{p:.25}}),(0,J.jsxs)(f,{sx:{minWidth:0,flex:1},children:[(0,J.jsx)(f,{sx:{fontSize:14,fontWeight:600,color:s[900]},children:r}),(0,J.jsx)(f,{sx:{fontSize:13,color:`text.secondary`},children:i})]})]})}function Wt({catalog:e,onClose:t,onAdd:r}){let i=ie(),[a,o]=(0,q.useState)(``),[l,u]=(0,q.useState)(()=>Ht(e,Vt)),[d,p]=(0,q.useState)({}),[g,v]=(0,q.useState)({}),[y,b]=(0,q.useState)(30);if(ne(e))return(0,J.jsxs)(m,{spacing:1.5,sx:{alignItems:`center`,textAlign:`center`,py:4},children:[(0,J.jsx)(f,{sx:{width:48,height:48,borderRadius:`50%`,bgcolor:c[50],color:c[900],display:`grid`,placeContent:`center`},children:(0,J.jsx)(C,{})}),(0,J.jsx)(f,{sx:{fontSize:16,fontWeight:600,color:s[900]},children:`Tu catálogo está listo para llenarse`}),(0,J.jsxs)(f,{sx:{fontSize:14},children:[`También puedes guardar un ítem desde la factura con `,(0,J.jsx)(`strong`,{children:`Guardar en mi catálogo`}),`.`]}),(0,J.jsx)(n,{variant:`contained`,onClick:()=>{t(),i(Oe)},children:`Ir a Mi catálogo`})]});let x=a.trim()!==``,E=e=>{u(e),b(30),Vt=e},j=x?k(e,{kind:`all`},a):l&&l!==Q?k(e,l===Bt?{kind:`none`}:{kind:`section`,id:l},``):[],M=x?A(e,a):l===Q?e.combos:[],N=Object.keys(d).length+Object.values(g).filter(Boolean).length,P=te(e,null),ee=()=>{let n=new Map(e.productos.map(e=>[e.id,e]));r({productos:Object.entries(d).flatMap(([e,t])=>{let r=n.get(e);return r?[{product:r,cantidad:t}]:[]}),combos:e.combos.filter(e=>g[e.id])}),t()},re=(e,t)=>p(n=>{let r={...n};return delete r[e],t?{...r,[e]:1}:r}),ae=(e,t)=>p(n=>({...n,[e]:Math.min(99999,Math.max(1,t))})),F=x?null:l===Q?`Combos`:l===Bt?D:l?T(e,l)??`Sección`:null;return(0,J.jsxs)(f,{sx:{display:`flex`,flexDirection:`column`,minHeight:`100%`},children:[(0,J.jsxs)(m,{spacing:2,sx:{flex:1},children:[F&&(0,J.jsxs)(f,{sx:{display:`flex`,alignItems:`center`,gap:1},children:[(0,J.jsx)(n,{size:`small`,color:`secondary`,onClick:()=>E(null),children:`Secciones`}),(0,J.jsx)(f,{sx:{fontSize:15,fontWeight:700,color:s[900]},children:F})]}),(0,J.jsx)(h,{size:`small`,fullWidth:!0,label:`Buscar`,placeholder:`Nombre o código`,value:a,onChange:e=>{o(e.target.value),b(30)},slotProps:{input:{startAdornment:(0,J.jsx)(z,{position:`start`,children:(0,J.jsx)(V,{fontSize:`small`})})}}}),!x&&!l&&(0,J.jsx)(m,{component:`ul`,"aria-label":`Secciones`,spacing:1,sx:{listStyle:`none`,m:0,p:0},children:[...S(e).map(t=>({id:t.id,name:t.nombre,count:te(e,t.id)})),...P?[{id:Bt,name:`Sin sección`,count:P}]:[],...e.combos.length?[{id:Q,name:`Combos`,count:e.combos.length}]:[]].map(e=>(0,J.jsx)(`li`,{children:(0,J.jsxs)(n,{fullWidth:!0,color:`secondary`,onClick:()=>E(e.id),endIcon:(0,J.jsx)(we,{}),sx:{justifyContent:`space-between`,minHeight:48,px:2,border:`1px solid ${s[200]}`,borderRadius:`12px`,color:s[900]},children:[(0,J.jsx)(f,{component:`span`,sx:{fontWeight:600,flex:1,textAlign:`left`},children:e.name}),(0,J.jsx)(f,{component:`span`,sx:{color:`text.secondary`,fontVariantNumeric:`tabular-nums`},children:e.count})]})},e.id))}),(x||l)&&(0,J.jsxs)(m,{spacing:1,children:[j.length+M.length===0&&(0,J.jsx)(f,{sx:{py:3,textAlign:`center`},children:`Prueba con otra palabra o revisa otra sección.`}),M.map(e=>(0,J.jsx)(Ut,{id:`picker-combo-${e.id}`,checked:!!g[e.id],onChange:t=>v(n=>({...n,[e.id]:t})),name:e.nombre,detail:O(e)},e.id)),j.slice(0,y).map(t=>{let n=d[t.id];return(0,J.jsxs)(f,{children:[(0,J.jsx)(Ut,{id:`picker-product-${t.id}`,checked:n!==void 0,onChange:e=>re(t.id,e),name:t.nombre,detail:w(e,t)}),n!==void 0&&(0,J.jsxs)(f,{sx:{mt:.5,display:`flex`,alignItems:`center`,justifyContent:`flex-end`,gap:1},children:[(0,J.jsx)(f,{component:`span`,sx:{fontSize:14},children:`Cantidad`}),(0,J.jsx)(_,{"aria-label":`Menos ${t.nombre}`,onClick:()=>ae(t.id,n-1),sx:{width:44,height:44,border:`1px solid ${s[200]}`},children:`−`}),(0,J.jsx)(h,{size:`small`,value:String(n),onChange:e=>ae(t.id,Number(e.target.value.replace(/\D/g,``).slice(0,5))||1),slotProps:{htmlInput:{inputMode:`numeric`,"aria-label":`Cantidad de ${t.nombre}`,style:{textAlign:`center`}}},sx:{width:72}}),(0,J.jsx)(_,{"aria-label":`Más ${t.nombre}`,onClick:()=>ae(t.id,n+1),sx:{width:44,height:44,border:`1px solid ${s[200]}`},children:`+`})]})]},t.id)}),j.length>y&&(0,J.jsx)(f,{sx:{textAlign:`center`,pt:.5},children:(0,J.jsxs)(n,{variant:`outlined`,color:`secondary`,size:`small`,onClick:()=>b(e=>e+30),children:[`Ver `,Math.min(30,j.length-y),` más`]})})]})]}),(0,J.jsxs)(f,{sx:{position:`sticky`,bottom:-20,mt:2,py:1.5,display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:1.5,bgcolor:`common.white`,borderTop:`1px solid ${s[200]}`},children:[(0,J.jsxs)(f,{role:`status`,sx:{mr:`auto`,fontSize:14},children:[N,` `,N===1?`seleccionado`:`seleccionados`]}),(0,J.jsx)(n,{variant:`outlined`,color:`secondary`,onClick:t,children:`Cancelar`}),(0,J.jsxs)(n,{variant:`contained`,onClick:ee,disabled:N===0,children:[`Agregar `,N,` `,N===1?`ítem`:`ítems`]})]})]})}function Gt(e){return(0,J.jsx)(M,{open:e.open,onClose:e.onClose,title:`Buscar en mi catálogo`,width:520,children:e.open&&(0,J.jsx)(Wt,{...e})})}var Kt={position:`absolute`,width:1,height:1,overflow:`hidden`,clip:`rect(0 0 0 0)`,whiteSpace:`nowrap`};function qt({label:e,value:t,onChange:n,catalog:r,index:i,onProduct:a,onCombo:o,placeholder:l,describedBy:u}){let d=(0,q.useId)(),[p,m]=(0,q.useState)(!1),[g,_]=(0,q.useState)(-1),[v,y]=(0,q.useState)(null),S=(0,q.useMemo)(()=>x(i,t),[i,t]),C=S.length?[...S,null]:[],T=p&&C.length>0,E=(0,q.useMemo)(()=>new Map(r.productos.map(e=>[e.id,e])),[r.productos]),D=(0,q.useMemo)(()=>new Map(r.combos.map(e=>[e.id,e])),[r.combos]),k=e=>{if(m(!1),_(-1),e){if(e.kind===`product`){let t=E.get(e.id);t&&a(t)}else{let t=D.get(e.id);t&&o(t)}}};return(0,J.jsxs)(f,{ref:y,sx:{position:`relative`,flex:1,minWidth:0},children:[(0,J.jsx)(h,{size:`small`,fullWidth:!0,label:e,placeholder:l,value:t,onChange:e=>{n(e.target.value.slice(0,250)),m(!0),_(-1)},onFocus:()=>m(!0),onBlur:()=>m(!1),slotProps:{htmlInput:{role:`combobox`,"aria-autocomplete":`list`,"aria-expanded":T,"aria-controls":d,"aria-activedescendant":T&&g>=0?`${d}-${g}`:void 0,"aria-describedby":u,autoComplete:`off`,onKeyDown:e=>{if(!T){e.key===`ArrowDown`&&C.length&&(e.preventDefault(),m(!0),_(0));return}e.key===`ArrowDown`?(e.preventDefault(),_(e=>(e+1)%C.length)):e.key===`ArrowUp`?(e.preventDefault(),_(e=>e<=0?C.length-1:e-1)):e.key===`Enter`?g>=0?(e.preventDefault(),k(C[g])):m(!1):e.key===`Escape`?(e.preventDefault(),m(!1)):e.key===`Tab`&&m(!1)}}}}),(0,J.jsx)(f,{"aria-live":`polite`,sx:Kt,children:T?`${S.length} ${S.length===1?`sugerencia`:`sugerencias`} de tu catálogo`:``}),(0,J.jsx)(b,{open:T,anchorEl:v,placement:`bottom-start`,sx:{zIndex:e=>e.zIndex.modal-1,width:v?.offsetWidth||void 0},children:(0,J.jsx)(f,{component:`ul`,id:d,role:`listbox`,"aria-label":`Sugerencias de tu catálogo`,sx:{m:0,mt:.5,p:.5,listStyle:`none`,maxHeight:`60vh`,overflowY:`auto`,borderRadius:`12px`,border:`1px solid ${s[200]}`,bgcolor:`common.white`,boxShadow:`0 8px 32px rgba(16, 21, 79, 0.18)`},children:C.map((e,n)=>{let i=n===g,a={id:`${d}-${n}`,role:`option`,"aria-selected":i,onMouseDown:t=>{t.preventDefault(),k(e)},onMouseEnter:()=>_(n)};if(!e)return(0,J.jsxs)(f,{component:`li`,...a,sx:{mt:.5,px:1.5,py:1,minHeight:44,display:`flex`,alignItems:`center`,gap:.5,cursor:`pointer`,borderRadius:`8px`,borderTop:`1px solid ${s[200]}`,fontSize:14,color:`text.secondary`,bgcolor:i?c[50]:void 0},children:[`Usar lo que escribiste:`,` `,(0,J.jsxs)(f,{component:`strong`,sx:{color:s[900],overflow:`hidden`,textOverflow:`ellipsis`,whiteSpace:`nowrap`},children:[`«`,t.trim(),`»`]})]},`libre`);let o=e.kind===`product`?E.get(e.id):void 0,l=e.kind===`combo`?D.get(e.id):void 0;return(0,J.jsxs)(f,{component:`li`,...a,sx:{px:1.5,py:1,minHeight:44,display:`flex`,flexDirection:`column`,justifyContent:`center`,cursor:`pointer`,borderRadius:`8px`,bgcolor:i?c[50]:void 0},children:[(0,J.jsx)(f,{component:`span`,sx:{fontSize:14,color:s[900]},children:ee(e.nombre,t).map((e,t)=>e.match?(0,J.jsx)(`strong`,{children:e.text},t):(0,J.jsx)(`span`,{children:e.text},t))}),(0,J.jsx)(f,{component:`span`,sx:{fontSize:13,color:`text.secondary`},children:o?w(r,o):l?O(l):``})]},`${e.kind}-${e.id}`)})})})]})}var Jt={width:44,height:44,minWidth:44,p:0,boxSizing:`border-box`,flexShrink:0,border:`1px solid ${s[300]}`,borderRadius:`12px`,color:s[900],"&.Mui-disabled":{color:s[300]}};function Yt({error:invE,id:e,value:t,onChange:n,sanitize:r,itemLabel:i}){const invL=!!window.__sntDesdeDespacho;return(0,J.jsxs)(f,{sx:{display:`flex`,alignItems:`center`,gap:.75},children:[(0,J.jsx)(_,{"aria-label":`Restar uno a la cantidad ${i}`,"aria-controls":e,disabled:invL||We(t)<=1,onClick:()=>n(Ue(t,-1)),sx:Jt,children:(0,J.jsx)(pt,{fontSize:`small`})}),(0,J.jsx)(h,{id:e,size:`small`,label:`Cantidad`,error:!!invE,disabled:invL,value:t,onChange:e=>n(r(e.target.value)),slotProps:{htmlInput:{inputMode:`decimal`,"aria-label":`Cantidad ${i}`,style:{textAlign:`center`}}},sx:{minWidth:0,flex:1}}),(0,J.jsx)(_,{"aria-label":`Sumar uno a la cantidad ${i}`,"aria-controls":e,disabled:invL,onClick:()=>n(Ue(t,1)),sx:Jt,children:(0,J.jsx)(He,{fontSize:`small`})})]})}var Xt=[{value:`A`,label:`16 % + 15 %`},{value:`G`,label:`16 %`},{value:`R`,label:`8 %`},{value:`E`,label:`Exento`}];function Zt(e){let[t,...n]=e.replace(/[^\d,]/g,``).split(`,`);return n.length?`${t.slice(0,9)},${n.join(``).slice(0,2)}`:t.slice(0,9)}var Qt={position:`absolute`,width:1,height:1,overflow:`hidden`,clip:`rect(0 0 0 0)`,whiteSpace:`nowrap`},$t=e=>`item-${e}-cantidad`;function en({faltas:invF,moneda:invMon,onMonedaChange:invMc,promociones:invP,onPromocionesChange:invPc,items:e,onChange:t,onAdd:r,onRemove:i,title:a=`Ítems`,subtitle:o=`Escribe el precio sin IVA: el IVA se suma al final y el resumen muestra el total a pagar.`,addLabel:l=`Otro ítem`,onItemsChange:d}){let p=!!d,{catalog:g,index:v}=N(p),[y,b]=(0,q.useState)(!1),[x,S]=(0,q.useState)(null),[w,E]=(0,q.useState)(``),D=(e,t)=>{d?.(e),t&&E(t)},O=e=>window.setTimeout(()=>document.getElementById($t(e))?.focus(),30);return(0,J.jsxs)(K,{title:a,subtitle:o,action:invMc&&(0,J.jsx)(InvMonedaSelector,{value:invMon,onChange:invMc}),children:[(0,J.jsxs)(m,{spacing:1.5,children:[(0,J.jsx)(InvMonedaNota,{value:invMon}),e.map((r,a)=>{let o=a+1,l=p?Rt(e,a):null,d=!!r.origen?.combo,m=`item-${r.key}-origen`,y=`Ítem ${o} · Descripción del bien o servicio`;return(0,J.jsxs)(f,{sx:d?{borderLeft:`4px solid ${c[100]}`,pl:1.5}:void 0,children:[l&&(0,J.jsxs)(f,{sx:{mb:1,display:`flex`,flexWrap:`wrap`,alignItems:`center`,justifyContent:`space-between`,gap:1},children:[(0,J.jsxs)(f,{sx:{fontSize:14,fontWeight:700,color:s[900]},children:[l.nombre,`, `,l.lines,` `,l.lines===1?`ítem`:`ítems`]}),(0,J.jsx)(n,{size:`small`,color:`secondary`,onClick:()=>D(e=>It(e,l.grupo),`Combo quitado`),children:`Quitar combo`})]}),(0,J.jsxs)(f,{role:`group`,"aria-label":`Ítem ${o}`,sx:{p:`14px 16px`,borderRadius:`12px`,border:`1px solid ${s[200]}`},children:[(0,J.jsxs)(f,{sx:{display:`flex`,gap:1,alignItems:`flex-end`},children:[p&&v.length>0?(0,J.jsx)(qt,{label:y,placeholder:`Escribe o elige de tu catálogo`,value:r.descripcion,onChange:e=>t(r.key,{descripcion:e,origen:void 0}),catalog:g,index:v,onProduct:e=>{D(t=>Mt(t,r.key,g,e)),O(r.key)},onCombo:e=>D(t=>Nt(t,r.key,g,e),`${e.componentes.length} ítems agregados del combo ${e.nombre}`),describedBy:r.origen?m:void 0}):(0,J.jsx)(h,{size:`small`,fullWidth:!0,label:y,placeholder:`Ej.: Honorarios profesionales por servicios de diseño UX/UI`,value:r.descripcion,disabled:!!window.__sntDesdeDespacho,onChange:e=>t(r.key,{descripcion:e.target.value.slice(0,250),origen:void 0}),error:!!invF?.has(r.key+`:desc`),helperText:invF?.has(r.key+`:desc`)?`Escribe la descripción del bien o servicio`:void 0}),(0,J.jsx)(_,{"aria-label":`Eliminar el ítem ${o}`,disabled:e.length===1||!!window.__sntDesdeDespacho,onClick:()=>i(r.key),sx:{color:L.danger},children:(0,J.jsx)(U,{fontSize:`small`})})]}),r.origen&&(0,J.jsxs)(f,{id:m,sx:{mt:.5,display:`flex`,alignItems:`center`,gap:.75,fontSize:13,color:s[500]},children:[(0,J.jsx)(C,{sx:{fontSize:16},"aria-hidden":`true`}),`De Mi catálogo`,r.origen.seccion?`, ${r.origen.seccion}`:``]}),(0,J.jsxs)(f,{sx:{mt:1.5,display:`flex`,flexWrap:`wrap`,gap:1.5,alignItems:`center`,"& > :nth-of-type(1)":{flex:{xs:`1 1 100%`,sm:`0 0 176px`}},"& > :nth-of-type(2)":{flex:{xs:`1 1 100%`,sm:`1 1 160px`},minWidth:{sm:160}},"& > :nth-of-type(3)":{flex:{xs:`1 1 100%`,sm:`0 0 auto`},minWidth:{sm:130},ml:{sm:`auto`},textAlign:`right`,whiteSpace:`nowrap`}},children:[(0,J.jsx)(Yt,{id:$t(r.key),value:r.cantidad,onChange:e=>t(r.key,{cantidad:e}),sanitize:Zt,itemLabel:`del ítem ${o}`,error:invF?.has(r.key+`:cant`)}),(0,J.jsx)(R,{label:`Precio unitario${window.__sntInv.ivaIncluido()?` con IVA`:``} (${invEtq(invMon)})`,"aria-label":`Precio unitario${window.__sntInv.ivaIncluido()?` con IVA`:``} del ítem ${o}${invDiv(invMon)?` en ${invMon}`:``}`,value:window.__sntInv.ivaIncluido()?window.__sntInv.brutoMostrar(r,invMon):invDiv(invMon)?r.precioDivisa??``:r.precio,onChange:e=>t(r.key,window.__sntInv.ivaIncluido()?window.__sntInv.precioBrutoPatch(r,e,invMon):invDiv(invMon)?window.__sntInv.precioDesdeDivisa(e,invMon):{precio:e}),fullWidth:!0,sx:invF?.has(r.key+`:precio`)?window.__sntInv.sxError:void 0}),(0,J.jsxs)(f,{sx:{textAlign:`right`},children:[(0,J.jsx)(f,{sx:{fontSize:12,color:`text.secondary`},children:`Monto (${invEtq(invMon)})`}),(0,J.jsx)(f,{"data-testid":`item-amount-${o}`,sx:{fontSize:17,fontWeight:700,color:c[900],fontVariantNumeric:`tabular-nums`},children:invDiv(invMon)?u(invMontoDiv(r)):u(nt(r))}),invDiv(invMon)&&(0,J.jsxs)(f,{"data-testid":`item-amount-bs-${o}`,sx:{fontSize:12,color:`text.secondary`,fontVariantNumeric:`tabular-nums`},children:[`≈ `,u(nt(r)),` Bs.`]})]})]}),(0,J.jsxs)(f,{sx:{mt:1.5},children:[(0,J.jsx)(f,{sx:{fontSize:12,fontWeight:600,color:`text.secondary`,mb:.75},id:`item-${r.key}-vat-label`,children:`IVA`}),(0,J.jsx)(f,{role:`group`,"aria-label":`Alícuota del IVA del ítem ${o}`,sx:{display:`inline-flex`,maxWidth:`100%`},children:(0,J.jsx)(B,{options:Xt,value:r.alicuota||`G`,onChange:e=>t(r.key,{...window.__sntInv.alicuotaPatch(r,e,invMon),categoria:void 0,categoriaMotivo:void 0})})}),(0,J.jsx)(InvSugerencia,{item:r,onUse:e=>t(r.key,{...window.__sntInv.alicuotaPatch(r,e,invMon),categoria:void 0,categoriaMotivo:void 0})}),(0,J.jsx)(InvCategoria,{item:r,mon:invMon,onPick:p=>t(r.key,{...window.__sntInv.alicuotaPatch(r,p.alicuota,invMon),categoria:p.categoria,categoriaMotivo:p.motivo}),onClear:()=>t(r.key,{categoria:void 0,categoriaMotivo:void 0})})]}),p&&Lt(r,g)&&(0,J.jsx)(n,{size:`small`,color:`secondary`,startIcon:(0,J.jsx)(C,{fontSize:`small`}),onClick:()=>S(r),sx:{mt:1,minHeight:44},children:`Guardar en mi catálogo`})]})]},r.key)}),(0,J.jsxs)(f,{sx:{display:`grid`,gridTemplateColumns:p?`1fr 1fr`:`1fr`,gap:1},children:[(0,J.jsx)(n,{variant:`outlined`,color:`secondary`,startIcon:(0,J.jsx)(He,{fontSize:`small`}),disabled:!!window.__sntDesdeDespacho,onClick:r,children:l}),p&&(0,J.jsx)(n,{variant:`outlined`,color:`secondary`,startIcon:(0,J.jsx)(V,{fontSize:`small`}),onClick:()=>b(!0),children:`Mi catálogo`})]})]}),invPc&&(0,J.jsx)(InvPromociones,{items:e,promociones:invP??[],onChange:invPc,moneda:invMon}),p&&(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(f,{"aria-live":`polite`,sx:Qt,children:w}),(0,J.jsx)(Gt,{open:y,onClose:()=>b(!1),catalog:g,onAdd:e=>{let t=e.productos.length+e.combos.reduce((e,t)=>e+t.componentes.length,0);D(t=>Ft(t,g,e),`${t} ${t===1?`ítem agregado`:`ítems agregados`}`)}}),(0,J.jsx)(j,{open:x!==null,onClose:()=>S(null),catalog:g,initial:x?{nombre:x.descripcion.trim(),alicuota:x.alicuota,seccionId:null}:void 0,savedMessage:`Guardado en Mi catálogo`,onSaved:(e,n)=>{x&&t(x.key,{origen:{productoId:e.id,seccion:T(g,e.seccionId)}}),E(n)}})]})]})}var tn=[{value:`GENERAL`,label:`General`,help:`No necesitas los datos del cliente`},{value:`PERSONALIZADA`,label:`Personalizada`,help:`Escribe la Cédula o el RIF de tu cliente`}],nn={position:`absolute`,width:1,height:1,overflow:`hidden`,clip:`rect(0 0 0 0)`,whiteSpace:`nowrap`,m:0};function rn({value:e,onChange:t}){return(0,J.jsxs)(f,{component:`fieldset`,sx:{m:0,p:0,border:0,minWidth:0},children:[(0,J.jsx)(f,{component:`legend`,sx:{p:0,mb:1,fontSize:14,fontWeight:600,color:s[900]},children:`Tipo de factura`}),(0,J.jsx)(f,{sx:{display:`grid`,gridTemplateColumns:{xs:`1fr`,sm:`1fr 1fr`},gap:1.5},children:tn.map(n=>{let r=e===n.value,i=`client-kind-${n.value}-title`,a=`client-kind-${n.value}-help`;return(0,J.jsxs)(f,{component:`label`,sx:{position:`relative`,display:`block`,p:`14px 16px`,borderRadius:`12px`,cursor:`pointer`,border:`${r?2:1}px solid ${r?c[700]:s[200]}`,bgcolor:r?c[50]:`common.white`,"&:hover":{borderColor:c[300]},"&:has(input:focus-visible)":{outline:`2px solid ${c[700]}`,outlineOffset:2}},children:[(0,J.jsx)(f,{component:`input`,type:`radio`,name:`client-kind`,value:n.value,checked:r,onChange:()=>t(n.value),"aria-labelledby":i,"aria-describedby":a,sx:nn}),(0,J.jsx)(f,{id:i,sx:{fontSize:15,fontWeight:700,color:s[900]},children:n.label}),(0,J.jsx)(f,{id:a,sx:{mt:`2px`,fontSize:13,color:`text.secondary`},children:n.help})]},n.value)})})]})}function an({receiver:e,issuerRif:r,onReceiverChange:i}){let[o,u]=(0,q.useState)(()=>G(e)??`PERSONALIZADA`),[d,g]=(0,q.useState)(``),[_,v]=(0,q.useState)(!1),[y,b]=(0,q.useState)(null),[x,S]=(0,q.useState)(null),[C,w]=(0,q.useState)(``),T=async e=>{let t=se(e);if(!t){b(`Escribe un RIF o cédula válidos, por ejemplo V-12345678 o J-40123456-7.`);return}if(t===r){b(`No puedes facturarte a ti mismo: escribe el RIF de tu cliente.`);return}b(null),S(null),v(!0);try{i(await _e(t))}catch(e){if(e instanceof ue&&e.status===404){S(t);return}b(e instanceof a?e.message:`No se pudo buscar el contribuyente.`)}finally{v(!1)}},E=()=>{g(``),b(null),S(null),w(``)},D=t=>{u(t),E(),t===`GENERAL`?i(be):I(e)&&i(null)},O=e&&!I(e)?e:null,k=W(O),A=O?(0,J.jsxs)(m,{spacing:2,children:[(0,J.jsxs)(f,{sx:{display:`flex`,gap:`10px`,p:`12px 16px`,borderRadius:`12px`,bgcolor:L.successBg,border:`1px solid ${L.successBorder}`},children:[(0,J.jsx)(Ve,{sx:{fontSize:20,color:L.success,mt:`1px`}}),(0,J.jsxs)(f,{sx:{fontSize:14},children:[(0,J.jsx)(f,{sx:{fontWeight:600,color:L.success},children:`Encontramos a tu cliente`}),(0,J.jsx)(f,{sx:{color:s[900]},children:`Revisa que sean los datos de a quien le vas a facturar. Si no, búscalo de nuevo con «Cambiar».`})]})]}),(0,J.jsxs)(f,{sx:{position:`relative`,p:`16px`,borderRadius:`12px`,border:`1px solid ${s[200]}`,bgcolor:s[50]},children:[(0,J.jsx)(f,{sx:{pr:{sm:12}},children:(0,J.jsx)(Tt,{party:O,nameLabel:`Nombre completo / Razón social`,rifLabel:`RIF / Cédula`,withContact:!1})}),(0,J.jsx)(n,{variant:`outlined`,color:`secondary`,size:`small`,onClick:()=>{E(),i(null)},sx:{position:{sm:`absolute`},top:16,right:16,mt:{xs:2,sm:0}},children:`Cambiar`})]}),(0,J.jsx)(f,{sx:{fontSize:12,color:`text.secondary`},children:`Datos del registro del SENIAT: no tienes que escribirlos.`}),ct(O)&&(0,J.jsx)(h,{label:`Domicilio fiscal`,required:!0,fullWidth:!0,value:O.domicilio??``,onChange:e=>i({...O,domicilio:e.target.value}),error:!!k,helperText:k??`Tu cliente es persona jurídica: su domicilio fiscal sale en la factura. Corrígelo si hace falta.`,slotProps:{htmlInput:{maxLength:250}}})]}):(0,J.jsxs)(m,{spacing:1.5,children:[(0,J.jsxs)(f,{component:`form`,onSubmit:e=>{e.preventDefault(),T(d)},sx:{display:`flex`,gap:1.5,alignItems:`flex-start`,flexWrap:`wrap`},children:[(0,J.jsx)(h,{size:`small`,label:`Cédula o RIF del cliente`,placeholder:`Ej.: V-12345678 o J-40123456-7`,value:d,onChange:e=>g(e.target.value.toUpperCase()),error:!!y,sx:{width:{xs:`100%`,sm:280}}}),(0,J.jsx)(n,{type:`submit`,variant:`contained`,color:`secondary`,disabled:_||d.trim()===``,startIcon:_?(0,J.jsx)(p,{size:16,color:`inherit`}):(0,J.jsx)(V,{fontSize:`small`}),children:`Buscar`})]}),y&&(0,J.jsx)(t,{severity:`error`,children:y}),x&&(0,J.jsxs)(m,{spacing:1.5,children:[(0,J.jsxs)(t,{severity:`info`,children:[`No pudimos consultar los datos del RIF `,(0,J.jsx)(`strong`,{children:x}),`. Escribe el nombre o la razón social de tu cliente para seguir.`]}),(0,J.jsxs)(f,{sx:{display:`flex`,gap:1.5,alignItems:`flex-start`,flexWrap:`wrap`},children:[(0,J.jsx)(h,{size:`small`,label:`Nombre completo o razón social del cliente`,value:C,onChange:e=>w(e.target.value),sx:{width:{xs:`100%`,sm:360}}}),(0,J.jsx)(n,{variant:`contained`,color:`secondary`,disabled:C.trim()===``,onClick:()=>i({rif:x,nombre:C.trim(),domicilio:null,telefono:null,correo:null,especial:!1}),children:`Usar estos datos`})]})]}),F&&(0,J.jsxs)(f,{sx:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:1,fontSize:12,color:`text.secondary`},children:[`Para probar el prototipo:`,ye.map(e=>(0,J.jsx)(l,{onClick:()=>{g(e),T(e)},sx:{px:`8px`,py:`2px`,borderRadius:999,bgcolor:c[50],color:c[700],fontSize:12,fontWeight:600,fontFamily:`inherit`},children:e},e))]})]});return(0,J.jsx)(K,{title:`Cliente`,subtitle:`Elige si el documento sale a nombre de un cliente general o con los datos de tu cliente.`,children:(0,J.jsxs)(m,{spacing:2,children:[(0,J.jsx)(rn,{value:o,onChange:D}),o===`GENERAL`&&(0,J.jsxs)(f,{role:`note`,sx:{p:`12px 16px`,borderRadius:`12px`,bgcolor:s[50],border:`1px solid ${s[200]}`,fontSize:14},children:[`Sale a nombre de `,(0,J.jsx)(`strong`,{children:`Cliente`}),`, sin cédula ni RIF del comprador.`]}),o===`PERSONALIZADA`&&A]})})}function on(){let{data:e,loading:t,error:n,run:r}=Te(),i=(0,q.useCallback)(()=>r(()=>_t()),[r]);return(0,q.useEffect)(()=>{i()},[i]),{rate:e?.disponible?e.tasa:null,unavailable:e?.disponible===!1,loading:t,error:n,reload:i}}var sn=[`Cliente`,`Ítems`],cn=[`Cliente`,`Ítems`,`Revisión`],ln=1,$=2;async function un(e,t){try{return await _e(e)}catch{let{address:n}=t,r=[n.building,n.roadType,n.sector,n.parish,n.municipality,n.state].filter(Boolean).join(`, `);return{rif:e,nombre:t.fullName.toUpperCase(),domicilio:r||null,telefono:n.phone||null,correo:t.email||null,especial:!1}}}function dn(e,t){if(!Ye(e))return{draft:qe(),step:0,source:null};let{draft:n,step:r}=e;return{draft:n,step:Math.min(Math.max(r,0),t),source:e.proforma??null}}
/* Prototipo: cambios críticos del editor de factura (se inserta en NewInvoicePage-C2JnSez3.js antes de `fn`).
 * Usa los locales del chunk: J (jsx), q (React), f (Box), n (Button), h (TextField), y (MenuItem), m (Stack),
 * K (SectionCard), l (ButtonBase), R (campo de monto), _ (IconButton), U (icono borrar), He (icono +),
 * s y c (paletas), L (colores de facturación). Las reglas viven en window.__sntInv (invoice-rules.js).
 */

// Moneda de referencia BCV (opcional): la factura arranca en Bs.; con divisa, precios y montos se escriben en ella
// y se convierten a Bs. a la tasa BCV (lógica en window.__sntBcv, prototype/invoice/react/bcvCurrency.ts).
const invDiv = m => !!window.__sntBcv?.isForeign(m);
const invEtq = m => (invDiv(m) ? m : 'Bs.');
const invMontoDiv = r => { const B = window.__sntBcv; return Number(B.lineAmount(r.cantidad, B.parseAmount(r.precioDivisa ?? ''))) / 100; };

function InvMonedaSelector({ value, onChange }) {
  const B = window.__sntBcv;
  // La tasa del USD llega del backend: se carga al montar y se redibuja cuando llega.
  const [, bump] = (0, q.useState)(0);
  (0, q.useEffect)(() => {
    const h = () => bump(x => x + 1);
    window.addEventListener('snt-tasa-bcv', h);
    window.__sntInv?.cargarTasaUsd();
    return () => window.removeEventListener('snt-tasa-bcv', h);
  }, []);
  if (!B) return null;
  const v = invDiv(value) ? value : 'BS';
  return (0, J.jsxs)(f, {
    // Siempre en su propia fila (flexBasis 100 %), debajo del subtítulo y alineado a la izquierda, con Bs. o con divisa.
    sx: { display: 'flex', flexBasis: '100%', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'flex-start', gap: 1 },
    children: [
      (0, J.jsx)(h, {
        select: !0, size: 'small', label: 'Moneda', value: v, onChange: ev => onChange(ev.target.value),
        sx: { minWidth: 190 }, 'data-testid': 'moneda-referencia',
        children: B.CURRENCY_OPTIONS.map(o => (0, J.jsx)(y, { value: o.code, children: o.label }, o.code)),
      }),
      invDiv(v) && (0, J.jsx)(f, {
        role: 'status', 'data-testid': 'bcv-rate-badge',
        sx: { px: 1.25, py: 0.5, borderRadius: 999, bgcolor: c[50], color: c[700], fontSize: 12, fontWeight: 700, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' },
        children: B.rateBadge(v, window.__sntInv.tasa(v)),
      }),
    ],
  });
}

function InvMonedaNota({ value }) {
  if (!invDiv(value)) return null;
  return (0, J.jsx)(f, {
    role: 'note', sx: { p: '10px 14px', borderRadius: '10px', bgcolor: c[50], fontSize: 13, color: s[900] },
    children: `Cargas los precios en ${value} solo como referencia. La factura se emite en bolívares: cada precio se convierte a la tasa BCV y ese monto en Bs. es el que queda en el documento.`,
  });
}

// Tipo de contribuyente del emisor: define el IGTF (solo especiales) y la leyenda de los formales.
function InvEmisorTipo({ onChange }) {
  const inv = window.__sntInv;
  const [, bump] = (0, q.useState)(0);
  const cb = (0, q.useRef)(onChange);
  cb.current = onChange;
  (0, q.useEffect)(() => {
    const h = () => { bump(x => x + 1); cb.current?.(); };
    window.addEventListener('snt-emisor-tipo', h);
    inv?.cargarPerfil();
    return () => window.removeEventListener('snt-emisor-tipo', h);
  }, []);
  if (!inv) return null;
  const tipo = inv.tipo(), origen = inv.origenTipo();
  const detalle = {
    ORDINARIO: 'No percibes IGTF: si te pagan en divisas (todo o una parte), la factura registra lo pagado en divisas sin sumar el 3 %.',
    ESPECIAL: 'Percibes el IGTF: al cobrar en divisas se suma el 3 % sobre lo pagado en divisas (en el pago mixto, solo sobre esa parte).',
    FORMAL: `Tu factura lleva la leyenda «${inv.leyendaFormal()}». No percibes IGTF.`,
  }[tipo];
  // Reunión 16/12: sin tarjeta propia ni perfiles de demostración; el tipo va en una línea del emisor y la explicación en un globo de ayuda.
  return (0, J.jsxs)(f, {
    'data-testid': 'emisor-tipo', sx: { display: 'flex', alignItems: 'center', gap: 1, fontSize: 14, px: '4px' },
    children: [
      (0, J.jsx)(f, { component: 'span', sx: { color: 'text.secondary' }, children: 'Tipo de contribuyente:' }),
      (0, J.jsx)('strong', { children: inv.TIPOS[tipo] }),
      (0, J.jsxs)(f, {
        component: 'span', tabIndex: 0, role: 'note', 'aria-label': detalle, 'data-testid': 'emisor-tipo-ayuda',
        sx: { position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 18, height: 18, borderRadius: '50%', border: '1px solid ' + c[400], color: c[600], fontSize: 11, fontWeight: 700, cursor: 'help',
          '& > .tip': { display: 'none', position: 'absolute', left: 24, top: -6, zIndex: 20, width: 300, p: '8px 10px', borderRadius: '8px', bgcolor: c[900], color: '#fff', fontSize: 12, fontWeight: 400, lineHeight: 1.4, boxShadow: '0 4px 14px rgba(0,0,0,.25)' },
          '&:hover > .tip, &:focus > .tip': { display: 'block' } },
        children: ['i', (0, J.jsx)(f, { component: 'span', className: 'tip', children: detalle })],
      }),
    ],
  });
}

// Bajo el selector de IVA de cada ítem: alícuota sugerida por tipo de bien y umbral en UT.
/* ---------- Ajustes rápidos (logo, IVA incluido, perfil) ---------- */
// Interruptor accesible (role=switch). Usa del chunk: J (jsx), l (ButtonBase), f (Box), c (paleta).
function InvInterruptor({ checked, onChange, label, hint, disabled, testid }) {
  return (0, J.jsxs)(l, {
    role: 'switch', 'aria-checked': !!checked, disabled: !!disabled, 'data-testid': testid, onClick: () => onChange(!checked),
    sx: { display: 'flex', alignItems: 'flex-start', gap: 1.25, textAlign: 'left', p: '6px 10px', borderRadius: '10px', opacity: disabled ? 0.55 : 1, '&:focus-visible': { outline: '2px solid #3158B8', outlineOffset: 2 } },
    children: [
      (0, J.jsx)(f, {
        'aria-hidden': 'true',
        sx: { mt: '2px', width: 36, height: 20, borderRadius: '10px', flexShrink: 0, position: 'relative', bgcolor: checked ? '#3158B8' : c[300], transition: 'background-color .15s',
          '&::after': { content: '""', position: 'absolute', top: 2, left: checked ? 18 : 2, width: 16, height: 16, borderRadius: '50%', bgcolor: '#fff', transition: 'left .15s' } },
      }),
      (0, J.jsxs)(f, { children: [
        (0, J.jsx)(f, { sx: { fontSize: 13, fontWeight: 600, color: c[900] }, children: label }),
        hint && (0, J.jsx)(f, { sx: { fontSize: 11.5, lineHeight: 1.35, color: 'text.secondary', maxWidth: 300 }, children: hint }),
      ] }),
    ],
  });
}

// Reunión 16/12 (tarde): la barra de ajustes rápidos (logo en el PDF, precios con IVA incluido) y la tarjeta del logo se quitaron de la pantalla.
// El componente queda solo para cargar el perfil del emisor y dejar apagados esos dos ajustes (los precios se escriben siempre sin IVA).
function InvAjustesRapidos({ issuerRif }) {
  const inv = window.__sntInv;
  (0, q.useEffect)(() => {
    inv?.usarRif(issuerRif);
    const pr = inv?.prefs();
    if (pr && (pr.ivaIncluido || pr.mostrarLogo)) inv.setPrefs({ ivaIncluido: false, mostrarLogo: false });
  }, [issuerRif]);
  return null;
}

/* ---------- Pago mixto con varias divisas ---------- */
// «¿Cuánto paga en divisas?»: una fila por divisa (USD, EUR), cada una con su monto. La factura sigue llevando UN monto en USD
// (montoDivisas = suma de todas las filas convertida a USD con las tasas BCV), así el resto del flujo no cambia.
const INV_DIVISAS_PAGO = ['USD', 'EUR'];
const invNumDiv = s => { const v = Number(String(s ?? '').trim().replace(',', '.')); return Number.isFinite(v) && v > 0 ? v : 0; };
const invTasaDiv = (code, tasaUsd) => {
  if (code === 'USD' && tasaUsd > 0) return tasaUsd;
  try { return Number(window.__sntInv.tasa(code)) / 10000; } catch { return 0; }
};
function InvPagoMixto({ payment: e, onChange: t, tasaBcv: tasa, total: r, showErrors: i }) {
  const tasaUsd = Number(tasa) > 0 ? Number(tasa) : 0;
  const filas = e.divisasLineas?.length ? e.divisasLineas : [{ moneda: 'USD', monto: e.montoDivisas ?? '' }];
  const bsTotal = filas.reduce((a, fl) => a + invNumDiv(fl.monto) * invTasaDiv(fl.moneda, tasaUsd), 0);
  const guardar = nuevas => {
    const solo = nuevas.length === 1 && nuevas[0].moneda === 'USD';
    const bs = nuevas.reduce((a, fl) => a + invNumDiv(fl.monto) * invTasaDiv(fl.moneda, tasaUsd), 0);
    const usd = tasaUsd > 0 ? Math.round((bs / tasaUsd) * 100) / 100 : 0;
    t({ divisasLineas: nuevas, montoDivisas: solo ? nuevas[0].monto : usd > 0 ? String(usd.toFixed(2)).replace('.', ',') : '' });
  };
  const cambiar = (ix, parche) => guardar(filas.map((fl, j) => (j === ix ? { ...fl, ...parche } : fl)));
  const escrito = (e.montoDivisas ?? '').trim() !== '';
  const o = st(e, r, tasa);
  const aviso = o && (escrito || i) ? o : null;
  const libres = INV_DIVISAS_PAGO.filter(c => !filas.some(fl => fl.moneda === c));
  const igtf = !window.__sntInv || window.__sntInv.igtfAplica();
  return (0, J.jsxs)(f, {
    'data-testid': 'pago-mixto',
    children: [
      filas.map((fl, ix) => (0, J.jsxs)(f, {
        key: fl.moneda, 'data-testid': 'pago-divisa-fila',
        sx: { display: 'flex', gap: 1.5, alignItems: 'flex-start', flexWrap: 'wrap', mb: 1.5 },
        children: [
          (0, J.jsx)(h, {
            select: !0, size: 'small', label: 'Divisa', value: fl.moneda, 'data-testid': 'pago-divisa-moneda', sx: { width: 110 },
            onChange: ev => cambiar(ix, { moneda: ev.target.value }),
            children: INV_DIVISAS_PAGO.filter(c => c === fl.moneda || libres.includes(c)).map(c => (0, J.jsx)(y, { value: c, children: c }, c)),
          }),
          (0, J.jsx)(f, { sx: { flex: '1 1 240px', maxWidth: 360 }, children: (0, J.jsx)(R, { label: '¿Cuánto paga en ' + fl.moneda + '?', value: fl.monto ?? '', onChange: v => cambiar(ix, { monto: v }) }) }),
          filas.length > 1 && (0, J.jsx)(n, { size: 'small', variant: 'text', color: 'secondary', sx: { mt: 0.75 }, 'aria-label': 'Quitar ' + fl.moneda, onClick: () => guardar(filas.filter((_, j) => j !== ix)), children: 'Quitar' }),
        ],
      }, fl.moneda)),
      libres.length > 0 && (0, J.jsx)(n, { size: 'small', variant: 'text', color: 'secondary', 'data-testid': 'pago-agregar-divisa', onClick: () => guardar([...filas, { moneda: libres[0], monto: '' }]), children: '+ Agregar otra divisa' }),
      (0, J.jsx)(f, {
        'aria-live': 'polite', sx: { mt: 0.75, fontSize: 13 },
        children: aviso ? (0, J.jsx)(f, { role: 'alert', sx: { color: 'error.main' }, children: aviso })
          : bsTotal > 0 && (0, J.jsxs)(f, { 'data-testid': 'mixed-payment-equivalent', sx: { color: 'text.secondary' }, children: ['Equivale a ', pe(bsTotal), igtf ? [' · IGTF 3 % sobre esa parte: ', pe(xe(bsTotal))] : ' · queda registrado en la factura, sin IGTF.'] }),
      }),
    ],
  });
}

/* ---------- Factura generada desde una guía de despacho / orden de entrega ---------- */
// Art. 13 de la Providencia 0071: la factura debe indicar el número y la fecha del documento que amparó el traslado. Aquí se muestra la
// referencia que llevará («Ref. Guía de Despacho N° … de fecha …») y, al firmar, la factura queda vinculada al documento (alFirmar).
function InvBannerDespacho() {
  const [, redibujar] = (0, q.useReducer)(x => x + 1, 0);
  const g = window.__sntDesdeDespacho;
  (0, q.useEffect)(() => {
    const d = window.__sntDesdeDespacho; if (!d) return undefined;
    d.montajes = (d.montajes ?? 0) + 1;
    return () => {
      d.montajes -= 1;
      // Si el usuario sale sin firmar (y no es el simple remontaje de React), el vínculo se olvida: la próxima factura nace en blanco.
      setTimeout(() => { if (d.montajes <= 0 && window.__sntDesdeDespacho === d) window.__sntDesdeDespacho = null; }, 50);
    };
  }, []);
  if (!g) return null;
  const fecha = new Date(g.fecha).toLocaleDateString('es-VE', { timeZone: 'America/Caracas', day: '2-digit', month: '2-digit', year: 'numeric' });
  return (0, J.jsx)(t, {
    severity: 'info', 'data-testid': 'banner-despacho', sx: { mb: 2 },
    action: (0, J.jsx)(n, { color: 'inherit', size: 'small', onClick: () => { window.__sntDesdeDespacho = null; redibujar(); }, children: 'Quitar vínculo' }),
    children: [
      (0, J.jsxs)('strong', { children: ['Factura desde la ', g.etiqueta, ' N° ', g.numero, '.'] }),
      ' La factura indicará: «Ref. ', g.etiqueta, ' N° ', g.numero, ' de fecha ', fecha, '». Ya cargamos el cliente y los bienes: la factura lleva las mismas líneas del documento, así que la descripción y la cantidad no se cambian (el precio y el cliente sí). Completa los precios y las alícuotas. Al firmarla quedará vinculada al documento y este pasará a «Facturada».',
    ],
  });
}

/* ---------- Buscador predictivo de categorías ---------- */
function InvCategoria({ item: e, mon, onPick, onClear }) {
  const inv = window.__sntInv;
  const [txt, setTxt] = (0, q.useState)('');
  const [open, setOpen] = (0, q.useState)(false);
  const [ix, setIx] = (0, q.useState)(0);
  const uid = (0, q.useId)();
  if (!inv) return null;
  const res = inv.buscarCategorias(txt);
  const elegir = r => {
    const a = inv.alicuotaDeCategoria(r.regla, e.precio);
    onPick({ alicuota: a.alicuota, categoria: r.regla.categoria, motivo: a.motivo });
    setTxt(''); setOpen(false); setIx(0);
  };
  const resaltar = s => {
    const k = inv.sinTildes(txt).trim(), p0 = k ? inv.sinTildes(s).indexOf(k) : -1;
    if (p0 < 0) return s;
    return [s.slice(0, p0), (0, J.jsx)('mark', { style: { background: '#FFF3C4', color: 'inherit', padding: 0 }, children: s.slice(p0, p0 + k.length) }, 'm'), s.slice(p0 + k.length)];
  };
  if (e.categoria) {
    return (0, J.jsxs)(f, {
      'data-testid': 'categoria-elegida',
      sx: { mt: 1, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1, p: '6px 10px', borderRadius: '10px', fontSize: 13, bgcolor: c[50], border: '1px solid ' + c[100] },
      children: [
        (0, J.jsx)('strong', { children: 'Categoría: ' + e.categoria }),
        (0, J.jsx)(f, { component: 'span', sx: { color: 'text.secondary', flex: 1, minWidth: 160 }, children: ' · ' + (e.categoriaMotivo ?? '') }),
        (0, J.jsx)(n, { size: 'small', color: 'secondary', sx: { minWidth: 0 }, onClick: onClear, children: 'Quitar' }),
      ],
    });
  }
  const abierto = open && res.length > 0;
  return (0, J.jsxs)(f, {
    sx: { mt: 1, position: 'relative', maxWidth: 420 },
    children: [
      (0, J.jsx)(h, {
        size: 'small', fullWidth: !0, label: 'Categoría del bien (opcional)', placeholder: 'Escribe: reloj, medicina, arroz…', value: txt, 'data-testid': 'categoria-buscar',
        helperText: txt.trim().length >= 2 && res.length === 0 ? 'Sin coincidencias: deja la alícuota que ya elegiste.' : 'Sugiere la alícuota según la tabla de categorías.',
        onChange: ev => { setTxt(ev.target.value); setOpen(true); setIx(0); },
        onFocus: () => setOpen(true), onBlur: () => setTimeout(() => setOpen(false), 120),
        onKeyDown: ev => {
          if (!abierto) return;
          if (ev.key === 'ArrowDown') { ev.preventDefault(); setIx(i => (i + 1) % res.length); }
          else if (ev.key === 'ArrowUp') { ev.preventDefault(); setIx(i => (i - 1 + res.length) % res.length); }
          else if (ev.key === 'Enter') { ev.preventDefault(); elegir(res[ix]); }
          else if (ev.key === 'Escape') { ev.preventDefault(); setOpen(false); }
        },
        slotProps: { htmlInput: { role: 'combobox', 'aria-expanded': abierto, 'aria-controls': uid, 'aria-autocomplete': 'list', 'aria-activedescendant': abierto ? uid + '-' + ix : void 0, autoComplete: 'off' } },
      }),
      abierto && (0, J.jsx)(f, {
        component: 'ul', id: uid, role: 'listbox', 'aria-label': 'Categorías sugeridas',
        sx: { position: 'absolute', zIndex: 10, left: 0, right: 0, top: 42, m: 0, p: 0.5, listStyle: 'none', bgcolor: '#fff', border: '1px solid ' + c[200], borderRadius: '10px', boxShadow: '0 8px 24px rgba(16,24,40,.12)', maxHeight: 260, overflowY: 'auto' },
        children: res.map((r, i) => {
          const a = inv.alicuotaDeCategoria(r.regla, e.precio);
          return (0, J.jsxs)(f, {
            component: 'li', id: uid + '-' + i, role: 'option', 'aria-selected': i === ix,
            onMouseDown: ev => ev.preventDefault(), onClick: () => elegir(r), onMouseEnter: () => setIx(i),
            sx: { display: 'flex', justifyContent: 'space-between', gap: 1.5, p: '8px 10px', borderRadius: '8px', cursor: 'pointer', fontSize: 13, bgcolor: i === ix ? '#EEF3FF' : 'transparent' },
            children: [
              (0, J.jsxs)(f, { children: [
                (0, J.jsx)(f, { sx: { fontWeight: 600, color: c[900] }, children: resaltar(r.regla.categoria) }),
                r.clave !== r.regla.categoria && (0, J.jsx)(f, { sx: { fontSize: 11.5, color: 'text.secondary' }, children: ['coincide con «', resaltar(r.clave), '»'] }),
              ] }),
              (0, J.jsx)(f, { sx: { fontSize: 12, color: 'text.secondary', whiteSpace: 'nowrap', alignSelf: 'center' }, children: inv.etiquetaAlicuota(a.alicuota) }),
            ],
          }, r.regla.categoria);
        }),
      }),
    ],
  });
}

function InvSugerencia({ item: e, onUse: t }) {
  const inv = window.__sntInv;
  const sug = inv?.sugerirAlicuota(e.descripcion, e.precio);
  if (!sug) return null;
  const ok = (e.alicuota || 'G') === sug.alicuota;
  return (0, J.jsxs)(f, {
    role: 'note', 'data-testid': 'alicuota-sugerida',
    sx: {
      mt: 1, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1, p: '8px 12px', borderRadius: '10px', fontSize: 13,
      bgcolor: ok ? L.successBg : c[50], border: `1px solid ${ok ? L.successBorder : c[100]}`,
    },
    children: [
      (0, J.jsxs)(f, {
        sx: { flex: 1, minWidth: 200 },
        children: [
          (0, J.jsx)('strong', { children: ok ? 'Coincide con la alícuota sugerida: ' : 'Alícuota sugerida: ' }),
          inv.etiquetaAlicuota(sug.alicuota),
          (0, J.jsx)(f, { component: 'span', sx: { color: 'text.secondary' }, children: ` · ${sug.motivo}` }),
        ],
      }),
      !ok && (0, J.jsx)(n, { size: 'small', variant: 'outlined', color: 'secondary', onClick: () => t(sug.alicuota), children: 'Usar la sugerida' }),
    ],
  });
}

// Promociones y regalos: línea negativa que rebaja el total a pagar; el bien regalado sigue como ítem con su IVA.
function InvPromociones({ items: e, promociones: p, onChange: t, moneda: mon }) {
  const inv = window.__sntInv, B = window.__sntBcv;
  if (!inv) return null;
  const dv = invDiv(mon), etq = invEtq(mon);
  const candidatos = e.filter(i => i.descripcion.trim() !== '' && inv.promoTope(i) > 0);
  const montoSinIva = i => String(Math.round(inv.num(i.cantidad) * inv.num(i.precio) * 100) / 100).replace('.', ',');
  const add = () => {
    // Propone el último ítem que aún no tiene promoción (lo usual es agregar el regalo al final).
    const libres = candidatos.filter(i => !p.some(x => x.itemKey === i.key));
    const i = libres.find(i => /obsequi|regal|promo|gratis/i.test(i.descripcion)) ?? libres[libres.length - 1] ?? candidatos[candidatos.length - 1];
    if (!i) return;
    const base = { key: 0, itemKey: i.key, descripcion: `Promoción: obsequio de ${i.descripcion.trim()}`, monto: montoSinIva(i) };
    // En divisa: se propone el monto del bien en esa moneda (cantidad × precio escrito en ella).
    const extra = dv ? inv.promoDesdeDivisa(B.formatAmount(B.lineAmount(i.cantidad, B.parseAmount(i.precioDivisa ?? ''))), { ...i, __code: mon }) : {};
    t(ps => [...ps, { ...base, ...extra, key: Math.max(0, ...ps.map(x => x.key)) + 1 }]);
  };
  const upd = (k, patch) => t(ps => ps.map(x => (x.key === k ? { ...x, ...patch } : x)));
  const del = k => t(ps => ps.filter(x => x.key !== k));
  return (0, J.jsxs)(f, {
    sx: { mt: 2.5, pt: 2, borderTop: `1px dashed ${s[200]}` },
    children: [
      (0, J.jsx)(f, { sx: { fontSize: 15, fontWeight: 700, color: s[900] }, children: 'Promociones y regalos' }),
      (0, J.jsx)(f, {
        sx: { fontSize: 13, color: 'text.secondary', mt: 0.5, mb: 1.5 },
        children: 'Lo que regalas va arriba como un ítem más, con su precio normal y su IVA: así baja el inventario y se declara el IVA. Aquí agregas la línea de promoción, en negativo, que rebaja el total que paga tu cliente sin cambiar la base imponible ni el IVA.',
      }),
      p.length > 0 && (0, J.jsx)(m, {
        spacing: 1.5, sx: { mb: 1 },
        children: p.map((x, ix) => {
          const err = inv.promoError(x, e, mon);
          const valido = e.some(i => i.key === x.itemKey);
          return (0, J.jsxs)(f, {
            role: 'group', 'aria-label': `Promoción ${ix + 1}`,
            sx: { p: '12px 14px', borderRadius: '12px', border: `1px solid ${err ? L.danger : s[200]}`, bgcolor: s[50] },
            children: [
              (0, J.jsxs)(f, {
                sx: { display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 220px' }, gap: 1.5, alignItems: 'start' },
                children: [
                  (0, J.jsx)(h, {
                    select: !0, size: 'small', fullWidth: !0, label: 'Bien que regalas', value: valido ? x.itemKey : '',
                    onChange: ev => upd(x.key, { itemKey: Number(ev.target.value) }),
                    children: candidatos.map(i => (0, J.jsx)(y, { value: i.key, children: `Ítem ${e.indexOf(i) + 1}: ${i.descripcion.trim()}` }, i.key)),
                  }),
                  (0, J.jsxs)(f, {
                    children: [
                      (0, J.jsx)(R, {
                        label: `Monto que se rebaja (${etq})`, 'aria-label': `Monto de la promoción ${ix + 1}${dv ? ` en ${mon}` : ''}`, fullWidth: !0,
                        value: dv ? (x.montoDivisa ?? '') : x.monto,
                        onChange: v => upd(x.key, dv ? inv.promoDesdeDivisa(v, { ...(e.find(i => i.key === x.itemKey) ?? {}), __code: mon }) : { monto: v }),
                      }),
                      dv && (0, J.jsxs)(f, { 'data-testid': `promo-bs-${ix + 1}`, sx: { mt: 0.5, textAlign: 'right', fontSize: 12, color: 'text.secondary', fontVariantNumeric: 'tabular-nums' }, children: ['≈ ', inv.fmt(inv.num(x.monto)), ' Bs.'] }),
                    ],
                  }),
                ],
              }),
              (0, J.jsxs)(f, {
                sx: { mt: 1.5, display: 'flex', gap: 1, alignItems: 'center' },
                children: [
                  (0, J.jsx)(h, { size: 'small', fullWidth: !0, label: 'Texto en la factura', value: x.descripcion, onChange: ev => upd(x.key, { descripcion: ev.target.value.slice(0, 250) }) }),
                  (0, J.jsx)(_, { 'aria-label': `Quitar la promoción ${ix + 1}`, onClick: () => del(x.key), sx: { color: L.danger }, children: (0, J.jsx)(U, { fontSize: 'small' }) }),
                ],
              }),
              (0, J.jsx)(f, {
                role: err ? 'alert' : void 0,
                sx: { mt: 0.75, fontSize: 12, color: err ? L.danger : 'text.secondary' },
                children: err ?? `En la factura sale como una línea de -Bs. ${inv.fmt(inv.num(x.monto))}${dv ? ` (a la tasa BCV; lo escrito en ${mon} es solo referencia)` : ''}. Tope: el precio del bien con su IVA.`,
              }),
            ],
          }, x.key);
        }),
      }),
      (0, J.jsx)(n, {
        variant: 'outlined', color: 'secondary', startIcon: (0, J.jsx)(He, { fontSize: 'small' }), onClick: add, disabled: candidatos.length === 0,
        children: 'Agregar promoción o regalo',
      }),
      candidatos.length === 0 && (0, J.jsx)(f, { sx: { mt: 0.75, fontSize: 12, color: 'text.secondary' }, children: 'Primero agrega el bien que regalas como ítem, con su precio.' }),
    ],
  });
}

/* ======================================================================================================
 * Cliente en dos pasos, con menos clics:
 *  Paso 1 «Cliente»: tipo de factura + prefijo (V, E, J, G, P) + número. No hay botón «Buscar»: «Continuar» busca al cliente
 *  y, si lo encuentra, pasa solo al paso 2. Paso 2 «Ítems»: arriba dice a quién se factura (con «Cambiar») y abajo van los ítems.
 * Usa módulo-nivel del chunk: se (normaliza RIF/cédula), _e (consulta), ue (error HTTP), a (error de API), be/I (cliente general),
 * G (tipo de cliente), ct (¿persona jurídica?), W (error de domicilio), K (tarjeta), rn (Tipo de factura), Xe/$e (cantidad/precio).
 * ==================================================================================================== */
const INV_PREFIJOS = [
  { v: 'V', nombre: 'Persona natural venezolana' },
  { v: 'E', nombre: 'Persona natural extranjera' },
  { v: 'J', nombre: 'Persona jurídica' },
  { v: 'G', nombre: 'Ente gubernamental' },
  { v: 'P', nombre: 'Pasaporte' },
];

function InvCliente({ receiver: rx, issuerRif, onReceiverChange: setRx }) {
  const origen = rx && !I(rx) ? String(rx.rif) : String(window.__sntClienteAnterior ?? '');
  const ini = origen.toUpperCase().match(/^([VEJGP])-?(.*)$/);
  const [kind, setKind] = (0, q.useState)(() => G(rx) ?? 'PERSONALIZADA');
  const [pref, setPref] = (0, q.useState)(ini ? ini[1] : 'V');
  const [num, setNum] = (0, q.useState)(ini ? ini[2] : '');
  const [err, setErr] = (0, q.useState)(null);
  const [nf, setNf] = (0, q.useState)(null);
  const [nombre, setNombre] = (0, q.useState)('');
  const [busy, setBusy] = (0, q.useState)(false);
  const st = (0, q.useRef)(null);
  st.current = { kind, pref, num, rx, nf, nombre };
  // Si llegó con «Cambiar» (desde el paso 2): enfocar y seleccionar la cédula, sin volver a buscar el mismo cliente.
  const saltarAuto = (0, q.useRef)(!!window.__sntFocoCliente);

  // opc.auto: búsqueda automática al terminar de escribir (silenciosa si el dato aún no es válido). Sin opc: la pide «Continuar».
  const buscar = async (opc = {}) => {
    const s = st.current;
    if (s.kind !== 'PERSONALIZADA') return true;
    if (s.rx && !I(s.rx)) return true; // ya hay cliente (lo encontró la búsqueda automática o volvió con «Atrás»)
    if (!opc.auto && !opc.consultar && s.nf && s.nombre.trim()) {
      setRx({ rif: s.nf, nombre: s.nombre.trim(), domicilio: null, telefono: null, correo: null, especial: false });
      return true;
    }
    // J, G y P llevan siempre su dígito verificador: sin él, el último dígito se leería como verificador y saldría otro RIF.
    const sinDigito = (s.pref === 'J' || s.pref === 'G' || s.pref === 'P') && !/^\d{6,9}-\d$/.test(s.num);
    const rif = sinDigito ? null : se(`${s.pref}-${s.num}`);
    if (!rif) {
      if (opc.auto) return false;
      setErr(s.pref === 'V' || s.pref === 'E'
        ? 'Escribe la cédula sin letras, por ejemplo 12345678; o el RIF con su dígito final, por ejemplo 12345678-9.'
        : 'Escribe el RIF con su dígito verificador, por ejemplo 40123456-7.');
      return false;
    }
    if (rif === issuerRif) { setErr('No puedes facturarte a ti mismo: escribe el RIF de tu cliente.'); return false; }
    const clave = `${s.pref}-${s.num}`, vigente = () => clave === `${st.current.pref}-${st.current.num}`;
    setErr(null); setNf(null); setBusy(true);
    try { const r = await _e(rif); if (!vigente()) return false; setRx(r); return true; }
    catch (e) {
      if (!vigente()) return false;
      if (e instanceof ue && e.status === 404) { setNf(rif); return false; }
      setErr(e instanceof a ? e.message : 'No se pudo buscar el contribuyente.');
      return false;
    } finally { setBusy(false); }
  };

  (0, q.useEffect)(() => {
    window.__sntClienteAnterior = null;
    if (window.__sntFocoCliente) {
      window.__sntFocoCliente = false;
      setTimeout(() => {
        const el = document.getElementById('inv-cliente-num');
        if (!el) return;
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => { el.focus({ preventScroll: true }); el.select(); }, 350);
      }, 120);
    }
    window.__sntCli = {
      listo: () => { const s = st.current; return s.kind === 'PERSONALIZADA' && (s.num.trim() !== '' || !!(s.rx && !I(s.rx))); },
      buscar,
    };
    const falta = () => {
      setErr('Escribe la cédula o el RIF de tu cliente.');
      const el = document.getElementById('inv-cliente-num');
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => el?.focus({ preventScroll: true }), 350);
    };
    window.addEventListener('snt-falta-cliente', falta);
    return () => { window.removeEventListener('snt-falta-cliente', falta); delete window.__sntCli; };
  }, []);

  const completo = (pf, n2) => ((pf === 'V' || pf === 'E') ? /^\d{6,9}(-\d)?$/.test(n2) : /^\d{6,9}-\d$/.test(n2));
  (0, q.useEffect)(() => {
    if (saltarAuto.current) { saltarAuto.current = false; return; }
    if (kind !== 'PERSONALIZADA' || !completo(pref, num)) return;
    const id = setTimeout(() => buscar({ auto: true }), 700);
    return () => clearTimeout(id);
  }, [pref, num, kind]);

  const limpiar = () => { setErr(null); setNf(null); setNombre(''); };
  const cambiarTipo = t => { setKind(t); limpiar(); setNum(''); if (t === 'GENERAL') setRx(be); else setRx(null); };
  const onNum = v => {
    let s = v.toUpperCase().replace(/\s/g, '');
    const m = s.match(/^([VEJGP])-?(.*)$/);
    if (m) { setPref(m[1]); s = m[2]; }
    setNum(s.replace(/[^0-9-]/g, '').slice(0, 11));
    limpiar(); setRx(null); // cambió el dato: hay que volver a buscar
  };

  return (0, J.jsx)(K, {
    title: 'Cliente',
    subtitle: 'Elige si el documento sale a nombre de un cliente general o con los datos de tu cliente.',
    children: (0, J.jsxs)(m, {
      spacing: 2,
      children: [
        (0, J.jsx)(f, { sx: busy ? { pointerEvents: 'none', opacity: 0.6 } : void 0, 'aria-disabled': busy || void 0, children: (0, J.jsx)(rn, { value: kind, onChange: cambiarTipo }) }),
        kind === 'GENERAL' && (0, J.jsxs)(f, {
          role: 'note', sx: { p: '12px 16px', borderRadius: '12px', bgcolor: s[50], border: `1px solid ${s[200]}`, fontSize: 14 },
          children: ['Sale a nombre de ', (0, J.jsx)('strong', { children: 'Cliente' }), ', sin cédula ni RIF del comprador.'],
        }),
        kind === 'PERSONALIZADA' && (0, J.jsxs)(m, {
          spacing: 1.5,
          children: [
            (0, J.jsxs)(f, {
              component: 'form', onSubmit: ev => { ev.preventDefault(); window.__sntNext?.(); },
              sx: { display: 'flex', gap: 1.5, alignItems: 'flex-start', flexWrap: 'wrap' },
              children: [
                (0, J.jsx)(h, {
                  select: !0, size: 'small', label: 'Tipo', value: pref, 'data-testid': 'cliente-prefijo', disabled: busy,
                  onChange: ev => { setPref(ev.target.value); limpiar(); setRx(null); },
                  slotProps: { select: { renderValue: v => v, MenuProps: { slotProps: { paper: { sx: { minWidth: 280 } } } } } },
                  sx: { width: 96 },
                  children: INV_PREFIJOS.map(o => (0, J.jsx)(y, {
                    value: o.v,
                    children: `${o.v} - ${o.nombre}`,
                  }, o.v)),
                }),
                (0, J.jsx)(h, {
                  id: 'inv-cliente-num', size: 'small', label: 'Cédula o RIF del cliente', value: num, disabled: busy, onChange: ev => onNum(ev.target.value), error: !!err, onBlur: () => { if (completo(st.current.pref, st.current.num)) buscar({ auto: true }); },
                  placeholder: pref === 'V' || pref === 'E' ? 'Ej.: 12345678' : 'Ej.: 40123456-7',
                  slotProps: { htmlInput: { inputMode: 'numeric', maxLength: 11, autoComplete: 'off', 'aria-label': 'Número de cédula o RIF del cliente' } },
                  sx: { flex: '1 1 220px', maxWidth: 320 },
                }),
                (0, J.jsx)(n, {
                  type: 'button', variant: 'contained', color: 'secondary', 'data-testid': 'cliente-consultar', onClick: () => buscar({ consultar: true }),
                  disabled: busy || num.trim() === '', sx: { minWidth: 132, height: 40 },
                  startIcon: busy ? (0, J.jsx)(p, { size: 16, color: 'inherit' }) : void 0,
                  children: busy ? 'Consultando…' : 'Consultar',
                }),
              ],
            }),
            busy && (0, J.jsxs)(f, { role: 'status', sx: { display: 'flex', alignItems: 'center', gap: 1, fontSize: 13, color: 'text.secondary' }, children: [(0, J.jsx)(p, { size: 18, color: 'inherit' }), 'Consultando los datos de tu cliente en el SENIAT… si tu internet está lento puede tardar unos segundos.'] }),
            rx && !I(rx) && (0, J.jsxs)(f, {
              'data-testid': 'cliente-encontrado', role: 'status',
              sx: { display: 'flex', gap: '10px', alignItems: 'center', p: '10px 14px', borderRadius: '12px', bgcolor: L.successBg, border: `1px solid ${L.successBorder}` },
              children: [
                (0, J.jsx)(Ve, { sx: { fontSize: 20, color: L.success } }),
                (0, J.jsxs)(f, { sx: { minWidth: 0 }, children: [
                  (0, J.jsx)(f, { sx: { fontSize: 14, fontWeight: 700, color: s[900], overflowWrap: 'anywhere' }, children: rx.nombre }),
                  (0, J.jsx)(f, { sx: { fontSize: 12, color: 'text.secondary' }, children: `RIF / Cédula: ${rx.rif}` }),
                ] }),
              ],
            }),
            err && (0, J.jsx)(t, { severity: 'error', children: err }),
            nf && (0, J.jsxs)(m, {
              spacing: 1.5,
              children: [
                (0, J.jsxs)(t, { severity: 'info', children: ['No pudimos consultar los datos del RIF ', (0, J.jsx)('strong', { children: nf }), '. Escribe el nombre o la razón social de tu cliente y pulsa «Continuar».'] }),
                (0, J.jsx)(h, { size: 'small', label: 'Nombre completo o razón social del cliente', value: nombre, onChange: ev => setNombre(ev.target.value), sx: { width: { xs: '100%', sm: 380 } } }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}

// Paso 2: a quién se factura, con «Cambiar» (vuelve al paso 1 con el dato escrito).
function InvClienteResumen({ receiver: rx, onChange, onCambiar }) {
  if (!rx) return null;
  const gen = I(rx);
  const falta = !gen && ct(rx) ? W(rx) : null;
  return (0, J.jsxs)(f, {
    'data-testid': 'cliente-resumen',
    sx: { p: '14px 16px', borderRadius: '12px', border: `1px solid ${s[200]}`, bgcolor: 'common.white' },
    children: [
      (0, J.jsxs)(f, { sx: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 2 }, children: [
        (0, J.jsxs)(f, { sx: { flex: '1 1 240px', minWidth: 0 }, children: [
          (0, J.jsx)(f, { sx: { fontSize: 12, color: 'text.secondary' }, children: 'Estás facturando a' }),
          (0, J.jsx)(f, { sx: { fontSize: 16, fontWeight: 700, color: s[900], overflowWrap: 'anywhere' }, children: gen ? 'Cliente (sin cédula ni RIF)' : rx.nombre }),
          !gen && (0, J.jsx)(f, { sx: { fontSize: 13, color: 'text.secondary' }, children: `RIF / Cédula: ${rx.rif}` }),
        ] }),
        (0, J.jsx)(n, { variant: 'outlined', color: 'secondary', size: 'small', onClick: onCambiar, children: 'Cambiar' }),
      ] }),
      !gen && ct(rx) && (0, J.jsx)(h, {
        label: 'Domicilio fiscal', required: !0, fullWidth: !0, value: rx.domicilio ?? '', sx: { mt: 2 },
        onChange: ev => onChange({ ...rx, domicilio: ev.target.value }), error: !!falta,
        helperText: falta ?? 'Tu cliente es persona jurídica: su domicilio fiscal sale en la factura. Corrígelo si hace falta.',
        slotProps: { htmlInput: { maxLength: 250 } },
      }),
    ],
  });
}

const invClienteIncompleto = rx => !!rx && !I(rx) && ct(rx) && !!W(rx);

// Ítems incompletos: cuáles y qué les falta (para marcarlos en rojo, listarlos y llevar al primero).
function invFaltas(items) {
  const set = new Set(), lista = [], porItem = [];
  items.forEach((it, i) => {
    const n = i + 1, falta = [];
    if (!it.descripcion.trim()) { set.add(`${it.key}:desc`); lista.push({ n, key: it.key, campo: 'desc' }); falta.push('descripción'); }
    if (!(Xe(it) > 0)) { set.add(`${it.key}:cant`); lista.push({ n, key: it.key, campo: 'cant' }); falta.push('cantidad'); }
    if (!($e(it) > 0)) { set.add(`${it.key}:precio`); lista.push({ n, key: it.key, campo: 'precio' }); falta.push('precio'); }
    if (falta.length) porItem.push(`Ítem ${n}: ${falta.join(' y ')}`);
  });
  return { set, lista, porItem };
}

function invMensajeFaltas(items, rx) {
  const { porItem } = invFaltas(items);
  if (porItem.length) return `Te falta completar: ${porItem.join(' · ')}.`;
  if (invClienteIncompleto(rx)) return 'Te falta el domicilio fiscal de tu cliente.';
  return 'Revisa los datos marcados en rojo.';
}

// Lleva al primer campo que falta: scroll suave hasta él y foco.
function invIrAlFalta(paso, M) {
  setTimeout(() => {
    let el = null;
    if (paso === 0) {
      if (!M.lugarEmision.trim()) el = document.querySelector('input[aria-invalid="true"]');
      else { window.dispatchEvent(new Event('snt-falta-cliente')); return; }
    } else if (paso === 1) {
      const fa = invFaltas(M.items).lista[0];
      if (fa?.campo === 'cant') el = document.getElementById(`item-${fa.key}-cantidad`);
      else if (fa?.campo === 'precio') el = document.querySelector(`input[aria-label^="Precio unitario del ítem ${fa.n}"]`);
      else if (fa) {
        const lab = [...document.querySelectorAll('label')].find(l => l.textContent.trim().startsWith(`Ítem ${fa.n} · Descripción`));
        el = lab ? document.getElementById(lab.htmlFor) : null;
      } else el = document.querySelector('input[aria-invalid="true"],textarea[aria-invalid="true"]');
    }
    if (!el) return;
    (el.closest('.MuiFormControl-root') ?? el).scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => el.focus({ preventScroll: true }), 350);
  }, 80);
}

/* ---------- Borrador de factura (reunión 16/12) ----------
 * «Guardar como borrador» (barra inferior, a la izquierda de «Continuar / Cobrar») guarda lo escrito en ESTE navegador (localStorage, por RIF).
 * No es un documento: no tiene número, no se firma ni va al servidor. Al volver a «Nueva factura» con el formulario vacío se ofrece recuperarlo.
 * Se borra solo al firmar la factura (onConfirmed) o con «Descartar». */
const invBorClave = () => 'snt.inv.borrador.v1.' + (window.__sntInv?.rifCuenta?.() || 'sin-rif');
const invBorLeer = () => { try { return JSON.parse(localStorage.getItem(invBorClave()) || 'null'); } catch { return null; } };
let invBorTimer = 0;
const invBorAvisar = msg => { window.__sntBorMsg = msg; window.dispatchEvent(new Event('snt-borrador')); clearTimeout(invBorTimer); invBorTimer = setTimeout(() => { window.__sntBorMsg = null; window.dispatchEvent(new Event('snt-borrador')); }, 7000); };
const invBorVacio = d => !d || (d.items ?? []).every(i => !String(i.descripcion ?? '').trim() && !String(i.precio ?? '').trim() && !String(i.precioDivisa ?? '').trim()) && !d.receptor;
const invBorFecha = iso => { try { return new Date(iso).toLocaleString('es-VE', { dateStyle: 'short', timeStyle: 'short' }); } catch { return ''; } };
function invGuardarBorrador(draft, paso) {
  if (invBorVacio(draft)) { invBorAvisar({ tipo: 'warning', texto: 'Todavía no hay nada que guardar: escribe algún ítem o elige al cliente.' }); return; }
  try {
    localStorage.setItem(invBorClave(), JSON.stringify({ draft, paso, guardadoEn: new Date().toISOString() }));
    invBorAvisar({ tipo: 'success', texto: 'Borrador guardado en este navegador. Lo recuperas al volver a «Nueva factura».' });
  } catch { invBorAvisar({ tipo: 'warning', texto: 'No se pudo guardar el borrador (el navegador no tiene espacio).' }); }
}
window.__sntBorrador = { borrar() { try { localStorage.removeItem(invBorClave()); } catch {} window.__sntBorMsg = null; window.dispatchEvent(new Event('snt-borrador')); } };
function InvBorrador({ draft, setDraft }) {
  const [, bump] = (0, q.useReducer)(x => x + 1, 0);
  (0, q.useEffect)(() => { window.__sntBorMsg = null; const h = () => bump(); window.addEventListener('snt-borrador', h); return () => window.removeEventListener('snt-borrador', h); }, []);
  const msg = window.__sntBorMsg, guardado = invBorLeer();
  const caja = (tono, hijos) => (0, J.jsx)(f, { 'data-testid': 'borrador-aviso', role: 'status', sx: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1, mb: 2, p: '8px 14px', borderRadius: '12px', fontSize: 13, border: '1px solid ' + (tono === 'warning' ? '#F2C94C' : c[200]), bgcolor: tono === 'warning' ? '#FFF8E1' : c[50], color: s[900] }, children: hijos });
  const descartar = (0, J.jsx)(n, { size: 'small', variant: 'text', color: 'secondary', 'data-testid': 'borrador-descartar', onClick: () => window.__sntBorrador.borrar(), children: 'Descartar borrador' });
  // El aviso flota junto a la barra inferior (donde está el botón): arriba de la página se perdía al estar desplazada.
  if (msg) return (0, J.jsx)(f, { 'data-testid': 'borrador-aviso', role: 'status', 'aria-live': 'polite', sx: { position: 'fixed', left: '50%', bottom: 88, transform: 'translateX(-50%)', zIndex: 2000, maxWidth: 'min(92vw, 560px)', display: 'flex', alignItems: 'center', gap: 1.5, p: '10px 16px', borderRadius: '12px', fontSize: 14, color: s[900], boxShadow: '0 8px 24px rgba(0,0,0,.2)', bgcolor: msg.tipo === 'warning' ? '#FFF8E1' : '#E8F5EC', border: '1px solid ' + (msg.tipo === 'warning' ? '#F2C94C' : '#7BC48F') }, children: [(0, J.jsx)(f, { key: 't', children: msg.texto }), msg.tipo === 'success' && descartar] });
  if (guardado && invBorVacio(draft)) {
    return caja('info', [
      (0, J.jsxs)(f, { key: 't', sx: { flex: 1 }, children: ['Tienes un borrador guardado el ', (0, J.jsx)('strong', { children: invBorFecha(guardado.guardadoEn) })] }),
      (0, J.jsx)(n, { key: 'r', size: 'small', variant: 'contained', color: 'secondary', 'data-testid': 'borrador-recuperar', onClick: () => { setDraft(() => guardado.draft); window.__sntBorMsg = null; bump(); }, children: 'Recuperar' }),
      descartar,
    ]);
  }
  return null;
}

function fn({mode:e=`invoice`,editId:r}){let a=ie(),c=re(),l=e===`proforma`,{user:u,rif:d,accountName:p,status:h,error:_,reload:y}=Ie(),b=Te(),{run:x}=b,S=Te(),{run:C}=S,{error:w,loading:T,run:E,reset:D}=De({loadingTitle:l?`Guardando la proforma`:`Preparando la firma`}),O=l?cn:sn,[k]=(0,q.useState)(()=>dn(c.state,O.length-1)),[A,j]=(0,q.useState)(k.step),[M,N]=(0,q.useState)(window.__sntInv?.aplicarDespacho?.(k.draft)??k.draft),[P,ee]=(0,q.useState)(!1),[te,ne]=(0,q.useState)(!1),[F,se]=(0,q.useState)(null),[ue,I]=(0,q.useState)(!1),[me,_e]=(0,q.useState)(r??k.source?.id??null),[ye,be]=(0,q.useState)(k.source),[xe,we]=(0,q.useState)(!1),R=(0,q.useRef)(null),z=(0,q.useRef)(null),Oe=e=>(z.current?.content!==e&&(z.current={content:e,key:ae()}),z.current.key),B=h?.module.certificado.estado===`ACTIVO`,Ve=ce&&!le?h?.module.certificado.bloqueadoHasta:null,V=ze(Ve),H=on(),{reload:He}=H,U=H.rate?.tasa??null,Ue=Ce(M.pago.formaPago)&&U===null,We=e=>mt(e,He);(0,q.useEffect)(()=>{d&&u&&x(()=>un(d,u))},[d,u,x]),(0,q.useEffect)(()=>{r&&C(()=>Se(r))},[r,C]);let W=S.data;if(W&&!xe){let e=tt(W);we(!0),be({id:W.id,numero:W.numero,draftKey:JSON.stringify(e)}),N(e)}let G=(0,q.useMemo)(()=>it(M,U),[M,U]),qe=e=>{j(e),ne(!1),D(),je()},Ye=(e,t)=>N(n=>({...n,items:n.items.map(n=>n.key===e?{...n,...t}:n)})),at=()=>N(e=>({...e,items:[...e.items,Qe(lt(e.items))]})),st=e=>N(t=>({...t,items:e(t.items)})),ct=e=>N(t=>({...t,items:t.items.filter(t=>t.key!==e)})),ut=e=>N(t=>({...t,pago:{...t.pago,...e}})),K=b.data,pt=async()=>{if(!K||T)return;let e=ye;if(e){let t=JSON.stringify(M),n=await E(async()=>(t!==e.draftKey&&(await We(()=>ge(e.id,Ze(M,K,U))),be({...e,draftKey:t})),he(e.id,K.rif)));n.ok&&(I(!1),se(n.data));return}let t=rt(M,K,U),n=JSON.stringify(t),r=R.current?.key===n?R.current.id:void 0,i=await E(()=>We(()=>ve(t,{proformaId:r,idempotencyKey:r?void 0:Oe(n)})));if(i.ok){let e=i.data.contrato;R.current=e?.tipo===`CONVERSION`?{key:n,id:e.proformaId}:null,I(!1),se(i.data)}},ht=async()=>{let e=Ze(M,K,U),t=await We(()=>me?ge(me,e):fe(e,Oe(JSON.stringify(e))));return _e(t.id),be({id:t.id,numero:t.numero,draftKey:JSON.stringify(M)}),t},_t=async()=>{if(T)return;let e=await E(ht);e.ok&&a(Le(e.data.id))},yt=(e,t)=>a(e,{state:{draft:M,step:t,proforma:ye??void 0}}),bt=W?.numero??k.source?.numero,xt=l?bt?`Editar la proforma Nº ${bt}`:`Nueva proforma`:k.source?.numero?`Factura desde la proforma Nº ${k.source.numero}`:`Nueva factura`,Y=(0,J.jsx)(g,{eyebrow:`Facturación electrónica`,title:xt,subtitle:d?`${p} · ${d}`:void 0,maxWidth:o.wide,children:B&&K&&(0,J.jsx)(f,{sx:{maxWidth:640,mx:`auto`,mt:1},children:(0,J.jsx)(Pe,{steps:O,current:A,onStepClick:e=>e<A&&qe(e)})})}),St=_??b.error??S.error;if(St||!h||B&&!K||r&&!W)return(0,J.jsxs)(f,{children:[Y,(0,J.jsx)(f,{sx:{maxWidth:o.wide,mx:`auto`,px:{xs:2,sm:4},py:3},children:St?(0,J.jsx)(i,{message:St,onRetry:S.error&&r?()=>C(()=>Se(r)):y}):(0,J.jsx)(Me,{label:`Cargando`,cards:2,lines:4})})]});if(!B||!K)return(0,J.jsxs)(f,{children:[Y,(0,J.jsx)(f,{sx:{maxWidth:o.medium,mx:`auto`,px:{xs:2,sm:4},py:3},children:(0,J.jsxs)(t,{severity:`warning`,action:(0,J.jsx)(n,{color:`inherit`,size:`small`,onClick:()=>a(`/invoicing/certificate`),children:`Ir al certificado`}),children:[(0,J.jsx)(`strong`,{children:`Necesitas un certificado de facturación activo.`}),` Con él se firma cada `,l?`proforma`:`factura`,`. Solicítalo desde`,oe===`portal`?``:`la app SENIAT en `,`«Certificado de facturación».`]})})]});if(W&&(W.tipo!==`PROFORMA`||W.firma||W.estado!==`PROFORMA_VIGENTE`))return(0,J.jsxs)(f,{children:[Y,(0,J.jsx)(f,{sx:{maxWidth:o.medium,mx:`auto`,px:{xs:2,sm:4},py:3},children:(0,J.jsx)(t,{severity:`warning`,action:(0,J.jsx)(n,{color:`inherit`,size:`small`,onClick:()=>a(Re(`issued`,W.id)),children:`Ver la proforma`}),children:`Solo se edita una proforma guardada sin enviar: una vez firmada o convertida en factura ya no cambia.`})})]});let X=M.receptor,Z=Ge(K),Tt=ot(M,U),Et=[(Je(M)||!!window.__sntCli?.listo()&&M.lugarEmision.trim()!==``)&&!Z,et(M)&&!invClienteIncompleto(X),P&&Tt][A],Dt=!l&&A===ln,kt=()=>{if(!Et){ne(!0),invIrAlFalta(A,M);return}if(A===0&&!Je(M)&&window.__sntCli){window.__sntCli.buscar().then(ok=>ok&&qe(1));return}if(Dt){D(),I(!0);return}if(A===$){_t();return}qe(A+1)},At=(window.__sntNext=kt,0)||A===$?`Guardar la proforma`:Dt?`Cobrar ${pe(G.totalNeto??G.total)}`:`Continuar`,jt=(0,J.jsxs)(f,{sx:{display:`flex`,flexWrap:`wrap`,gap:1.5,alignItems:`center`,justifyContent:`space-between`,p:`16px 20px`,borderRadius:`16px`,border:`1px dashed ${s[300]}`,bgcolor:`common.white`},children:[(0,J.jsxs)(f,{sx:{minWidth:0,flex:`1 1 320px`},children:[(0,J.jsx)(f,{sx:{fontSize:15,fontWeight:600,color:s[900]},children:l?`¿Ya se concretó la operación?`:`¿Todavía no es momento de facturar?`}),(0,J.jsx)(f,{sx:{fontSize:13,color:`text.secondary`,mt:`2px`},children:l?`Emite la factura con estos mismos datos: se firma y recibe su número de control.`:`Crea una proforma en lugar de la factura: no tiene valor fiscal ni número de control, queda guardada y la conviertes en factura cuando se concrete.`})]}),(0,J.jsx)(n,{variant:`outlined`,color:`secondary`,size:`small`,onClick:()=>l?yt(Ne,ln):yt(Ae,$),children:l?`Emitir como factura`:`Hacer una proforma`})]});return(0,J.jsxs)(f,{sx:{display:`flex`,flexDirection:`column`,minHeight:`100%`},children:[Y,(0,J.jsxs)(f,{sx:{width:`100%`,maxWidth:o.wide,mx:`auto`,px:{xs:2,sm:4},py:3,flex:1},children:[(0,J.jsx)(InvBannerDespacho,{}),!l&&(0,J.jsx)(InvBorrador,{draft:M,setDraft:N}),(0,J.jsx)(InvAjustesRapidos,{issuerRif:K.rif}),A===0&&(0,J.jsxs)(m,{spacing:2.5,children:[l&&(0,J.jsxs)(t,{severity:`info`,children:[(0,J.jsx)(`strong`,{children:`Una proforma no es una factura.`}),` Es el documento previo a la factura: tu cliente la aprueba o paga por adelantado. No lleva número de control, no tiene valor fiscal ni genera retención del IVA. Se guarda y la conviertes en factura cuando se concrete la operación.`]}),Z&&(0,J.jsxs)(t,{severity:`error`,children:[(0,J.jsx)(`strong`,{children:`Falta tu domicilio fiscal.`}),` Sin domicilio fiscal no se puede facturar. Actualízalo en tu RIF y vuelve a intentarlo.`]}),(0,J.jsx)(Ot,{issuer:K,place:M.lugarEmision,onPlaceChange:e=>N(t=>({...t,lugarEmision:e})),logo:M.logo,onLogoChange:e=>N(t=>({...t,logo:e}))}),(0,J.jsx)(InvEmisorTipo,{onChange:()=>N(t=>({...t}))}),(0,J.jsx)(InvCliente,{receiver:X,issuerRif:K.rif,onReceiverChange:e=>N(t=>({...t,receptor:e}))})]}),A===1&&(0,J.jsxs)(f,{sx:{display:`grid`,gridTemplateColumns:{xs:`1fr`,md:`minmax(0, 1fr) 300px`},gap:2.5,alignItems:`start`},children:[(0,J.jsxs)(m,{spacing:2.5,children:[X&&(0,J.jsx)(InvClienteResumen,{receiver:X,onChange:e=>N(t=>({...t,receptor:e})),onCambiar:()=>{window.__sntClienteAnterior=X.rif;window.__sntFocoCliente=!0;N(t=>({...t,receptor:null}));qe(0)}}),(0,J.jsx)(en,{items:M.items,onChange:Ye,onAdd:at,onRemove:ct,onItemsChange:st,promociones:M.promociones??[],onPromocionesChange:e=>N(t=>({...t,promociones:e(t.promociones??[])})),moneda:M.moneda,onMonedaChange:e=>N(t=>window.__sntInv.cambiarMoneda(t,e)),faltas:te?invFaltas(M.items).set:null}),te&&(0,J.jsx)(t,{severity:`error`,children:invMensajeFaltas(M.items,X)}),!l&&jt]}),(0,J.jsx)(f,{sx:{position:{md:`sticky`},top:{md:16}},children:(0,J.jsx)(ft,{moneda:M.moneda,items:M.items,totals:G,totalLabel:l?`Total estimado a pagar`:void 0})})]}),l&&A===$&&X&&(0,J.jsxs)(f,{sx:{display:`grid`,gridTemplateColumns:{xs:`1fr`,md:`minmax(0, 1fr) 300px`},gap:2.5,alignItems:`start`},children:[(0,J.jsxs)(m,{spacing:2.5,sx:{minWidth:0},children:[(0,J.jsxs)(t,{severity:`info`,children:[(0,J.jsx)(`strong`,{children:`Revisa antes de guardar.`}),` La proforma queda guardada, sin firma ni número de control. Cuando se concrete la operación, la conviertes en factura y ahí la firmas con tu certificado.`]}),(0,J.jsx)(Ct,{payment:M.pago,onChange:ut,rate:H.rate,rateUnavailable:H.unavailable,rateError:H.error,showErrors:te,proforma:!0,total:G.total}),(0,J.jsx)(gt,{promotions:window.__sntInv?.payload({},M).promociones??[],formal:!!window.__sntInv?.formal(),currencyRef:window.__sntInv&&window.__sntInv.moneda(M)!==`BS`?{codigo:window.__sntInv.moneda(M)}:null,kind:`PROFORMA`,validityDays:M.pago.vigenciaDias??15,number:bt??void 0,issuer:K,receiver:X,place:M.lugarEmision.trim(),paymentForm:M.pago.formaPago,paymentMethod:de[M.pago.formaPago][0],paymentCondition:M.pago.condicionPago,creditDays:Number(M.pago.diasCredito),bcvRate:U,foreignAmount:M.pago.formaPago===`MIXTO`?Ke(M.pago):null,lines:M.items.map(e=>({descripcion:e.descripcion.trim(),cantidad:Xe(e),precio:$e(e),alicuota:e.alicuota,monto:nt(e)})),totals:G}),jt,Ue&&!H.loading&&(0,J.jsxs)(t,{severity:`warning`,children:[`Hoy no hay tasa BCV publicada: por ahora solo puedes facturar en bolívares.`,` Cambia la forma de pago a bolívares.`]}),w&&(0,J.jsx)(t,{severity:`error`,children:w})]}),(0,J.jsx)(f,{sx:{position:{md:`sticky`},top:{md:16}},children:(0,J.jsx)(ft,{moneda:M.moneda,items:M.items,totals:G,totalLabel:`Total estimado a pagar`})})]})]}),(0,J.jsxs)(f,{sx:{position:`sticky`,bottom:0,zIndex:e=>e.zIndex.appBar},children:[A===$&&(0,J.jsx)(f,{sx:{display:`flex`,flexWrap:`wrap`,gap:1.5,justifyContent:`flex-end`,alignItems:`center`,px:3,pt:1,bgcolor:`background.paper`,borderTop:`1px solid ${L.border}`},children:(0,J.jsx)(v,{control:(0,J.jsx)(Be,{checked:P,onChange:e=>ee(e.target.checked)}),label:`Confirmo que los datos son correctos`})}),(0,J.jsx)(ke,{onBack:A===0?()=>a(r?Re(`issued`,r):`/dashboard`):()=>qe(A-1),backLabel:A===0?`Cancelar`:`Atrás`,onSave:l||A===0?void 0:()=>invGuardarBorrador(M,A),saveLabel:`Guardar como borrador`,onContinue:kt,continueLabel:At,continueDisabled:A===0&&!Et||A===$&&(!P||T)})]}),ue&&(0,J.jsx)(wt,{moneda:M.moneda,items:M.items,totals:G,payment:M.pago,onPaymentChange:ut,rate:H.rate,rateUnavailable:H.unavailable,rateError:H.error,receiverName:X?.nombre??``,blocked:!Tt||!!V,busy:T,error:w,notice:(0,J.jsxs)(J.Fragment,{children:[V&&(0,J.jsx)(dt,{until:V,meanwhile:`Mientras tanto puedes hacer una proforma con estos datos y convertirla después.`}),Ue&&!H.loading&&(0,J.jsxs)(t,{severity:`warning`,children:[`Hoy no hay tasa BCV publicada: por ahora solo puedes facturar en bolívares.`,` Cambia la forma de pago a bolívares.`]})]}),onSign:pt,onClose:()=>{D(),I(!1)}}),F&&(0,J.jsx)(vt,{signature:F,lockedUntil:Ve,onClose:()=>se(null),onConfirmed:e=>{window.__sntDesdeDespacho?.alFirmar?.(e);if(!l)window.__sntBorrador?.borrar();if(!l){let e=zt(M.items);Promise.resolve().then(()=>Ee(e)).catch(()=>void 0)}a(l?Re(`issued`,e):Fe(e))}})]})}export{fn as t};