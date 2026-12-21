import { readFileSync, readdirSync } from 'node:fs';
import { expect, test } from './helpers';

const index = JSON.parse(readFileSync(new URL('../../dist/data/index.json', import.meta.url), 'utf8'));

test('every address answers 200 with its own title, and an unknown one 404', async ({ request }) => {
  const paths = ['', 'catalog/', 'moodboard/', 'about/', ...index.regions.map((r: { key: string }) => `region/${r.key}/`), ...index.entries.map((e: { id: string }) => `entry/${e.id}/`)];
  expect(paths).toHaveLength(4 + 59 + 167);
  const titles = new Set<string>();
  for (const p of paths) {
    const r = await request.get(p);
    expect(r.status(), p).toBe(200);
    titles.add(/<title>(.*?)<\/title>/.exec(await r.text())![1]);
  }
  const spotlights = index.regions.filter((r: { kind: string }) => r.kind === 'spot').length; // a spotlight and its one style share a name
  expect(titles.size).toBe(paths.length - spotlights);
  expect((await request.get('entry/r9-xx-1/')).status()).toBe(404);
});

for (const [path, heading] of [['region/fr-de/', 'Alsace-Lorraine and the Upper Rhine'], ['region/ww2-normandy/', 'Normandy'], ['entry/r3-lv-3/?tab=research', /Riga/], ['catalog/?q=thatch', 'Catalog'], ['about/', /field guide/i]] as const) {
  test(`${path} opens directly and after a refresh`, async ({ page }) => {
    for (const visit of [() => page.goto(path), () => page.reload()]) {
      const response = await visit();
      expect(response!.status()).toBe(200);
      await expect(page.locator('#main')).toBeVisible();
      await expect(page.getByRole('heading', { name: heading }).first()).toBeVisible();
    }
  });
}

test('addresses are forgiving about capitals and a missing slash', async ({ page }) => {
  await page.goto('entry/r1-nl-1');
  await expect(page.locator('h1')).toHaveText('Golden Age canal house');
  await page.goto('entry/R1-NL-1/'); // the 404 page is the app too
  await expect(page.locator('h1')).toHaveText('Golden Age canal house');
  await page.goto('nowhere/at/all/');
  await expect(page.locator('h1')).toHaveText('Not on the map');
});

test('the first visit stays light', async ({ page }) => {
  const sizes: Record<string, number> = {};
  page.on('response', async (r) => {
    if (!r.url().includes('localhost')) return;
    const { responseBodySize } = await r.request().sizes().catch(() => ({ responseBodySize: 0 }));
    sizes[new URL(r.url()).pathname.replace('/Structbase/', '')] = responseBodySize;
  });
  await page.goto('', { waitUntil: 'networkidle' });
  const sum = (test: RegExp) => Object.entries(sizes).filter(([k]) => test.test(k)).reduce((n, [, v]) => n + v, 0);
  const code = sum(/\.(js|css)$/), data = sum(/\.json$/), all = sum(/./);
  console.log(`first visit: code ${(code / 1024).toFixed(0)} KB, data ${(data / 1024).toFixed(0)} KB, drawings ${(sum(/\.svg$/) / 1024).toFixed(0)} KB, fonts ${(sum(/woff2$/) / 1024).toFixed(0)} KB, everything ${(all / 1024).toFixed(0)} KB in ${Object.keys(sizes).length} files`);
  expect(code).toBeLessThan(45_000);
  expect(data).toBeLessThan(120_000);
  expect(Object.keys(sizes).some((k) => /search\.json|library-data/.test(k))).toBe(false);
});

test('nothing in the build points at a missing file', () => {
  const assets = new Set(readdirSync(new URL('../../dist/assets/', import.meta.url)));
  const home = readFileSync(new URL('../../dist/index.html', import.meta.url), 'utf8');
  for (const [, name] of home.matchAll(/\/assets\/([^"]+)"/g)) expect(assets.has(name), name).toBe(true);
});
