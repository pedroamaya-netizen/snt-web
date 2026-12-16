/* =============================================================================
 * PROTOTIPO · Mis perfiles de facturación (multiperfil para personas naturales)
 *
 * Una persona natural tiene un solo RIF, pero puede facturar con varias actividades o nombres comerciales
 * (p. ej. «Consultoría» y «Repostería Ana»). Cada perfil guarda su nombre comercial, su tipo de contribuyente
 * (define IGTF y leyendas) y su logo. El perfil activo se elige en el menú de la cuenta o en «Facturando como»
 * (barra de ajustes rápidos de Nueva factura).
 *
 * Los perfiles se guardan solo en este navegador (localStorage, por RIF). No cambian el registro del RIF en el SENIAT:
 * el tipo de contribuyente real lo define la administración. Es un prototipo para validar el flujo.
 *
 * Se concatena detrás de Retention.proto.js dentro de DocumentsRoute-D1lkfvub.js. Ruta: /invoicing/issued?perfiles=lista
 * Usa del chunk: ncEl, Y, p, g, t, n, y, E, b, o, c, l, J, xn, te, Tt, Mt, k.
 * ========================================================================== */

const PF_TIPOS = [
  { v: `ORDINARIO`, label: `Ordinario`, desc: `No percibe IGTF.` },
  { v: `ESPECIAL`, label: `Especial`, desc: `Percibe IGTF (3 %) sobre lo pagado en divisas.` },
  { v: `FORMAL`, label: `Formal`, desc: `Sin crédito fiscal: la factura lleva leyenda.` },
];
const PF_LOGO_TIPOS = [`image/png`, `image/jpeg`, `image/webp`];

function PfLogo({ src, size = 48 }) {
  return ncEl(p, { sx: { width: size, height: size, flexShrink: 0, borderRadius: `10px`, border: `1px solid ${c[200]}`, bgcolor: `common.white`, display: `flex`, alignItems: `center`, justifyContent: `center`, overflow: `hidden`, fontSize: 10, color: `text.secondary` } },
    src ? ncEl(`img`, { src, alt: `Logo del perfil`, style: { width: `100%`, height: `100%`, objectFit: `contain` } }) : `Sin logo`);
}

function PfFormulario({ inicial, onGuardar, onCancelar }) {
  const [nombre, setNombre] = (0, Y.useState)(inicial?.nombre ?? ``);
  const [actividad, setActividad] = (0, Y.useState)(inicial?.actividad ?? ``);
  const [tipo, setTipo] = (0, Y.useState)(inicial?.tipo ?? `ORDINARIO`);
  const [logo, setLogo] = (0, Y.useState)(inicial?.logo ?? null);
  const [errLogo, setErrLogo] = (0, Y.useState)(null);
  const [ver, setVer] = (0, Y.useState)(false);
  const refInput = (0, Y.useRef)(null);
  const errNombre = nombre.trim().length < 2 ? `Escribe un nombre comercial (mínimo 2 letras).` : null;
  const leer = f2 => {
    if (!f2) return;
    if (!PF_LOGO_TIPOS.includes(f2.type) || f2.size > 2097152) { setErrLogo(`El logo debe ser una imagen PNG, JPG o WebP de hasta 2 MB.`); return; }
    setErrLogo(null);
    const rd = new FileReader();
    rd.onload = () => setLogo(String(rd.result));
    rd.readAsDataURL(f2);
  };
  return ncEl(xn, { title: inicial ? `Editar perfil` : `Nuevo perfil`, subtitle: `Cada perfil factura con su propio nombre comercial, tipo de contribuyente y logo.` },
    ncEl(g, { spacing: 2 },
      ncEl(y, { size: `small`, label: `Nombre comercial`, value: nombre, onChange: ev => setNombre(ev.target.value.slice(0, 80)), error: ver && !!errNombre, helperText: ver ? errNombre : undefined, 'data-testid': `pf-nombre`, autoFocus: true }),
      ncEl(y, { size: `small`, label: `Actividad económica (opcional)`, value: actividad, onChange: ev => setActividad(ev.target.value.slice(0, 120)) }),
      ncEl(y, { select: true, size: `small`, label: `Tipo de contribuyente`, value: tipo, onChange: ev => setTipo(ev.target.value), helperText: PF_TIPOS.find(x => x.v === tipo)?.desc, 'data-testid': `pf-tipo` },
        PF_TIPOS.map(x => ncEl(E, { key: x.v, value: x.v }, x.label))),
      ncEl(p, { sx: { display: `flex`, gap: 1.5, alignItems: `center`, flexWrap: `wrap` } },
        ncEl(PfLogo, { src: logo, size: 56 }),
        ncEl(n, { variant: `outlined`, color: `secondary`, size: `small`, onClick: () => refInput.current?.click() }, logo ? `Cambiar logo` : `Subir logo`),
        logo && ncEl(n, { color: `inherit`, size: `small`, onClick: () => setLogo(null) }, `Quitar logo`),
        ncEl(`input`, { ref: refInput, type: `file`, hidden: true, accept: PF_LOGO_TIPOS.join(`,`), 'data-testid': `pf-logo-input`, onChange: ev => { leer(ev.target.files?.[0]); ev.target.value = ``; } }),
        errLogo && ncEl(p, { role: `alert`, sx: { fontSize: 12, color: `error.main`, width: `100%` } }, errLogo)),
      ncEl(g, { direction: `row`, sx: { gap: 1, justifyContent: `flex-end` } },
        ncEl(n, { variant: `text`, color: `inherit`, onClick: onCancelar }, `Cancelar`),
        ncEl(n, { variant: `contained`, color: `secondary`, 'data-testid': `pf-guardar`, onClick: () => { setVer(true); if (errNombre) return; onGuardar({ id: inicial?.id, nombre, actividad, tipo, logo }); } }, `Guardar perfil`))));
}

function PfLista() {
  const nav = te();
  const acc = Mt();
  const inv = window.__sntInv;
  const [, bump] = (0, Y.useState)(0);
  const [editando, setEditando] = (0, Y.useState)(null); // null | 'nuevo' | perfil
  (0, Y.useEffect)(() => {
    Tt();
    const h = () => bump(x => x + 1);
    window.addEventListener(`snt-prefs`, h);
    return () => window.removeEventListener(`snt-prefs`, h);
  }, []);
  (0, Y.useEffect)(() => { if (acc.rif) inv?.usarRif(acc.rif); }, [acc.rif]);
  const pr = inv.prefs();
  const natural = /^[VE]/i.test(String(acc.rif ?? ``));
  const guardar = pf => { inv.guardarPerfil(pf); setEditando(null); };
  return ncEl(p, null,
    ncEl(b, { eyebrow: `Facturación electrónica`, title: `Mis perfiles de facturación`, subtitle: `Una persona natural tiene un solo RIF, pero puede facturar con varias actividades o nombres comerciales.`, maxWidth: o.wide,
      meta: ncEl(g, { direction: `row`, sx: { gap: 1, flexWrap: `wrap` }, className: `no-print` },
        ncEl(n, { variant: `contained`, color: `secondary`, onClick: () => setEditando(`nuevo`), 'data-testid': `pf-nuevo` }, `Nuevo perfil`),
        ncEl(n, { variant: `outlined`, color: `secondary`, onClick: () => nav(`/invoicing/new`) }, `Ir a Nueva factura`)) }),
    ncEl(g, { spacing: 2.5, sx: { maxWidth: o.wide, mx: `auto`, px: { xs: 2, sm: 4 }, py: 3 } },
      ncEl(t, { severity: `info`, variant: `outlined` }, ncEl(`strong`, null, `Prototipo.`), ` Los perfiles se guardan solo en este navegador y no cambian tu RIF en el SENIAT: el tipo de contribuyente real lo define la administración.`),
      !natural && acc.rif && ncEl(t, { severity: `warning` }, `Esta función está pensada para personas naturales (RIF que empieza con V o E). Tu cuenta es ${acc.rif}: puedes probarla igual en este prototipo.`),
      editando && ncEl(PfFormulario, { key: editando === `nuevo` ? `nuevo` : editando.id, inicial: editando === `nuevo` ? null : editando, onGuardar: guardar, onCancelar: () => setEditando(null) }),
      pr.perfiles.length === 0 && !editando && ncEl(p, { sx: { p: 4, textAlign: `center`, borderRadius: `16px`, border: `1px dashed ${c[300]}`, color: c[600], bgcolor: `common.white` } },
        ncEl(p, { sx: { fontWeight: 600, color: c[900], mb: 0.5 } }, `Aún no tienes perfiles`),
        ncEl(p, { sx: { fontSize: 13 } }, `Crea uno por cada actividad con la que facturas. Verás «Facturando como…» al emitir.`)),
      pr.perfiles.map(pf => {
        const activo = pf.id === pr.perfilActivo;
        return ncEl(p, { key: pf.id, 'data-testid': `pf-card`, sx: { p: 2, borderRadius: `16px`, bgcolor: `common.white`, border: `1.5px solid ${activo ? `#3158B866` : c[200]}`, display: `flex`, gap: 2, alignItems: `center`, flexWrap: `wrap` } },
          ncEl(PfLogo, { src: pf.logo }),
          ncEl(p, { sx: { flex: `1 1 220px`, minWidth: 0 } },
            ncEl(p, { sx: { fontSize: 15, fontWeight: 700, color: c[900] } }, pf.nombre, activo && ncEl(p, { component: `span`, sx: { ml: 1, fontSize: 11, fontWeight: 600, color: `#3158B8`, bgcolor: `#EEF3FF`, px: 1, py: 0.25, borderRadius: `8px` } }, `Activo`)),
            ncEl(p, { sx: { fontSize: 12.5, color: `text.secondary` } }, `Contribuyente ${inv.TIPOS[pf.tipo].toLowerCase()}${pf.actividad ? ` · ${pf.actividad}` : ``}`)),
          ncEl(g, { direction: `row`, sx: { gap: 0.5, flexWrap: `wrap` } },
            !activo && ncEl(n, { size: `small`, variant: `outlined`, color: `secondary`, onClick: () => inv.activarPerfil(pf.id), 'data-testid': `pf-usar` }, `Usar este perfil`),
            ncEl(n, { size: `small`, color: `secondary`, onClick: () => setEditando(pf) }, `Editar`),
            ncEl(n, { size: `small`, color: `inherit`, onClick: () => { if (window.confirm(`¿Eliminar el perfil «${pf.nombre}»?`)) inv.borrarPerfil(pf.id); } }, `Eliminar`)));
      })));
}

function PerfilesRoute() { return ncEl(PfLista, null); }
