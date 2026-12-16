// Ejecutar: node --test prototype/invoice/react/bcvCurrency.test.ts   (Node 23.6+ ejecuta TypeScript sin compilar)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  BCV_RATES, BCV_RATES_DATE, CURRENCY_OPTIONS, DEFAULT_CURRENCY, formatAmount, formatMoney, formatRate, foreignReference,
  legalLegend, lineAmount, parseAmount, parseRate, priceFromForeign, rateBadge, rateOf, repriceItems,
  subtotalsByAliquot, summarizeItem, toBolivares, toForeign, vatOf,
} from './bcvCurrency.ts';
import type { DraftItem } from './bcvCurrency.ts';

test('arranca en bolívares y solo ofrece las 5 divisas BCV', () => {
  assert.equal(DEFAULT_CURRENCY, 'BS');
  assert.deepEqual(CURRENCY_OPTIONS.map(o => o.code), ['BS', 'USD', 'EUR', 'CNY', 'TRY', 'RUB']);
  assert.deepEqual(Object.keys(BCV_RATES).sort(), ['CNY', 'EUR', 'RUB', 'TRY', 'USD']);
});

test('tasas BCV del día con 4 decimales', () => {
  assert.equal(BCV_RATES_DATE, '2026-12-11');
  assert.deepEqual({ ...BCV_RATES }, { EUR: '1014.0371', CNY: '140.6446', TRY: '18.3834', RUB: '11.4028', USD: '939.3233' });
  assert.equal(parseRate('1014.0371'), 10140371n);
  assert.equal(parseRate('939,3233'), 9393233n);
  assert.equal(formatRate(rateOf('USD')), '939,3233');
  assert.equal(formatRate(rateOf('EUR')), '1.014,0371');
  assert.equal(formatRate(rateOf('CNY')), '140,6446');
  assert.equal(formatRate(rateOf('TRY')), '18,3834');
  assert.equal(formatRate(rateOf('RUB')), '11,4028');
  assert.equal(rateBadge('USD', rateOf('USD')), 'Tasa BCV del día: 939,3233 Bs./USD');
  // Valores oficiales del BCV con 8 decimales → se redondean a 4 (half up)
  assert.equal(parseRate('1014.03707528'), 10140371n);
  assert.equal(parseRate('140.64463144'), 1406446n);
  assert.equal(parseRate('18.38335217'), 183834n);
  assert.equal(parseRate('11.40277894'), 114028n);
  assert.equal(parseRate('939.32330000'), 9393233n);
});

test('una tasa con más de 4 decimales se redondea a 4', () => {
  assert.equal(parseRate('938.40374'), 9384037n);
  assert.equal(parseRate('938.40375'), 9384038n);
  assert.equal(parseRate(938.4037), 9384037n);
  assert.throws(() => parseRate('abc'));
});

test('formato venezolano: punto de miles y coma decimal', () => {
  assert.equal(formatAmount(25000000n), '250.000,00');
  assert.equal(formatAmount(-40000n), '-400,00');
  assert.equal(formatMoney(533n, 'USD'), '5,33 USD');
  assert.equal(formatMoney(123456n, 'BS'), '1.234,56 Bs.');
  assert.equal(parseAmount('5.000'), 500000n);
  assert.equal(parseAmount('1.234,56'), 123456n);
  assert.equal(parseAmount('12,5'), 1250n);
  assert.equal(parseAmount('0,005'), 1n);
  assert.equal(parseAmount(''), 0n);
});

test('conversión exacta con la tasa de 4 decimales', () => {
  // 10,00 USD × 939,3233 = 9.393,233 → 9.393,23 Bs.
  assert.equal(toBolivares(1000n, rateOf('USD')), 939323n);
  // 1 EUR = 1.014,0371 → 1.014,04 Bs.
  assert.equal(toBolivares(100n, rateOf('EUR')), 101404n);
  // 5.000,00 Bs. / 939,3233 = 5,3229… → 5,32 USD
  assert.equal(toForeign(500000n, rateOf('USD')), 532n);
  assert.equal(lineAmount('3', 937354n), 2812062n);
  assert.equal(lineAmount('1,5', 1000n), 1500n);
});

test('precio escrito en divisa: el precio en Bs. es el que va a la factura', () => {
  assert.deepEqual(priceFromForeign('10', 'USD', rateOf('USD')), { precioDivisa: '10', precio: '9.393,23' });
  assert.deepEqual(priceFromForeign('', 'USD', rateOf('USD')), { precio: '', precioDivisa: '' });
});

test('cambiar de moneda convierte los precios y volver a Bs. conserva el precio en Bs.', () => {
  const items: DraftItem[] = [{ key: 1, descripcion: 'Reloj', cantidad: '1', precio: '5.000', alicuota: 'A' }];
  const usd = repriceItems(items, 'USD');
  assert.equal(usd[0].precioDivisa, '5,32');
  assert.equal(usd[0].precio, '4.997,20'); // 5,32 × 939,3233 = 4.997,2
  const bs = repriceItems(usd, 'BS');
  assert.equal(bs[0].precio, '4.997,20');
  assert.equal('precioDivisa' in bs[0], false);
});

test('IVA por ítem y subtotales por alícuota (16 % + 15 % separados)', () => {
  assert.deepEqual(vatOf(500000n, 'A'), { base: 500000n, vat: 80000n, additional: 75000n, total: 155000n });
  assert.deepEqual(vatOf(40000n, 'G'), { base: 40000n, vat: 6400n, additional: 0n, total: 6400n });
  assert.equal(vatOf(10000n, 'R').total, 800n);
  assert.equal(vatOf(10000n, 'E').total, 0n);
  const items: DraftItem[] = [
    { key: 1, descripcion: 'Reloj', cantidad: '1', precio: '5.000', alicuota: 'A' },
    { key: 2, descripcion: 'Correa', cantidad: '1', precio: '400', alicuota: 'G' },
    { key: 3, descripcion: 'Libro', cantidad: '2', precio: '50', alicuota: 'E' },
  ];
  const s = items.map(i => summarizeItem(i, 'BS'));
  assert.equal(s[0].aliquotLabel, '16 % + 15 % adicional');
  assert.equal(s[0].amountForeign, null);
  assert.deepEqual(subtotalsByAliquot(s).map(x => [x.label, x.base, x.vat, x.additional]), [
    ['Exento', 10000n, 0n, 0n],
    ['16 %', 40000n, 6400n, 0n],
    ['16 % + 15 % adicional', 500000n, 80000n, 75000n],
  ]);
  const u = repriceItems(items, 'USD').map(i => summarizeItem(i, 'USD'));
  assert.equal(u[0].amountForeign, 532n);
  assert.equal(u[2].amountForeign, 10n); // 2 × 0,05 USD
  assert.equal(u[2].amountBs, 9394n); // 2 × 46,97 Bs.
});

test('leyenda legal con la divisa, el total referencial y la tasa', () => {
  const ref = foreignReference(681242n, 'USD');
  assert.deepEqual(ref, { codigo: 'USD', tasa: '939.3233', totalDivisa: 725n });
  assert.equal(
    legalLegend(ref),
    'Documento emitido en moneda de curso legal (Bolívares - Bs.) de conformidad con el Art. 128 de la Ley del BCV, ' +
      'Art. 25 de la Ley del IVA y las Providencias Administrativas SNAT/2011/00071 y SNAT/2024/000102. ' +
      'Monto referencial en USD: 7,25 a la tasa oficial BCV del día de Bs. 939,3233 por USD.',
  );
  assert.equal(legalLegend(foreignReference(101734n, 'EUR')).endsWith('Monto referencial en EUR: 1,00 a la tasa oficial BCV del día de Bs. 1.014,0371 por EUR.'), true);
});

test('ningún texto generado usa el símbolo de dólar', () => {
  const textos = [
    ...CURRENCY_OPTIONS.map(o => o.label),
    formatMoney(533n, 'USD'), rateBadge('USD', rateOf('USD')), legalLegend(foreignReference(681242n, 'USD')),
  ];
  for (const t of textos) assert.equal(t.includes('$'), false, t);
});

// Caso de demostración (EJEMPLO-FACTURA-MULTIITEM.md): 4 ítems en EUR con las 4 alícuotas, tasa BCV 1.014,0371 del 11/12/2026.
// Cifras calculadas aparte, a mano, con el redondeo half-up al céntimo en cada paso (precio por unidad → línea → IVA por alícuota).
test('factura de ejemplo en EUR: 4 ítems, 4 alícuotas, una sola tasa', () => {
  const rate = rateOf('EUR');
  const euros: Array<[string, string, DraftItem['alicuota'], string]> = [
    ['2', '450,00', 'G', '456.316,70'],     // 450 × 1.014,0371 = 456.316,695 → 456.316,70
    ['5', '18,50', 'E', '18.759,69'],       // 18,50 × 1.014,0371 = 18.759,68635 → 18.759,69
    ['1', '120,00', 'R', '121.684,45'],     // 121.684,452 → 121.684,45
    ['1', '2.500,00', 'A', '2.535.092,75'], // exacto
  ];
  const items: DraftItem[] = euros.map(([cantidad, eur, alicuota], i) => ({
    key: i + 1, descripcion: `Ítem ${i + 1}`, cantidad, alicuota, ...priceFromForeign(eur, 'EUR', rate), precio: '',
  } as DraftItem)).map((it, i) => ({ ...it, ...priceFromForeign(euros[i][1], 'EUR', rate) }));
  assert.deepEqual(items.map(i => i.precio), euros.map(e => e[3]));
  const res = items.map(i => summarizeItem(i, 'EUR'));
  assert.deepEqual(res.map(r => formatAmount(r.amountBs)), ['912.633,40', '93.798,45', '121.684,45', '2.535.092,75']);
  assert.deepEqual(res.map(r => formatAmount(r.amountForeign ?? 0n)), ['900,00', '92,50', '120,00', '2.500,00']);
  const sub = subtotalsByAliquot(res);
  const por = (a: string) => sub.find(s => s.aliquot === a)!;
  assert.equal(formatAmount(por('G').vat), '146.021,34');                       // 912.633,40 × 16 %
  assert.equal(formatAmount(por('R').vat), '9.734,76');                         // 121.684,45 × 8 %
  assert.equal(formatAmount(por('E').vat + por('E').additional), '0,00');
  assert.equal(formatAmount(por('A').vat), '405.614,84');                       // 2.535.092,75 × 16 %
  assert.equal(formatAmount(por('A').additional), '380.263,91');                // 31 % = 785.878,75 menos el 16 %
  const base = sub.reduce((s, x) => s + x.base, 0n), iva = sub.reduce((s, x) => s + x.vat + x.additional, 0n);
  assert.equal(formatAmount(base), '3.663.209,05');
  assert.equal(formatAmount(iva), '941.634,85');
  assert.equal(formatAmount(base + iva), '4.604.843,90');
  // Total referencial en EUR (solo informativo): 4.604.843,90 / 1.014,0371 = 4.541,10
  const ref = foreignReference(base + iva, 'EUR');
  assert.equal(formatAmount(ref.totalDivisa), '4.541,10');
  assert.equal(ref.tasa, '1014.0371');
});
