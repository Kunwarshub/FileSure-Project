import { browse, createIndex, messages, search } from './search.js';
import { formatCapital, formatDate, parseCsv, toCsv } from './format.js';

const PAGE_SIZE = 50;
const $ = (id) => document.getElementById(id);
const queryBox = $('query');
const stateBox = $('state');
const statusBox = $('status');

let index = [];
let current = []; // every result found, not only those on screen
let shown = 0;

// Text always goes in as text, never as HTML, so nothing typed or loaded can run as code.
function element(tag, { className, text, onClick } = {}, ...children) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  if (onClick) node.addEventListener('click', onClick);
  if (tag === 'button') node.type = 'button';
  node.append(...children);
  return node;
}

const button = (text, onClick) => element('button', { className: 'button', text, onClick });
const countOf = (n, one, many) => `${n.toLocaleString('en-IN')} ${n === 1 ? one : many}`;

// The card already has a "Formerly X" line, so the label only says that the old name matched.
function shortLabel(label) {
  const withoutName = label.replace(/(, )?formerly .*$/i, '');
  if (withoutName === label) return label;
  return withoutName ? `${withoutName} (old name)` : 'Old name';
}

function card({ company, label }) {
  const detail = (name, value, className) => element('div', {},
    element('dt', { text: name }), element('dd', { text: value, className }));
  const head = element('div', { className: 'card-head' }, element('h2', { text: company.name }));
  if (label) {
    const certain = /^(Exact name|Company number|Same name|Formerly .*)$/.test(label);
    head.append(element('span', { className: certain ? 'match' : 'match check', text: shortLabel(label) }));
  }
  const item = element('li', { className: 'card' }, head);
  if (company.old_name) item.append(element('p', { className: 'old-name', text: `Formerly ${company.old_name}` }));
  item.append(element('dl', { className: 'details' },
    detail('State', company.state),
    detail('Incorporated', formatDate(company.incorporated)),
    detail('Status', company.status, company.status === 'Active' ? 'active' : 'not-active'),
    detail('Paid-up capital', formatCapital(company.paid_up_capital_inr)),
    detail('Company number', company.company_number)));
  return item;
}

function showMore() {
  const next = current.slice(shown, shown + PAGE_SIZE).map(card);
  $('results').append(...next);
  shown += next.length;
  const left = current.length - shown;
  $('more').hidden = left === 0;
  $('more').textContent = `Show ${Math.min(left, PAGE_SIZE)} more of ${left} remaining`;
  return next[0];
}

function showMessages(lines, ...actions) {
  $('messages').replaceChildren();
  if (lines.length === 0) return;
  const box = element('div', { className: 'message' }, ...lines.map((text) => element('p', { text })));
  if (actions.length) box.append(element('div', { className: 'actions' }, ...actions));
  $('messages').append(box);
}

function clearFilters() {
  stateBox.value = '';
  statusBox.value = '';
  update();
}

function searchFor(text) {
  queryBox.value = text;
  update();
  queryBox.focus();
}

function update() {
  const filters = { state: stateBox.value, status: statusBox.value };
  const filtered = Boolean(filters.state || filters.status);
  const typed = queryBox.value.trim() !== '';
  const outcome = search(index, queryBox.value, filters);

  current = typed ? outcome.results : filtered ? browse(index, filters).map((company) => ({ company })) : [];
  shown = 0;
  $('results').replaceChildren();
  showMore();

  if (typed) {
    const actions = outcome.suggestions.map((name) => button(name, () => searchFor(name)));
    if (actions.length) actions.unshift(element('span', { text: 'Closest names:' }));
    if (outcome.hidden.length) actions.push(button('Clear filters', clearFilters));
    showMessages(messages(outcome), ...actions);
  } else if (filtered) {
    showMessages(current.length ? [] : ['No company has this state and status.']);
  } else {
    showMessages(['Type all or part of a name, or paste one from a document. Small spelling mistakes are fine.',
      'You can also choose a state or status to list those companies.']);
  }

  $('count').textContent = typed || filtered ? countOf(current.length, 'result', 'results') : 'Ready to search';
  $('search-form').classList.toggle('has-query', typed);
  $('clear-filters').hidden = !filtered;
  $('download-results').hidden = current.length === 0;
  $('download-results').textContent = `Download ${countOf(current.length, 'result', 'results')} (CSV)`;

  const params = new URLSearchParams(Object.entries({ q: queryBox.value.trim(), ...filters }).filter(([, value]) => value));
  history.replaceState(null, '', params.size ? `?${params}` : location.pathname);
}

function downloadResults() {
  // Why each company matched goes in too, so a doubtful match still looks doubtful in the file.
  const records = current.map(({ company, label }) => (label ? { ...company, match: label } : company));
  const link = element('a');
  link.href = URL.createObjectURL(new Blob([toCsv(records)], { type: 'text/csv' }));
  link.download = `companies-${countOf(records.length, 'result', 'results').replace(/[ ,]/g, '-')}.csv`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

function fillSelect(select, values) {
  select.append(...[...new Set(values)].sort().map((value) => new Option(value, value)));
}

async function start() {
  let companies;
  try {
    const response = await fetch('data/companies.csv');
    if (!response.ok) throw new Error(`status ${response.status}`);
    companies = parseCsv(await response.text());
  } catch (error) {
    console.error('Could not load the company list:', error);
    $('count').textContent = 'The company list could not be loaded';
    showMessages(['Check your connection, then try again.'], button('Try again', () => location.reload()));
    return;
  }

  index = createIndex(companies);
  fillSelect(stateBox, companies.map((c) => c.state));
  fillSelect(statusBox, companies.map((c) => c.status));
  $('total').textContent = ` · ${countOf(companies.length, 'company', 'companies')}`;
  $('download-all').textContent = `Download all ${companies.length.toLocaleString('en-IN')} (CSV)`;
  $('download-all').hidden = false;

  const params = new URLSearchParams(location.search);
  queryBox.value ||= params.get('q') ?? ''; // keep anything typed while loading
  for (const [box, value] of [[stateBox, params.get('state')], [statusBox, params.get('status')]]) {
    if ([...box.options].some((option) => option.value === value)) box.value = value;
  }

  let timer;
  queryBox.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(update, 120); });
  stateBox.addEventListener('change', update);
  statusBox.addEventListener('change', update);
  $('search-form').addEventListener('submit', (event) => { event.preventDefault(); update(); queryBox.blur(); });
  $('clear').addEventListener('click', () => searchFor(''));
  $('clear-filters').addEventListener('click', clearFilters);
  $('download-results').addEventListener('click', downloadResults);
  $('more').addEventListener('click', () => {
    const heading = showMore().querySelector('h2');
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true }); // keyboard users carry on from the first new card
  });
  for (const example of document.querySelectorAll('[data-example]')) {
    example.addEventListener('click', () => searchFor(example.textContent));
  }
  update();
}

start();
