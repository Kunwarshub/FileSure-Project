// Shared by the test files. Plain split is safe: no field in this file contains a comma or a quote.
import { readFileSync } from 'node:fs';
import { createIndex, search } from './search.js';

const [header, ...lines] = readFileSync(new URL('./data/companies.csv', import.meta.url), 'utf8')
  .trim().split(/\r?\n/);
const keys = header.split(',');
export const rows = lines;
export const companies = lines.map((l) => Object.fromEntries(l.split(',').map((v, i) => [keys[i], v])));
const index = createIndex(companies);
export const find = (q, filters) => search(index, q, filters);
export const numbers = (r) => r.results.map((x) => x.company.company_number);
