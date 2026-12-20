// Offline test of commons_api.js against a mock Commons API (no network). Run: node test_mock.js
globalThis.window = globalThis;
const fs = require('fs');
const CATS = {
  'Category:Golden House in Gdańsk': { files: 40, subcats: 2, parents: ['Długi Targ Square in Gdańsk', 'Houses in Gdańsk'] },
  'Category:Empty one': { files: 0, subcats: 0, parents: [], text: '{{Category redirect|Real one}}' },
  'Category:Disambig one': { files: 0, subcats: 0, parents: [], text: '{{Disambig}}' },
};
const FILES = Array.from({ length: 120 }, (_, i) => ({ title: `File:Pic ${i}.jpg`, date: i % 10 === 0 ? `<time class="dtstart" datetime="19${10 + (i % 35)}">19${10 + (i % 35)}</time>` : (i % 7 === 0 ? 'circa 1890s, scanned 2009' : '2015-06-01') }));
let calls = 0;
globalThis.fetch = async (url) => {
  calls++;
  const p = Object.fromEntries(new URL('https://x' + url).searchParams);
  const json = (o) => ({ ok: true, json: async () => o });
  if (p.titles && p.prop && p.prop.includes('categoryinfo') && !p.generator) {
    const ts = p.titles.split('|');
    const normalized = []; const pages = [];
    for (let t of ts) {
      const n = t.replace(/_/g, ' ');
      if (n !== t) normalized.push({ from: t, to: n });
      const c = CATS[n];
      if (!c) pages.push({ ns: 14, title: n, missing: true });
      else pages.push({ ns: 14, title: n, categoryinfo: { size: c.files + c.subcats, pages: 0, files: c.files, subcats: c.subcats }, categories: c.parents.map(x => ({ ns: 14, title: 'Category:' + x })) });
    }
    return json({ batchcomplete: true, query: { normalized, pages } });
  }
  if (p.prop === 'revisions') {
    return json({ query: { pages: p.titles.split('|').map(t => ({ title: t, revisions: [{ slots: { main: { content: (CATS[t] || {}).text || '' } } }] })) } });
  }
  if (p.generator === 'search') {
    if (p.gsrsearch.includes('intitle:Nothing')) return json({ batchcomplete: true });
    if (p.gsrsearch === 'Nothing here') return json({ query: { pages: [{ title: 'Category:Something loose', index: 1, categoryinfo: { files: 3, subcats: 0 } }] } });
    return json({ query: { pages: [{ title: 'Category:Hit B', index: 2, categoryinfo: { files: 5, subcats: 1 } }, { title: 'Category:Hit A', index: 1, categoryinfo: { files: 12, subcats: 0 } }] } });
  }
  if (p.generator === 'categorymembers') {
    const start = Number(p.gcmcontinue || 0);
    const slice = FILES.slice(start, start + 50);
    const pages = slice.map(f => ({ title: f.title, imageinfo: [{ extmetadata: { DateTimeOriginal: { value: f.date } } }] }));
    const out = { query: { pages } };
    if (start + 50 < FILES.length) out.continue = { gcmcontinue: String(start + 50), continue: 'gcmcontinue||' };
    return json(out);
  }
  if (p.list === 'categorymembers') {
    return json({ query: { categorymembers: [{ title: 'Category:Historical images of Gdańsk' }, { title: 'Category:Interior of X' }, { title: 'Category:Gdańsk in the 1930s' }] } });
  }
  if (p.prop && p.prop.startsWith('imageinfo|categories')) {
    return json({ query: { pages: p.titles.split('|').map(t => t.includes('Missing') ? { title: t, missing: true } : { title: t, imageinfo: [{ extmetadata: { DateTimeOriginal: { value: 'between 1905 and 1910' }, ImageDescription: { value: '<p>Postcard of the <b>hall</b></p>' } } }], categories: [{ title: 'Category:Some place' }] }) } });
  }
  if (p.prop === 'categoryinfo') {
    return json({ query: { pages: p.titles.split('|').map(t => ({ title: t, categoryinfo: { files: 7, subcats: 0 } })) } });
  }
  return { ok: false, status: 500 };
};
eval(fs.readFileSync(__dirname + '/commons_api.js', 'utf8'));
(async () => {
  console.log(SB.run('i', 'info', ['Golden_House_in_Gdańsk', 'Empty one', 'Disambig one', 'Not there']));
  console.log(SB.run('s', 'search', ['Golden House Gdańsk', 'Nothing here']));
  console.log(SB.run('f', 'files', ['Pergola Wrocław.jpg', 'File:Missing.jpg']));
  console.log(SB.run('d', 'dates', ['Golden House in Gdańsk']));
  for (let k = 0; k < 200; k++) await Promise.resolve();
  await new Promise(r => setImmediate(r));
  await new Promise(r => setImmediate(r));
  console.log(SB.status());
  for (const n of ['i', 's', 'f', 'd']) console.log('---', n, '\n' + SB.out(n));
  console.log('calls', calls);
})();
