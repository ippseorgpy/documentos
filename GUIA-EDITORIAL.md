# Guía editorial

Normas para la incorporación y actualización de contenidos en el repositorio de documentos del
Instituto de Profesionales Paraguayos del Sector Eléctrico (IPPSE).

## Índice

1. [Disposiciones generales](#1-disposiciones-generales)
2. [Publicaciones](#2-publicaciones)
3. [Documentos en PDF e imágenes](#3-documentos-en-pdf-e-imágenes)
4. [Prensa](#4-prensa)
5. [Glosario técnico](#5-glosario-técnico)
6. [Preguntas frecuentes](#6-preguntas-frecuentes)
7. [Datos de referencia](#7-datos-de-referencia)
8. [Documentos institucionales](#8-documentos-institucionales)
9. [Secciones del sitio web](#9-secciones-del-sitio-web)
10. [Directorio de socios](#10-directorio-de-socios)
11. [Recursos de formato](#11-recursos-de-formato)

---

## 1. Disposiciones generales

### 1.1 Procedimiento

1. Se copia la plantilla correspondiente de la carpeta `plantillas/` a la carpeta de destino.
2. Se completan los datos de la cabecera y el texto del documento.
3. Se incorporan los cambios al repositorio. El sitio web incorpora los cambios en su
   actualización diaria, por la mañana.

La conversión de un informe en PDF puede encargarse a un asistente de inteligencia
artificial, según el procedimiento descrito en el [README](README.md#incorporación-de-un-informe-con-asistencia-de-inteligencia-artificial).

### 1.2 Nombre de los archivos

El nombre del archivo identifica al documento y determina su dirección en el sitio web. Se
escribe en minúsculas, sin tildes ni eñes y con guiones en lugar de espacios.

| Correcto | Incorrecto |
|---|---|
| `informe-4-26.md` | `Informe 4-26.md` |
| `foro-transmision-2027.md` | `Foro_Transmisión_2027.md` |

Los archivos cuyo nombre comienza con guion bajo (`_`) o punto (`.`) no se publican. Pueden
utilizarse para borradores.

### 1.3 Estructura de un archivo

Todo archivo de contenido comienza con una cabecera delimitada por tres guiones (`---`), que
contiene los datos de referencia del documento. A continuación se escribe el texto.

```markdown
---
titulo: "Título del documento"
fecha: 2027-03-15
---

Texto del documento.
```

### 1.4 Convenciones

- **Idioma:** español del Paraguay.
- **Codificación:** UTF-8, para la correcta visualización de tildes y signos.
- **Fechas:** formato `AAAA-MM-DD` (por ejemplo, `2027-03-15`).
- **Números:** separador de miles con punto y decimales con coma (`1.550`; `39,7`).
- **Títulos internos:** las secciones principales se marcan con `##` y las subsecciones con
  `###`. El título del documento se toma de la cabecera y no se repite en el texto.

### 1.5 Control de errores

Cada cambio se revisa automáticamente en uno o dos minutos: cabeceras, nombres de archivo,
enlaces, imágenes, tablas de datos, diagramas y fórmulas. Cada informe se compara además con su
versión en PDF, para detectar oraciones o cifras omitidas, y las cifras de los datos de
referencia se cotejan con el informe del que provienen. El resultado figura en la pestaña
*Actions* y junto a cada cambio: una marca verde indica que todo está en orden; una cruz roja
enumera los errores con el archivo y la línea que deben corregirse. Los campos admitidos para
cada tipo de archivo se especifican en la carpeta `esquema/`.

Si un archivo presenta un error de formato, el sitio web lo omite y conserva la versión
publicada anteriormente. El error se notifica en la sección *Issues* de este repositorio y la
notificación se cierra automáticamente una vez corregido.

---

## 2. Publicaciones

**Carpeta:** `contenido/publicaciones/` · **Plantilla:** `plantillas/informe.md`

Informes técnicos, diagnósticos, propuestas y artículos de opinión. Se publican en la sección
*Informes y Publicaciones* del sitio y en su visor de documentos.

| Campo | Obligatorio | Descripción |
|---|---|---|
| `titulo` | Sí | Título completo del documento. |
| `fecha` | Sí | Fecha de aprobación (`AAAA-MM-DD` o `AAAA-MM`). Determina el orden del listado. |
| `categoria` | Sí | `diagnostico`, `propuesta` u `opinion`. |
| `autor` | Sí | Órgano o persona responsable (por ejemplo, `Comité Ejecutivo`). |
| `extracto` | Sí | Resumen de una o dos oraciones. |
| `lectura` | No | Tiempo estimado de lectura, en minutos. |
| `estado` | No | `publicado` (valor por defecto) o `proximamente`, para anunciar un documento en preparación. |
| `pdf` | No | Nombre del PDF oficial guardado en `documentos/`. |
| `portada` | No | Imagen de portada, guardada en `imagenes/<nombre-del-archivo>/`. |
| `etiquetas` | No | Lista de palabras clave: `["generación", "demanda"]`. |
| `destacado` | No | `true` para destacar el documento en la página de inicio. |

La especificación formal de estos campos se encuentra en `esquema/publicacion.schema.json`.

---

## 3. Documentos en PDF e imágenes

### 3.1 Versiones en PDF

La versión oficial en PDF de cada informe se guarda en `documentos/` y se declara en la cabecera:

```yaml
pdf: informe-2-26.pdf
```

El sitio web ofrece entonces su descarga desde el listado y desde el visor del informe.

### 3.2 Imágenes

Las imágenes de cada publicación se guardan en una carpeta con el mismo nombre que su archivo:
`imagenes/informe-2-26/`. Se insertan en el texto con una ruta relativa:

```markdown
![Proyección de la demanda de potencia](../../imagenes/informe-2-26/figura-1.png)
```

Se recomienda el formato PNG para gráficos y JPG o WebP para fotografías, con un tamaño no
mayor de 2 MB por archivo.

---

## 4. Prensa

**Carpeta:** `contenido/prensa/`

Cada archivo corresponde a un comunicado, una aparición en medios o un evento. El campo `tipo`
determina la sección en la que se publica.

| Tipo | Plantilla | Campos propios |
|---|---|---|
| `comunicado` | `plantillas/comunicado.md` | `extracto` (obligatorio). |
| `aparicion` | `plantillas/aparicion-en-medios.md` | `medio` (obligatorio) y `url` del artículo. |
| `evento` | `plantillas/evento.md` | `tipoEvento` y `lugar` (obligatorios). |

Campos comunes obligatorios: `tipo`, `fecha` (entre comillas: `"2027-03-15"`) y `titulo`.

Campos comunes opcionales:

| Campo | Descripción |
|---|---|
| `informes` | Informes relacionados, por nombre de archivo sin extensión: `["informe-2-26"]`. Las apariciones vinculadas integran la sección *Cobertura en medios* del informe. |
| `actualizado` | Fecha de la última modificación, si el texto se corrigió después de publicado. |
| `tags` | Etiquetas temáticas visibles en la página. |
| `keywords` | Palabras clave para buscadores; no se muestran. |
| `autor` | Área o persona responsable. |
| `categoria` | Línea temática. |

Los eventos con fecha futura figuran como *Próximos* y pasan automáticamente a *Realizados*
una vez transcurrida su fecha.

---

## 5. Glosario técnico

**Carpeta:** `contenido/glosario/` · **Plantilla:** `plantillas/termino-glosario.md`

Un archivo por término. El nombre del archivo es su ancla en la página (`hvdc.md` corresponde
a `/glosario/#hvdc`). El orden alfabético es automático.

| Campo | Obligatorio | Descripción |
|---|---|---|
| `termino` | Sí | Término tal como se muestra. |
| `sigla` | No | Desarrollo de la sigla o denominación en otro idioma. |
| `relacionados` | No | Otros términos del glosario, por nombre de archivo: `["frecuencia", "itaipu"]`. |

---

## 6. Preguntas frecuentes

**Carpeta:** `contenido/preguntas-frecuentes/` · **Plantilla:** `plantillas/pregunta-frecuente.md`

Un archivo por pregunta. La respuesta se redacta debajo de la cabecera.

| Campo | Obligatorio | Descripción |
|---|---|---|
| `pregunta` | Sí | Texto de la pregunta. |
| `orden` | No | Posición en la página (1 = primera). |

Los enlaces a páginas del sitio se escriben desde la raíz: `/glosario/#hvdc`,
`/visor/?doc=informe-2-26`.

---

## 7. Datos de referencia

**Carpeta:** `contenido/datos/` · **Plantilla:** `plantillas/dato.md`

Cada archivo corresponde a un gráfico de la página *Datos*. Las cifras se consignan en una
tabla y el sitio web genera el gráfico a partir de ella.

| Campo | Obligatorio | Descripción |
|---|---|---|
| `titulo` | Sí | Título del gráfico. |
| `descripcion` | Sí | Lectura del gráfico en una o dos oraciones. |
| `informe` | Sí | Informe del que provienen las cifras (nombre de archivo sin extensión). |
| `forma` | Sí | `barras` (una columna de valores) o `rango` (columnas Mínimo y Máximo). |
| `unidad` | Sí | Unidad de medida: `MW`, `GWh/año`, `años`, `USD/MWh`. |
| `orden` | Sí | Posición en la página. |
| `referencia` | No | Valor de una línea de referencia vertical. |
| `referenciaTexto` | No | Rótulo de la línea de referencia. |

---

## 8. Documentos institucionales

**Archivo:** `contenido/institucional/constitucion.md`

Reúne la Constitución, el Acta de constitución, los Estatutos, el Reglamento Interno y el
Código de Ética. Cada documento constituye una sección de nivel `##`. Sus títulos conforman el
índice de la página *Institucional*, por lo que no deben modificarse sin necesidad.

---

## 9. Secciones del sitio web

**Carpeta:** `contenido/sitio/`

Textos de secciones del sitio que no son publicaciones. Cada archivo describe su formato al
comienzo.

| Archivo | Sección |
|---|---|
| `ultima-hora.md` | Avisos de la cinta *Última hora*. Un aviso por línea: `- **Tipo**: [texto](enlace)`. |
| `informe-destacado.md` | Informe destacado de la página de inicio. |
| `comision-directiva.md` | Comité Ejecutivo y su período, en la página *Nosotros*. |
| `equipo.md` | Presidente y su cita, en el kit de prensa y en la página de contacto. |

---

## 10. Directorio de socios

**Carpeta:** `contenido/socios/` · **Plantilla:** `plantillas/socio.md`

Un archivo por socio que haya **autorizado por escrito** la publicación de su nombre. Mientras
la carpeta no exista o esté vacía, la página *Socios* muestra únicamente los requisitos y el
procedimiento de ingreso.

| Campo | Obligatorio | Descripción |
|---|---|---|
| `nombre` | Sí | Nombre con título profesional. |
| `categoria` | Sí | `fundador`, `adherente`, `emerito` o `colectivo` (Estatutos, art. 18). |
| `especialidad` | Sí | Área de desempeño. El directorio se agrupa por este campo. |
| `consentimiento` | Sí | `true`. Constancia de la autorización del socio. Sin este campo el archivo no se publica. |

---

## 11. Recursos de formato

Además de títulos, listas, tablas, negrita, enlaces e imágenes, el visor de documentos admite
los recursos siguientes. El archivo `plantillas/referencia-de-formato.md` muestra un ejemplo
de cada uno.

**Notas al pie**

```markdown
El factor de planta[^1] incide en la energía firme.

[^1]: Relación entre la energía generada y la que se generaría a potencia nominal.
```

**Gráficos y diagramas**

Los gráficos se escriben en bloques `mermaid` con los valores exactos del informe, y el sitio
los dibuja. Tipos utilizados: `xychart-beta` (barras y líneas), `pie showData` (participación),
`gantt` (cronogramas) y `flowchart` (esquemas). Dentro de los diagramas, los números se
escriben sin separador de miles.

````markdown
```mermaid
xychart-beta
    title "Demanda máxima (MW)"
    x-axis [2023, 2024, 2025]
    y-axis "MW" 0 --> 6000
    bar [4744, 5027, 5280]
```
````

**Fórmulas**

```markdown
$$
\eta = \frac{P_{salida}}{P_{entrada}}
$$
```

El signo `$` usado como moneda se escribe `\$`, para que no se interprete como el comienzo de
una fórmula. La forma `US$` no requiere este tratamiento.

**Enlaces**

| Destino | Forma de escribirlo |
|---|---|
| Sitio externo | `[ANDE](https://www.ande.gov.py)` |
| Otro informe | `[Informe Técnico Nº 1/26](./informe-1-26.md)` |
| PDF del repositorio | `[versión en PDF](../../documentos/informe-2-26.pdf)` |
| Sección del mismo documento | `[Conclusiones](#conclusiones)` |

**Tablas de alerta**

En las tablas, las filas que contienen el texto `ALERTA ROJA` o `ALERTA NARANJA` se resaltan
en el color correspondiente, y los valores negativos (déficit) se muestran en rojo.
