# Portal del Contribuyente — copia local del entorno de desarrollo

Réplica local del build desplegado en `https://d38qgt4tt9l9li.cloudfront.net`, más prototipos de cambios.

## Arrancar

```powershell
npm start        # copia idéntica + prototipos, con el backend de desarrollo
npm run demo     # igual, pero libros y documentos (facturas y notas) usan datos de demostración
```

Con `npm run demo`, la factura de prueba está en http://localhost:5180/invoicing/issued?documento=demo-fac-0101 (botón "Nota de crédito").

`npm run demo` también simula, **solo en local**, un certificado de facturación activo y la firma: en «Nueva factura» se puede emitir de punta a punta. El portal guarda una proforma de demostración y, en la ventana de firma, el botón «Simular la firma en la app (demostración)» hace de teléfono. Lo emitido vive en memoria hasta reiniciar el servidor.

Abre http://localhost:5180 (puerto por defecto; para otro: `$env:PORT=5190; npm start`). El backend permite **una sola sesión por usuario**: entrar en el original cierra la sesión local y viceversa.

## Qué hay aquí

- `site/` — el build desplegado, byte a byte. **No se edita.**
- `overrides/` — archivos modificados (prototipos). El servidor los sirve en lugar de los de `site/`. Se generan; no se editan a mano.
- `prototype/` — código fuente legible de los prototipos y el script que genera `overrides/` (`npm run build:overrides`).
- `mock/books.mjs`, `mock/documents.mjs`, `mock/dispatch.mjs`, `mock/firmas.mjs` — datos de demostración de libros, facturas/notas/proformas, órdenes/guías y firma simulada (solo con `npm run demo`; lo que se emite vive en memoria hasta reiniciar).
- `server.mjs` — servidor Node sin dependencias: sirve `overrides/` y `site/`, hace de SPA, reescribe `API_URL` en `/config.js` y reenvía `/api/*` al backend de desarrollo.

Si cambias un prototipo: `npm run build:overrides` y recarga la página.

## Prototipo: Libros de Compras y Ventas

Fuente: `prototype/books/BooksPage.proto.js` → `overrides/assets/BooksPage-BleUScdo.js`.
Base legal: Reglamento General de la Ley del IVA, arts. 70-78; Providencias SNAT/2011/0071 y SNAT/2015/0049.

| Requisito | Cómo queda |
|---|---|
| Separación contribuyentes / no contribuyentes (ventas) | Dos secciones con subtotal propio, y cuadro "Por tipo de comprador" con los totales del backend |
| Notas de débito suman, notas de crédito restan | Los montos de NC se muestran y suman en negativo, venga el dato con o sin signo |
| IVA 16 % y 15 % adicional separados | La alícuota adicional (31 %) se desglosa en columnas "IVA 16 %" e "IVA 15 % adic." |
| Columnas del Art. 72 (ventas) | N° oper., fecha, RIF, nombre, N° y fecha de comprobante de retención, tipo (FAC/ND/NC/RZ), N° documento, N° control, N° doc. afectado, total, no gravadas, exportación, base e IVA por alícuota, IVA retenido |
| Columnas del Art. 74 (compras) | Igual, más tipo de transacción (01-04), compras sin derecho a crédito, importaciones (IMP) y IVA retenido al vendedor |
| Resumen del período (Arts. 73 y 75) | Cuadro al final de cada libro, desglosado por alícuota (no un solo IVA global), con ajustes por ND/NC e IVA retenido |
| Orden cronológico (Art. 71) | Asientos ordenados por fecha de emisión |
| Excel y PDF | Mismas columnas legales, secciones, subtotales y cuadro resumen; PDF en oficio horizontal |

### Datos que el backend debería añadir por renglón

Hoy la API de libros no los envía; el prototipo los usa si llegan y, si no, aplica la regla indicada:

| Campo propuesto | Libro | Si no viene |
|---|---|---|
| `contribuyente` (bool) | Ventas | Se estima: RIF J/G/C o con comprobante de retención = contribuyente. Se marca "clasificación estimada" y se avisa si no cuadra con `totales.contribuyente/noContribuyente` |
| `tipoDocumento` (`FAC`/`ND`/`NC`/`RZ`/`IMP`) | Ambos | Se deduce de `numeroNotaCredito`, `numeroNotaDebito`, `numeroReporteZ`, `importacion` |
| `exportacion` (monto) | Ventas | 0 (el total del resumen sí viene en `resumen.ventasExportacion`) |
| `numeroReporteZ`, `facturaDesde`, `facturaHasta` | Ventas | No se puede registrar el Reporte Z como renglón |
| `importacion` (bool), `numeroPlanillaImportacion` | Compras | Las importaciones se ven como compras internas |
| `sinDerechoCredito` (monto) | Compras | Solo exentas, exoneradas y no sujetas |

## Prototipo: Notas de crédito

Matriz de cumplimiento normativo (Providencias 00071 y 000102, brechas y preguntas para el Equipo Tributario): [CUMPLIMIENTO-NOTAS.md](CUMPLIMIENTO-NOTAS.md).

Fuente: `prototype/credit-notes/CreditNote.proto.js` → reemplaza el editor de nota de crédito en `overrides/assets/DocumentsRoute-D1lkfvub.js` (la nota de débito sigue con el editor original). Los textos compartidos (alícuota, PDF, motivos) se parchean en `prototype/build-overrides.mjs`.

| Requisito | Cómo queda |
|---|---|
| Solo devolución, anulación o error en el precio | Selector "Tipo de ajuste" con esos tres casos. Se quitó "Descuento posterior" de la lista de motivos |
| Bloquear descuentos posteriores a la venta | Aviso fijo y el formulario no avanza si el motivo menciona descuento, rebaja o bonificación |
| Motivo de texto libre, por defecto "Ajuste" | Campo "Motivo" (hasta 250 caracteres) prellenado con "Ajuste"; viaja en la solicitud, el PDF y el XML |
| Cantidad exacta devuelta por línea | Devolución: "Cantidad devuelta" por ítem (máx. lo que queda por devolver). Error de precio: unidades afectadas + diferencia por unidad. Anulación: todo el saldo, bloqueado. El PDF muestra la columna "Cant. dev." y el "Tipo de ajuste" |
| Varias notas por factura, tope en la base imponible | Se muestran base, ya acreditado, saldo y notas anteriores; cada línea controla unidades y base restantes y la nota no puede superar el saldo de la base. Sin saldo, la factura ya no admite notas |
| Alícuota suntuaria "16 % + 15 % adicional", nunca "31 %" | En el formulario, resumen, PDF (columna "16%+15%" y totales con IVA 16 % y 15 % adicional por separado), nueva factura, catálogo y retenciones |
| Sin marcas (R)/(A) | La columna Alíc. del PDF muestra 16 % / 8 % / 16%+15% / Exento (el ítem exento conserva su "(E)") |
| Montos en Bs. con referencia en divisas | Todo en Bs.; equivalente en USD solo informativo, a la tasa BCV de la factura original |
| Libro de Ventas | Ya cubierto por el prototipo de libros (NC en negativo, contribuyentes / no contribuyentes, IVA 16 % y 15 % adic.) |
| Reverso del IGTF (pendiente: Equipo Tributario) | Parametrizable con `window.__ENV__.NC_IGTF_REVERSO`: `PENDIENTE` (por defecto: no se incluye, se informa el monto proporcional), `PROPORCIONAL` (se reversa la parte proporcional al total acreditado) o `NO_REVERSAR` |

En modo demo la nota no se firma: el paso de revisión muestra la solicitud que se enviaría al backend.

### Campos que el backend debería aceptar / devolver

| Campo propuesto | Dónde | Para qué |
|---|---|---|
| `tipoAjuste` (`DEVOLUCION`/`ANULACION`/`ERROR_PRECIO`) | Solicitud y documento NC | Clasificar el caso sin depender del texto del motivo (hoy la anulación se detecta comparando `motivo` con "Anulación de la operación") |
| `items[].lineaFactura`, `items[].cantidadFacturada` | Solicitud y documento NC | Controlar unidades devueltas por línea en notas sucesivas |
| `reversoIgtf` `{modo, monto}` | Solicitud | Tratamiento del IGTF cuando se defina |
| Validación del saldo de base imponible | Backend | El tope debe aplicarse también en el servidor |

Pendiente de revisar al pasarlo al repo: en la firma por QR, el portal original rearma los ítems a partir de `lineas` (línea, monto) y podría perder la cantidad devuelta.

## Prototipo: Órdenes de Entrega y Guías de Despacho (electrónicas)

Fuente: `prototype/dispatch/Dispatch.proto.js` (se inserta en `overrides/assets/DocumentsRoute-D1lkfvub.js`) y `mock/dispatch.mjs`.
Base legal: Providencia SNAT/2011/0071, arts. 13, 22 y 23. Acceso: menú lateral "Órdenes y guías de despacho" (`/invoicing/issued?despacho=lista`) y la tarjeta "Despacho de la mercancía" en el detalle de cada factura emitida.

| Requisito | Cómo queda |
|---|---|
| Orden de Entrega vs. Guía de Despacho | Orden de entrega: sobre una factura ya emitida (entregas posteriores o parciales) o traslado interno sin venta. Guía de despacho: bienes aún sin facturar; no admite factura al emitirse |
| 1. Denominación | "ORDEN DE ENTREGA" / "GUÍA DE DESPACHO" en la cabecera de pantalla y PDF |
| 2. Numeración | Número consecutivo por tipo y número de control asignado por el sistema (emisión electrónica) |
| 3. Emisor | Razón social, RIF y domicilio fiscal |
| 4. Fecha | Fecha y hora de emisión y salida |
| 5. Destinatario | RIF o cédula (validado), nombre y dirección exacta de destino (se propone la del cliente de la factura, editable) |
| 6. Bienes | Cantidad, unidad de medida y descripción, sin precios ni IVA. En la orden con factura, cada línea muestra facturado / ya entregado / pendiente y no deja entregar más de lo pendiente |
| 7. Transporte | Placa, vehículo (marca, modelo, color), nombre y cédula del conductor, todos obligatorios |
| 8. Motivo del traslado | Venta, Consignación, Traslado entre almacenes, Reparación, Devolución u Otro (con descripción). La orden con factura es por venta; el traslado interno no admite venta |
| 9. Datos de imprenta | Al ser electrónico se sustituyen por la leyenda del número de control asignado por el SENIAT (texto parametrizable con `window.__ENV__.DESPACHO_LEYENDA`) |
| Cruce con la factura (art. 13) | En la guía pendiente se registra la factura emitida (solo facturas de la fecha de la guía en adelante). La factura muestra la leyenda "Ampara la Guía de Despacho Nº … del …" y su tarjeta lista las guías |
| No van al Libro de Ventas | No generan débito fiscal ni renglones en los libros; se indica en la lista y en el documento |
| Acompañamiento en tránsito | Leyenda en el documento y aviso en la lista; PDF descargable para imprimir |

### Endpoints (contrato del core, alineado el 15/12/2026)

Mismas rutas y campos que la demo de Guillermo (`demo-oe-gd-local.zip`, rama `feature/fe_despacho-flujo-unico` del core). Prefijo `/api/invoicing`:

| Endpoint | Uso |
|---|---|
| `GET /dispatches` | Lista (filtros `tipo`, `estado`, `facturacion`) |
| `POST /dispatches` | Emite y firma. **Cabecera `Idempotency-Key` obligatoria.** Cuerpo: `{tipo, facturaId? | motivo, motivoDescripcion?, emisor{nombre,domicilio}, destinatario?{rif,nombre}, conPrecios?, direccionDestino, fechaTraslado, transporte{placa,vehiculo?,conductorCedula,conductorNombre}, lineas[{lineaFactura?, cantidad, unidad, descripcion?, precioUnitario?, pesoUnitarioKg?, pesoTotalKg?}]}` |
| `GET /dispatches/{id}`, `/xml` | Detalle y XML |
| `POST /dispatches/{id}/delivery` | Marca entregada |
| `POST /dispatches/{id}/void` | Anula: `{motivo}` (≤ 250) |
| `POST /dispatches/{id}/invoice` | Vincula la factura que lo cita: `{facturaId}` |
| `GET /documents/{facturaId}/dispatches` | Entregado y pendiente por línea + despachos de la factura |

Errores como problema JSON `{title,status,codigo,detail}` (códigos como `PRECIO_REQUERIDO`, `ENTREGA_EXCEDE_PENDIENTE`, `DESPACHO_ENTREGADO`…). La factura que se genera desde un despacho lo cita: la proforma lleva `despachoReferido` (o `guiaReferida`, mismo id; solo en `--demo`, vía `PROTOTIPO_CAMPOS`). **Como el core, la cita se valida al guardar la proforma** (422 `GUIA_NO_DISPONIBLE`, `DESPACHO_NO_FACTURABLE`, `DESPACHO_YA_FACTURADO`, `FACTURA_NO_COINCIDE_DESPACHO` —mismas líneas, descripción y cantidad—; 400 `SOLICITUD_INVALIDA` si los dos campos difieren) y **el despacho se vincula al emitir la factura** (`dpcAlFacturar`). `POST /invoice` queda como respaldo idempotente.

**Firma (`--demo`):** `POST /dispatches` exige `firmaDispositivo` (app/QR) o un `pin`. El PIN de la cuenta demo es `Fact#2026x`; 5 fallos seguidos bloquean la firma 15 min (423 `PIN_BLOQUEADO`, con la hora) y un PIN malo no gasta número. Sin firma o con PIN incorrecto: 422 `PIN_INVALIDO` («Le quedan N intentos»). El emisor (`emisor.nombre` y `emisor.domicilio`) lo manda el cliente: si falta, 422 `EMISOR_REQUERIDO` / `DOMICILIO_EMISOR_REQUERIDO`. Como el core real: más de 500 líneas → 400 `SOLICITUD_INVALIDA`; RIF mal formado → 422 `RIF_INVALIDO`; saltos de línea o tabuladores en dirección, unidad o descripción → 422 `DESPACHO_TEXTO_INVALIDO`; entregar dos veces → 422 `DESPACHO_YA_ENTREGADO`. Todas las fechas de los despachos salen en hora de Caracas (`-04:00`) y llevan `rangoControl: null`, como el core. Pruebas repetibles en `pruebas-contrato/`.

Sin estos endpoints (`npm start`) se usa el respaldo local del navegador (ver más abajo). Pendiente de definir: elegir el despacho al emitir la factura (hoy se vincula al firmarla) y si se exige factura posterior en un plazo.

## Prototipo: Cambios críticos de factura

Fuente: `prototype/invoice/invoice-rules.js` (reglas compartidas en `window.__sntInv`, se anexa a `index-CVFu6HZY.js`), `prototype/invoice/NewInvoice.proto.js` (editor) y parches en `invoiceDraft`, `NewInvoicePage` y `exchangeRate` (PDF y resumen), en `prototype/build-overrides.mjs`.

| Requisito | Cómo queda |
|---|---|
| Alícuota suntuaria | Siempre «16 % + 15 % adicional» en editor, resumen, PDF y libros; nunca «31 %» ni marcas (R)/(A) |
| Alícuota sugerida | Debajo del IVA de cada ítem: sugerencia por tipo de bien y umbral de precio en UT, con botón «Usar la sugerida». Ej.: reloj de Bs. 5.000 > 100 UT → 16 % + 15 % |
| Promociones y regalos | El bien regalado es un ítem normal (precio e IVA: baja inventario y declara el IVA). «Agregar promoción o regalo» crea una línea negativa que rebaja el total a pagar sin tocar la base ni el IVA. Tope: precio del bien con su IVA. Sale en el resumen, en «Cobrar» y en el PDF (línea y fila «Promociones y regalos») |
| Moneda | La factura es en Bs.; el USD es una columna referencial y el PDF lo dice bajo la tasa BCV. Una factura emitida guarda sus montos: no se recalcula |
| IGTF | El 3 % solo se suma si el emisor es contribuyente especial. En pago en divisas o mixto, el monto en divisas se registra siempre (`montoDivisas`) |
| Providencia 93 | El PDF cita las Providencias SNAT/2011/00071 y SNAT/2024/000102; si una leyenda del backend cita la 93, se reemplaza |
| Contribuyente formal | Leyenda destacada en el PDF |
| Numeración | Al migrar desde imprenta digital, la numeración de facturas del emisor arranca en 00000001 (el simulador lo hace). El número de control sigue el correlativo anterior: **pendiente de validar** |

Tipo de contribuyente del emisor: se lee del perfil (`taxpayerType.id` 10 o 12 = especial). Formal no se puede deducir del perfil hoy. En el paso «Cliente» del editor hay chips para probar ordinario / especial / formal.

Configurable en `config.js` (`window.__ENV__`), sin recompilar:

| Variable | Uso | Por defecto |
|---|---|---|
| `EMISOR_TIPO` | Fuerza `ORDINARIO`, `ESPECIAL` o `FORMAL` | según el perfil |
| `LEYENDA_NORMA` | Texto normativo del pie del PDF | Providencias 00071 y 000102 |
| `LEYENDA_CONTRIBUYENTE_FORMAL` | Leyenda de los formales | «CONTRIBUYENTE FORMAL · SIN DERECHO A CRÉDITO FISCAL» |
| `UT_BS` | Valor de la UT en Bs. | 43 |
| `ALICUOTA_REGLAS` | Tabla `[{categoria, patron, alicuota, umbralUT?, debajo?}]` | tabla referencial (relojes y joyas 100 UT, vehículos 3.000 UT, motos 1.000 UT, embarcaciones, aeronaves, armas → adicional; alimentos básicos, medicamentos y libros → exento) |

Campos propuestos para el backend (solicitud y documento): `promociones[{descripcion, monto, lineaRegalo}]`, `totales.promociones`, `totales.totalNeto`, `emisorTipo` / `emisor.tipoContribuyente`, `emisor.contribuyenteFormal`. El backend debe recalcular el IGTF con la misma regla (solo especiales) y validar el tope de cada promoción.

**Por validar con el Equipo Tributario:** texto exacto de la leyenda de contribuyente formal; si un formal debe facturar sin IVA (hoy solo lleva la leyenda); categorías y umbrales en UT de la tabla de alícuotas; base legal del número de control electrónico mientras no esté vigente la Providencia 93; manejo del número de control al migrar.

## Prototipo: Moneda de referencia BCV en «Nueva factura»

Fuente única de la lógica: `prototype/invoice/react/bcvCurrency.ts` (tasas, conversiones exactas con BigInt, IVA por ítem, leyenda legal), con pruebas en `bcvCurrency.test.ts`:

```powershell
node --test prototype/invoice/react/bcvCurrency.test.ts
```

Componente para el repo: `prototype/invoice/react/NewInvoiceItemsAndSummary.tsx` (React + MUI v7, como el portal): tarjeta «Ítems» + «Resumen de la factura», en dos columnas. En el build local el mismo `bcvCurrency.ts` se convierte a JavaScript (`stripTypeScriptTypes` de Node) y se expone como `window.__sntBcv`; el editor (`NewInvoice.proto.js`) y el resumen (`InvoiceSummary.proto.js`) lo usan.

| Requisito | Cómo queda |
|---|---|
| Arranque en Bs. | Toda factura nueva empieza en «Bs. (Por defecto)»: «Precio unitario (Bs.)», «Monto (Bs.)», totales en Bs. y sin conversiones ni leyendas de divisa |
| Selector opcional | «Moneda» en la cabecera de «Ítems»: Bs., USD, EUR, CNY, TRY, RUB. Con divisa aparece el badge «Tasa BCV del día: 939,3233 Bs./USD» |
| Tasas BCV del día (4 decimales) | EUR 1.014,0371 · CNY 140,6446 · TRY 18,3834 · RUB 11,4028 · USD 939,3233 (fecha en `BCV_RATES_DATE`, hoy 2026-12-11). Se guardan como texto y se calcula con enteros; una tasa con más de 4 decimales se redondea a 4. **Cambian cada día**: se actualizan en `bcvCurrency.ts` o, sin recompilar, con `window.__ENV__.BCV_TASAS = { USD: '938.4037', ... }` |
| Ítems en divisa | «Precio unitario (USD)», «Monto (USD)» y debajo «≈ 4.996,10 Bs.». El precio en Bs. (precio en divisa × tasa, al céntimo) es el que viaja a la factura, así cantidad × precio = monto en el documento |
| Cambiar de moneda | Convierte los precios ya cargados (Bs. → divisa al céntimo, y de vuelta a Bs.); volver a Bs. conserva el precio en Bs. |
| Resumen | Cada ítem con su monto (en divisa y ≈ Bs.), su base imponible y su IVA (16 % + 15 % por separado en la adicional); subtotales «Por alícuota» (exento, 8 %, 16 %, 16 % + 15 % adicional) |
| Total a pagar | Prevalece en Bs.; debajo, «Referencial: 7,27 USD» y la tasa aplicada |
| Factura emitida | Guarda `monedaReferencia {codigo, tasa, totalDivisa}` calculado al emitir: el monto en Bs. no cambia con tasas futuras. El PDF lleva la leyenda legal (Art. 128 Ley del BCV, Art. 25 Ley del IVA, Providencias 00071 y 000102) con el monto referencial y la tasa |
| Sin símbolo de dólar | Solo códigos ISO y «Bs.». También se cambió el formateador del portal que escribía «US$» (ahora «7,27 USD») |

Solicitud propuesta al backend: los `items[].precio` siguen en Bs.; se agregan `items[].precioDivisa` y `monedaReferencia {codigo, tasa}` (la tasa BCV del día con 4 decimales, como texto). El backend calcula y guarda `monedaReferencia.totalDivisa` al emitir.

Por definir: de dónde sale la tasa del día (hoy está anclada en el código; `/api/invoicing/exchange-rate` solo da USD) y si al cambiar de moneda con precios ya cargados conviene preguntar antes de convertir (el precio en Bs. se recalcula al céntimo de la divisa).

## Límites

- Es el build compilado: el sitio no publica source maps. Los prototipos deben trasladarse al código fuente del repo `snt-design`.
- Emitir facturas reales requiere el certificado de facturación (se tramita en la app SENIAT con biometría); por eso todo se probó con `npm run demo`, que simula certificado y firma.
- `/assets/pdf.worker.mjs` y `/assets/qcms_bg.js` son textos internos de pdf.js que tampoco existen en el original.

## Nueva factura: cliente en dos pasos y perfiles de demostración (14/12/2026)

- **Paso 1 «Cliente»**: selector de prefijo (V, E, J, G, P, con su base legal en el desplegable) + número. No hay botón «Buscar»:
  al terminar de escribir (0,7 s) o al salir del campo se busca solo y aparece el nombre del cliente; «Continuar» pasa al paso 2 (y si aún no se había buscado, busca en ese momento). Para J, G y P se exige el dígito verificador (ej. 40123456-7); para V y E basta la cédula.
- **Paso 2 «Ítems»**: arriba dice «Estás facturando a …» con «Cambiar» (vuelve al paso 1, baja al campo de la cédula y la deja seleccionada para escribir encima); si el cliente es persona jurídica, aquí se completa su domicilio fiscal.
- **Campos que faltan**: al pulsar «Continuar» con datos incompletos se marcan en rojo, el aviso dice cuáles (Ítem 2: descripción y precio · Ítem 3: cantidad) y la pantalla baja sola al primero con el foco puesto.
- **Perfiles de demostración**: ya no hay botones en la tarjeta «Tipo de contribuyente». El menú de la cuenta (arriba a la derecha) lista Ordinario, Especial y Formal; «Según mi RIF» aparece deshabilitado hasta validarlo.
- Botones − / + del mismo tamaño (40 px) en facturas y notas; el selector «Moneda» sin caja blanca detrás; la fila cantidad/precio/monto se acomoda sin cortar los números.

## Prototipo: Comprobantes de retención (14/12/2026)

Menú «Comprobantes de retención» (ruta `/invoicing/received?retencion=lista`). Dos tipos: **IVA** (Prov. 0049, solo contribuyentes especiales: con otro perfil el botón sale deshabilitado) e **ISLR** (Decreto 1.808). Se puede autocompletar desde el libro de compras del mes (`/api/invoicing/books/purchases`). Calcula IVA causado y retenido (75 % / 100 %), ISLR con sustraendo, número de 14 dígitos para IVA, plazo orientativo de entrega y vista imprimible. Código: `prototype/retention/Retention.proto.js`. Criterios por validar: ver CUMPLIMIENTO-NOTAS.md, sección 6.

## Ajustes rápidos, perfiles y categorías en Nueva factura (14/12/2026)

- **Barra «Ajustes rápidos»** sobre los pasos Cliente e Ítems: perfil activo («Facturando como»), interruptor **Mostrar mi logo en el PDF** y interruptor **Precios con IVA incluido**. Todo se recuerda en este navegador (por RIF).
- **Logo en el PDF:** el logo que subes se guarda en el perfil activo y se dibuja arriba, junto al del SENIAT, solo en las facturas que emites tú y con el interruptor encendido. (El portal original no lo imprimía.)
- **Precios con IVA incluido:** escribes el precio final; la base se despeja con la alícuota del ítem (también en divisa). Si cambias la alícuota, el precio final se mantiene. El backend sigue recibiendo la base. Puede variar 1 céntimo por redondeo.
- **Multiperfil (personas naturales):** pantalla «Mis perfiles de facturación» (menú lateral o menú de la cuenta, ruta `/invoicing/issued?perfiles=lista`). Cada perfil tiene nombre comercial, actividad, tipo de contribuyente (define IGTF y leyendas) y logo. No cambia el RIF real. Código: `prototype/profiles/Profiles.proto.js`.
- **Buscador predictivo de categorías** en cada ítem: escribes «reloj», «medic», «arroz»… y sugiere la categoría con su alícuota (resaltado de coincidencias, teclado y sin tildes). La tabla es `ALICUOTA_REGLAS` (ahora con `palabras` clave opcionales).
- **Factura de ejemplo en EUR** con 4 ítems y las 4 alícuotas: ver EJEMPLO-FACTURA-MULTIITEM.md.

## Órdenes de entrega y guías de despacho sin --demo (14/12/2026)

Si el backend no ofrece `/api/invoicing/dispatches` (404/405/5xx) o no hay red, los documentos se guardan en el navegador (`localStorage`, clave `snt.despachos.v2`) con las mismas reglas del mock. En pantalla aparece el aviso «se guardan solo en este navegador». Con `--demo` siguen usándose los mocks del servidor.

## Órdenes de entrega y guías de despacho: flujo único (alineado con el core el 15/12/2026)

Se reescribió contra la demo de Guillermo (ver COMPARACION-ZIP-GUILLERMO.md). **Las citas legales no se han cotejado con la Gaceta Oficial.**

- **Un solo documento.** Orden de entrega y guía de despacho son lo mismo: el tipo solo cambia el nombre y la numeración (6 dígitos por tipo, `000001`). Ambas salen de una factura ya emitida (toda o por partes, hasta agotar lo facturado), o van antes de ella (venta por facturar), o amparan un traslado sin venta. Lo pendiente de una factura descuenta órdenes y guías vigentes.
- **Tres datos, no un estado:** vigencia (Emitida/Anulada), facturación (Pendiente/Facturada/No aplica) y entrega (`entregadaEn`). **No hay borradores ni «cerrar sin factura».**
- **Precio por motivo:** Venta → obligatorio (interruptor fijo); Traslado entre almacenes → no lleva precios ni exige destinatario (vacío = yo mismo); Reparación, Devolución, Consignación y Otro → opcional. Con factura, el precio se copia **sin IVA** y no se edita. Código: `dpcModoPrecio`.
- **Peso:** obligatorio si la unidad no es de medida (KG, TON, LT, M3); se da unitario o total.
- **Marcar entregada:** se quitó de la pantalla el 16/12/2026 (reunión); el servicio `/delivery` sigue en la API. Antes: confirmación + 15 s para deshacer (`DP_GRACIA_S`, que ahora solo rige para anular). No se anula lo ya entregado ni una venta con factura vigente. **Se mantuvo además la ventana de 15 s al anular** (pedida en la reunión; la demo de Guillermo no la tiene): es la única diferencia deliberada, pendiente de confirmar con él.
- **Facturar** (desde guía u orden): lleva a «Nueva factura» con cliente y bienes; descripción y cantidad quedan **bloqueadas** (mismas líneas que el documento), precio y cliente editables. Una factura cita un solo documento; una segunda sobre el mismo se rechaza. Si se anula la factura, el documento vuelve a quedar pendiente. Alerta de período cerrado (sin citar artículo) con casilla de aceptación. Referencia en la factura: «Ref. Guía de despacho Nº … de fecha …».
- **Campos nuevos:** fecha del traslado (no anterior a hoy), domicilio fiscal del emisor, vehículo opcional, XML descargable, huella y firma simulada. Se conservan: selector de tipo de RIF/cédula, recordar el peso por descripción.
- **Quitado respecto a antes:** borradores, cerrar sin factura, registrar a mano una factura, código de ítem, consignación facturable desde el documento.
- **Firma:** la pantalla sigue firmando con `firmaDispositivo` (simulado, «Firmar y emitir»); el servidor demo ya valida el PIN y su bloqueo si se le envía `pin` (ver arriba). Falta el diálogo de clave/QR en la pantalla.
- **Código compartido:** reglas en `prototype/dispatch/dispatch-core.mjs`, usadas por el mock (`--demo`) y el respaldo local del navegador.

### Ingreso simulado (sin backend) — 15/12/2026

Si el backend de desarrollo no deja ingresar (el 15/12 respondía 500 «Error from cloudfront» a cualquier usuario), el modo demostración abre una **sesión simulada** para seguir trabajando en las pantallas:

```
node server.mjs                   # ingreso simulado: cualquier usuario y clave (así corre Vercel)
node server.mjs --backend --demo  # intenta el backend; si responde 5xx o no hay red, sesión simulada
node server.mjs --backend         # proxy puro al backend (ingreso real)
```

- Con credenciales **rechazadas** por el backend (401/403) no se simula: se respeta el rechazo. Con un ingreso real exitoso se descarta cualquier sesión simulada.
- La sesión es una cookie `demo_sesion=1` en localhost. Mientras exista, `mock/sesion.mjs` contesta lo mínimo que pide el portal: identidad, perfil de la empresa de demostración (Comercial Demo, C.A., J-50123456-7), catálogos y tasa BCV (la tabla del prototipo). Libros, facturas, despachos, firma y certificado ya tenían sus mocks. Lo demás responde 404 «no disponible en la sesión simulada» (p. ej. el buscador de clientes por RIF).
- Con cualquier usuario y clave. Nada llega al backend ni tiene validez fiscal. Cerrar sesión borra la cookie.
- Desde el 22/12 el ingreso simulado es el comportamiento por defecto (local y Vercel); `--backend` recupera el ingreso real.

### Ajustes de la reunión del 16/12/2026 (orden y guía piden los mismos datos)

Hechos (puntos 1–12 de la reunión). Las citas legales **no se han verificado contra la Gaceta**.

- **Factura:** desaparece el interruptor «La mercancía ya está facturada»; ahora hay un buscador opcional de factura (por número, número de control, nombre del cliente o fecha). Con factura elegida funciona igual que antes (pendiente por línea, precio copiado). *Interpretación a confirmar con Teo.*
- **Sin «Marcar entregada»** ni chips/filtros «Por entregar / Entregada». En la tarjeta de la factura el lenguaje pasa a «despachado».
- **Vehículo:** tipo (lista), marca y modelo por separado, placa, número de transporte opcional. **Sin color.** Conductor: cédula con selector de tipo y botón **Consultar** (autocompleta el nombre), nombre, **contacto** numérico opcional. **Tipo de licencia automático** según el tipo de vehículo (tabla `DPC_TIPOS_VEHICULO` en `dispatch-core.mjs`): moto 2.º; automóvil, camioneta y van 3.er; camión ligero 4.º; camión pesado y gandola 5.º (regla recibida el 16/12, sin verificar).
- **Destinatario:** botón **Consultar** junto al RIF/cédula (completa nombre y, si está vacía, la dirección). Usa `GET /api/taxpayers/billing-parties/{rif}`, el mismo servicio de «Nueva factura». En la sesión simulada responde un directorio pequeño (`mock/sesion.mjs`); lo demás da 404.
- **Fecha:** se quitó «Fecha del traslado» (sale el mismo día y a la hora de emisión). El documento muestra **fecha** y **hora** de emisión por separado. *Decisión de Teo: pendiente de que Pedro la confirme.*
- **Pie** (pantalla, PDF y XML sin cambios de formato): «Este documento no da derecho a crédito fiscal. Emitido conforme a las Providencias Administrativas SNAT/2011/00071 y SNAT/2024/000102.» y la línea de imprenta y providencia del modelo de Teo (configurable con `window.__ENV__.DESPACHO_PIE`). **Se quitó el peso total** del documento y del formulario; el peso por línea se mantiene.
- **Texto:** «bien/bienes» pasa a «ítem/ítems».
- **Puntos 13–21 (segunda tanda, 16/12):** (13) la tarjeta «Despacho de la mercancía» ya no sale en el detalle de la factura emitida (el componente `DpFacturaCard` sigue en el código); (14) menú, títulos y accesos pasan a «Documentos emitidos / recibidos» (el filtro por tipo de documento ya existía); (15) «Contingencia» queda deshabilitado con la etiqueta «Próximamente»; (16) se quitaron los avisos «Datos de demostración» de la lista y del detalle de despachos; (17) se quitó «Mis perfiles de facturación» del menú y el botón «Mis perfiles» de Nueva factura; el tipo de contribuyente es ahora una línea «Tipo de contribuyente: Ordinario ⓘ» con globo de ayuda (el menú de la cuenta conserva los perfiles de demostración para probar).
- **Ajustes posteriores (16/12):** la tarjeta «Contingencia» del inicio dice «Próximamente»; en los libros de compra y venta la columna **Tipo** muestra el nombre completo (Factura, Nota de crédito…) con los mismos colores (el Excel/PDF conserva la abreviatura); **Nueva factura** tiene el botón blanco con letras azules **«Guardar como borrador»** a la izquierda de «Continuar / Cobrar». El borrador (21) se guarda solo en el navegador (localStorage, por RIF; `snt.inv.borrador.v1.*`), no es un documento ni va al servidor; al volver a Nueva factura vacía se ofrece «Recuperar» o «Descartar», y se borra al firmar. La barra compartida de pasos (`index-CVFu6HZY.js`) ahora acepta `saveLabel` y el botón de guardar es blanco en todas las pantallas que la usan.
- **Ajustes de pantalla (16/12, tarde):** se quitó el aviso «Prototipo…» de Comprobantes de retención; en la guía/orden el botón «Consultar» mide lo mismo que los campos (44 px) y «Nombre del conductor» y «Contacto» van en una fila propia, debajo de la cédula.
- **Ajustes de la reunión de las 3 p. m. (16/12):** en **Nueva factura** se quitó la barra «Mostrar mi logo en el PDF / Precios con IVA incluido» y la tarjeta del logo (los precios van siempre sin IVA); el botón «Guardar como borrador» solo aparece desde el paso de ítems; «Otro producto» pasa a **«Otro ítem»**; el **pago mixto** admite varias divisas (USD y EUR, cada una con su monto, «+ Agregar otra divisa»): la factura sigue llevando un solo monto en USD (suma convertida con las tasas BCV), así el contrato no cambia. En la **guía/orden**: precio y pesos conservan los decimales (2; pesos hasta 3); Emisor y Receptor van separados (lado a lado en escritorio, con flecha); «Nro. de contacto»; el documento sigue el formato de los demás emitidos (recuadro de emisor y destinatario) y **todos los datos (traslado, vehículo, conductor) van antes del detalle de ítems**, igual en pantalla y PDF; se quitó el aviso «Documento de demostración» del detalle. La **miga de pan** de Órdenes y guías de despacho y de Comprobantes de retención ahora muestra su propia entrada de menú (antes decía «Documentos emitidos/recibidos»).
- **Libros de compra y venta con ejemplo en Vercel/GitHub (17/12):** en local el servidor `--demo` entrega libros de demostración; en Vercel el backend real devolvía el libro vacío y no se veía cómo queda. Fuera de localhost, si el libro del período no trae renglones (o la consulta falla, salvo 401/403), la pantalla muestra el ejemplo de `mock/books.mjs` (incrustado en el chunk como `window.__sntDemoBooks`), con el aviso «Ejemplo de cómo se vería el libro… No son documentos reales». Si el libro real trae documentos, se muestra el real.
- **Firma simulada en Vercel/GitHub (16/12):** en local el servidor `--demo` confirma la firma «desde el teléfono»; en Vercel no corre ese servidor y la prueba se quedaba en «Esperando la firma en la app…». Ahora, fuera de localhost, el diálogo de firma muestra **«Simular la firma en la app (demostración)»**: la factura se arma solo en el navegador (`prototype/invoice/SimFirma.proto.js`, dentro de `useResource`), la proforma se contesta como convertida, aparece en Documentos emitidos y lleva la leyenda «Documento simulado… no tiene validez fiscal». Todo queda en `localStorage` (`snt.sim.firma.v1`); no se firma ni se envía nada al backend real. Límites: las notas de crédito/débito sobre una factura simulada no funcionan (el backend no la conoce) y el XML no existe. Para probarlo en localhost: `localStorage.setItem('snt.sim.forzar','1')`.
- **Vercel (16/12):** el login fallaba con «No se pudo iniciar sesión» porque el `config.js` desplegado trae `API_URL: "http://<proyecto>.vercel.app"` y el navegador bloquea esa petición por contenido mixto desde una página https. Ahora el cliente (`useResource`, vía `build-overrides.mjs`) sube `API_URL` a https cuando la página es https (nunca en localhost). Conviene además corregir el `config.js` del despliegue a `https://`.
- **Reunión 18/12 — «Actividades de hoy»:** (1) cliente de la factura con botón **«Consultar»** junto a la cédula/RIF: al pulsarlo muestra el cargador («Consultando…»), bloquea el tipo y el número mientras responde y avisa que con internet lento puede tardar (la búsqueda automática se mantiene); (2) **catálogo con precio**: campos «Precio» y «Moneda» (USD, EUR o Bs.) en el producto, columna «Precio» en la tabla y, al elegir el producto en la factura, el ítem sale con el precio en Bs. (USD/EUR a la tasa BCV del día). El backend del catálogo aún no guarda precio: se guarda en el navegador (`snt.catalog.precios.v1`, `prototype/invoice/CatalogPrecio.proto.js`); el servidor `--sin-backend` ahora trae un catálogo de ejemplo (`mock/catalog.mjs`); (3) guía/orden: **Vehículo** en 3 líneas (Vehículo · Marca y Modelo · Placa y Nº de transporte) y **Conductor** en 3 líneas (Nombre · Identificación y Tipo de licencia · Nro. de contacto), en pantalla y en el PDF.
- **Libros de compra y venta: paginación, búsqueda y volumen (22/12):** tabla paginada en pantalla (20, 50 o 100 filas; por defecto 50, con Anterior/Siguiente/primera/última), buscador por N° de documento, control, RIF, razón social, afectado o comprobante de retención, y filtro por tipo (facturas, NC, ND, anuladas, con retención). Con filtro activo sale el aviso «Los filtros solo afectan la vista en pantalla»; el botón **Exportar Libro Oficial (PDF)** y el Excel siguen llevando el 100 % del período, y «Exportar vista filtrada — No oficial» baja solo lo filtrado. Barra fija al pie con el resumen del 100 % (documentos, total con IVA, débito/crédito fiscal, IVA retenido), insignia «Período cerrado · solo lectura» cuando aplica, facturas anuladas con insignia «ANULADA» y montos 0,00, y comprobante de retención de 14 dígitos en letra monoespaciada. `mock/books.mjs` ahora genera ~300 documentos mezclados por libro. Al desplazar la tabla quedan fijas N° Oper., Fecha, RIF y Nombre (en pantallas angostas no se fija nada). Sin hacer: columna de tasa BCV congelada (el backend aún no la envía).
- **Sin hacer todavía** (falta decisión o datos): nombre completo del emisor y colores por empresa (18), tabla categoría → alícuota (19), retenciones solo para agentes de retención (20: la pantalla ya bloquea a quien no es especial), y filas de «Documentos recibidos» con comprobantes de retención (siguen en su propia pantalla).

### Pendiente de validar con Tributario (no resuelto)

El procedimiento legal exacto para anular estos documentos digitales, y qué hacer cuando **varias guías previas se consolidan en una sola factura** (hoy la vinculación es 1 a 1, igual que en el core).
