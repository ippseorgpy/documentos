# Instrucciones para asistentes de inteligencia artificial

Este archivo está dirigido a asistentes de inteligencia artificial (modelos de lenguaje, agentes
de programación y herramientas similares) que trabajen con el repositorio de documentos del
Instituto de Profesionales Paraguayos del Sector Eléctrico (IPPSE). Las personas encontrarán la
misma información, con más detalle, en la [Guía editorial](GUIA-EDITORIAL.md).

Repositorio: <https://github.com/ippseorg/documentos>
Archivos en texto plano: `https://raw.githubusercontent.com/ippseorg/documentos/main/<ruta>`
Sitio web que se genera a partir de este repositorio: <https://ippse.org.py>

## 1. Tarea principal: convertir un informe en PDF

La tarea habitual consiste en recibir el PDF de un informe aprobado por el IPPSE y producir los
archivos que deben incorporarse al repositorio. Antes de comenzar, lea:

1. [`GUIA-EDITORIAL.md`](GUIA-EDITORIAL.md): campos y formatos de cada tipo de archivo.
2. [`plantillas/informe.md`](plantillas/informe.md) y
   [`plantillas/referencia-de-formato.md`](plantillas/referencia-de-formato.md).
3. Los informes ya convertidos, como modelo de estilo:
   [`informe-1-26.md`](contenido/publicaciones/informe-1-26.md) e
   [`informe-2-26.md`](contenido/publicaciones/informe-2-26.md), en `contenido/publicaciones/`.
4. La lista de archivos de `contenido/publicaciones/`, `contenido/datos/` y
   `contenido/glosario/`, para no duplicar contenido existente.

Un asistente sin copia local del repositorio puede leer cualquier archivo en
`https://raw.githubusercontent.com/ippseorg/documentos/main/<ruta>` y la lista de una carpeta
en `https://github.com/ippseorg/documentos/tree/main/<carpeta>`.

### 1.1 Regla fundamental: no se omite información

- **Toda la información del PDF debe figurar en el Markdown**: cada párrafo, cifra, tabla,
  gráfico, nota al pie y anexo. Nada se omite ni se resume. Esta regla no admite excepciones.
- El texto se transcribe de forma literal: no se parafrasea ni se corrige el estilo. Se
  conservan las cifras, las unidades, las mayúsculas de los nombres propios (ITAIPU, YACYRETÁ,
  ANDE) y los énfasis del original (negritas y cursivas).
- Se admite presentar el contenido de otra forma y agregar elementos que faciliten la lectura,
  siempre que se construyan con la información del propio informe: convertir en tabla una lista
  de cifras, agregar un diagrama que ilustre un cronograma o una comparación, incorporar
  subtítulos de orientación o enlaces a otros informes del repositorio. Cuando un contenido
  cambia de forma (por ejemplo, de lista a tabla), la nueva forma contiene todos los datos y
  matices de la original.
- Lo agregado no contradice ni modifica las cifras o conclusiones del informe y no incorpora
  datos de otras fuentes.
- Si un fragmento es ilegible o ambiguo, se transcribe lo legible y se informa a la persona que
  solicitó la conversión, en la respuesta y no dentro del archivo.

### 1.2 Archivos que se producen

| Archivo | Cuándo | Contenido |
|---|---|---|
| `documentos/informe-N-AA.pdf` | Siempre | El PDF recibido, sin modificaciones, con ese nombre. Si ya existe, se reemplaza solo cuando el PDF recibido es una versión corregida. |
| `contenido/publicaciones/informe-N-AA.md` | Siempre | Texto íntegro del informe en Markdown, con su cabecera. |
| `imagenes/informe-N-AA/figura-K.png` | Solo si el PDF contiene fotografías, mapas o figuras que no pueden representarse como tabla o diagrama | Imagen recortada de la figura. |
| `contenido/datos/<tema>.md` | Cuando el informe presenta series de cifras de interés general | Tabla de cifras para la página *Datos*. |
| `contenido/glosario/<termino>.md` | Cuando el informe usa términos técnicos que aún no figuran en el glosario | Definición breve, tomada del informe. |
| `contenido/sitio/ultima-hora.md` | Siempre | Se agrega al comienzo de la lista la línea `- **Informe**: [Informe Técnico Nº N/AA: tema en pocas palabras](/visor/?doc=informe-N-AA)`. Si ya hay una línea para ese informe, se reemplaza en lugar de duplicarla. |
| `contenido/sitio/informe-destacado.md` | Solo si se indica que el nuevo informe pasa a ser el destacado | Campos y secciones actualizados con datos del nuevo informe. |

`N` es el número del informe y `AA` los dos últimos dígitos del año: el Informe Técnico Nº 4/27
corresponde a `informe-4-27`. Si ya existe un archivo con ese nombre y `estado: proximamente`,
se **reemplaza su contenido** en lugar de crear otro.

### 1.3 Cabecera del informe

```yaml
---
titulo: "Informe Técnico Nº 4/27 - Título del informe"
fecha: 2027-03-15
categoria: diagnostico
autor: "Comité Ejecutivo"
extracto: "Resumen de una o dos oraciones, de no más de 320 caracteres."
lectura: 35
estado: publicado
pdf: informe-4-27.pdf
etiquetas: ["generación", "planificación energética"]
destacado: false
---
```

- `titulo`: `Informe Técnico Nº N/AA - ` seguido del título en mayúscula inicial (no en
  mayúsculas sostenidas), conservando las siglas y los nombres propios. Si el informe forma parte
  de una serie, se abrevia el título de la serie y se agrega `. Parte II: nombre de la parte`,
  como en los informes existentes: «Informe Técnico Nº 2/26 - Requerimientos de generación
  eléctrica 2026-2035. Parte II: alternativas de nuevas fuentes». Se escribe `Nº`, no `N°`.
- `fecha`: fecha de **aprobación** indicada en el PDF (por ejemplo, «Aprobado en Reunión del
  Comité Ejecutivo del IPPSE de fecha 15.03.2027» corresponde a `2027-03-15`), sin comillas.
- `categoria`: `diagnostico` si el informe analiza una situación o evalúa alternativas;
  `propuesta` si su objeto principal es recomendar un plan o medidas concretas; `opinion` para
  artículos o posiciones. En caso de duda, se consulta a la persona que solicitó la conversión.
- `autor`: el órgano que aprobó el documento, tal como lo indica el PDF.
- `extracto`: redactado a partir del propio informe, en tono institucional e impersonal.
- `lectura`: cantidad de palabras del cuerpo en Markdown (sin la cabecera) dividida por 200,
  redondeada.
- `etiquetas`: de dos a cuatro, en minúsculas. Se reutilizan las existentes cuando
  corresponden: `generación`, `demanda`, `planificación energética`, `transmisión`, `expansión`.
- Cada campo ocupa **una sola línea**. Las listas se escriben en línea: `["uno", "dos"]`. El
  sitio no interpreta listas con guiones ni textos en varias líneas.
- `destacado`: `true` solo si se indica expresamente. En ese caso, el informe que tenía
  `destacado: true` pasa a `false`.

La especificación formal está en [`esquema/publicacion.schema.json`](esquema/publicacion.schema.json);
la carpeta `esquema/` contiene la de cada tipo de documento.

### 1.4 Cuerpo del informe

**Encabezado.** Inmediatamente después de la cabecera se transcribe el texto de la portada del
PDF en negrita: un párrafo por bloque, con saltos de línea dentro del bloque terminados en dos
espacios. Sigue la línea de aprobación en cursiva, **una línea en blanco** y una línea horizontal
(`---`). Sin la línea en blanco, el `---` convierte la línea anterior en título. El título no se
repite con `#` y el logotipo no se incluye.

```markdown
**REQUERIMIENTOS DE GENERACIÓN ELÉCTRICA PARA CUBRIR LA DEMANDA DE POTENCIA**

**RIESGO DE CRISIS ENERGÉTICA**  
**Periodo 2026 – 2035**

*Aprobado en Reunión del Comité Ejecutivo del IPPSE de fecha 14.10.2026*

---
```

**Elementos de compaginación.** No se transcriben el índice o tabla de contenido (el sitio
genera el suyo a partir de los títulos), los encabezados y pies de página que se repiten en cada
hoja, los números de página ni el logotipo. No contienen información propia: la fecha de
aprobación que suele figurar en el pie ya consta en el encabezado del documento.

**Títulos.** Se respeta la numeración y la escritura del original, incluidas las mayúsculas
(`## 1. OBJETO`). Secciones principales con `##`, subsecciones con `###` y `####`. Los anexos
son secciones `##` (`## ANEXO 1: …`). Un rótulo en negrita dentro de un párrafo («se hace
hincapié en los siguientes **DESAFÍOS:**») se mantiene en negrita y no se convierte en título.

**Listas y énfasis.**

- Viñetas de cualquier símbolo (•, ❖, ▪, –) se escriben con `-`, con sangría de dos espacios
  para el segundo nivel.
- Listas con letras o números entre paréntesis (`a)`, `b)`) se escriben como párrafos
  separados que comienzan con la letra en negrita: `**a)** Texto…`.
- Líneas consecutivas sin viñeta se separan con dos espacios al final de cada línea.
- El subrayado no existe en Markdown: el texto subrayado se escribe en negrita, salvo que ya lo
  esté.
- El énfasis se aplica a la frase completa, comillas incluidas: `***“Parte I – Fuentes
  actuales”***`, aunque el original aplique el formato de forma irregular.

**Tablas.** Toda tabla del PDF se transcribe como tabla Markdown, con las mismas filas, columnas
y valores. Las columnas numéricas se alinean a la derecha (`---:`). Las filas que el original
destaca como alerta conservan el texto `ALERTA ROJA` o `ALERTA NARANJA`, que el sitio colorea
automáticamente; los valores negativos (déficit) se escriben con signo menos.

**Gráficos.** Cada gráfico del PDF se reproduce con un diagrama Mermaid construido con **los
valores exactos** del gráfico o de la tabla que lo acompaña, en el mismo lugar del texto. Si el
PDF no indica los valores, se incorpora el gráfico como imagen (ver más abajo). También pueden
agregarse diagramas que ilustren contenido del texto o de una tabla, según el punto 1.1; en ese
caso, el texto o la tabla original se mantiene. Tipos utilizados:

| Gráfico del PDF | Diagrama Mermaid |
|---|---|
| Barras o líneas a lo largo del tiempo | `xychart-beta` |
| Participación porcentual (torta) | `pie showData` |
| Cronogramas y plazos | `gantt` |
| Esquemas, flujos y relaciones | `flowchart` |

Ejemplo de gráfico de barras:

````markdown
```mermaid
xychart-beta
    title "Demanda Máxima histórica del S.I.N. (MW)"
    x-axis [2021, 2022, 2023, 2024, 2025]
    y-axis "MW" 0 --> 6000
    bar [3777, 4270, 4744, 5027, 5280]
```
````

En los diagramas, los números se escriben sin separador de miles (`5280`), porque Mermaid no
los admite; en el texto y en las tablas se usa el formato paraguayo (`5.280`). Para destacar
nodos en alerta dentro de un `flowchart` se usan estas clases:

```text
classDef roja fill:#ffebee,stroke:#d52b1e,color:#8e1b12
classDef naranja fill:#fff3e0,stroke:#e67e00,color:#7a3d00
```

**Imágenes.** Solo para fotografías, mapas o figuras que no pueden representarse de otra forma.
Se guardan en `imagenes/informe-N-AA/` como `figura-1.png`, `figura-2.png`, etc., de no más de
2 MB, y se insertan con un texto alternativo que describa la figura:

```markdown
![Trazado de la línea de transmisión de 500 kV](../../imagenes/informe-4-27/figura-1.png)
```

**Fórmulas.** Se escriben en LaTeX: en línea entre `$…$` y en bloque entre `$$…$$`. El signo
`$` usado como moneda se escribe `\$` (excepto en `US$`, que el sitio reconoce solo).

**Notas al pie.** Con la sintaxis `[^1]` en el texto y `[^1]: Texto de la nota.` al final del
documento.

**Enlaces.** A otro informe del repositorio: `[Informe Técnico Nº 1/26](./informe-1-26.md)`.
A sitios externos: dirección completa con `https://`.

**Convenciones de escritura.** Números con punto de miles y coma decimal (`1.550`; `39,7`).
Codificación UTF-8. Finales de línea LF.

### 1.5 Datos y glosario

- **Datos** (`contenido/datos/`): una tabla por serie de cifras, con el formato de
  [`plantillas/dato.md`](plantillas/dato.md). `forma: barras` lleva una columna de valores;
  `forma: rango` lleva columnas `Mínimo` y `Máximo`. El campo `informe` indica el archivo de
  origen. Las cifras deben coincidir exactamente con las del informe, y las filas siguen el
  orden del PDF. `orden` es el número siguiente al mayor ya usado en la carpeta. Si ya existe un
  archivo con la misma serie, no se crea otro. Los valores que no admiten la forma de la tabla
  (por ejemplo, «5 a 6 años c/u; totalidad: 15 a 20 años») se dejan fuera del dato.

  ```markdown
  ---
  titulo: "Consumo de energía histórico del sistema (2010-2025)"
  descripcion: "Lectura del gráfico en una o dos oraciones, con cifras del informe."
  informe: informe-1-26
  forma: barras
  unidad: "GWh"
  orden: 9
  ---
  Qué miden las cifras y en qué unidad. Fuente original, si el informe la indica.

  | Año | Consumo anual |
  |---|---|
  | 2010 | 10.198 |
  | 2011 | 11.020 |
  ```

  Todos los campos son obligatorios. `informe` es el nombre del archivo **sin** `.md`. Con
  `forma: barras` la tabla tiene exactamente dos columnas (concepto y un valor); dos series
  (por ejemplo, potencia y energía) van en dos archivos. Con `forma: rango` las columnas son
  concepto, `Mínimo` y `Máximo`. Los valores son solo números (`1.550`, `39,7`), sin unidades;
  una celda sin valor en el PDF («—») no se convierte en `0`: esa fila se omite del dato. Si el
  asistente no puede consultar la carpeta, indica a la persona que verifique que la serie no
  exista y que ajuste `orden`; la revisión automática señala además las series repetidas.
- **Glosario** (`contenido/glosario/`): un archivo por término nuevo, con el formato de
  [`plantillas/termino-glosario.md`](plantillas/termino-glosario.md). Antes de crear uno, se
  verifica que el término no exista ya. La definición se basa en el informe y se redacta en una
  o dos oraciones.

  ```markdown
  ---
  termino: "Margen de Reserva de Generación"
  sigla: "MRG"
  relacionados: ["lapso-critico", "deficit"]
  ---
  Definición del término, en una o dos oraciones.
  ```

  Solo se admiten esos tres campos (no lleva `informe`). `sigla` y `relacionados` son
  opcionales; `relacionados` lista nombres de archivo del glosario, sin `.md`. Si el término es
  la sigla misma (por ejemplo, `ANDE`), `sigla` contiene su desarrollo. El nombre del archivo es
  el término en minúsculas, sin tildes y con guiones (`margen-de-reserva-de-generacion.md`).

### 1.6 Verificación antes de entregar

- [ ] El texto del informe está completo: ningún párrafo, cifra, sección, tabla, gráfico, nota
      ni anexo omitido. Conviene recorrer el PDF página por página y comprobarlo.
- [ ] Cada cifra de las tablas y de los diagramas coincide con el PDF.
- [ ] La cabecera cumple el esquema: campos obligatorios presentes, fecha en `AAAA-MM-DD`,
      `extracto` de no más de 320 caracteres.
- [ ] Los nombres de archivo están en minúsculas, sin tildes ni espacios.
- [ ] Cada bloque `mermaid` usa uno de los tipos indicados y no contiene separadores de miles.
- [ ] Las rutas de imágenes y enlaces internos apuntan a archivos existentes.

### 1.7 Forma de entrega

**Si el asistente no tiene acceso de escritura al repositorio** (por ejemplo, un asistente de
conversación), entrega:

1. La lista de archivos, con la ruta completa de cada uno.
2. El contenido completo de cada archivo de texto, en un bloque de código por archivo, listo para
   copiar. Para archivos existentes que reúnen varios elementos (`ultima-hora.md`,
   `informe-destacado.md`, `comision-directiva.md`, `equipo.md`, `constitucion.md`), **nunca el
   archivo completo**: solo las líneas que se agregan o cambian, indicando con precisión dónde van
   (por ejemplo, «al comienzo de la lista, antes de la primera línea que empieza con `- **`») y
   qué líneas se reemplazan, si las hay. El resto del archivo no se toca.
3. Los pasos para incorporarlos desde la página del repositorio en GitHub (requieren una cuenta
   del equipo de editores de la organización `ippseorg`; sin ese permiso, GitHub no permite
   confirmar cambios ni abrir *pull requests*):
   - Archivo nuevo: **Add file › Create new file**, escribir la ruta completa en el nombre
     (por ejemplo, `contenido/publicaciones/informe-4-27.md`), pegar el contenido y confirmar con
     **Commit changes**.
   - Archivo existente: abrirlo, usar el ícono del lápiz (**Edit this file**), insertar o
     cambiar solo las líneas indicadas, sin borrar el resto, y confirmar con **Commit changes**.
   - PDF e imágenes: entrar en la carpeta (`documentos/` o `imagenes/informe-N-AA/`), usar
     **Add file › Upload files**, arrastrar los archivos y confirmar con **Commit changes**.
4. Las observaciones sobre fragmentos dudosos o ilegibles, si las hubiera.

**Si el asistente tiene acceso de escritura** (por ejemplo, un agente con permisos sobre el
repositorio), crea los archivos, verifica la lista anterior y los incorpora en un único
*commit* con el mensaje `Informe Técnico Nº N/AA`.

Con cada incorporación, GitHub revisa automáticamente los archivos (cabeceras, enlaces, tablas
de datos, diagramas y fórmulas) en uno o dos minutos. Además compara cada informe con su PDF
(oraciones y cifras) y verifica que las cifras de `contenido/datos/` figuren en el informe del
que provienen. Una omisión se informa como error, con la página del PDF. El resultado figura en la pestaña
*Actions* del repositorio y junto a cada *commit*: una marca verde indica que todo está en orden
y una cruz roja enumera los errores, con el archivo y la línea. La misma revisión puede
ejecutarse localmente con `cd .github/validacion && npm ci && node validar.mjs`.

El sitio incorpora los cambios en su actualización diaria, por la mañana. Si algún archivo tiene
un error de formato, el
sitio lo omite, conserva la versión anterior y abre un aviso en la sección *Issues* del
repositorio con la descripción del problema.

## 2. Consulta del contenido

Para responder preguntas sobre el sector eléctrico paraguayo a partir de este repositorio:

- Los informes técnicos están en `contenido/publicaciones/` y contienen íntegramente la
  información de su versión oficial en PDF (`documentos/`), con tablas y diagramas que
  facilitan su lectura. Ante cualquier diferencia, prevalece el PDF.
- Las cifras de referencia, en tablas, están en `contenido/datos/`.
- Las definiciones de términos técnicos están en `contenido/glosario/`.
- La posición institucional del IPPSE es la expresada en los documentos aprobados por el Comité
  Ejecutivo o la Reunión General de Miembros; las apariciones en medios de `contenido/prensa/`
  son referencias de cobertura periodística.
- Al citar, se indica el informe y su fecha de aprobación, según la forma de cita del
  [README](README.md#forma-de-citar).

El índice [`llms.txt`](llms.txt) enumera los archivos principales con su dirección en texto plano.
