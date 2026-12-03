// 3 Dec 2026 (late morning): common question "is this value in the column/list?".
const fs = require('fs');
const d = JSON.parse(fs.readFileSync('data.json', 'utf8'));
const Q = 'Lookup: how do I check if a value is in a column or list (1 or 2 criteria)?';
if (!d.faq.some(f => f.q === Q)) d.faq.push({ app: 'x', q: Q, a: [
  'TRUE or FALSE: =COUNTIF(B:B, A2)>0 shows TRUE if the value in A2 appears anywhere in column B',
  'A word instead: =IF(COUNTIF(B:B, A2)>0, "Found", "Missing")',
  'With 2 criteria (e.g. vendor AND invoice): =COUNTIFS(B:B, A2, C:C, D2)>0, or =IF(COUNTIFS(B:B, A2, C:C, D2)>0, "Found", "Missing"). Add more pairs for more criteria',
  'Bring back the matching item: =XLOOKUP(A2, B:B, B:B, "Missing")',
  'To see them at a glance: Home › Conditional Formatting › New Rule › Use a formula, with =COUNTIF($B:$B, A2)=0 to colour the missing ones'
], tip: 'COUNTIF works in every Excel version; XLOOKUP needs Excel 2021 or Microsoft 365. Extra spaces or numbers stored as text can make a real match look missing.' });
const g = ['exist', 'exists', 'in the list', 'in the column', 'is in', 'found', 'missing'];
if (!d.synonyms.some(s => s[0] === g[0])) d.synonyms.push(g);
const many = d.synonyms.find(s => s[0] === 'more than one');
if (many) ['2', 'two'].forEach(w => { if (!many.includes(w)) many.push(w); });
fs.writeFileSync('data.json', JSON.stringify(d, null, 1));
console.log('ok', d.faq.length, 'faq');
