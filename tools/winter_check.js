// Checks data-winter-2027.js before a winter update is merged (run by .github/workflows/winter-check.yml).
//   node tools/winter_check.js
// Fails on: a file that does not load, a date not DD/MM/YYYY or not in WINTER_2027.dates,
// the same date twice, a player twice on one Sunday, or a handicap/points that is not a sane number.
const fs = require('fs');
const path = require('path');
const src = fs.readFileSync(path.join(__dirname, '..', 'data-winter-2027.js'), 'utf8');
const W = new Function(src + '\nreturn WINTER_2027;')();
const problems = [];
const dateRe = /^\d{2}\/\d{2}\/\d{4}$/;
if (!Array.isArray(W.rounds)) problems.push('WINTER_2027.rounds is not a list');
const seen = new Set();
(W.rounds || []).forEach((r, i) => {
  const where = `round ${i + 1} (${r.date})`;
  if (!dateRe.test(r.date || '')) problems.push(`${where}: date is not DD/MM/YYYY`);
  if (Array.isArray(W.dates) && !W.dates.includes(r.date)) problems.push(`${where}: date is not one of the season's Sundays`);
  if (seen.has(r.date)) problems.push(`${where}: this date appears twice`);
  seen.add(r.date);
  if (!Array.isArray(r.rows) || r.rows.length === 0) { problems.push(`${where}: no players`); return; }
  const names = new Set();
  r.rows.forEach(([name, hcp, pts]) => {
    if (typeof name !== 'string' || !name.trim()) problems.push(`${where}: a row has no name`);
    if (names.has(name)) problems.push(`${where}: ${name} is there twice`);
    names.add(name);
    if (!Number.isInteger(hcp) || hcp < -10 || hcp > 54) problems.push(`${where}: ${name} has handicap ${hcp}`);
    if (!Number.isInteger(pts) || pts < 0 || pts > 72) problems.push(`${where}: ${name} has ${pts} points`);
  });
});
if (problems.length) { problems.forEach(p => console.log('PROBLEM ' + p)); process.exit(1); }
console.log(`winter data OK: ${W.rounds.length} rounds, ${W.rounds.reduce((n, r) => n + r.rows.length, 0)} cards`);
