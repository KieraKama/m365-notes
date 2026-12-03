// 3 Dec 2026: "more than one" lookups — a common question, two extra Go further lines on XLOOKUP, and search synonyms.
const fs = require('fs');
const d = JSON.parse(fs.readFileSync('data.json', 'utf8'));
const Q = 'XLOOKUP with more than one condition, match or column?';
if (!d.faq.some(f => f.q === Q)) d.faq.push({ app: 'x', q: Q, a: [
  'More than one condition: =XLOOKUP(1, (tblAP[Vendor]=F2)*(tblAP[Month]=G2), tblAP[Amount], "Not found"). Each (…=…) is one condition',
  'More than one match (every row, not just the first): =FILTER(tblAP[Invoice], tblAP[Vendor]=F2, "None")',
  'More than one column back: select the columns together as the return range, e.g. =XLOOKUP(F2, tblVendor[Code], tblVendor[[Name]:[Terms]]). The results spill across'
], tip: 'These need Excel 2021 or Microsoft 365. In older Excel, join the conditions in a helper column and use INDEX + MATCH.' });
const x = d.features.find(f => f.id === 'FEAT-EXCEL-009');
const add = [
  'More than one condition: =XLOOKUP(1, (Vendors!$A$2:$A$50=A2)*(Vendors!$C$2:$C$50=C2), Vendors!$B$2:$B$50, "Not found")',
  'More than one match: XLOOKUP returns only the first. Use FILTER to list every match, e.g. =FILTER(Vendors!$B$2:$B$50, Vendors!$A$2:$A$50=A2, "None")'
];
add.forEach(l => { if (!x.further.includes(l)) x.further.push(l); });
x.updated = '2026-12-03';
const groups = [['more than one','multiple','several','two or more','many'], ['criteria','criterion','condition','conditions']];
groups.forEach(g => { if (!d.synonyms.some(s => s[0] === g[0])) d.synonyms.push(g); });
fs.writeFileSync('data.json', JSON.stringify(d, null, 1));
console.log('ok', d.faq.length, 'faq');
(function(){
  const d2 = JSON.parse(fs.readFileSync('data.json', 'utf8'));
  const Q2 = 'How do I get all matches, not just the first?';
  if (!d2.faq.some(f => f.q === Q2)) d2.faq.push({ app: 'x', q: Q2, a: [
    'Use FILTER: =FILTER(tblAP[Invoice], tblAP[Vendor]=F2, "None") lists every matching row',
    'Two conditions: multiply them, e.g. =FILTER(tblAP[Invoice], (tblAP[Vendor]=F2)*(tblAP[Month]=G2), "None")',
    'Need a total, not a list? Use SUMIFS instead'
  ], tip: 'FILTER needs Excel 2021 or Microsoft 365. In older Excel, use a PivotTable or AutoFilter.' });
  fs.writeFileSync('data.json', JSON.stringify(d2, null, 1));
  console.log('ok', d2.faq.length, 'faq');
})();
