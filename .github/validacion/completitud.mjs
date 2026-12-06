// Comparación de un informe en Markdown con su PDF oficial, para detectar información omitida.
//
// - Frases: cada oración del PDF (6 palabras o más) se busca en el Markdown por secuencias de
//   tres palabras. Si menos de la mitad de sus secuencias aparece, se informa como posible
//   omisión. Así se toleran los cambios de formato (listas en tablas, énfasis, saltos de línea).
// - Cifras: cada número del PDF debe figurar en el Markdown.
//
// Se omiten los elementos de compaginación: encabezados y pies que se repiten en las páginas,
// números de página e índice.

import { readFileSync } from 'node:fs';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';

const K = 3;
const MIN_PALABRAS = 6;
const UMBRAL = 0.5;
const VENTANA = 160; // palabras: cercanía exigida para aceptar un cambio de formato

/** Palabras normalizadas: minúsculas, sin tildes, con los números como fichas propias. */
export const palabras = (texto) =>
  texto
    .toLowerCase()
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .replace(/×/g, 'x')
    .replace(/(\d)([a-z])/g, '$1 $2')
    .replace(/([a-z])(\d)/g, '$1 $2')
    .match(/[a-z0-9ñ]+(?:[.,][0-9]+)*/g) ?? [];

const secuencias = (lista) => {
  const s = new Set();
  for (let i = 0; i + K <= lista.length; i++) s.add(lista.slice(i, i + K).join(' '));
  return s;
};

/** Líneas de texto de cada página, reconstruidas por posición vertical. */
const lineasDelPdf = async (ruta) => {
  const doc = await getDocument({ data: new Uint8Array(readFileSync(ruta)), verbosity: 0, isEvalSupported: false }).promise;
  const paginas = [];
  for (let n = 1; n <= doc.numPages; n++) {
    const { items } = await (await doc.getPage(n)).getTextContent();
    const porLinea = new Map();
    for (const it of items) {
      if (!it.str) continue;
      const y = Math.round(it.transform[5] / 2) * 2;
      porLinea.set(y, [...(porLinea.get(y) ?? []), { x: it.transform[4], ancho: it.width, s: it.str }]);
    }
    // Las piezas contiguas (sin espacio visible entre ellas) se unen sin espacio: el PDF a veces
    // corta una palabra en dos piezas («P» + «otencia»).
    const unir = (partes) =>
      partes
        .sort((a, b) => a.x - b.x)
        .reduce((texto, p, i, lista) => {
          if (i === 0) return p.s;
          const previa = lista[i - 1];
          const hueco = p.x - (previa.x + previa.ancho);
          return texto + (hueco > 1 || /\s$/.test(texto) || /^\s/.test(p.s) ? ' ' : '') + p.s;
        }, '');
    paginas.push(
      [...porLinea.entries()]
        .sort((a, b) => b[0] - a[0])
        .map(([, partes]) => unir(partes).replace(/\s+/g, ' ').trim())
        .filter(Boolean),
    );
  }
  return paginas;
};

/** Revisa un informe. Devuelve [{ pagina, tipo: 'frase' | 'cifras', texto }]. */
export async function compararConPdf(rutaPdf, markdown) {
  const paginas = await lineasDelPdf(rutaPdf);

  // Compaginación: líneas que se repiten en buena parte de las páginas (sin contar números).
  const clave = (l) => palabras(l).filter((p) => !/^\d/.test(p)).join(' ');
  const frecuencia = new Map();
  for (const lineas of paginas) for (const k of new Set(lineas.map(clave))) frecuencia.set(k, (frecuencia.get(k) ?? 0) + 1);
  const repetida = (l) => paginas.length >= 3 && clave(l) && frecuencia.get(clave(l)) >= Math.max(3, paginas.length * 0.4);
  const compaginacion = (l) =>
    repetida(l) || /\.{5,}|…{3,}|_{5,}/.test(l) || /^(p[aá]g(ina)?\.?\s*\d+|\d+|[ií]ndice)$/i.test(l.trim());

  const md = palabras(markdown);
  const mdSecuencias = secuencias(md);
  const posiciones = new Map();
  md.forEach((p, i) => posiciones.set(p, [...(posiciones.get(p) ?? []), i]));

  // ¿Están todas las palabras significativas de la oración, juntas, en algún tramo del Markdown?
  // Así se reconoce el contenido reorganizado (por ejemplo, una lista convertida en tabla).
  const reorganizada = (p, ventana = VENTANA) => {
    const propias = [...new Set(p.filter((w) => w.length >= 4 || /\d/.test(w)))];
    if (!propias.length) return true;
    if (propias.some((w) => !posiciones.has(w))) return false;
    const eventos = propias.flatMap((w, k) => posiciones.get(w).map((i) => [i, k])).sort((a, b) => a[0] - b[0]);
    const cuenta = new Array(propias.length).fill(0);
    let distintas = 0;
    for (let a = 0, b = 0; b < eventos.length; b++) {
      if (cuenta[eventos[b][1]]++ === 0) distintas++;
      while (eventos[b][0] - eventos[a][0] > ventana) if (--cuenta[eventos[a++][1]] === 0) distintas--;
      if (distintas === propias.length) return true;
    }
    return false;
  };
  const mdFichas = new Set(md.flatMap((p) => [p, p.replace(/\./g, '')]));

  const hallazgos = [];
  paginas.forEach((lineas, i) => {
    const pagina = i + 1;
    const utiles = lineas.filter((l) => !compaginacion(l));

    // Oraciones: se unen las líneas y se corta en punto, punto y coma o dos puntos.
    const texto = utiles.join(' ');
    for (const oracion of texto.split(/(?<=[.;:])\s+(?=[^a-záéíóúñ0-9])|\s*[•▪❖✓►●]\s*/)) {
      const p = palabras(oracion);
      if (p.length < MIN_PALABRAS) continue;
      const propias = secuencias(p);
      let presentes = 0;
      for (const s of propias) if (mdSecuencias.has(s)) presentes++;
      if (presentes / propias.size < UMBRAL && !reorganizada(p)) {
        hallazgos.push({ pagina, tipo: 'frase', texto: oracion.length > 220 ? `${oracion.slice(0, 220)}…` : oracion });
      }
    }

    // Cifras con dos o más dígitos.
    const faltan = [
      ...new Set(
        palabras(texto)
          .filter((p) => /^\d/.test(p) && p.replace(/\D/g, '').length >= 2)
          .map((p) => p.replace(/[.,]$/, ''))
          .filter((p) => !mdFichas.has(p) && !mdFichas.has(p.replace(/\./g, ''))),
      ),
    ];
    if (faltan.length) hallazgos.push({ pagina, tipo: 'cifras', texto: faltan.join(', ') });
  });
  return hallazgos;
}

/** Cifras de una tabla de datos que no figuran en el informe citado. */
export function cifrasAusentes(valores, markdownInforme) {
  const fichas = new Set(palabras(markdownInforme).flatMap((p) => [p, p.replace(/\./g, '')]));
  return valores.filter((v) => {
    const p = palabras(String(v))[0];
    return p && !fichas.has(p) && !fichas.has(p.replace(/\./g, ''));
  });
}
