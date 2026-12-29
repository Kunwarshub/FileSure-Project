// Expected orders below were worked out by hand from data/companies.csv.
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { browse, createIndex, search, messages, MAX_QUERY_LENGTH } from './search.js';
import { companies, rows, find, numbers } from './testdata.js';

const VASUNDHRA = {
  keralaActive: 'U80635KL2019PTC169733',
  keralaLiquidation: 'U69439KL2013PTC117536',
  karnatakaIndia: 'U43824KA2019PTC172473',
  delhiIndia: 'U51307DL2011PTC152060',
  formerly: 'U42723KL2017PTC114385', // now Westbrooke Foods
};
const MANTHAN_LOGISTICS = [
  'U10578RJ2006PTC147813', 'U98736TG2000PTC157129', 'U16488TG1997PTC100685', 'U41667KA1994PTC104110', // Active
  'U10105KL2018PLC137675', 'U36240MH2012PTC125756', 'U42931RJ2008PTC175761', // Amalgamated
];
const BLUEPEAK_INFRA = ['U20298TN2003PTC150690', 'U26441RJ1988PLC100137', 'U86225WB2009PTC173706'];

test('the file loads as 600 companies', () => assert.equal(companies.length, 600));

describe('agreed ranking', () => {
  test('full name: exact, then old name, then different ending', () => {
    const r = find('Vasundhra Healthcare Pvt Ltd');
    const v = VASUNDHRA;
    assert.deepEqual(numbers(r), [v.keralaActive, v.keralaLiquidation, v.formerly, v.karnatakaIndia, v.delhiIndia]);
    assert.deepEqual(r.results.map((x) => x.label), [
      'Exact name', 'Exact name', 'Formerly Vasundhra Healthcare Private Limited', 'Different ending', 'Different ending']);
    assert.deepEqual(messages(r), ['2 companies have this exact name. Check the state and year.']);
  });

  test('capitals, punctuation and extra spaces make no difference', () => {
    const plain = numbers(find('Vasundhra Healthcare Private Limited'));
    assert.deepEqual(numbers(find('  VASUNDHRA   healthcare, Pvt. Ltd. ')), plain);
    assert.deepEqual(numbers(find('Tarangini Chemicals India Private Limited')).slice(0, 2),
      numbers(find('Tarangini Chemicals (India) Private Limited')).slice(0, 2));
  });

  test('company number: full, with spaces, last six digits, and part', () => {
    const n = VASUNDHRA.keralaActive;
    assert.deepEqual(numbers(find(n)), [n]);
    assert.deepEqual(numbers(find(' u80635 kl2019 ptc169733 ')), [n]);
    assert.deepEqual(numbers(find('169733')), [n]);
    assert.ok(numbers(find('U80635')).includes(n));
  });

  test('company number with one wrong character is a close match', () => {
    const r = find('U80635KL2O19PTC169733'); // letter O instead of zero
    assert.equal(numbers(r)[0], VASUNDHRA.keralaActive);
    assert.match(r.results[0].label, /^Close match/);
  });

  test('partial words, in any order', () => {
    const v = VASUNDHRA;
    const r = find('health vasun');
    assert.deepEqual(numbers(r), [v.keralaActive, v.karnatakaIndia, v.keralaLiquidation, v.delhiIndia, v.formerly]);
  });

  test('an old name shared by three companies returns all three', () => {
    const r = find('Rangoliya Steels');
    const formerly = r.results.filter((x) => x.label.startsWith('Formerly'));
    assert.deepEqual(formerly.map((x) => x.company.name).sort(), [
      'Bluepeak Packaging India Private Limited', 'Kaveriya Trading Private Limited', 'Lotusfield Agro Private Limited']);
  });
});

describe('question 1: no ending typed', () => {
  test('"vasundhra healthcare": all current names first, old name last', () => {
    const r = find('vasundhra healthcare');
    const v = VASUNDHRA;
    assert.deepEqual(numbers(r), [v.keralaActive, v.karnatakaIndia, v.keralaLiquidation, v.delhiIndia, v.formerly]);
    assert.equal(r.results[0].label, 'Same name');
    assert.equal(r.results[4].label, 'Formerly Vasundhra Healthcare Private Limited');
    assert.deepEqual(messages(r), ['4 companies share this name. Check the ending, state and year.']);
  });
});

describe('question 2: a filter hides the match', () => {
  test('nothing left: says so, counts what is hidden, names the best one', () => {
    const r = find('vasundhra healthcare', { state: 'Delhi', status: 'Active' });
    assert.equal(r.reason, 'filtered-out');
    assert.deepEqual(messages(r), [
      'No match with your filters (Delhi, Active). Without them, 5 companies match. '
      + 'Best match: Vasundhra Healthcare Private Limited, Kerala, 2019, Active. Clear the filters to see it.']);
  });
  test('weaker matches left: says a better one is hidden', () => {
    const r = find('Vasundhra Healthcare Pvt Ltd', { state: 'Karnataka' });
    assert.deepEqual(numbers(r), [VASUNDHRA.karnatakaIndia]);
    assert.deepEqual(messages(r), [
      'A better match is hidden by your filters (Karnataka): '
      + 'Vasundhra Healthcare Private Limited, Kerala, 2019, Active. Clear the filters to see it.']);
  });
  test('identical twin hidden: says one more has this exact name', () => {
    const r = find('Vasundhra Healthcare Pvt Ltd', { status: 'Active', state: 'Kerala' });
    assert.deepEqual(numbers(r), [VASUNDHRA.keralaActive, VASUNDHRA.formerly]);
    assert.deepEqual(messages(r), [
      '1 more company with this exact name is hidden by your filters (Kerala, Active).']);
  });
  test('filters never reorder results', () => {
    const all = find('chemicals').results.filter((x) => x.company.state === 'Gujarat');
    const filtered = find('chemicals', { state: 'Gujarat' }).results;
    assert.ok(filtered.length > 1);
    assert.deepEqual(filtered, all);
  });
});

describe('question 3: misspelt and split names', () => {
  test('"Mantahn Logistics" finds all seven Manthan Logistics', () => {
    const r = find('Mantahn Logistics');
    assert.deepEqual(numbers(r), MANTHAN_LOGISTICS);
    assert.ok(r.results.every((x) => x.label === 'Close match'));
  });
  test('"Blue Peak Infra" finds all three Bluepeak Infra', () => {
    const r = find('Blue Peak Infra');
    assert.deepEqual(numbers(r), BLUEPEAK_INFRA);
    assert.ok(r.results.every((x) => x.label === 'Same name'), 'ranked as the same name, not a partial match');
  });
  test('split and joined names with full endings are still exact', () => {
    assert.equal(find('Blue Peak Infra India Ltd').results[0].company.company_number, 'U26441RJ1988PLC100137');
    assert.equal(find('Blue Peak Infra India Ltd').results[0].label, 'Exact name');
    assert.equal(find('manthanlogistics').results.length, 7);
  });
  test('split and misspelt together', () => assert.deepEqual(numbers(find('Blue Paek Infra')), BLUEPEAK_INFRA));
  test('a name spaced as typed beats the same name joined up', () => {
    const row = (name, number, date) => ({ company_number: number, name, old_name: '', state: 'Delhi',
      incorporated: date, status: 'Active', paid_up_capital_inr: '1' });
    const small = createIndex([row('Sunrise Foods Limited', 'A1', '2020-01-01'), row('Sun Rise Foods Limited', 'A2', '1990-01-01')]);
    assert.deepEqual(numbers(search(small, 'Sun Rise Foods Ltd')), ['A2', 'A1']);
    assert.deepEqual(numbers(search(small, 'Sunrise Foods Ltd')), ['A1', 'A2']);
  });
  test('misspelt old name still finds the renamed company', () => {
    const r = find('Vasundra Trading'); // Chandika Infra was Vasundhra Trading
    const hit = r.results.find((x) => x.company.name === 'Chandika Infra Private Limited');
    assert.equal(hit?.label, 'Close match, formerly Vasundhra Trading Private Limited');
  });
});

describe('empty, wrong and very long input', () => {
  test('empty, spaces, symbols and missing input', () => {
    for (const q of ['', '   ', '!!! ---', null, undefined]) {
      const r = find(q);
      assert.equal(r.reason, 'empty');
      assert.deepEqual(r.results, []);
    }
  });
  test('only an ending', () => assert.equal(find('Private Limited').reason, 'only-ending'));
  test('very long input is refused, not searched', () => {
    const r = find('a'.repeat(MAX_QUERY_LENGTH + 1));
    assert.equal(r.reason, 'too-long');
    assert.deepEqual(r.results, []);
  });
  test('a long paste is shortened when a message repeats it', () => {
    const paste = 'zq'.repeat(MAX_QUERY_LENGTH / 2);
    assert.equal(messages(find(paste))[0], `Nothing matches “${'zq'.repeat(20)}…”.`);
    assert.equal(messages(find('Hotel Paradise'))[0], 'Nothing matches “Hotel Paradise”.');
    assert.ok(messages(find('private limited '.repeat(12)))[0].length < 110);
  });
  test('nothing typed: lists companies by filter, Active first, then newest', () => {
    const list = browse(createIndex(companies), { state: 'Kerala' });
    assert.equal(list.length, 52);
    const firstInactive = list.findIndex((c) => c.status !== 'Active');
    assert.ok(list.slice(firstInactive).every((c) => c.status !== 'Active'));
    assert.ok(list[0].incorporated > list[1].incorporated);
  });
  test('no match suggests the closest names', () => {
    const r = find('Everline Hotels');
    assert.equal(r.reason, 'no-match');
    assert.ok(r.suggestions.length > 0 && r.suggestions.length <= 3);
    assert.ok(r.suggestions.every((s) => s.startsWith('Everline')), r.suggestions.join());
  });
  test('nonsense gets no suggestions', () => {
    const r = find('qqqq zzzz');
    assert.equal(r.reason, 'no-match');
    assert.deepEqual(r.suggestions, []);
  });
});

describe('ending rule: typed ending words come first', () => {
  test('"India" puts the India companies first', () => {
    const v = VASUNDHRA;
    const r = find('vasundhra healthcare india');
    assert.deepEqual(numbers(r), [v.karnatakaIndia, v.delhiIndia, v.keralaActive, v.keralaLiquidation, v.formerly]);
    assert.deepEqual(r.results.slice(0, 4).map((x) => x.label), ['Same name', 'Same name', 'Different ending', 'Different ending']);
    assert.deepEqual(messages(r), ['2 companies share this name. Check the ending, state and year.']);
  });
  test('misspelt name with "Pvt Ltd" puts the Limited company last', () => {
    assert.deepEqual(numbers(find('Mantahn Logistics Pvt Ltd')), [
      'U10578RJ2006PTC147813', 'U98736TG2000PTC157129', 'U16488TG1997PTC100685', 'U41667KA1994PTC104110',
      'U36240MH2012PTC125756', 'U42931RJ2008PTC175761', 'U10105KL2018PLC137675']);
  });
  test('applies to old names too', () => {
    const row = (number, old, date) => ({ company_number: number, name: `Other ${number} Limited`, old_name: old,
      state: 'Delhi', incorporated: date, status: 'Active', paid_up_capital_inr: '1' });
    const small = createIndex([row('A1', 'Sunrise Foods Limited', '2020-01-01'), row('A2', 'Sunrise Foods India Limited', '1990-01-01')]);
    assert.deepEqual(numbers(search(small, 'Sunrise Foods India')), ['A2', 'A1']);
  });
});

const FOUND_IN_TEXT = 'Name found in your text';
const NO_EXACT_NAME = 'No company has the exact name you typed. '
  + 'These results have a name that appears inside your text, and may be different companies.';
const CHANDIKA = { karnataka: 'U48131KA2018PTC181652', bengal: 'U64234WB1998PTC181515', up: 'U63241UP2023PTC100000',
  indiaMh: 'U39395MH1999PTC101781', indiaUp: 'U70567UP2022PTC176720' };

describe('names pasted from documents', () => {
  const c = CHANDIKA;
  const plain = [c.karnataka, c.bengal, c.up, c.indiaMh, c.indiaUp];
  for (const text of [
    'M/s Chandika Textiles Pvt. Ltd.', // the reported bug
    'M/S. CHANDIKA TEXTILES PVT LTD', 'M / s Chandika Textiles Pvt Ltd', 
    'Messrs Chandika Textiles Private Limited', 'Messrs. Chandika Textiles (P) Ltd.',
    'Chandika Textiles P. Ltd.', 'Chandika Textiles PvtLtd', 'Chandika Textiles (Pvt.) Ltd.',
    '\u201cChandika Textiles Pvt. Ltd.\u201d',
    'Chan\u00addika Textiles\u00a0Pvt\u200b Ltd', // hidden characters from PDFs and web pages
  ]) test(JSON.stringify(text), () => {
    const r = find(text);
    assert.deepEqual(numbers(r), plain);
    assert.equal(r.results[0].label, 'Exact name');
  });
  for (const text of [
    'Chandika Textiles Private Limited, Lucknow - 226001', 'Chandika Textiles Pvt Ltd & Ors.',
    'To, The Director, M/s Chandika Textiles Pvt Ltd', 'Chandika Textiles Private Limited (Strike Off)',
    'Ms. Chandika Textiles Pvt Ltd', 'The Chandika Textiles Pvt Ltd', '1. Chandika Textiles Pvt Ltd',
  ]) test(`${JSON.stringify(text)} (extra words)`, () => {
    const r = find(text);
    assert.deepEqual(numbers(r), plain);
    assert.ok(r.results.every((x) => x.label === FOUND_IN_TEXT));
    assert.deepEqual(messages(r), [NO_EXACT_NAME, '3 companies are called Chandika Textiles Private Limited. Check the state and year.']);
  });
  // An extra word can make it a different company, so these must never look like a match on the name.
  for (const text of ['Chandika Textiles Exports Private Limited', 'Chandika Textiles Exports', 'Shree Chandika Textiles Private Limited',
    'New Chandika Textiles Pvt Ltd', 'Chandika Textiles Exports India Pvt Ltd']) test(`${JSON.stringify(text)} is a different name`, () => {
    const r = find(text);
    assert.equal(r.results.length, 5);
    assert.ok(r.results.every((x) => x.label === FOUND_IN_TEXT), r.results.map((x) => x.label).join());
    assert.equal(messages(r)[0], NO_EXACT_NAME);
    assert.ok(!/share this name|have this exact name/.test(messages(r).join()));
  });
  test('an extra word does not switch off the ending rule', () => {
    assert.deepEqual(numbers(find('Chandika Textiles Exports India Pvt Ltd')), [c.indiaMh, c.indiaUp, c.karnataka, c.bengal, c.up]);
  });
  test('no exact name: still said when filters hide everything', () => {
    const r = find('Chandika Textiles Exports Private Limited', { state: 'Kerala' });
    assert.equal(r.reason, 'filtered-out');
    assert.equal(messages(r)[0], NO_EXACT_NAME);
  });
  for (const text of ['Chandika Textiles (I) Pvt Ltd', 'M/s Chandika Textiles (I) (P) Ltd.', 'Chandika Textiles I Pvt Ltd',
    'Chandika Textiles (India) P Ltd']) test(JSON.stringify(text), () => {
    const r = find(text);
    assert.deepEqual(numbers(r), [c.indiaMh, c.indiaUp, c.karnataka, c.bengal, c.up]);
    assert.equal(r.results[0].label, 'Exact name');
  });
  test('a lone "i" while typing is not read as India', () => {
    assert.ok(find('chandika i').results.some((x) => x.company.name.startsWith('Chandika Infra')));
  });
  test('split or misspelt names inside a longer text', () => {
    assert.deepEqual(numbers(find('M/s Blue Peak Infra, Jaipur')), BLUEPEAK_INFRA);
    const r = find('Mantahn Logistics, Hyderabad 500001');
    assert.deepEqual(numbers(r), MANTHAN_LOGISTICS);
    assert.equal(r.results[0].label, 'Close match to a name in your text');
  });
  test('"formerly known as": the company with both names comes first', () => {
    const r = find('Vasundhra Packaging India Private Limited (formerly known as Everline Agro Private Limited)');
    assert.equal(numbers(r)[0], 'U86806TN2019PTC176857');
    assert.equal(r.results[0].label, 'Current and old name found in your text');
  });
  test('"(I)" at the end of the text means India', () => {
    const r = find('Chandika Textiles (I)');
    assert.deepEqual(numbers(r), [c.indiaMh, c.indiaUp, c.karnataka, c.bengal, c.up]);
    assert.deepEqual(r.results.slice(0, 3).map((x) => x.label), ['Same name', 'Same name', 'Different ending']);
  });
  test('"formerly" beats an exact name: struck-off renamed company before active Yashodeep Agros', () => {
    const r = find('Yashodeep Agro Private Limited (formerly Rangoliya Packaging Private Limited)');
    assert.equal(numbers(r)[0], 'U58233WB1995PTC123153'); // recorded as Yashodeep Agro India Private Limited
    assert.equal(r.results[1].company.name, 'Yashodeep Agro Private Limited');
  });
  test('two different names in one text are not counted as one shared name', () => {
    const r = find('Vasundhra Textiles and Everline Steels');
    assert.ok(new Set(r.results.map((x) => x.company.name.split(' ')[0])).size > 1);
    assert.deepEqual(messages(r), [NO_EXACT_NAME]);
  });
  test('only "M/s" counts as empty', () => assert.equal(find('M/s.').reason, 'empty'));
});

describe('company number pasted with other text', () => {
  const c = CHANDIKA;
  for (const text of [
    `Chandika Textiles Private Limited (CIN: ${c.up})`, `${c.up} Chandika Textiles Pvt Ltd`,
    `M/s Chandika Textiles Pvt. Ltd., CIN - ${c.up}`, 'Chandika Textiles U63241 UP2023 PTC100000',
    `CIN: ${c.up}`, `CIN No. ${c.up}`, `Corporate Identity Number: ${c.up}`, 'CIN 100000', 'Reg. No. 100000', 'Registration No: 100000', rows[0], rows[0].replaceAll(',', '\t'),
  ]) test(JSON.stringify(text), () => {
    const r = find(text);
    assert.deepEqual(numbers(r), [c.up]);
    assert.deepEqual(messages(r), []);
  });
  test('number and name disagree: number first, and it says so', () => {
    const r = find(`Vasundhra Healthcare Private Limited ${c.up}`);
    assert.deepEqual(numbers(r).slice(0, 2), [c.up, VASUNDHRA.keralaActive]);
    assert.equal(messages(r)[0], `${c.up} belongs to Chandika Textiles Private Limited, which is not the name you typed. Check which one is right.`);
  });
  test('number is right but the name has an extra word or another ending: says so', () => {
    for (const name of ['Chandika Textiles Exports Private Limited', 'Chandika Textiles India Private Limited']) {
      const r = find(`${name} ${c.up}`);
      assert.deepEqual(numbers(r), [c.up]);
      assert.deepEqual(messages(r), [`${c.up} belongs to Chandika Textiles Private Limited. The name you typed is not exactly the same, so check it.`]);
    }
  });
  test('number belongs to a company and the name to none: still says so', () => {
    const r = find(`Hotel Paradise ${c.up}`);
    assert.deepEqual(numbers(r), [c.up]);
    assert.match(messages(r)[0], /is not the name you typed/);
  });
  test('unknown number: name results, and it says so', () => {
    const r = find('Chandika Textiles Pvt Ltd U99999GJ1999PTC999999');
    assert.deepEqual(numbers(r), [c.karnataka, c.bengal, c.up, c.indiaMh, c.indiaUp]);
    assert.equal(messages(r)[0], 'No company has the number U99999GJ1999PTC999999. These results are from the name.');
  });
  test('misread number with the right name: that twin comes first', () => {
    const r = find('Chandika Textiles Pvt Ltd U63241UP2O23PTC100000'); // letter O instead of zero
    assert.equal(numbers(r)[0], c.up);
    assert.equal(r.results[0].label, 'Close match on company number');
    assert.equal(r.results.length, 5);
  });
  test('the right company hidden by a filter is still mentioned', () => {
    const r = find(`Chandika Textiles Private Limited ${c.up}`, { state: 'Delhi' });
    assert.equal(r.reason, 'filtered-out');
    assert.match(messages(r)[0], /Best match: Chandika Textiles Private Limited, Uttar Pradesh, 2023, Strike Off/);
  });
});
