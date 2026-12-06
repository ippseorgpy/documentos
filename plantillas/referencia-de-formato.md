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

Solo para fotografías, mapas o figuras que no pueden representarse como tabla o diagrama.
Se guardan en `imagenes/<nombre-del-informe>/`.

```markdown
![Trazado de la línea de transmisión de 500 kV](../../imagenes/informe-4-27/figura-1.png)
```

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

## Gráficos y diagramas

Barras a lo largo del tiempo:

```mermaid
xychart-beta
    title "Demanda Máxima histórica del S.I.N. (MW)"
    x-axis [2021, 2022, 2023, 2024, 2025]
    y-axis "MW" 0 --> 6000
    bar [3777, 4270, 4744, 5027, 5280]
```

Participación:

```mermaid
pie showData
    title Participación en la Demanda Máxima (MW)
    "ITAIPU" : 4241
    "YACYRETÁ" : 1394
    "ACARAY" : 117
```

Cronograma:

```mermaid
gantt
    title Cronograma estimado de habilitación
    dateFormat YYYY-MM-DD
    axisFormat %Y
    section Alerta
    Lapso crítico :crit, 2028-01-01, 2030-12-31
    section Corto plazo
    Solar con baterías :done, 2027-01-01, 2030-12-31
```

Esquema con nodos en alerta:

```mermaid
flowchart LR
    A["Potencia instalada<br/>8.895 MW"] --> B["Potencia disponible<br/>7.813 MW<br/>ALERTA ROJA"]
    B --> C["Disponible para planificación<br/>6.250 MW<br/>ALERTA NARANJA"]
    classDef roja fill:#ffebee,stroke:#d52b1e,color:#8e1b12
    classDef naranja fill:#fff3e0,stroke:#e67e00,color:#7a3d00
    class B roja
    class C naranja
```

## Fórmulas

En línea: $P = V \cdot I$

En bloque:

$$
\eta = \frac{P_{salida}}{P_{entrada}}
$$

[^1]: Relación entre la energía generada y la que se generaría operando a potencia nominal.
[^2]: Energía que puede entregarse de forma sostenida en las condiciones hidrológicas críticas.
