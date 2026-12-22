// The research has 223 entries and 791 real examples. Every one must reach the site and the map.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { before, describe, test } from 'node:test';
import { LIBRARY, readManifest, readRuns } from '../../scripts/lib/library.mjs';
import { build } from './helpers.mjs';

const runs = readRuns();
const print = () => createHash('md5').update(readdirSync(LIBRARY, { recursive: true }).filter((f) => /^run-\d.*\.(csv|md)$/.test(f)).sort().map((f) => readFileSync(join(LIBRARY, f)).toString('base64')).join()).digest('hex');
const squash = (t) => t.replace(/\s+/g, ' ').trim();
let site; let researchBefore;
before(() => { researchBefore = print(); site = build(); });

test('the CSVs hold the published counts', () => {
  assert.deepEqual(runs.map((r) => [r.run, r.schema, r.entries.length, r.examples.length]), [[1, 'styles', 57, 178], [2, 'styles', 42, 144], [3, 'styles', 46, 173], [4, 'villages', 22, 82], [5, 'styles', 56, 214]]);
});

test('the build leaves the research files alone', () => assert.equal(print(), researchBefore));

describe('the built data', () => {
  test('keeps every entry and every example', () => {
    assert.equal(site.index.entries.length, 223);
    const details = site.index.entries.map((e) => site.read(`entry/${e.id}.json`));
    assert.equal(details.reduce((n, d) => n + d.examples.length, 0), 791);
    for (const run of runs) for (const row of run.entries) assert.ok(site.index.entries.some((e) => e.run === run.run && e.code === (row.code ?? row.id)), `run ${run.run} ${row.code ?? row.id}`);
  });

  test('puts every entry on the map, and every example at a town', () => {
    const { index, map } = site;
    const reachable = new Set(index.regions.flatMap((r) => r.own));
    index.entries.forEach((e, i) => {
      assert.ok(reachable.has(i), `${e.id} is in no region`);
      assert.ok(e.pins.length, `${e.id} has no pin`);
      assert.ok(index.regions.some((r) => r.key === e.home), `${e.id} has no home`);
      for (const x of site.read(`entry/${e.id}.json`).examples) {
        const [name, px, py] = map.towns[x.t];
        // the land is drawn 260 px past the plate's edge, and the far north of Sweden and Finland lies in that strip
        assert.ok(px > 0 && px < map.width && py > -260 && py < map.height, `${e.id}: ${name} is off the map`);
      }
    });
  });

  test('covers the 22 countries, 29 borders, 16 spotlights and 7 front zones', () => {
    const count = (kind) => site.index.regions.filter((r) => r.kind === kind).length;
    assert.deepEqual(['country', 'pair', 'spot', 'zone'].map(count), [22, 29, 16, 7]);
    for (const r of site.index.regions) {
      if (r.kind === 'pair') assert.ok(site.map.ribbons[r.key]?.d, `${r.key} has no ribbon`);
      if (r.kind === 'zone') assert.ok(site.map.zones[r.key]?.d, `${r.key} has no shape`);
    }
  });

  test('passes links and prompts through unchanged', () => {
    for (const run of runs) for (const e of site.index.entries.filter((x) => x.run === run.run)) {
      const d = site.read(`entry/${e.id}.json`);
      const row = run.entries.find((r) => (r.code ?? r.id) === e.code);
      const examples = run.examples.filter((r) => (r.style_code ?? r.type_id) === e.code);
      assert.deepEqual(d.examples.map((x) => x.m).sort(), examples.map((x) => x.google_maps_link).sort(), e.id);
      const written = { nano: row.f12_nano_banana_prompt ?? row.f10_nano_banana_prompt, concept: row.concept_sheet_prompt, astra: row.astra_kit_prompt };
      for (const [key, text] of Object.entries(written)) assert.equal(squash(d.prompts[key]), squash(text), `${e.id} ${key}`);
    }
  });

  test('has 45 build-first picks, each with all three prompts', () => {
    const picks = site.index.entries.filter((e) => e.rank);
    assert.equal(picks.length, 45);
    for (const p of picks) assert.ok(Object.values(site.read(`entry/${p.id}.json`).prompts).every((t) => t.length > 100), p.id);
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
    // library.json lists Runs 1 to 4; a newer run joins this check once publish_library.py has added it
    const styles = site.index.entries.filter((e) => e.cat !== 'village' && e.run !== 5);
    assert.equal(styles.length, 145);
    for (const e of styles) {
      const theirs = derived[`${e.run}:${e.code}`];
      assert.deepEqual([e.years, e.eras.map((i) => site.index.eras[i])], [theirs.years, theirs.eras], e.id);
    }
  });

  test('is the same every time', () => {
    const again = build();
    for (const f of ['index.json', 'map.json', 'search.json', 'entry/r2-de-1.json', 'draw/r3-pl-1.svg']) assert.equal(readFileSync(join(again.out, f), 'utf8'), readFileSync(join(site.out, f), 'utf8'), f);
  });

  test('starts light', () => {
    assert.ok(readFileSync(join(site.out, 'index.json')).length < 200_000);
    assert.ok(existsSync(join(site.out, 'search.json')));
  });
});
