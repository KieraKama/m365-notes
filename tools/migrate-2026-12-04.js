// 4 Dec 2026: change log for the new Handbook layout (Book and Slides views, font choice, Print / PDF).
// The layout itself is in index.html and lib/page-flip.browser.js. No content in handbook.json changes.
// Additive only: adds one change-log entry. Safe to run twice. Run from anywhere: node tools/migrate-2026-12-04.js
const fs = require('fs');
const path = require('path');
process.chdir(path.join(__dirname, '..'));

const d = JSON.parse(fs.readFileSync('data.json', 'utf8'));
const DAY = '2026-12-04';
let ch = d.changes.find(c => c.date === DAY);
if (!ch) { ch = { date: DAY, items: [] }; d.changes.unshift(ch); }
[
  'New Handbook layout: read each subject as a Book (turn the pages, with a cover, contents and page numbers; two pages side by side on a wide screen) or as Slides (one idea per screen; swipe or use the ‹ › buttons). Quizzes and Q&A cards are tap to answer in both.',
  'Handbook font choice: Notes (handwriting style, the default), Comic (Comic Neue, a free lookalike of Comic Sans) or Plain. Print / PDF makes an A5 book of the subject with the quiz answers. Read ticks itself when you move on to the next chapter or answer all of a chapter\'s quiz questions. The apps panel and chapter list stay the same; no Handbook pages were changed or removed.'
].forEach(x => { if (!ch.items.includes(x)) ch.items.push(x); });

fs.writeFileSync('data.json', JSON.stringify(d, null, 1));
console.log('ok: change log', DAY, '|', ch.items.length, 'items');
