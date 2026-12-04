// 4 Dec 2026 (second round): Handbook chapters "Interview Q&A" are renamed "What to know" (asked by KieraKama),
// plus the change log for this round (Book view centring, full screen, page sound, A4 Print / PDF, new DAX formulas page).
// Only the 9 chapter titles change; their questions and answers stay as they are. Everything else is additive.
// Safe to run twice. Run from anywhere: node tools/migrate-2026-12-04b.js
const fs = require('fs');
const path = require('path');
process.chdir(path.join(__dirname, '..'));

// ---------------------------------------------------------------- handbook.json
const hb = JSON.parse(fs.readFileSync('handbook.json', 'utf8'));
let renamed = 0;
hb.subjects.forEach(s => s.pages.forEach(p => { if (p.t === 'Interview Q&A') { p.t = 'What to know'; renamed++; } }));
fs.writeFileSync('handbook.json', JSON.stringify(hb));

// ---------------------------------------------------------------- data.json (change log)
const d = JSON.parse(fs.readFileSync('data.json', 'utf8'));
const DAY = '2026-12-04';
let ch = d.changes.find(c => c.date === DAY);
if (!ch) { ch = { date: DAY, items: [] }; d.changes.unshift(ch); }
[
  'Handbook: the "Interview Q&A" chapters are now called "What to know". The questions and answers are the same.',
  'Handbook Book view: on a PC the cover and the last page now sit in the middle of the screen, the whole book fits on the screen at 100% zoom (it scrolls into place when you open the Handbook), and a new Full screen button gives the book the whole screen (Esc to leave).',
  'Handbook Book view: a soft page-turn sound when you turn a page. Turn it off or on with the Sound button; your choice is remembered on this device.',
  'Handbook Print / PDF: now prints on A4, one book page per sheet, with no browser date or web address at the top and bottom. The cover lists the chapters with page numbers, and in a saved PDF the chapter names are links.',
  'New page: DAX formulas (More › DAX formulas, also linked from the Power BI and Power Automate notes). Every DAX function in Microsoft\'s DAX reference by group, each with what it does, the syntax and a Finance example; the most used ones are marked. Also: where you write DAX in Power BI, Finance measures to copy for an April–March year, using a DAX query in Power Automate (Run a query against a dataset), DAX query view and DAX user-defined functions. Checked on Microsoft Learn on 4 Dec 2026.'
].forEach(x => { if (!ch.items.includes(x)) ch.items.push(x); });
// sources checked for the new DAX formulas page (dax.json is a new file; these are listed with the site's other sources)
[['DAX function reference (Microsoft Learn)', 'https://learn.microsoft.com/en-us/dax/dax-function-reference'],
 ['New DAX functions (Microsoft Learn)', 'https://learn.microsoft.com/en-us/dax/new-dax-functions'],
 ['Using DAX user-defined functions (Microsoft Learn)', 'https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-user-defined-functions-overview'],
 ['Visual calculations overview (Microsoft Learn)', 'https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-visual-calculations-overview'],
 ['Datasets - Execute Queries REST API (Microsoft Learn)', 'https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/execute-queries']]
  .forEach(x => { if (!d.sources.some(y => y[1] === x[1])) d.sources.push(x); });
fs.writeFileSync('data.json', JSON.stringify(d, null, 1));
console.log('ok: renamed', renamed, 'chapter titles | change log', DAY, '|', ch.items.length, 'items');
