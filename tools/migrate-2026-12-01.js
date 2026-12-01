// Round 2 (1 Dec 2026): adds learning fields to existing cards. Never overwrites an existing value.
// New optional card fields:
//   tryit/result  practice task and what success looks like (added only where missing)
//   mins          approximate practice time in minutes (shown as Quick try / Practice / Guided exercise / Longer practice)
//   mistakes      1–3 extra common mistakes (the card's "watch" stays the first one)
//   next          1–2 existing card IDs to learn next
//   check         [question, answer] one optional quick check
//   verified      date the card's fast-changing facts were checked against an official page (with src)
// Run: node tools/migrate-2026-12-01.js
const fs = require('fs');
const d = JSON.parse(fs.readFileSync('data.json', 'utf8'));
const T = '2026-12-01';
const L = {
 'EXCEL-001': {mins:5, next:['EXCEL-008','EXCEL-020'],
   mistakes:['A row typed below a blank row does not join the Table. Type straight under the last row.','Formulas that point to A2:A100 stop at row 100. Use the column name, e.g. tblAP[Amount], so new rows are included.'],
   check:['Why is a Table better than a fixed range like A1:E100 for a monthly AP list?','A Table grows when you add rows, so formulas, PivotTables and Power Query that use it pick up next month\'s rows without you changing any ranges.']},
 'EXCEL-008': {mins:10, next:['EXCEL-009','EXCEL-020'],
   mistakes:['Amounts exported as text add up to 0. Test with =ISNUMBER(cell) and convert them (Data › Text to Columns › Finish).','The sum range and every criteria range must be the same size, or you get #VALUE!.','Copying the formula across shifts the ranges unless you lock them with $ or use Table column names.'],
   check:['Your SUMIFS total is lower than the total you get by filtering the same rows. What is the most likely cause?','Some amounts or criteria values are stored as text or have extra spaces, so those rows don\'t match. Convert them to numbers or TRIM them.']},
 'EXCEL-009': {mins:10, next:['EXCEL-010','PQ-003'],
   mistakes:['Codes don\'t match because of leading or trailing spaces, or because one column holds numbers stored as text. Use TRIM, or convert both columns to the same type.','Lookup and return ranges of different sizes give #VALUE!. Select whole Table columns.','Sent to someone on Excel 2019 or older, the formula shows #NAME?. Check the Sharing & old versions tab first.'],
   check:['Why give XLOOKUP a fourth argument such as "Not found"?','Without it, missing codes show #N/A. With it, you see a clear message you can filter and follow up, and totals are not broken by errors.']},
 'EXCEL-010': {next:['EXCEL-009'], mistakes:['The INDEX range and the MATCH range must start on the same row, or every result is shifted by one row.']},
 'EXCEL-011': {mins:10, next:['EXCEL-008','PBI-002'],
   mistakes:['Dates imported as text give #VALUE!. If they are left-aligned, convert them (Data › Text to Columns, or Change Type with Locale in Power Query).','Using the calendar year puts January to March in the wrong fiscal year. Test one March and one April date.'],
   check:['With an April–March year, what does ="FY"&(YEAR(A2)-(MONTH(A2)<4)) show for 15 Feb 2027?','FY2026. February is before April, so 1 is taken off 2027.']},
 'EXCEL-012': {mins:5, next:['EXCEL-031']},
 'EXCEL-013': {mins:10, next:['EXCEL-009'],
   mistakes:['Wrapping every formula in IFERROR(…,0) hides broken links and typos, so totals look fine but are wrong.','SWITCH(A2,"1000",…) won\'t match 1000 stored as a number. Make the types the same.']},
 'EXCEL-014': {tryit:'List the open invoices for one vendor with FILTER, then make a sorted list of unique customers with =SORT(UNIQUE(…)).', result:'Two lists that spill down by themselves and change when the source Table changes.', mins:10, next:['EXCEL-017'],
   mistakes:['#SPILL! means a cell below or beside the formula is not empty. Clear it.','FILTER shows #CALC! when nothing matches. Add the third argument, e.g. "None".']},
 'EXCEL-017': {next:['EXCEL-018']},
 'EXCEL-015': {next:['EXCEL-016']},
 'EXCEL-020': {mins:10, next:['EXCEL-023','EXCEL-022'],
   mistakes:['New rows don\'t appear: the source isn\'t a Table, or the PivotTable wasn\'t refreshed. Make the source a Table and right-click › Refresh.','It shows Count of Amount instead of Sum: some cells in the Amount column are blank or text. Fix the data, or change Value Field Settings to Sum.','Dates group into years and quarters by themselves. Use a Month column, or right-click a date › Ungroup.'],
   check:['You added June rows to the source, but the PivotTable still shows May totals. What two things do you check?','That the source is a Table (or the range includes the new rows), and that you refreshed the PivotTable (right-click › Refresh).']},
 'EXCEL-023': {tryit:'Add a Company slicer and a Posting Date timeline to an expense PivotTable.', result:'Clicking a company or dragging the timeline filters the PivotTable straight away.', mins:5, next:['EXCEL-026']},
 'EXCEL-025': {mins:20, next:['PBI-001','PBI-003'],
   mistakes:['"Both columns contain duplicate values" when relating: the master table (e.g. customers) has the same code twice. Remove duplicates there first.','A field from an unrelated table shows the same total on every row: the relationship is missing or goes the wrong way.','Big models make the file large and slow to open. Load only the columns you need.'],
   check:['Why is the Data Model better than adding XLOOKUP columns to a 200,000-row sales sheet?','The tables stay separate and are linked once by a relationship, so the sales sheet needs no extra lookup columns and stays smaller and faster.']},
 'EXCEL-026': {mins:15, next:['EXCEL-023'], mistakes:['Costs above budget must reduce profit. Enter unfavourable variances as negative numbers, or the bridge goes the wrong way.']},
 'EXCEL-031': {mins:5},
 'EXCEL-040': {mins:5},
 'EXCEL-043': {next:['FLOW-009'], mistakes:['A recorded script uses fixed sheet names and ranges. It fails when a sheet is renamed or the data moves.']},
 'PQ-001': {mins:15, next:['PQ-012','PQ-008'],
   mistakes:['A new month\'s file doesn\'t appear: it was saved in a different folder, or its layout or sheet name is different.','Refresh fails with a "column not found" error: a column was renamed in one file. Fix the file, or the step that uses that column name.','Temporary files (names starting ~$) or a stray file in the folder get combined too. Keep the folder clean, or filter the Name column to the right file type.'],
   check:['Next month you drop a new file into the folder. What do you click to include it?','Data › Refresh All. The query reads every file in the folder again, so the new month is added without changing any steps.']},
 'PQ-002': {tryit:'Take a budget sheet with the months April to March across the columns and unpivot it into Account, Month and Amount.', result:'A long table with one row per account per month, ready for a PivotTable or Power BI.', mins:10, next:['PBI-001'],
   mistakes:['Choosing Unpivot Columns on the month columns fixes those months in the query; new month columns are ignored. Select the columns to keep and use Unpivot Other Columns.','A "Full year" total column gets unpivoted as if it were a month. Remove it first.']},
 'PQ-003': {mins:15, next:['PQ-009','PQ-004'],
   mistakes:['Good matches fail because of extra spaces or text-versus-number keys. Trim and set the same data type on both sides first.','Duplicate keys in the second table multiply your rows after you expand. Remove duplicates in that table first.','Matching on Amount alone pairs the wrong lines when two items have the same amount. Add Date or Reference to the match.'],
   check:['What does a Left Anti join return?','Rows from the first table that have no match in the second table, for example bank lines that are not yet in the cash book.']},
 'PQ-004': {mins:10, next:['PQ-001'], mistakes:['Appending one query per monthly file means editing the query every month. For repeating files with the same layout, use From Folder.']},
 'PQ-005': {mins:5},
 'PQ-006': {mins:10, next:['PQ-002'],
   mistakes:['Fill Down only fills null cells. If the blank cells hold empty text, use Replace Values to change them to null first.','Renaming a column after later steps use it breaks those steps with a "column not found" error. Rename early, or fix the later step.']},
 'PQ-008': {next:['PQ-011']},
 'PQ-010': {tryit:'Open a GL export in Power Query, turn on Column quality, distribution and profile, and set profiling to the entire data set.', result:'Each column shows its Valid, Error and Empty percentages, so you can see which columns need cleaning before you load.', mins:5, next:['PQ-006']},
 'PQ-012': {mins:5, next:['PQ-008'], mistakes:['Refresh fails after a source file is moved or renamed. Update the path in the Source step, or use a parameter for it.']},
 'PBI-001': {mins:20, next:['PBI-002','PBI-003'],
   mistakes:['The same total repeats on every row: the visual uses a field from a table with no relationship to the facts.','Duplicate keys in a dimension (e.g. one customer code twice) force a many-to-many relationship and can give wrong totals. Remove duplicates in Power Query first.','Two-way (Both) filter direction can give confusing or ambiguous results. Keep Single unless you know why you need Both.'],
   check:['Which table belongs on the "one" side of the relationship: Customer or Sales?','Customer. Each customer appears once (one) and can have many sales lines (many).']},
 'PBI-002': {tryit:'Create a Date table from 1 April 2024 to 31 March 2027 with FY and fiscal period columns, mark it as a date table and relate it to your sales date.', result:'Visuals grouped by FY show April–March years, and slicing by fiscal period works on every sales visual.', mins:15, next:['PBI-004'],
   mistakes:['The Date table doesn\'t cover every date in your data, so some sales disappear from visuals. Start and end it on full fiscal years that cover all your data.']},
 'PBI-003': {mins:20, next:['PBI-004','PBI-008'],
   mistakes:['Using New column instead of New measure for totals adds a value to every row and makes the file bigger. Use New measure for totals and ratios.','Dividing with / gives an error when the budget is 0. Use DIVIDE().','A matrix total that looks wrong usually means the filter context isn\'t what you expect. Test the measure in a simple table first.'],
   check:['Why write DIVIDE([Actual]-[Budget],[Budget]) instead of ([Actual]-[Budget])/[Budget]?','DIVIDE returns blank (or a value you choose) when the budget is zero, instead of an error.']},
 'PBI-004': {next:['PBI-005']},
 'PBI-008': {tryit:'Set a Company slicer to one company, save it as a bookmark, add a button that goes to that bookmark, and test it with Ctrl+click.', result:'Clicking the button brings back the saved view, including the slicer choice.', mins:10, next:['PBI-009']},
 'PBI-009': {next:['PBI-014']},
 'PBI-014': {next:['PBI-015']},
 'PBI-015': {next:['PBI-016']},
 'FLOW-001': {next:['FLOW-002','FLOW-003']},
 'FLOW-002': {mins:15, next:['FLOW-010','FLOW-011'],
   mistakes:['Signature logos (logo.png) get saved too. Add a Condition so only attachments whose name ends with .pdf are saved.','The flow works for you but fails for others: it runs with the owner\'s connections, permissions and licence. Save to a shared folder and add a co-owner.','Two attachments with the same name clash. Add the date and time to the file name.'],
   check:['The flow saved logo.png from every email. How do you stop that?','Add a Condition inside Apply to each so only attachments whose name ends with .pdf are saved.']},
 'FLOW-003': {tryit:'Make a scheduled flow that emails you a month-end reminder on the 25th of every month at 9:00 am in your own time zone.', result:'Test › Manually sends you the email straight away; after that it runs by itself each month on the 25th at 9:00.', mins:10},
 'FLOW-004': {mins:20, next:['FLOW-010'],
   mistakes:['The approver gets nothing: check the approver\'s email address and the flow\'s run history.','The Condition never matches: for Approve/Reject approvals the Outcome is "Approve" or "Reject", not "Approved".']},
 'FLOW-005': {tryit:'Make a flow that adds each new response from a petty-cash request form to an Excel Table and emails the reviewer.', result:'A test response adds a row to the Table, and the reviewer gets an email with the answers.', mins:15, next:['FLOW-006'],
   mistakes:['Fields come out empty: Get response details points to a different form, or not to the Response Id from the trigger.','Add a row into a table fails: the Excel data isn\'t a formatted Table, or the file is somewhere the flow\'s connection can\'t reach.']},
 'FLOW-006': {next:['FLOW-007']},
 'FLOW-007': {next:['FLOW-010']},
 'FLOW-010': {mistakes:['A step set to run after "has failed" only won\'t run when the step before it timed out. Tick "has timed out" too.']},
 'FLOW-011': {next:['FLOW-002']},
 'OUTLOOK-001': {mins:5, next:['OUTLOOK-002','FLOW-002'], mistakes:['Emails already in your Inbox don\'t move: rules act on new mail unless you use Run Rules Now.']},
 'OUTLOOK-002': {next:['OUTLOOK-001']},
 'WORD-001': {next:['WORD-002']},
 'WORD-003': {next:['WORD-008']},
 'PPT-001': {next:['PPT-002']},
 'SP-001': {mins:5, next:['SP-002']},
 'SP-002': {tryit:'Share a reconciliation file with one colleague using Specific people and Can view, then check who has access.', result:'Only that colleague can open the link, and Manage access lists them with view rights.', mins:5, next:['SP-006']},
 'LISTS-001': {mins:10, next:['LISTS-003','FLOW-004']},
 'LISTS-002': {next:['LISTS-003']},
 'PLANNER-001': {mins:10, next:['PLANNER-004']},
 'COPILOT-001': {tryit:'Find the label under your name on the microsoft365.com home page and set "My Copilot level" on this site to match.', result:'Cards above your level are marked, so you can see which Copilot features you can really use.', mins:5, next:['COPILOT-002'],
   mistakes:['Seeing a Copilot button in Word or Excel doesn\'t prove you have Premium. Check the label under your name.','A feature being visible doesn\'t mean your organisation allows it. IT settings can still turn it off.']},
 'COPILOT-002': {tryit:'Upload a sample, non-confidential expense list to Copilot Chat and ask for the five largest items and the total.', result:'A short answer with five items and a total. Check the total against the file before you use it.', mins:10, next:['COPILOT-018'],
   mistakes:['Asking about your emails or meetings: Basic can\'t see them. It only reads files you upload.','Uploading confidential data when your company AI policy says no.']},
 'COPILOT-018': {next:['COPILOT-019']},
 'COPILOT-019': {tryit:'On a copy of an AR list, ask Copilot to add a days-overdue column, then check the formula on three rows yourself.', result:'A new column with a formula you can read, and your three hand checks match.', mins:10, next:['COPILOT-020']},
 'COPILOT-020': {next:['COPILOT-003']},
 'COPILOT-003': {next:['COPILOT-011']}
};
// Fast-changing cards checked against official pages today (1 Dec 2026).
const SRC_NEW = {
 'PBI-014': [['Licenses and subscriptions for business users (Microsoft Learn)','https://learn.microsoft.com/en-us/power-bi/fundamentals/end-user-license']],
 'PBI-015': [['Configure scheduled refresh (Microsoft Learn)','https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-scheduled-refresh']],
 'FLOW-001': [['Power Automate licensing FAQ (Microsoft Learn)','https://learn.microsoft.com/en-us/power-platform/admin/power-automate-licensing/faqs'],['Types of Power Automate licenses (Microsoft Learn)','https://learn.microsoft.com/en-us/power-platform/admin/power-automate-licensing/types']]
};
// Cards whose sources were added (and so checked) on an earlier date, from the site's edit history.
const VER_OLD = {'EXCEL-021':'2026-11-22','COPILOT-001':'2026-11-22','COPILOT-007':'2026-11-22','COPILOT-009':'2026-11-22','COPILOT-010':'2026-11-22','COPILOT-016':'2026-11-22','COPILOT-017':'2026-11-22','COPILOT-018':'2026-11-22','COPILOT-019':'2026-11-22','COPILOT-020':'2026-11-22','COPILOT-021':'2026-11-22','COPILOT-022':'2026-11-22','COPILOT-023':'2026-11-22','COPILOT-024':'2026-11-22','COPILOT-025':'2026-11-22','COPILOT-026':'2026-11-22','COPILOT-014':'2026-11-27','COPILOT-027':'2026-11-27','COPILOT-028':'2026-11-27','COPILOT-029':'2026-11-27'};
const byId = Object.fromEntries(d.features.map(f => [f.id, f]));
const get = k => { const f = byId['FEAT-' + k]; if (!f) throw new Error('No card FEAT-' + k); return f; };
let n = 0;
for (const [k, add] of Object.entries(L)) {
  const f = get(k); let changed = false;
  for (const [field, v0] of Object.entries(add)) {
    const v = field === 'next' ? v0.map(x => { get(x); if ('FEAT-' + x === f.id) throw new Error('self next ' + k); return 'FEAT-' + x; }) : v0;
    if (f[field] === undefined) { f[field] = v; changed = true; }
  }
  if (changed && (add.tryit || add.mistakes || add.check)) { f.updated = T; n++; }
}
for (const [k, src] of Object.entries(SRC_NEW)) {
  const f = get(k); f.src = f.src || [];
  src.forEach(s => { if (!f.src.some(x => x[1] === s[1])) f.src.push(s); });
  f.verified = T;
}
for (const [k, dt] of Object.entries(VER_OLD)) { const f = get(k); if (!f.src) throw new Error('no src ' + k); if (!f.verified) f.verified = dt; }
// Correction found while verifying (Microsoft Learn: free users can view only on F64 or larger / P capacity).
const p14 = get('PBI-014');
if (p14.licence === 'Pro for you and for every viewer, unless the workspace is on Fabric/Premium capacity.') {
  p14.licence = 'Pro for you and for every viewer, unless the workspace is on Fabric F64 or larger (or Premium P) capacity. Smaller F capacities still need Pro for every viewer.';
  p14.updated = T;
}
// Add the new official pages to the site's source list.
Object.values(SRC_NEW).flat().forEach(s => { if (!d.sources.some(x => x[1] === s[1])) d.sources.push(s); });
fs.writeFileSync('data.json', JSON.stringify(d, null, 1));
console.log('learning content added to', n, 'cards;', Object.keys(L).length, 'cards touched;', d.features.filter(f => f.verified).length, 'cards with Last verified');
