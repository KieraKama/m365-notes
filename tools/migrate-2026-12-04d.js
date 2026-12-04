// 4 Dec 2026 (fourth round): new Copilot prompts page (asked by KieraKama), made from her Copilot Prompt Library
// (drafted with Microsoft 365 Copilot). prompts.json is a new file. This script only adds:
//  - handbook.json: a "see" link to the Copilot prompts page on four Copilot chapters (shown under the chapter intro)
//  - data.json: the change-log item and the Microsoft pages checked for the Basic / Premium notes
// Nothing existing changes. Safe to run twice. Run from anywhere: node tools/migrate-2026-12-04d.js
const fs = require('fs');
const path = require('path');
process.chdir(path.join(__dirname, '..'));

// ---------------------------------------------------------------- handbook.json
const SEE = ['prompts', 'Copilot prompts', 'ready prompts to fill in and copy'];
const WANT = { cp: ['Copilot at a glance', 'Write a good prompt', 'Cheat sheet'], cpp: ['What Premium adds'] };
const hb = JSON.parse(fs.readFileSync('handbook.json', 'utf8'));
let linked = 0;
Object.entries(WANT).forEach(([id, titles]) => {
  const s = hb.subjects.find(x => x.id === id);
  if (!s) { console.error('Not run: Handbook subject ' + id + ' not found'); process.exit(1); }
  titles.forEach(t => {
    const p = s.pages.find(x => x.t === t);
    if (!p) { console.error('Not run: chapter "' + t + '" not found in ' + id); process.exit(1); }
    if (!p.see) { p.see = SEE; linked++; }
  });
});
fs.writeFileSync('handbook.json', JSON.stringify(hb));

// ---------------------------------------------------------------- data.json (change log and sources)
const d = JSON.parse(fs.readFileSync('data.json', 'utf8'));
const DAY = '2026-12-04';
let ch = d.changes.find(c => c.date === DAY);
if (!ch) { ch = { date: DAY, items: [] }; d.changes.unshift(ch); }
['New page: Copilot prompts (More › Copilot prompts; also linked from the Copilot app page, the Copilot Handbook and the Copilot sharing session). 24 ready prompts from a Copilot Prompt Library made with Microsoft 365 Copilot, grouped by what you want to do, with a "Working with" filter (Excel, PowerPoint, Word or PDF, Email, Power BI, Power Automate, Images, Website). Fill in the boxes and Copy gives the finished prompt; some prompts have examples that fill the boxes for you, and two add-on lines can be ticked (a quality check, and ask for a better way). Each prompt says it works on Basic (free Copilot Chat) and what Premium adds, checked on Microsoft Support and Microsoft Learn on 4 Dec 2026.']
  .forEach(x => { if (!ch.items.includes(x)) ch.items.push(x); });
[['How Copilot Chat works with and without a Microsoft 365 Copilot license (Microsoft Support)', 'https://support.microsoft.com/en-us/copilot-microsoft365-chat'],
 ['Create content using Microsoft Copilot Chat (Microsoft Support)', 'https://support.microsoft.com/en-us/microsoft-365-copilot/create-content-using-microsoft-365-copilot-chat'],
 ['Get started with Create in the Microsoft Copilot app (Microsoft Support)', 'https://support.microsoft.com/en-us/microsoft-365-copilot/get-started-with-create-in-the-microsoft-365-copilot-app'],
 ['Get started with Word, Excel, and PowerPoint Agents (Microsoft Support)', 'https://support.microsoft.com/topic/76691f5e-bb19-4029-a34d-33a00e0a0c4f'],
 ['Microsoft Copilot Chat overview (Microsoft Learn)', 'https://learn.microsoft.com/en-us/copilot/overview']]
  .forEach(x => { if (!d.sources.some(y => y[1] === x[1] || y[1] === x[1].replace(/^https:\/\//, ''))) d.sources.push(x); });
fs.writeFileSync('data.json', JSON.stringify(d, null, 1));
console.log('ok: Handbook links added', linked, '| change log', DAY, '|', ch.items.length, 'items |', d.sources.length, 'sources');
