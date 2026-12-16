# Ejemplo de factura con varios ítems en divisa (EUR)

Caso de demostración para validar con el Equipo Tributario. **No está validado por Tributario**: las cifras son el resultado
del cálculo del prototipo y están cubiertas por la prueba `factura de ejemplo en EUR` (`prototype/invoice/react/bcvCurrency.test.ts`),
cuyos valores se calcularon aparte, a mano.

**Cómo verlo:** Nueva factura → paso «Ítems» → botón «Probar con una factura de ejemplo (EUR)» (aparece mientras la factura está vacía).

## Datos

- Moneda de referencia: **EUR**. Tasa BCV usada: **Bs. 1.014,0371 por EUR** (valores del 11/12/2026; la tabla se actualiza a mano cada día).
- Una sola tasa por documento. Los precios se escriben en EUR; el precio en Bs. (el que va en la factura) es `precio EUR × tasa`, redondeado al céntimo (mitad hacia arriba).
- La factura queda en bolívares. El EUR es solo referencial, con la leyenda legal al pie.

| # | Descripción | Cant. | Precio (EUR) | Precio unit. (Bs.) | Alícuota | Base / monto (Bs.) | IVA (Bs.) |
|---|---|---|---|---|---|---|---|
| 1 | Servicio de consultoría tecnológica | 2 | 450,00 | 456.316,70 | 16 % | 912.633,40 | 146.021,34 |
| 2 | Libros técnicos impresos | 5 | 18,50 | 18.759,69 | Exento | 93.798,45 | 0,00 |
| 3 | Servicio de transporte (alícuota reducida de ejemplo) | 1 | 120,00 | 121.684,45 | 8 % | 121.684,45 | 9.734,76 |
| 4 | Reloj de lujo | 1 | 2.500,00 | 2.535.092,75 | 16 % + 15 % | 2.535.092,75 | 785.878,75 |

Ítem 4: IVA 16 % = 405.614,84 y adicional 15 % = 380.263,91 (el 31 % es 785.878,75). En pantalla y en el PDF se muestra siempre «16 % + 15 %», nunca «31 %».

## Totales

| Concepto | Bs. |
|---|---|
| Base imponible + exento | 3.663.209,05 |
| IVA total | 941.634,85 |
| **Total a pagar** | **4.604.843,90** |
| Referencial en EUR (solo informativo) | 4.541,10 EUR |

## Qué conviene que valide Tributario

1. El redondeo: por ítem (precio unitario en Bs. al céntimo), luego línea y IVA por alícuota sobre la base agrupada.
2. Que la factura en bolívares con la divisa como referencia y la leyenda legal sea la presentación correcta.
3. Que la tasa sea la del BCV del día de emisión (hoy se toma de la tabla, salvo el USD, que viene del backend).
4. Las alícuotas del ejemplo (la reducida del ítem 3 es solo ilustrativa) y el umbral en UT de la adicional.
