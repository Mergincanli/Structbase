import { expect, test } from './helpers';

test('search finds styles, local words and real buildings at once', async ({ page }) => {
  await page.goto('catalog/');
  await expect(page.locator('.results .card')).toHaveCount(167);
  const field = page.getByRole('searchbox');
  await field.fill('grachtenpand');
  await expect(page.locator('.results .card h3').first()).toHaveText('Golden Age canal house');
  await field.fill('hotel tassel');
  await expect(page.locator('.buildings')).toContainText('Hôtel Tassel');
  await page.locator('.buildings a').first().click();
  await expect(page).toHaveURL(/entry\/r1-be-5\/\?tab=places#b1/);
  await expect(page.locator('.building').first()).toBeInViewport();
  await page.goBack();
  await expect(field).toHaveValue('hotel tassel');
});

test('filters combine, count, show in the address and survive a reload', async ({ page }) => {
  await page.goto('catalog/');
  const panel = page.getByRole('complementary', { name: 'Filters' });
  await panel.getByRole('button', { name: /WW2 village/ }).click();
  await expect(page.locator('.results .card')).toHaveCount(22);
  await expect(page).toHaveURL(/cat=village/);
  await panel.getByRole('button', { name: /Build-first picks/ }).click();
  await expect(page.locator('.results .card')).toHaveCount(5);
  await page.reload();
  await expect(page.locator('.results .card')).toHaveCount(5);
  await page.locator('.chosen .chip').first().click();
  expect(await page.locator('.results .card').count()).toBeGreaterThan(4);
  for (const [address, count] of [['?run=1', 57], ['?run=2', 42], ['?run=3', 46], ['?kit=fits', 10], ['?conf=high', 12]] as const) {
    await page.goto(`catalog/${address}`);
    await expect(page.locator('.results .card')).toHaveCount(count);
  }
});

test('an empty result offers a way back', async ({ page }) => {
  await page.goto('catalog/?q=zzzzz');
  await expect(page.locator('.nothing')).toBeVisible();
  await page.locator('.nothing button').first().click();
  await expect(page.locator('.results .card')).toHaveCount(167);
});
