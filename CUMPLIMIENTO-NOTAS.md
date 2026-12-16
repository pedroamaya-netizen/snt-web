# Notas de crédito y de débito: matriz de cumplimiento normativo

Fecha de la revisión: 2026-12-11. Alcance: lo que el prototipo imprime y valida en notas de crédito (editor propio) y lo que muestra el PDF de ambas notas.

> **Advertencia de fuentes.** No se pudo leer el texto oficial de la Gaceta. Los artículos de abajo salen de transcripciones y análisis de terceros (ver "Fuentes"). Antes de citar un artículo en un documento formal, cotejarlo con la Gaceta Oficial N° 39.795 (SNAT/2011/00071) y N° 43.032 (SNAT/2024/000102). Lo que no pude confirmar está marcado **no verificado**; no lo di por cierto.

## 1. Providencia SNAT/2011/00071 (normas generales de emisión)

| Art. | Qué exige para las notas | Estado en el prototipo |
|---|---|---|
| 22 | Se emiten cuando la venta o prestación queda sin efecto total o parcial, o genera un ajuste, "por cualquier causa". El original y las copias llevan el enunciado "Nota de Crédito" o "Nota de Débito" | **Cumple.** El PDF titula "NOTA DE CRÉDITO ELECTRÓNICA" / "NOTA DE DÉBITO ELECTRÓNICA" |
| 22 | No hay lista cerrada de causas | **Decisión pendiente.** El editor solo permite devolución, anulación o error en el precio y bloquea descuentos posteriores. Es una regla de negocio del equipo; en el texto leído la Providencia no prohíbe el descuento posterior. Confirmar con el Equipo Tributario que el bloqueo tiene fundamento legal y no solo operativo |
| 23 (por remisión a 13 y 15) | Requisitos de la factura, salvo la denominación "Factura": numeración consecutiva y única, número de control, fecha de emisión, datos del emisor y del adquirente, descripción con cantidad y monto, base imponible, IVA discriminado por alícuota, marca (E) en lo exento | **Cumple** en el PDF y el resumen. Falta revisar el domicilio del adquirente (hay material que lo trata como requisito formal discutido; **no verificado**) |
| 23 | "Hacer referencia a la fecha, número y monto de la factura que soportó la operación" | **Cumple.** Cambio de hoy: el PDF ahora imprime siempre "Monto de Factura Afectada" (antes lo omitía si el dato no llegaba; ahora muestra "—") |
| 24 | Notas en máquina fiscal: número de registro de la máquina, número de control de la factura si fue en forma libre | No aplica: la emisión es electrónica |
| 29 | Original y copias llevan el mismo número de control | **Cumple** (un solo documento electrónico) |
| 36 y 43 | Conservar los originales anulados; copias certificadas por extravío | Fuera del alcance del front. Lo resuelve el backend |
| — | Plazo para emitir la nota | **No aparece** en el texto leído. Pendiente (la Ley del IVA podría fijarlo por período; **no verificado**) |
| — | Campo "motivo" | La Providencia leída no lo exige. Lo mantenemos (obligatorio, por defecto "Ajuste") por decisión del equipo |

## 2. Providencia SNAT/2024/000102 (medios digitales)

| Art. | Qué exige | Estado |
|---|---|---|
| 2 y 8 | Las notas son "otros documentos". Deben cumplir la 00071 y, además, los numerales 4, 5 y 6 del art. 7 | Ver las tres filas siguientes |
| 7.4 | Número de control asignado | **Cumple** (lo asigna el sistema, formato `00-########`) |
| 7.5 | Rango de números de control asignados ("desde el N° … hasta el N° …") | **Duda.** Parece pensado para el lote de una imprenta digital. En emisión electrónica del SENIAT no tiene sentido imprimirlo; confirmar con el Equipo Tributario |
| 7.6 | Fecha y hora de emisión (hora con indicación a. m. / p. m.) | **Cumple.** El PDF imprime fecha y hora `hh:mm:ss a. m./p. m.`. La norma escribe `HH.MM.SS` con puntos; es solo de formato |
| 12 | Indicar que el documento se emite conforme a la providencia | **Cumple, reforzado hoy.** Si el backend manda leyendas sin esa mención, el PDF agrega "Emitido conforme a las Providencias SNAT/2011/00071 y SNAT/2024/000102…". Sin leyendas ya la imprimía |
| 30 | "N° de Control", consecutivo y único, identificador de 2 dígitos y secuencial de hasta 8 | **Cumple** en el formato; la etiqueta del PDF dice "Nº de control" |
| 31 | Tamaño mínimo: 8 pt para datos del emisor y N° de control; 6 pt para la imprenta digital | **Por validar.** El PDF usa 6,5 a 7,5 pt en varios datos. Si aplica al emisor electrónico, hay que subirlos |
| 9 | Notas de aerolíneas y agencias de viaje: datos de pasajero, boleto, itinerario | No aplica |

## 3. IGTF (3 %) en notas de crédito

No encontré norma ni criterio del SENIAT sobre el reverso del IGTF en una nota de crédito. **No lo invento.** El prototipo mantiene el modo `PENDIENTE` (no incluye el reverso e informa el monto proporcional) y se puede cambiar con `window.__ENV__.NC_IGTF_REVERSO`. Lo que necesito del Equipo Tributario: el artículo o criterio que defina si el IGTF se reversa, en qué proporción y qué pasa si el reembolso se hace en divisas.

## 3 bis. Criterio recibido sobre IGTF y tasa (factura)

El usuario indicó, sin que yo lo haya podido verificar en la Gaceta: (a) una sola tasa BCV por factura (Prov. 00071, art. 13 num. 14, equivalente en moneda nacional); (b) el emisor ordinario no percibe IGTF (Ley de IGTF arts. 1 y 4 y Prov. SNAT/2022/000013), así que el PDF no dibuja la línea ni agrega leyenda; (c) el pago en divisas muestra monto recibido, tasa aplicada y equivalente en Bs. Está implementado así; falta cotejar esas citas con el Equipo Tributario.

## 4. Ley del IVA

No pude leer el texto vigente (reforma de 2020, G. O. Ext. 6.507). Quedan **sin verificar**: el artículo que obliga a emitir notas por descuentos, devoluciones o anulaciones, el plazo o período para ajustar el débito fiscal y el efecto en el Libro de Ventas. El Libro de Ventas ya resta las notas de crédito; falta confirmar que el período de imputación sea el correcto.

## 5. Nota de débito (auditada el 2026-12-11)

Editor original del portal (no hay prototipo propio). Se probó en pantalla con facturas de demostración emitidas por el usuario, una con IVA 16 % y otra con alícuota 16 % + 15 % y moneda de referencia. No se firmó nada: en demostración la firma de una nota va al backend real.

| Punto | Resultado |
|---|---|
| Enunciado "Nota de Débito" (art. 22) | **Cumple.** Título de pantalla y PDF |
| Solo sobre facturas propias y no anuladas | **Cumple.** Avisos «Las notas solo se emiten sobre una factura que emitiste tú» y «La factura está anulada: ya no admite notas» |
| Referencia a la factura (art. 23) | **Cumple.** Muestra Nº, control, fecha, total y cliente de la factura; el PDF imprime fecha, número, control y monto (con el ajuste de hoy) |
| IVA discriminado por alícuota (arts. 13 y 23) | **Cumple.** Con 16 % + 15 % desglosa "IVA 16 % (base adicional)" e "IVA 15 % adicional" y no usa "31 %" |
| Causas | Lista cerrada de 3 motivos: error en el precio (facturé de menos), servicios o ítems no incluidos, intereses o cargos adicionales. El art. 22 dice "por cualquier causa"; no hay campo de texto libre como en la nota de crédito. **Decisión del equipo** |
| Cantidades | Solo se escribe un "Valor sin IVA" por ítem; no hay cantidad ni precio unitario. La norma pide descripción con cantidad y monto; el PDF lo toma de la factura. Revisar si un cobro adicional necesita cantidad |
| Paso de revisión | Solo muestra el aviso y la casilla "Confirmo motivo y montos". No repite factura afectada, motivo ni totales. Mejora de claridad, no es exigencia legal |
| IGTF | La nota de débito no calcula IGTF aunque la factura se haya pagado en divisas. Con contribuyente ordinario es correcto; **con especial no está definido** (mismo pendiente de la sección 3) |
| Moneda de referencia | La nota no hereda la moneda de referencia ni la tasa BCV de la factura. Si la factura se emitió con referencia en EUR, la nota no muestra su leyenda. **Pregunta nueva** para el Equipo Tributario |
| Ajuste de hoy | La tarjeta de resumen decía «Resumen de la factura» también en las notas; ahora dice «Resumen de la nota de débito» (y «de crédito») |

## 6. Preguntas para el Equipo Tributario

1. ¿Bloquear descuentos y rebajas posteriores tiene fundamento legal, o es política? El art. 22 dice "por cualquier causa".
2. Reverso del IGTF: fundamento, proporción y reembolso en divisas.
3. Plazo o período para emitir la nota y para ajustar el débito fiscal (Ley del IVA).
4. ¿El rango "desde N° hasta N°" (000102, art. 7.5) aplica a documentos electrónicos del SENIAT?
5. ¿Aplica el tamaño mínimo de 8 pt (art. 31) al PDF electrónico?
6. ¿El domicilio del adquirente sigue siendo requisito formal en las notas?
7. Nota de débito: ¿lleva IGTF cuando la factura la paga un contribuyente especial en divisas?
8. Notas sobre facturas con moneda de referencia (USD, EUR…): ¿deben repetir la tasa BCV y la leyenda de la factura original?
9. Nota de débito: ¿se admiten más causas que las 3 actuales y debe llevar cantidad por ítem?

## Fuentes

- [Providencia 00071, transcripción (KS7000)](https://www.ks7000.net.ve/2015/10/26/seniat-providencia-00071/): arts. 22, 23, 24, 29, 36, 43. Transcripción privada con inconsistencias de fecha; no es la Gaceta.
- [Gaceta Oficial N° 43.032, texto de la Providencia 000102 (Finanzas Digital)](https://finanzasdigital.com/gaceta-oficial-n-43-032-medios-digitales-emision-facturas/): arts. 2, 7, 8, 9, 12, 30, 31.
- [Análisis de la Providencia 000102 (Acceso a la Justicia)](https://accesoalajusticia.org/regulacion-del-uso-de-medios-digitales-para-la-emision-de-facturas-y-otros-documentos-fiscales/): los números de artículo coinciden con el texto anterior.
- Gaceta oficial citada por la transcripción, sin abrir: declaraciones.seniat.gob.ve, `GACETAOFICIAL39795.pdf` (copia en Wayback Machine).
- No se pudo leer: el boletín de PwC "Medios digitales para facturas 2025" (error 403).

## 6. Criterios recibidos el 14/12/2026 (sin cotejar con la Gaceta Oficial)

Texto pasado por el usuario; no pude verificar ninguna cita. Se registra aquí para que el Equipo Tributario las coteje antes de darlas por buenas.

| Tema | Criterio recibido | Estado en el prototipo |
|---|---|---|
| Reverso del IGTF en NC / anulación | Si se anula antes de enterar, se reversa el 3 %. Si ya se enteró, la Prov. SNAT/2022/000013 no prevé rebaja automática: el reintegro va por repetición de pago (COT art. 204 y ss.). Recomendación: dejarlo como opción configurable. | Sin implementar (sigue PENDIENTE; propuesta: `window.__ENV__.NC_IGTF_REVERSO`). |
| Plazos de emisión | Bienes: al entregar o al pagar (lo primero); servicios: al cobrar, emitir el cobro o terminar; notas: al conocerse el ajuste, con referencia a la factura; comprobante de retención de IVA: primeros 2 días hábiles de la quincena siguiente (Prov. 0049, art. 18). | Solo el plazo del comprobante de IVA (aviso orientativo, sin feriados). |
| Cronología | Bloquear fechas anteriores a la última factura de la misma serie (se citó "art. 71 del Reglamento"). | Sin implementar. |
| Tasas y UT | No fijar porcentajes ni UT en el código: tabla paramétrica con % o valor, N.º de Gaceta y fecha de vigencia. | Hoy están en código/config (alícuotas, IGTF 3 %, UT_BS). Pendiente. |
| N.º de control | En producción lo asigna una imprenta digital autorizada por API (Prov. SNAT/2024/000102); el PDF imprime sus datos (razón social, RIF, providencia). En pruebas vale un generador simulado `00-00000001`. | Simulado. Falta el conector a la imprenta. |

### Comprobantes de retención (prototipo)

- **IVA (Prov. SNAT/2015/0049):** solo contribuyentes especiales; N.º de 14 dígitos `AAAAMMSSSSSSSS`; retiene 75 % o 100 % del IVA causado; las notas de crédito restan. En pantalla la alícuota se muestra como «16 % + 15 %» (no «31 %»).
- **ISLR (Decreto 1.808):** base sujeta × % − sustraendo; el sustraendo (83,3334 UT × tarifa) solo para persona natural residente al 1 % o 3 %. **Por validar:** si el sustraendo se resta en cada pago o una sola vez por período, y la tabla de conceptos y porcentajes (solo se cargaron 053, 055 y 071 como ejemplo).
- Los comprobantes se guardan solo en el navegador (localStorage). El PDF es «Imprimir → Guardar como PDF».
