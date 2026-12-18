/* =============================================================================
 * PROTOTIPO · Catálogo con precio guardado (reunión 18/12)
 * Cada producto del catálogo puede llevar su precio y la moneda en que lo manejas (Bs., USD o EUR). Al elegir el producto en una
 * factura, el ítem sale con el precio ya puesto: si está en divisa, se convierte a bolívares con la tasa BCV del día (el backend
 * del catálogo todavía no tiene precio, así que se guarda en este navegador, por id de producto).
 * Se incluye en useCatalog-*.js (lo usan el catálogo y la factura) y se expone como window.__sntCatPrecio.
 * ========================================================================== */
(() => {
  const KEY = `snt.catalog.precios.v1`;
  const leer = () => { try { return JSON.parse(localStorage.getItem(KEY) || `{}`); } catch { return {}; } };
  const num = s => { const v = Number(String(s ?? ``).trim().replace(/\./g, ``).replace(`,`, `.`)); return Number.isFinite(v) && v > 0 ? v : 0; };
  const MON = { VES: `Bs.`, USD: `USD`, EUR: `EUR` };
  const api = {
    monedas: [{ value: `USD`, label: `Dólares (USD)` }, { value: `EUR`, label: `Euros (EUR)` }, { value: `VES`, label: `Bolívares (Bs.)` }],
    get: id => (id ? leer()[id] ?? null : null),
    set(id, precio, moneda) {
      if (!id) return;
      const o = leer();
      if (num(precio) > 0) o[id] = { precio: String(precio).trim(), moneda: MON[moneda] ? moneda : `USD` }; else delete o[id];
      try { localStorage.setItem(KEY, JSON.stringify(o)); } catch {}
    },
    etiqueta(id) { const x = api.get(id); return x && num(x.precio) > 0 ? `${MON[x.moneda]} ${x.precio}` : null; },
    // Precio en bolívares listo para el campo del ítem (con coma decimal), o null si no hay precio o falta la tasa.
    bs(id) {
      const x = api.get(id), n = x ? num(x.precio) : 0;
      if (!n) return null;
      let bs = n;
      if (x.moneda !== `VES`) {
        let t = 0;
        try { t = Number(window.__sntInv.tasa(x.moneda)) / 10000; } catch {}
        if (!(t > 0)) return null;
        bs = n * t;
      }
      return (Math.round(bs * 100) / 100).toFixed(2).replace(`.`, `,`);
    },
  };
  window.__sntCatPrecio = api;
})();
