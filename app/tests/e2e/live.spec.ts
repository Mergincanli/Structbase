// Asks the real Wikimedia Commons. Run by hand or by the check workflow: LIVE=1 npx playwright test --project live
import { expect, test } from '@playwright/test';

for (const id of ['r1-nl-1', 'r2-ch-7', 'r3-hu-1', 'r4-nor-1']) {
  test(`${id} shows real photos`, async ({ page }) => {
    await page.goto(`entry/${id}/`);
    const photos = page.locator('.strip .photo.shown');
    await expect(photos.first()).toBeVisible({ timeout: 30_000 });
    expect(await photos.first().evaluate((i) => (i as HTMLImageElement).naturalWidth)).toBeGreaterThan(200);
    await page.locator('.strip button').first().click();
    await expect.poll(() => page.locator('.lightbox img').evaluate((i) => (i as HTMLImageElement).naturalWidth), { timeout: 30_000 }).toBeGreaterThan(400);
  });
}
