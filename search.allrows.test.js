import { test } from 'node:test';
import assert from 'node:assert/strict';
import { companies, find, numbers } from './testdata.js';

test('every company is found by its number, name and old name', () => {
  for (const c of companies) {
    assert.deepEqual(numbers(find(c.company_number)), [c.company_number]);
    const own = find(c.name).results.find((x) => x.company === c);
    assert.equal(own?.label, 'Exact name', c.name);
    if (c.old_name) {
      const old = find(c.old_name).results.find((x) => x.company === c);
      assert.equal(old?.label, `Formerly ${c.old_name}`);
    }
  }
});

// Each company gets one of these, in turn, so every style is tried on about 50 companies.
const styles = [
  (c) => `M/s ${c.name}`,
  (c) => `M/s. ${c.name.toUpperCase().replace('PRIVATE LIMITED', 'PVT. LTD.')}`,
  (c) => `Messrs. ${c.name.replace('Private Limited', '(P) Ltd.')}`,
  (c) => c.name.replace(/ \(?India\)? /, ' (I) ').replace('Private Limited', 'P. Ltd.'),
  (c) => `${c.name}, ${c.state}`,
  (c) => `To, The Director, ${c.name}`,
  (c) => `${c.name} (CIN: ${c.company_number})`,
  (c) => `${c.company_number} - ${c.name}`,
  (c) => `CIN No. ${c.company_number}`,
  (c) => Object.values(c).join(','),
  (c) => Object.values(c).join('\t'),
  (c) => (c.old_name ? `${c.name} (formerly known as ${c.old_name})` : `1) ${c.name}`),
];
test('every company is found when its name is pasted from a document', () => {
  companies.forEach((c, i) => {
    const text = styles[i % styles.length](c);
    const r = find(text);
    if (text.includes(c.company_number)) {
      assert.deepEqual(numbers(r), [c.company_number], text);
    } else {
      const hit = r.results.find((x) => x.company === c);
      const expected = i % styles.length < 4 ? 'Exact name' // nothing but the name, written differently
        : text.includes('formerly') ? 'Current and old name found in your text' : 'Name found in your text';
      assert.equal(hit?.label, expected, text);
    }
  });
});
