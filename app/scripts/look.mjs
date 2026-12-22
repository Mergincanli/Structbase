#!/usr/bin/env node
// Looks at every picture in app/data/photos.json and notes in app/data/looks.json what it shows, so that the
// site can leave out pots, plaques, portraits and maps, which file names do not give away.
//
//   node scripts/look.mjs                 only pictures nobody has looked at yet
//   node scripts/look.mjs --minutes 40    stop after 40 minutes and keep what was found
//
// An image model (SigLIP) turns a small preview into 768 numbers; config/look-model.json weighs those numbers
// into one of the four answers of LOOKS. It learned them from the pictures that were sorted by eye.
// Needs `npm install --no-save @huggingface/transformers@4.3.2 sharp@0.35.6`, which the Photo index workflow does by itself.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { APP } from './lib/library.mjs';
import { photoUrl } from '../src/commons.ts';

/** What a picture shows. In looks.json a capital letter was given by eye, a small one by the model. */
export const LOOKS = { b: 'a building, seen from outside', d: 'a close-up of its outside', i: 'the inside', n: 'no building' };

const INDEX = process.env.PHOTOS_OUT || join(APP, 'data', 'photos.json');
const OUT = process.env.LOOKS_OUT || join(APP, 'data', 'looks.json');
const MODEL = join(APP, 'config', 'look-model.json');
const BATCH = 8;
const PAUSE = 60; // between pictures, for Wikimedia's sake

/** The model's answer for one picture. A small doubt is enough to leave it out: there are plenty of others. */
export function judge(numbers, { letters, weights, bias, doubt }) {
  const length = Math.hypot(...numbers);
  const sums = weights.map((row, k) => row.reduce((sum, w, i) => sum + w * numbers[i], 0) / length + bias[k]);
  const top = Math.max(...sums), all = sums.reduce((t, x) => t + Math.exp(x - top), 0);
  const chance = Object.fromEntries(letters.map((l, k) => [l, Math.exp(sums[k] - top) / all]));
  if (chance.i + chance.n > doubt) return chance.i > chance.n ? 'i' : 'n';
  return chance.d > chance.b ? 'd' : 'b';
}

/** One picture a line, in the order of the alphabet, so that a change is easy to read in a diff. */
export const written = (looks) => `{\n${Object.keys(looks).sort().map((f) => `${JSON.stringify(f)}: ${JSON.stringify(looks[f])}`).join(',\n')}\n}\n`;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** The 330 px preview, or null when Wikimedia does not have one. Waits as long as Retry-After asks. */
async function preview(photo, deadline) {
  for (let attempt = 1; attempt <= 6 && Date.now() < deadline; attempt++) {
    try {
      const res = await fetch(photoUrl(photo, 330), { headers: { 'User-Agent': 'architecture-atlas-photo-index/1.0 (build script)' }, signal: AbortSignal.timeout(30_000) });
      if (res.ok && /^image\//.test(res.headers.get('content-type') ?? '')) return Buffer.from(await res.arrayBuffer());
      if (res.status !== 429 && res.status < 500) return null;
      await sleep(Math.max(Number(res.headers.get('retry-after')) * 1000 || 0, 3000 * attempt));
    } catch {
      await sleep(3000 * attempt);
    }
  }
  return null;
}

async function main() {
  const minutes = process.argv.indexOf('--minutes');
  const deadline = Date.now() + (minutes < 0 ? 45 : Number(process.argv[minutes + 1])) * 60_000;
  const looks = existsSync(OUT) ? JSON.parse(readFileSync(OUT, 'utf8')) : {};
  const todo = new Map(Object.values(JSON.parse(readFileSync(INDEX, 'utf8'))).flat().filter((p) => !(p.f in looks)).map((p) => [p.f, p]));
  console.log(`${Object.keys(looks).length} pictures looked at, ${todo.size} to go`);
  if (!todo.size) return;

  const { AutoProcessor, SiglipVisionModel, RawImage } = await import('@huggingface/transformers');
  const { default: sharp } = await import('sharp');
  const model = JSON.parse(readFileSync(MODEL, 'utf8'));
  const processor = await AutoProcessor.from_pretrained(model.name);
  const vision = await SiglipVisionModel.from_pretrained(model.name, { dtype: 'fp32' });
  const count = Object.fromEntries(Object.keys(LOOKS).map((k) => [k, 0]));
  const decode = async (file) => {
    const { data, info } = await sharp(file).rotate().removeAlpha().toColourspace('srgb').raw().toBuffer({ resolveWithObject: true });
    return new RawImage(new Uint8ClampedArray(data), info.width, info.height, info.channels).rgb();
  };
  let batch = [], failed = 0;
  const lookAt = async () => {
    const { pooler_output: out } = await vision(await processor(batch.map((x) => x.image)));
    const size = out.dims[1];
    batch.forEach(({ f }, i) => { count[looks[f] = judge(out.data.slice(i * size, (i + 1) * size), model)]++; });
    batch = [];
  };
  let n = 0;
  for (const photo of todo.values()) {
    if (Date.now() > deadline) { console.log('Out of time: keeping what was found. Run again to go on.'); break; }
    const image = await preview(photo, deadline).then((file) => file && decode(file)).catch(() => null);
    if (image) batch.push({ f: photo.f, image }); else failed++;
    if (batch.length === BATCH) await lookAt();
    if (++n % 500 === 0) { writeFileSync(OUT, written(looks)); console.log(`${n} pictures done`); }
    await sleep(PAUSE);
  }
  if (batch.length) await lookAt();
  writeFileSync(OUT, written(looks));
  console.log(`${Object.entries(count).map(([k, c]) => `${c} show ${LOOKS[k]}`).join(', ')}; ${failed} did not load`);
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split(/[\\/]/).pop())) await main();
