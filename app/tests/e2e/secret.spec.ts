import { readFile } from 'node:fs/promises';
import type { Page } from '@playwright/test';
import { expect, test, withPrompts } from './helpers';

const TELLS = /\bprompts?\b|nano banana|concept[- ]sheet|astra kit|art direction|\bAI\b|github/i;
const pinned = (page: Page) => page.addInitScript(() => localStorage.setItem('structbase:moodboard', '["r1-be-5","r4-bav-2"]'));
const download = async (page: Page, name: string) => {
  const [file] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name }).click()]);
  return readFile(await file.path(), 'utf8');
};

test('a new visitor meets nothing about AI prompts', async ({ page }) => {
  test.slow();
  const asked: string[] = [];
  page.on('request', (r) => asked.push(r.url()));
  await pinned(page);
  const sheets = ['r1-be-5', 'r2-sp-3', 'r3-hu-7', 'r4-bav-2'].flatMap((id) => ['look', 'build', 'places', 'research'].map((tab) => `entry/${id}/?tab=${tab}`));
  for (const path of ['', 'region/belgium/', 'catalog/', 'moodboard/', 'about/', ...sheets]) {
    await page.goto(path);
    await expect(page.locator('main:not([aria-busy])').first()).toBeVisible();
    if (path.startsWith('entry')) await expect(page.getByRole('tab', { selected: true })).toBeVisible();
    if (path.startsWith('moodboard')) await expect(page.locator('.column h4').first()).toBeVisible();
    const seen = await page.evaluate(() => `${document.title}\n${document.body.innerText}\n${[...document.querySelectorAll('meta[content]')].map((m) => m.getAttribute('content')).join('\n')}\n${[...document.querySelectorAll('a')].map((a) => a.href).join('\n')}`);
    expect(seen.match(TELLS)?.[0], path || 'atlas').toBeUndefined();
  }
  await page.goto('moodboard/');
  for (const name of ['Markdown file', 'JSON file']) expect((await download(page, name)).match(TELLS)?.[0], name).toBeUndefined();
  expect(asked.filter((url) => /prompt/i.test(url)), 'neither the prompts nor the code that shows them is fetched').toEqual([]);
});

test('the ] key opens the secret options, which bring the prompts back everywhere', async ({ page }) => {
  await pinned(page);
  await page.goto('entry/r1-be-5/');
  await expect(page.locator('.tabs')).toBeVisible();
  await expect(page.locator('.prompt-bar')).toHaveCount(0);
  await page.keyboard.press(']');
  const menu = page.getByRole('dialog', { name: 'Secret options' });
  await expect(menu.getByRole('switch', { name: 'AI prompts' })).not.toBeChecked();
  await page.keyboard.press('Space'); // the switch has the focus
  await expect(menu.getByRole('switch', { name: 'AI prompts' })).toBeChecked();
  await page.keyboard.press(']');
  await expect(menu).toBeHidden();
  await expect(page.locator('.prompt-bar')).toBeInViewport();

  await page.goto('moodboard/');
  await expect(page.locator('.cell-prompts')).toHaveCount(2);
  await expect(page.getByText('Add art direction to Astra')).toBeVisible();
  expect(await download(page, 'Markdown file')).toContain('**Nano Banana 3 prompt**');

  await page.keyboard.press(']');
  await menu.getByText('AI prompts').click();
  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
  await expect(page.locator('.cell-prompts')).toHaveCount(0);
  await expect(page.getByText('with prompts')).toHaveCount(0);
});

test('a ] typed in the search box is only a character', async ({ page }) => {
  await page.goto('catalog/');
  await page.getByRole('searchbox').press(']');
  await expect(page.getByRole('searchbox')).toHaveValue(']');
  await expect(page.locator('.secret')).toBeHidden();
});

test('the research files are one click away once the prompts are on', async ({ page }) => {
  await withPrompts(page);
  await page.goto('entry/r1-be-5/?tab=research');
  await expect(page.getByRole('link', { name: 'Research file on GitHub' })).toHaveAttribute('href', /run-1\/styles\/BE-5\.md$/);
});
