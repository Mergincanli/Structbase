// Asks the real Wikimedia Commons. Run by hand or by the check workflow: LIVE=1 npx playwright test --project live
import { expect, test } from '@playwright/test';

// the pictures that Commons refused or sent elsewhere
let refused: string[];
test.beforeEach(({ page }) => {
  refused = [];
  page.on('response', (r) => { if (/(upload|thumb)\.wikimedia\.org/.test(r.url()) && r.status() >= 300) refused.push(`${r.status()} ${r.url()}`); });
});

for (const id of ['r1-nl-1', 'r2-ch-7', 'r3-hu-1', 'r4-nor-1']) {
  test(`${id} shows real photos`, async ({ page }) => {
    await page.goto(`entry/${id}/`);
    const photos = page.locator('.strip .photo.shown');
    await expect(photos.first()).toBeVisible({ timeout: 30_000 });
    expect(await photos.first().evaluate((i) => (i as HTMLImageElement).naturalWidth)).toBeGreaterThan(200);
    await page.waitForTimeout(4000);
    await page.screenshot({ path: `live/${id}.png` }); // kept with the workflow run, to look at
    await page.locator('.strip button').first().click();
    await expect.poll(() => page.locator('.lightbox img').evaluate((i) => (i as HTMLImageElement).naturalWidth), { timeout: 30_000 }).toBeGreaterThan(400);
    await page.screenshot({ path: `live/${id}-photo.png` });
    for (let i = 0; i < 9; i++) { // the full-size address of every photo has to lead to a picture
      await page.getByRole('button', { name: 'Next photo' }).click();
      await expect.poll(() => page.locator('.lightbox img').evaluate((i) => (i as HTMLImageElement).naturalWidth), { timeout: 30_000 }).toBeGreaterThan(400);
    }
    expect(refused).toEqual([]);
  });
}

test('cards show real photos', async ({ page }) => {
  await page.goto('catalog/');
  await page.waitForTimeout(6000);
  await page.screenshot({ path: 'live/catalog.png' });
  test.skip(!(await page.locator('.card .photo').count()), 'the photo index is not on this branch yet');
  await expect(page.locator('.card .photo.shown').first()).toBeVisible({ timeout: 30_000 });
});
