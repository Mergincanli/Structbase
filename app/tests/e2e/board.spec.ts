import { readFile } from 'node:fs/promises';
import { expect, test, withPrompts } from './helpers';

test('stars fill the moodboard, which survives a reload and exports', async ({ page }) => {
  await withPrompts(page);
  await page.goto('catalog/?pick=1&run=1');
  for (const i of [0, 1, 2]) await page.locator('.results .card .pin-button').nth(i).click();
  await expect(page.locator('.top .count')).toHaveText('3');
  await page.reload();
  await expect(page.locator('.top .count')).toHaveText('3');
  await page.locator('.top').getByRole('link', { name: /Moodboard/ }).click();
  await expect(page.locator('.column')).toHaveCount(3);
  await page.getByLabel('Name of this moodboard').fill('River town, 1944');

  const names = () => page.locator('.column h3').allTextContents();
  const before = await names();
  await page.locator('.column').first().getByRole('button', { name: /right$/ }).click();
  await expect.poll(names).toEqual([before[1], before[0], before[2]]);

  const save = async (name: string) => {
    const [file] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name }).click()]);
    return { name: file.suggestedFilename(), text: await readFile(await file.path(), 'utf8') };
  };
  const json = await save('JSON file');
  expect(json.name).toBe('river-town-1944.json');
  const data = JSON.parse(json.text);
  expect(data.title).toBe('River town, 1944');
  expect(data.styles).toHaveLength(3);
  expect(data.styles[0].prompts['Astra kit']).toContain('$environment-tech-artist');
  expect(data.styles[0].buildings[0].maps).toContain('google.com/maps');
  const md = await save('Markdown file');
  expect(md.name).toBe('river-town-1944.md');
  expect(md.text).toMatch(/^# River town, 1944/);
  expect(md.text.match(/^## \d\. /gm)).toHaveLength(3);
  await page.getByText('with prompts').click();
  expect((await save('Markdown file')).text).not.toContain('prompt**');

  await page.reload();
  await expect(page.getByLabel('Name of this moodboard')).toHaveValue('River town, 1944');
  await page.locator('.column').first().getByRole('button', { name: 'Remove' }).click();
  await expect(page.locator('.column')).toHaveCount(2);
});

test('a shared link shows a board without touching your own', async ({ page }) => {
  await page.goto('entry/r1-nl-1/');
  await page.locator('.hero .pin-button').click();
  await page.goto('moodboard/?pick=r2-de-1,r3-pl-1,nonsense&title=Two%20towns');
  await expect(page.locator('h1')).toHaveText('Two towns');
  await expect(page.locator('.column')).toHaveCount(2);
  await expect(page.locator('.top .count')).toHaveText('1');
  await page.getByRole('button', { name: 'Add these to my board' }).click();
  await expect(page.locator('.column')).toHaveCount(3);
  await expect(page).toHaveURL(/\/moodboard\/$/);
});

test('an empty board offers a start', async ({ page }) => {
  await page.goto('moodboard/');
  await page.locator('.set').last().click();
  await expect(page.locator('.column')).toHaveCount(5);
});
