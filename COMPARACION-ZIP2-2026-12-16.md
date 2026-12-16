# Zip 2 de Guillermo (`demo-app-oe-gd-local-2.zip`) contra tu prototipo — 16/12/2026

Verificado con el servidor nuevo corriendo en un puerto temporal (5300) y las mismas pruebas lanzadas contra tu prototipo (5290). Ambos servidores temporales ya están cerrados; no se tocó el 5200 ni el 5173.

## Implementado en tu prototipo (16/12/2026, probado)

1. **Convertir una proforma revalida el despacho citado** (`server.mjs`): si se anuló o se facturó mientras tanto, responde 422 `DESPACHO_NO_FACTURABLE` / `DESPACHO_YA_FACTURADO` y no emite ni gasta número. Probado: antes 200, ahora 422.
2. **Topes de texto** (`dispatch-core.mjs`): descripción, dirección y motivo hasta 250 caracteres; cualquier carácter de control (no solo salto de línea y tabulador) → 422 `DESPACHO_TEXTO_INVALIDO`. **Unidad normalizada** (« caja » → `CAJA`).
3. **Guía anulada en pantalla**: «No aplica (documento anulado)» en vez de «Pendiente: la factura debe indicar…» (`Dispatch.proto.js`; ese cambio ya estaba en el archivo cuando fui a hacerlo). Visto en el portal.
4. **XML completo** (`dpcXml`): `Encabezado`, `Emisor` con domicilio, `Destinatario` con dirección, `Motivo`, `Transporte`, `Referencia`, `Detalle` y `Totales`. Sin verificar contra el XSD.

**Se dejó sin cambiar** (puntos 6–8 de abajo): códigos 400 vs 422, 404 en cita inexistente, `FACTURA_NO_CITA_GUIA`, RIF sin guiones, Idempotency-Key solo con firma.

## Qué cambió en el zip

| Archivo | Cambio |
|---|---|
| `servidor/despachos.mjs` | 405 → 653 líneas: validaciones del core, XML real, citación, rutas de apoyo |
| `servidor/facturador.mjs` | control `00-########`; revalida el despacho citado antes de facturar una proforma |
| `servidor/gateway.mjs`, `server.mjs` | rutas de apoyo (tasa BCV, catálogo, seguimiento, retenciones); el XML ya no sale vacío |
| `servidor/apacuana-cliente.mjs` | igual |
| `web/main.dart.js` | recompilado (7 MB; fija el puerto 4174 en 6 sitios) |

Es lo que Guillermo dijo ayer: control con prefijo, XML con contenido, reglas del core en el servidor.

## Lo que ya tienes igual (no hay que hacer nada)

Control `00-########`, `rangoControl`, fechas `-04:00`, 500 líneas → 400, RIF mal formado, saltos de línea en texto, entregar dos veces, precio por motivo (`PRECIO_REQUERIDO/INCOMPLETO/NO_APLICA`), con factura se ignora lo que mande el cliente, idempotencia sin comparar el cuerpo, entrega sin factura, anulación con motivo, PIN y bloqueo, cita desde la proforma.

## Diferencias reales (verificadas con pruebas, ordenadas por importancia)

1. **Convertir una proforma cuyo despacho citado ya se anuló: tu mock emite la factura (200).** El nuevo valida otra vez antes de facturar (`antesDeFacturar`) y rechaza sin gastar número. Es un error de lógica en tu lado.
2. **Tope de texto y caracteres de control.** Descripción o dirección de 251 caracteres, o un carácter de control (`\u0001`): el nuevo responde 422 `DESPACHO_TEXTO_INVALIDO`; el tuyo, 201. Tu regla solo mira saltos de línea y tabuladores.
3. **Unidad normalizada.** `" caja "` → `CAJA` en el nuevo; en el tuyo, 422 `UNIDAD_INVALIDA`.
4. **Documento anulado, en pantalla.** Tus guías anuladas (000014, 000022, 000027 en el seed) muestran «Pendiente: la factura debe indicar el número y la fecha de este documento» (`dpTextoFactura`, `Dispatch.proto.js:54`). Debe decir «No aplica (documento anulado)». Visto en el dato y en el código; no lo abrí en pantalla.
5. **XML.** El tuyo es mínimo (sin fecha ni dirección de traslado, domicilio, transporte, referencia a la factura ni totales). El nuevo trae `Encabezado`, `Emisor` con domicilio, `Destinatario` con dirección, `Motivo`, `Transporte`, `Referencia`, `Detalle` y `Totales`. Dicen que sigue `documento-despacho.xsd`; **no tengo el XSD, no lo verifiqué**.
6. **Códigos de error.** Líneas vacías, motivo inexistente y transporte ausente: el nuevo responde 400 `SOLICITUD_INVALIDA`; el tuyo, 422 con códigos propios. Citar un despacho que no existe: 404 `NO_ENCONTRADO` (tuyo: 422 `GUIA_NO_DISPONIBLE`). Factura anulada con nota de crédito: `FACTURA_ANULADA` (tuyo: `FACTURA_NO_APLICA`). `/invoice` con una factura que no cita la guía: 422 `FACTURA_NO_CITA_GUIA` (tuyo: 409 `FACTURA_YA_CITA_DESPACHO`).
7. **RIF sin guiones.** El nuevo guarda el RIF del destinatario como `J298765432`; el tuyo conserva `J-29876543-2`. Si lo adoptas, la pantalla tiene que mostrarlo con guiones o saldrá crudo.
8. **`Idempotency-Key`.** El nuevo solo la exige con la firma del teléfono; tu mock la exige siempre. Tu pantalla siempre la envía, así que no se nota.

## Lo que NO conviene copiar

- Tasa BCV, catálogo, seguimiento y retenciones: tu portal ya usa el backend real para eso; ellos solo lo simulan en su demo.
- Cambios de la app Flutter (pantallas de Despachos): son de su app, no de tu portal web.

## Sin verificar

- Que el core real use exactamente estos mensajes y códigos: lo dice Guillermo; no lo comprobé contra el core.
- La pantalla web corregida que mencionan («C.A..», «p. m..»): no tengo su web, solo la app; en tu portal no busqué el doble punto.
