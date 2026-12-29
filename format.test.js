import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { formatCapital, formatDate, parseCsv, toCsv } from './format.js';

test('capital in crore and lakh', () => {
  assert.equal(formatCapital('14200000'), '₹1.42 crore');
  assert.equal(formatCapital('48000000'), '₹4.8 crore');
  assert.equal(formatCapital('10000000'), '₹1 crore');
  assert.equal(formatCapital('9900000'), '₹99 lakh');
  assert.equal(formatCapital('200000'), '₹2 lakh');
  assert.equal(formatCapital('50000'), '₹50,000');
});

test('dates', () => {
  assert.equal(formatDate('2023-07-22'), '22 Jul 2023');
  assert.equal(formatDate('1998-01-04'), '4 Jan 1998');
});

test('CSV with commas, quotes and blanks survives a round trip', () => {
  const records = [{ name: 'A, "B" & Co', old: '', note: 'two\nlines' }, { name: 'Plain', old: 'x', note: '' }];
  assert.deepEqual(parseCsv(toCsv(records)), records);
});

test('the company list: 600 rows, and no capital is rounded on the page', () => {
  const companies = parseCsv(readFileSync(new URL('./data/companies.csv', import.meta.url), 'utf8'));
  assert.equal(companies.length, 600);
  for (const { paid_up_capital_inr: capital, incorporated } of companies) {
    const [, number, unit] = formatCapital(capital).match(/^₹([\d.]+) (crore|lakh)$/);
    assert.equal(Math.round(number * (unit === 'crore' ? 1e7 : 1e5)), Number(capital));
    assert.match(formatDate(incorporated), /^\d{1,2} [A-Z][a-z]{2} \d{4}$/);
  }
});
