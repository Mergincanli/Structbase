// Temporary: contact sheets of the first photos of every entry, printed to the check's log.
import { readFileSync, writeFileSync } from 'node:fs';
import { chromium } from '@playwright/test';
import { photoUrl } from '../src/commons.ts';
const read = (f) => JSON.parse(readFileSync(new URL(`../public/data/${f}`, import.meta.url), 'utf8'));
const index = read('index.json');
const [W, H, PER] = [156, 112, 28];
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1130, height: 800 } });
for (let s = 0; s * PER < index.entries.length; s++) {
  const rows = index.entries.slice(s * PER, (s + 1) * PER).map((e) => {
    const first = read(`entry/${e.id}.json`).examples.flatMap((x) => x.p.flatMap((p) => p.f ?? []).slice(0, 2));
    const seen = new Set([e.ph.f]);
    const list = [e.ph, ...first.filter((p) => !seen.has(p.f) && seen.add(p.f))].slice(0, 7);
    return `<div>${list.map((p, i) => `<figure style="${i ? '' : 'outline:3px solid red'}"><img data-src="${photoUrl(p, 330).replace(/"/g, '&quot;')}"><b>${i ? i : e.id}</b></figure>`).join('')}</div>`;
  });
  await page.setContent(`<style>body{margin:0;font:700 12px sans-serif}div{display:flex;height:${H + 3}px}figure{position:relative;margin:1px;width:${W}px;height:${H}px;background:#ccc}img{width:100%;height:100%;object-fit:cover}b{position:absolute;left:0;top:0;background:#fff;padding:1px 3px}</style>${rows.join('')}`);
  await page.evaluate(async () => {
    const queue = [...document.images];
    const one = (img) => new Promise((done) => { img.onload = img.onerror = done; setTimeout(done, 15000); img.src = img.dataset.src; });
    await Promise.all(Array.from({ length: 6 }, async () => { while (queue.length) await one(queue.shift()); }));
  });
  writeFileSync(`live/sheet-${s}.jpg`, await page.screenshot({ type: 'jpeg', quality: 50, fullPage: true }));
}
await browser.close();
