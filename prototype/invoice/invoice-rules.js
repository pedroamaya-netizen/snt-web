/* Prototipo: reglas de factura compartidas por los chunks (se anexa al final de index-CVFu6HZY.js).
 *
 * window.__sntInv expone:
 *  - tipo de emisor (ORDINARIO | ESPECIAL | FORMAL): IGTF solo para especiales, leyenda para formales;
 *  - promociones y regalos: línea negativa que rebaja el total a pagar sin tocar la base ni el IVA;
 *  - leyenda normativa del PDF sin citar la Providencia 93 (configurable);
 *  - sugerencia de alícuota por tipo de bien y umbral de precio en UT (tabla configurable).
 *
 * Todo es configurable desde config.js (window.__ENV__):
 *   EMISOR_TIPO, LEYENDA_NORMA, LEYENDA_CONTRIBUYENTE_FORMAL, UT_BS, ALICUOTA_REGLAS
 */
(() => {
  const ENV = () => window.__ENV__ || {};
  const r2 = n => Math.round(n * 100) / 100;
  const num = v => {
    if (typeof v === 'number') return Number.isFinite(v) ? v : 0;
    const s = String(v ?? '').trim();
    if (!s) return 0;
    // Formato de los campos del portal: punto de miles y coma decimal ("5.000", "1.234,56", "12,5").
    const n = Number(s.replace(/\./g, '').replace(',', '.'));
    return Number.isFinite(n) ? n : 0;
  };
  const RATE = { G: 0.16, R: 0.08, A: 0.31, E: 0 };
  const DEMO_KEY = 'snt.demo.emisorTipo';
  const TIPOS = { ORDINARIO: 'Ordinario', ESPECIAL: 'Especial', FORMAL: 'Formal' };

  const inv = {
    TIPOS,
    num,
    perfil: null, // tipo leído del perfil del contribuyente (taxpayerType)

    /* ---------- Tipo de emisor ---------- */
    tipoDemo() { try { return sessionStorage.getItem(DEMO_KEY); } catch { return null; } },
    tipo() {
      const t = ENV().EMISOR_TIPO || inv.tipoDemo() || inv.perfil || 'ORDINARIO';
      return TIPOS[t] ? t : 'ORDINARIO';
    },
    origenTipo() { return ENV().EMISOR_TIPO ? 'config' : inv.tipoDemo() ? 'demo' : inv.perfil ? 'perfil' : 'defecto'; },
    setTipoDemo(t) {
      try { t ? sessionStorage.setItem(DEMO_KEY, t) : sessionStorage.removeItem(DEMO_KEY); } catch {}
      window.dispatchEvent(new Event('snt-emisor-tipo'));
    },
    async cargarPerfil() {
      if (inv._perfilPromise) return inv._perfilPromise;
      inv._perfilPromise = fetch('/api/taxpayers/profile/me', { credentials: 'include' })
        .then(r => (r.ok ? r.json() : null))
        .then(p => {
          if (!p) { inv._perfilPromise = null; return null; } // sin sesión todavía: se reintenta luego
          const id = p?.taxpayerType?.id;
          inv.perfil = id === '10' || id === '12' ? 'ESPECIAL' : id ? 'ORDINARIO' : null;
          window.dispatchEvent(new Event('snt-emisor-tipo'));
          return inv.perfil;
        })
        .catch(() => { inv._perfilPromise = null; return null; });
      return inv._perfilPromise;
    },
    especial() { return inv.tipo() === 'ESPECIAL'; },
    formal() { return inv.tipo() === 'FORMAL'; },
    // IGTF (3 %): solo lo perciben los contribuyentes especiales. El monto pagado en divisas se registra siempre.
    igtfAplica() { return inv.especial(); },
    esFormal(doc) { return !!(doc?.contribuyenteFormal || doc?.emisor?.contribuyenteFormal || doc?.emisor?.tipoContribuyente === 'FORMAL'); },

    /* ---------- Leyendas ---------- */
    leyendaNorma() {
      return ENV().LEYENDA_NORMA ||
        'Emitido conforme a las Providencias Administrativas SNAT/2011/00071 y SNAT/2024/000102. El número de control lo asigna el Sistema de Facturación Electrónica del SENIAT y da validez fiscal al documento; su autenticidad se verifica con el código QR.';
    },
    // Prov. SNAT/2024/000102, art. 12: facturas y otros documentos (notas incluidas) deben indicar que se emiten conforme a ella.
    // Si el backend manda leyendas sin esa mención, se agrega; sin leyendas, el PDF imprime la de norma por defecto.
    leyendasPdf(leyendas, proforma) {
      const ls = (leyendas ?? []).map(l => inv.sinProv93(l) ?? l);
      if (proforma || ls.length === 0 || ls.some(l => /Providencia/i.test(String(l)))) return ls;
      return [...ls, inv.leyendaNorma()];
    },
    leyendaFormal() {
      return ENV().LEYENDA_CONTRIBUYENTE_FORMAL || 'CONTRIBUYENTE FORMAL · SIN DERECHO A CRÉDITO FISCAL';
    },
    // Con moneda de referencia (USD, EUR, CNY, TRY, RUB): leyenda legal con el total referencial y la tasa BCV.
    leyendaDivisas(doc) {
      const ref = inv.referenciaDoc(doc);
      if (ref) return window.__sntBcv.legalLegend(ref);
      return 'Montos expresados en bolívares (Bs.). El equivalente en USD es solo referencial, a la tasa BCV de la fecha de emisión.';
    },
    // Quita la cita a la Providencia 93 (aún no vigente) de las leyendas que traiga el backend.
    sinProv93(texto) {
      if (typeof texto !== 'string' || !/SNAT\/2026\/0*93\b/.test(texto)) return texto;
      if (/^\s*Emitido conforme a la Providencia Administrativa SNAT\/2026\/0*93\./.test(texto)) return inv.leyendaNorma();
      return texto.replace(/la Providencia Administrativa SNAT\/2026\/0*93/g, 'las Providencias Administrativas SNAT/2011/00071 y SNAT/2024/000102')
        .replace(/SNAT\/2026\/0*93/g, 'SNAT/2011/00071 y SNAT/2024/000102');
    },

    /* ---------- Promociones y regalos ---------- */
    // El bien regalado se factura a su precio con su IVA; la promoción es una línea negativa que rebaja
    // el total a pagar. No cambia bases ni IVA. Tope: monto del bien + su IVA.
    promoTope(item) {
      const monto = r2(num(item?.cantidad) * num(item?.precio));
      return r2(monto * (1 + (RATE[item?.alicuota] ?? 0)));
    },
    // En moneda de referencia el monto se escribe en la divisa; en Bs. queda lo que va en la factura. Si regala
    // justo el bien completo, el monto en Bs. es el del ítem (no se pierde un céntimo por redondeo).
    promoDesdeDivisa(valor, item) {
      const B = window.__sntBcv;
      const cents = B.parseAmount(valor);
      const linea = item?.precioDivisa != null && String(item.precioDivisa).trim() !== '' ? B.lineAmount(item.cantidad, B.parseAmount(item.precioDivisa)) : null;
      const bs = linea !== null && cents === linea ? B.lineAmount(item.cantidad, B.parseAmount(item.precio)) : B.toBolivares(cents, inv.tasa(item.__code));
      return { montoDivisa: valor, monto: B.formatAmount(bs) };
    },
    promoError(p, items, mon) {
      const it = items.find(i => i.key === p.itemKey);
      if (!it) return 'Elige el bien que regalas.';
      if (!String(p.descripcion ?? '').trim()) return 'Describe la promoción.';
      const m = num(p.monto);
      if (!(m > 0)) return 'Indica el monto de la promoción.';
      if (m > inv.promoTope(it)) {
        const B = window.__sntBcv, tope = inv.promoTope(it);
        return B?.isForeign(mon)
          ? `No puede superar el precio del bien con su IVA (${B.formatAmount(B.toForeign(B.parseAmount(tope), inv.tasa(mon)))} ${mon}).`
          : `No puede superar el precio del bien con su IVA (Bs. ${inv.fmt(tope)}).`;
      }
      return null;
    },
    promosValidas(draft) {
      return (draft.promociones ?? []).every(p => !inv.promoError(p, draft.items));
    },
    promoTotal(draft) {
      return r2((draft.promociones ?? []).filter(p => draft.items.some(i => i.key === p.itemKey)).reduce((s, p) => s + num(p.monto), 0));
    },
    // pago: lo que devuelve el borrador para el IGTF (true = todo en divisas, false = nada, {parteDivisasBs})
    totales(t, draft, pago) {
      const P = Math.min(inv.promoTotal(draft), t.total);
      if (!(P > 0)) return t;
      const neto = r2(t.total - P);
      const igtf = pago === true ? r2(neto * 0.03) : pago && typeof pago === 'object' ? t.igtf : 0;
      return { ...t, promociones: P, totalNeto: neto, igtf, totalPagar: r2(neto + igtf) };
    },
    payload(o, draft) {
      const out = { ...o, emisorTipo: inv.tipo(), ...(o.emisor?.rif ? { emisorRif: o.emisor.rif } : {}) };
      const ps = (draft.promociones ?? []).filter(p => draft.items.some(i => i.key === p.itemKey));
      if (ps.length) {
        out.promociones = ps.map(p => ({
          descripcion: String(p.descripcion).trim(),
          monto: r2(num(p.monto)),
          lineaRegalo: draft.items.findIndex(i => i.key === p.itemKey) + 1,
        }));
      }
      // Moneda de referencia: los precios siguen en Bs.; se agrega lo escrito en divisa y la tasa BCV del día (4 decimales).
      const B = window.__sntBcv, mon = inv.moneda(draft);
      if (B && mon !== 'BS' && Array.isArray(o.items)) {
        out.items = o.items.map((it, i) => ({ ...it, precioDivisa: Number(B.parseAmount(draft.items[i]?.precioDivisa ?? '')) / 100 }));
        out.monedaReferencia = { codigo: mon, tasa: B.foreignReference(0n, mon, inv.tasas()).tasa };
      }
      return out;
    },

    // Lo que se envía al backend REAL: sin los campos propios del prototipo (tipo de emisor, moneda de referencia, precio en divisa,
    // promociones), que el backend rechaza («El cuerpo de la solicitud no es un JSON válido o contiene valores no permitidos»).
    // Con window.__ENV__.PROTOTIPO_CAMPOS = "true" (lo pone server.mjs en modo --demo) se envían completos a los mocks locales.
    paraBackend(o) {
      if (String(ENV().PROTOTIPO_CAMPOS) === 'true') return o;
      const { emisorTipo: _t, emisorRif: _r, monedaReferencia: _m, promociones: _p, ...rest } = o;
      if (Array.isArray(rest.items)) rest.items = rest.items.map(({ precioDivisa: _d, ...it }) => it);
      return rest;
    },

    /* ---------- Moneda de referencia (tasas BCV, lógica en prototype/invoice/react/bcvCurrency.ts) ---------- */
    // Tasas ancladas; se pueden sobreescribir con window.__ENV__.BCV_TASAS = { USD: '939.3233', ... } (tasas BCV del día).
    // Una sola tasa por documento: el USD sale de la tasa BCV del día que publica el backend (la misma del bloque de pago);
    // las demás divisas, de la tabla anclada (o de window.__ENV__.BCV_TASAS). Si el backend no responde, se usa la tabla.
    tasas() {
      const t = { ...(ENV().BCV_TASAS || {}), ...(inv.tasaUsd ? { USD: inv.tasaUsd.tasa } : {}) };
      return Object.keys(t).length ? t : undefined;
    },
    async cargarTasaUsd() {
      if (inv._tasaPromise) return inv._tasaPromise;
      inv._tasaPromise = fetch('/api/invoicing/exchange-rate', { credentials: 'include' })
        .then(r => (r.ok ? r.json() : null))
        .then(d => {
          if (!d || !(Number(d.tasa) > 0)) { inv._tasaPromise = null; return null; }
          inv.tasaUsd = { tasa: Number(d.tasa).toFixed(4), fechaValor: d.fechaValor };
          window.dispatchEvent(new Event('snt-tasa-bcv'));
          return inv.tasaUsd;
        })
        .catch(() => { inv._tasaPromise = null; return null; });
      return inv._tasaPromise;
    },
    moneda(draft) { const c = draft?.moneda; return window.__sntBcv?.isForeign(c) ? c : 'BS'; },
    tasa(code) { return window.__sntBcv.rateOf(code, inv.tasas()); },
    cambiarMoneda(draft, code) {
      const B = window.__sntBcv;
      const items = B.repriceItems(draft.items, code, inv.tasas());
      // Las promociones siguen al cambio de moneda: en divisa se muestran en ella; en Bs. se quita el texto en divisa.
      const promociones = (draft.promociones ?? []).map(p => {
        const { montoDivisa: _o, ...rest } = p;
        const it = items.find(i => i.key === p.itemKey), antes = draft.items.find(i => i.key === p.itemKey);
        // Si la promoción regalaba el bien completo, sigue al ítem (que se redondea al céntimo de la nueva moneda).
        const completo = it && antes && B.parseAmount(p.monto) === B.lineAmount(antes.cantidad, B.parseAmount(antes.precio));
        if (!B.isForeign(code)) return completo ? { ...rest, monto: B.formatAmount(B.lineAmount(it.cantidad, B.parseAmount(it.precio))) } : rest;
        if (completo) return { ...rest, ...inv.promoDesdeDivisa(B.formatAmount(B.lineAmount(it.cantidad, B.parseAmount(it.precioDivisa))), { ...it, __code: code }) };
        const valor = B.formatAmount(B.toForeign(B.parseAmount(p.monto), inv.tasa(code)));
        return it ? { ...rest, ...inv.promoDesdeDivisa(valor, { ...it, __code: code }) } : { ...rest, montoDivisa: valor };
      });
      return { ...draft, moneda: B.isForeign(code) ? code : undefined, items, promociones };
    },
    precioDesdeDivisa(valor, code) { return window.__sntBcv.priceFromForeign(valor, code, inv.tasa(code)); },
    // Referencia guardada en el documento (o calculada para la vista previa a partir de su total en Bs.).
    referenciaDoc(doc) {
      const B = window.__sntBcv, r = doc?.monedaReferencia;
      if (!B || !r || !B.isForeign(r.codigo)) return null;
      const tasa = r.tasa ?? B.foreignReference(0n, r.codigo, inv.tasas()).tasa;
      const totalDivisa = r.totalDivisa != null
        ? B.parseAmount(Number(r.totalDivisa))
        : B.toForeign(B.parseAmount(Number(doc?.totales?.totalPagar ?? 0)), B.parseRate(tasa));
      return { codigo: r.codigo, tasa, totalDivisa };
    },

    /* ---------- Sugerencia de alícuota ---------- */
    ut() { return num(ENV().UT_BS) || 43; },
    // umbralUT: si el precio unitario lo supera se sugiere `alicuota`, si no `debajo`. Tabla REFERENCIAL:
    // categorías y umbrales deben validarse con el Equipo Tributario (Ley de IVA, alícuota adicional suntuaria).
    reglas() {
      return ENV().ALICUOTA_REGLAS || [
        { categoria: 'Relojes', patron: '\\brelo(j|jes)\\b', alicuota: 'A', umbralUT: 100, debajo: 'G', palabras: ['reloj', 'relojes', 'smartwatch'] },
        { categoria: 'Joyas', patron: '\\b(joyas?|anillos?|collar(es)?|zarcillos?|diamantes?|esmeraldas?|perlas?|oro de 18|oro 18)\\b', alicuota: 'A', umbralUT: 100, debajo: 'G', palabras: ['joya', 'anillo', 'collar', 'zarcillo', 'diamante', 'esmeralda', 'perla', 'oro'] },
        { categoria: 'Vehículos', patron: '\\b(veh[ií]culos?|autom[oó]vil(es)?|camionetas?|r[uú]stico)\\b', alicuota: 'A', umbralUT: 3000, debajo: 'G', palabras: ['vehículo', 'carro', 'automóvil', 'camioneta', 'rústico'] },
        { categoria: 'Motocicletas', patron: '\\bmoto(cicleta)?s?\\b', alicuota: 'A', umbralUT: 1000, debajo: 'G', palabras: ['moto', 'motocicleta'] },
        { categoria: 'Embarcaciones y aeronaves', patron: '\\b(yates?|lanchas?|veleros?|embarcaci[oó]n|aeronaves?|avionetas?|helic[oó]pteros?)\\b', alicuota: 'A', palabras: ['yate', 'lancha', 'velero', 'embarcación', 'aeronave', 'avioneta', 'helicóptero'] },
        { categoria: 'Armas', patron: '\\b(armas?|rifles?|pistolas?|escopetas?|rev[oó]lver)\\b', alicuota: 'A', palabras: ['arma', 'rifle', 'pistola', 'escopeta', 'revólver'] },
        { categoria: 'Alimentos de primera necesidad', patron: '\\b(harina|arroz|pasta|leche|huevos?|caraotas|az[uú]car|sal|aceite comestible|pan)\\b', alicuota: 'E', palabras: ['harina', 'arroz', 'pasta', 'leche', 'huevos', 'caraotas', 'azúcar', 'sal', 'aceite', 'pan'] },
        { categoria: 'Medicamentos', patron: '\\b(medicamentos?|medicinas?|f[aá]rmacos?|jarabe|tabletas)\\b', alicuota: 'E', palabras: ['medicamento', 'medicina', 'fármaco', 'jarabe', 'tabletas'] },
        { categoria: 'Libros y publicaciones', patron: '\\b(libros?|revistas?|peri[oó]dicos?)\\b', alicuota: 'E', palabras: ['libro', 'revista', 'periódico'] },
      ];
    },
    sugerirAlicuota(descripcion, precioUnitario) {
      const d = String(descripcion ?? '').normalize('NFC');
      if (d.trim().length < 3) return null;
      const precio = num(precioUnitario);
      for (const r of inv.reglas()) {
        let re;
        try { re = new RegExp(r.patron, 'iu'); } catch { continue; }
        if (!re.test(d)) continue;
        if (r.umbralUT) {
          const umbralBs = r2(r.umbralUT * inv.ut());
          const sobre = precio > umbralBs;
          return {
            alicuota: sobre ? r.alicuota : r.debajo ?? 'G', categoria: r.categoria, umbralUT: r.umbralUT, umbralBs,
            motivo: precio > 0
              ? `${r.categoria}: precio unitario ${sobre ? 'mayor' : 'igual o menor'} a ${r.umbralUT.toLocaleString('es-VE')} UT (Bs. ${inv.fmt(umbralBs)}).`
              : `${r.categoria}: lleva la alícuota adicional si el precio unitario supera ${r.umbralUT.toLocaleString('es-VE')} UT (Bs. ${inv.fmt(umbralBs)}).`,
          };
        }
        return { alicuota: r.alicuota, categoria: r.categoria, motivo: `${r.categoria}.` };
      }
      return null;
    },
    etiquetaAlicuota(a) { return { G: '16 %', R: '8 %', A: '16 % + 15 % adicional', E: 'Exento' }[a] ?? a; },
    fmt(n) { return Number(n).toLocaleString('es-VE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); },
    /* ---------- Precios con IVA incluido ---------- */
    // El portal guarda siempre el precio BASE (sin IVA). Con «IVA incluido» el usuario escribe el precio final y aquí se
    // despeja la base. La base se redondea al céntimo; entre las vecinas se prefiere la que devuelve exactamente el precio final.
    tasaIva(al) { return RATE[al] ?? 0; },
    baseDesdeBruto(bruto, al) {
      const B = window.__sntBcv, g = Math.round(num(bruto) * 100);
      if (!(g > 0)) return '';
      const r = inv.tasaIva(al), b0 = Math.round(g / (1 + r));
      const b = [b0, b0 - 1, b0 + 1].find(x => x >= 0 && x + Math.round(x * r) === g) ?? b0;
      return B.formatAmount(BigInt(b));
    },
    brutoDeBase(base, al) {
      const B = window.__sntBcv, c = Math.round(num(base) * 100);
      if (!(c > 0)) return '';
      return B.formatAmount(BigInt(c + Math.round(c * inv.tasaIva(al))));
    },
    ivaIncluido() { return !!inv.prefs().ivaIncluido; },
    // Qué muestra el campo de precio con IVA incluido: lo que escribió el usuario si sigue coincidiendo con la base; si no, se recalcula.
    brutoMostrar(item, mon) {
      const B = window.__sntBcv, dv = B?.isForeign(mon);
      const base = dv ? item.precioDivisa ?? '' : item.precio ?? '';
      if (String(base).trim() === '') return item.precioBruto ?? '';
      if (item.precioBruto != null && String(item.precioBruto).trim() !== '') {
        const esperado = inv.baseDesdeBruto(item.precioBruto, item.alicuota || 'G');
        if (Math.round(num(esperado) * 100) === Math.round(num(base) * 100)) return item.precioBruto;
      }
      return inv.brutoDeBase(base, item.alicuota || 'G');
    },
    precioBrutoPatch(item, bruto, mon) {
      const B = window.__sntBcv, base = inv.baseDesdeBruto(bruto, item.alicuota || 'G');
      if (B?.isForeign(mon)) return { precioBruto: bruto, ...inv.precioDesdeDivisa(base, mon) };
      return { precioBruto: bruto, precio: base };
    },
    // Al cambiar la alícuota con «IVA incluido», el precio final se mantiene y la base se recalcula.
    alicuotaPatch(item, al, mon) {
      const patch = { alicuota: al };
      if (inv.ivaIncluido()) {
        const bruto = inv.brutoMostrar(item, mon);
        if (String(bruto).trim() !== '') Object.assign(patch, inv.precioBrutoPatch({ ...item, alicuota: al }, bruto, mon));
      }
      return patch;
    },

    /* ---------- Preferencias rápidas y perfiles de facturación (solo en este navegador) ---------- */
    // Una persona natural tiene un solo RIF pero puede facturar con varias actividades o nombres comerciales:
    // cada perfil lleva su nombre comercial, su tipo de contribuyente (IGTF y leyendas) y su logo.
    rifCuenta() { try { return localStorage.getItem('snt.inv.rifActual') || ''; } catch { return ''; } },
    usarRif(rif) {
      const r = String(rif ?? '').trim().toUpperCase();
      if (!r || r === inv.rifCuenta()) return;
      try { localStorage.setItem('snt.inv.rifActual', r); } catch {}
      window.dispatchEvent(new Event('snt-prefs'));
    },
    prefs() {
      const base = { mostrarLogo: true, ivaIncluido: false, perfilActivo: null, perfiles: [], logo: null };
      try { return { ...base, ...JSON.parse(localStorage.getItem('snt.inv.prefs.v1.' + (inv.rifCuenta() || 'sin-rif')) || '{}') }; } catch { return base; }
    },
    setPrefs(patch) {
      const p = { ...inv.prefs(), ...patch };
      try { localStorage.setItem('snt.inv.prefs.v1.' + (inv.rifCuenta() || 'sin-rif'), JSON.stringify(p)); } catch {}
      window.dispatchEvent(new Event('snt-prefs'));
      return p;
    },
    perfilActivo() { const p = inv.prefs(); return p.perfiles.find(x => x.id === p.perfilActivo) ?? null; },
    guardarPerfil(pf) {
      const p = inv.prefs(), id = pf.id || 'pf-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      const nuevo = { id, nombre: String(pf.nombre).trim(), actividad: String(pf.actividad ?? '').trim(), tipo: pf.tipo || 'ORDINARIO', logo: pf.logo ?? null };
      const perfiles = p.perfiles.some(x => x.id === id) ? p.perfiles.map(x => (x.id === id ? nuevo : x)) : [...p.perfiles, nuevo];
      inv.setPrefs({ perfiles, perfilActivo: p.perfilActivo ?? id });
      if ((p.perfilActivo ?? id) === id) inv.activarPerfil(id);
      return nuevo;
    },
    borrarPerfil(id) {
      const p = inv.prefs(), perfiles = p.perfiles.filter(x => x.id !== id);
      inv.setPrefs({ perfiles, perfilActivo: p.perfilActivo === id ? perfiles[0]?.id ?? null : p.perfilActivo });
      if (p.perfilActivo === id && perfiles[0]) inv.activarPerfil(perfiles[0].id);
    },
    activarPerfil(id) {
      inv.setPrefs({ perfilActivo: id });
      const pf = inv.perfilActivo();
      if (pf?.tipo) inv.setTipoDemo(pf.tipo);
    },
    logo() { const pf = inv.perfilActivo(); return (pf ? pf.logo : inv.prefs().logo) ?? null; },
    guardarLogo(dataUrl) {
      const pf = inv.perfilActivo();
      if (pf) inv.guardarPerfil({ ...pf, logo: dataUrl });
      else inv.setPrefs({ logo: dataUrl });
    },
    // Logo para el PDF: solo en documentos que emites tú y con el interruptor encendido. Se normaliza a PNG (máx. 400 px).
    async logoPdf(doc) {
      const p = inv.prefs(), src = inv.logo(), rif = inv.rifCuenta().replace(/-/g, '');
      if (!p.mostrarLogo || !src) return null;
      if (rif && String(doc?.emisor?.rif ?? '').toUpperCase().replace(/-/g, '') !== rif) return null;
      try {
        return await new Promise((ok, no) => {
          const im = new Image();
          im.onload = () => {
            const k = Math.min(1, 400 / Math.max(im.width, im.height)), c = document.createElement('canvas');
            c.width = Math.max(1, Math.round(im.width * k)); c.height = Math.max(1, Math.round(im.height * k));
            c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
            ok({ dataUrl: c.toDataURL('image/png'), fmt: 'PNG', w: c.width, h: c.height });
          };
          im.onerror = no; im.src = src;
        });
      } catch { return null; }
    },
    irA(path) { window.history.pushState({}, '', path); window.dispatchEvent(new PopStateEvent('popstate')); },

    /* ---------- Buscador predictivo de categorías ---------- */
    sinTildes(s) { return String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); },
    // Devuelve hasta `max` categorías de la tabla de reglas cuyo nombre o palabras clave coinciden con lo escrito (por prefijo de palabra).
    buscarCategorias(texto, max = 6) {
      const q = inv.sinTildes(texto).trim();
      if (q.length < 2) return [];
      const out = [];
      for (const r of inv.reglas()) {
        const claves = [r.categoria, ...(r.palabras ?? [])];
        let mejor = null;
        for (const c of claves) {
          const n = inv.sinTildes(c);
          const idx = n.split(/[^a-z0-9ñ]+/).some(w => w.startsWith(q)) ? n.indexOf(q) : -1;
          if (idx >= 0 || n.includes(q)) { mejor = { clave: c, exacta: n === q, empieza: idx === 0 }; break; }
        }
        if (mejor) out.push({ regla: r, ...mejor });
      }
      return out.sort((a, b) => (b.exacta - a.exacta) || (b.empieza - a.empieza)).slice(0, max);
    },
    // Alícuota que corresponde a una categoría según el precio unitario (umbral en UT).
    alicuotaDeCategoria(regla, precioUnitario) {
      if (!regla.umbralUT) return { alicuota: regla.alicuota, motivo: regla.categoria + '.' };
      const umbralBs = r2(regla.umbralUT * inv.ut()), precio = num(precioUnitario), sobre = precio > umbralBs;
      return {
        alicuota: sobre ? regla.alicuota : regla.debajo ?? 'G',
        motivo: precio > 0
          ? regla.categoria + ': precio unitario ' + (sobre ? 'mayor' : 'igual o menor') + ' a ' + regla.umbralUT.toLocaleString('es-VE') + ' UT (Bs. ' + inv.fmt(umbralBs) + ').'
          : regla.categoria + ': lleva la alícuota adicional si el precio unitario supera ' + regla.umbralUT.toLocaleString('es-VE') + ' UT (Bs. ' + inv.fmt(umbralBs) + ').',
      };
    },

    /* ---------- Factura de ejemplo (EUR, 4 ítems, las 4 alícuotas) ---------- */
    // Precios escritos en EUR; en Bs. salen a la tasa BCV. Ver EJEMPLO-FACTURA-MULTIITEM.md (cifras verificadas con pruebas).
    ejemploItems() {
      return [
        { key: 1, descripcion: 'Servicio de consultoría tecnológica', cantidad: '2', precio: '', alicuota: 'G', precioDivisa: '450,00' },
        { key: 2, descripcion: 'Libros técnicos impresos', cantidad: '5', precio: '', alicuota: 'E', precioDivisa: '18,50' },
        { key: 3, descripcion: 'Servicio de transporte (alícuota reducida de ejemplo)', cantidad: '1', precio: '', alicuota: 'R', precioDivisa: '120,00' },
        { key: 4, descripcion: 'Reloj de lujo', cantidad: '1', precio: '', alicuota: 'A', precioDivisa: '2.500,00' },
      ];
    },
    cargarEjemplo(draft) {
      const code = 'EUR', items = inv.ejemploItems().map(it => ({ ...it, ...inv.precioDesdeDivisa(it.precioDivisa, code) }));
      return { ...draft, moneda: code, items, promociones: [] };
    },
    // «Generar factura» desde una guía de despacho u orden de entrega (ver Dispatch.proto.js, dpGenerarFactura): carga los bienes del
    // documento en una factura NUEVA y vacía. Es idempotente (React puede iniciar el estado dos veces) y no toca una factura ya empezada.
    aplicarDespacho(draft) {
      const g = window.__sntDesdeDespacho;
      if (!g || !draft || draft.receptor || (draft.items ?? []).length !== 1 || (draft.items[0].descripcion ?? '').trim()) return draft;
      return { ...draft, items: g.items.map((it, i) => ({ key: i + 1, descripcion: it.descripcion, cantidad: it.cantidad, precio: it.precio || '', alicuota: 'G' })) };
    },
    // Marco rojo de un campo con error (para los campos de monto, que no reciben la propiedad `error`).
    sxError: { '& .MuiOutlinedInput-notchedOutline': { borderColor: '#C62828', borderWidth: '2px' }, '& .MuiInputLabel-root': { color: '#C62828' } },
  };

  window.__sntInv = inv;
  inv.cargarPerfil();
  inv.cargarTasaUsd();
  if (inv.perfilActivo() && !inv.tipoDemo()) inv.activarPerfil(inv.perfilActivo().id);
})();

/* Menú de la cuenta (arriba a la derecha): perfiles de demostración para probar cada tipo de contribuyente.
 * Cambiar de perfil solo cambia el tipo de emisor de la factura (IGTF y leyendas); la cuenta de la sesión sigue siendo la misma.
 * Usa del chunk: $ (jsx), Q (React), J (Box), X (Typography), rn (MenuItem), Q_ (estilo del título de sección). */
function InvPerfilesDemo({ onPick }) {
  const inv = window.__sntInv;
  const [, bump] = (0, Q.useState)(0);
  (0, Q.useEffect)(() => {
    const h = () => bump(x => x + 1);
    window.addEventListener('snt-emisor-tipo', h);
    window.addEventListener('snt-prefs', h);
    return () => { window.removeEventListener('snt-emisor-tipo', h); window.removeEventListener('snt-prefs', h); };
  }, []);
  if (!inv) return null;
  const actual = inv.tipo();
  const pr = inv.prefs();
  const perfiles = [
    { tipo: 'ORDINARIO', ini: 'CO', nombre: 'Contribuyente ordinario', detalle: 'No percibe IGTF' },
    { tipo: 'ESPECIAL', ini: 'CE', nombre: 'Contribuyente especial', detalle: 'Percibe IGTF (3 %) sobre lo pagado en divisas' },
    { tipo: 'FORMAL', ini: 'CF', nombre: 'Contribuyente formal', detalle: 'Sin crédito fiscal: la factura lleva leyenda' },
    { tipo: null, ini: 'RIF', nombre: 'Según mi RIF', detalle: 'Por validar: aún no disponible', off: true },
  ];
  return (0, $.jsxs)($.Fragment, {
    children: [
      (0, $.jsx)(X, { sx: { ...Q_, mt: 1.5 }, children: 'Perfiles de demostración' }),
      ...perfiles.map(pf => {
        const sel = !pf.off && pf.tipo === actual;
        return (0, $.jsxs)(rn, {
          role: 'option', 'aria-selected': sel, disabled: !!pf.off, 'data-testid': 'perfil-demo-' + (pf.tipo ?? 'rif'),
          onClick: pf.off ? void 0 : () => { inv.setTipoDemo(pf.tipo); onPick?.(); },
          sx: { mx: 1.5, mb: 0.5, gap: 1.5, borderRadius: 1.5, border: '1.5px solid', borderColor: sel ? '#3158B833' : 'divider', bgcolor: sel ? '#EEF3FF' : void 0, '&.Mui-disabled': { opacity: 0.6 } },
          children: [
            (0, $.jsx)(J, { 'aria-hidden': 'true', sx: { width: 36, height: 36, flexShrink: 0, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: '#fff', bgcolor: sel ? 'secondary.main' : 'text.secondary' }, children: pf.ini }),
            (0, $.jsxs)(J, { sx: { flex: 1, minWidth: 0 }, children: [
              (0, $.jsx)(X, { variant: 'caption', noWrap: !0, sx: { display: 'block', fontWeight: 600, color: 'text.primary' }, children: pf.nombre }),
              (0, $.jsx)(X, { variant: 'caption', sx: { display: 'block', color: 'text.secondary', whiteSpace: 'normal', lineHeight: 1.3 }, children: pf.detalle }),
            ] }),
          ],
        }, pf.ini);
      }),
      (0, $.jsx)(X, { sx: { ...Q_, mt: 1.5 }, children: 'Mis perfiles de facturación' }),
      ...pr.perfiles.map(pf => {
        const sel = pf.id === pr.perfilActivo;
        return (0, $.jsxs)(rn, {
          role: 'option', 'aria-selected': sel, 'data-testid': 'mi-perfil-' + pf.id, onClick: () => { inv.activarPerfil(pf.id); onPick?.(); },
          sx: { mx: 1.5, mb: 0.5, gap: 1.5, borderRadius: 1.5, border: '1.5px solid', borderColor: sel ? '#3158B833' : 'divider', bgcolor: sel ? '#EEF3FF' : void 0 },
          children: [
            (0, $.jsx)(J, { 'aria-hidden': 'true', sx: { width: 36, height: 36, flexShrink: 0, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: '#fff', bgcolor: sel ? 'secondary.main' : 'text.secondary' }, children: pf.nombre.slice(0, 2).toUpperCase() }),
            (0, $.jsxs)(J, { sx: { flex: 1, minWidth: 0 }, children: [
              (0, $.jsx)(X, { variant: 'caption', noWrap: !0, sx: { display: 'block', fontWeight: 600, color: 'text.primary' }, children: pf.nombre }),
              (0, $.jsx)(X, { variant: 'caption', sx: { display: 'block', color: 'text.secondary', whiteSpace: 'normal', lineHeight: 1.3 }, children: 'Contribuyente ' + inv.TIPOS[pf.tipo].toLowerCase() }),
            ] }),
          ],
        }, pf.id);
      }),
      (0, $.jsx)(rn, {
        'data-testid': 'administrar-perfiles', onClick: () => { inv.irA('/invoicing/issued?perfiles=lista'); onPick?.(); },
        sx: { mx: 1.5, mb: 0.5, borderRadius: 1.5, fontSize: 13, fontWeight: 600, color: 'secondary.main' },
        children: pr.perfiles.length ? 'Administrar perfiles…' : 'Crear perfiles de facturación…',
      }),
    ],
  });
}
