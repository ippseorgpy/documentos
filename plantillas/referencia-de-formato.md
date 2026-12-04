---
titulo: "Referencia de formato"
fecha: AAAA-MM-DD
categoria: opinion
autor: "IPPSE"
extracto: "Ejemplos de los recursos de formato que admite el visor de documentos."
estado: publicado
---

Este documento reúne un ejemplo de cada recurso de formato admitido por el visor de documentos
del sitio web. Puede copiarse cualquiera de los ejemplos al redactar un nuevo documento.

## Notas al pie

El factor de capacidad[^1] incide en la energía firme[^2] de una central. Una misma nota puede
citarse más de una vez[^1].

## Enlaces

- Sitio externo: [Administración Nacional de Electricidad](https://www.ande.gov.py)
- Otro informe: [Informe Técnico Nº 2/26](./informe-2-26.md)
- PDF del repositorio: [versión en PDF](../../documentos/informe-2-26.pdf)
- Sección del mismo documento: [Fórmulas](#fórmulas)

## Imágenes

![Descripción de la imagen](../../imagenes/informe-2-26/portada.png)

## Tablas

| Fuente | Costo (USD/MWh) | Plazo de habilitación |
|---|--:|--:|
| Solar con bancos de baterías | 45 | 3 años |
| Nuclear (SMR) | 120 | 15 años |

## Tablas de alerta

| Año | Disponibilidad (MW) | Demanda (MW) | Situación |
|---|--:|--:|---|
| 2027 | 7.813 | 7.200 | Normal |
| 2028 | 7.813 | 7.700 | ALERTA NARANJA |
| 2029 | 7.813 | 8.300 | ALERTA ROJA |
| Saldo 2029 | | -487 | Déficit |

## Diagramas

```mermaid
graph TD
  A[Oferta] --> B[Demanda]
```

## Fórmulas

En línea: $P = V \cdot I$

En bloque:

$$
\eta = \frac{P_{salida}}{P_{entrada}}
$$

[^1]: Relación entre la energía generada y la que se generaría operando a potencia nominal.
[^2]: Energía que puede entregarse de forma sostenida en las condiciones hidrológicas críticas.
