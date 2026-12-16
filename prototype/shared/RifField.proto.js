/* =============================================================================
 * PROTOTIPO · Campo «RIF o cédula» en dos partes: primero el tipo (V / E / J / G / P), luego el número.
 * Mismo orden que en «Nueva factura». Se concatena en DocumentsRoute-D1lkfvub.js, delante de los demás prototipos, y lo usan
 * Dispatch.proto.js (destinatario y cédula del conductor) y Retention.proto.js (sujeto retenido).
 * Usa el chunk: ncEl (CreditNote.proto.js), p = Box, y = TextField, E = MenuItem.
 *
 * El valor que entra y sale es un solo texto («J-301112223» o «V-12345678»): lo que ya validan los formularios.
 * ========================================================================== */
const RF_TIPOS = [
  { v: `V`, nombre: `Persona natural venezolana` }, { v: `E`, nombre: `Persona natural extranjera` },
  { v: `J`, nombre: `Persona jurídica` }, { v: `G`, nombre: `Ente gubernamental` }, { v: `P`, nombre: `Pasaporte` },
];
const rfPartir = (valor, permitidos, defecto) => {
  const m = String(valor ?? ``).toUpperCase().match(/^([A-Z])-?(.*)$/);
  return m && permitidos.includes(m[1]) ? [m[1], m[2]] : [defecto, String(valor ?? ``).toUpperCase().replace(/^[A-Z]-?/, ``)];
};

function RifCampo({ label, value, onChange, tipos, error, helperText, required, disabled, inputProps, anchoTipo = 96 }) {
  const permitidos = tipos ?? RF_TIPOS.map(t2 => t2.v);
  const [pref, num0] = rfPartir(value, permitidos, permitidos[0]);
  // El tipo elegido se conserva aunque el número esté vacío (el valor externo entonces es «»).
  const [tipo, setTipo] = (0, Y.useState)(pref);
  const prev = (0, Y.useRef)(value);
  if (prev.current !== value) { prev.current = value; if (value && pref !== tipo) setTipo(pref); }
  const num = value ? num0 : ``;
  const emitir = (t2, n2) => onChange(n2 ? `${t2}-${n2}` : ``);
  return ncEl(p, { sx: { display: `flex`, gap: 1, alignItems: `flex-start`, minWidth: 0 } },
    ncEl(y, { select: true, size: `small`, label: `Tipo`, value: tipo, disabled, required, error: !!error, sx: { width: anchoTipo, flexShrink: 0 },
      onChange: ev => { setTipo(ev.target.value); emitir(ev.target.value, num); },
      slotProps: { select: { renderValue: v => v }, htmlInput: { 'aria-label': `Tipo de ${label}` } } },
      RF_TIPOS.filter(t2 => permitidos.includes(t2.v)).map(t2 => ncEl(E, { key: t2.v, value: t2.v }, `${t2.v} - ${t2.nombre}`))),
    ncEl(y, { size: `small`, label, value: num, disabled, required, error: !!error, helperText, fullWidth: true,
      onChange: ev => emitir(tipo, ev.target.value.replace(/[^\d-]/g, ``).slice(0, 11)),
      slotProps: { htmlInput: { inputMode: `numeric`, 'aria-label': label, ...inputProps } } }));
}
