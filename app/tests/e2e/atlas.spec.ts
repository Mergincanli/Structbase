import type { Page } from '@playwright/test';
import { alive, expect, index, regions, settled, test } from './helpers';

test('a country opens by its shape, shows its styles and closes again', async ({ page }) => {
  await page.goto('');
  await settled(page);
  const box = (await page.locator('.countries [data-region=germany]').boundingBox())!;
  // a spot in the country's north-east that no badge covers
  await page.mouse.move(box.x + box.width * 0.62, box.y + box.height * 0.3);
  await expect(page.locator('.preview')).toContainText('Germany');
  await expect(page.locator('.preview')).toContainText(/16 styles/);
  await page.mouse.click(box.x + box.width * 0.62, box.y + box.height * 0.3);
  await expect(page).toHaveURL(/\/region\/germany\/$/);
  const drawer = page.locator('.drawer');
  await expect(drawer.getByRole('heading', { name: 'Germany', exact: true })).toBeVisible();
  expect(await drawer.locator('.card').count()).toBeGreaterThan(20);
  await page.keyboard.press('Escape');
  await expect(drawer).toBeHidden();
  await expect(page).toHaveURL(/\/Structbase\/$/);
  await page.goBack();
  await expect(drawer).toBeVisible();
});

const scale = (page: Page) => page.locator('.plate').evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).a);
/** The scale once the map has stopped moving. */
async function atRest(page: Page) {
  let last = 0;
  await expect.poll(async () => { const now = await scale(page), still = now === last; last = now; return still; }, { intervals: [250] }).toBe(true);
  return last;
}

test('Escape and the cross go back to the map and pull out only a little', async ({ page }) => {
  await page.goto('');
  await settled(page);
  const whole = await atRest(page);
  for (const [path, way] of [['region/netherlands/', 'cross'], ['region/r1-sp-1/', 'Escape'], ['entry/r1-nl-1/', 'Escape']]) {
    const region = path.startsWith('region');
    await page.goto(path);
    if (region) await settled(page); else await alive(page);
    const close = region ? await atRest(page) : Infinity;
    if (way === 'cross') await page.locator('.drawer .close').click(); else await page.keyboard.press('Escape');
    await expect(page, path).toHaveURL(/\/Structbase\/$/);
    await settled(page);
    await expect.poll(() => scale(page), path).toBeLessThan(close * 0.9);
    expect(await atRest(page), path).toBeGreaterThan(whole * 1.2);
  }
  // the button still shows all of Europe
  await page.getByRole('button', { name: 'Show all of Europe', exact: true }).click();
  await expect.poll(() => scale(page), { timeout: 15_000 }).toBeCloseTo(whole, 2);
});

test('Escape leaves the other pages too, after whatever is open on top', async ({ page }) => {
  await page.goto('catalog/');
  await page.getByRole('searchbox').fill('thatch');
  await page.keyboard.press('Escape');
  await expect(page).toHaveURL(/\/catalog\//);
  await page.keyboard.press('Escape');
  await expect(page).toHaveURL(/\/Structbase\/$/);
  await page.locator('.top').getByRole('link', { name: 'About' }).click();
  await expect(page).toHaveURL(/\/about\/$/);
  await page.keyboard.press(']');
  await expect(page.locator('dialog.secret')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('dialog.secret')).toBeHidden();
  await expect(page).toHaveURL(/\/about\/$/);
  await page.keyboard.press('Escape');
  await expect(page).toHaveURL(/\/Structbase\/$/);
});

test('every country, border and spotlight can be clicked', async ({ page }) => {
  await page.goto('');
  await settled(page);
  await expect(page.locator('.country-label')).toHaveCount(regions('country'));
  await expect(page.locator('.pair-badge')).toHaveCount(regions('pair'));
  await expect(page.locator('.spot-star')).toHaveCount(regions('spot'));
  await page.waitForTimeout(400);
  // every mark must be the thing under the pointer at its own centre
  const covered = await page.locator('.marks a.mark').evaluateAll((marks) => marks.filter((m) => {
    const r = m.getBoundingClientRect();
    const [x, y] = [r.x + r.width / 2, r.y + r.height / 2];
    return x > 0 && y > 0 && x < innerWidth && y < innerHeight && document.elementFromPoint(x, y)?.closest('a') !== m;
  }).map((m) => m.getAttribute('aria-label')));
  expect(covered).toEqual([]);
  // and no name or badge lies over another
  const clashes = await page.locator('.marks a.mark').evaluateAll((marks) => {
    const at = marks.map((m) => ({ name: m.getAttribute('aria-label'), box: (m.querySelector('b') ?? m).getBoundingClientRect() }));
    return at.flatMap((a, i) => at.slice(i + 1).filter((b) => Math.min(a.box.right, b.box.right) - Math.max(a.box.left, b.box.left) > 4 && Math.min(a.box.bottom, b.box.bottom) - Math.max(a.box.top, b.box.top) > 4).map((b) => `${a.name} / ${b.name}`));
  });
  expect(clashes).toEqual([]);
});

test('a border style, a spotlight and a front zone each open their own drawer', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' }); // about the drawers; long flights over the map take a machine without a graphics card half a minute
  await page.goto('');
  await settled(page);
  await page.locator('.pair-badge[data-region=fr-de]').click();
  await expect(page.locator('.drawer h2')).toHaveText('Alsace-Lorraine and the Upper Rhine');
  await expect(page.locator('.drawer .card')).toHaveCount(3);
  const whole = page.getByRole('button', { name: 'Show all of Europe' });
  await page.locator('.drawer .close').click();
  await whole.click();
  await page.locator('.spot-star').first().click();
  await expect(page.locator('.drawer .card')).toHaveCount(1);
  await whole.click(); // with something open, this closes it too
  await expect(page.locator('.drawer')).toHaveCount(0);
  await page.getByRole('switch', { name: /WW2 villages/ }).click();
  await expect(page.locator('.zone-label')).toHaveCount(11);
  await page.locator('.zone-label[data-region=ww2-normandy]').click();
  await expect(page.locator('.drawer h2')).toHaveText('Normandy');
  await expect(page.locator('.drawer .card')).toHaveCount(3);
  await page.locator('.drawer .card-link').first().click();
  await expect(page).toHaveURL(/\/entry\/r4-nor-\d\/$/);
  await expect(page.locator('h1')).toBeVisible();
});

test('buildings on the map keep their size after another page was open', async ({ page }) => {
  await page.goto('region/france/');
  const widths = () => page.locator('.building img').evaluateAll((all) => all.map((i) => (i as HTMLElement).offsetWidth));
  await expect.poll(async () => (await widths()).length).toBeGreaterThan(10);
  const before = await widths();
  for (const path of ['Catalog', 'Moodboard', 'About']) await page.locator('.top').getByRole('link', { name: path }).click();
  await page.goto('entry/r1-fr-1/');
  await page.locator('.crumbs a').first().click();
  await expect(page.locator('.drawer h2')).toHaveText('France');
  await expect.poll(widths).toEqual(before);
  await page.locator('.drawer .card').first().hover(); // fetches the sheet's own styles
  await page.waitForTimeout(400);
  expect(await widths()).toEqual(before);
});

test('layers switch on and off and are remembered', async ({ page }) => {
  await page.goto('');
  await settled(page);
  await page.getByRole('switch', { name: /Build-first picks/ }).click();
  await expect(page.locator('.pick-medal')).toHaveCount(index.entries.filter((e) => e.rank).length);
  await page.getByRole('switch', { name: /Cross-border/ }).click();
  await expect(page.locator('.pair-badge')).toHaveCount(0);
  await page.reload();
  await settled(page);
  await expect(page.locator('.pick-medal')).toHaveCount(index.entries.filter((e) => e.rank).length);
  await expect(page.locator('.pair-badge')).toHaveCount(0);
});

test('the map zooms with its buttons, the wheel and the keyboard', async ({ page }) => {
  await page.goto('');
  await settled(page);
  const scale = () => page.locator('.plate').evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).a);
  const start = await scale();
  await page.getByRole('button', { name: 'Zoom in' }).click();
  await expect.poll(scale).toBeGreaterThan(start * 1.4);
  await page.mouse.move(800, 500);
  await page.mouse.wheel(0, 500);
  await expect.poll(scale).toBeLessThan(start * 1.5);
  await page.locator('.stage').focus();
  const now = await scale();
  await page.keyboard.press('+');
  await expect.poll(scale).toBeGreaterThan(now);
});

test('keyboard users can reach a region and open it', async ({ page }) => {
  await page.goto('');
  await settled(page);
  await page.locator('.country-label[data-region=poland]').focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('.drawer h2')).toHaveText('Poland');
  await expect(page.locator('.drawer h2')).toBeFocused();
});

test('the buildings on the map come as one picture, and their drawings only where somebody looks', async ({ page }) => {
  const asked: string[] = [];
  page.on('request', (r) => { const name = /data\/(draw\/[\w-]+\.svg|landmarks-\d+\.webp)/.exec(r.url())?.[1]; if (name) asked.push(name); });
  await page.goto('', { waitUntil: 'networkidle' });
  await settled(page);
  const small = page.locator('.landmark'), all = await small.count();
  expect(all).toBeGreaterThan(30);
  expect(asked, 'the whole map asks for one picture').toEqual(['landmarks-64.webp']);

  await page.mouse.move(700, 480);
  for (let i = 0; i < 16; i++) await page.mouse.wheel(0, -120);
  await expect(page.locator('.landmark.drawn').first()).toBeVisible();
  await page.waitForLoadState('networkidle');
  const drawings = asked.filter((a) => a.startsWith('draw/')).length;
  expect(drawings, 'close by, their own drawings take over, and those out of sight stay away').toBeLessThan(all);

  asked.length = 0;
  await page.goto('region/portugal/', { waitUntil: 'networkidle' }); // a visitor who comes for one country
  await settled(page);
  expect(asked.filter((a) => a.startsWith('landmarks'))).toEqual([]);
  expect(asked.length).toBeGreaterThan(0);
  await page.keyboard.press('Escape');
  await expect(small).toHaveCount(all);
});
