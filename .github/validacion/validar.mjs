// Revisión del repositorio de documentos del IPPSE.
//
// Comprueba que cada archivo pueda publicarse en ippse.org.py: cabeceras según los
// esquemas de esquema/, enlaces e imágenes existentes, referencias entre archivos,
// tablas de datos, diagramas Mermaid y fórmulas. Compara cada informe con su PDF para
// detectar información omitida (completitud.mjs). Se ejecuta en GitHub Actions con
// cada cambio (.github/workflows/validar.yml) y también puede ejecutarse a mano:
//
//   cd .github/validacion && npm ci && node validar.mjs
//
// Errores: el sitio no podría publicar el archivo, o falta información del PDF.
// Advertencias: el archivo se publica, pero conviene revisarlo.

import { existsSync, readFileSync, readdirSync, statSync, appendFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Ajv from 'ajv/dist/2020.js';
import katex from 'katex';
import { JSDOM } from 'jsdom';
import { compararConPdf, cifrasAusentes } from './completitud.mjs';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const rel = (p) => path.relative(raiz, p).split(path.sep).join('/');
const leer = (p) => readFileSync(path.join(raiz, p), 'utf8');
const existe = (p) => existsSync(path.join(raiz, p));
const listar = (carpeta, ext = '.md') =>
  existe(carpeta)
    ? readdirSync(path.join(raiz, carpeta)).filter((f) => f.endsWith(ext) && !/^[._]/.test(f))
    : [];

// --- Registro de hallazgos ---------------------------------------------------

const hallazgos = [];
const informar = (nivel, archivo, linea, mensaje) => hallazgos.push({ nivel, archivo, linea, mensaje });
const error = (a, l, m) => informar('error', a, l, m);
const aviso = (a, l, m) => informar('advertencia', a, l, m);

// --- Cabecera: el mismo intérprete que usa el sitio ----------------------------
// El sitio lee un subconjunto de YAML: una línea por campo ("clave: valor"), listas en
// línea ["a", "b"], números enteros y true/false. Lo demás no se interpreta.

const leerCabecera = (archivo, texto, opcional = false) => {
  const m = texto.replace(/^﻿/, '').match(/^---\r?\n([\s\S]*?)\r?\n---(\r?\n|$)/);
  if (!m && opcional) return { datos: {}, lineas: {}, cuerpo: texto, desplazamiento: 0 };
  if (!m) {
    error(archivo, 1, 'Falta la cabecera: el archivo debe comenzar con una línea "---", los campos y otra línea "---".');
    return null;
  }
  const datos = {};
  const lineas = {}; // línea de cada campo, para señalarla en los mensajes
  m[1].split(/\r?\n/).forEach((linea, i) => {
    const n = i + 2;
    const limpia = linea.trim();
    if (!limpia || limpia.startsWith('#')) return;
    if (limpia.startsWith('- ')) {
      error(archivo, n, 'Las listas se escriben en una sola línea: campo: ["uno", "dos"].');
      return;
    }
    const j = limpia.indexOf(':');
    if (j === -1 || !/^[A-Za-z][A-Za-z0-9]*$/.test(limpia.slice(0, j).trim())) {
      error(archivo, n, `Línea de cabecera no reconocida: «${limpia}». Cada línea debe tener la forma campo: valor.`);
      return;
    }
    const clave = limpia.slice(0, j).trim();
    lineas[clave] = n;
    let valor = limpia.slice(j + 1).trim();
    if (valor === '|' || valor === '>' || valor === '|-' || valor === '>-') {
      error(archivo, n, `El campo «${clave}» debe escribirse completo en una sola línea.`);
      return;
    }
    if (/^".*"$/.test(valor) || /^'.*'$/.test(valor)) valor = valor.slice(1, -1);
    if (valor === '') datos[clave] = '';
    else if (valor === 'true' || valor === 'false') datos[clave] = valor === 'true';
    else if (/^-?\d+$/.test(valor)) datos[clave] = Number(valor);
    else if (/^\[.*\]$/.test(valor))
      datos[clave] = valor.slice(1, -1).split(',').map((v) => v.trim().replace(/^["']|["']$/g, '')).filter(Boolean);
    else datos[clave] = valor;
  });
  const lineasCabecera = m[0].split(/\r?\n/).length - 1;
  return { datos, lineas, cuerpo: texto.slice(m[0].length), desplazamiento: lineasCabecera };
};

// --- Esquemas ----------------------------------------------------------------

const ajv = new Ajv({ allErrors: true, strict: false });
const esquemas = Object.fromEntries(
  readdirSync(path.join(raiz, 'esquema'))
    .filter((f) => f.endsWith('.schema.json'))
    .map((f) => [f.replace('.schema.json', ''), ajv.compile(JSON.parse(leer(`esquema/${f}`)))]),
);

const carpetas = {
  'contenido/publicaciones': 'publicacion',
  'contenido/prensa': 'prensa',
  'contenido/glosario': 'termino-glosario',
  'contenido/preguntas-frecuentes': 'pregunta-frecuente',
  'contenido/datos': 'dato',
  'contenido/socios': 'socio',
  'contenido/sitio': null,
  'contenido/institucional': null,
};

const explicar = (e) => {
  const campo = e.instancePath.replace(/^\//, '') || e.params.missingProperty;
  switch (e.keyword) {
    case 'required': return `Falta el campo obligatorio «${e.params.missingProperty}».`;
    case 'additionalProperties': return `Campo no reconocido «${e.params.additionalProperty}»: el sitio lo ignora. ¿Está bien escrito?`;
    case 'enum': return `Valor no admitido en «${campo}». Valores posibles: ${e.params.allowedValues.join(', ')}.`;
    case 'pattern': return campo.startsWith('fecha') || campo === 'actualizado'
      ? `La fecha de «${campo}» debe tener la forma AAAA-MM-DD.`
      : /^(informe|informes|relacionados)(\/|$)/.test(campo)
        ? `Formato no válido en «${campo}»: se escribe el nombre del archivo sin «.md» ni carpeta (por ejemplo, ${campo.startsWith('relacionados') ? 'potencia-instalada' : 'informe-1-26'}).`
        : `Formato no válido en «${campo}».`;
    case 'type': return `«${campo}» debe ser ${({ integer: 'un número entero', string: 'un texto', array: 'una lista ["…"]', boolean: 'true o false' })[e.params.type] ?? e.params.type}.`;
    case 'minLength': return `«${campo}» es demasiado corto.`;
    case 'maxLength': return `«${campo}» supera los ${e.params.limit} caracteres.`;
    case 'const': return `«${campo}» debe ser ${JSON.stringify(e.params.allowedValue)}.`;
    case 'if': return null; // lo explica el error asociado (required)
    default: return `«${campo}»: ${e.message}.`;
  }
};

// --- Diagramas y fórmulas ----------------------------------------------------

const dom = new JSDOM('<!doctype html><html><body></body></html>');
globalThis.window = dom.window;
globalThis.document = dom.window.document;
const { default: mermaid } = await import('mermaid');
mermaid.initialize({ startOnLoad: false });
const tiposMermaid = ['xychart-beta', 'xychart', 'pie', 'gantt', 'flowchart', 'graph'];

/** Bloques de código del cuerpo, con su línea de inicio (relativa al cuerpo). */
const bloques = (cuerpo) => {
  const lista = [];
  const lineas = cuerpo.split('\n');
  for (let i = 0; i < lineas.length; i++) {
    const m = lineas[i].match(/^\s*(`{3,}|~{3,})\s*([\w-]*)/);
    if (!m) continue;
    const cierre = m[1];
    const inicio = i;
    const contenido = [];
    for (i++; i < lineas.length && !lineas[i].trim().startsWith(cierre); i++) contenido.push(lineas[i]);
    lista.push({ lenguaje: m[2], inicio, fin: i, texto: contenido.join('\n') });
  }
  return lista;
};

/** Cuerpo sin bloques de código ni código en línea (mismo número de líneas). */
const sinCodigo = (cuerpo, lista) => {
  const lineas = cuerpo.split('\n');
  for (const b of lista) for (let i = b.inicio; i <= b.fin && i < lineas.length; i++) lineas[i] = '';
  return lineas.map((l) => l.replace(/`[^`]*`/g, (c) => ' '.repeat(c.length))).join('\n');
};

const revisarMermaid = async (archivo, linea, texto) => {
  const tipo = texto.trim().split(/\s+/)[0];
  if (!tiposMermaid.includes(tipo)) {
    aviso(archivo, linea, `Diagrama de tipo «${tipo}»: los informes usan xychart-beta, pie, gantt o flowchart. Verificar que se vea bien en el sitio.`);
  }
  try {
    await mermaid.parse(texto);
  } catch (e) {
    error(archivo, linea, `Diagrama Mermaid con error: ${String(e.message ?? e).split('\n').slice(0, 2).join(' ')}`);
    return;
  }
  // Separador de miles dentro de los valores: Mermaid lo toma como decimal (1.892 = 1,892).
  const valores = tipo.startsWith('xychart')
    ? [...texto.matchAll(/^\s*(?:bar|line)\s*\[([^\]]*)\]/gm)].flatMap((m) => m[1].split(','))
    : tipo === 'pie' ? [...texto.matchAll(/:\s*([\d.,]+)\s*$/gm)].map((m) => m[1]) : [];
  if (valores.some((v) => /^\s*-?\d{1,3}(\.\d{3})+\s*$/.test(v))) {
    error(archivo, linea, 'Los valores del diagrama llevan punto de miles (por ejemplo 1.892). Dentro de Mermaid se escriben sin separador: 1892.');
  }
};

const revisarFormulas = (archivo, cuerpo, desplazamiento) => {
  const texto = cuerpo.replace(/(?<!\\)\bUS\$/g, 'US\\$');
  const lineaDe = (indice) => texto.slice(0, indice).split('\n').length + desplazamiento;
  const enBloque = [...texto.matchAll(/\$\$([\s\S]+?)\$\$/g)];
  for (const m of enBloque) {
    try {
      katex.renderToString(m[1], { displayMode: true, throwOnError: true });
    } catch (e) {
      error(archivo, lineaDe(m.index), `Fórmula con error: ${String(e.message).replace(/^KaTeX parse error: /, '').trim()}`);
    }
  }
  const resto = texto.replace(/\$\$[\s\S]+?\$\$/g, (c) => c.replace(/[^\n]/g, ' '));
  for (const m of resto.matchAll(/(?<![\\$])\$(?!\s)([^$\n]+?)(?<![\s\\])\$(?!\d)/g)) {
    try {
      katex.renderToString(m[1], { throwOnError: true });
    } catch (e) {
      error(archivo, lineaDe(m.index), `Texto entre signos $ que no es una fórmula válida: «$${m[1]}$». Si es moneda, escribir \\$.`);
    }
  }
};

// --- Enlaces e imágenes relativos ---------------------------------------------

const revisarEnlaces = (archivo, cuerpo, desplazamiento) => {
  cuerpo.split('\n').forEach((l, i) => {
    for (const m of l.matchAll(/!?\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
      const destino = m[1];
      if (/^(https?:|mailto:|tel:|#|\/)/.test(destino)) {
        if (destino.startsWith('http://')) aviso(archivo, i + 1 + desplazamiento, `Enlace sin cifrar: ${destino}. Usar https:// si el sitio lo admite.`);
        const visor = destino.match(/^\/visor\/\?doc=([\w-]+)/);
        if (visor && !existe(`contenido/publicaciones/${visor[1]}.md`)) {
          error(archivo, i + 1 + desplazamiento, `El enlace ${destino} apunta a un informe que no existe.`);
        }
        continue;
      }
      const limpio = decodeURI(destino.split('#')[0]);
      if (!limpio) continue;
      const objetivo = rel(path.resolve(path.join(raiz, path.dirname(archivo)), limpio));
      if (!existe(objetivo)) {
        error(archivo, i + 1 + desplazamiento, `${m[0].startsWith('!') ? 'La imagen' : 'El enlace'} apunta a un archivo que no existe: ${destino}`);
      }
    }
  });
};

// --- Tablas de datos -----------------------------------------------------------

const numero = (celda) => Number(String(celda).replace(/[*\s]/g, '').replace(/\./g, '').replace(',', '.'));
const celdas = (fila) => fila.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());

const seriesDatos = [];
const revisarTablaDatos = (archivo, cuerpo, datos, desplazamiento) => {
  const lineas = cuerpo.split('\n');
  const inicio = lineas.findIndex((l) => l.trim().startsWith('|'));
  if (inicio === -1) {
    error(archivo, desplazamiento + 1, 'Falta la tabla de cifras.');
    return;
  }
  const tabla = [];
  for (let i = inicio; i < lineas.length && lineas[i].trim().startsWith('|'); i++) tabla.push({ n: i + 1 + desplazamiento, celdas: celdas(lineas[i]) });
  const [encabezado, , ...filas] = tabla;
  if (datos.forma === 'rango') {
    const columnas = encabezado.celdas.map((c) => c.toLowerCase().normalize('NFD').replace(/\p{M}/gu, ''));
    if (columnas[1] !== 'minimo' || columnas[2] !== 'maximo') {
      error(archivo, encabezado.n, 'Con forma: rango, la segunda y la tercera columna deben llamarse Mínimo y Máximo.');
    }
  }
  if (!filas.length) error(archivo, encabezado.n, 'La tabla no tiene filas de datos.');
  const columnasEsperadas = datos.forma === 'rango' ? 3 : 2;
  if (encabezado.celdas.length > columnasEsperadas) {
    error(archivo, encabezado.n, datos.forma === 'rango'
      ? 'Con forma: rango, la tabla lleva tres columnas: concepto, Mínimo y Máximo.'
      : 'Con forma: barras, la tabla lleva dos columnas: concepto y valor. Cada serie de cifras va en un archivo propio.');
  }
  // Series de cifras, para detectar datos repetidos entre archivos.
  for (let c = 1; c < encabezado.celdas.length; c++) {
    const valores = filas.map((f) => numero(f.celdas[c] ?? ''));
    if (valores.length >= 3 && valores.every(Number.isFinite)) {
      seriesDatos.push({ archivo, n: encabezado.n, columna: encabezado.celdas[c], clave: valores.join(';') });
    }
  }
  for (const f of filas) {
    const valores = datos.forma === 'rango' ? [f.celdas[1], f.celdas[2]] : [f.celdas[1]];
    if (!f.celdas[0] || valores.some((v) => v === undefined || !Number.isFinite(numero(v)))) {
      error(archivo, f.n, `Fila sin valor numérico válido: «${f.celdas.join(' | ')}». Escribir solo el número (1.550 o 39,7), sin unidades.`);
    }
    if (datos.forma === 'rango' && Number.isFinite(numero(valores[0])) && numero(valores[0]) > numero(valores[1])) {
      error(archivo, f.n, 'El Mínimo es mayor que el Máximo.');
    }
    // Cada cifra debe figurar en el informe del que proviene.
    const origen = `contenido/publicaciones/${datos.informe}.md`;
    if (typeof datos.informe === 'string' && existe(origen)) {
      const ausentes = cifrasAusentes(valores.filter(Boolean), leer(origen));
      if (ausentes.length) {
        aviso(archivo, f.n, `${ausentes.join(' y ')} no figura${ausentes.length > 1 ? 'n' : ''} en ${datos.informe}.md. Verificar que la cifra coincida con la del informe.`);
      }
    }
  }
};

/** Línea de un campo de la cabecera; si falta, la línea "---" que cierra la cabecera (donde agregarlo). */
const lineaCampo = (cabecera, campo) => cabecera.lineas?.[campo] ?? (cabecera.desplazamiento || 1);

// --- Archivos del sitio --------------------------------------------------------

const revisarSitio = (archivo, cabecera) => {
  const { datos, cuerpo, desplazamiento } = cabecera;
  const lin = (campo) => lineaCampo(cabecera, campo);
  if (!datos.titulo) error(archivo, lin('titulo'), 'Falta el campo obligatorio «titulo».');
  const nombre = path.basename(archivo, '.md');
  if (nombre === 'ultima-hora') {
    const tipos = ['Alerta', 'Informe', 'Evento', 'Comunicado'];
    const avisos = cuerpo.split('\n').map((l, i) => ({ l: l.trim(), n: i + 1 + desplazamiento })).filter((x) => /^[-*]\s/.test(x.l));
    if (!avisos.length) error(archivo, desplazamiento + 1, 'La cinta no tiene avisos.');
    for (const { l, n } of avisos) {
      const m = l.replace(/^[-*]\s+/, '').match(/^\*\*(\w+)\*\*:?\s*\[([^\]]+)\]\(([^)]+)\)/);
      if (!m) error(archivo, n, 'Formato del aviso: - **Tipo**: [texto](enlace).');
      else if (!tipos.includes(m[1])) error(archivo, n, `Tipo «${m[1]}» no válido: usar ${tipos.join(', ')}.`);
    }
  }
  if (nombre === 'informe-destacado') {
    for (const campo of ['informe', 'numero', 'parte', 'aprobado', 'periodo']) {
      if (!datos[campo]) error(archivo, lin(campo), `Falta el campo «${campo}».`);
    }
    if (datos.informe && !existe(`contenido/publicaciones/${datos.informe}.md`)) {
      error(archivo, lin('informe'), `El informe destacado «${datos.informe}» no existe en contenido/publicaciones/.`);
    }
    for (const seccion of ['Bajada', 'Desafíos', 'Cifras', 'Alternativas', 'Cambio de paradigma']) {
      if (!new RegExp(`^##\\s+${seccion}\\s*$`, 'mi').test(cuerpo)) aviso(archivo, 1, `Falta la sección «## ${seccion}».`);
    }
  }
};

// --- Recorrido -----------------------------------------------------------------

const nombreValido = (f) => /^[a-z0-9]+(-[a-z0-9]+)*\.[a-z0-9]+$/.test(f);
const publicaciones = new Map();

for (const [carpeta, esquema] of Object.entries(carpetas)) {
  for (const f of listar(carpeta)) {
    const archivo = `${carpeta}/${f}`;
    if (!nombreValido(f)) error(archivo, 1, 'Nombre de archivo no válido: minúsculas, sin tildes ni espacios, palabras separadas por guiones.');
    const texto = leer(archivo);
    if (texto.includes('\r\n')) aviso(archivo, 1, 'El archivo usa finales de línea de Windows (CRLF); se normalizan al incorporarlo.');
    const cabecera = leerCabecera(archivo, texto, carpeta === 'contenido/institucional');
    if (!cabecera) continue;
    const { datos, cuerpo, desplazamiento } = cabecera;
    const lin = (campo) => lineaCampo(cabecera, campo);

    if (esquema) {
      const validar = esquemas[esquema];
      if (!validar(datos)) {
        for (const e of validar.errors) {
          const mensaje = explicar(e);
          if (!mensaje) continue;
          const campo = e.params?.missingProperty ?? e.params?.additionalProperty ?? e.instancePath.split('/')[1];
          (e.keyword === 'additionalProperties' ? aviso : error)(archivo, lin(campo), mensaje);
        }
      }
    }
    if (carpeta === 'contenido/sitio') revisarSitio(archivo, cabecera);
    if (carpeta === 'contenido/publicaciones') publicaciones.set(f.replace(/\.md$/, ''), { archivo, datos, cabecera });

    // Referencias a otros archivos del repositorio.
    if (carpeta === 'contenido/publicaciones') {
      const id = f.replace(/\.md$/, '');
      if (datos.pdf && !/^(https?:)?\//.test(datos.pdf) && !existe(`documentos/${datos.pdf.replace(/^(\.\/)?(documentos\/)?/, '')}`)) {
        error(archivo, lin('pdf'), `El PDF «${datos.pdf}» no existe en documentos/.`);
      }
      if (datos.portada && !existe(`imagenes/${id}/${datos.portada}`)) {
        error(archivo, lin('portada'), `La portada «${datos.portada}» no existe en imagenes/${id}/.`);
      }
      if (datos.estado !== 'proximamente' && cuerpo.trim().length < 200) {
        aviso(archivo, desplazamiento + 1, 'El texto es muy breve para un informe publicado. ¿Corresponde estado: proximamente?');
      }
    }
    const informesRef = carpeta === 'contenido/datos' ? [datos.informe] : carpeta === 'contenido/prensa' ? datos.informes ?? [] : [];
    for (const ref of [informesRef].flat().filter((x) => typeof x === 'string' && x).map((x) => x.replace(/.md$/, ''))) {
      if (!existe(`contenido/publicaciones/${ref}.md`)) error(archivo, lin(carpeta === 'contenido/datos' ? 'informe' : 'informes'), `El informe «${ref}» no existe en contenido/publicaciones/.`);
    }
    if (carpeta === 'contenido/glosario') {
      for (const ref of Array.isArray(datos.relacionados) ? datos.relacionados : []) {
        if (!existe(`contenido/glosario/${ref}.md`)) error(archivo, lin('relacionados'), `El término relacionado «${ref}» no existe en contenido/glosario/.`);
      }
    }
    if (carpeta === 'contenido/datos' && (datos.forma === 'barras' || datos.forma === 'rango')) {
      revisarTablaDatos(archivo, cuerpo, datos, desplazamiento);
    }

    // Cuerpo: diagramas, fórmulas, enlaces.
    const lista = bloques(cuerpo);
    for (const b of lista.filter((b) => b.lenguaje === 'mermaid')) {
      await revisarMermaid(archivo, b.inicio + 1 + desplazamiento, b.texto);
    }
    const prosa = sinCodigo(cuerpo, lista);
    revisarFormulas(archivo, prosa, desplazamiento);
    revisarEnlaces(archivo, prosa, desplazamiento);
  }
}

// Datos repetidos: la misma serie de cifras en dos archivos de contenido/datos/.
const porClave = new Map();
for (const s of seriesDatos) porClave.set(s.clave, [...(porClave.get(s.clave) ?? []), s]);
for (const grupo of porClave.values()) {
  const archivos = [...new Set(grupo.map((s) => s.archivo))];
  if (archivos.length < 2) continue;
  for (const s of grupo) {
    const otros = archivos.filter((a) => a !== s.archivo).join(', ');
    error(s.archivo, s.n, `La serie «${s.columna}» repite las mismas cifras que ${otros}. Si la serie ya existe, no se crea otro archivo.`);
  }
}

// Información omitida: cada informe publicado se compara con su PDF oficial.
let comparados = 0;
for (const [id, p] of publicaciones) {
  const pdf = typeof p.datos.pdf === 'string' ? p.datos.pdf.replace(/^(\.\/)?(documentos\/)?/, '') : '';
  if (p.datos.estado === 'proximamente' || !pdf || /^(https?:)?\//.test(pdf) || !existe(`documentos/${pdf}`)) continue;
  comparados++;
  try {
    const omisiones = await compararConPdf(path.join(raiz, 'documentos', pdf), leer(p.archivo));
    for (const o of omisiones) {
      error(p.archivo, 1, o.tipo === 'cifras'
        ? `Posible omisión: cifras de la página ${o.pagina} del PDF que no figuran en el texto: ${o.texto}.`
        : `Posible omisión: este texto de la página ${o.pagina} del PDF no figura en el Markdown: «${o.texto}»`);
    }
  } catch (e) {
    aviso(p.archivo, 1, `No se pudo leer el PDF ${pdf} para compararlo con el texto (${e.message}).`);
  }
}

// Un solo informe destacado.
const destacados = [...publicaciones.values()].filter((p) => p.datos.destacado === true);
if (destacados.length > 1) {
  for (const p of destacados) aviso(p.archivo, lineaCampo(p.cabecera, 'destacado'), `Hay ${destacados.length} informes con destacado: true; normalmente se destaca uno solo.`);
}

// Adjuntos: nombres y tamaño.
for (const carpeta of ['documentos', ...(existe('imagenes') ? readdirSync(path.join(raiz, 'imagenes')).map((d) => `imagenes/${d}`) : [])]) {
  if (!existe(carpeta) || !statSync(path.join(raiz, carpeta)).isDirectory()) continue;
  for (const f of readdirSync(path.join(raiz, carpeta)).filter((f) => !f.startsWith('.'))) {
    const archivo = `${carpeta}/${f}`;
    if (!nombreValido(f) && f !== 'README.md') error(archivo, 1, 'Nombre de archivo no válido: minúsculas, sin tildes ni espacios, palabras separadas por guiones.');
    const mb = statSync(path.join(raiz, archivo)).size / 1048576;
    if (carpeta.startsWith('imagenes') && mb > 2) aviso(archivo, 1, `La imagen pesa ${mb.toFixed(1)} MB; se recomienda no superar 2 MB.`);
    if (carpeta === 'documentos' && !f.endsWith('.pdf')) aviso(archivo, 1, 'La carpeta documentos/ es para las versiones oficiales en PDF.');
  }
}
for (const [id, p] of publicaciones) {
  if (p.datos.estado !== 'proximamente' && p.datos.pdf === undefined && existe(`documentos/${id}.pdf`)) {
    aviso(p.archivo, lineaCampo(p.cabecera, 'pdf'), `Existe documentos/${id}.pdf pero la cabecera no tiene el campo pdf.`);
  }
}

// --- Resultado -----------------------------------------------------------------

const errores = hallazgos.filter((h) => h.nivel === 'error');
const advertencias = hallazgos.filter((h) => h.nivel === 'advertencia');
const enActions = process.env.GITHUB_ACTIONS === 'true';
const escapar = (s) => s.replace(/%/g, '%25').replace(/\r/g, '%0D').replace(/\n/g, '%0A');

for (const h of hallazgos.sort((a, b) => a.archivo.localeCompare(b.archivo) || a.linea - b.linea)) {
  if (enActions) console.log(`::${h.nivel === 'error' ? 'error' : 'warning'} file=${h.archivo},line=${h.linea}::${escapar(h.mensaje)}`);
  console.log(`${h.nivel === 'error' ? '✖' : '⚠'} ${h.archivo}:${h.linea}  ${h.mensaje}`);
}

const revisados = Object.keys(carpetas).reduce((n, c) => n + listar(c).length, 0);
console.log(`Informes comparados con su PDF: ${comparados}.`);
const resumen = errores.length
  ? `${errores.length} error(es) y ${advertencias.length} advertencia(s) en ${revisados} archivos. Los archivos con errores no se publicarán hasta corregirlos.`
  : `Sin errores en ${revisados} archivos${advertencias.length ? ` (${advertencias.length} advertencia(s))` : ''}. El contenido puede publicarse.`;
console.log(`\n${resumen}`);

if (process.env.GITHUB_STEP_SUMMARY) {
  const filas = hallazgos.map((h) => `| ${h.nivel === 'error' ? 'Error' : 'Advertencia'} | \`${h.archivo}\` | ${h.linea} | ${h.mensaje.replace(/\|/g, '\\|')} |`);
  appendFileSync(process.env.GITHUB_STEP_SUMMARY, [
    '## Revisión de documentos', '', resumen, '',
    ...(filas.length ? ['| Nivel | Archivo | Línea | Detalle |', '|---|---|--:|---|', ...filas, ''] : []),
  ].join('\n'));
}

process.exit(errores.length ? 1 : 0);
