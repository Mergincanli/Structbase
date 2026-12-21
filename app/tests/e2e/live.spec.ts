// Asks the real Wikimedia Commons. Run by hand or by the check workflow: LIVE=1 npx playwright test --project live
import { expect, test } from '@playwright/test';

// say which pictures Commons refused, and why
test.beforeEach(({ page }) => {
  page.on('response', (r) => { if (r.url().includes('wikimedia.org') && r.status() >= 400) console.log(r.status(), r.url()); });
  page.on('requestfailed', (r) => { if (r.url().includes('wikimedia.org')) console.log(r.failure()?.errorText, r.url(), 'from', r.redirectedFrom()?.url()); });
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
  });
}

test('cards show real photos', async ({ page }) => {
  await page.goto('catalog/');
  await page.waitForTimeout(6000);
  await page.screenshot({ path: 'live/catalog.png' });
  test.skip(!(await page.locator('.card .photo').count()), 'the photo index is not on this branch yet');
  await expect(page.locator('.card .photo.shown').first()).toBeVisible({ timeout: 30_000 });
});
