import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { plotsAS } from './plots-as.mjs';
import { plotsA2 } from './plots-a2.mjs';
import { plotsExtra } from './plots-extra.mjs';

const read = (name) => readFileSync(new URL(name, import.meta.url), 'utf8');
const output = (name) => new URL(`dist/${name}`, import.meta.url);
const pages = {
  'revision-notes': ['Konspektlar', 'Course notes'],
  simulations: ['Simulyatsiyalar', 'Simulations'],
  'physics-lab': ['Fizika laboratoriyasi', 'Physics lab'],
  'graphing-calculator': ['Grafik kalkulyator', 'Graphing calculator'],
  'paper-3-guide': ['Paper 3', 'Paper 3'],
  'paper-5-guide': ['Paper 5', 'Paper 5']
};

function dataBlock(id, data) {
  return `<script type="application/json" id="${id}">${JSON.stringify(data).replaceAll('<', '\\u003c')}</script>`;
}

function bundle(...files) {
  return files.map((file) => read(file).replace(/^export /gm, '')).join('\n');
}

mkdirSync(output(''), { recursive: true });
copyFileSync(new URL('app.js', import.meta.url), output('app.js'));
writeFileSync(output('style.css'), bundle('style.css', 'phet-catalog.css', 'notes-plots.css', 'notes-reader.css', 'responsive.css'));
writeFileSync(output('notes.js'), bundle('notes-plots-core.mjs', 'notes-plots.js', 'notes.js'));
writeFileSync(output('simulations.js'), bundle('sim-catalog-core.mjs', 'simulations.js'));
writeFileSync(output('graphing-calculator.js'), bundle('graphing-expression.mjs', 'graphing-calculator.js'));

const links = Object.entries(pages).map(([slug, [uz, en]]) =>
  `<a href="${slug}.html" data-uz="${uz}" data-en="${en}">${uz}</a>`).join('\n');

for (const [slug, [, title]] of Object.entries(pages)) {
  let content = read(`${slug}.html`);
  if (slug === 'revision-notes') {
    content += dataBlock('notes-data', JSON.parse(read('notes-data.json')));
    content += dataBlock('notes-plot-data', [...plotsAS, ...plotsA2, ...plotsExtra]);
  }
  if (slug === 'simulations') content += dataBlock('simulation-data', JSON.parse(read('phet-data.json')));
  const script = ['revision-notes', 'simulations', 'graphing-calculator'].includes(slug)
    ? `<script defer src="${slug === 'revision-notes' ? 'notes' : slug}.js"></script>` : '';
  writeFileSync(output(`${slug}.html`), `<!doctype html>
<html lang="uz"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | Abdujalil Physics</title><link rel="stylesheet" href="style.css">
<script defer src="app.js"></script>${script}</head><body>
<div class="progress"></div><header class="site-header">
<a class="brand" href="revision-notes.html">Abdujalil Physics</a>
<button id="menu" type="button" aria-label="Menu" aria-controls="site-nav" aria-expanded="false">☰</button>
<nav id="site-nav" aria-label="Study tools">${links}</nav>
<button id="language" type="button">EN</button><button id="theme" type="button" aria-label="Dark theme">◐</button>
</header><main id="main">${content}</main></body></html>`);
}

