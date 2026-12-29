// Company search: ranking, filters and the messages that explain them. No page code.

export const MAX_QUERY_LENGTH = 200; // room for a pasted name, old name and company number

// Lower tier = better match.
export const TIER = {
  NUMBER: 1,        // company number, full before part
  EXACT: 2,         // current name, ending included
  OLD_EXACT: 3,     // old name, ending included
  SAME: 4,          // current name, ending different or not typed
  OLD_SAME: 5,      // old name, ending different or not typed
  PARTIAL: 6,       // every typed word starts a word in the name
  CLOSE: 7,         // spelling mistakes
};

const ENDING_WORDS = new Set(['private', 'limited', 'india']);
const SHORT_FORMS = { pvt: ['private'], priv: ['private'], ltd: ['limited'], pvtltd: ['private', 'limited'] };
const MIN_PART_OF_NUMBER = 5;
const FULL_NUMBER_LENGTH = 21;

const HIDDEN_CHARACTERS = /[\u00ad\u200b-\u200d\u2060\ufeff]/g; // come along when copying from PDFs and web pages

function toWords(text) {
  const words = text.replace(HIDDEN_CHARACTERS, '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/\(\s*i(nd)?\.?\s*\)/g, ' india ').replace(/\(\s*p\.?\s*\)/g, ' private ')
    .split(/[^\p{L}\p{N}]+/u).filter(Boolean).flatMap((w) => SHORT_FORMS[w] ?? [w]);
  // Without brackets, "P" and "I" are only short forms right before the rest of an ending:
  // "P. Ltd.", "I Pvt Ltd". Someone typing "chandika i" may be on the way to "Infra".
  for (let i = words.length - 2; i >= 0; i--) {
    if (words[i] === 'p' && words[i + 1] === 'limited') words[i] = 'private';
    if (words[i] === 'i' && ['private', 'limited'].includes(words[i + 1])) words[i] = 'india';
  }
  return words;
}

// "Bluepeak Infra India Ltd" -> core "bluepeak infra", full "bluepeak infra india limited".
// The joined forms have no spaces, so "Blue Peak" can equal "Bluepeak".
function parseName(text) {
  const words = toWords(text);
  let end = words.length;
  while (end > 0 && ENDING_WORDS.has(words[end - 1])) end--;
  const coreWords = words.slice(0, end);
  return {
    text, words, coreWords, endingWords: words.slice(end),
    full: words.join(' '), fullJoined: words.join(''),
    core: coreWords.join(' '), coreJoined: coreWords.join(''),
  };
}

const HONORIFIC = /(?<![\p{L}\p{N}])(m\s*[/\\]\s*s|messrs)(?![\p{L}\p{N}])\.?/giu;
const FULL_NUMBER = /(?<![A-Z0-9])[LU][\s-]*\d{5}[\s-]*[A-Z]{2}[\s-]*\d{4}[\s-]*[A-Z]{3}[\s-]*\d{6}(?![A-Z0-9])/i;
const NUMBER_LABEL = /(?<![a-z])(cin|corporate ident(ity|ification) (number|no)|company (number|no)|reg(istration|n)?\.? (number|no))(?![a-z])[\s.:#-]*((number|no)(?![a-z])[\s.:#-]*)?(?=[a-z]?\d)/gi;

// A number with a misread character does not fit the pattern, but is still about the right
// length and mostly digits (a real one has 15).
const looksLikeFullNumber = (token) => Math.abs(token.length - FULL_NUMBER_LENGTH) <= 2
  && token.replace(/\D/g, '').length >= 11;

// Splits pasted text into a full company number, if there is one, and the rest.
function splitNumber(text) {
  const rest = text.replace(HIDDEN_CHARACTERS, '').replace(HONORIFIC, ' ').replace(NUMBER_LABEL, ' ');
  const found = rest.match(FULL_NUMBER)?.[0]
    ?? rest.split(/[^A-Za-z0-9]+/).find(looksLikeFullNumber);
  if (!found) return { number: '', rest };
  return { number: found.toUpperCase().replace(/[^A-Z0-9]/g, ''), rest: rest.replace(found, ' ') };
}

export function createIndex(companies) {
  return companies.map((company) => ({
    company,
    number: company.company_number.toUpperCase(),
    current: parseName(company.name),
    old: company.old_name ? parseName(company.old_name) : null,
  }));
}

// Number of mistakes between two words. A missing, extra or wrong letter is one
// mistake, and so is a swap of two neighbouring letters.
export function countMistakes(a, b) {
  let beforePrevious = [];
  let previous = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      row[j] = Math.min(previous[j] + 1, row[j - 1] + 1, previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        row[j] = Math.min(row[j], beforePrevious[j - 2] + 1);
      }
    }
    beforePrevious = previous;
    previous = row;
  }
  return previous[b.length];
}

const allowedMistakes = (word) => (word.length >= 8 ? 2 : word.length >= 4 ? 1 : 0);

// The typed words, then the same words with each neighbouring pair joined.
function joinedVariants(words) {
  return words.slice(1).map((_, i) => [...words.slice(0, i), words[i] + words[i + 1], ...words.slice(i + 2)]);
}

function prepareQuery(text) {
  const name = parseName(text);
  const compact = text.toUpperCase().replace(/[^A-Z0-9]/g, '');
  const cache = new Map(); // names repeat the same few words, so compare each word once

  // Mistakes between a typed word and a word in a name, or Infinity if there are too many.
  const wholeWordMistakes = (typed, word) => {
    const allowed = allowedMistakes(word);
    if (Math.abs(typed.length - word.length) > allowed) return Infinity;
    const key = `${typed} ${word}`;
    if (!cache.has(key)) cache.set(key, countMistakes(typed, word));
    return cache.get(key) <= allowed ? cache.get(key) : Infinity;
  };
  const wordMistakes = (typed, word) => (word.startsWith(typed) ? 0 : wholeWordMistakes(typed, word));
  return {
    ...name,
    compact,
    looksLikeNumber: /\d/.test(compact) && compact.length >= MIN_PART_OF_NUMBER,
    variants: joinedVariants(name.words),
    closeVariants: [name.coreWords, ...joinedVariants(name.coreWords)],
    wordMistakes,
    wholeWordMistakes,
  };
}

const startsWords = (typedWords, name) =>
  typedWords.every((typed) => name.words.some((word) => word.startsWith(typed)));

// The typed ending words this name lacks decide order within a step: "India" typed means India wanted.
const lacksEnding = (typedEnding, name) => typedEnding.some((w) => !name.endingWords.includes(w));

// How well one name (current or old) matches the whole search text, or null.
function matchName(q, name, isOld) {
  const exact = isOld ? TIER.OLD_EXACT : TIER.EXACT;
  const same = isOld ? TIER.OLD_SAME : TIER.SAME;
  const hit = (tier, joined = 0, mistakes = 0) => ({
    tier, joined, mistakes, isOld,
    missingEnding: tier !== TIER.PARTIAL && lacksEnding(q.endingWords, name),
    // "vasundhra healthcare india" is the start of "... India Private Limited", so not a different ending.
    sameSoFar: name.fullJoined.startsWith(q.fullJoined),
  });

  if (q.full === name.full) return hit(exact);
  if (q.fullJoined === name.fullJoined) return hit(exact, 1);
  if (q.core === name.core) return hit(same);
  if (q.coreJoined === name.coreJoined) return hit(same, 1);
  if (startsWords(q.words, name)) return hit(TIER.PARTIAL);
  if (name.fullJoined.startsWith(q.fullJoined) || q.variants.some((v) => startsWords(v, name))) {
    return hit(TIER.PARTIAL, 1);
  }

  let fewest = Infinity;
  for (const typedWords of q.closeVariants) {
    let total = 0;
    for (const typed of typedWords) {
      total += Math.min(...name.words.map((word) => q.wordMistakes(typed, word)));
      if (total === Infinity) break;
    }
    fewest = Math.min(fewest, total);
  }
  return fewest === Infinity ? null : hit(TIER.CLOSE, 0, fewest);
}

// How well a name written somewhere inside longer text matches, or null. Used only when the
// whole text matches nothing: "To, The Director, Chandika Textiles Pvt Ltd, Lucknow".
function matchNameInside(q, name, isOld) {
  const hit = (tier, joined, mistakes, typedEnding, sameSoFar) => ({
    tier, joined, mistakes, isOld, sameSoFar, inside: true,
    // In "Chandika Textiles Exports India Pvt Ltd" the ending is not next to the name, but still counts.
    missingEnding: lacksEnding(typedEnding.length ? typedEnding : q.endingWords, name),
  });
  const endingFrom = (i) => {
    let end = i;
    while (end < q.words.length && ENDING_WORDS.has(q.words[end])) end++;
    return q.words.slice(i, end);
  };
  let best = null;
  const keep = (match) => { if (!best || compareMatches(match, best) < 0) best = match; };

  for (let start = 0; start < q.words.length; start++) {
    // Same letters, however the words are spaced.
    let joinedText = '';
    for (let i = start; i < q.words.length && joinedText.length < name.coreJoined.length; i++) {
      joinedText += q.words[i];
      if (joinedText !== name.coreJoined) continue;
      const ending = endingFrom(i + 1);
      const joined = Number(q.words.slice(start, i + 1).join(' ') !== name.core);
      const typed = ending.join(' ');
      const full = name.endingWords.join(' ');
      if (typed === full) keep(hit(isOld ? TIER.OLD_EXACT : TIER.EXACT, joined, 0, ending, true));
      else keep(hit(isOld ? TIER.OLD_SAME : TIER.SAME, joined, 0, ending, full.startsWith(typed)));
    }
    // The same number of words, with spelling mistakes.
    const size = name.coreWords.length;
    if (start + size > q.words.length) continue;
    let mistakes = 0;
    for (let i = 0; i < size && mistakes < Infinity; i++) mistakes += q.wholeWordMistakes(q.words[start + i], name.coreWords[i]);
    if (mistakes > 0 && mistakes < Infinity) keep(hit(TIER.CLOSE, 0, mistakes, endingFrom(start + size), false));
  }
  return best;
}

function matchNumber(q, number) {
  if (!q.looksLikeNumber) return null;
  const hit = (tier, mistakes) => ({ tier, mistakes, joined: 0, isOld: false, isNumber: true });
  if (q.compact === number) return hit(TIER.NUMBER, 0);
  if (number.includes(q.compact)) return hit(TIER.NUMBER, 1);
  if (Math.abs(q.compact.length - FULL_NUMBER_LENGTH) <= 2) {
    const mistakes = countMistakes(q.compact, number);
    if (mistakes <= 2) return hit(TIER.CLOSE, mistakes);
  }
  return null;
}

function compareMatches(a, b) {
  return (b.hasBothNames ?? 0) - (a.hasBothNames ?? 0)
    || a.tier - b.tier
    || a.mistakes - b.mistakes
    || (a.missingEnding ?? 0) - (b.missingEnding ?? 0)
    || a.isOld - b.isOld
    || a.joined - b.joined
    || compareCompanies(a.company, b.company);
}

function compareCompanies(a, b) {
  if (!a || !b) return 0;
  return (b.status === 'Active') - (a.status === 'Active')
    || b.incorporated.localeCompare(a.incorporated)
    || a.company_number.localeCompare(b.company_number);
}

const bestOf = (company, matches) => matches.filter(Boolean)
  .map((match) => ({ ...match, company })).sort(compareMatches)[0] ?? null;

const matchWhole = (q) => ({ company, number, current, old }) => bestOf(company, [
  matchNumber(q, number), matchName(q, current, false), old && matchName(q, old, true)]);

const matchInside = (q) => ({ company, current, old }) => {
  const now = matchNameInside(q, current, false);
  const before = old && matchNameInside(q, old, true);
  const best = bestOf(company, [now, before]);
  // "X (formerly known as Y)" fits the renamed company better than any other X or Y.
  return best && { ...best, hasBothNames: Number(Boolean(now && before)) };
};

function matchText(index, q) {
  const whole = index.map(matchWhole(q)).filter(Boolean).sort(compareMatches);
  if (whole.length > 0 && whole[0].tier < TIER.CLOSE) return { matches: whole, inside: false };
  // "Ms Chandika Textiles" is a near miss as a whole, but has an exact name inside it.
  const inside = index.map(matchInside(q)).filter(Boolean).sort(compareMatches);
  const useInside = inside.length > 0 && (whole.length === 0 || inside[0].tier < TIER.CLOSE);
  return useInside ? { matches: inside, inside: true } : { matches: whole, inside: false };
}

// A full company number pasted along with a name. The number identifies one company, so it wins;
// the name is used to confirm it, or to search with when the number is unknown.
function matchNumberAndName(index, number, q) {
  const { matches, inside } = matchText(index, q);
  const first = (company, mistakes) => ({
    tier: TIER.NUMBER, mistakes, joined: 0, isOld: false, isNumber: true, company, closeNumber: mistakes > 0,
  });
  const others = (company) => matches.filter((m) => m.company !== company);

  const owner = index.find((entry) => entry.number === number)?.company;
  if (owner) {
    const named = matches.find((m) => m.company === owner);
    if (named) {
      const sameName = named.tier <= TIER.OLD_EXACT || (named.sameSoFar && !named.inside);
      return { matches: [first(owner, 0)], note: sameName ? undefined
        : `${number} belongs to ${owner.name}. The name you typed is not exactly the same, so check it.` };
    }
    const note = `${number} belongs to ${owner.name}, which is not the name you typed. Check which one is right.`;
    return { matches: [first(owner, 0), ...others(owner)], note };
  }

  const unknown = `No company has the number ${number}.`;
  const near = index.map((entry) => ({ company: entry.company, mistakes: countMistakes(number, entry.number) }))
    .filter((n) => n.mistakes <= 2).sort((a, b) => a.mistakes - b.mistakes)[0];
  if (near) {
    return { matches: [first(near.company, near.mistakes), ...others(near.company)],
      note: `${unknown} The closest is ${near.company.company_number}, ${near.company.name}.` };
  }
  return { matches, inside, note: matches.length ? `${unknown} These results are from the name.` : unknown };
}

function labelFor(match) {
  const { tier, isOld, isNumber, company } = match;
  if (match.closeNumber) return 'Close match on company number';
  // The other words in the text may be an address, or may make it a different company
  // ("Chandika Textiles Exports"), so these are never called the same or exact name.
  if (match.inside) {
    if (match.hasBothNames) return 'Current and old name found in your text';
    const found = tier === TIER.CLOSE ? 'Close match to a name in your text' : 'Name found in your text';
    return isOld ? `${found}, formerly ${company.old_name}` : found;
  }
  if (tier === TIER.CLOSE) {
    if (isNumber) return 'Close match on company number';
    return isOld ? `Close match, formerly ${company.old_name}` : 'Close match';
  }
  if (isOld) return `Formerly ${company.old_name}`;
  if (tier === TIER.NUMBER) return match.mistakes ? 'Part of company number' : 'Company number';
  if (tier === TIER.EXACT) return 'Exact name';
  if (tier === TIER.SAME) return match.sameSoFar ? 'Same name' : 'Different ending';
  return 'Partial match';
}

function letterPairs(text) {
  return new Set(Array.from({ length: Math.max(text.length - 1, 0) }, (_, i) => text.slice(i, i + 2)));
}

// The closest names (without endings) for a search that found nothing.
function suggest(index, q) {
  const typed = letterPairs(q.coreJoined);
  const scores = new Map();
  for (const entry of index) {
    for (const name of [entry.current, entry.old]) {
      if (!name || scores.has(name.core)) continue;
      const pairs = letterPairs(name.coreJoined);
      const shared = [...pairs].filter((p) => typed.has(p)).length;
      const display = name.text.split(/\s+/).slice(0, name.coreWords.length).join(' ');
      scores.set(name.core, { display, score: (2 * shared) / (pairs.size + typed.size) });
    }
  }
  return [...scores.values()].filter((s) => s.score >= 0.4)
    .sort((a, b) => b.score - a.score || a.display.localeCompare(b.display))
    .slice(0, 3).map((s) => s.display);
}

// Every company that passes the filters, for when nothing is typed. Active first, then newest.
export function browse(index, { state = '', status = '' } = {}) {
  return index.map((entry) => entry.company)
    .filter((c) => (!state || c.state === state) && (!status || c.status === status))
    .sort(compareCompanies);
}

// reason: 'ok' | 'empty' | 'only-ending' | 'too-long' | 'no-match' | 'filtered-out'
export function search(index, query, { state = '', status = '' } = {}) {
  const text = String(query ?? '').trim();
  const outcome = (reason, extra) => ({
    query: text, filters: { state, status }, reason, notes: [], results: [], hidden: [], suggestions: [], ...extra,
  });

  if (text.length > MAX_QUERY_LENGTH) return outcome('too-long');
  const { number, rest } = splitNumber(text);
  let q = prepareQuery(rest);
  let found;
  if (number && q.coreWords.length > 0) {
    found = matchNumberAndName(index, number, q);
  } else {
    if (number) q = prepareQuery(number);
    if (q.words.length === 0) return outcome('empty');
    if (q.coreWords.length === 0) return outcome('only-ending');
    found = matchText(index, q);
  }

  const notes = found.note ? [found.note] : [];
  if (found.matches.length === 0) return outcome('no-match', { notes, suggestions: suggest(index, q) });
  if (found.inside) notes.push('No company has the exact name you typed. '
    + 'These results have a name that appears inside your text, and may be different companies.');
  const all = found.matches.map((match) => ({ company: match.company, tier: match.tier, label: labelFor(match) }));

  // Filters only remove results. What they remove is kept, so the page can say so.
  const passes = ({ company }) => (!state || company.state === state) && (!status || company.status === status);
  const results = all.filter(passes);
  const hidden = all.filter((r) => !passes(r));
  return outcome(results.length ? 'ok' : 'filtered-out', { notes, results, hidden, inside: Boolean(found.inside) });
}

const describeCompany = ({ company: c }) => `${c.name}, ${c.state}, ${c.incorporated.slice(0, 4)}, ${c.status}`;
const MAX_QUOTED = 40;
// A long paste is not repeated in full inside a message.
function quote(text) {
  const characters = Array.from(text.replace(/\s+/g, ' '));
  const short = characters.length > MAX_QUOTED ? `${characters.slice(0, MAX_QUOTED).join('').trimEnd()}…` : characters.join('');
  return `“${short}”`;
}
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

// Plain sentences for the page to show with the results.
export function messages({ query, filters, reason, notes: searchNotes, results, hidden, inside }) {
  const active = [filters.state, filters.status].filter(Boolean).join(', ');
  switch (reason) {
    case 'empty': return ['Type a company name, an old name or a company number.'];
    case 'only-ending': return [`${quote(query)} is part of most company names. Add the rest of the name.`];
    case 'too-long': return [`That is too long to search. Use up to ${MAX_QUERY_LENGTH} characters.`];
    case 'no-match': return [
      ...searchNotes,
      `Nothing matches ${quote(query)}.`,
      'Check the spelling, try just the first word, or use the company number.'];
    case 'filtered-out': return [
      ...searchNotes,
      `No match with your filters (${active}). Without them, ${plural(hidden.length, 'company matches', 'companies match')}. `
      + `Best match: ${describeCompany(hidden[0])}. Clear the filters to see it.`];
  }

  const notes = [...searchNotes];
  const best = results[0].tier;
  // Pasted text can contain two different names, so count only companies called what the first one is.
  const part = best === TIER.EXACT || inside ? 'full' : 'core';
  const topName = parseName(results[0].company.name)[part];
  const isTwin = (r) => r.tier === best && r.label === results[0].label && parseName(r.company.name)[part] === topName;
  const sameTier = results.filter(isTwin).length;
  if (sameTier > 1) {
    if (inside) notes.push(`${sameTier} companies are called ${results[0].company.name}. Check the state and year.`);
    else if (best === TIER.EXACT) notes.push(`${sameTier} companies have this exact name. Check the state and year.`);
    else if (results[0].label === 'Same name') notes.push(`${sameTier} companies share this name. Check the ending, state and year.`);
  }

  if (hidden.length) {
    const hiddenTwins = hidden.filter(isTwin).length;
    if (hidden[0].tier < best) {
      notes.push(`A better match is hidden by your filters (${active}): ${describeCompany(hidden[0])}. Clear the filters to see it.`);
    } else if (best === TIER.EXACT && !inside && hiddenTwins) {
      notes.push(`${plural(hiddenTwins, 'more company with this exact name is', 'more companies with this exact name are')} hidden by your filters (${active}).`);
    } else {
      notes.push(`${plural(hidden.length, 'more match is', 'more matches are')} hidden by your filters (${active}).`);
    }
  }
  return notes;
}
