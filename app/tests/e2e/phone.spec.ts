import { expect, fits, settled, test, withPrompts } from './helpers';

test('no page is wider than the screen', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('structbase:moodboard', '["r1-nl-1","r2-ch-7","r4-nor-1"]'));
  for (const path of ['', 'region/france/', 'catalog/', 'entry/r1-be-5/', 'entry/r1-be-5/?tab=build', 'entry/r1-be-5/?tab=places', 'entry/r4-als-1/?tab=research', 'moodboard/', 'about/']) {
    await page.goto(path);
    await expect(page.locator('#main')).toBeVisible();
    await page.waitForTimeout(250);
    await fits(page, path);
  }
});

test('a tap opens a region sheet that grows and closes', async ({ page }) => {
  await page.goto('');
  await settled(page);
  await page.locator('.country-label[data-region=france]').tap();
  const drawer = page.locator('.drawer');
  await expect(drawer.locator('h2')).toHaveText('France');
  const height = async () => (await drawer.boundingBox())!.height;
  const small = await height();
  await drawer.getByRole('button', { name: 'Show more styles' }).tap();
  await expect.poll(height).toBeGreaterThan(small * 1.2);
  await drawer.getByRole('button', { name: /^Close/ }).tap();
  await expect(drawer).toBeHidden();
});

test('layers sit behind one button', async ({ page }) => {
  await page.goto('');
  await settled(page);
  await page.getByRole('button', { name: 'Layers' }).tap();
  await page.getByRole('switch', { name: /WW2 villages/ }).tap();
  await expect(page.locator('.zone-label')).toHaveCount(11);
});

test('filters open as their own page and apply at once', async ({ page }) => {
  await page.goto('catalog/');
  await page.getByRole('button', { name: /^Filter/ }).tap();
  const dialog = page.locator('.filter-dialog');
  await dialog.getByRole('button', { name: /WW2 village/ }).tap();
  await dialog.getByRole('button', { name: /39/ }).last().tap();
  await expect(dialog).toBeHidden();
  await expect(page.locator('.results .card')).toHaveCount(39);
});

test('a sheet puts the prompts within reach', async ({ page }) => {
  await withPrompts(page);
  await page.goto('entry/r1-be-5/');
  await expect(page.locator('.prompt-inner [data-prompt]')).toHaveCount(3);
  const [bar, tabs] = [await page.locator('.prompt-bar').boundingBox(), await page.locator('.tabs').boundingBox()];
  expect(bar!.y).toBeLessThan(tabs!.y);
  await page.locator('.hero .pin-button').tap();
  await expect(page.locator('.top .count')).toHaveText('1');
});

test('a full country keeps its buildings at home and opens its groups', async ({ page }) => {
  for (const country of ['italy', 'turkey', 'france', 'germany']) {
    await page.goto(`region/${country}/`);
    await settled(page);
    await expect(page.locator('.building-group').first()).toBeVisible();
    // the markers slide out from the middle of the country: count once they have landed
    const strays = () => page.evaluate(() => {
      const land = document.querySelector('.country.open')!.getBoundingClientRect(), room = 24;
      return [...document.querySelectorAll('.building, .building-group')].map((e) => e.getBoundingClientRect()).filter((r) => {
        const x = (r.left + r.right) / 2, y = (r.top + r.bottom) / 2;
        return x < land.left - room || x > land.right + room || y < land.top - room || y > land.bottom + room;
      }).length;
    });
    await expect.poll(strays, { message: country }).toBe(0);
  }
  // tapping one group after another reaches single buildings
  await page.goto('region/turkey/');
  await settled(page);
  for (let i = 0; i < 8; i++) {
    if (await page.locator('.building').count() > 1) break;
    await page.locator('.building-group').first().tap();
    await page.waitForTimeout(900);
  }
  expect(await page.locator('.building').count()).toBeGreaterThan(1);
});
