// 1 Dec 2026 (afternoon): quality fixes from the Copilot review.
// - XLOOKUP and SUMIFS: beginner steps use real sample cells; the earlier, more advanced steps move to "further" (Go further). Nothing is lost.
// - Sharing link types: F&A use wording no longer suggests "HOD, view-only" is enough on its own.
// - Retention labels: adds that other records can have different periods.
// - Rules: one more common mistake (broad rules hide important emails).
const fs = require('fs');
const d = JSON.parse(fs.readFileSync('data.json', 'utf8'));
const T = '2026-12-01';
const get = id => { const f = d.features.find(x => x.id === id); if (!f) throw new Error(id); return f; };
function swapSteps(id, oldFirst, steps, further){
  const f = get(id);
  if (f.further) return;
  if (f.steps[0] !== oldFirst) throw new Error('steps changed already ' + id);
  f.further = f.steps.slice();   // keep every earlier step
  f.further = further(f.further);
  f.steps = steps; f.updated = T;
}
swapSteps('FEAT-EXCEL-009', '=XLOOKUP(lookup_value, lookup_array, return_array, "Not found")', [
  'On a sheet named Vendors, type Vendor Code in A1 and Vendor Name in B1, then a few rows below, e.g. V001 · ABC Supplies, V002 · Global Pack',
  'On your AP sheet, put the vendor codes in column A (from A2) and leave column B empty for the names',
  'Click B2 and type =XLOOKUP(A2, Vendors!$A$2:$A$50, Vendors!$B$2:$B$50, "Not found") then press Enter',
  'Double-click the small square at the bottom-right of B2 to copy the formula down',
  'Check: a code that is not on the Vendors sheet shows Not found instead of #N/A'
], old => [
  'Pattern: =XLOOKUP(lookup_value, lookup_array, return_array, "Not found")',
  old[1], old[2],
  'With Tables: =XLOOKUP([@Code], tblVendor[Code], tblVendor[Name], "Not found") grows with the table and needs no $ signs'
]);
swapSteps('FEAT-EXCEL-008', 'Pattern: =SUMIFS(sum_range, criteria_range1, criteria1, …)', [
  'Use an expense list with Cost Centre in column A, Month in column B and Amount in column C (rows 2 to 200)',
  'In F1 type a cost centre, e.g. CC100, and in G1 type a month exactly as it appears in column B, e.g. Apr',
  'In H1 type =SUMIFS($C$2:$C$200, $A$2:$A$200, F1, $B$2:$B$200, G1) and press Enter',
  'Check: filter the list on CC100 and Apr, select the Amount cells, and compare the Sum in the status bar with H1'
], old => old.concat(['COUNTIFS uses the same criteria pairs with no sum range: =COUNTIFS($A$2:$A$200, F1). AVERAGEIFS has the same shape as SUMIFS: =AVERAGEIFS($C$2:$C$200, $A$2:$A$200, F1)']));
const sp2 = get('FEAT-SP-002');
if (sp2.use === 'Share payroll schedule only with HOD, view-only.') { sp2.use = 'Share a payroll schedule only with the people authorised to see it: Specific people, view only, and block download where needed. Follow your company\'s sharing policy.'; sp2.updated = T; }
const sp7 = get('FEAT-SP-007');
if (sp7.use === 'Accounting records kept 7 years (Companies Act 2016).') { sp7.use = 'Accounting records kept 7 years (Companies Act 2016). Tax, payroll and contract records can have different periods, so follow your company\'s approved retention schedule.'; sp7.updated = T; }
const o1 = get('FEAT-OUTLOOK-001');
const add = 'A rule that is too broad (e.g. every email with "invoice" in the subject) can move urgent emails out of sight. Make conditions specific and check the target folder daily.';
if (!o1.mistakes.includes(add)) { o1.mistakes.push(add); o1.updated = T; }
fs.writeFileSync('data.json', JSON.stringify(d, null, 1));
console.log('done');
