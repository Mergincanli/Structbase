import type { Page } from '@playwright/test';
import { alive, expect, settled, test } from './helpers';

// The front page opens with a paper map that rolls out (src/opening/). The test computers have no graphics card, so these tests
// lift the rule that the opening needs one, and count what it draws instead of drawing it.
test.use({ opening: true, viewport: { width: 900, height: 600 } });

declare global { interface Window { drawn: number } }
const withGraphics = (page: Page) => page.addInitScript(() => {
  const get = HTMLCanvasElement.prototype.getContext as (this: HTMLCanvasElement, type: string, options?: object) => RenderingContext | null;
  HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, options?: object) {
    return get.call(this, type, type === 'webgl2' ? { ...options, failIfMajorPerformanceCaveat: false } : options);
  } as typeof HTMLCanvasElement.prototype.getContext;
  window.drawn = 0;
  WebGL2RenderingContext.prototype.drawElements = () => { window.drawn++; };
  WebGL2RenderingContext.prototype.drawArrays = () => {};
});
const drawn = (page: Page) => page.evaluate(() => window.drawn);
const covered = (page: Page) => page.evaluate(() => document.documentElement.classList.contains('opening'));
const paper = (page: Page) => page.locator('.opening-scene');
const over = async (page: Page) => {
  await expect.poll(() => page.evaluate(() => document.documentElement.className), { timeout: 20_000 }).toBe('');
  await expect(paper(page)).toHaveCount(0);
};

test('a paper map rolls out and becomes the page', async ({ page }) => {
  await withGraphics(page);
  await page.goto('');
  await expect(page.locator('.opening-scene.on')).toBeVisible({ timeout: 20_000 });
  expect(await covered(page)).toBe(true);
  await over(page);
  expect(await drawn(page), 'pictures of the paper').toBeGreaterThan(60);
  await page.locator('.country-label[data-region=poland]').click(); // the map underneath is the real one
  await expect(page).toHaveURL(/region\/poland/);
  await page.goBack(); // back at the front page inside the app: no second opening
  await settled(page);
  expect(await covered(page)).toBe(false);
});

for (const [name, act] of [
  ['a click', (page: Page) => page.mouse.click(450, 300)],
  ['a key', (page: Page) => page.keyboard.press('Shift')],
  ['the wheel', (page: Page) => page.mouse.wheel(0, 100)],
] as const) {
  test(`${name} skips the opening`, async ({ page }) => {
    await withGraphics(page);
    await page.addInitScript(() => { const frame = requestAnimationFrame; let now = 0; window.requestAnimationFrame = (f) => frame(() => f(now += 0.1)); }); // it would last for minutes
    await page.goto('');
    await expect(page.locator('.opening-scene.on')).toBeVisible({ timeout: 20_000 });
    await act(page);
    await over(page);
    await expect(page).toHaveURL(/\/Structbase\/$/);
    await expect(page.locator('.legend')).toBeVisible();
  });
}

test('the closed roll shows first, and waits for a page that takes long to load', async ({ page }) => {
  await withGraphics(page);
  let send = () => {};
  const held = new Promise<void>((done) => { send = done; });
  await page.route(/data\/map\.json/, async (r) => { await held; await r.continue(); });
  await page.goto('', { waitUntil: 'commit' });
  await expect.poll(() => page.evaluate(() => document.documentElement.className)).toMatch(/opening.*roll/);
  expect(await page.evaluate(() => getComputedStyle(document.body, '::after').backgroundImage)).toMatch(/roll-wide-.+\.avif/);
  await page.waitForTimeout(4500); // it used to give up after 4 seconds
  expect(await covered(page)).toBe(true);
  await expect(page.locator('.opening-scene.on')).toHaveCount(0);
  send();
  await expect(page.locator('.opening-scene.on')).toBeVisible({ timeout: 20_000 });
  await over(page);
});

test('without a graphics card the still makes way for the page', async ({ page }) => {
  await page.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext as (this: HTMLCanvasElement, type: string, options?: object) => RenderingContext | null;
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, options?: object) { return type === 'webgl2' ? null : get.call(this, type, options); } as typeof HTMLCanvasElement.prototype.getContext;
  });
  await page.goto('');
  await over(page);
  await settled(page);
});

test('it stays away when its code does not arrive', async ({ page }) => {
  let visits = 0;
  page.on('framenavigated', () => { visits++; });
  await page.route(/assets\/play-/, (r) => r.abort());
  await page.goto('');
  await over(page);
  await settled(page);
  expect(visits, 'the page does not load again for it').toBe(1);
});

test('it plays on the front page only, and never for visitors who asked for less movement or switched it off', async ({ page }) => {
  await withGraphics(page);
  for (const path of ['region/france/', 'catalog/', 'entry/r1-be-5/']) {
    await page.goto(path, { waitUntil: 'commit' });
    await expect(page.locator('main').first()).toBeVisible();
    expect(await covered(page), path).toBe(false);
  }
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('');
  await settled(page);
  expect(await covered(page), 'less movement').toBe(false);

  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('catalog/');
  await alive(page);
  await page.keyboard.press(']');
  await page.getByRole('dialog', { name: 'Secret options' }).getByText('Opening', { exact: true }).click();
  await page.goto('');
  await settled(page);
  expect(await covered(page), 'switched off').toBe(false);
  expect(await drawn(page)).toBe(0);
});
