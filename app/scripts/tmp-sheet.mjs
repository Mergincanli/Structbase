// Temporary: a contact sheet of the photos each card could open with, printed to the check's log.
import { readFileSync, writeFileSync } from 'node:fs';
import { chromium } from '@playwright/test';
import { photoUrl } from '../src/commons.ts';
import { cardScore } from '../src/photo-choice.ts';
const [shard, shards] = process.argv.slice(2).map(Number);
const read = (f) => JSON.parse(readFileSync(new URL(`../public/data/${f}`, import.meta.url), 'utf8'));
const index = read('index.json');
export const candidates = (e) => {
  const seen = new Set();
  return read(`entry/${e.id}.json`).examples.flatMap((x) => x.p.flatMap((p) => (p.f ?? []).slice(0, 4)))
    .filter((p) => !seen.has(p.f) && seen.add(p.f)).map((p, i) => ({ p, i, s: cardScore(p) })).sort((a, b) => b.s - a.s || a.i - b.i).slice(0, 9).map((r) => r.p);
};
if (process.argv[2] === 'list') {
  for (const e of index.entries) candidates(e).forEach((p, i) => console.log(`${e.id}\t${i}\t${p.f}`));
} else {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1530, height: 800 } });
  const per = Math.ceil(index.entries.length / shards);
  const rows = index.entries.slice(shard * per, (shard + 1) * per).map((e) => `<div>${candidates(e).map((p, i) => `<figure><img data-src="${photoUrl(p, 330).replace(/"/g, '&quot;')}"><b>${i ? i : e.id}</b></figure>`).join('')}</div>`);
  await page.setContent(`<style>body{margin:0;font:700 13px sans-serif}div{display:flex;height:119px}figure{position:relative;margin:1px;width:168px;height:117px;background:#ccc}img{width:100%;height:100%;object-fit:cover}b{position:absolute;left:0;top:0;background:#fff;padding:1px 3px}</style>${rows.join('')}`);
  await page.evaluate(async () => {
    const queue = [...document.images].map((img) => ({ img, left: 5 }));
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const one = ({ img }) => new Promise((done) => { img.onload = () => done(true); img.onerror = () => done(false); setTimeout(() => done(false), 15000); img.src = ''; img.src = img.dataset.src; });
    await Promise.all(Array.from({ length: 2 }, async () => {
      while (queue.length) { const job = queue.shift(); if (!(await one(job)) && job.left--) { queue.push(job); await wait(4000); } else await wait(150); }
    }));
  });
  writeFileSync(`live/sheet-${shard}.jpg`, await page.screenshot({ type: 'jpeg', quality: 55, fullPage: true }));
  await browser.close();
}
