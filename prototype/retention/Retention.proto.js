/* =============================================================================
 * PROTOTIPO · Comprobantes de Retención (IVA e ISLR)
 *
 * - Retención de IVA (Prov. SNAT/2015/0049): solo la emiten los contribuyentes ESPECIALES (agentes de retención).
 *   Número de 14 dígitos AAAAMMSSSSSSSS; retiene el 75 % o el 100 % del IVA; se entrega dentro de los primeros 2 días hábiles
 *   de la quincena siguiente a aquella en que se practicó la retención.
 * - Retención de ISLR (Decreto 1.808): base sujeta × % − sustraendo (solo persona natural residente al 1 % o 3 %).
 *
 * Los criterios, campos y fórmulas vienen del texto que pasó el usuario; NO están cotejados con la Gaceta Oficial
 * (ver CUMPLIMIENTO-NOTAS.md). Los comprobantes se guardan solo en este navegador (localStorage): es un prototipo.
 *
 * Se concatena detrás de Dispatch.proto.js dentro de DocumentsRoute-D1lkfvub.js y usa las mismas variables del chunk
 * (ncEl, Y, p, g, t, n, y, E, T, en, h, i, b, o, c, l, J, xn, xt, te, k, Tt, Mt). Ruta: /invoicing/received?retencion=…
 * ========================================================================== */

const RT_KEY = `snt.retenciones.v1`;
const rtCargar = () => { try { return JSON.parse(localStorage.getItem(RT_KEY) || `[]`); } catch { return []; } };
const rtGuardar = lista => { try { localStorage.setItem(RT_KEY, JSON.stringify(lista)); } catch {} };
const rtR2 = x => Math.round((Number(x) || 0) * 100 + Math.sign(Number(x) || 0) * 1e-9) / 100;
const rtNum = v => { const s = String(v ?? ``).trim(); if (!s) return 0; const n2 = Number(s.replace(/\./g, ``).replace(`,`, `.`)); return Number.isFinite(n2) ? n2 : 0; };
const rtFmt = x => (Number(x) || 0).toLocaleString(`es-VE`, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const rtMonto = s => s.replace(/[^\d,]/g, ``).replace(/,(?=.*,)/g, ``);
const rtFecha = iso => { const m = String(iso ?? ``).match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? `${m[3]}/${m[2]}/${m[1]}` : `—`; };
const rtHoy = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, `0`)}-${String(d.getDate()).padStart(2, `0`)}`; };
const rtUrl = q => `/invoicing/received?${new URLSearchParams({ retencion: `lista`, ...q }).toString()}`;
const rtRif = /^[VEJGPC]-?\d{6,9}(-?\d)?$/i;

const RT_TIPOS = {
  IVA: { label: `Retención de IVA`, base: `Prov. SNAT/2015/0049`, titulo: `COMPROBANTE DE RETENCIÓN DEL IMPUESTO AL VALOR AGREGADO` },
  ISLR: { label: `Retención de ISLR`, base: `Decreto 1.808`, titulo: `COMPROBANTE DE RETENCIÓN DEL IMPUESTO SOBRE LA RENTA` },
};
const RT_ALICUOTAS = [{ v: `16`, label: `16 %`, rate: 0.16 }, { v: `8`, label: `8 %`, rate: 0.08 }, { v: `31`, label: `16 % + 15 %`, rate: 0.31 }, { v: `0`, label: `Exento`, rate: 0 }];
const RT_TRANSACCIONES = [[`01`, `Registro`], [`02`, `Complemento`], [`03`, `Anulación`], [`04`, `Ajuste`]];
const RT_CONCEPTOS = [[`053`, `Honorarios profesionales`], [`055`, `Servicios de contratistas`], [`071`, `Fletes`], [`OTRO`, `Otro concepto del Decreto 1.808`]];
const RT_PERSONAS = [[`PNR`, `Persona natural residente`], [`PNNR`, `Persona natural no residente`], [`PJD`, `Persona jurídica domiciliada`], [`PJND`, `Persona jurídica no domiciliada`]];
const RT_PCT_ISLR = [1, 2, 3, 5];

/* ---------- cálculo (puro) ---------- */
function rtCalcIva(l, pct) {
  const sg = l.tipoDoc === `NC` ? -1 : 1;
  const base = rtNum(l.base), sin = rtNum(l.sinDerecho);
  const rate = (RT_ALICUOTAS.find(a => a.v === l.alicuota) ?? RT_ALICUOTAS[0]).rate;
  const iva = rtR2(base * rate);
  return { base: sg * base, sinDerecho: sg * sin, iva: sg * iva, total: sg * rtR2(base + iva + sin), retenido: sg * rtR2(iva * pct / 100) };
}
function rtCalcIslr(l, persona, ut) {
  const base = rtNum(l.base), pct = Number(l.pct) || 0;
  const bruto = rtR2(base * pct / 100);
  // Sustraendo: solo persona natural residente y tarifa del 1 % o 3 % (83,3334 UT × tarifa). Por validar con Tributario.
  const sust = persona === `PNR` && (pct === 1 || pct === 3) ? rtR2(ut * 83.3334 * pct / 100) : 0;
  return { base, pct, bruto, sustraendo: sust, retenido: Math.max(0, rtR2(bruto - sust)) };
}
function rtTotales(tipo, lineas) {
  const s = k2 => rtR2(lineas.reduce((a, x) => a + (x.calc[k2] ?? 0), 0));
  return tipo === `IVA`
    ? { total: s(`total`), sinDerecho: s(`sinDerecho`), base: s(`base`), iva: s(`iva`), retenido: s(`retenido`) }
    : { base: s(`base`), bruto: s(`bruto`), sustraendo: s(`sustraendo`), retenido: s(`retenido`) };
}
// Plazo orientativo (IVA): 2 días hábiles después de terminar la quincena en que se practicó la retención. No considera feriados.
function rtPlazoIva(fechaIso) {
  const m = String(fechaIso ?? ``).match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return null;
  const y2 = +m[1], mo = +m[2] - 1, d2 = +m[3];
  const fin = new Date(y2, d2 <= 15 ? mo : mo + 1, d2 <= 15 ? 15 : 0);
  let n2 = 0;
  while (n2 < 2) { fin.setDate(fin.getDate() + 1); const w = fin.getDay(); if (w !== 0 && w !== 6) n2++; }
  return `${fin.getFullYear()}-${String(fin.getMonth() + 1).padStart(2, `0`)}-${String(fin.getDate()).padStart(2, `0`)}`;
}
function rtSiguienteNumero(tipo, fechaIso) {
  const lista = rtCargar().filter(d => d.tipo === tipo);
  const seq = lista.reduce((mx, d) => Math.max(mx, Number(String(d.numero).replace(/\D/g, ``).slice(-8)) || 0), 0) + 1;
  const [yy, mm] = fechaIso.split(`-`);
  return tipo === `IVA` ? `${yy}${mm}${String(seq).padStart(8, `0`)}` : `${yy}${mm}-${String(seq).padStart(6, `0`)}`;
}
const rtLineaVacia = tipo => (tipo === `IVA`
  ? { fecha: ``, numeroFactura: ``, numeroControl: ``, tipoDoc: `FAC`, tipoTrans: `01`, afecta: ``, base: ``, sinDerecho: ``, alicuota: `16` }
  : { fecha: ``, numeroFactura: ``, numeroControl: ``, concepto: ``, base: ``, pct: `` });

/* ---------- vista del comprobante (pantalla e impresión) ---------- */
function RtDato({ label, value }) {
  return ncEl(p, { sx: { minWidth: 0 } },
    ncEl(p, { sx: { fontSize: 11, color: `text.secondary` } }, label),
    ncEl(p, { sx: { fontSize: 13, color: c[900], overflowWrap: `anywhere` } }, value || `—`));
}
function RtDocumento({ doc }) {
  const T2 = RT_TIPOS[doc.tipo];
  const sec = title => ncEl(p, { sx: { fontSize: 11, fontWeight: 700, letterSpacing: `0.06em`, textTransform: `uppercase`, color: J.info, mb: 1 } }, title);
  const iva = doc.tipo === `IVA`;
  const cols = iva
    ? [`Nº op.`, `Fecha`, `Factura / nota`, `Nº control`, `Tipo`, `Total con IVA`, `Sin derecho a crédito`, `Base imponible`, `Alícuota`, `IVA causado`, `% ret.`, `IVA retenido`]
    : [`Fecha`, `Factura`, `Nº control`, `Concepto`, `Base sujeta`, `% ret.`, `Sustraendo`, `Impuesto retenido`];
  const filas = doc.lineas.map((x, ix) => iva
    ? [ix + 1, rtFecha(x.fecha), x.tipoDoc === `FAC` ? x.numeroFactura : `${x.tipoDoc === `NC` ? `NC` : `ND`} ${x.numeroFactura}${x.afecta ? ` (afecta ${x.afecta})` : ``}`, x.numeroControl,
      RT_TRANSACCIONES.find(tt => tt[0] === x.tipoTrans)?.join(`-`) ?? x.tipoTrans, rtFmt(x.calc.total), rtFmt(x.calc.sinDerecho), rtFmt(x.calc.base),
      (RT_ALICUOTAS.find(a => a.v === x.alicuota) ?? {}).label, rtFmt(x.calc.iva), `${doc.pct} %`, rtFmt(x.calc.retenido)]
    : [rtFecha(x.fecha), x.numeroFactura, x.numeroControl, `${x.concepto}${x.conceptoTexto ? ` · ${x.conceptoTexto}` : ``}`, rtFmt(x.calc.base), `${x.calc.pct} %`, rtFmt(x.calc.sustraendo), rtFmt(x.calc.retenido)]);
  const tot = doc.totales;
  const filaTot = iva
    ? [``, ``, ``, ``, `TOTALES`, rtFmt(tot.total), rtFmt(tot.sinDerecho), rtFmt(tot.base), ``, rtFmt(tot.iva), ``, rtFmt(tot.retenido)]
    : [``, ``, ``, `TOTALES`, rtFmt(tot.base), ``, rtFmt(tot.sustraendo), rtFmt(tot.retenido)];
  const numCol = ix => (iva ? ix >= 5 && ix !== 8 : ix >= 4);
  return ncEl(p, { component: `article`, 'aria-label': T2.titulo, 'data-testid': `rt-document`, sx: { p: { xs: 2, sm: 4 }, bgcolor: `common.white`, borderRadius: `12px`, border: `1px solid ${c[200]}`, display: `flex`, flexDirection: `column`, gap: 2.5 } },
    ncEl(p, { sx: { display: `flex`, justifyContent: `space-between`, gap: 2, flexWrap: `wrap` } },
      ncEl(p, { sx: { maxWidth: 460 } },
        ncEl(p, { sx: { fontSize: 15, fontWeight: 800, color: l[900], letterSpacing: `0.02em` } }, T2.titulo),
        ncEl(p, { sx: { fontSize: 12, color: `text.secondary` } }, T2.base)),
      ncEl(p, { sx: { textAlign: `right` } },
        ncEl(p, { sx: { fontSize: 15, fontWeight: 800, color: l[900] } }, doc.numero ? `Nº ${doc.numero}` : `Nº se asigna al emitir`),
        ncEl(p, { sx: { fontSize: 12, color: `text.secondary` } }, `Fecha de emisión: `, ncEl(`strong`, null, rtFecha(doc.fechaEmision))),
        ncEl(p, { sx: { fontSize: 12, color: `text.secondary` } }, `Período fiscal: `, ncEl(`strong`, null, doc.periodo)))),
    ncEl(p, { sx: { display: `grid`, gridTemplateColumns: { xs: `1fr`, sm: `1fr 1fr` }, gap: 2.5 } },
      ncEl(p, null, sec(`Agente de retención`), ncEl(RtDato, { label: `Nombre o razón social`, value: doc.agente.nombre }), ncEl(RtDato, { label: `RIF`, value: doc.agente.rif }), ncEl(RtDato, { label: `Domicilio fiscal`, value: doc.agente.domicilio })),
      ncEl(p, null, sec(iva ? `Sujeto retenido (proveedor)` : `Beneficiario (retenido)`), ncEl(RtDato, { label: `Nombre o razón social`, value: doc.sujeto.nombre }), ncEl(RtDato, { label: `RIF`, value: doc.sujeto.rif }),
        !iva && ncEl(RtDato, { label: `Tipo de persona`, value: RT_PERSONAS.find(pp => pp[0] === doc.sujeto.persona)?.join(` · `) }), ncEl(RtDato, { label: `Domicilio fiscal`, value: doc.sujeto.domicilio }))),
    ncEl(p, { sx: { overflowX: `auto` } },
      ncEl(p, { component: `table`, sx: { width: `100%`, minWidth: iva ? 900 : 640, borderCollapse: `collapse`, fontSize: 12, '& th': { fontSize: 10, fontWeight: 700, color: `text.secondary`, textTransform: `uppercase`, textAlign: `left`, p: `6px 8px`, borderBottom: `1px solid ${c[200]}` }, '& td': { p: `6px 8px`, borderBottom: `1px solid ${c[100]}`, verticalAlign: `top` } } },
        ncEl(`thead`, null, ncEl(`tr`, null, cols.map((cc, ix) => ncEl(`th`, { key: cc, style: numCol(ix) ? { textAlign: `right` } : undefined }, cc)))),
        ncEl(`tbody`, null,
          filas.map((fl, r) => ncEl(`tr`, { key: r }, fl.map((v, ix) => ncEl(`td`, { key: ix, style: numCol(ix) ? { textAlign: `right`, fontVariantNumeric: `tabular-nums` } : undefined }, v)))),
          ncEl(`tr`, null, filaTot.map((v, ix) => ncEl(`td`, { key: ix, style: { fontWeight: 800, borderTop: `2px solid ${c[300]}`, ...(numCol(ix) ? { textAlign: `right`, fontVariantNumeric: `tabular-nums` } : {}) } }, v)))))),
    ncEl(p, { sx: { alignSelf: `flex-end`, p: `12px 16px`, borderRadius: `12px`, bgcolor: c[50], border: `1px solid ${c[100]}`, textAlign: `right` } },
      ncEl(p, { sx: { fontSize: 12, color: `text.secondary` } }, iva ? `IVA retenido (${doc.pct} % del IVA causado)` : `Impuesto retenido`),
      ncEl(p, { sx: { fontSize: 20, fontWeight: 800, color: c[900], fontVariantNumeric: `tabular-nums` } }, `Bs. ${rtFmt(tot.retenido)}`)),
    ncEl(p, { sx: { display: `flex`, gap: 4, flexWrap: `wrap`, pt: 3 } },
      ncEl(p, { sx: { flex: `1 1 260px`, borderTop: `1px solid ${c[400]}`, pt: 0.5, fontSize: 11, color: `text.secondary` } }, `Firma y sello del agente de retención`)),
    ncEl(p, { sx: { fontSize: 11, lineHeight: `17px`, color: `text.secondary`, borderTop: `1px solid ${c[200]}`, pt: 1.5 } },
      ncEl(p, { sx: { fontWeight: 700, color: c[900] } }, doc.numero ? `COMPROBANTE DE DEMOSTRACIÓN · SIN VALIDEZ FISCAL` : `Vista previa: aún no se ha emitido`),
      ncEl(p, null, `Documento generado según ${T2.base}. Los criterios del prototipo están por validar con el Equipo Tributario.`)));
}

/* ---------- lista ---------- */
function RtAcciones({ nav, esp }) {
  return ncEl(g, { direction: `row`, sx: { gap: 1, flexWrap: `wrap` }, className: `no-print` },
    ncEl(n, { variant: `contained`, color: `secondary`, disabled: !esp, onClick: () => nav(rtUrl({ retencion: `nueva`, tipo: `IVA` })), 'data-testid': `rt-nueva-iva` }, `Retención de IVA`),
    ncEl(n, { variant: `outlined`, color: `secondary`, onClick: () => nav(rtUrl({ retencion: `nueva`, tipo: `ISLR` })), 'data-testid': `rt-nueva-islr` }, `Retención de ISLR`));
}
function rtUsaEspecial() {
  const [, bump] = (0, Y.useState)(0);
  (0, Y.useEffect)(() => { const hh = () => bump(x => x + 1); window.addEventListener(`snt-emisor-tipo`, hh); return () => window.removeEventListener(`snt-emisor-tipo`, hh); }, []);
  return !!window.__sntInv?.especial();
}
function RtLista() {
  const nav = te();
  const esp = rtUsaEspecial();
  const [lista, setLista] = (0, Y.useState)(rtCargar);
  const borrar = id => { const nueva = lista.filter(d => d.id !== id); rtGuardar(nueva); setLista(nueva); };
  return ncEl(p, null,
    ncEl(b, { eyebrow: `Facturación electrónica`, title: `Comprobantes de retención`, subtitle: `Retención de IVA (Prov. SNAT/2015/0049) y de ISLR (Decreto 1.808)`, maxWidth: o.wide, meta: ncEl(RtAcciones, { nav, esp }) }),
    ncEl(g, { spacing: 2.5, sx: { maxWidth: o.wide, mx: `auto`, px: { xs: 2, sm: 4 }, py: 3 } },
      ncEl(t, { severity: `info`, variant: `outlined` }, ncEl(`strong`, null, `Prototipo.`), ` Los comprobantes se guardan solo en este navegador y no tienen validez fiscal.`),
      !esp && ncEl(t, { severity: `warning` }, ncEl(`strong`, null, `La retención de IVA solo la emiten los contribuyentes especiales.`), ` Con tu perfil actual está deshabilitada. Cambia el perfil de demostración en el menú de tu cuenta (arriba a la derecha) para probarla.`),
      ncEl(p, { sx: { borderRadius: `16px`, border: `1px solid ${c[200]}`, bgcolor: `common.white`, overflowX: `auto` } },
        ncEl(p, { component: `table`, sx: { width: `100%`, minWidth: 720, borderCollapse: `collapse`, fontSize: 13, '& th': { fontSize: 11, fontWeight: 600, color: `text.secondary`, textAlign: `left`, px: 2, py: 1.25, borderBottom: `1px solid ${c[200]}` }, '& td': { px: 2, py: 1.25, borderBottom: `1px solid ${c[100]}`, verticalAlign: `middle` } } },
          ncEl(`thead`, null, ncEl(`tr`, null, [`Comprobante`, `Fecha`, `Período`, `Proveedor / beneficiario`, `Retenido (Bs.)`, ``].map(hd => ncEl(`th`, { key: hd }, hd)))),
          ncEl(`tbody`, null, lista.length === 0
            ? ncEl(`tr`, null, ncEl(`td`, { colSpan: 6, style: { textAlign: `center`, padding: 32, color: c[600] } }, `Aún no has emitido comprobantes de retención.`))
            : lista.map(d => ncEl(`tr`, { key: d.id, 'data-testid': `rt-row` },
              ncEl(`td`, null, ncEl(p, { sx: { fontWeight: 600, color: c[900], whiteSpace: `nowrap` } }, `Nº ${d.numero}`), ncEl(p, { sx: { fontSize: 11, color: `text.secondary` } }, RT_TIPOS[d.tipo].label)),
              ncEl(`td`, { style: { whiteSpace: `nowrap` } }, rtFecha(d.fechaEmision)), ncEl(`td`, null, d.periodo),
              ncEl(`td`, null, ncEl(p, { sx: { color: c[900] } }, d.sujeto.nombre), ncEl(p, { sx: { fontSize: 11, color: `text.secondary` } }, d.sujeto.rif)),
              ncEl(`td`, { style: { textAlign: `right`, fontVariantNumeric: `tabular-nums`, fontWeight: 700 } }, rtFmt(d.totales.retenido)),
              ncEl(`td`, { style: { textAlign: `right`, whiteSpace: `nowrap` } },
                ncEl(n, { variant: `outlined`, color: `secondary`, size: `small`, onClick: () => nav(rtUrl({ retencion: `ver`, id: d.id })) }, `Ver`),
                ncEl(n, { color: `inherit`, size: `small`, onClick: () => borrar(d.id), sx: { ml: 0.5 } }, `Borrar`)))))))));
}

/* ---------- nuevo comprobante ---------- */
function rtIrAlError() {
  setTimeout(() => {
    const el = document.querySelector(`input[aria-invalid="true"],textarea[aria-invalid="true"]`);
    if (!el) return;
    (el.closest(`.MuiFormControl-root`) ?? el).scrollIntoView({ behavior: `smooth`, block: `center` });
    setTimeout(() => el.focus({ preventScroll: true }), 350);
  }, 80);
}
const rtMeses = () => Array.from({ length: 6 }, (_, ix) => { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - ix); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, `0`)}`; });

function RtNueva({ tipo }) {
  const nav = te();
  const esp = rtUsaEspecial();
  const acc = Mt();
  const iva = tipo === `IVA`;
  const [fecha, setFecha] = (0, Y.useState)(rtHoy());
  const [periodo, setPeriodo] = (0, Y.useState)(rtHoy().slice(0, 7));
  const [agente, setAgente] = (0, Y.useState)({ nombre: ``, rif: ``, domicilio: `` });
  const [sujeto, setSujeto] = (0, Y.useState)({ rif: ``, nombre: ``, domicilio: ``, persona: `PJD` });
  const [pct, setPct] = (0, Y.useState)(75);
  const [lineas, setLineas] = (0, Y.useState)([rtLineaVacia(tipo)]);
  const [mesCompras, setMesCompras] = (0, Y.useState)(rtMeses()[0]);
  const [compras, setCompras] = (0, Y.useState)(null);
  const [cargando, setCargando] = (0, Y.useState)(false);
  const [errCompras, setErrCompras] = (0, Y.useState)(null);
  const [step, setStep] = (0, Y.useState)(0);
  const [showErrors, setShowErrors] = (0, Y.useState)(false);
  const [confirmado, setConfirmado] = (0, Y.useState)(false);
  const ut = window.__sntInv?.ut?.() ?? 43;

  // Datos del agente: nombre y RIF de la sesión; domicilio del perfil (editable por si no viene).
  (0, Y.useEffect)(() => {
    Tt();
    setAgente(a2 => ({ ...a2, nombre: a2.nombre || acc.accountName || ``, rif: a2.rif || acc.rif || `` }));
    fetch(`/api/taxpayers/profile/me`, { credentials: `include` }).then(r => (r.ok ? r.json() : null)).then(pf => {
      const ad = pf?.address; if (!ad) return;
      const dom = [ad.building, ad.roadType, ad.sector, ad.parish, ad.municipality, ad.state].filter(Boolean).join(`, `);
      setAgente(a2 => ({ ...a2, domicilio: a2.domicilio || dom }));
    }).catch(() => {});
  }, [acc.accountName, acc.rif]);

  const cargarCompras = async mes => {
    setCargando(true); setErrCompras(null); setCompras(null);
    try {
      const base = (window.__ENV__ && window.__ENV__.API_URL) || ``;
      const r = await fetch(`${base}/api/invoicing/books/purchases?periodo=${mes.replace(`-`, ``)}`, { credentials: `include` });
      if (!r.ok) throw new Error(`No se pudo consultar tu libro de compras.`);
      const d = await r.json();
      setCompras((d.renglones ?? []).filter(x => [`FAC`, `ND`, `NC`].includes(x.tipoDocumento) && !x.importacion));
    } catch (e) { setErrCompras(e.message); } finally { setCargando(false); }
  };
  const fechaIso = s => String(s ?? ``).replace(`--`, `-`).slice(0, 10);
  const agregarDeCompra = id => {
    const x = compras?.find(r => r.documentoId === id); if (!x) return;
    setSujeto(s2 => (s2.rif ? s2 : { ...s2, rif: x.rif, nombre: x.nombre }));
    const tipoDoc = x.tipoDocumento;
    const lin = {
      fecha: fechaIso(x.fecha), tipoDoc, numeroFactura: x.numeroFactura ?? x.numeroNotaCredito ?? x.numeroNotaDebito ?? ``, numeroControl: x.numeroControl ?? ``,
      tipoTrans: x.tipoTransaccion?.codigo ?? `01`, afecta: x.numeroDocumentoAfectado ?? ``, base: rtFmt(Math.abs(x.baseImponible ?? 0)),
      sinDerecho: rtFmt(Math.abs((x.sinDerechoCredito ?? 0) + (x.exentas ?? 0) + (x.exoneradas ?? 0) + (x.noSujetas ?? 0))),
      alicuota: RT_ALICUOTAS.some(a => a.v === String(x.alicuota)) ? String(x.alicuota) : `16`,
      concepto: ``, pct: ``, origen: id,
    };
    setLineas(ls => (ls.length === 1 && !ls[0].base && !ls[0].numeroFactura ? [lin] : [...ls, lin]));
  };

  const cambiarLinea = (ix, patch2) => setLineas(ls => ls.map((x, j) => (j === ix ? { ...x, ...patch2 } : x)));
  const calc = lineas.map(x => ({ ...x, calc: iva ? rtCalcIva(x, pct) : rtCalcIslr(x, sujeto.persona, ut), conceptoTexto: RT_CONCEPTOS.find(cc => cc[0] === x.concepto)?.[1] }));
  const totales = rtTotales(tipo, calc);
  const ultimaFecha = lineas.map(x => x.fecha).filter(Boolean).sort().pop();
  const plazo = iva && ultimaFecha ? rtPlazoIva(ultimaFecha) : null;
  const fueraDePlazo = !!plazo && fecha > plazo;

  const errores = {};
  if (!rtRif.test(sujeto.rif.trim())) errores.rif = `Escribe el RIF del ${iva ? `proveedor` : `beneficiario`} (ej. J-30123456-7).`;
  if (!sujeto.nombre.trim()) errores.nombre = `Escribe el nombre o la razón social.`;
  if (!agente.domicilio.trim()) errores.agDom = `Escribe tu domicilio fiscal.`;
  lineas.forEach((x, ix) => {
    if (!x.fecha) errores[`f${ix}`] = `Fecha`;
    if (!x.numeroFactura.trim()) errores[`n${ix}`] = `Número`;
    if (!x.numeroControl.trim()) errores[`c${ix}`] = `Control`;
    if (!(rtNum(x.base) > 0)) errores[`b${ix}`] = `Base`;
    if (!iva && !x.concepto) errores[`k${ix}`] = `Concepto`;
    if (!iva && !(Number(x.pct) > 0)) errores[`p${ix}`] = `%`;
  });
  const hayErrores = Object.keys(errores).length > 0;
  const err = k3 => (showErrors ? errores[k3] : undefined);

  const preview = { id: `prev`, tipo, numero: null, fechaEmision: fecha, periodo, pct, agente, sujeto, lineas: calc, totales };
  const emitir = () => {
    const doc = { ...preview, id: `rt-${Date.now()}`, numero: rtSiguienteNumero(tipo, fecha), emitidoEn: new Date().toISOString() };
    rtGuardar([doc, ...rtCargar()]);
    nav(rtUrl({ retencion: `ver`, id: doc.id }));
  };
  const bloqueado = iva && !esp;

  return ncEl(p, { sx: { display: `flex`, flexDirection: `column`, minHeight: `100%` } },
    ncEl(b, { eyebrow: `Facturación electrónica`, title: `Nuevo comprobante de ${RT_TIPOS[tipo].label.toLowerCase()}`, subtitle: `${RT_TIPOS[tipo].base} · prototipo`, maxWidth: o.wide }),
    ncEl(g, { spacing: 2.5, sx: { maxWidth: o.wide, mx: `auto`, px: { xs: 2, sm: 4 }, py: 3, flex: 1, width: `100%` } },
      bloqueado && ncEl(t, { severity: `warning` }, ncEl(`strong`, null, `Disponible solo para contribuyentes especiales.`), ` La retención de IVA la emiten los agentes de retención. Cambia el perfil de demostración en el menú de tu cuenta.`),
      step === 0 && ncEl(g, { spacing: 2.5 },
        ncEl(xn, { title: `Datos del comprobante` },
          ncEl(p, { sx: { display: `grid`, gridTemplateColumns: { xs: `1fr`, sm: `200px 200px 1fr` }, gap: 1.5 } },
            ncEl(y, { size: `small`, type: `date`, label: `Fecha de emisión`, value: fecha, onChange: ev => setFecha(ev.target.value || rtHoy()), slotProps: { inputLabel: { shrink: true } } }),
            ncEl(y, { select: true, size: `small`, label: `Período fiscal`, value: periodo, onChange: ev => setPeriodo(ev.target.value) }, rtMeses().map(m => ncEl(E, { key: m, value: m }, m))),
            iva && ncEl(y, { select: true, size: `small`, label: `% de retención`, value: pct, onChange: ev => setPct(Number(ev.target.value)), sx: { maxWidth: 220 } }, [75, 100].map(v => ncEl(E, { key: v, value: v }, `${v} %`))))),
        ncEl(xn, { title: `Agente de retención`, subtitle: `Eres tú: nombre y RIF vienen de tu cuenta.` },
          ncEl(p, { sx: { display: `grid`, gridTemplateColumns: { xs: `1fr`, sm: `1fr 200px` }, gap: 1.5 } },
            ncEl(y, { size: `small`, label: `Razón social`, value: agente.nombre, disabled: true }),
            ncEl(y, { size: `small`, label: `RIF`, value: agente.rif, disabled: true }),
            ncEl(p, { sx: { gridColumn: `1 / -1` } }, ncEl(y, { size: `small`, fullWidth: true, label: `Domicilio fiscal`, value: agente.domicilio, onChange: ev => setAgente(a2 => ({ ...a2, domicilio: ev.target.value.slice(0, 250) })), error: !!err(`agDom`), helperText: err(`agDom`) })))),
        ncEl(xn, { title: iva ? `Sujeto retenido (proveedor)` : `Beneficiario (retenido)` },
          ncEl(p, { sx: { display: `grid`, gridTemplateColumns: { xs: `1fr`, sm: `360px 1fr` }, gap: 1.5 } },
            ncEl(RifCampo, { label: `RIF`, value: sujeto.rif, onChange: v => setSujeto(s2 => ({ ...s2, rif: v })), error: !!err(`rif`), helperText: err(`rif`) }),
            ncEl(y, { size: `small`, label: `Nombre o razón social`, value: sujeto.nombre, onChange: ev => setSujeto(s2 => ({ ...s2, nombre: ev.target.value.slice(0, 120) })), error: !!err(`nombre`), helperText: err(`nombre`) }),
            !iva && ncEl(y, { select: true, size: `small`, label: `Tipo de persona`, value: sujeto.persona, onChange: ev => setSujeto(s2 => ({ ...s2, persona: ev.target.value })) }, RT_PERSONAS.map(pp => ncEl(E, { key: pp[0], value: pp[0] }, `${pp[0]} · ${pp[1]}`))),
            ncEl(p, { sx: { gridColumn: `1 / -1` } }, ncEl(y, { size: `small`, fullWidth: true, label: `Domicilio fiscal (opcional)`, value: sujeto.domicilio, onChange: ev => setSujeto(s2 => ({ ...s2, domicilio: ev.target.value.slice(0, 250) })) })))),
        ncEl(xn, { title: `Autocompletar desde tus compras`, subtitle: `Elige una factura registrada en tu libro de compras: se copian el proveedor, el número, el control, la fecha y la base.` },
          ncEl(g, { spacing: 1.5 },
            ncEl(g, { direction: { xs: `column`, sm: `row` }, sx: { gap: 1.5, alignItems: { sm: `flex-start` } } },
              ncEl(y, { select: true, size: `small`, label: `Mes del libro`, value: mesCompras, onChange: ev => { setMesCompras(ev.target.value); setCompras(null); }, sx: { width: { xs: `100%`, sm: 180 } } }, rtMeses().map(m => ncEl(E, { key: m, value: m }, m))),
              ncEl(n, { variant: `outlined`, color: `secondary`, disabled: cargando, onClick: () => cargarCompras(mesCompras) }, cargando ? `Consultando…` : `Ver compras del mes`)),
            errCompras && ncEl(t, { severity: `error` }, errCompras),
            compras && (compras.length === 0 ? ncEl(t, { severity: `info` }, `No hay facturas ni notas de compra en ese mes.`)
              : ncEl(y, { select: true, size: `small`, label: `Factura de compra`, value: ``, onChange: ev => agregarDeCompra(ev.target.value), sx: { width: { xs: `100%`, sm: 520 } },
                helperText: sujeto.rif ? `Solo se muestran compras del RIF elegido: un comprobante por proveedor.` : undefined },
                compras.filter(x => !sujeto.rif || String(x.rif).replace(/-/g, ``) === sujeto.rif.replace(/-/g, ``)).filter(x => !lineas.some(l2 => l2.origen === x.documentoId))
                  .map(x => ncEl(E, { key: x.documentoId, value: x.documentoId }, `${x.tipoDocumento} ${x.numeroFactura ?? x.numeroNotaCredito ?? x.numeroNotaDebito} · ${x.nombre} · ${rtFecha(fechaIso(x.fecha))}`)))))),
        ncEl(xn, { title: iva ? `Documentos afectados` : `Documentos y conceptos`, subtitle: iva ? `Cada factura o nota incluida en el comprobante. Las notas de crédito restan.` : `Base sujeta a retención: monto del servicio sin IVA.` },
          ncEl(g, { spacing: 2 },
            calc.map((x, ix) => ncEl(p, { key: ix, 'data-testid': `rt-linea`, sx: { p: `12px 14px`, borderRadius: `12px`, border: `1px solid ${c[200]}`, display: `flex`, flexDirection: `column`, gap: 1.25 } },
              ncEl(p, { sx: { display: `grid`, gridTemplateColumns: { xs: `1fr`, sm: iva ? `150px 140px 1fr 1fr` : `150px 1fr 1fr` }, gap: 1.25 } },
                ncEl(y, { size: `small`, type: `date`, label: `Fecha del documento`, value: x.fecha, onChange: ev => cambiarLinea(ix, { fecha: ev.target.value }), error: !!err(`f${ix}`), slotProps: { inputLabel: { shrink: true } } }),
                iva && ncEl(y, { select: true, size: `small`, label: `Documento`, value: x.tipoDoc, onChange: ev => cambiarLinea(ix, { tipoDoc: ev.target.value }) }, [[`FAC`, `Factura`], [`ND`, `Nota de débito`], [`NC`, `Nota de crédito`]].map(d2 => ncEl(E, { key: d2[0], value: d2[0] }, d2[1]))),
                ncEl(y, { size: `small`, label: `Nº de ${iva && x.tipoDoc !== `FAC` ? `nota` : `factura`}`, value: x.numeroFactura, onChange: ev => cambiarLinea(ix, { numeroFactura: ev.target.value.slice(0, 20) }), error: !!err(`n${ix}`) }),
                ncEl(y, { size: `small`, label: `Nº de control`, value: x.numeroControl, onChange: ev => cambiarLinea(ix, { numeroControl: ev.target.value.slice(0, 20) }), error: !!err(`c${ix}`) })),
              iva && ncEl(p, { sx: { display: `grid`, gridTemplateColumns: { xs: `1fr`, sm: `200px 1fr` }, gap: 1.25 } },
                ncEl(y, { select: true, size: `small`, label: `Tipo de transacción`, value: x.tipoTrans, onChange: ev => cambiarLinea(ix, { tipoTrans: ev.target.value }) }, RT_TRANSACCIONES.map(tt => ncEl(E, { key: tt[0], value: tt[0] }, `${tt[0]} · ${tt[1]}`))),
                x.tipoDoc !== `FAC` && ncEl(y, { size: `small`, label: `Factura afectada (Nº)`, value: x.afecta, onChange: ev => cambiarLinea(ix, { afecta: ev.target.value.slice(0, 20) }) })),
              !iva && ncEl(p, { sx: { display: `grid`, gridTemplateColumns: { xs: `1fr`, sm: `1fr 120px` }, gap: 1.25 } },
                ncEl(y, { select: true, size: `small`, label: `Concepto (Decreto 1.808)`, value: x.concepto, onChange: ev => cambiarLinea(ix, { concepto: ev.target.value }), error: !!err(`k${ix}`) }, RT_CONCEPTOS.map(cc => ncEl(E, { key: cc[0], value: cc[0] }, `${cc[0]} · ${cc[1]}`))),
                ncEl(y, { select: true, size: `small`, label: `% retención`, value: x.pct, onChange: ev => cambiarLinea(ix, { pct: ev.target.value }), error: !!err(`p${ix}`) }, RT_PCT_ISLR.map(v => ncEl(E, { key: v, value: v }, `${v} %`)))),
              ncEl(p, { sx: { display: `grid`, gridTemplateColumns: { xs: `1fr 1fr`, sm: iva ? `repeat(4, 1fr)` : `repeat(3, 1fr)` }, gap: 1.25 } },
                ncEl(y, { size: `small`, label: iva ? `Base imponible` : `Base sujeta`, value: x.base, onChange: ev => cambiarLinea(ix, { base: rtMonto(ev.target.value) }), error: !!err(`b${ix}`), slotProps: { htmlInput: { inputMode: `decimal`, style: { textAlign: `right` } } } }),
                iva && ncEl(y, { select: true, size: `small`, label: `Alícuota`, value: x.alicuota, onChange: ev => cambiarLinea(ix, { alicuota: ev.target.value }) }, RT_ALICUOTAS.map(a => ncEl(E, { key: a.v, value: a.v }, a.label))),
                iva && ncEl(y, { size: `small`, label: `Sin derecho a crédito`, value: x.sinDerecho, onChange: ev => cambiarLinea(ix, { sinDerecho: rtMonto(ev.target.value) }), slotProps: { htmlInput: { inputMode: `decimal`, style: { textAlign: `right` } } } }),
                ncEl(p, { sx: { textAlign: `right`, alignSelf: `center` } },
                  ncEl(p, { sx: { fontSize: 11, color: `text.secondary` } }, iva ? `IVA causado → retenido` : `Sustraendo → retenido`),
                  ncEl(p, { sx: { fontSize: 14, fontWeight: 700, color: c[900], fontVariantNumeric: `tabular-nums` } }, iva ? `${rtFmt(x.calc.iva)} → ${rtFmt(x.calc.retenido)}` : `${rtFmt(x.calc.sustraendo)} → ${rtFmt(x.calc.retenido)}`))),
              lineas.length > 1 && ncEl(n, { color: `inherit`, size: `small`, sx: { alignSelf: `flex-start` }, onClick: () => setLineas(ls => ls.filter((_, j) => j !== ix)) }, `Quitar documento`))),
            ncEl(n, { variant: `text`, color: `secondary`, sx: { alignSelf: `flex-start` }, onClick: () => setLineas(ls => [...ls, rtLineaVacia(tipo)]) }, `+ Agregar documento`),
            !iva && ncEl(t, { severity: `info` }, `Sustraendo (solo persona natural residente al 1 % o 3 %): se calcula con la Unidad Tributaria vigente (Bs. ${rtFmt(ut)}). Por validar con el Equipo Tributario.`),
            ncEl(p, { sx: { textAlign: `right`, fontSize: 14, color: c[900] } }, `Total retenido: `, ncEl(`strong`, null, `Bs. ${rtFmt(totales.retenido)}`))))),
      step === 1 && ncEl(g, { spacing: 2.5 },
        ncEl(t, { severity: `warning` }, ncEl(`strong`, null, `Revisa antes de emitir.`), ` Una vez emitido, el comprobante no se modifica.`),
        iva && plazo && ncEl(t, { severity: fueraDePlazo ? `error` : `info` },
          `Plazo para entregarlo al proveedor: hasta el ${rtFecha(plazo)} (2 días hábiles después de terminar la quincena de la última factura; no considera feriados). `,
          fueraDePlazo ? ncEl(`strong`, null, `La fecha de emisión (${rtFecha(fecha)}) está fuera de plazo.`) : `La fecha de emisión está dentro del plazo.`),
        ncEl(RtDocumento, { doc: preview }))),
    ncEl(p, { className: `no-print`, sx: { position: `sticky`, bottom: 0, zIndex: th => th.zIndex.appBar } },
      step === 1 && ncEl(p, { sx: { display: `flex`, justifyContent: `flex-end`, px: 3, pt: 1, bgcolor: `background.paper`, borderTop: `1px solid ${J.border}` } },
        ncEl(T, { control: ncEl(en, { checked: confirmado, onChange: ev => setConfirmado(ev.target.checked) }), label: `Confirmo que los datos del comprobante son correctos` })),
      ncEl(xt, { onBack: step === 0 ? () => nav(rtUrl({})) : () => setStep(0), backLabel: step === 0 ? `Cancelar` : `Atrás`,
        onContinue: step === 0 ? () => { setShowErrors(true); if (hayErrores) { rtIrAlError(); return; } setStep(1); Tt(); } : emitir,
        continueLabel: step === 0 ? `Continuar` : `Emitir comprobante`, continueDisabled: bloqueado || (step === 1 && !confirmado) })));
}

/* ---------- detalle ---------- */
function RtVer({ id }) {
  const nav = te();
  const doc = rtCargar().find(d => d.id === id);
  (0, Y.useEffect)(() => { Tt(); }, []);
  if (!doc) return ncEl(p, null, ncEl(b, { eyebrow: `Facturación electrónica`, title: `Comprobante no encontrado`, maxWidth: o.wide }),
    ncEl(g, { spacing: 2, sx: { maxWidth: o.wide, mx: `auto`, px: { xs: 2, sm: 4 }, py: 3 } },
      ncEl(t, { severity: `warning` }, `Los comprobantes se guardan solo en el navegador donde se emitieron.`),
      ncEl(n, { variant: `outlined`, color: `secondary`, sx: { alignSelf: `flex-start` }, onClick: () => nav(rtUrl({})) }, `Volver a la lista`)));
  const acciones = ncEl(g, { direction: `row`, className: `no-print`, sx: { gap: 1, flexWrap: `wrap` } },
    ncEl(n, { variant: `contained`, color: `secondary`, onClick: () => window.print() }, `Imprimir o guardar PDF`),
    ncEl(n, { variant: `outlined`, color: `secondary`, onClick: () => nav(rtUrl({})) }, `Volver a la lista`));
  return ncEl(p, null,
    ncEl(b, { eyebrow: `Facturación electrónica`, title: `${RT_TIPOS[doc.tipo].label} Nº ${doc.numero}`, subtitle: `Emitido el ${rtFecha(doc.fechaEmision)}`, maxWidth: o.wide, meta: acciones }),
    ncEl(g, { spacing: 2.5, sx: { maxWidth: o.wide, mx: `auto`, px: { xs: 2, sm: 4 }, py: 3 } },
      ncEl(t, { severity: `info`, variant: `outlined`, className: `no-print` }, `Comprobante de demostración guardado solo en este navegador. Para el PDF usa «Imprimir» y elige «Guardar como PDF».`),
      ncEl(RtDocumento, { doc })));
}

function RetencionRoute() {
  const [sp] = k();
  const modo = sp.get(`retencion`);
  if (modo === `nueva`) { const tipo = sp.get(`tipo`) === `ISLR` ? `ISLR` : `IVA`; return ncEl(RtNueva, { key: tipo, tipo }); }
  if (modo === `ver` && sp.get(`id`)) return ncEl(RtVer, { key: sp.get(`id`), id: sp.get(`id`) });
  return ncEl(RtLista, null);
}

if (typeof window !== `undefined` && /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
  window.__rtProto = { rtCalcIva, rtCalcIslr, rtTotales, rtPlazoIva };
}
