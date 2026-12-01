// 1 Dec 2026 (evening): "basic first, Go further later" for PivotTable, From Folder, Merge, relationships and measures.
// The beginner steps use a small worked example that matches the card's practice task and expected result.
// Every earlier step is kept in "further" (Go further), so nothing is lost.
const fs = require('fs');
const d = JSON.parse(fs.readFileSync('data.json', 'utf8'));
const T = '2026-12-01';
const get = id => { const f = d.features.find(x => x.id === id); if (!f) throw new Error(id); return f; };
function swap(id, oldFirst, steps, extra){
  const f = get(id); if (f.further) return;
  if (f.steps[0] !== oldFirst) throw new Error('steps changed already ' + id);
  f.further = f.steps.concat(extra || []); f.steps = steps; f.updated = T;
}
swap('FEAT-EXCEL-020', 'Click inside your Table › Insert › PivotTable › New Worksheet', [
  'Use an expense list with Cost Centre, Month and Amount columns. Click any cell in it and press Ctrl+T (tick My table has headers)',
  'Insert › PivotTable › choose New Worksheet › OK',
  'In the PivotTable Fields pane, drag Cost Centre to Rows, Month to Columns and Amount to Values',
  'Check the Values box says Sum of Amount. If it says Count of Amount, click it › Value Field Settings › Sum',
  'Check: the Grand Total equals the total of the Amount column (select the column and read Sum in the status bar)'
], ['Months sort A to Z when they are text (Apr, Aug, Dec…). Use a real date column and group it by Months, or add a month-number column to sort by']);
swap('FEAT-PQ-001', 'Put all monthly files (same layout) in one folder', [
  'Make a folder and save three monthly files with the same columns in it, e.g. Jan.xlsx, Feb.xlsx and Mar.xlsx. Keep nothing else in the folder',
  'In a new workbook: Data › Get Data › From File › From Folder › pick the folder › Open',
  'Click Combine › Combine & Transform Data, choose the sheet or table that holds the data › OK',
  'In Power Query, check that the Source.Name column shows all three file names, then Home › Close & Load',
  'Check: Data › Queries & Connections shows the rows loaded. It should equal the three files\' rows added together'
], ['Files the team shares: use Get Data › From File › From SharePoint Folder, so the query does not depend on your own PC']);
swap('FEAT-PQ-003', 'Merge Bank with System on Amount (plus Date or Reference)', [
  'Make the bank statement and the cash book each a Table (Ctrl+T). Name them Bank and Books (Table Design › Table Name)',
  'For each one: click inside it › Data › From Table/Range, then in Power Query Home › Close & Load To… › Only Create Connection',
  'Data › Get Data › Combine Queries › Merge. Top: Bank. Bottom: Books',
  'Click the Reference column in both tables, then Ctrl+click Amount in both (same order). Join Kind: Left Anti (rows only in first) › OK',
  'Remove the empty Books column that the merge adds, then Home › Close & Load',
  'Check: every line in the result is a bank line you cannot find in the cash book'
]);
swap('FEAT-PBI-001', 'Keep amounts (facts) separate from lists (dimensions) in Power Query', [
  'Get Data: load a Sales table (Date, CustomerCode, Amount) and a Customer table (CustomerCode, CustomerName, Group). Each customer must appear only once in Customer',
  'Open Model view (icons on the left side of Power BI Desktop)',
  'Drag CustomerCode from Customer onto CustomerCode in Sales. Do the same for your Date and Product tables',
  'Double-click the new line. Check Cardinality is One to many (1:*) or Many to one (*:1), depending on which table is listed first, and Cross filter direction is Single › OK',
  'In Report view, add a table visual with Customer Group and Sales Amount. Check the total matches the source file'
]);
swap('FEAT-PBI-003', 'Total Sales = SUM(Sales[Amount])', [
  'In Report view, click the Sales table in the Data pane, then Home › New measure',
  'In the formula bar type Total Sales = SUM(Sales[Amount]) and press Enter',
  'Add a Card visual and drag Total Sales into it. Check it equals the source total',
  'New measure again: Sales North = CALCULATE([Total Sales], Sales[Region] = "North")',
  'Add a table visual with Region, Total Sales and Sales North. Total Sales changes by region; Sales North shows the North total on every row'
]);
fs.writeFileSync('data.json', JSON.stringify(d, null, 1));
console.log('done');

// New card: Finance payment scams (business email compromise). Sources read on 1 Dec 2026.
(function(){
  const d2 = JSON.parse(fs.readFileSync('data.json', 'utf8'));
  if (d2.features.some(f => f.id === 'FEAT-SEC-006')) return;
  const SRC = [
    ['What is business email compromise (BEC)? (Microsoft Security)', 'https://www.microsoft.com/en-us/security/business/security-101/what-is-business-email-compromise-bec'],
    ['Protecting organizations from AI-assisted executive impersonation and invoice fraud (Microsoft Security blog, 10 Sep 2026)', 'https://www.microsoft.com/en-us/security/blog/2026/09/10/protecting-organizations-ai-assisted-executive-impersonation-invoice-fraud/'],
    ['Phishing and suspicious behavior in Outlook (Microsoft Support)', 'https://support.microsoft.com/en-us/outlook/mail/phishing-and-suspicious-behavior-in-outlook'],
    ['Protect your organizations against QR code phishing (Microsoft Defender for Office 365 blog)', 'https://techcommunity.microsoft.com/blog/microsoftdefenderforoffice365blog/protect-your-organizations-against-qr-code-phishing-with-defender-for-office-365/4007041']
  ];
  d2.features.push({
    id: 'FEAT-SEC-006', app: 'sec', name: 'Finance payment scams: red flags (BEC)', level: 'B', core: true,
    plain: 'Scammers pretend to be your boss, a supplier or a colleague and push Finance to pay into their bank account. Spotting the signs stops the payment.',
    what: 'Business email compromise (BEC): fake or hacked email accounts that ask for urgent payments, new bank details or invoice approvals. QR codes in emails are another trick to steal your sign-in.',
    use: 'AP payments, supplier bank-detail changes, and "urgent" payment requests that appear to come from management.',
    example: 'An email showing your CEO\'s name says "Pay this invoice today and keep it between us". The address behind the name is one letter different from the real one. Don\'t pay: check with the CEO another way and report the email.',
    watch: 'Replying to the same email is not a check. If the account was hacked, the scammer answers. Check through a channel you already trust.',
    version: 'All versions', minv: 'all',
    it: 'IT decides where reported emails go. No Report button in your Outlook? Ask IT how to report.',
    licence: '', oldVersion: '',
    where: 'Outlook › select the email › Report › Report phishing',
    steps: [
      'Stop when an email asks you to pay urgently, change bank details, keep it secret, or move the conversation to text or WhatsApp',
      'Look at the address behind the name: one letter different, or a name that doesn\'t match the address, is a warning sign',
      'Be wary of "forwarded" threads that show an approval: scammers fake them. Check the approval in your normal approval record',
      'Check the request through a channel you already trust, such as a phone number in your own records, and follow your company\'s payment approval steps',
      'Don\'t scan QR codes in emails that ask you to sign in, verify your account or sign a document',
      'Report it: select the email › Report › Report phishing, and tell your manager and IT',
      'If money has already gone, call your bank straight away to try to stop or recall the transfer'
    ],
    mistakes: [
      'Changing a supplier\'s bank details in the system from an email, or a letter attached to it, without an independent check.',
      'Trusting an email because it looks like part of a real thread. Fake threads can copy names, signatures and earlier messages.'
    ],
    check: ['A supplier emails new bank details for this month\'s payment. What do you do?', 'Don\'t update the details or pay yet. Call the supplier on a number you already have in your records (not one from the email), confirm the change, and follow your company\'s approval steps.'],
    next: ['FEAT-SEC-002', 'FEAT-SEC-001'],
    src: SRC, verified: '2026-12-01', updated: '2026-12-01'
  });
  const s2 = d2.features.find(f => f.id === 'FEAT-SEC-002'); if (!s2.next) s2.next = ['FEAT-SEC-006'];
  const g = d2.finance.groups.find(x => x[0] === 'Sharing safely & AI'); if (g && !g[1].includes('FEAT-SEC-006')) g[1].push('FEAT-SEC-006');
  SRC.forEach(s => { if (!d2.sources.some(x => x[1] === s[1])) d2.sources.push(s); });
  fs.writeFileSync('data.json', JSON.stringify(d2, null, 1));
  console.log('fraud card added');
})();
