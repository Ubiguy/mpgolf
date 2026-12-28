/* ============================================================
   MPG Winter Tournament 2027 season - ALL figures for winter-2027.html.
   Twelve Sundays, 15/11/2026 to 31/01/2027, Wike Ridge (January added 22/11/2026 at the owner's request).
   Points are Stableford NET (off handicap), as recorded in Golf GameBook (rounds 1 to 5)
   and the Golf in Hand app (rounds 6 and 7). When a round is added, update the "Source" and "Points" lines on the page too.
   Champion: highest total of a player's best 6 rounds (all of them if 6 or fewer).

   To add a round:  python tools/winter_add_round.py  (see its top comment)
   or copy a block below by hand. Dates are DD/MM/YYYY. Names as in data.js.
   ============================================================ */
const WINTER_2027 = {
  title: 'Winter Tournament',
  course: 'Leeds Golf Centre, Wike Ridge',
  dates: ['15/11/2026','22/11/2026','29/11/2026','06/12/2026','13/12/2026','20/12/2026','27/12/2026',
          '03/01/2027','10/01/2027','17/01/2027','24/01/2027','31/01/2027'],
  countBest: 6,
  // Level scores in a round: Stableford points on the last 9, last 6 and last 3 holes, read from the cards.
  // The society's order for ties. It settles the round's winner and the order of level scores, never a total.
  // A tied round with nothing here is shown as shared.
  countback: {
    '27/12/2026': {
      'Naveen Ahmed': [18, 14, 8], 'Aftab Iqbal': [18, 13, 6],
      'Raz Shafi': [19, 12, 5], 'Jabar Mughal': [17, 13, 6],
      'Mansoor M': [17, 10, 7], 'Basharat Ali': [15, 10, 3],
    },
  },
  rounds: [
    { date: '15/11/2026', course: 'Wike Ridge', rows: [
      ['Tariq Javaid', 19, 37],
      ['Sid Amin', 12, 34],
      ['Imran Abbas', 10, 33],
      ['Raz Shafi', 7, 32],
      ['Mahmood Sadiq', 13, 25],
      ['Shufqat Khan', 9, 22],
    ]},
    { date: '22/11/2026', course: 'Wike Ridge', rows: [
      ['Guftar Hussain', 4, 31],
      ['Yaseen Mohammed', 9, 30],
      ['Mansoor M', 12, 29],
      ['Imran Abbas', 10, 27],
      ['Sid Amin', 12, 27],
      ['Waseem Goldenboy', 12, 27],
      ['Tariq Javaid', 19, 23],
      ['Shazad Hussain', 16, 22],
      ['Basharat Ali', 12, 21],
      ['Raz Shafi', 7, 20],
      ['Shufqat Khan', 9, 18],
    ]},
    { date: '29/11/2026', course: 'Wike Ridge', rows: [
      ['Jabar Mughal', 12, 37],
      ['Shufqat Khan', 9, 33],
      ['Mahmood Sadiq', 13, 31],
      ['Mansoor M', 12, 29],
      ['Sid Amin', 12, 29],
      ['Tariq Javaid', 19, 29],
      ['Yaseen Mohammed', 9, 29],
      ['Basharat Ali', 12, 28],
      ['Raz Shafi', 7, 28],
      ['Imran Abbas', 10, 18],
    ]},
    { date: '06/12/2026', course: 'Wike Ridge', rows: [
      ['Guftar Hussain', 4, 34],
      ['Afrid Iqbal', 7, 33],
      ['Rehan Ahmed', 19, 31],
      ['Sid Amin', 12, 31],
      ['Jabar Mughal', 12, 30],
      ['Mahmood Sadiq', 13, 28],
      ['Imran Abbas', 10, 27],
      ['Shazad Hussain', 16, 27],
      ['Shufqat Khan', 8, 26],
      ['Tariq Javaid', 19, 26],
      ['Basharat Ali', 12, 24],
      ['Mansoor M', 12, 20],
    ]},
    { date: '13/12/2026', course: 'Wike Ridge', rows: [
      ['Rehan Ahmed', 19, 37],
      ['Tariq Javaid', 19, 33],
      ['Mahmood Sadiq', 12, 31],
      ['Raz Shafi', 7, 31],
      ['Yaseen Mohammed', 9, 30],
      ['Naveen Ahmed', 15, 29],
      ['Sabar Riaz', 20, 29],
      ['Afrid Iqbal', 7, 28],
      ['Guftar Hussain', 4, 23],
      ['Shazad Hussain', 16, 22],
      ['Waseem Goldenboy', 12, 22],
      ['Imran Abbas', 10, 19],
      ['Mansoor M', 12, 18],
      ['Sid Amin', 12, 18],
    ]},
    { date: '20/12/2026', course: 'Wike Ridge', rows: [
      ['Naveen Ahmed', 15, 33],
      ['Shufqat Khan', 9, 31],
      ['Sabar Riaz', 19, 30],
      ['Waseem Goldenboy', 12, 30],
      ['Mahmood Sadiq', 13, 29],
      ['Raz Shafi', 7, 29],
      ['Rehan Ahmed', 19, 26],
      ['Imran Abbas', 10, 24],
      ['Shazad Hussain', 16, 24],
      ['Mansoor M', 12, 22],
      ['Sid Amin', 12, 22],
      ['Jabar Mughal', 12, 13],
    ]},
    { date: '27/12/2026', course: 'Wike Ridge', rows: [
      ['Naveen Ahmed', 15, 35],
      ['Aftab Iqbal', 3, 35],
      ['Raz Shafi', 7, 34],
      ['Jabar Mughal', 12, 34],
      ['Sabar Riaz', 20, 33],
      ['Waseem Goldenboy', 12, 31],
      ['Tariq Javaid', 19, 28],
      ['Mansoor M', 12, 27],
      ['Basharat Ali', 12, 27],
      ['Shazad Hussain', 16, 24],
      ['Haaris Ahmed', 8, 20],
      ['Sid Amin', 12, 18],
    ]},
  ]
};
