// Rebuilds the CSV files from the list of rounds that IRCC publishes on canada.ca.
// Run: node update.js   (Node 18 or newer, no packages needed)
const fs = require('fs');
const SOURCE = 'https://www.canada.ca/content/dam/ircc/documents/json/ee_rounds_123_en.json';
const BASE = 'https://www.canada.ca/en/immigration-refugees-citizenship/corporate/mandate/policies-operational-instructions-agreements/ministerial-instructions/express-entry-rounds/invitations.html?q=';
const num = s => Number(String(s).replace(/[^0-9]/g, '')) || 0;
const q = s => /[",\n]/.test(s) ? `"${String(s).replace(/"/g, '""')}"` : String(s);

(async () => {
  const res = await fetch(SOURCE);
  if (!res.ok) throw new Error(`canada.ca answered ${res.status}`);
  const rounds = (await res.json()).rounds
    .map(r => ({ n: num(r.drawNumber), date: r.drawDate, name: String(r.drawName).trim(), size: num(r.drawSize), crs: num(r.drawCRS), tie: String(r.drawCutOff || '').trim() }))
    .filter(r => r.n && /^\d{4}-\d{2}-\d{2}$/.test(r.date))
    .sort((a, b) => a.n - b.n);
  if (rounds.length < 400) throw new Error(`only ${rounds.length} rounds: not saving`);

  fs.writeFileSync('express-entry-rounds.csv', 'round,date,round_type,invitations,lowest_crs,tie_breaking_rule,source_url\n' +
    rounds.map(r => [r.n, r.date, q(r.name), r.size, r.crs, q(r.tie), BASE + r.n].join(',')).join('\n') + '\n');

  const years = {};
  rounds.forEach(r => { const y = r.date.slice(0, 4); years[y] = years[y] || [0, 0]; years[y][0]++; years[y][1] += r.size; });
  fs.writeFileSync('express-entry-by-year.csv', 'year,rounds,invitations\n' +
    Object.keys(years).sort().map(y => [y, ...years[y]].join(',')).join('\n') + '\n');

  console.log(`${rounds.length} rounds, ${rounds[0].date} to ${rounds[rounds.length - 1].date}`);
})().catch(e => { console.error(e.message); process.exit(1); });
