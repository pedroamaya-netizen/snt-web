# Comparación verificada ejecutando: servidor de Guillermo vs. mi prototipo

Fecha: 15/12/2026. Fuente: `demo-app-oe-gd-local.zip`, extraído y corriendo en `http://localhost:5200` (`C:\Users\3DLink\Documents\snt-design-app-local`).
Continúa a `COMPARACION-ZIP-GUILLERMO.md`, que se hizo **solo leyendo código**. Esta vez se **ejecutó** todo lo del servidor y parte de la app.

## Actualización (15/12/2026, tarde): lo que ya se implementó en mi mock

Se cerraron dos huecos de las secciones 3.1 y 3.2, con las mismas pruebas del informe (`pruebas-contrato/04-pin-y-cita-proforma.mjs`, resultado en `resultado-04-mio-5290.txt`):

- **Firma con PIN real** (`prototype/dispatch/dispatch-core.mjs`, `mock/dispatch.mjs`): sin firma o PIN malo → 422 `PIN_INVALIDO` con intentos restantes; 5 fallos → 423 `PIN_BLOQUEADO` con hora (15 min), también para el PIN correcto; `firmaDispositivo` (app/QR) sigue pasando; el PIN malo no gasta número. Emisor sin nombre/domicilio → 422 (ya no se rellena por defecto). Ahora las filas «Sin firma», «PIN incorrecto» y «Emisor sin domicilio» **coinciden** con el servidor de Guillermo.
- **Cita desde la proforma** (`dpcCitar`, `server.mjs`): `GUIA_NO_DISPONIBLE`, `DESPACHO_NO_FACTURABLE`, `DESPACHO_YA_FACTURADO`, `FACTURA_NO_COINCIDE_DESPACHO` y `SOLICITUD_INVALIDA` (400) se validan al guardar la proforma, y el despacho se vincula **al emitir la factura** (`dpcAlFacturar`). El portal manda `despachoReferido` en la proforma solo en `--demo` (parche en `prototype/build-overrides.mjs`, overrides reconstruidos).
- **Formato (hecho):** los despachos llevan `rangoControl: null` y todas sus fechas (`fechaEmision`, `entregadaEn`, `anuladaEn`, `facturadaEn`, `firma.fecha`) salen en hora de Caracas con `-04:00` (`dpcCaracasIso`), también en el respaldo del navegador; las listas se ordenan por instante real, no por texto.
- **Control: NO se cambió, a propósito.** El de Guillermo es de 8 dígitos sin guion; el mío sigue `00-########` porque `CUMPLIMIENTO-NOTAS.md` (puntos 7.4 y 30) exige «identificador de 2 dígitos y secuencial de hasta 8» y lo marca como cumplido, y es el mismo formato de mis facturas y libros. Es la única diferencia de contrato que queda en despachos: hay que preguntarle a Guillermo/Tributario cuál es el vigente.
- **No verificado en pantalla:** el flujo «Facturar esta orden» → firmar en el portal. En `--sin-backend` el botón «Continuar» de Nueva factura queda deshabilitado (el certificado se pide al backend real) y no quise entrar al backend con credenciales. Verificado: el fragmento parcheado carga sin errores y es sintácticamente válido, y el flujo completo por API (proforma citando → emitir factura → guía FACTURADA).

## Respuesta de Guillermo (15/12/2026, noche) y lo que se hizo

- **Control:** el correcto es `00-########` (prefijo hoy fijo en 00 + 8 dígitos, una serie por emisor para facturas, notas, órdenes y guías). El error es de su demo (mock viejo); él la corrige. **Nada que cambiar de nuestro lado.**
- **XML vacío:** error de la demo (confirmado); el core real devuelve el XML firmado. Lo arregla él.
- **Rutas:** `withholdings/documents`, `catalog`, `exchange-rate` y `books` **sí existen en el gateway real**; la demo solo simula facturación y despacho. **Lo que aún no existe en el gateway real es `POST /dispatches/{id}/void`** (anular): está pendiente de agregar.
- **Validaciones que el core sí hace y los dos mocks no:** más de 500 líneas → 400; RIF mal formado → rechazo; saltos de línea o tabuladores en descripción, dirección o unidad → `DESPACHO_TEXTO_INVALIDO`; con factura, descripción y precio se toman de la factura (lo que mande el cliente solo cuenta para la firma del teléfono). **Ya implementado en mi mock** (`dispatch-core.mjs`): 400 `SOLICITUD_INVALIDA`, 422 `RIF_INVALIDO` (formato `^[VEJGPC]-?\d{6,9}-?\d$`), 422 `DESPACHO_TEXTO_INVALIDO`.
- **Marcar entregada dos veces:** el core real la rechaza con `DESPACHO_YA_ENTREGADO` (la demo la aceptaba). **Implementado en mi mock.** *(Dato que me pasaste como parte de otro mensaje; no lo verifiqué contra el core.)*
- **Idempotencia:** el core hace lo mismo que las demos (misma clave → mismo documento, sin comparar el cuerpo). Si debe ser 409/422 es pregunta para Teo. Sin cambios.
- **Entregar sin factura:** es a propósito (la mercancía suele llegar antes que la factura); `GUIA_SIN_FACTURA` es del contrato anterior. Sin cambios.
- **15 s de deshacer:** acordado en «Marcar entregada», no en «Anular» (que pide confirmación y motivo). Si en la reunión se acordó llevarlo también a la anulación, se hace en el cliente sin tocar el core: **Guillermo espera tu confirmación.** **Decisión (15/12/2026): los 15 s van en AMBAS** («Marcar entregada» y «Anular»). Mi prototipo ya lo hace; falta que Guillermo lo agregue a la anulación en su app (cambio de cliente, sin tocar el core).
- **Scripts:** `pruebas-contrato-para-guillermo.zip` (scripts + LEEME) listo para enviarle; no se envió.

## 0. Aclaración sobre «snt-backend»

**No existe ninguna carpeta `snt-backend` en este equipo** (se buscó en `Documents`, `Documents\Proyectos`, `Desktop`, `Downloads` y todo `C:\Users\3DLink` hasta 5 niveles). Lo único con forma de «backend» que hay es:

| Lado | Qué es | Archivos |
|---|---|---|
| **Ellos** | Simulación del core-facturador (`feature/fe_despacho-flujo-unico`) con el gateway `/api/invoicing/**` | `servidor/server.mjs`, `gateway.mjs`, `despachos.mjs`, `facturador.mjs` (4 133 líneas), `apacuana-cliente.mjs` |
| **Yo** | Proxy al backend de desarrollo + mocks de demostración (`--demo`) | `server.mjs`, `mock/*.mjs`, `prototype/dispatch/dispatch-core.mjs` |

Si `snt-backend` es un repositorio aparte (el core real), pásame la ruta y repito la parte de contrato contra él: **lo que sigue compara contra el mock de Guillermo, no contra el core real.**

## 1. Cómo se verificó

- Se levantó el servidor de Guillermo en el puerto 5200 y el mío (`node server.mjs --demo`) en un puerto temporal (ya cerrado). Se les lanzó **el mismo conjunto de ~95 peticiones** (3 scripts, guardados en `pruebas-contrato/` con sus resultados) y se compararon estado HTTP + código de error.
- El zip nuevo trae 4 de 5 archivos de `servidor/` **idénticos** al zip anterior (hash comprobado: `despachos`, `gateway`, `facturador`, `apacuana-cliente`). Solo cambia `server.mjs` (sirve la web y añade tipos MIME). **El contrato no cambió.**
- La app se recorrió en el navegador (login → Facturación → Despachos → detalle → «Marcar entregada»). No se probó la firma por QR ni la cámara.
- Las pruebas dejaron datos de prueba en la memoria del servidor 5200 (docs «Silla», «X»…). Se reinicia al apagarlo.

## 2. Resultado general

En **reglas de emisión y estados el prototipo ya coincide** con el servidor de Guillermo: de ~45 casos de validación, solo difieren los de firma/emisor (2.1) y la citación desde la factura (2.2). Esto confirma lo ya alineado (precio, peso, motivos, unidades, idempotencia, anulación, entrega).

Coinciden exactamente (mismo estado y mismo código):
`IDEMPOTENCY_KEY_REQUERIDA` · `PRECIO_REQUERIDO` (venta sin precios) · `PRECIO_NO_APLICA` (traslado almacenes) · `PRECIO_INCOMPLETO` · `PESO_REQUERIDO` (UND sin peso; KG sin peso sí pasa) · `PRECIO_INVALIDO` (3 decimales) · `CANTIDAD_INVALIDA` (7 decimales) · `PESO_INVALIDO` (4 decimales) · `UNIDAD_INVALIDA` · `SIN_LINEAS` · `DESTINATARIO_REQUERIDO` · `DIRECCION_DESTINO_REQUERIDA` · `TRANSPORTE_REQUERIDO` · `FECHA_TRASLADO_INVALIDA` · `MOTIVO_DESCRIPCION_REQUERIDA` · `MOTIVO_DESPACHO_INVALIDO` · `MOTIVO_ANULACION_REQUERIDO` · `DESPACHO_ENTREGADO` · `DESPACHO_ANULADO` (anular y entregar) · `ENTREGA_EXCEDE_PENDIENTE` · `LINEA_FACTURA_REPETIDA` · `LINEA_FACTURA_INEXISTENTE` · `MOTIVO_DESPACHO_INVALIDO` con factura y motivo ≠ venta · `NO_ENCONTRADO` (factura y despacho) · `REFERENCIA_NO_ES_FACTURA`.
Tabla de facturación por motivo, idéntica: solo **VENTA → PENDIENTE**; consignación, reparación, devolución, otro y traslado → **NO_APLICA**. Total referencial y peso total iguales (21 y 3 en el caso de prueba).

## 3. Lo que ellos tienen y a mí me falta (verificado)

### 3.1 Firma y emisor (servidor)

| Tema | Guillermo | Mío |
|---|---|---|
| Sin firma | 422 `PIN_INVALIDO` | **201** (emite igual) |
| PIN incorrecto | 422 `PIN_INVALIDO` «Le quedan N intentos» | **201** |
| Bloqueo | A los 5 fallos: **423 `PIN_BLOQUEADO` hasta HH:MM** (15 min); ni el PIN correcto entra durante el bloqueo | No existe |
| Datos de la firma | `certificado: FE-2026-…`, firmante con nombre real, `metodo: PIN`, fecha, `huella` | `CERTIFICADO DE DEMOSTRACIÓN`, `Usuario Demo`, `BIOMETRIA_APP` |
| Emisor sin domicilio | 422 `DOMICILIO_EMISOR_REQUERIDO` | **201** (se rellena con el domicilio demo) |
| Número de control | `00000052`, serie única compartida con las demás clases de documento; campo `rangoControl` | `00-00000309`; **no existe `rangoControl`** |
| Fechas | ISO con `-04:00` (Caracas) | ISO en UTC (`…Z`) |
| Emisor en traslado interno | RIF de la cuenta del token | RIF de la empresa demo fija |

### 3.2 Citación desde la factura (el hueco de contrato más grande)

Lo que hace el core de ellos **al crear la proforma** (`citar()` en `despachos.mjs`) y yo no:

| Caso | Guillermo | Mío (demo) |
|---|---|---|
| Cita un despacho inexistente | 422 `GUIA_NO_DISPONIBLE` | **201**, la acepta |
| Líneas distintas al despacho | 422 `FACTURA_NO_COINCIDE_DESPACHO` («la línea 1 debe ser «Silla» por 2») | **201** |
| `despachoReferido` ≠ `guiaReferida` | 400 `SOLICITUD_INVALIDA` | **201** |
| Despacho anulado o no-venta | 422 `DESPACHO_NO_FACTURABLE` | sin código |
| `POST …/invoice` con factura que no lo cita | 422 `FACTURA_NO_CITA_GUIA` | 409 `FACTURA_YA_CITA_DESPACHO` (otra regla) |
| Vínculo | Se hace **al emitir la factura** (`alFacturar`), y se deshace al anularla (`alAnularFactura`) | Se hace después, desde el cliente, con `POST …/invoice` |

Faltan en mi `dispatch-core.mjs` 4 códigos: `DESPACHO_NO_FACTURABLE`, `FACTURA_NO_CITA_GUIA`, `FACTURA_NO_COINCIDE_DESPACHO`, `GUIA_NO_DISPONIBLE`. Yo tengo 1 que ellos no: `FACTURA_YA_CITA_DESPACHO`.

### 3.3 Lo que se ve en su app (comprobado en pantalla)

- Detalle de despacho con bloque **Estado** de tres datos (Vigencia / Facturación / Entrega), botones **PDF** y **XML**, y «Marcar entregada».
- «Marcar entregada»: hoja de confirmación → barra «Marcada como entregada · **Deshacer**». **El servidor no recibe la entrega al instante: la guarda unos 15 s después** (medido: sin dato a los 7 s, con dato a los 10 s de sondeo). Confirma que los 15 s de deshacer son de la entrega, no de la anulación.
- Al quedar entregada desaparecen «Marcar entregada» y «Anular» (solo quedan PDF/XML).
- Nombres de pantalla: «Despachos» → «Órdenes y guías», pestañas Todos / Órdenes / Guías, filtros por estado, «Nueva guía de despacho» y «Traslado interno (orden sin factura)».

## 4. Errores y rarezas en el servidor de Guillermo (para llevarles)

1. **El XML sale vacío.** `GET /dispatches/{id}/xml` responde 200 `application/xml` con **0 bytes** (probado con un documento sembrado y con uno nuevo). Causa: en `server.mjs`, la rama del gateway serializa `r.json` y descarta `r.body`, que es donde `despachos.mjs` pone el XML. El botón «XML» de la app descarga un archivo vacío. Además, aunque se arreglara, `xml()` lleva el comentario «sin firma XMLDSig» mientras la app lo rotula como firmado. El mío devuelve un XML de 664 bytes.
2. **`GET /api/invoicing/withholdings/documents` → 404.** La propia app lo pide al entrar a Facturación (aparece en el log del servidor) y no existe en su gateway.
3. **Rutas del gateway que no existen en su mock:** `/api/invoicing/catalog`, `/exchange-rate`, `/books`, `/withholdings/documents` → 404. Su gateway solo expone: `module`, `certificate` (+`sync`, `requests`), `proformas` (+`conversion`), `invoices/{id}/credit|debit-notes`, `documents` (+`xml`, `acknowledgement`), `dispatches`, `billing-parties`, y las legadas `delivery-orders`, `dispatch-guides`, `dispatch-drafts`. Aunque `facturador.mjs` sí trae libros, retenciones, contingencias, accesos y certificados por `/api/v1/**`, **no están conectados al gateway**. Consecuencia: **mi portal no puede usar su servidor como backend** para esas pantallas.
4. **Sin token también responde:** `GET /dispatches` sin `Authorization` da 200 (usa un RIF por defecto). Es laxitud del mock; no es contrato.
5. **«Marcar entregada» no exige factura:** una venta pendiente de facturar se entrega con 200, aunque el texto de la app dice «solo se cierra al facturarla» (y existe el código `GUIA_SIN_FACTURA` en el catálogo, sin uso). Ese mismo texto aparece también en un **traslado entre almacenes**, donde no hay factura que esperar.
6. **Validaciones que solo hace la pantalla, no el servidor** (el servidor las acepta con 201): más de 500 líneas (501 pasó), saltos de línea en la descripción, RIF mal formado, falta de `fechaTraslado`, y con factura: cambiar la descripción, enviar `precioUnitario`, `conPrecios: true` o un destinatario distinto. **Mi servidor demo tiene la misma laxitud**, así que no es una diferencia, pero si el core real sí las impone, ambas simulaciones están por debajo.
7. **Idempotencia:** misma clave + mismo cuerpo repite el original (201 → 200, mismo id) en los dos; misma clave + **cuerpo distinto** devuelve 200 sin conflicto en los dos. Confirmar con Guillermo si el core real responde 409/422.
8. **Bloqueo de firma de 15 min** compartido por todo el servidor en memoria: una prueba de 5 PIN malos bloquea a todos hasta reiniciar.

## 5. Lo que yo tengo y ellos no

(sin cambios respecto a la comparación anterior, salvo correcciones)

1. Referencia a la factura **en el encabezado** del documento y del PDF.
2. Selector de RIF/cédula con tipo (V/E/J/G/P), total de bultos y memoria del último peso (el código de ítem ya se quitó).
3. Anulación con cuenta atrás de 15 s con Deshacer (**ellos: inmediata e irreversible**; sigue pendiente de decidir con Guillermo/Teo).
4. Respaldo en `localStorage` cuando el backend no tiene los endpoints.
5. Leyenda de demostración en cada documento (útil en demo; no debe pasar a producción).

**Corrección a `COMPARACION-ZIP-GUILLERMO.md`:** las filas «Consignación obligatoria y facturable», «Borradores», «Cerrada sin factura», «Registrar factura ya emitida» y «Código de ítem» (secciones 2.1, 2.2 y 3) **ya no aplican**: el prototipo actual no tiene borradores, y la consignación sale `NO_APLICA` igual que en el servidor de ellos.

## 6. Orden sugerido

1. **Firma real en mi mock**: validar PIN (5 intentos, 423 con hora), certificado y firmante coherentes, `DOMICILIO_EMISOR_REQUERIDO` real. Es lo que hace que la demo se comporte como el core.
2. **Citación en la proforma**: añadir `citar()` equivalente (4 códigos) y vincular al emitir la factura; dejar `POST …/invoice` como respaldo.
3. Alinear formato: control de 8 dígitos sin guion, `rangoControl`, fechas con `-04:00`.
4. Llevar a Guillermo: XML vacío, `withholdings/documents` 404, gateway sin `catalog`/`exchange-rate`/`books`, y la pregunta de si las validaciones «solo de pantalla» (sec. 4.6) y la idempotencia con otro cuerpo (4.7) son así en el core real.
5. Decidir con Guillermo/Teo los 15 s en la anulación.
6. Cuando exista la ruta de `snt-backend`, repetir 2.1–2.2 contra el core real.

## 7. Qué NO se verificó

- El core real y `snt-backend` (no existen aquí).
- Firma por QR, llave del teléfono, cámara y notificaciones de la app (se simulan o no corren en navegador).
- Crear un despacho desde la app de punta a punta (solo se probó por API) y el flujo «Facturar esta orden».
- Libros, retenciones, notas de crédito y demás módulos de `facturador.mjs` (4 133 líneas): se inventariaron las rutas, no se ejecutaron.
