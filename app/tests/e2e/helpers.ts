import { readFileSync } from 'node:fs';
import { test as base, expect, type Page } from '@playwright/test';

/** The index of the build under test. Expected numbers come from it, so new research needs no change in the tests. */
export const index = JSON.parse(readFileSync(new URL('../../dist/data/index.json', import.meta.url), 'utf8')) as {
  entries: { id: string; run: number; kit: string; conf: string; cat: string; rank?: number }[]; regions: { key: string; kind: string }[];
};
export const regions = (kind: string) => index.regions.filter((r) => r.kind === kind).length;

const PHOTO = (hue: number) => `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="480"><rect width="640" height="480" fill="hsl(${hue} 25% 60%)"/></svg>`;

/** Stands in for Wikimedia Commons: every category holds three pictures, and every picture loads. */
export async function fakeCommons(page: Page, { images = true, api = true } = {}) {
  await page.route(/(upload|thumb)\.wikimedia\.org/, (r) => (images ? r.fulfill({ contentType: 'image/svg+xml', body: PHOTO(r.request().url().length % 360) }) : r.fulfill({ status: 429 })));
  await page.route(/commons\.wikimedia\.org\/w\/api\.php/, (r) => {
    if (!api) return r.fulfill({ status: 503 });
    const p = new URL(r.request().url()).searchParams;
    const name = (p.get('gcmtitle') ?? p.get('titles') ?? '').replace(/^\w+:/, '');
    return r.fulfill({ json: { query: { pages: ['1932', '2014', '2009'].map((year, i) => ({
      title: `File:${name} ${i}.jpg`,
      imageinfo: [{ width: 1600, height: 1200, mime: 'image/jpeg', thumburl: `https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/${encodeURIComponent(name)}_${i}.jpg/330px-x.jpg`, extmetadata: { DateTimeOriginal: { value: year }, Artist: { value: 'A. Photographer' }, LicenseShortName: { value: 'CC BY-SA 4.0' } } }],
    })) } } });
  });
}

/** Fails a test that leaves an error in the console or throws on the page. The paper map that rolls out on the front page stays away, unless a test uses `opening`. */
export const test = base.extend<{ quiet: string[]; opening: boolean }>({
  opening: [false, { option: true }],
  quiet: [async ({ page, opening }, use) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
    await fakeCommons(page);
    if (!opening) await page.addInitScript(() => localStorage.setItem('structbase:opening', 'false'));
    await use(errors);
    expect(errors).toEqual([]);
  }, { auto: true }],
});
export { expect };

/** Switches the AI prompts on, as the secret options do. */
export const withPrompts = (page: Page) => page.addInitScript(() => localStorage.setItem('structbase:ai-prompts', 'true'));

/** The page is alive: before that it is the pre-rendered one, which looks the same and does not hear any key. */
export const alive = async (page: Page) => {
  await page.locator('.secret').waitFor({ state: 'attached' });
  await page.evaluate(() => new Promise((done) => { requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(done))); }));
};
export const settled = (page: Page) => expect(page.locator('.stage.ready')).toBeVisible();
/** No page may be wider than its window. */
export const fits = async (page: Page, path: string) => expect(await page.evaluate(() => document.documentElement.scrollWidth), path || 'atlas').toBeLessThanOrEqual(page.viewportSize()!.width);
