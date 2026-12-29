import { test } from 'node:test';
import assert from 'node:assert/strict';
import { companies, find } from './testdata.js';

test('one mistake in any name word finds only that word', () => {
  const words = new Set(companies.flatMap((c) => c.name.split(' ').slice(0, 2)));
  let tried = 0;
  for (const word of words) {
    const typos = new Set();
    for (let i = 0; i < word.length; i++) {
      typos.add(word.slice(0, i) + word.slice(i + 1)); // letter missing
      typos.add(word.slice(0, i) + 'z' + word.slice(i + 1)); // wrong letter
      typos.add(word.slice(0, i) + 'z' + word.slice(i)); // extra letter
      if (i) typos.add(word.slice(0, i - 1) + word[i] + word[i - 1] + word.slice(i + 1)); // swap
    }
    for (const typo of typos) {
      tried++;
      const { results } = find(typo);
      assert.ok(results.length > 0, `${typo} found nothing`);
      for (const { company: c } of results) {
        assert.ok(`${c.name} ${c.old_name}`.split(' ').includes(word), `${typo} wrongly found ${c.name}`);
      }
    }
  }
  assert.ok(tried > 1000, `only ${tried} typos tried`);
});
