// 4 Dec 2026 (fifth round): every Excel function on the Excel formulas page, grouped by what you want to do,
// like the DAX formulas page (asked by KieraKama). xlfns.json is a new file. This script only adds:
//  - data.json: the change-log item and the Microsoft pages the function list was checked against
// Nothing existing changes. Safe to run twice. Run from anywhere: node tools/migrate-2026-12-04e.js
const fs = require('fs');
const path = require('path');
process.chdir(path.join(__dirname, '..'));

const xf = JSON.parse(fs.readFileSync('xlfns.json', 'utf8'));
const d = JSON.parse(fs.readFileSync('data.json', 'utf8'));
const DAY = '2026-12-04';
let ch = d.changes.find(c => c.date === DAY);
if (!ch) { ch = { date: DAY, items: [] }; d.changes.unshift(ch); }
[`Excel formulas: every Excel function (${xf.fns.length}) is now on the page, grouped by what you want to do (for example "Look up a value", "Working days and times", "Loans, savings and interest"), with an All A–Z list and a search. Tap a function to see what it does, how to write it, an example to copy and what it gives; the most used ones are marked ★, and anything your Excel version can't use is faded. The old → new list and the new functions are still on the page, further down. Checked against Microsoft's Excel functions list on 4 Dec 2026.`]
  .forEach(x => { if (!ch.items.includes(x)) ch.items.push(x); });
[['Excel functions (alphabetical) (Microsoft Support)', 'https://support.microsoft.com/en-us/office/excel-functions-alphabetical-b3944572-255d-4efb-bb96-c6d90033e188'],
 ['Excel functions (by category) (Microsoft Support)', 'https://support.microsoft.com/en-us/office/excel-functions-by-category-5f91f4e9-7b42-46d2-9bd1-63f26a86c0eb'],
 ['Data types and dot functions in Excel (Microsoft Support)', 'https://support.microsoft.com/excel/data-types-dot-functions']]
  .forEach(x => { if (!d.sources.some(y => y[1] === x[1] || y[1] === x[1].replace(/^https:\/\//, ''))) d.sources.push(x); });
fs.writeFileSync('data.json', JSON.stringify(d, null, 1));
console.log('ok: change log', DAY, '|', ch.items.length, 'items |', d.sources.length, 'sources');
