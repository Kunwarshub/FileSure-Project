import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

const card = (page) => page.locator('.card');
const type = (page, text) => page.locator('#query').fill(text);
const count = (page) => page.locator('#count');
const example = (page, text) => page.getByRole('button', { name: text, exact: true });

async function expectNoSidewaysScroll(page) {
  const extra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(extra, 'pixels wider than the screen').toBeLessThanOrEqual(0);
}
async function readDownload(page, locator) {
  const [download] = await Promise.all([page.waitForEvent('download'), locator.click()]);
  return { name: download.suggestedFilename(), lines: readFileSync(await download.path(), 'utf8').trim().split(/\r?\n/) };
}

// Any error in the browser fails the test that caused it.
let problems;
test.beforeEach(async ({ page }) => {
  problems = [];
  page.on('pageerror', (error) => problems.push(String(error)));
  page.on('console', (message) => { if (message.type() === 'error') problems.push(message.text()); });
  await page.goto('/');
  await expect(count(page)).toHaveText('Ready to search');
});
test.afterEach(() => expect(problems).toEqual([]));

test('first visit: explains itself, shows examples and the full download', async ({ page }) => {
  await expect(page.getByLabel('Name, old name or company number')).toBeVisible();
  await expect(page.getByText('Sample data · 600 companies')).toBeVisible();
  await expect(page.getByText('You can also choose a state or status')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Download all 600 (CSV)' })).toBeVisible();
  await expect(page.locator('#download-results')).toBeHidden();
  await expect(card(page)).toHaveCount(0);
  await expectNoSidewaysScroll(page);
});

test('the three examples work', async ({ page }) => {
  const clear = page.getByRole('button', { name: 'Clear', exact: true });
  await example(page, 'Mantahn Logistics').click();
  await expect(count(page)).toHaveText('7 results');
  await expect(card(page).first()).toContainText('Manthan Logistics Private Limited');
  await expect(card(page).first()).toContainText('Close match');

  await clear.click(); // phones hide the examples until then
  await example(page, 'Everline Foods').click();
  await expect(count(page)).toHaveText('1 result');
  await expect(card(page)).toContainText('Quillon Agro India Private Limited');
  await expect(card(page)).toContainText('Formerly Everline Foods Pvt Ltd');

  await clear.click(); // phones hide the examples until then
  await example(page, 'U80635KL2019PTC169733').click();
  await expect(count(page)).toHaveText('1 result');
  await expect(card(page)).toContainText('Vasundhra Healthcare Private Limited');
});

test('a card shows every detail in Indian formats', async ({ page }) => {
  await type(page, 'U63241UP2023PTC100000');
  await expect(card(page).locator('dt')).toHaveText(['State', 'Incorporated', 'Status', 'Paid-up capital', 'Company number']);
  await expect(card(page).locator('dd')).toHaveText(['Uttar Pradesh', '22 Jul 2023', 'Strike Off', '₹1.42 crore', 'U63241UP2023PTC100000']);
});

test('twins: agreed order, a warning, and details lined up', async ({ page }) => {
  await type(page, 'Vasundhra Healthcare Pvt Ltd');
  await expect(card(page).locator('h2')).toHaveText([
    'Vasundhra Healthcare Private Limited', 'Vasundhra Healthcare Private Limited', 'Westbrooke Foods Private Limited',
    'Vasundhra Healthcare India Private Limited', 'Vasundhra Healthcare India Private Limited']);
  await expect(page.getByText('2 companies have this exact name. Check the state and year.')).toBeVisible();
  const lefts = await card(page).evaluateAll((cards) => cards.map((c) =>
    [...c.querySelectorAll('dd')].map((dd) => Math.round(dd.getBoundingClientRect().left))));
  for (const row of lefts) expect(row).toEqual(lefts[0]);
  // The gaps between details are also the same, so no value has wrapped out of line.
  const tops = await card(page).evaluateAll((cards) => cards.map((c) => {
    const values = [...c.querySelectorAll('dd')].map((dd) => dd.getBoundingClientRect().top);
    return values.map((top) => Math.round(top - values[0]));
  }));
  for (const row of tops) expect(row).toEqual(tops[0]);
  await expectNoSidewaysScroll(page);
});

test('a different company is never shown as the same name', async ({ page }) => {
  await type(page, 'Chandika Textiles Exports Private Limited');
  await expect(page.getByText('No company has the exact name you typed.')).toBeVisible();
  await expect(page.locator('.match')).toHaveText(Array(5).fill('Name found in your text'));
});

test('filters: hidden match is explained, and can be brought back', async ({ page }) => {
  await type(page, 'vasundhra healthcare');
  await page.getByLabel('State').selectOption('Delhi');
  await page.getByLabel('Status').selectOption('Active');
  await expect(count(page)).toHaveText('0 results');
  await expect(page.locator('#messages')).toContainText('No match with your filters (Delhi, Active). Without them, 5 companies match.');
  await expect(page.locator('#download-results')).toBeHidden();
  await page.locator('#messages').getByRole('button', { name: 'Clear filters' }).click();
  await expect(count(page)).toHaveText('5 results');
  await expect(page.getByLabel('State')).toHaveValue('');
});

test('filter alone lists companies, 50 at a time', async ({ page }) => {
  await page.getByLabel('State').selectOption('Kerala');
  await expect(count(page)).toHaveText('52 results');
  await expect(card(page)).toHaveCount(50);
  await page.getByRole('button', { name: 'Show 2 more of 2 remaining' }).click();
  await expect(card(page)).toHaveCount(52);
  await expect(page.locator('#more')).toBeHidden();
});

test('downloads: named by count, holding every result and why it matched', async ({ page }) => {
  await type(page, 'Mantahn Logistics');
  const results = await readDownload(page, page.getByRole('button', { name: 'Download 7 results (CSV)' }));
  expect(results.name).toBe('companies-7-results.csv');
  expect(results.lines).toHaveLength(8);
  expect(results.lines[0]).toBe('company_number,name,old_name,state,incorporated,status,paid_up_capital_inr,match');
  expect(results.lines[1]).toBe('U10578RJ2006PTC147813,Manthan Logistics Private Limited,,Rajasthan,2006-11-19,Active,14600000,Close match');

  await type(page, 'Everline Foods');
  await expect(page.locator('#download-results')).toHaveText('Download 1 result (CSV)');

  const all = await readDownload(page, page.getByRole('link', { name: 'Download all 600 (CSV)' }));
  expect(all.name).toBe('companies-all.csv');
  expect(all.lines).toEqual(readFileSync('data/companies.csv', 'utf8').trim().split(/\r?\n/));
});

test('a download holds results that are not on screen yet', async ({ page }) => {
  await page.getByLabel('State').selectOption('Kerala');
  const { lines } = await readDownload(page, page.getByRole('button', { name: 'Download 52 results (CSV)' }));
  expect(lines).toHaveLength(53);
});

test('no match: closest names can be clicked', async ({ page }) => {
  await type(page, 'Everline Hotels');
  await expect(page.getByText('Nothing matches “Everline Hotels”.')).toBeVisible();
  await expect(page.getByText('Check the spelling, try just the first word')).toBeVisible();
  await page.getByRole('button', { name: 'Everline Steels' }).click();
  await expect(page.locator('#query')).toHaveValue('Everline Steels');
  await expect(card(page).first()).toContainText('Everline Steels');
});

for (const [name, text] of [
  ['one unbroken 200-character word', 'zq'.repeat(100)],
  ['200 characters of ordinary words', 'Hotel Paradise and Sons '.repeat(9).slice(0, 200)],
]) {
  test(`long paste: ${name}`, async ({ page }) => {
    await type(page, text);
    await expect(page.getByText(/^Nothing matches “.{30,42}…”\.$/)).toBeVisible();
    expect((await page.locator('main').innerText()).includes(text.slice(0, 60))).toBe(false);
    await expectNoSidewaysScroll(page);
  });
}

test('empty, symbols, only an ending, and too long', async ({ page }) => {
  const box = page.locator('#messages');
  await type(page, '!!!');
  await expect(box).toContainText('Type a company name, an old name or a company number.');
  await type(page, 'Private Limited');
  await expect(box).toContainText('is part of most company names');
  await type(page, 'a'.repeat(5000));
  await expect(box).toContainText('That is too long to search. Use up to 200 characters.');
  await expectNoSidewaysScroll(page);
  await page.getByRole('button', { name: 'Clear', exact: true }).click();
  await expect(count(page)).toHaveText('Ready to search');
});

test('the answer is on screen without scrolling, on every device', async ({ page }) => {
  await type(page, 'Vasundhra Healthcare Pvt Ltd');
  await expect(page.getByText('2 companies have this exact name.')).toBeInViewport({ ratio: 1 });
  await type(page, 'Everline Hotels');
  await expect(page.getByText('Nothing matches “Everline Hotels”.')).toBeInViewport({ ratio: 1 });
  await page.getByRole('button', { name: 'Clear', exact: true }).click();
  await expect(example(page, 'Everline Foods')).toBeVisible(); // examples come back
});

test('filters sit side by side', async ({ page }) => {
  const [state, status] = await Promise.all(['#state', '#status'].map((id) => page.locator(id).boundingBox()));
  expect(status.y).toBe(state.y);
});

test('typed code is shown as text, not run', async ({ page }) => {
  await type(page, '<img src=x onerror=alert(1)>');
  await expect(page.getByText('Nothing matches “<img src=x onerror=alert(1)>”.')).toBeVisible();
  await expect(page.locator('main img')).toHaveCount(0);
});

test('the address keeps the search, so it can be reloaded or sent', async ({ page }) => {
  await type(page, 'manthan logistics');
  await page.getByLabel('Status').selectOption('Active');
  await expect(count(page)).toHaveText('4 results');
  await page.reload();
  await expect(count(page)).toHaveText('4 results');
  await expect(page.locator('#query')).toHaveValue('manthan logistics');
  await expect(page.getByLabel('Status')).toHaveValue('Active');
});

test('a wrong state in the address is ignored', async ({ page }) => {
  await page.goto('/?q=manthan+logistics&state=Atlantis');
  await expect(count(page)).toHaveText('7 results');
});

test('works with the keyboard alone', async ({ page }) => {
  await example(page, 'Everline Foods').focus();
  await page.keyboard.press('Enter');
  await expect(count(page)).toHaveText('1 result');
  await expect(page.locator('#query')).toBeFocused();
});

test('list fails to load: says so and offers to try again', async ({ page }) => {
  await page.route('**/companies.csv', (route) => route.fulfill({ status: 500 }));
  await page.reload();
  await expect(count(page)).toHaveText('The company list could not be loaded');
  await expect(page.getByRole('button', { name: 'Try again' })).toBeVisible();
  expect(problems.length).toBeGreaterThan(0); // expected here: the failed request and our own log line
  problems = [];
});
