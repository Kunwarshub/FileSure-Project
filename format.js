// How values are written on the page, and reading and writing CSV.

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// "2023-07-22" -> "22 Jul 2023". Split by hand: Date would shift the day in some time zones.
export function formatDate(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number);
  return `${day} ${MONTHS[month - 1]} ${year}`;
}

const trimmed = (n) => String(Number(n.toFixed(2)));

// 14200000 -> "₹1.42 crore", 500000 -> "₹5 lakh". The CSV downloads keep the exact number.
export function formatCapital(rupees) {
  const amount = Number(rupees);
  if (amount >= 1e7) return `₹${trimmed(amount / 1e7)} crore`;
  if (amount >= 1e5) return `₹${trimmed(amount / 1e5)} lakh`;
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function parseCsv(text) {
  const rows = [[]];
  // Each match is one field, quoted or plain, and the comma or line end after it.
  for (const [, quoted, plain, end] of text.trim().matchAll(/(?:"((?:[^"]|"")*)"|([^,\r\n]*))(,|\r?\n|$)/g)) {
    rows.at(-1).push(quoted === undefined ? plain : quoted.replaceAll('""', '"'));
    if (end === '') break;
    if (end !== ',') rows.push([]);
  }
  const [keys, ...records] = rows;
  return records.map((record) => Object.fromEntries(keys.map((key, i) => [key, record[i] ?? ''])));
}

export function toCsv(records) {
  const field = (value) => (/[",\r\n]/.test(value) ? `"${value.replaceAll('"', '""')}"` : value);
  const keys = Object.keys(records[0]);
  return [keys, ...records.map((r) => keys.map((k) => r[k]))]
    .map((row) => row.map((v) => field(String(v))).join(',')).join('\r\n') + '\r\n';
}
