// Compares the current JSON files with a saved copy and reports anything that was removed or changed.
// Additions (new keys, new array items at the end, new items in lists) are allowed.
// Usage: node tools/check-integrity.js <folder-with-original-json>
const fs = require('fs');
const path = require('path');
const dir = process.argv[2];
if (!dir) { console.error('Usage: node tools/check-integrity.js <folder-with-original-json>'); process.exit(2); }
const files = ['data.json', 'handbook.json', 'ribbon.json', 'formulas.json', 'filetypes.json', 'dax.json', 'prompts.json', 'xlfns.json'];
// Paths whose change is intended and logged in data.json "changes".
const ALLOWED = [
  /^data\.json:\.?versions\[(8|17)\]\.(v2016|v2019|v2021|v2024|fails)$/, // Python in Excel, PowerPoint Zoom (logged 27 Nov 2026)
  /^data\.json:\.?features\[\d+\]\.updated$/,                          // card got new content (Try it) on 27 Nov 2026
  /^data\.json:\.?changes/,
  /^data\.json:\.?features\[102\]\.licence$/,
  /^data\.json:\.?features\[(21|22)\]\.steps\[\d+\]$/,                 // SUMIFS, XLOOKUP: beginner steps with sample cells; old steps kept in "further" (logged 1 Dec 2026)
  /^data\.json:\.?features\[(33|58|60|89|91)\]\.steps\[\d+\]$/,   // PivotTable, From Folder, Merge, relationships, measures: basic-first steps; old steps kept in "further" (logged 1 Dec 2026)
  /^data\.json:\.?features\[22\]\.mistakes\[2\]$/,                       // XLOOKUP: removed a duplicate of the card's own #NAME? warning (logged 1 Dec 2026)
  /^data\.json:\.?features\[(139|144)\]\.use$/,                         // Sharing link types, Retention labels: wording (logged 1 Dec 2026)                          // Workspaces & Apps: F64 correction, verified on Microsoft Learn (logged 1 Dec 2026)
  /^prompts\.json:\.?(version|credit|groups\[(1|3)\]\[2\])$/,                    // 10 Dec 2026: two new prompts; their groups' blurbs and the credit line name them
  /^dax\.json:\.?fns\[(35|224|268)\]\[5\]$/,                                   // example names made neutral: company, region, plant code (4 Dec 2026)
  /^data\.json:\.?features\[41\]\.use$/,                                       // example wording: raw material price (4 Dec 2026)
  /^handbook\.json:\.?subjects\[(0\]\.pages\[8|1\]\.pages\[5|2\]\.pages\[14|3\]\.pages\[6|4\]\.pages\[3|5\]\.pages\[2|6\]\.pages\[2|8\]\.pages\[8|11\]\.pages\[13)\]\.t$/ // "Interview Q&A" chapters renamed "What to know" (logged 4 Dec 2026)
];
const problems = [];
function walk(a, b, p) {
  if (a === null || typeof a !== 'object') {
    if (a !== b && !ALLOWED.some(r => r.test(p))) problems.push(`${p}: changed ${JSON.stringify(a).slice(0, 80)} -> ${JSON.stringify(b).slice(0, 80)}`);
    return;
  }
  if (b === null || typeof b !== 'object') { problems.push(`${p}: removed or replaced`); return; }
  if (Array.isArray(a)) {
    if (!Array.isArray(b)) { problems.push(`${p}: no longer a list`); return; }
    if (p.endsWith('changes')) { // history: every old entry must still be present, unchanged
      const old = a.map(x => JSON.stringify(x)), now = b.map(x => JSON.stringify(x));
      const todayOld = a.filter(x => !now.includes(JSON.stringify(x)));
      todayOld.forEach(x => { const m = b.find(y => y.date === x.date); if (!m || !x.items.every(i => m.items.includes(i))) problems.push(`${p}: history entry ${x.date} lost items`); });
      return;
    }
    a.forEach((x, i) => walk(x, b[i], `${p}[${i}]`));
    return;
  }
  for (const k of Object.keys(a)) {
    if (!(k in b)) { problems.push(`${p}.${k}: key removed`); continue; }
    walk(a[k], b[k], p ? `${p}.${k}` : k);
  }
}
for (const f of files) {
  if (!fs.existsSync(path.join(dir, f))) { console.log('(' + f + ' is new: nothing to compare)'); continue; }
  const a = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
  const b = JSON.parse(fs.readFileSync(f, 'utf8'));
  walk(a, b, f + ':');
}
const fixP = s => s.replace(':.', ':');
if (problems.length) { console.log('PROBLEMS (' + problems.length + '):\n' + problems.map(fixP).join('\n')); process.exit(1); }
console.log('Integrity OK: nothing removed or changed outside the allowed, logged changes.');
