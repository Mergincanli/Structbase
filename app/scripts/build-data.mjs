#!/usr/bin/env node
// CSV -> static JSON. Reads the research under docs/architecture-library, never writes there.
//
//   public/data/index.json     one light card per entry, the regions and the runs   (loaded at start)
//   public/data/map.json       map shapes, region outlines and pins                 (loaded by the atlas)
//   public/data/entry/*.json   everything about one entry                           (loaded by its page)
//   public/data/search.json    every word of the research, by entry                 (loaded on first search)
//   public/data/draw/*.svg     the inked building of each entry
//
// The same CSVs always give the same files. The script stops if a row would be dropped, and warns
// about anything a person may want to tidy in config/.
import { mkdirSync, readFileSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { APP, commonsTitle, readManifest, readRuns } from './lib/library.mjs';
import { withoutHidden } from './lib/hidden.mjs';
import { splitCell } from './lib/csv.mjs';
import { blocks, brief, fold, plain, toHtml } from './lib/text.mjs';
import { COUNTRY, gazetteer, ISO, locate, mapsQuery } from './lib/places.mjs';
import { fullName, shortName } from './lib/names.mjs';
import { ERAS, erasFor, FRONT_LINE, styleYears } from './lib/eras.mjs';
import { KIT, kitClass } from './lib/kit.mjs';
import { seasonPalettes, swatches } from './lib/palette.mjs';
import { draw } from './lib/draw.mjs';
import { describe as autoDrawing } from './lib/draw-auto.mjs';
import { share } from './lib/arcs.mjs';
import { drawMap, project, zoneShape } from './lib/map.mjs';
import { oddAddress } from './photos.mjs';
import { cardScore, choose, MOST } from '../src/photo-choice.ts';

const OUT = process.env.STRUCTBASE_OUT || join(APP, 'public', 'data');
const REPO = 'https://github.com/Mergincanli/Structbase/blob/main/docs/architecture-library';
const config = (name) => JSON.parse(readFileSync(join(APP, 'config', name), 'utf8'));
const names = config('names.json').short;
const regionsConfig = config('regions.json');
const { leads, never } = config('photos.json');
const drawings = config('drawings.json');
const unsaid = config('unsaid.json');
const runTitles = config('runs.json').runs;
const givenYears = { ...config('years.json').built, ...config('years.json').corrected };
const photoFile = join(APP, 'data', 'photos.json');
const photos = existsSync(photoFile) ? JSON.parse(readFileSync(photoFile, 'utf8')) : {};
const looks = JSON.parse(readFileSync(join(APP, 'data', 'looks.json'), 'utf8')); // what each picture shows; see scripts/look.mjs

const warnings = [];
const warn = (text) => warnings.push(text);
const slugify = (s) => fold(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const CATEGORIES = [
  { key: 'urban', name: 'Urban and civic', match: /urban/i },
  { key: 'vernacular', name: 'Regional and vernacular', match: /vernacular|regional/i },
  { key: 'expressive', name: 'Expressive 1870–1939', match: /expressive/i },
  { key: 'industrial', name: 'Industrial and infrastructure', match: /industrial/i },
  { key: 'village', name: 'WW2 village', match: null },
];

// ---------------------------------------------------------------- read

/** Remarks about the AI prompts, and those written to the owner by name, stay out of the pages. The CSVs keep them. config/unsaid.json holds words to cut, or [words, better words]. */
function withoutAsides(row) {
  return Object.fromEntries(Object.entries(row).map(([key, cell]) => {
    if (/prompt/.test(key) || !cell) return [key, cell];
    const text = unsaid.reduce((t, words) => t.replaceAll(...(Array.isArray(words) ? words : [words, ''])), cell.replaceAll('\r\n', '\n'));
    if (/\bMusti\b/.test(text)) warn(`${row.code ?? row.id ?? row.style_code ?? row.type_id}, ${key}: visitors will read the owner's name; add those words to config/unsaid.json`);
    if (/\bprompts?\b/i.test(text)) warn(`${row.code ?? row.id ?? row.style_code ?? row.type_id}, ${key}: visitors will read about a prompt; add those words to config/unsaid.json`);
    return [key, text];
  }));
}

const runs = withoutHidden(readRuns(), { warn }).map((run) => ({ ...run, entries: run.entries.map(withoutAsides), examples: run.examples.map(withoutAsides) }));
const manifest = readManifest();
const byName = gazetteer();
const rows = [];
for (const run of runs) {
  for (const row of run.entries) {
    const village = run.schema === 'villages';
    const code = village ? row.id : row.code;
    rows.push({ run: run.run, code, id: `r${run.run}-${code.toLowerCase()}`, key: `${run.run}:${code}`, village, row, examples: [] });
  }
  for (const example of run.examples) {
    const code = example.style_code ?? example.type_id;
    const owner = rows.find((r) => r.run === run.run && r.code === code);
    if (!owner) throw new Error(`${run.folder}: an example belongs to "${code}", which is not in the entries CSV`);
    owner.examples.push(example);
  }
}
const ids = new Set(rows.map((r) => r.id));
if (ids.size !== rows.length) throw new Error('Two entries in one run share a code');

for (const r of rows) {
  const raw = r.village ? r.row.type_name : r.row.style_name;
  r.term = r.village ? '' : plain(r.row.local_term);
  r.full = fullName(raw, r.row.local_term);
  r.short = names[r.key] ?? shortName(r.full);
  if (r.short.length > 44) warn(`${r.key}: "${r.short}" is long for a card; add a short name to config/names.json`);
}

/** "FR-7" in the text of a Run 1 entry means Run 1's FR-7; other runs are tried when that fails. */
const linkFor = (from) => (code) => {
  const hit = rows.find((r) => r.run === from.run && r.code === code) ?? (rows.filter((r) => r.code === code).length === 1 ? rows.find((r) => r.code === code) : null);
  return hit && hit !== from ? { slug: hit.id, name: hit.short } : null;
};

// ---------------------------------------------------------------- places and countries

const townList = [];
const townIndex = new Map();
function townOf(place) {
  const key = `${place.town}|${place.iso}`;
  if (!townIndex.has(key)) {
    const [x, y] = project([place.lon, place.lat]);
    townIndex.set(key, townList.length);
    townList.push([place.town, x, y, place.iso, ...(place.approx ? [1] : [])]);
  }
  return townIndex.get(key);
}

for (const r of rows) {
  const pair = r.village ? '' : r.row.shared_pair.trim();
  const own = r.village ? '' : r.row.country_or_group.trim();
  const listed = pair ? pair.split(/\s+and\s+|,\s*/) : ISO[own] ? [own] : manifest.derived[r.key]?.countries ?? [];
  let isos = listed.map((n) => ISO[n]).filter(Boolean);
  r.pins = r.examples.map((x) => {
    const name = plain(x.example ?? x.place);
    const place = locate(byName, { name, query: mapsQuery(x.google_maps_link), isos: isos.length ? isos : Object.keys(COUNTRY) });
    if (!place || place.choices) {
      warn(`${r.key}: no single town found for "${name}"; it is pinned beside the entry's other places. Add it to config/places.json`);
      return null;
    }
    return { index: townOf(place), iso: place.iso, approx: place.approx, town: place.town };
  });
  if (!isos.length) isos = [...new Set(r.pins.filter(Boolean).map((p) => p.iso))];
  if (!isos.length) throw new Error(`${r.key}: no country could be worked out, so it cannot go on the map`);
  r.isos = isos;
  r.pair = pair ? isos : null;
  const known = r.pins.find((p) => p && isos.includes(p.iso)) ?? r.pins.find(Boolean);
  if (!known) throw new Error(`${r.key}: none of its examples could be placed on the map`);
  r.pins = r.pins.map((p) => p ?? { ...known, approx: true });
}

// ---------------------------------------------------------------- regions

const spotlight = (r) => !r.village && !r.pair && !ISO[r.row.country_or_group.trim()];
const covered = [];
for (const r of rows) if (!r.village && !r.pair && !spotlight(r)) for (const iso of r.isos) if (!covered.includes(iso)) covered.push(iso);

const regions = [];
const add = (region) => { regions.push(region); return region; };
const indexOf = new Map(rows.map((r, i) => [r, i]));
const pick = (test) => rows.filter(test).map((r) => indexOf.get(r));

for (const iso of covered) {
  add({
    key: slugify(COUNTRY[iso]), kind: 'country', iso, name: COUNTRY[iso],
    own: pick((r) => !r.village && !r.pair && !spotlight(r) && r.isos.includes(iso)),
    shared: pick((r) => r.pair?.includes(iso)),
    spots: pick((r) => spotlight(r) && r.isos.includes(iso)),
    villages: pick((r) => r.village && r.isos.includes(iso)),
  });
}
const pairs = [];
for (const r of rows.filter((x) => x.pair)) {
  const found = pairs.find((p) => p.isos.every((iso) => r.pair.includes(iso)));
  if (found) { found.own.push(indexOf.get(r)); continue; }
  const setting = regionsConfig.pairs[r.pair.join('-')] ?? regionsConfig.pairs[[...r.pair].reverse().join('-')];
  if (!setting) warn(`${r.key}: the border ${r.pair.join('-')} has no name in config/regions.json, so a plain one is used`);
  pairs.push({ key: r.pair.join('-').toLowerCase(), kind: 'pair', isos: r.pair, name: setting?.name ?? `${r.pair.map((i) => COUNTRY[i]).join(' and ')} border`, clip: setting?.clip, own: [indexOf.get(r)] });
}
pairs.forEach(({ clip, ...p }) => add(p));
for (const r of rows.filter((x) => x.village)) {
  const zone = regionsConfig.zones[r.row.region];
  const key = zone?.slug ?? `ww2-${slugify(r.row.region)}`;
  const region = regions.find((g) => g.key === key) ?? add({ key, kind: 'zone', name: zone?.name ?? r.row.region, title: r.row.region, date: zone?.date ?? '', isos: [], own: [] });
  region.own.push(indexOf.get(r));
  for (const iso of r.isos) if (!region.isos.includes(iso)) region.isos.push(iso);
}
for (const r of rows.filter(spotlight)) add({ key: r.id, kind: 'spot', isos: r.isos, name: r.short, own: [indexOf.get(r)] });

const homeOf = (r) => regions.find((g) => (r.village ? g.kind === 'zone' : r.pair ? g.kind === 'pair' : spotlight(r) ? g.kind === 'spot' : g.kind === 'country') && g.own.includes(indexOf.get(r)));
for (const r of rows) {
  r.home = homeOf(r);
  if (!r.home) throw new Error(`${r.key} belongs to no region on the map`);
}

// ---------------------------------------------------------------- one entry

const SECTIONS = {
  styles: [
    ['look', 'silhouette', 'Silhouette and roof', 'f04_silhouette_roof'],
    ['look', 'facade', 'Façade', 'f05_facade'],
    ['look', 'details', 'Signature details', 'f06_signature_details'],
    ['build', 'proportions', 'Proportions', 'f07_typical_proportions'],
    ['build', 'ruin', 'Damaged and ruined look', 'f08_damaged_ruined_look'],
    ['build', 'weathering', 'Weathering and vegetation', 'f09_weathering_vegetation'],
    ['research', 'name', 'Name and local term', 'f01_name_local_term'],
    ['research', 'period', 'Regions and period', 'f02_regions_period'],
    ['research', 'types', 'Building types', 'f03_building_types'],
    ['research', 'people', 'Architects and builders', 'f10_architects_builders'],
  ],
  villages: [
    ['look', 'buildings', 'Buildings', 'f02_buildings'],
    ['look', 'streets', 'Streets', 'f03_streets'],
    ['look', 'furniture', 'Street furniture', 'f04_street_furniture'],
    ['look', 'landscape', 'Landscape and vegetation', 'f05_landscape_vegetation'],
    ['build', 'ruin', 'Wartime state', 'f07_wartime_state'],
    ['build', 'proportions', 'Proportions', 'f08_proportions'],
    ['build', 'weathering', 'Weather and light', 'f06_weather_palette'],
    ['build', 'vegetation-kit', 'Vegetation kit pieces', 'vegetation_kit_pieces'],
    ['build', 'props-kit', 'Prop kit pieces', 'props_kit_pieces'],
    ['build', 'shared-kit', 'Pieces shared with other villages', 'pieces_shared_with_other_types'],
    ['research', 'setting', 'Setting and fighting', 'f01_name_region_places'],
  ],
};
// these paragraphs repeat columns of their own, which the page shows as swatches and badges
const REPEATED = /^\*\*(?:Palette|Street furniture|Kit fit)[:.]?\*\*/;

const thumb = ({ t: address, ...p }) => { const t = oddAddress(p.f, address); return { f: p.f, h: p.h, w: p.w, x: p.x, ...(p.y ? { y: p.y } : {}), ...(p.a ? { a: p.a } : {}), ...(p.l ? { l: p.l } : {}), ...(p.s ? { s: p.s } : {}), ...(t ? { t } : {}) }; };

/** The pictures of a Commons page that show the building, or whose looks nobody knows yet. */
const showing = (title) => (photos[title] ?? []).flatMap((p) => {
  const look = looks[p.f]?.toLowerCase();
  return never.includes(p.f) || look === 'i' || look === 'n' ? [] : [look ? { ...p, s: look } : p];
});

function detail(r) {
  const { row } = r;
  const entry = linkFor(r);
  const sources = [];
  const cite = (url, label) => {
    let i = sources.findIndex((s) => s.u === url);
    if (i < 0) i = sources.push({ u: url, l: label }) - 1;
    return i + 1;
  };
  const html = (text) => toHtml(text, { cite, entry });

  // the entry's own source list comes first, so its numbers follow the research
  const sourceCell = r.village ? row.f11_sources_confidence : row.f13_sources;
  const remarks = [];
  for (const line of sourceCell.split('\n')) {
    const m = /^- \[/.test(line) && /^- (\[.*\]\(\S+\))(?::\s*(.*))?$/.exec(line.trim());
    if (m) {
      const [link] = blocksLinks(m[1]);
      if (link) { sources.push({ u: link.url, l: plain(link.label), ...(m[2] ? { n: plain(m[2]) } : {}) }); continue; }
    }
    if (line.trim() && !/^\*\*Confidence/.test(line.trim())) remarks.push(line.replace(/^- /, '').trim());
  }

  const sections = [];
  for (const [tab, key, title, field] of SECTIONS[r.village ? 'villages' : 'styles']) {
    const cell = row[field];
    if (!cell?.trim()) continue;
    const kept = cell.split('\n').filter((line) => !REPEATED.test(line.trim())).join('\n');
    const list = blocks(kept).filter((b) => !(field === 'f06_weather_palette' && /palette/i.test(b.lead || b.text.slice(0, 60)))).map((b) => ({
      ...(b.lead ? { l: b.lead } : {}),
      b: brief(b.text || (b.sub ?? []).join(' ')),
      h: html(b.text),
      ...(b.sub ? { s: b.sub.map(html) } : {}),
    }));
    if (list.length) sections.push({ tab, key, title, list });
  }

  const examples = r.examples.map((x, i) => {
    const pages = splitCell(x.commons_links ?? x.photo_links_1940s ?? '');
    const note = x.commons_check_note ?? x.photo_check_note ?? '';
    return {
      n: plain(x.example ?? x.place),
      a: plain(x.area ?? ''),
      w: brief(x.why_this_example, 170),
      h: html(x.why_this_example),
      m: x.google_maps_link, g: x.google_images_link,
      t: r.pins[i].index, ...(r.pins[i].approx ? { ap: 1 } : {}),
      p: pages.map((url) => {
        const title = commonsTitle(url);
        // a page in the index gets its list even when no picture passed: without one the browser would ask Commons for them all
        return { u: url, ...(title ? { t: title, ...(title in photos ? { f: choose(showing(title), title, 99).map(thumb) } : {}) } : {}) };
      }),
      ...(note ? { c: html(note) } : {}),
    };
  });

  const confidence = /\*\*Confidence:?\s*([^*]*?)\.?\*\*\s*([\s\S]*)$/.exec(r.village ? row.f11_sources_confidence : row.f14_confidence);
  const palette = r.village
    ? { seasons: seasonPalettes(blocks(row.f06_weather_palette)), h: blocks(row.f06_weather_palette).filter((b) => /palette/i.test(b.lead || b.text.slice(0, 60))).map((b) => [b.lead, html(b.text), ...(b.sub ?? []).map(html)].filter(Boolean).join(': ')).join('<br>') }
    : { list: swatches(row.palette), h: html(row.palette) };
  const kitText = r.village ? blocks(row.f08_proportions).filter((b) => /kit/i.test(b.lead)).map((b) => b.text).join(' ') : row.kit_fit;

  return {
    id: r.id, run: r.run, code: r.code, full: r.full, term: r.term,
    glance: r.village ? '' : html(row.at_a_glance),
    ...(r.village ? { where: plain(row.typical_places), fought: plain(row.fought_over), kind: plain(row.kind), region: plain(row.region) } : {}),
    sections, palette,
    ...(r.village ? {} : { furniture: { b: splitList(row.street_furniture), h: html(row.street_furniture) } }),
    kit: { line: r.village ? brief(kitText, 160) : plain(row.real_storey_vs_350cm), h: html(kitText) },
    examples,
    sources, remarks: remarks.map(html),
    confidence: { level: plain(row.confidence), h: confidence ? html(confidence[2].trim()) : '' },
    file: `${REPO}/run-${r.run}/styles/${r.code}.md`,
  };
}

function blocksLinks(text) {
  const out = [];
  toHtml(`(${text})`, { cite: (url, label) => out.push({ url, label }) });
  return out;
}

/** "a well; two pumps; a lamp" becomes short items, without their sources. */
function splitList(text) {
  return plain(text).split(/;\s+/).map((s) => s.replace(/\.$/, '').trim()).filter(Boolean).map((s) => brief(s, 90)).map((s) => s[0].toUpperCase() + s.slice(1)).slice(0, 8);
}

// ---------------------------------------------------------------- write

rmSync(OUT, { recursive: true, force: true });
for (const dir of ['', 'entry', 'prompts', 'draw']) mkdirSync(join(OUT, dir), { recursive: true });
const write = (name, data) => { const text = typeof data === 'string' ? data : JSON.stringify(data); writeFileSync(join(OUT, name), text); return text; };

/**
 * Leaves out the pictures a page never gets to, or it would load up to 280 to show 24. The page deals them round the
 * buildings (`deal` in src/photo-choice.ts), tries no more than twice MOST, and gives each building its first two.
 * A picture that a building links to by its own file name stays with that building: buildings of one village often share
 * a category, and the first of them would take the others' pictures and show them under its own name.
 */
function onlyShown(examples) {
  const seen = new Set(), owner = new Map();
  for (const x of examples) for (const page of x.p) if (page.t?.startsWith('File:')) for (const { f } of page.f ?? []) if (!owner.has(f)) owner.set(f, x);
  const piles = examples.map((x) => x.p.flatMap((page) => (page.f ?? []).filter(({ f }) => (owner.get(f) ?? x) === x && !seen.has(f) && seen.add(f)))); // a picture on two pages shows once, at the first
  let rounds = 2;
  while (piles.reduce((n, pile) => n + Math.min(rounds, pile.length), 0) < 2 * MOST && piles.some((pile) => pile.length > rounds)) rounds++;
  const kept = new Set(piles.flatMap((pile) => pile.slice(0, rounds)));
  return examples.map((x) => ({ ...x, p: x.p.map((page) => (page.f ? { ...page, f: page.f.filter((p) => kept.has(p)) } : page)) }));
}

let photoCount = 0;
const cards = rows.map((r) => {
  const d = detail(r);
  write(`entry/${r.id}.json`, { ...d, examples: onlyShown(d.examples) });
  write(`prompts/${r.id}.json`, { // apart, so that nobody loads them unasked
    nano: (r.village ? r.row.f10_nano_banana_prompt : r.row.f12_nano_banana_prompt).trim(),
    concept: r.row.concept_sheet_prompt.trim(), astra: r.row.astra_kit_prompt.trim(),
  });
  const spec = drawings[r.key] ?? autoDrawing(r.village ? { ...r.row, village: true } : r.row);
  if (!drawings[r.key]) warn(`${r.key}: drawn from keywords; add a description to config/drawings.json for a better likeness`);
  write(`draw/${r.id}.svg`, draw(spec, r.key));

  // the card shows the photo picked by eye, or else the best of its buildings' first pictures
  const found = d.examples.flatMap((x) => x.p.map((p) => p.f ?? []));
  const picked = leads[r.key] && found.flat().find((p) => p.f === leads[r.key]);
  if (leads[r.key] && !picked) warn(`${r.key}: the photo named in config/photos.json is not among its pictures, so another one leads`);
  const best = picked || found.flatMap((list) => list.slice(0, 2)).map((p) => ({ p, s: cardScore(p) })).sort((a, b) => b.s - a.s)[0]?.p;
  if (best) photoCount++;
  const category = r.village ? 'village' : CATEGORIES.find((c) => c.match?.test(r.row.category))?.key;
  if (!category) throw new Error(`${r.key}: unknown category "${r.row.category}"`);
  const years = r.village ? null : givenYears[r.key] ?? styleYears(r.row);
  const first = d.sections.find((s) => s.tab === 'look')?.list[0];
  const kitText = r.village ? blocks(r.row.f08_proportions).filter((b) => /kit/i.test(b.lead)).map((b) => plain(b.text)).join(' ') : plain(r.row.real_storey_vs_350cm);
  const colours = d.palette.list ?? d.palette.seasons[0]?.list ?? [];
  return {
    id: r.id, run: r.run, code: r.code, n: r.short,
    ...(r.full !== r.short ? { full: r.full } : {}), ...(r.term ? { term: r.term } : {}),
    cat: category, iso: r.isos, home: r.home.key,
    ...(years ? { years } : {}), eras: r.village ? [FRONT_LINE] : erasFor(years),
    conf: plain(r.row.confidence), kit: kitClass(kitText),
    ...(r.row.build_first_rank.trim() ? { rank: Number(r.row.build_first_rank) } : {}),
    glance: r.village ? brief(first?.b ?? '', 120) : brief(r.row.at_a_glance, 120),
    sw: colours.slice(0, 5).map((s) => s.c),
    ...(best ? { ph: { f: best.f, h: best.h, w: best.w, x: best.x, ...(best.y ? { y: best.y } : {}), ...(best.t ? { t: best.t } : {}) } } : {}), // its author and licence are on the sheet
    pins: r.pins.map((p) => p.index),
  };
});

const map = drawMap({ covered, pairs, towns: townList });
for (const iso of covered) { // a country that runs off the plate, such as Russia, is shown as far as its places go
  const c = map.countries[iso], at = townList.filter((t) => t[3] === iso);
  const far = Math.max(map.width, ...at.map((t) => Math.ceil(t[1]) + 60));
  if (c.box[2] - far < 100) continue; // its places reach nearly as far as it does, as Turkey's do
  c.box[2] = far;
  c.box[1] = Math.max(c.box[1], Math.min(...at.map((t) => Math.floor(t[2]) - 60))); // else Russia's Arctic islands shrink the whole of Europe
  c.centre = [1, 2].map((axis) => Math.round(at.reduce((sum, t) => sum + t[axis], 0) / at.length));
}
const label = (iso) => { const at = regionsConfig.countries[iso]?.label; return at ? project(at) : map.countries[iso].centre; };
const COLOURS = ['brick', 'mustard', 'verdigris', 'slate', 'sand', 'rose'];
covered.forEach((iso, i) => Object.assign(map.countries[iso], { label: label(iso), colour: regionsConfig.countries[iso]?.colour ?? COLOURS[i % COLOURS.length] }));
map.zones = Object.fromEntries(regions.filter((g) => g.kind === 'zone').map((g) => [g.key, zoneShape(g.own.flatMap((i) => rows[i].pins.map((p) => townList[p.index].slice(1, 3))))]));
map.landmarks = regionsConfig.landmarks.map((l) => {
  const r = rows.find((x) => x.key === l.entry);
  if (!r) throw new Error(`config/regions.json: landmark ${l.entry} is not an entry`);
  return [r.id, ...project(l.at), l.size];
});
for (const iso of covered) {
  const { room, box, area } = map.countries[iso];
  delete map.countries[iso].room;
  if (regionsConfig.countries[iso]) continue;
  // a newly covered country shows its `faces`, or else its first styles, as landmarks: near their own places, clear of its name, the spotlights and each other
  const pin = (i) => townList[rows[i].pins[0].index].slice(1, 3);
  const taken = [label(iso), ...regions.filter((g) => g.kind === 'spot').map((g) => pin(g.own[0]))], free = room.filter(([x]) => x < box[2]);
  const chosen = regionsConfig.faces?.[iso]?.map((key) => rows.findIndex((r) => r.key === key)).filter((i) => i >= 0);
  for (const i of (chosen ?? regions.find((g) => g.iso === iso).own).slice(0, area > 20_000 ? 3 : area > 8_000 ? 2 : 1)) {
    const [px, py] = pin(i);
    const cost = ([x, y]) => Math.hypot(x - px, y - py) + 6 * Math.max(0, 62 - Math.min(...taken.map(([a, b]) => Math.hypot((x - a) * 0.7, (y - b) * 1.3))));
    const at = free.reduce((best, p) => (cost(p) < cost(best) ? p : best), free[0] ?? pin(i));
    map.landmarks.push([rows[i].id, ...at, 0.85]);
    taken.push(at);
  }
}
for (const mark of map.landmarks) { // its height as a part of its width
  const [, wide, tall] = /viewBox="\S+ \S+ (\S+) (\S+)"/.exec(readFileSync(join(OUT, 'draw', `${mark[0]}.svg`), 'utf8'));
  mark.push(Math.round((tall / wide) * 1e4) / 1e4);
}
map.towns = townList;
write('map.json', share(map));

const runInfo = runs.map((run) => {
  const m = manifest.runs.find((x) => x.run === run.run) ?? runTitles[run.run] ?? {};
  return { run: run.run, title: m.title ?? `Run ${run.run}`, date: m.date ?? '', entries: run.entries.length, examples: run.examples.length };
});
const index = {
  runs: runInfo,
  categories: CATEGORIES.map(({ key, name }) => ({ key, name })),
  eras: ERAS, kit: KIT,
  countries: Object.fromEntries([...new Set(rows.flatMap((r) => r.isos))].map((iso) => [iso, COUNTRY[iso]])),
  covered,
  regions,
  entries: cards,
};
write('index.json', index);

// ---------------------------------------------------------------- search

const STOP = new Set('the and for with that this from are was were has have had its their his her not but one two three four all any can may each also into onto over under than then they them there here where when which while who whose will would about after before between both only other such some more most many much very same own per out off down through during against without within because being been does did what how these those like just still even'.split(' '));
const posting = new Map();
rows.forEach((r, i) => {
  const { row } = r;
  const text = Object.entries(row).filter(([k]) => !/link|prompt|rank|source|confidence/.test(k)).map(([, v]) => plain(v));
  for (const x of r.examples) text.push(plain(x.example ?? x.place), plain(x.area ?? ''), plain(x.why_this_example));
  const terms = new Set(fold(text.join(' ')).split(/[^\p{L}\p{N}]+/u).filter((w) => w.length > 2 && !STOP.has(w) && !(/^\d+$/.test(w) && w.length !== 4)));
  for (const w of terms) { if (!posting.has(w)) posting.set(w, []); posting.get(w).push(i); }
});
const vocabulary = [...posting.keys()].filter((w) => posting.get(w).length < rows.length * 0.7).sort();
const deltas = (list) => list.map((v, i) => (i ? v - list[i - 1] : v).toString(36)).join('.');
write('search.json', {
  words: vocabulary.join(' '),
  hits: vocabulary.map((w) => deltas(posting.get(w))).join(' '),
  examples: rows.flatMap((r, i) => r.examples.map((x, k) => [i, k, plain(x.example ?? x.place), plain(x.area ?? '')])),
});

// ---------------------------------------------------------------- report

const examples = rows.reduce((n, r) => n + r.examples.length, 0);
const expected = runs.reduce((n, r) => n + r.examples.length, 0);
if (examples !== expected) throw new Error(`${expected - examples} examples were dropped`);
const size = (name) => { const b = readFileSync(join(OUT, name)); return `${(b.length / 1024).toFixed(0)} KB, ${(gzipSync(b).length / 1024).toFixed(0)} KB gzipped`; };
console.log(`${rows.length} entries and ${examples} real examples from ${runs.length} runs; 0 dropped, 0 off the map.`);
console.log(`${regions.filter((g) => g.kind === 'country').length} countries, ${regions.filter((g) => g.kind === 'pair').length} borders, ${regions.filter((g) => g.kind === 'spot').length} spotlights, ${regions.filter((g) => g.kind === 'zone').length} village zones; ${townList.length} towns; ${photoCount} entries with a photo.`);
for (const f of ['index.json', 'map.json', 'search.json']) console.log(`  ${f.padEnd(12)} ${size(f)}`);
for (const w of warnings) console.warn(`note: ${w}`);
