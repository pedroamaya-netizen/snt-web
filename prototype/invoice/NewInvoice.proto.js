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
