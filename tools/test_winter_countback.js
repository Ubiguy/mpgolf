// Tests how the winter page picks a round's winner, using the page's own function and data.
//   node tools/test_winter_countback.js
const fs = require('fs');
const path = require('path');
const assert = require('assert');
const read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8').replace(/\r\n/g, '\n');
const src = /const roundWinner = r => \{[\s\S]*?\n  \};/.exec(read('winter-2027.html'));
assert(src, 'roundWinner not found in winter-2027.html');
const winnerWith = W => new Function('W', src[0] + '\nreturn roundWinner;')(W);
const real = new Function(read('data-winter-2027.js') + '\nreturn WINTER_2027;')();
const cb = real.countback || {};

// Every countback entry belongs to a round and its players, and the figures can be right.
Object.entries(cb).forEach(([date, by]) => {
  const r = real.rounds.find(x => x.date === date);
  assert(r, `countback for ${date}, which is not a round`);
  Object.entries(by).forEach(([name, f]) => {
    const row = r.rows.find(z => z[0] === name);
    assert(row, `${date}: countback for ${name}, who is not in the round`);
    assert(f.length === 3 && f.every(Number.isInteger) && row[2] >= f[0] && f[0] >= f[1] && f[1] >= f[2] && f[2] >= 0,
      `${date}: ${name} countback ${f} cannot be right for ${row[2]} points`);
  });
  // Rows run by points, then countback.
  for (let i = 1; i < r.rows.length; i++) {
    const [a, , pa] = r.rows[i - 1], [b, , pb] = r.rows[i];
    assert(pa >= pb, `${date}: ${b} is listed below a lower score`);
    if (pa === pb && by[a] && by[b]) {
      const d = by[a].map((x, k) => x - by[b][k]).find(x => x !== 0) || 0;
      assert(d >= 0, `${date}: ${b} beats ${a} on countback but is listed below`);
    }
  }
});

const rows = [['A', 1, 30], ['B', 1, 30], ['C', 1, 20]];
const pick = countback => winnerWith({countback})({date: 'd', rows});
assert.deepStrictEqual(pick({d: {A: [15, 10, 5], B: [16, 9, 4]}}), {names: ['B'], points: 30, onCountback: true}, 'last 9');
assert.deepStrictEqual(pick({d: {A: [15, 9, 5], B: [15, 10, 4]}}).names, ['B'], 'last 6');
assert.deepStrictEqual(pick({d: {A: [15, 10, 5], B: [15, 10, 6]}}).names, ['B'], 'last 3');
assert.deepStrictEqual(pick({d: {A: [15, 10, 5], B: [15, 10, 5]}}), {names: ['A', 'B'], points: 30, onCountback: false}, 'level on all');
assert.deepStrictEqual(pick({d: {A: [15, 10, 5]}}).names, ['A', 'B'], 'one card missing: shared');
assert.deepStrictEqual(pick(undefined).names, ['A', 'B'], 'no countback at all: shared');

real.rounds.forEach((r, i) => {
  const w = winnerWith(real)(r);
  console.log(`R${i + 1} ${r.date}: ${w.names.join(' and ')} ${w.points}${w.onCountback ? ' on countback' : ''}`);
});
console.log('winter countback OK');
