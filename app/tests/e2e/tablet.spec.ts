import { type Locator, type Page } from '@playwright/test';
import { expect, fits, settled, test } from './helpers';

// Runs twice: on a tablet held upright, and on one lying on its side.
const boxOf = async (l: Locator) => { const { x, y, width, height } = (await l.boundingBox())!; return { left: x, top: y, right: x + width, bottom: y + height, width, height }; };
const upright = (page: Page) => page.viewportSize()!.width < page.viewportSize()!.height;
const turn = (page: Page) => { const { width, height } = page.viewportSize()!; return page.setViewportSize({ width: height, height: width }); };

/** The whole open country lies on the part of the map that nothing covers. */
const inView = (page: Page) => expect(async () => {
  const [country, drawer, stage] = await Promise.all(['.country.open', '.drawer', '.stage'].map((s) => boxOf(page.locator(s))));
  expect(country.left).toBeGreaterThan(stage.left);
  expect(country.top).toBeGreaterThan(stage.top);
  if (upright(page)) expect(country.bottom).toBeLessThan(drawer.top);
  else { expect(country.right).toBeLessThan(drawer.left); expect(country.bottom).toBeLessThan(stage.bottom); }
  expect(country.height).toBeGreaterThan(250); // and it is not a stamp either
}).toPass({ timeout: 5000 });

test('no page is wider than the screen', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('structbase:moodboard', '["r1-nl-1","r2-ch-7","r4-nor-1","r3-hu-1","r1-be-5","r1-fr-1"]'));
  for (const path of ['', 'region/france/', 'catalog/', 'entry/r1-be-5/', 'entry/r1-be-5/?tab=build', 'entry/r1-be-5/?tab=places', 'entry/r4-als-1/?tab=research', 'moodboard/', 'about/']) {
    await page.goto(path);
    await expect(page.locator('#main')).toBeVisible();
    await page.waitForTimeout(250);
    await fits(page, path);
  }
});

test('an open country stays clear of its styles, also after a turn', async ({ page }) => {
  await page.goto('region/poland/');
  await settled(page);
  await inView(page);
  await turn(page);
  await inView(page);
  await turn(page);
  await inView(page);
});

test('the map shows Europe again after a turn, unless somebody moved it', async ({ page }) => {
  await page.goto('');
  await settled(page);
  const sees = (key: string) => expect(async () => {
    const [name, stage] = await Promise.all([boxOf(page.locator(`.country-label[data-region=${key}]`)), boxOf(page.locator('.stage'))]);
    expect(name.left).toBeGreaterThan(stage.left); expect(name.right).toBeLessThan(stage.right);
    expect(name.top).toBeGreaterThan(stage.top); expect(name.bottom).toBeLessThan(stage.bottom);
  }).toPass({ timeout: 5000 });
  for (let i = 0; i < 2; i++) {
    for (const key of ['united-kingdom', 'sweden', 'italy', 'poland']) await sees(key);
    await turn(page);
  }
  await page.getByRole('button', { name: 'Zoom in' }).tap();
  const scale = () => page.locator('.marks').evaluate((m) => Number((m as HTMLElement).style.getPropertyValue('--k')));
  await page.waitForTimeout(500);
  const close = await scale(), { width, height } = page.viewportSize()!;
  await page.setViewportSize({ width, height: height - 60 }); // the browser shows its bar
  await page.waitForTimeout(300);
  expect(await scale()).toBeCloseTo(close, 3);
});

test('the open key does not lie over a country name', async ({ page }) => {
  await page.goto('');
  await settled(page);
  const key = await boxOf(page.locator('.legend'));
  for (const name of await page.locator('.country-label').all()) {
    const n = await boxOf(name);
    const apart = n.left >= key.right || n.right <= key.left || n.top >= key.bottom || n.bottom <= key.top;
    expect(apart, (await name.getAttribute('data-region'))!).toBe(true);
  }
});

test('what a finger taps is large enough', async ({ page }) => {
  const small: string[] = [];
  await page.addInitScript(() => localStorage.setItem('structbase:moodboard', '["r1-nl-1","r2-ch-7","r4-nor-1"]'));
  for (const [path, targets] of [
    ['', '.top a, .legend button, .map-tools button, .region-strip a'],
    ['region/poland/', '.drawer button, .drawer .pin-button, .legend button, .map-tools button'],
    ['catalog/', '.top a, .filters button, .filters select, .catalog select, .catalog input[type=search], .pin-button'],
    ['entry/r1-be-5/?tab=places', '.crumbs a, .hero button, .tabs button, .tabs a, .length button'],
    ['moodboard/', '.board button'],
  ]) {
    await page.goto(path);
    await expect(page.locator('#main')).toBeVisible();
    if (!path.startsWith('catalog') && !path.startsWith('entry') && !path.startsWith('mood')) await settled(page);
    await page.waitForTimeout(250);
    small.push(...await page.locator(targets).evaluateAll((all, at) => all
      .map((e) => ({ e, r: e.getBoundingClientRect() }))
      .filter(({ r }) => r.width && r.height && (r.width < 43.5 || r.height < 43.5))
      .map(({ e, r }) => `${at || 'atlas'}: ${e.className || e.tagName} ${Math.round(r.width)}x${Math.round(r.height)} ${(e.getAttribute('aria-label') ?? e.textContent ?? '').slice(0, 30)}`), path));
  }
  expect(small).toEqual([]);
});
