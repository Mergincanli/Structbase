#!/usr/bin/env node
// Temporary: prints small previews and image embeddings of the photo index to the job log, for picking by eye.
//   node scripts/look-print.mjs <from> <to>     which part of the list, in the order of scripts/look-list.mjs
import { readFileSync } from 'node:fs';
import { AutoProcessor, SiglipVisionModel, RawImage } from '@huggingface/transformers';
import sharp from 'sharp';
import { photoUrl } from '../src/commons.ts';

const [from, to] = process.argv.slice(2).map(Number);
const MODEL = 'Xenova/siglip-base-patch16-224';
const processor = await AutoProcessor.from_pretrained(MODEL);
const model = await SiglipVisionModel.from_pretrained(MODEL, { dtype: 'fp32' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const t0 = Date.now();
let waited = 0, failed = 0, done = 0;

async function get(p) {
  for (let attempt = 0; attempt < 6; attempt++) {
    try {
      const res = await fetch(photoUrl(p, 330), { headers: { 'User-Agent': 'architecture-atlas-photo-index/1.0 (build script)' }, signal: AbortSignal.timeout(30_000) });
      if (res.ok && /^image/.test(res.headers.get('content-type') ?? '')) return Buffer.from(await res.arrayBuffer());
      if (res.status === 429 || res.status >= 500) {
        const wait = Math.max(Number(res.headers.get('retry-after')) * 1000 || 0, 3000 * (attempt + 1));
        waited += wait; console.log(`wait ${wait} (${res.status})`); await sleep(wait); continue;
      }
      console.log(`X ${res.status} ${p.f}`); return null;
    } catch (e) { console.log(`again: ${e.message}`); await sleep(3000); }
  }
  return null;
}

const pairs = JSON.parse(readFileSync(new URL('./look-fresh.json', import.meta.url), 'utf8'));
const photos = pairs.map(([, p]) => p);
console.log(`${photos.length} pictures`);
async function embed(batch) {
  const images = await Promise.all(batch.map(async ({ buf }) => {
    const { data, info } = await sharp(buf).rotate().removeAlpha().toColourspace('srgb').raw().toBuffer({ resolveWithObject: true });
    return new RawImage(new Uint8ClampedArray(data), info.width, info.height, info.channels).rgb();
  }));
  const { pooler_output: out } = await model(await processor(images));
  const size = out.dims[1];
  for (const [i, { n, buf }] of batch.entries()) {
    const v = out.data.slice(i * size, (i + 1) * size);
    const norm = Math.hypot(...v), top = Math.max(...v.map(Math.abs)) / norm;
    const small = await sharp(buf).rotate().flatten({ background: '#fff' }).resize(224, 168, { fit: 'inside' }).jpeg({ quality: 62 }).toBuffer();
    console.log(`P ${pairs[n][0]} ${top.toFixed(6)} ${Buffer.from(Int8Array.from(v, (x) => Math.round(x / norm / top * 127)).buffer).toString('base64')} ${small.toString('base64')}`);
    done++;
  }
}
let batch = [];
for (let n = from; n < Math.min(to, photos.length); n++) {
  const buf = await get(photos[n]);
  if (!buf) { failed++; continue; }
  batch.push({ n, buf });
  if (batch.length === 8) { try { await embed(batch); } catch (e) { console.log(`E ${batch.map((b) => b.n)} ${e.message}`); failed += batch.length; } batch = []; }
  await sleep(60);
}
if (batch.length) await embed(batch);
console.log(`DONE ${done} pictures, ${failed} failed, ${Math.round((Date.now() - t0) / 1000)} s, ${waited / 1000} s of it waiting`);
