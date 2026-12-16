# Instituto de Profesionales Paraguayos del Sector Eléctrico

## Repositorio de documentos institucionales

Este repositorio reúne los informes técnicos, comunicados, documentos institucionales y demás
contenidos publicados por el **Instituto de Profesionales Paraguayos del Sector Eléctrico (IPPSE)**,
asociación civil técnica e independiente fundada el 23 de abril de 1993 en Asunción, República
del Paraguay.

Constituye la fuente oficial del contenido del sitio web institucional
[ippse.org.py](https://ippse.org.py), que se actualiza automáticamente a partir de los archivos
aquí publicados.

## Contenido

| Carpeta | Contenido |
|---|---|
| `contenido/publicaciones/` | Informes técnicos, diagnósticos, propuestas y artículos de opinión. |
| `contenido/prensa/` | Comunicados oficiales, apariciones en medios de comunicación y eventos. |
| `contenido/institucional/` | Constitución, Acta de constitución, Estatutos, Reglamento Interno y Código de Ética. |
| `contenido/datos/` | Cifras de referencia extraídas de los informes, en forma de tablas. |
| `contenido/glosario/` | Definiciones de términos técnicos del sector eléctrico. |
| `contenido/preguntas-frecuentes/` | Respuestas a consultas frecuentes, fundamentadas en los informes. |
| `contenido/sitio/` | Textos de secciones del sitio web: avisos, informe destacado y Comité Ejecutivo. |
| `documentos/` | Versiones oficiales en PDF de los informes. |
| `imagenes/` | Figuras e imágenes de las publicaciones, organizadas por informe. |
| `esquema/` | Especificación técnica de la cabecera de cada tipo de documento. |
| `plantillas/` | Modelos para la redacción de nuevos documentos. |
| `AGENTS.md` | Instrucciones para asistentes de inteligencia artificial. |
| `llms.txt` | Índice del contenido para consulta automatizada. |
| `CITATION.cff` | Datos para citar el repositorio. |
| `LICENSE` | Licencia CC BY 4.0. |

Todo el contenido se redacta en Markdown, un formato de texto legible sin herramientas
especiales. Cada archivo incluye al inicio una cabecera con sus datos de referencia: título,
fecha, autoría y categoría.

## Carácter oficial de los documentos

Expresan la posición institucional del IPPSE únicamente los documentos aprobados por el Comité
Ejecutivo o por la Reunión General de Miembros, conforme a los artículos 20 y 21 de los
Estatutos. Cada informe indica el órgano responsable de su elaboración y su fecha de aprobación.

Cada informe de `contenido/publicaciones/` contiene íntegramente la información de su versión
oficial en PDF, y puede incluir tablas y diagramas que facilitan su lectura. Ante cualquier
diferencia, prevalece la versión en PDF. Los archivos de `documentos/` e `imagenes/` son adjuntos de esos textos y no contienen
información adicional.

## Forma de citar

> IPPSE (año). *Título del informe*. Instituto de Profesionales Paraguayos del Sector Eléctrico.
> Asunción, Paraguay.

Ejemplo:

> IPPSE (2026). *Informe Técnico Nº 2/26 - Requerimientos de generación eléctrica 2026-2035.
> Parte II: alternativas de nuevas fuentes*. Instituto de Profesionales Paraguayos del Sector
> Eléctrico. Asunción, Paraguay.

## Publicación de nuevos contenidos

La incorporación de documentos está a cargo de las personas autorizadas por el IPPSE, que
integran el equipo de editores de la organización [ippseorg](https://github.com/ippseorg) en
GitHub. Cada persona trabaja con su propia cuenta, de modo que el historial registra la autoría
de cada cambio. Solo los integrantes del equipo pueden modificar archivos, crear ramas y abrir
solicitudes de cambio (*pull requests*); cualquier persona puede consultar, descargar o copiar
el contenido en los términos de su licencia. Las solicitudes de acceso se dirigen a
contacto@ippse.org.py.

El procedimiento, los formatos admitidos y los campos de cada tipo de documento se describen en la
[Guía editorial](GUIA-EDITORIAL.md). La carpeta [`plantillas/`](plantillas/) contiene un modelo
para cada tipo de documento.

Cada cambio se revisa automáticamente en uno o dos minutos; los errores, si los hay, se
indican con el archivo y la línea que deben corregirse. El sitio web incorpora los cambios en
su actualización diaria, por la mañana, sin intervención técnica adicional.

## Incorporación de un informe con asistencia de inteligencia artificial

La conversión de un informe en PDF a los archivos de este repositorio puede encargarse a un
asistente de inteligencia artificial (ChatGPT, Claude, Gemini u otro). Las instrucciones que el
asistente debe seguir se encuentran en [`AGENTS.md`](AGENTS.md).

1. Se adjunta el PDF del informe en una conversación con el asistente. Si el asistente no puede
   abrir enlaces, se adjunta también el archivo [`AGENTS.md`](AGENTS.md), descargado de este
   repositorio.
2. Se envía la siguiente solicitud:

   > Convierta el informe adjunto en los archivos del repositorio
   > https://github.com/ippseorg/documentos siguiendo las instrucciones de su archivo
   > AGENTS.md (https://raw.githubusercontent.com/ippseorg/documentos/main/AGENTS.md).
   > Entregue cada archivo con su ruta completa y su contenido, y los pasos para subirlos.

3. Se revisa el resultado y se incorporan los archivos desde GitHub, según los pasos que indica
   el asistente.

El asistente transcribe el informe sin omitir información y reproduce sus tablas, gráficos y
fórmulas con los recursos de formato del repositorio. Una vez incorporados los archivos, la
revisión automática compara el texto con el PDF y señala cualquier oración o cifra que no
figure en él. La revisión final antes de publicar corresponde a la persona responsable de la
incorporación.

## Consulta automatizada

Los asistentes de inteligencia artificial y otras herramientas pueden consultar este
repositorio directamente. El archivo [`llms.txt`](llms.txt) enumera los contenidos principales
con su dirección en texto plano, y [`AGENTS.md`](AGENTS.md) describe la organización del
contenido y la forma de citarlo.

## Uso del contenido

Los contenidos de este repositorio son de autoría del IPPSE y se publican bajo la licencia
[Creative Commons Atribución 4.0 Internacional (CC BY 4.0)](LICENSE): se autoriza su
reproducción, distribución y adaptación, total o parcial, para cualquier fin, con mención
expresa de la fuente y de los cambios realizados.

## Contacto

Instituto de Profesionales Paraguayos del Sector Eléctrico
Asunción, República del Paraguay
[ippse.org.py/contacto](https://ippse.org.py/contacto/)
