# Comparación minuciosa: demo de Guillermo (`demo-oe-gd-local.zip`) vs. mi prototipo (`snt-design-local`)

Fecha: 15/12/2026. Tema: Órdenes de Entrega (OE) y Guías de Despacho (GD).

## 0. Qué se comparó (y una aclaración)

- **No existe ninguna carpeta `snt-backend` en este equipo** (se buscó en `Documents`, `Proyectos` y alrededores). Se comparó contra lo que sí hay:
  - **ZIP de Guillermo**: `web/` (build de Vite del portal, des-minificado para leerlo) y `servidor/` (mock en Node que reproduce el **core-facturador**, rama `feature/fe_despacho-flujo-unico`, vía `gateway.mjs` + `despachos.mjs` + `facturador.mjs`).
  - **Mi prototipo**: `prototype/dispatch/*`, `mock/dispatch.mjs`, `server.mjs`, README.
- Todo lo que digo del "backend" de ellos sale de su mock (`servidor/despachos.mjs`). **No pude cotejarlo con el core real** (rama citada en sus comentarios, `docs/DESPACHOS_FLUJO_UNICO.md`, `DECISIONES.md` U1-U24: no vienen en el ZIP). Si `snt-backend` es otro repo, dime la ruta y repito esa parte.
- Limitación mía: la UI de ambos se leyó desde el código, no se ejecutó. La cuenta regresiva de mi prototipo tampoco se ha probado en navegador (ya lo decía `TRABAJO-2026-12-14.txt`).

## 1. Resumen ejecutivo

| # | Punto de la reunión | Estado en mi prototipo | Qué hay que hacer |
|---|---|---|---|
| 1 | Unificar OE y GD | **Hecho** (misma pantalla y reglas, solo cambia el rótulo) | Quitar lo que Guillermo no tiene (borrador, «Cerrada sin factura») o validarlo con él |
| 2 | Precios | **Parcial** | Consignación no es obligatoria en su código; traslado entre almacenes no admite precios; con factura el precio es de solo lectura; el peso es obligatorio según la unidad |
| 3 | Referencia cruzada | **Hecho en pantalla y PDF** (incluso en el encabezado) | Falta que la **factura** muestre «Ref. Orden de entrega / Guía de despacho Nº…» (detalle y PDF) y el selector en Nueva factura |
| 4 | Anulación con 15 s de gracia | **Hecho**, pero **no coincide con el código de Guillermo** | Ver 2.1: en su demo los 15 s son de «Marcar entregada», no de anular |
| 5 | Alineación visual con su despliegue | **Pendiente** | Lista de diferencias en las secciones 2 a 6 |

**El hallazgo más importante:** Guillermo programó un modelo distinto al mío en tres cosas de fondo: (a) el estado son **tres ejes** (vigencia, facturación, entrega) y no uno solo; (b) existe **«Marcar entregada»**, y es ahí donde está el deshacer de 15 s; (c) la **firma** es real (clave/PIN o QR con la app), no un sellado automático.

## 2. Lo que ellos tienen y a mí me falta

### 2.1 Modelo de estado y acciones (prioridad alta)

| Tema | Guillermo | Mi prototipo |
|---|---|---|
| Estado | 3 ejes: **Vigencia** (Vigente/Anulada), **Facturación** (Pendiente por facturar / Facturada / No se factura), **Entrega** (Entregada / Por entregar). Más un `estado` derivado por compatibilidad | Un solo `estado`: Borrador → Emitido → Cerrado → Anulado, y «Facturada» deducida de `facturadaEn` |
| «Marcar entregada» | **Existe.** Diálogo de confirmación; luego banner «Marcada como entregada · se guarda en 15 s» con **Deshacer**. Al vencer los 15 s hace `POST …/delivery`. Si sales de la pantalla antes, se envía al instante (con `keepalive`). La cuenta atrás es un texto fijo, no un contador que baja | **No existe.** Lo más cercano es «Marcar como recibida y cerrar» (sin cuenta atrás) y el chip «Entregada», que aparece solo al emitir una OE de factura |
| Efecto de entregar | Un despacho **entregado ya no se anula** (texto: «Si la mercancía regresa, emite otro despacho con el motivo «Devolución»») y oculta «Anular» | No hay bloqueo por entrega |
| Anular | Modal con **motivo** (hasta 250). **Inmediato e irreversible, sin cuenta atrás.** Banner «Orden anulada: el documento se conserva» | Aviso + motivo (3 a 200) + **cuenta atrás de 15 s con Deshacer** (`DP_GRACIA_S`) |
| Cuándo se puede anular | No si está entregado; no si es una venta facturada después con la factura vigente. Una OE/GD que **nació de la factura** sí se puede anular | No si está facturado con factura vigente; sí desde Emitido o Cerrado |
| Borradores | **No hay** («No hay borradores ni «Cerrar sin factura»», dice su LEEME). El asistente vive en memoria y se pierde al recargar | Borrador, editar y emitir, descartar |
| «Cerrar sin factura» | **No existe** (lo reemplaza «Marcar entregada») | Existe, con estado «Cerrada sin factura» |
| Numeración | `Nº 000001` (6 dígitos) por RIF y por tipo. Control de 8 dígitos (`00000001`) en una única serie del emisor, compartida con las demás clases de documento | `Nº 00000001` (8 dígitos) por tipo; control con formato `00-00000301` |
| Fecha del traslado | **Campo propio** («Fecha del traslado», no anterior a hoy, error `FECHA_TRASLADO_INVALIDA`), distinto de la fecha de emisión | No hay: «Fecha de emisión y salida» es una sola |

**Decisión que necesito de ti (o de Guillermo):** la reunión dice «anulación con 15 s», pero en su código los 15 s son de «Marcar entregada». Sin esa aclaración puedo diseñar mal. Mi propuesta: **dejar los 15 s en «Marcar entregada» (como su código) y la anulación inmediata con confirmación**, o conservar ambos si Tributario lo prefiere. Si el deshacer de la anulación fue un acuerdo nuevo, es Guillermo quien debe cambiar su código.

### 2.2 Reglas de negocio: precios, peso, destinatario

| Regla | Guillermo | Mi prototipo | Acción |
|---|---|---|---|
| Venta | Precio obligatorio (interruptor encendido y bloqueado) | Igual | — |
| **Consignación** | **Precio opcional.** Y **no se factura** desde el documento | **Obligatorio** y facturable | Cambiar. Además, abre una duda para Tributario: la consignación que luego se vende queda sin camino en su modelo |
| **Traslado entre almacenes** | **No lleva precios**: el interruptor ni aparece (el servidor rechaza con `PRECIO_NO_APLICA`) | Opcional | Ocultar el interruptor |
| Reparación, Devolución, Otro | Opcional (si se incluye, va en **todas** las líneas) | Opcional | Falta la regla «todas las líneas o ninguna» |
| Con factura | Precio **copiado de la factura, sin IVA y de solo lectura** (si la factura incluía IVA, lo descuenta; considera descuentos). No se envía `precioUnitario` | Se precarga y se puede editar | Bloquear el campo |
| **Peso** | **Obligatorio** si la unidad no es de medida (KG, TON, LT, M3). Mensaje: «Indica el peso: UND no es de peso ni de volumen» (`PESO_REQUERIDO`) | Opcional | Hacerlo obligatorio |
| Peso unitario / total | **Excluyentes**: al escribir uno se borra el otro | El total manual manda y borra el unitario (parecido) | Revisar el comportamiento |
| Decimales | Cantidad hasta 6, peso hasta 3, precio hasta 2. Hasta 500 líneas | No limita igual | Copiar límites |
| Destinatario | RIF y nombre **opcionales** si es con factura (es el cliente de la factura) o traslado entre almacenes (eres tú). Si llenas uno, el otro es obligatorio. RIF `^[VEJGPC]\d{7,10}$` | Siempre obligatorios, más la cédula con selector V/E/J/G/P | Hacerlos condicionales |
| Dirección de destino | Obligatoria siempre | Obligatoria | — |
| Transporte | Placa, cédula y nombre del conductor obligatorios; **vehículo opcional** | Vehículo obligatorio (marca, modelo, color) | Hacer el vehículo opcional |
| Texto libre | No admite saltos de línea ni tabuladores | Sin esa regla | Añadir |
| Emisor (sin factura) | Sale de `billing-parties/{rif}`; si falta domicilio: «Falta tu domicilio fiscal… Actualízalo en tu RIF» | Sale de la cuenta | Añadir el aviso |
| Ayuda del motivo «Otro» | «Si regalas la mercancía (muestras gratuitas), no uses este documento: es un retiro con IVA. Llevarla a una feria y traerla de vuelta sí se ampara aquí.» | No hay texto de ayuda | **Copiar tal cual** |
| Aviso de período cerrado | Se quitó la cita al «art. 64» | Sigue citando el art. 64 | Quitar la cita (el LEEME de Guillermo lo dice expresamente). Ojo: su cálculo del mes usa la fecha de **emisión**, no la del traslado |
| Factura citada | Una factura cita **una sola** orden o guía, con **las mismas líneas** (misma descripción y cantidad, 1 a 1); si no, `FACTURA_NO_COINCIDE_DESPACHO` | Sin esa validación | Añadir en el diseño y en el mock |

### 2.3 Facturar desde el documento y desde Nueva factura

| Tema | Guillermo | Mi prototipo |
|---|---|---|
| Botón en el detalle | «Facturar esta orden / guía». No aparece si es **Consignación** | «Generar factura» (Venta o Consignación) |
| Datos que pasa | Por estado del router, no por URL: `guiaReferida` (id), cliente (consulta `billing-parties`; si el destinatario es el propio emisor, lo deja vacío) y líneas | `window.__sntDesdeDespacho`; precarga cliente y bienes |
| Qué se bloquea en la factura | **Descripción y cantidad**, quita borrar ítem, «Otro producto» y «Mi catálogo». Aviso: «Las líneas son las del despacho que cita la factura… Puedes cambiar el precio y el IVA» | **Nada se bloquea**; hay «Quitar vínculo» |
| **Selector en Nueva factura** | Tarjeta **«Orden o guía de despacho»** en el paso Cliente: «Despacho que cita la factura» (solo los pendientes de facturar). Al elegir uno carga sus líneas y las bloquea | **No existe.** Solo se llega desde el documento |
| Cómo se vincula | La proforma/factura lleva `despachoReferido` y `guiaReferida` (mismo id); el servidor vincula **al emitir**, en la misma operación. Además el front llama a `POST …/invoice` (silencioso) | Solo `POST …/invoice` después de firmar, que traga los errores |
| «Registrar factura» ya emitida | No existe | Existe (select de facturas posteriores) |
| Referencia en la **factura** | Detalle de factura: alerta «**Ref. Orden de entrega Nº n de fecha dd/mm/aaaa**» + «Nº de control» + enlace «Ver la orden / Ver la guía». **PDF de factura**: filas «Referencia» y «Nº de control» | Solo en el banner y en el mock. **El PDF real de la factura no la lleva** (ya lo anotaba mi diario) |
| Segunda factura | `DESPACHO_YA_FACTURADO`: «Si hace falta otra, anula primero la anterior con una nota de crédito» | Rechazo equivalente (409) |
| Factura anulada | El despacho citado vuelve a Pendiente; los que **nacieron** de la factura se quedan | El documento vuelve a quedar libre |

### 2.4 Listado y detalle

| Tema | Guillermo | Mi prototipo |
|---|---|---|
| Ruta | `/invoicing/dispatches`, con `?nuevo=orden|guia`, `&factura=`, `?despacho=<id>`. Entrada de menú entre «Facturas recibidas» y «Libros» | `/invoicing/issued?despacho=lista|nueva|ver` (limitación de montarlo sobre el build) |
| Forma del listado | Lista de **tarjetas** clicables (sin tabla), una **píldora** por fila | Tabla de 7 columnas con botón «Ver» |
| Filtros | Pestañas «Todos / Órdenes de entrega / Guías de despacho» + select **«Estado»** (Pendiente por facturar, Facturada, No se factura, Entregada), ambos en el servidor | Un select «Documento» y nada más |
| Prioridad de la píldora | Anulada > Pendiente por facturar > Entregada > Facturada > Por entregar | Anulada / Borrador / Cerrada sin factura / Entregada / Facturada / En tránsito |
| Colores | Anulada rojo `#C12037`, Pendiente ámbar `#9A5B0B`, Facturada azul `#3158B8`, No se factura gris, Entregada verde `#1C7A4D`. En factura: «Sin entregas», «Entregada en parte», «Entregada completa» | Paleta propia |
| Bloques informativos del listado | Un subtítulo corto («sin IVA… y fuera del libro de ventas») | Dos tarjetas, tres alertas |
| Detalle | Bloque «Datos del despacho» con **tres chips** (Vigencia, Facturación, Entrega), rejilla de campos (control, fecha del traslado, motivo, factura, destinatario, dirección, placa, vehículo, conductor, «Facturada el / Entregada el / Anulada el»), tabla de bienes y **vista previa del PDF** con «Imprimir» | Documento renderizado con emisor; chips de tipo y estado |
| Referencia cruzada | Campo «Factura» (cuatro redacciones según el caso) + botón «Ver la factura Nº X». **No está en el encabezado** | Está **en el encabezado** («Factura asociada: Nº… del…») y en el PDF. Ahí voy por delante |
| Descargas | «Descargar PDF» y **«Descargar XML firmado»** | Solo PDF |
| Permisos | Los botones exigen `CREAR_FACTURAS`; sin él quedan deshabilitados con tooltip «Tu rol no incluye «Crear y firmar facturas»…» | Solo `VER_FACTURAS` en el menú |
| Vacíos | «Todavía no has emitido órdenes ni guías de despacho» / «Ningún despacho coincide con el filtro» | «Aún no hay documentos.» |

### 2.5 Asistente de creación

| Tema | Guillermo | Mi prototipo |
|---|---|---|
| Pasos | «Datos del traslado» → «**Bienes y firma**», con tarjeta lateral **«Resumen»** (300 px) | «Datos del traslado» (incluye bienes) → «Revisión» con vista previa y casilla «Confirmo los bienes, el destino y el transporte» |
| Origen | Dos radios: «¿Qué vas a emitir?» y «¿De dónde sale la mercancía?» (Mercancía de una factura emitida / Sin factura). Cambiar el segundo **borra** motivo, precios y líneas | Select de tipo + interruptor «La mercancía ya está facturada» |
| Líneas con factura | **Tabla** (Línea, Descripción, Facturado, Entregado, Pendiente, Cantidad, Unidad, Precio, Pesos), botón **«Entregar todo lo pendiente»**, líneas con pendiente 0 ocultas. Si la factura ya está entregada completa no deja avanzar | Una tarjeta por línea con casilla y texto «Facturado · Ya entregado · Pendiente» |
| Estado de entrega al elegir factura | Píldora «Sin entregas / Entregada en parte / Entregada completa» y «n de m líneas con mercancía pendiente» | No existe |
| Código de ítem | No existe | Existe («Código (opcional)») |
| Totales | «Total referencial (Bs.)» y «Peso total estimado (kg)» | Además «Total bultos / unidades» |
| Memoria de pesos | No | Guarda el último peso por descripción (extra mío) |

### 2.6 Firma (el hueco más grande de diseño)

Guillermo tiene diálogo de firma real; el mío no tiene ninguno:

- Si el certificado no está activo: alerta «**Necesitas un certificado de facturación activo**…» con «Ir al certificado».
- **Modo clave** (`estadoDispositivo = null`): campo «Clave de firma», 5 intentos y bloqueo de 15 min, aviso «Podrás firmar de nuevo a las HH:MM».
- **Modo QR** (con la app): QR que lleva `seniat://app/despacho?d=<base64url>`, «Escanea el código con la app SENIAT», botón «Abrir en la app SENIAT» en móvil, «Esperando la firma en la app…», «Despacho emitido. Abriéndolo…». Si el enlace pasa de 1370 caracteres: «no cabe en el código QR». A los 10 min: «Consultar ahora».
- **Modo bloqueado:** «La llave de tu teléfono no está activa…».
- Botón de demostración «Firmar como la app SENIAT (demo)».
- `Idempotency-Key` (se regenera solo si cambia el cuerpo). Tras emitir: banner «Despacho emitido y firmado».
- Documento firmado: **huella SHA-256**, método y certificado, y la leyenda «Representación impresa del documento firmado electrónicamente… el documento fiscal es el XML firmado».

### 2.7 Tarjeta «Despacho de la mercancía» en la factura

| | Guillermo | Mi prototipo |
|---|---|---|
| Contenido | Píldora de entrega, **tabla «Pendiente por entregar»** (descripción, «entregado de facturado», pendiente), lista de despachos con su píldora | Texto corrido («N entregas… Quedan X unidades») |
| Botones | «Crear orden de entrega / guía de despacho», **solo si no está completa** | Siempre visibles, deshabilitados si el pendiente es 0, más «Ver órdenes y guías» |
| Si falla la consulta | La tarjeta no se muestra | Igual |

### 2.8 Contrato de API (para conectar con el core)

Si el objetivo es enchufar el core, **mi contrato propuesto no coincide con el suyo**:

| Concepto | Guillermo (core) | Mío |
|---|---|---|
| Base | `/api/invoicing/dispatches` | `/api/invoicing/dispatch-documents` |
| Acciones | `POST …/{id}/delivery`, `…/void`, `…/invoice`, `GET …/{id}/xml` | `…/emit`, `…/close`, `…/cancel`, `…/invoice`, además `PUT`/`DELETE` de borrador |
| Entregas de una factura | `GET /api/invoicing/documents/{id}/dispatches` → `{estado, lineas[{facturado, entregado, pendiente}], ordenes[]}` | Se calcula en el cliente |
| Filtros | `tipo`, `estado`, `facturacion` | `tipo` |
| Cabeceras | `Idempotency-Key` obligatoria (si falta: `IDEMPOTENCY_KEY_REQUERIDA`) | No |
| Cuerpo | `tipo, motivo, motivoDescripcion, facturaId, direccionDestino, fechaTraslado, emisor{nombre,domicilio}, destinatario{rif,nombre}, conPrecios, transporte{placa,vehiculo,conductorCedula,conductorNombre}, lineas[{lineaFactura, cantidad, unidad, descripcion, precioUnitario, pesoUnitarioKg, pesoTotalKg}], pin` o `firmaDispositivo` | `tipo, motivoTraslado, motivoDetalle, facturaId, destinatario{rif,nombre,direccion}, transporte{placa,vehiculo,conductor,cedula}, items[…codigo…], borrador` |
| Respuesta | `vigencia, facturacion, entregadaEn, facturadaEn, anuladaEn, motivoAnulacion, factura{ref}, motivoEtiqueta, totalReferencial, pesoTotalKg, firma{metodo,certificado}, huella, leyendas[]` (+ `estado` derivado) | `estado` único, `facturadaEn`, `trasladoInterno`, `moneda` |
| Errores | `application/problem+json` con `codigo`; ~45 códigos con mensaje amigable en el front (`ENTREGA_EXCEDE_PENDIENTE`, `DESPACHO_ENTREGADO`, `DESPACHO_FACTURADO`, `PESO_REQUERIDO`, `PRECIO_NO_APLICA`, etc.) | `{status, title, detail}` en texto plano |
| Factura | `despachoReferido` y `guiaReferida` en la proforma/factura; `guiaReferida` en la respuesta | `guiasDespacho[]` + leyenda (propuesto) |
| Token | RIF desde el JWT (`userRif`) | — |
| Leyenda legal | «Sin derecho a crédito fiscal» (servidor) | «No da derecho a crédito fiscal ni sustituye la factura» |

## 3. Lo que yo tengo y ellos no (decidir si se queda, se quita o se propone)

1. **Borradores** (guardar, editar y emitir, descartar). Su LEEME dice expresamente que no hay.
2. **«Cerrada sin factura»** y el estado «Cerrado».
3. **Anulación con cuenta atrás de 15 s** (ellos: inmediata).
4. **Consignación facturable** (en su demo no se factura).
5. **Registrar una factura ya emitida** desde el documento.
6. **Código de ítem** y **Total bultos / unidades**.
7. **Memoria del último peso** por descripción.
8. **Referencia a la factura en el encabezado** del documento y del PDF (ellos la muestran en el cuerpo).
9. **Respaldo en `localStorage`** cuando el backend no tiene los endpoints.
10. Selector de RIF/cédula con tipo (V/E/J/G/P) y validación de formato.

## 4. Inconsistencias y riesgos que vi en el código de ellos

Conviene llevarlas a la próxima reunión:

1. **La cuenta atrás de «Marcar entregada» es solo un texto** («se guarda en 15 s»): no baja. Y si el usuario pulsa «Facturar» o sale de la pantalla, la entrega **se confirma de inmediato**.
2. **«Marcar entregada» no exige que esté facturado.** El mensaje dice «solo se cierra al facturarla» y el catálogo de errores tiene `GUIA_SIN_FACTURA`, pero el mock no la aplica.
3. **Anular una factura con despachos:** la regla `FACTURA_CON_DESPACHO` de `facturador.mjs` solo mira el modelo viejo y **no se activa con los despachos nuevos**. Hoy una factura se anula aunque tenga órdenes o guías nacidas de ella, y esas quedan vigentes.
4. **Consignación vendida después:** no tiene camino de facturación. Pregunta para Tributario.
5. El **aviso de período cerrado** usa la fecha de emisión y no la del traslado.
6. **Textos heredados** de la versión «solo guías» en algunos mensajes de facturación (p. ej. `GUIA_NO_DISPONIBLE`: «quita la guía de la proforma»).
7. El mock valida menos que el front (no revisa el formato del RIF ni de la cédula, aunque el catálogo tiene `RIF_INVALIDO`).
8. El botón de demostración de firma «como la app SENIAT» **no debe llegar a producción**.
9. Las rutas viejas (`/api/invoicing/delivery-orders`, `dispatch-guides`, `dispatch-drafts`) siguen en el gateway; las nuevas tienen prioridad. Habrá que acordar cuáles se retiran.

## 5. Lo que coincide (ya alineado)

- OE y GD equivalentes: mismas pantallas, mismas reglas; el tipo solo cambia el rótulo y la numeración (series separadas).
- Pueden salir **antes** de la factura (1 a 1) o **después**, en entregas parciales hasta agotar lo facturado; el pendiente descuenta órdenes **y** guías vigentes.
- Motivos: Venta, Consignación, Traslado entre almacenes, Reparación, Devolución, Otro (con descripción). Con factura el motivo es siempre Venta.
- Las 10 unidades (UND, CAJA, BULTO, PAQ, DOC, PAR, KG, TON, LT, M3) y los atajos KG→1 y TON→1000.
- Precios referenciales, en bolívares y sin IVA; totales referenciales; sin Libro de Ventas.
- Una factura cita un solo documento; una segunda factura sobre el mismo se rechaza.
- Si la factura se anula, el documento citado vuelve a quedar pendiente.
- Aviso de período cerrado con casilla «Entiendo el riesgo y quiero facturar igualmente».
- PDF en el navegador (jsPDF, carta vertical).
- Numeración que no se reutiliza al anular.

## 6. Orden sugerido de trabajo

1. **Aclarar con Guillermo** (mensaje corto): ¿los 15 s van en «Marcar entregada» o en «Anular»? ¿Se quitan borrador y «Cerrada sin factura»? ¿Consignación se factura?
2. Modelo de tres ejes y «Marcar entregada» con confirmación y deshacer; bloquear «Anular» si está entregado.
3. Reglas de precio y peso (consignación, traslado entre almacenes, con factura solo lectura, peso obligatorio).
4. Nueva factura: tarjeta «Orden o guía de despacho», líneas bloqueadas, «Ref. …» en detalle y PDF de factura.
5. Listado (pestañas, filtro «Estado», píldoras) y detalle (tres chips, XML, vista previa).
6. Diálogo de firma (clave y QR) y bloque de firma/huella en el PDF.
7. Alinear el contrato de API y el catálogo de errores con el core.
8. Texto: ayuda de «Otro» (muestras), quitar «art. 64», leyendas.

*Fuentes: `servidor/despachos.mjs`, `gateway.mjs`, `facturador.mjs`, `LEEME.md` y `web/assets/DispatchesRoute-*.js`, `useAppSignatureWatch-*.js`, `NewInvoicePage-*.js`, `DocumentsRoute-*.js` del ZIP; `prototype/dispatch/*`, `mock/dispatch.mjs`, `server.mjs` y `README.md` del proyecto.*

---

## 2ª comparación (15/12/2026, tarde): `demo-app-oe-gd-local.zip` (la app móvil)

**Qué es:** la app real de SENIAT (Flutter, compilada para navegador: `web/main.dart.js`, 21 MB) + el mismo `servidor/` de la demo anterior. Se abre en `localhost:4174/telefono.html`. **No se ejecutó** (archivo externo sin verificar): se leyó el servidor como texto y se extrajeron los textos del `main.dart.js`. Lo del lado de la app sale de esos textos, no de verla funcionar.

### Contrato / reglas (servidor)
- `despachos.mjs`, `facturador.mjs`, `gateway.mjs` y `apacuana-cliente.mjs` son **idénticos byte a byte** a los del ZIP anterior. `server.mjs` solo añade tipos MIME (`.wasm`, `.mjs`, `.otf`, `.frag`, `.bin`) para servir Flutter. **Nada cambió en el contrato: lo ya alineado sigue vigente.**
- La app usa `/api/invoicing/dispatches` (+ `/xml`, `/delivery`, `/void`, `/invoice`), `Idempotency-Key`, `fechaTraslado`, `conPrecios`, `guiaReferida`/`despachoReferido`. No usa las rutas antiguas del gateway (`/delivery-orders`, `/dispatch-guides`, `/dispatch-drafts`), que siguen ahí por compatibilidad.

### Qué coincide con lo que ya hicimos
Mismos motivos y unidades; peso obligatorio en UND/CAJA/BULTO/PAQ/DOC/PAR (unitario o total, > 0, hasta 3 decimales); precio > 0 con hasta 2 decimales, en todas las líneas o en ninguna; venta con precio obligatorio; traslado entre almacenes sin precios; precio copiado de la factura (referencial, sin IVA); la factura debe copiar descripción y cantidad de cada línea; aviso de período de imposición; domicilio fiscal solo sin factura; entregar con confirmación y «Deshacer»; no se anula lo entregado ni una venta con factura vigente; XML descargable; estados Entregada / Pendiente de facturar / Facturada / No aplica / Anulada.

### Diferencias que quedan
| Tema | App de Guillermo | Nuestro prototipo |
|---|---|---|
| Anular | «El documento anulado se conserva… **No se puede deshacer**» | Mantenemos 15 s para deshacer (deliberado; confirmar con Guillermo/Teo) |
| Dónde se crea cada documento | Desde la factura: «Crear orden de entrega» / «Crear guía de despacho». Desde Despachos: solo «Nueva guía de despacho» y «Traslado interno (orden sin factura)». El servidor no impone esto, es de la pantalla | Un solo formulario con selector de tipo para todo |
| Factura que cita el despacho | La factura/proforma lleva `guiaReferida`; el core valida que las líneas coincidan y vincula **al emitir**. En el flujo de factura hay un campo opcional «Orden de entrega o guía de despacho» y el texto «Esta factura cita la…» | Vinculamos después de firmar con `POST /invoice` (desde el cliente) |
| Firma | Clave/llave del teléfono + certificado. Despacho creado en la web se firma en la app por QR («El despacho viene de la web y no se puede cambiar aquí») | Firma simulada («Firmar y emitir») |
| Revisión antes de firmar | Casilla «Confirmo que los datos del traslado y la mercancía son correctos» | Sin casilla |
| Mensaje al emitir | «La firmamos con tu certificado. Llévala con la mercancía durante el traslado.» | Sin ese mensaje |
| Textos del documento | «Los precios son referenciales, sin IVA, y no sustituye a la factura» / «No lleva precios ni IVA y no sustituye a la factura» | Leyenda «Sin derecho a crédito fiscal…» |
| Mensaje de no anular con factura vigente | «anula primero la factura con una nota de crédito» | «ya se facturó y su factura está vigente» |
| Línea repetida | Rechaza una línea de factura que aparece dos veces | La pantalla no lo permite, pero el core local no lo valida |
| Factura ya cubierta | «Las órdenes y guías anteriores ya cubren todo lo facturado» | No verificado |
| Filtros de la lista | tipo, estado y facturación | tipo y estado |
| Etiqueta de vigencia | «Vigente» (EMITIDA) | Solo se rotula «Anulada»; no hay chip «Vigente» |

---

## 3ª comparación (16/12/2026): `demo-oe-gd-local-2.zip` («arreglado»)

Es el portal web otra vez; el cambio está en `servidor/despachos.mjs` (26 → 38 KB: validaciones del core), 4 líneas en `facturador.mjs` (número de control `00-########`), `gateway.mjs` (tasa BCV y retenciones) y `server.mjs` (XML como texto), más pantallas corregidas (anulados, doble punto).

Ya lo teníamos: control `00-########`, tope de 500 líneas, `RIF_INVALIDO`, `DESPACHO_YA_ENTREGADO`, «Ref. Orden de Entrega / Guía de Despacho», ayuda de «Otro», aviso de período sin citar artículo, sin doble punto.

**Aplicado el 16/12:**
1. Una factura anulada con nota de crédito no ampara ni se registra en un despacho: `FACTURA_ANULADA` (antes `FACTURA_NO_APLICA`, y solo al emitir).
2. Documento anulado: la fila «Factura» dice «No aplica (documento anulado)» (antes «Pendiente: la factura debe indicar…» o «traslado sin venta»).
3. Precio copiado de la factura: neto tras el descuento del ítem, sin IVA, por unidad (`dpcPrecioNeto`).
4. Mensaje al anular una venta con factura vigente: «anule primero la factura con una nota de crédito».

**No aplicado (solo importa en el servidor/API):** saltos de línea y textos > 250 caracteres, línea de factura repetida, RIF sin guiones, normalizar la unidad, etiquetas del XML del esquema oficial, huella SHA-256 real.
