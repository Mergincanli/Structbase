import { expect, fakeCommons, test, withPrompts } from './helpers';

const clipboard = (page: import('@playwright/test').Page) => page.evaluate(() => navigator.clipboard.readText());

test('a sheet shows photos, the look, the kit fit and the research', async ({ page }) => {
  await page.goto('entry/r1-be-5/');
  await expect(page.locator('h1')).toHaveText('Brussels Art Nouveau');
  await expect(page.locator('.strip figure').first()).toBeVisible();
  await expect(page.locator('.strip .photo.shown').first()).toBeVisible();
  await expect(page.locator('.caveat')).toContainText('not checked by eye');
  for (const title of ['Colour palette', 'Silhouette and roof', 'Façade', 'Signature details', 'Street furniture']) await expect(page.getByRole('heading', { name: title })).toBeVisible();
  await page.getByRole('tab', { name: 'Build' }).click();
  await expect(page.locator('.kit-fit')).toContainText('350 cm');
  for (const title of ['Proportions', 'Damaged and ruined look', 'Weathering and vegetation']) await expect(page.getByRole('heading', { name: title })).toBeVisible();
  await expect(page).toHaveURL(/\?tab=build$/);
  await page.reload();
  await expect(page.getByRole('tab', { name: 'Build' })).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('Tab');
  await page.getByRole('tab', { name: 'Build' }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('tab', { name: /Real places/ })).toBeFocused();
});

test('every real building has Maps and Images links', async ({ page }) => {
  await page.goto('entry/r1-be-5/?tab=places');
  await expect(page.locator('.place')).toHaveCount(4);
  for (const building of await page.locator('.place').all()) {
    await expect(building.getByRole('link', { name: 'Google Maps' })).toHaveAttribute('href', /^https:\/\/www\.google\.com\/maps\/search\/\?api=1&query=/);
    await expect(building.getByRole('link', { name: 'Google Images' })).toHaveAttribute('href', /^https:\/\/www\.google\.com\/search\?tbm=isch/);
  }
  await expect(page.locator('.locator-pin').first()).toBeVisible();
});

test('the prompt bar is hidden until the secret options switch it on', async ({ page }) => {
  await page.goto('entry/r1-be-5/');
  await expect(page.locator('.tabs')).toBeVisible();
  await expect(page.locator('.prompt-bar')).toHaveCount(0);
  await page.keyboard.press(']');
  const menu = page.getByRole('dialog', { name: 'Secret options' });
  await expect(menu.getByRole('switch', { name: 'Prompt bar' })).not.toBeChecked();
  await page.keyboard.press('Space'); // the switch has the focus
  await expect(menu.getByRole('switch')).toBeChecked();
  await page.keyboard.press(']');
  await expect(menu).toBeHidden();
  await expect(page.locator('.prompt-bar')).toBeInViewport();
  await page.reload();
  await expect(page.locator('.prompt-bar')).toBeVisible();
  await page.keyboard.press(']');
  await menu.getByText('Prompt bar').click();
  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
  await expect(page.locator('.prompt-bar')).toHaveCount(0);
});

test('a ] typed in the search box is only a letter', async ({ page }) => {
  await page.goto('catalog/');
  await page.getByRole('searchbox').fill('');
  await page.getByRole('searchbox').press(']');
  await expect(page.getByRole('searchbox')).toHaveValue(']');
  await expect(page.locator('.secret')).toBeHidden();
});

test('the prompt bar copies each prompt, with or without the art direction', async ({ page }) => {
  await withPrompts(page);
  await page.goto('entry/r1-be-5/');
  const bar = page.locator('.prompt-inner');
  await bar.locator('[data-prompt=nano]').click();
  await expect(bar.locator('[data-prompt=nano]')).toContainText('Copied');
  expect((await clipboard(page)).length).toBeGreaterThan(200);
  await bar.locator('[data-prompt=concept]').click();
  await expect.poll(() => clipboard(page)).toMatch(/^One kit sheet/);
  await bar.locator('[data-prompt=astra]').click();
  await expect.poll(() => clipboard(page)).toMatch(/^Use the \$environment-tech-artist skill[\s\S]+SKILL\.md[\s\S]+docs\/ART_DIRECTION\.md\n\nBuild a modular Blender kit/);
  await bar.getByText('Add art direction to Astra').click();
  await bar.locator('[data-prompt=astra]').click();
  await expect.poll(() => clipboard(page)).toMatch(/^Build a modular Blender kit/);
  await page.reload();
  await expect(bar.getByRole('switch')).not.toBeChecked();
});

test('an entry without the extra prompts says so', async ({ page }) => {
  await withPrompts(page);
  await page.goto('entry/r1-nl-1/');
  await expect(page.locator('.prompt-inner [data-prompt]')).toHaveCount(1);
  await expect(page.locator('.prompt-note')).toBeVisible();
});

test('a village sheet keeps its own fields', async ({ page }) => {
  await page.goto('entry/r4-nor-1/');
  for (const title of ['Buildings', 'Streets', 'Street furniture', 'Landscape and vegetation']) await expect(page.getByRole('heading', { name: title, exact: true })).toBeVisible();
  await page.getByRole('tab', { name: 'Build' }).click();
  for (const title of ['Wartime state', 'Vegetation kit pieces', 'Prop kit pieces', 'Pieces shared with other villages']) await expect(page.getByRole('heading', { name: title })).toBeVisible();
});

test('the full text shows its sources', async ({ page }) => {
  await page.goto('entry/r1-nl-1/');
  await expect(page.locator('.tab-panel sup')).toHaveCount(0);
  await page.locator('.tab-bar').getByRole('button', { name: 'Full, with sources' }).click();
  expect(await page.locator('.tab-panel sup a').count()).toBeGreaterThan(5);
});

test('the photo viewer moves, credits and closes', async ({ page }) => {
  await page.goto('entry/r1-nl-1/');
  await page.locator('.strip button').first().click();
  const box = page.locator('.lightbox');
  await expect(box).toBeVisible();
  await expect(box.locator('.lightbox-by')).toContainText('Photo:');
  await expect(box.getByRole('link', { name: 'Commons' })).toHaveAttribute('href', /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
  await page.keyboard.press('ArrowRight');
  await expect(box.locator('.lightbox-count')).toHaveText(/^2 \//);
  await page.keyboard.press('Escape');
  await expect(box).toHaveCount(0);
});

test('when Commons fails, drawings and links take over and nothing looks broken', async ({ page }) => {
  await page.unrouteAll();
  await fakeCommons(page, { images: false, api: false });
  await page.goto('entry/r1-nl-1/?tab=places');
  await expect(page.locator('.place .drawing').first()).toBeVisible({ timeout: 25_000 });
  await expect(page.locator('.no-photos')).toBeVisible({ timeout: 25_000 });
  expect(await page.locator('img').evaluateAll((all) => all.filter((i) => (i as HTMLImageElement).complete && !(i as HTMLImageElement).naturalWidth && getComputedStyle(i).opacity !== '0').length)).toBe(0);
});
