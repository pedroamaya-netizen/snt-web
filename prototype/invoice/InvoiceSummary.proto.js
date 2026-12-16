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
