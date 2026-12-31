// Every entry and every real example in the research must reach the site and the map. The expected numbers
// come from the research files themselves, so new runs and new examples need no change here.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { before, describe, test } from 'node:test';
import { withoutHidden } from '../../scripts/lib/hidden.mjs';
import { LIBRARY, readManifest, readRuns } from '../../scripts/lib/library.mjs';
import { commonWords, owners } from '../../scripts/lib/owners.mjs';
import { ISO } from '../../scripts/lib/places.mjs';
import { choose, deal, MOST } from '../../src/photo-choice.ts';
import { yearsText } from '../../src/years.ts';
import { build } from './helpers.mjs';

const research = readRuns();
const runs = withoutHidden(research); // without the countries in config/hidden.json
const print = () => createHash('md5').update(readdirSync(LIBRARY, { recursive: true }).filter((f) => /^run-\d.*\.(csv|md)$/.test(f)).sort().map((f) => readFileSync(join(LIBRARY, f)).toString('base64')).join()).digest('hex');
const { built: older, corrected } = JSON.parse(readFileSync(new URL('../../config/years.json', import.meta.url), 'utf8'));
const entries = runs.reduce((n, r) => n + r.entries.length, 0);
const examples = runs.reduce((n, r) => n + r.examples.length, 0);
const squash = (t) => t.replace(/\s+/g, ' ').trim();
let site; let researchBefore;
before(() => { researchBefore = print(); site = build(); });

/** Counts without the CSV reader: a run has one Markdown file per entry, and each example one Google Maps link. */
function countByHand({ folder, files }) {
  const maps = files.map((f) => readFileSync(join(LIBRARY, f), 'utf8').match(/,"?https:\/\/www\.google\.com\/maps\/search/g)?.length ?? 0);
  return [readdirSync(join(LIBRARY, folder, 'styles')).filter((f) => f.endsWith('.md')).length, Math.max(...maps)];
}

test('no row gets lost on the way in', () => {
  for (const run of research) assert.deepEqual([run.entries.length, run.examples.length], countByHand(run), run.folder);
  assert.ok(entries >= 167 && examples >= 577, 'the first four runs alone hold 167 entries and 577 examples');
});

test('every run has a title and a date to show', () => { for (const r of site.index.runs) assert.ok(r.title !== `Run ${r.run}` && r.date, `add run ${r.run} to app/config/runs.json`); });
test('the build leaves the research files alone', () => assert.equal(print(), researchBefore));

describe('the built data', () => {
  test('keeps every entry and every example', () => {
    assert.equal(site.index.entries.length, entries);
    const details = site.index.entries.map((e) => site.read(`entry/${e.id}.json`));
    assert.equal(details.reduce((n, d) => n + d.examples.length, 0), examples);
    for (const run of runs) for (const row of run.entries) assert.ok(site.index.entries.some((e) => e.run === run.run && e.code === (row.code ?? row.id)), `run ${run.run} ${row.code ?? row.id}`);
  });

  test('puts every entry on the map, and every example at a town', () => {
    const { index, map } = site;
    const [left, top, right, bottom] = map.drawn;
    const reachable = new Set(index.regions.flatMap((r) => r.own));
    index.entries.forEach((e, i) => {
      assert.ok(reachable.has(i), `${e.id} is in no region`);
      assert.ok(e.pins.length, `${e.id} has no pin`);
      assert.ok(index.regions.some((r) => r.key === e.home), `${e.id} has no home`);
      for (const x of site.read(`entry/${e.id}.json`).examples) {
        const [name, px, py] = map.towns[x.t];
        // the land is drawn far past the plate's edge; the far north and the east of Russia and Ukraine lie in that strip
        assert.ok(px > left && px < right && py > top && py < bottom, `${e.id}: ${name} is off the map`);
      }
    });
  });

  test('draws every country, border, spotlight and front zone', () => {
    const count = (kind) => site.index.regions.filter((r) => r.kind === kind).length;
    assert.equal(count('country'), site.index.covered.length);
    assert.equal(count('spot'), runs.flatMap((r) => r.entries).filter((r) => /^SP-/.test(r.code ?? '')).length);
    const first = { country: 15, pair: 25, spot: 12, zone: 11 }; // Runs 1 to 4
    for (const kind in first) assert.ok(count(kind) >= first[kind], `${count(kind)} of kind ${kind}`);
    for (const r of site.index.regions) {
      if (r.kind === 'pair') assert.ok(site.map.ribbons[r.key]?.arcs.length, `${r.key} has no ribbon`);
      if (r.kind === 'zone') assert.ok(site.map.zones[r.key]?.d, `${r.key} has no shape`);
    }
  });

  test('passes links and prompts through unchanged', () => {
    for (const run of runs) for (const e of site.index.entries.filter((x) => x.run === run.run)) {
      const d = site.read(`entry/${e.id}.json`);
      const prompts = site.read(`prompts/${e.id}.json`);
      const row = run.entries.find((r) => (r.code ?? r.id) === e.code);
      const examples = run.examples.filter((r) => (r.style_code ?? r.type_id) === e.code);
      assert.deepEqual(d.examples.map((x) => x.m).sort(), examples.map((x) => x.google_maps_link).sort(), e.id);
      const written = { nano: row.f12_nano_banana_prompt ?? row.f10_nano_banana_prompt, concept: row.concept_sheet_prompt, astra: row.astra_kit_prompt };
      for (const [key, text] of Object.entries(written)) assert.equal(squash(prompts[key]), squash(text), `${e.id} ${key}`);
    }
  });

  test('keeps every build-first pick, each with all three prompts', () => {
    const picks = site.index.entries.filter((e) => e.rank);
    assert.equal(picks.length, runs.flatMap((r) => r.entries).filter((r) => r.build_first_rank.trim()).length);
    for (const p of picks) assert.ok(Object.values(site.read(`prompts/${p.id}.json`)).every((t) => t.length > 100), p.id);
  });

  test('leaves out the hidden countries, and keeps what a neighbour shares with them', () => {
    const { countries } = JSON.parse(readFileSync(new URL('../../config/hidden.json', import.meta.url), 'utf8'));
    for (const name of countries) {
      const { index, map } = site;
      const iso = ISO[name];
      assert.ok(!index.covered.includes(iso) && !(iso in index.countries), `${name} is still on the map or in the filters`);
      assert.ok(!index.regions.some((r) => r.isos?.includes(iso) || r.iso === iso), `${name} still has a region or a border`);
      assert.ok(!map.towns.some((t) => t[3] === iso), `${name} still has pins`);
      for (const run of research) for (const row of run.entries) {
        const shown = index.entries.some((e) => e.run === run.run && e.code === (row.code ?? row.id));
        if (row.country_or_group === name) assert.ok(!shown, `${row.code} is still shown`);
        const pair = row.shared_pair?.split(' and ') ?? [];
        if (pair.includes(name)) assert.equal(shown, pair.some((n) => !countries.includes(n)), `${row.code} stays only with a neighbour that is shown`);
      }
    }
    assert.doesNotMatch(site.log, /hidden\.json/, 'the texts in config/hidden.json fit the research');
  });

  test('says nothing about AI prompts outside their own files', () => {
    for (const name of ['index.json', 'map.json', 'search.json', ...site.index.entries.map((e) => `entry/${e.id}.json`)]) {
      assert.doesNotMatch(readFileSync(join(site.out, name), 'utf8'), /\bprompts?\b|nano banana|concept[- ]sheet/i, name);
    }
  });

  test('names the owner nowhere; config/unsaid.json rewords the remarks written to them', () => {
    for (const name of ['index.json', 'map.json', 'search.json', ...site.index.entries.flatMap((e) => [`entry/${e.id}.json`, `prompts/${e.id}.json`])]) {
      assert.doesNotMatch(readFileSync(join(site.out, name), 'utf8'), /\bmusti\b/i, name);
    }
  });

  test('gives villages their own sections', () => {
    const d = site.read('entry/r4-nor-1.json');
    const keys = d.sections.map((s) => s.key);
    for (const key of ['buildings', 'streets', 'furniture', 'landscape', 'ruin', 'vegetation-kit', 'props-kit', 'shared-kit']) assert.ok(keys.includes(key), key);
  });

  test('draws every entry', () => {
    for (const e of site.index.entries) {
      const svg = readFileSync(join(site.out, 'draw', `${e.id}.svg`), 'utf8');
      assert.match(svg, /^<svg[^>]+viewBox="[-\d. ]+"/);
      assert.doesNotMatch(svg, /NaN|undefined/);
    }
  });

  test('leaves no Markdown behind', () => {
    for (const e of site.index.entries) for (const s of site.read(`entry/${e.id}.json`).sections) for (const c of s.list) {
      assert.doesNotMatch(c.h, /\]\(https?:|\*\*/, `${e.id} ${s.key}`);
      assert.doesNotMatch(c.b, /[<>]|\]\(|\*\*/, `${e.id} ${s.key}`);
    }
  });

  test('dates styles as the research browser does', () => {
    const { derived } = readManifest();
    // library.json only knows the runs that publish_library.py has added, and no year before 1000
    const styles = site.index.entries.filter((e) => e.cat !== 'village' && derived[`${e.run}:${e.code}`] && !older[`${e.run}:${e.code}`]);
    assert.ok(styles.length >= 145);
    for (const e of styles) {
      const theirs = derived[`${e.run}:${e.code}`];
      assert.deepEqual([e.years, e.eras.map((i) => site.index.eras[i])], [theirs.years, theirs.eras], e.id);
    }
  });

  test('dates the styles older than the year 1000 by hand', () => {
    for (const [key, years] of Object.entries(older)) {
      const e = site.index.entries.find((x) => `${x.run}:${x.code}` === key);
      assert.ok(e, `config/years.json: ${key} is not an entry`);
      assert.ok(years[0] < 1000 && years[0] < years[1], key);
      assert.deepEqual([e.years, e.eras.map((i) => site.index.eras[i])], [years, ['Before 1700']], key);
    }
    assert.deepEqual([[1890, 1914], [1905, 1905], [-600, -400], [-100, 200], [313, 600]].map(yearsText), ['1890–1914', '1905', '600–400 BC', '100 BC–AD 200', 'AD 313–600']);
  });

  test('pins every building of an island country on its islands, whatever else in Europe bears the same name', () => {
    for (const iso of ['IS', 'MT']) {
      const own = site.index.entries.filter((e) => e.iso.length === 1 && e.iso[0] === iso);
      assert.ok(own.length, iso);
      for (const e of own) for (const p of e.pins) assert.equal(site.map.towns[p][3], iso, `${e.id}: ${site.map.towns[p][0]}`);
    }
  });

  test('gives a style its own building time where its text names other years too', () => {
    for (const [key, years] of Object.entries(corrected)) {
      const e = site.index.entries.find((x) => `${x.run}:${x.code}` === key);
      assert.ok(e, `config/years.json: ${key} is not an entry`);
      assert.ok(years[0] >= 1000 && years[0] < years[1], key);
      assert.deepEqual(e.years, years, key);
    }
  });

  test('is the same every time', () => {
    const again = build();
    for (const f of ['index.json', 'map.json', 'search.json', 'entry/r2-de-1.json', 'draw/r3-pl-1.svg']) assert.equal(readFileSync(join(again.out, f), 'utf8'), readFileSync(join(site.out, f), 'utf8'), f);
  });

  test('opens each card with the photo picked for it, and keeps the shunned ones out', () => {
    const { leads, never } = JSON.parse(readFileSync(new URL('../../config/photos.json', import.meta.url), 'utf8'));
    for (const e of site.index.entries) if (leads[`${e.run}:${e.code}`]) assert.equal(e.ph.f, leads[`${e.run}:${e.code}`]);
    const shown = new Set(site.index.entries.flatMap((e) => site.read(`entry/${e.id}.json`).examples.flatMap((x) => x.p.flatMap((p) => (p.f ?? []).map((q) => q.f)))));
    assert.deepEqual(never.filter((f) => shown.has(f)), []);
  });

  test('shows no picture that was found to have no building in it', () => {
    const looks = JSON.parse(readFileSync(new URL('../../data/looks.json', import.meta.url), 'utf8'));
    const index = JSON.parse(readFileSync(new URL('../../data/photos.json', import.meta.url), 'utf8'));
    assert.deepEqual(Object.entries(looks).filter(([, look]) => !/^[bdin]$/i.test(look)), []);
    for (const e of site.index.entries) {
      assert.doesNotMatch(looks[e.ph?.f] ?? 'b', /[in]/i, `${e.id} opens with ${e.ph?.f}`);
      for (const page of site.read(`entry/${e.id}.json`).examples.flatMap((x) => x.p)) {
        for (const p of page.f ?? []) assert.equal(looks[p.f]?.toLowerCase(), p.s, `${e.id}: ${p.f}`);
        assert.equal(!!page.f, page.t in index, `${page.u}: without a list of its own, the browser asks Commons for every picture`);
      }
    }
  });

  test('sends a page every photo it can show, and no others', () => {
    const looks = JSON.parse(readFileSync(new URL('../../data/looks.json', import.meta.url), 'utf8'));
    const index = JSON.parse(readFileSync(new URL('../../data/photos.json', import.meta.url), 'utf8'));
    const { never } = JSON.parse(readFileSync(new URL('../../config/photos.json', import.meta.url), 'utf8'));
    const look = (p) => looks[p.f]?.toLowerCase();
    const all = (page) => choose((index[page.t] ?? []).filter((p) => !never.includes(p.f) && !/[in]/.test(look(p) ?? '')).map((p) => (look(p) ? { ...p, s: look(p) } : p)), page.t ?? '', 99).map(({ q, ...p }) => p); // the page does not hear of Commons' own marks
    const common = commonWords(site.index.entries.flatMap((e) => site.read(`entry/${e.id}.json`).examples.map((x) => x.n)));
    const dealt = (examples, photosOf) => {
      const full = examples.map((x) => ({ ...x, p: x.p.map((page) => ({ ...page, f: photosOf(page) })) })), owner = owners(full, common), seen = new Set();
      return deal(full.map((x, i) => x.p.flatMap((page) => page.f).filter((p) => owner.get(p.f) === x && !seen.has(p.f) && seen.add(p.f)).map((p) => ({ p, i }))), (s) => s.p).map(({ p, i }) => `${i} ${p.f}`);
    };
    for (const e of site.index.entries) {
      const { examples } = site.read(`entry/${e.id}.json`), sent = dealt(examples, (page) => page.f ?? []), had = dealt(examples, all);
      assert.deepEqual(sent.slice(0, 2 * MOST), had.slice(0, 2 * MOST), `${e.id}: the strip`);
      const firstTwo = (list) => examples.map((_, i) => list.filter((s) => s.startsWith(`${i} `)).slice(0, 2));
      assert.deepEqual(firstTwo(sent), firstTwo(had), `${e.id}: the real places`);
      assert.ok(sent.length < Math.max(2 * MOST, examples.length) + examples.length + 1, `${e.id} sends ${sent.length} photos`);
    }
  });

  test('starts light', () => {
    assert.ok(readFileSync(join(site.out, 'index.json')).length < 30_000 + 800 * entries);
    assert.ok(existsSync(join(site.out, 'search.json')));
  });
});
