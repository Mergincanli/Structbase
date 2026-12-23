#!/usr/bin/env node
// Writes a real HTML file for every address of the site, so that a deep link or a refresh on GitHub Pages
// answers 200 with the right title, description and first screen. Anything else falls to 404.html, which
// is the app as well. Runs after "vite build"; needs Node 22.18 or later, which reads the .ts file below.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { APP } from './lib/library.mjs';
import { BASE, dataVersion } from './lib/site.mjs';
import { escapeHtml as esc } from './lib/text.mjs';
import { ENOUGH, SIZES } from '../src/atlas/sprite.ts';
import { LOGO, NAV, PATHS } from '../src/ui/paths.ts';

const DIST = join(APP, 'dist');
const SITE = (process.env.SITE_URL ?? '').replace(/\/+$/, ''); // https://owner.github.io/Repo, set by the Pages workflow
const template = readFileSync(join(DIST, 'index.html'), 'utf8');
const manifest = JSON.parse(readFileSync(join(DIST, 'manifest.json'), 'utf8'));
const index = JSON.parse(readFileSync(join(DIST, 'data', 'index.json'), 'utf8'));
const detail = (id) => JSON.parse(readFileSync(join(DIST, 'data', 'entry', `${id}.json`), 'utf8'));
const version = dataVersion();
const data = (name) => `${BASE}data/${name}?v=${version}`;
const byKey = new Map(index.regions.map((r) => [r.key, r]));

const font = (part) => Object.values(manifest).find((f) => f.src?.includes(part))?.file;
const FONTS = [font('sofia-sans-extra-condensed-latin-wght'), font('alegreya-sans-latin-400-normal')];

/** The script and style files a page's own chunk brings along. */
function files(source) {
  const [js, css] = [new Set(), new Set()];
  const walk = (key) => {
    const chunk = manifest[key];
    if (!chunk || chunk.isEntry || js.has(chunk.file)) return;
    js.add(chunk.file);
    chunk.css?.forEach((c) => css.add(c));
    chunk.imports?.forEach(walk);
  };
  if (source) walk(source);
  return { js: [...js], css: [...css] };
}

const header = (view) => `<header class="top"><a class="wordmark" href="${BASE}"><svg class="logo" viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">${LOGO}</svg>Structbase</a><nav aria-label="Main">${NAV.map((l) => `<a href="${BASE}${l.to}"${l.view === view ? ' aria-current="page"' : ''}><svg class="icon" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="${PATHS[l.icon]}"/></svg><span>${l.name}</span></a>`).join('')}</nav></header>`;
const waiting = (what, tag = 'main class="page"') => `<${tag}><div class="waiting"><span class="hatch"></span>Loading ${what}</div></${tag.split(' ')[0]}>`;
const links = (list) => `<noscript><ul>${list.map((e) => `<li><a href="${BASE}entry/${e.id}/">${esc(e.n)}</a></li>`).join('')}</ul></noscript>`;

/** The front page asks for the opening's still, its code and the picture of the small buildings before anything else asks for them. */
const ahead = () => {
  const named = (part) => {
    const found = Object.entries(manifest).find(([key, f]) => (f.src ?? key).includes(part));
    if (!found) throw new Error(`${part} is not in the build`);
    return BASE + found[1].file;
  };
  const small = (size) => data(`landmarks-${size}.webp`);
  return `<script>
      {
        const root = document.documentElement, ask = (o) => document.head.append(Object.assign(document.createElement('link'), o));
        if (root.classList.contains('opening')) {
          const still = Object.assign(new Image(), { fetchPriority: 'high', src: innerWidth <= 760 ? "${named('roll-tall')}" : "${named('roll-wide')}" });
          window.still = still.decode().then(() => { if (root.classList.contains('opening')) root.classList.add('roll'); }, () => {});
          ask({ rel: 'modulepreload', href: "${named('opening/play')}", crossOrigin: '' });
        }
        ask({ rel: 'preload', as: 'image', href: ${ENOUGH} ? "${small(SIZES[0])}" : "${small(SIZES[1])}" });
      }
    </script>`;
};

function write(path, { title, description, view, body, source, fetches = [], status, first = '' }) {
  const { js, css } = files(source);
  const full = title ? `${title} · Structbase` : 'Structbase: an atlas of European buildings';
  const head = [
    ...(first ? [first] : []),
    ...FONTS.map((f) => `<link rel="preload" as="font" type="font/woff2" href="${BASE}${f}" crossorigin>`),
    ...js.map((f) => `<link rel="modulepreload" crossorigin href="${BASE}${f}">`),
    ...['index.json', ...fetches].map((f) => `<link rel="preload" as="fetch" href="${data(f)}" crossorigin>`),
    `<meta property="og:title" content="${esc(full)}">`, `<meta property="og:description" content="${esc(description)}">`, '<meta property="og:type" content="website">',
    ...(SITE ? [`<meta property="og:url" content="${SITE}/${path}">`, `<meta property="og:image" content="${SITE}/share.png">`, '<meta name="twitter:card" content="summary_large_image">', `<link rel="canonical" href="${SITE}/${path}">`] : []),
    ...(status === 404 ? ['<meta name="robots" content="noindex">'] : []),
  ];
  const html = template
    .replace(/<title>.*?<\/title>/s, () => `<title>${esc(full)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, (_, a) => a + esc(description))
    .replace('<!--head-->', () => head.join('\n    '))
    .replace('</head>', () => `${css.map((f) => `  <link rel="stylesheet" crossorigin href="${BASE}${f}">\n  `).join('')}</head>`) // after the base styles, as when the app loads them
    .replace('<!--app-->', () => `<div class="app view-${view}">${header(view)}${body}</div>`);
  if (!html.includes(esc(full)) || html.includes('<!--app-->')) throw new Error(`The template lost its placeholders (${path || 'home'})`);
  const file = join(DIST, status === 404 ? '404.html' : join(path, 'index.html'));
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

let pages = 0;
const page = (path, o) => { write(path, o); pages++; };
const total = `${index.entries.length} European building styles and village types`;

page('', { view: 'atlas', description: `${total} on one illustrated map, with real buildings to look at.`, body: waiting('the map', 'main class="atlas empty"') + links(index.entries), fetches: ['map.json'], first: ahead() });
for (const r of index.regions) {
  const list = [...r.own, ...(r.shared ?? []), ...(r.spots ?? []), ...(r.villages ?? [])].map((i) => index.entries[i]);
  page(`region/${r.key}/`, { view: 'atlas', title: r.title ?? r.name, description: `${r.title ?? r.name} on the atlas: ${list.slice(0, 4).map((e) => e.n).join(', ')}${list.length > 4 ? ` and ${list.length - 4} more` : ''}.`, body: waiting('the map', 'main class="atlas empty"') + links(list), fetches: ['map.json'] });
}
page('catalog/', { view: 'catalog', title: 'Catalog', description: `Search and filter ${total}.`, body: `<main class="page catalog"><div class="catalog-head"><h1>Catalog</h1></div>${links(index.entries)}</main>`, source: 'src/catalog/Catalog.tsx' });
page('moodboard/', { view: 'board', title: 'Moodboard', description: 'Compare the styles you starred and export the shortlist.', body: waiting('your moodboard'), source: 'src/board/Board.tsx' });
page('about/', { view: 'about', title: 'About', description: 'Where the research, photos, colours and map come from, and what to check yourself.', body: waiting('the page'), source: 'src/about/About.tsx' });

for (const e of index.entries) {
  const d = detail(e.id);
  const term = [e.full, e.term && !e.full?.includes(e.term) ? e.term : ''].filter(Boolean).join(' · ');
  const home = byKey.get(e.home);
  page(`entry/${e.id}/`, {
    view: 'entry', title: e.n, source: 'src/entry/Entry.tsx', fetches: [`entry/${e.id}.json`],
    description: `${e.glance} ${e.iso.map((c) => index.countries[c]).join(', ')}.`,
    body: `<main class="page entry"><nav class="crumbs">${home ? `<a href="${BASE}region/${home.key}/"><svg class="icon" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="${PATHS.atlas}"/></svg>${esc(home.name)}</a>` : ''}</nav><header class="hero"><div class="hero-text seed"><h1>${esc(e.n)}</h1>${term ? `<p class="hero-term">${esc(term)}</p>` : ''}<p class="hero-glance">${esc(e.glance)}</p></div><div class="hero-drawing sheet"><img class="drawing" src="${data(`draw/${e.id}.svg`)}" alt=""><span class="swatches" aria-hidden="true">${e.sw.map((c) => `<i style="background:${c}"></i>`).join('')}</span></div></header>`
      + `<noscript><h2>Real places</h2><ul>${d.examples.map((x) => `<li><a href="${esc(x.m)}">${esc(x.n)}</a>, ${esc(x.a)}</li>`).join('')}</ul></noscript></main>`,
  });
}
write('', { status: 404, view: 'missing', title: 'Not on the map', description: 'There is no page at this address.', body: waiting('the page') });
rmSync(join(DIST, 'manifest.json'));
console.log(`${pages} pages and 404.html written under ${BASE}${SITE ? ` for ${SITE}` : ''}`);
