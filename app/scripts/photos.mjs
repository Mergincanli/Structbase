#!/usr/bin/env node
// Builds app/data/photos.json: for every Commons category and file the CSVs link to, a short list of
// good pictures with year, author and licence. With it the site shows photos without asking the Commons
// API anything; without it (or for a brand-new run) the site asks the API live, so this step is optional.
//
//   node scripts/photos.mjs                 only what the index is missing
//   node scripts/photos.mjs --refresh       everything again
//   node scripts/photos.mjs --minutes 40    stop after 40 minutes and keep what was found
//
// Wikimedia limits anonymous API use, so requests run one at a time and wait as long as Retry-After asks.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import { APP, readRuns, commonsTitle } from './lib/library.mjs';
import { splitCell } from './lib/csv.mjs';

const API = process.env.COMMONS_API || 'https://commons.wikimedia.org/w/api.php';
const OUT = process.env.PHOTOS_OUT || join(APP, 'data', 'photos.json');
const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i < 0 ? fallback : Number(process.argv[i + 1]);
};
const REFRESH = process.argv.includes('--refresh');
const DEADLINE = Date.now() + arg('minutes', 45) * 60_000;
const KEEP = 14; // pictures kept per category
const SCAN = 100; // files looked at per category
const PAUSE = Number(process.env.COMMONS_PAUSE ?? 350);

class OutOfTime extends Error {}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function api(params) {
  const url = `${API}?${new URLSearchParams({ action: 'query', format: 'json', formatversion: '2', maxlag: '5', ...params })}`;
  for (let attempt = 0; attempt < 8; attempt++) {
    if (Date.now() > DEADLINE) throw new OutOfTime();
    let wait = 2000 * 2 ** attempt;
    try {
      const res = await fetch(url, {
        headers: { 'User-Agent': 'architecture-atlas-photo-index/1.0 (build script)', Accept: 'application/json' },
        signal: AbortSignal.timeout(30_000),
      });
      if (res.ok) {
        const json = await res.json();
        if (!json.error) { await sleep(PAUSE); return json; }
        if (json.error.code !== 'maxlag' && json.error.code !== 'ratelimited') throw new Error(json.error.info);
        wait = 5000;
      } else if (res.status === 429 || res.status === 503) {
        wait = Math.max(Number(res.headers.get('retry-after')) * 1000 || 0, 5000);
      } else if (res.status < 500) {
        throw new Error(`HTTP ${res.status}`);
      }
      console.log(`  waiting ${Math.round(wait / 1000)} s (HTTP ${res.status})`);
    } catch (e) {
      if (e instanceof OutOfTime || attempt === 7) throw e;
      console.log(`  ${e.message}; again in ${Math.round(wait / 1000)} s`);
    }
    if (Date.now() + wait > DEADLINE) throw new OutOfTime();
    await sleep(wait);
  }
  throw new Error('gave up');
}

const INFO = {
  prop: 'imageinfo',
  iiprop: 'size|mime|url|extmetadata',
  iiurlwidth: '330',
  iiextmetadatafilter: 'DateTimeOriginal|LicenseShortName|Artist|Assessments',
};

const text = (html) => String(html ?? '').replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"')
  .replace(/&#0?39;/g, "'").replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

/** Where Wikimedia keeps a file: the first two hex digits of the MD5 of its name. */
export const hashOf = (name) => createHash('md5').update(name.replace(/ /g, '_')).digest('hex').slice(0, 2);

export const thumbUrl = (name, width) => {
  const n = encodeURIComponent(name.replace(/ /g, '_'));
  const h = hashOf(name);
  return `https://upload.wikimedia.org/wikipedia/commons/thumb/${h[0]}/${h}/${n}/${width}px-${n}`;
};

/** The year a picture was made, read from its date field. Upload and scan dates of old prints are not told apart. */
export function yearOf(raw) {
  const m = /(?<!\d)(1[5-9]\d\d|20[0-2]\d)(?!\d)/.exec(text(raw));
  return m ? Number(m[1]) : null;
}

function toPhoto(page) {
  const ii = page.imageinfo?.[0];
  if (!ii || !/^image\/(jpeg|png|tiff|webp)$/.test(ii.mime) || !ii.width) return null;
  const meta = ii.extmetadata ?? {};
  const name = page.title.replace(/^File:/, '');
  const photo = { f: name, h: hashOf(name), w: ii.width, x: ii.height };
  const year = yearOf(meta.DateTimeOriginal?.value);
  if (year) photo.y = year;
  const by = text(meta.Artist?.value).slice(0, 70);
  if (by) photo.a = by;
  if (meta.LicenseShortName?.value) photo.l = text(meta.LicenseShortName.value);
  if (/featured|quality|valued/.test(meta.Assessments?.value ?? '')) photo.q = 1;
  const norm = (u) => { try { return decodeURIComponent(u.replace(/\?.*$/, '')); } catch { return u; } };
  if (ii.thumburl && norm(ii.thumburl) !== norm(thumbUrl(name, 330))) photo.t = ii.thumburl.replace(/\?.*$/, '');
  return photo;
}

const OFF_TOPIC = /interi|innen|inside|detail|plaque|gedenk|\bplan\b|\bmap\b|karte|kaart|logo|wappen|coat of arms|portrait|grundri|plattegrond|floor|sign\b|grave|tomb|altar|organ\b|orgel|fenster|stained|schild|keystone|door ?knob|inscription|info ?board|tafel|\bcat\b|dog\b|bird/i;

/** Higher is better: whole buildings, wide enough, wider than tall, praised by Commons, and old. */
export function score(p, words) {
  const ratio = p.w / p.x;
  let s = 0;
  if (p.w >= 1000) s += 2; else if (p.w < 500) s -= 3;
  if (ratio >= 1.15 && ratio <= 1.9) s += 2; else if (ratio > 2.4 || ratio < 0.5) s -= 3;
  if (p.q) s += 3;
  if (p.y && p.y < 1946) s += 2;
  if (OFF_TOPIC.test(p.f)) s -= 5;
  const name = p.f.toLowerCase();
  s += Math.min(2, words.filter((w) => name.includes(w)).length);
  return s;
}

export function pick(photos, title) {
  const words = title.toLowerCase().split(/[^\p{L}\d]+/u).filter((w) => w.length > 4);
  const ranked = photos.map((p, i) => ({ p, i, s: score(p, words) })).sort((a, b) => b.s - a.s || a.i - b.i);
  const old = ranked.filter(({ p }) => p.y && p.y < 1946).slice(0, KEEP / 2);
  const rest = ranked.filter((r) => !old.includes(r)).slice(0, KEEP - old.length);
  return [...old, ...rest].sort((a, b) => b.s - a.s || a.i - b.i).map(({ p }) => p);
}

async function filesIn(category, limit) {
  const found = [];
  let cont = {};
  do {
    const j = await api({ generator: 'categorymembers', gcmtitle: category, gcmtype: 'file', gcmlimit: '50', ...INFO, ...cont });
    found.push(...(j.query?.pages ?? []));
    cont = j.continue;
  } while (cont && found.length < limit);
  return found.map(toPhoto).filter(Boolean);
}

async function category(title) {
  let photos = await filesIn(title, SCAN);
  if (photos.length < 3) {
    const j = await api({ list: 'categorymembers', cmtitle: title, cmtype: 'subcat', cmlimit: '4' });
    for (const sub of j.query?.categorymembers ?? []) {
      photos.push(...await filesIn(sub.title, 50));
      if (photos.length > 40) break;
    }
    const seen = new Set();
    photos = photos.filter((p) => !seen.has(p.f) && seen.add(p.f));
  }
  return pick(photos, title.replace(/^Category:/, ''));
}

/** Every Commons page the example CSVs link to, in a fixed order. */
export function wantedTitles() {
  const titles = new Set();
  for (const run of readRuns()) {
    for (const x of run.examples) {
      for (const url of splitCell(x.commons_links ?? x.photo_links_1940s)) {
        const t = commonsTitle(url);
        if (t) titles.add(t);
      }
    }
  }
  return [...titles].sort();
}

async function main() {
  const index = existsSync(OUT) && !REFRESH ? JSON.parse(readFileSync(OUT, 'utf8')) : {};
  const wanted = wantedTitles();
  mkdirSync(dirname(OUT), { recursive: true });
  const todo = wanted.filter((t) => !(t in index));
  console.log(`${wanted.length} Commons pages linked, ${todo.length} to look up`);
  const save = () => writeFileSync(OUT, `{\n${wanted.filter((t) => t in index)
    .map((t) => `${JSON.stringify(t)}: ${JSON.stringify(index[t])}`).join(',\n')}\n}\n`);
  let failed = 0;
  try {
    const files = todo.filter((t) => t.startsWith('File:'));
    for (let i = 0; i < files.length; i += 40) {
      const j = await api({ titles: files.slice(i, i + 40).join('|'), redirects: '1', ...INFO });
      const moved = new Map([...(j.query.normalized ?? []), ...(j.query.redirects ?? [])].map((r) => [r.from, r.to]));
      const pages = new Map(j.query.pages.map((p) => [p.title, p]));
      for (const f of files.slice(i, i + 40)) {
        let t = f;
        while (moved.has(t)) t = moved.get(t);
        const p = pages.has(t) ? toPhoto(pages.get(t)) : null;
        index[f] = p ? [p] : [];
      }
    }
    let n = 0;
    for (const t of todo.filter((x) => x.startsWith('Category:'))) {
      try {
        index[t] = await category(t);
      } catch (e) {
        if (e instanceof OutOfTime) throw e;
        failed++;
        console.log(`  ${t}: ${e.message}`);
      }
      if (++n % 20 === 0) { save(); console.log(`${n} categories done`); }
    }
  } catch (e) {
    if (!(e instanceof OutOfTime)) throw e;
    console.log('Out of time: keeping what was found. Run again to go on.');
  }
  save();
  const have = wanted.filter((t) => t in index);
  const pictures = have.reduce((n, t) => n + index[t].length, 0);
  console.log(`Index: ${have.length} of ${wanted.length} pages, ${pictures} pictures, `
    + `${have.filter((t) => !index[t].length).length} pages without a usable picture, ${failed} failed`);
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split(/[\\/]/).pop())) await main();
