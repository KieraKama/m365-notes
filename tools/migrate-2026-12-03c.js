// 3 Dec 2026 (afternoon): new Handbook subject "Power Apps" (id ap), written in this site's own words with
// Finance examples and checked on Microsoft Learn on 3 Dec 2026. Also small additions to the Power Automate
// Handbook pages, one common question about the 500-row limit, sources and the change log.
// Additive only: new subject at the end, new rows/items/blocks at the end. Nothing existing is changed or removed.
// Safe to run twice. Run from anywhere: node tools/migrate-2026-12-03c.js
const fs = require('fs');
const path = require('path');
process.chdir(path.join(__dirname, '..'));
const B = 'Beginner', I = 'Intermediate', A = 'Advanced', R = 'Review';

// ---------------------------------------------------------------- handbook.json
const hb = JSON.parse(fs.readFileSync('handbook.json', 'utf8'));

const AP = {
  id: 'ap', app: 'p', name: 'Power Apps',
  about: 'Build simple phone and PC apps on your own data, then link them to Power Automate. Examples use a petty cash claim app, payment approvals and a year-end asset count. Checked on Microsoft Learn on 3 Dec 2026.',
  pages: [
    {
      t: 'Power Platform at a glance', tag: 'Basics',
      intro: 'Power Apps is one of six Power Platform tools. Each does one job; together they replace paper forms and long email chains.',
      blocks: [
        { k: 'table', h: 'The Power Platform family', w: 1, cols: ['Tool', 'Does', 'Finance example'], rows: [
          ['Power Apps', 'Screens where people type, pick and save', 'Petty cash claim app on the phone'],
          ['Power Automate', 'Steps that run by themselves', 'Ask the HOD to approve each new claim'],
          ['Power BI', 'Reports and dashboards', 'Claims by cost centre this month'],
          ['Copilot Studio', 'AI agents that answer and act', 'Answers "What is the meal limit?" from the claims policy'],
          ['Power Pages', 'Websites for people outside the company', 'Vendor portal to update bank details (an IT project)'],
          ['Dataverse', 'The Premium database behind them', 'Vendor master changes with roles and audit']
        ] },
        { k: 'flow', h: 'How they work together', w: 1, steps: [
          'Power Apps: staff submit a claim',
          'SharePoint list: the claim is saved',
          'Power Automate: HOD approves in Teams',
          'Power BI: claims report for management'
        ] },
        { k: 'table', h: 'Which one do I need?', cols: ['You need…', 'Use'], rows: [
          ['A form people fill in on phone or PC', 'Power Apps (Microsoft Forms if it is only a survey)'],
          ['Something to happen by itself', 'Power Automate'],
          ['Totals and trends to look at', 'Power BI'],
          ['Answers from documents, in a chat', 'Copilot Studio']
        ] },
        { k: 'list', h: 'Words you will hear', items: [
          'Maker: the person who builds the app or flow',
          'Connector: the link to a data source, e.g. SharePoint or Outlook',
          'Environment: a separate space for apps, flows and data (Default, Test, Production)',
          'Low-code: build with clicks and Excel-like formulas instead of programming',
          'Citizen developer: a business user who builds their own solutions'
        ] }
      ],
      key: 'Power Apps is where people enter data; Power Automate does the follow-up; Power BI shows the totals.',
      mistakes: [
        'Building an app when a Microsoft Form or a SharePoint list would do',
        'Starting to build before agreeing the process with the people who do it'
      ],
      tip: 'Power Platform in one line: low-code tools to build apps, automate steps, report and build AI agents, all sharing the same connectors and data.',
      quiz: [
        ['Staff should type claims on their phone. Which tool?', ['Power Apps', 'Power BI', 'Power Pages'], 0, 'Power Apps builds the screens people type into.'],
        ['Email the HOD automatically after a claim is saved?', ['Power Automate', 'Power Apps', 'Dataverse'], 0, 'Flows do the steps that follow.'],
        ['A website for vendors outside the company?', ['Power Pages', 'Power Apps', 'Teams'], 0, 'Power Pages is for outside users and needs IT.']
      ],
      diff: B,
      fa: 'Turn a paper or email request into an app with a proper record.'
    },
    {
      t: 'Canvas app or model-driven app?', tag: 'Choose',
      intro: 'There are two kinds of Power Apps. Canvas: you design every screen. Model-driven: Power Apps builds the screens from Dataverse tables.',
      blocks: [
        { k: 'table', h: 'Side by side', w: 1, cols: ['', 'Canvas app', 'Model-driven app'], rows: [
          ['You design', 'Every screen, like a PowerPoint slide', 'Tables, forms and views; the layout is automatic'],
          ['Data', 'SharePoint, Excel, Dataverse, SQL and other connectors', 'Dataverse only'],
          ['Best for', 'Simple phone or tablet apps: claims, checklists, asset counts', 'Bigger processes with many tables, roles and stages'],
          ['Licence', 'Standard connectors: most Microsoft 365 work plans. Premium connectors or Dataverse: Power Apps Premium', 'Power Apps Premium for every user'],
          ['Finance example', 'Petty cash claim with a receipt photo', 'Vendor onboarding with stages and audit history']
        ] },
        { k: 'text', h: 'What about Power Pages?', body: 'Websites for people outside the company (vendors, customers) are a separate product, Power Pages, with its own licence. Treat it as an IT project, not a personal app.' },
        { k: 'list', h: 'Where people use your app', items: [
          'In a browser, from the app link',
          'In Teams, added as an app or a tab',
          'On the phone, in the Power Apps mobile app (iOS and Android)',
          "As a SharePoint list's form (Integrate › Power Apps › Customize forms)"
        ] },
        { k: 'check', h: 'Ask before you build', items: [
          'Who will use it, and on phone or PC?',
          'Where will the data live? (a SharePoint list first)',
          'Does any connector carry a Premium label?',
          'Who looks after the app when you are away?',
          'Does IT allow apps in your environment?'
        ] }
      ],
      key: 'Most Finance apps start as a canvas app on a SharePoint list. Move to model-driven and Dataverse when you need many tables, roles and audit.',
      mistakes: [
        'Choosing Dataverse for a 5-person team app, then finding everyone needs a Premium licence',
        'Building a canvas app with 20 screens when a model-driven app would give the forms and views for free'
      ],
      tip: 'Canvas vs model-driven? Canvas: you control the layout and can use many data sources. Model-driven: built from Dataverse tables; the layout is generated and security comes from roles.',
      quiz: [
        ['Phone app for site staff to submit claims with a photo?', ['Canvas app', 'Model-driven app'], 0, 'Canvas apps are designed for phone screens and the camera.'],
        ['Model-driven apps use which data?', ['Dataverse', 'Excel', 'Any connector'], 0, 'They are built from Dataverse tables.'],
        ['Vendor website outside the company?', ['Power Pages', 'Canvas app'], 0, 'External sites are Power Pages, with their own licence.']
      ],
      diff: B, pre: ['Power Platform at a glance'],
      fa: 'Pick the right kind of app before you spend time building.'
    },
    {
      t: 'Your first app from a SharePoint list', tag: 'Build',
      intro: 'Make the list first, then let Power Apps build a working three-screen app from it.',
      blocks: [
        { k: 'table', h: 'Step 1: the list (Claims)', w: 1, cols: ['Column', 'Type', 'Why'], rows: [
          ['Title', 'Single line of text', 'What was bought, e.g. Taxi to bank'],
          ['Amount', 'Number, 2 decimal places', 'RM amount, so totals and limits work'],
          ['Claim date', 'Date and time (date only)', 'For the month-end cut-off'],
          ['Cost centre', 'Choice', 'Same spelling every time'],
          ['Status', 'Choice: Draft, Submitted, Approved, Rejected', 'For the approval flow later'],
          ['Receipt', 'Attachments', 'Photo of the receipt']
        ] },
        { k: 'flow', h: 'Step 2: build', w: 1, steps: [
          'make.powerapps.com › Create › Start with data',
          'Choose SharePoint, your site and the Claims list',
          'Power Apps builds Browse, Detail and Edit screens',
          'Press F5 to try it',
          'Save › Publish › Share'
        ], note: 'Shortcut from the list itself: Integrate › Power Apps › Create an app. Studio changes often, so menu names may differ slightly.' },
        { k: 'table', h: 'The three screens you get', cols: ['Screen', 'Shows', 'Main control'], rows: [
          ['Browse', 'All claims, with search and sort', 'Gallery'],
          ['Detail', 'One claim, read only', 'Display form'],
          ['Edit', 'Add or change a claim, with a Save tick', 'Edit form']
        ] },
        { k: 'check', h: 'Before you share', items: [
          'Rename the app and the screens (scrBrowse, scrDetail, scrEdit)',
          "Hide fields staff shouldn't edit, e.g. Status",
          'Test on your phone in the Power Apps mobile app',
          'Publish, then share the app AND give the same people access to the list'
        ] }
      ],
      key: 'Good columns first, app second. The column types in the list decide how easy the app is.',
      mistakes: [
        'Amount as a text column: totals and checks like > 500 do not work',
        'Sharing the app but not the list, so colleagues get an access error'
      ],
      tip: 'Explain an app you built: who uses it, where the data lives, and what happens after Submit.',
      quiz: [
        ['Which column type for the RM amount?', ['Number', 'Single line of text'], 0, 'Numbers can be totalled and compared.'],
        ['Which control lists all the claims?', ['Gallery', 'Edit form', 'Label'], 0, 'A gallery shows many records.'],
        ['A colleague gets an access error when opening the app?', ['Check their access to the list', 'Rename the app'], 0, 'They need the app AND the data.']
      ],
      diff: B, pre: ['Canvas app or model-driven app?'],
      fa: 'A petty cash claim app in under an hour.',
      ex: {
        steps: [
          'Create a list called Claims with Title, Amount (Number) and Claim date (Date)',
          'make.powerapps.com › Create › Start with data › pick the list',
          'Press F5, add one claim, then close the preview',
          'Save and publish'
        ],
        result: 'The new claim shows in the app and as a new item in the SharePoint list.'
      }
    },
    {
      t: 'Where the data lives', tag: 'Data',
      intro: 'Every app reads and saves data through a connector. Choose the data source before you build; changing it later means rebuilding.',
      blocks: [
        { k: 'table', h: 'Common data sources', w: 1, cols: ['Source', 'Good for', 'Watch out'], rows: [
          ['SharePoint list', 'Team apps; included with Microsoft 365', 'Plan for delegation once the list passes 500 to 2,000 items'],
          ['Excel table in OneDrive or SharePoint', 'A quick prototype', 'Not for many users at once; no delegation; the file must not move'],
          ['Dataverse', 'Related tables, roles, audit, large data', 'Power Apps Premium for every user'],
          ['SQL Server', 'Large data IT already looks after', 'Premium connector; IT manages it'],
          ['Office 365 Users, Outlook', 'Names, managers, sending email', 'Standard; check what IT allows']
        ] },
        { k: 'table', h: 'Standard or Premium connector?', cols: ['Type', 'Examples', 'Licence'], rows: [
          ['Standard', 'SharePoint, Outlook, Teams, Excel Online, OneDrive, Office 365 Users, Approvals', 'Most Microsoft 365 work plans'],
          ['Premium', 'Dataverse, SQL Server, HTTP, SAP, Salesforce, custom connectors', 'Power Apps Premium for every user of the app']
        ], note: 'One premium connector makes the whole app premium. Look for the Premium label before you add it.' },
        { k: 'check', h: 'Good data design', items: [
          'One list or table per thing: Claims, Staff, Cost centres',
          'Right column types: Number for money, Date for dates, Choice for status',
          "Use the built-in ID as the unique key; don't number rows by hand",
          'Once a list is big, index the columns you filter on (List settings › Indexed columns)',
          'Keep version history on, so you can see who changed what'
        ] },
        { k: 'text', h: 'Data policies', body: "IT can sort connectors into groups with data policies (also called DLP policies). Connectors from different groups can't be used in the same app or flow, so a blocked connector is not a bug: ask IT." }
      ],
      key: 'Start with a SharePoint list. Move to Dataverse when you need linked tables, roles or very large data.',
      mistakes: [
        'Building on an Excel file in your own OneDrive: the app breaks when the file moves or you leave',
        'Adding a premium connector late, so every user suddenly needs a Premium licence'
      ],
      tip: 'Standard vs premium? Standard connectors come with Microsoft 365; premium ones (Dataverse, SQL, HTTP) need Power Apps Premium for every user.',
      quiz: [
        ['Team claim app for 15 people with no Premium licences?', ['SharePoint list', 'Dataverse', 'SQL Server'], 0, 'SharePoint is a standard connector.'],
        ['Which connector is premium?', ['SQL Server', 'SharePoint', 'Outlook'], 0, 'SQL Server needs Premium.'],
        ['Store the RM amount as…', ['Number', 'Text'], 0, 'So totals and limits work.']
      ],
      diff: B, pre: ['Your first app from a SharePoint list'],
      fa: 'Pick a data source that IT and audit are happy with.'
    },
    {
      t: 'Dataverse basics', tag: 'Data',
      intro: 'Dataverse is the Premium database behind Power Platform: tables like Excel sheets, but with links, rules and security built in.',
      blocks: [
        { k: 'table', h: 'Words to know', w: 1, cols: ['Term', 'Means', 'Finance example'], rows: [
          ['Table', 'A set of records', 'Vendors, Change requests'],
          ['Column', 'One field with a data type', 'Bank account (text), Effective date (date)'],
          ['Row', 'One record', 'Request VCR-0042'],
          ['Relationship', 'A link between tables', 'One vendor → many change requests'],
          ['Choice', 'A fixed list of options', 'Draft / Checked / Approved'],
          ['Business rule', 'A rule set up with clicks, no formula', 'Bank account becomes required when the change type is Bank details'],
          ['Security role', 'Who can read, create, edit or delete', 'AP clerk creates; Finance Manager approves']
        ] },
        { k: 'table', h: 'SharePoint list or Dataverse?', w: 1, cols: ['', 'SharePoint list', 'Dataverse'], rows: [
          ['Licence', 'Included with Microsoft 365', 'Power Apps Premium'],
          ['Links between data', 'Simple lookup columns', 'Full relationships'],
          ['Security', 'List and item permissions', 'Roles, down to row and column'],
          ['Size', 'Small to medium team data', 'Large, company-wide data'],
          ['Audit', 'Version history', 'Auditing of who changed which field']
        ] },
        { k: 'list', h: 'Good to know', items: [
          'Model-driven apps and business process flows need Dataverse',
          'Tables live in an environment; IT decides who can create them',
          'Dataverse for Teams is retiring: no new ones from 15 Nov 2026, and ones not upgraded are suspended from 15 Sep 2027'
        ] }
      ],
      key: 'Dataverse earns its Premium licence when you need linked tables, a role for each person, or an audit of every field.',
      mistakes: [
        'Moving to Dataverse without budgeting a Premium licence for every user',
        "Status as free text instead of a Choice, so reports show 'Approved', 'approved' and 'Aprroved'"
      ],
      tip: 'Why Dataverse over SharePoint? Relationships, role-based security down to row and column, field-level auditing, and better delegation for large data.',
      quiz: [
        ['One vendor has many change requests. That is a…', ['Relationship', 'Choice', 'Business rule'], 0, 'Relationships link tables.'],
        ['AP clerk can create but not approve. Set this with…', ['A security role', 'A column type'], 0, 'Roles decide who can do what.'],
        ['Dataverse needs…', ['Power Apps Premium', 'Nothing extra'], 0, 'It is a premium data source.']
      ],
      diff: I, pre: ['Where the data lives'],
      fa: 'Bigger Finance processes with roles and audit, e.g. vendor master changes.'
    },
    {
      t: 'Controls & screens', tag: 'Build',
      intro: 'Screens hold controls. Each control has properties, and each property is a formula.',
      blocks: [
        { k: 'table', h: 'Controls you will use most', w: 1, cols: ['Control', 'Use it for', 'Claim app example'], rows: [
          ['Label', 'Show text', 'Total: RM 1,234.50'],
          ['Text input', 'Typing', 'Description, amount'],
          ['Drop-down / Combo box', 'Pick from a list', 'Cost centre'],
          ['Date picker', 'Pick a date', 'Claim date'],
          ['Toggle / Checkbox', 'Yes or no', 'Has receipt?'],
          ['Button', 'Do something when tapped', 'Submit'],
          ['Gallery', 'A list of records', 'My claims this month'],
          ['Edit form / Display form', 'Add, edit or view one record', 'Claim details'],
          ['Camera / Add picture', 'Take or attach a photo', 'Receipt photo'],
          ['Barcode reader', 'Scan a code', 'Asset tag at the year-end count']
        ] },
        { k: 'table', h: 'Properties that matter', cols: ['Property', 'Decides', 'Example'], rows: [
          ['Items', 'What a gallery or drop-down shows', 'Filter(Claims, Status.Value = "Submitted")'],
          ['OnSelect', 'What happens on a tap', 'SubmitForm(frmClaim)'],
          ['Default / DefaultDate', 'The starting value', 'Today() for the claim date'],
          ['Visible', 'Show or hide', 'Show "Needs HOD approval" when the amount is over 500'],
          ['DisplayMode', 'Edit, view only or disabled', 'Lock Amount after Submit'],
          ['OnVisible', 'Runs when the screen opens', 'ResetForm(frmClaim)']
        ] },
        { k: 'code', h: 'Name every control', code: 'scrClaims       screen\ngalClaims       gallery\nfrmClaim        form\ntxtAmount       text input\ncmbCostCentre   combo box\ndteClaim        date picker\nbtnSubmit       button\nlblTotal        label' },
        { k: 'check', h: 'Easy on a phone', items: [
          'One job per screen',
          'Big buttons near the bottom',
          'Drop-downs instead of free text where you can',
          'Show the RM total before Submit'
        ] }
      ],
      key: 'Pick the control by the kind of answer: typing, picking, yes/no, a date or a photo.',
      mistakes: [
        'Leaving names like Button1 and TextInput7: formulas become hard to read',
        "Free-text cost centres instead of a drop-down: 'cc100', 'CC-100', '100'"
      ],
      tip: 'Rename controls as you add them. Interviewers like to hear that you follow a naming convention.',
      quiz: [
        ['A list of my claims?', ['Gallery', 'Label', 'Toggle'], 0, 'Galleries show many records.'],
        ['Which property runs when a button is tapped?', ['OnSelect', 'Items', 'Default'], 0, 'OnSelect = on tap.'],
        ['Lock a field after Submit?', ['DisplayMode', 'Visible', 'Items'], 0, 'Set it to DisplayMode.View or DisplayMode.Disabled.']
      ],
      diff: B, pre: ['Your first app from a SharePoint list'],
      fa: 'Know which control to use for each field on a claim form.'
    },
    {
      t: 'Power Fx formulas', tag: 'Formulas',
      intro: "Power Fx is the formula language of Power Apps. If you know Excel's IF and SUM, you already know half of it.",
      blocks: [
        { k: 'table', h: 'Move around and save', w: 1, cols: ['Formula', 'Does'], rows: [
          ['Navigate(scrEdit, ScreenTransition.Fade)', 'Go to another screen'],
          ['Back()', 'Return to the last screen'],
          ['NewForm(frmClaim)', 'Empty form for a new claim'],
          ['SubmitForm(frmClaim)', 'Save the form, with its checks'],
          ['ResetForm(frmClaim)', 'Clear what was typed'],
          ['Notify("Claim saved", NotificationType.Success)', 'Green message at the top']
        ] },
        { k: 'table', h: 'Work with data', w: 1, cols: ['Formula', 'Does'], rows: [
          ['Filter(Claims, Status.Value = "Submitted")', 'Rows that match (Status is a Choice column)'],
          ['Filter(Claims, StartsWith(Title, txtSearch.Text))', 'A search SharePoint can delegate'],
          ['LookUp(Staff, Email = User().Email)', 'The first matching row, e.g. my staff record'],
          ["Sort(Claims, 'Claim date', SortOrder.Descending)", 'Newest first'],
          ['Patch(Claims, Defaults(Claims), {Title: txtDesc.Text, Amount: Value(txtAmount.Text)})', 'Create a row without a form'],
          ['Patch(Claims, galClaims.Selected, {Status: {Value: "Approved"}})', 'Change one field'],
          ['Remove(Claims, galClaims.Selected)', 'Delete a row']
        ] },
        { k: 'code', h: 'Just like Excel', code: 'If(Value(txtAmount.Text) > 500, "Needs HOD approval", "OK")\nText(Value(txtAmount.Text), "#,##0.00")          → 1,234.50\nDateAdd(dteInvoice.SelectedDate, 30, TimeUnit.Days)  → due date\nText(Today(), "dd/mm/yyyy")\nUser().FullName & " - " & Text(Now(), "dd/mm/yyyy hh:mm")' },
        { k: 'list', h: 'Formula tips', items: [
          'A number from a text box: Value(txtAmount.Text)',
          'A SharePoint Choice column needs .Value: Status.Value',
          "Column names with spaces go in single quotes: 'Claim date'",
          'Text goes in double quotes; join text with &',
          'Explain this formula (Copilot, where available) describes a formula in plain words'
        ] }
      ],
      key: 'Power Fx reads like Excel: functions, commas and quotes. The difference is that formulas sit on control properties, not in cells.',
      mistakes: [
        'Comparing a Choice column with text without .Value',
        'Comparing a typed amount with a number without Value() first'
      ],
      tip: 'Patch vs SubmitForm? SubmitForm saves a whole form with its checks; Patch writes only the fields you name, with or without a form.',
      quiz: [
        ['Save a whole edit form?', ['SubmitForm(frmClaim)', 'Patch(frmClaim)', 'Back()'], 0, 'SubmitForm saves the form.'],
        ['Status is a SharePoint Choice column. Filter with…', ['Status.Value = "Submitted"', 'Status = "Submitted"'], 0, 'A Choice column is a record; compare its .Value.'],
        ["Turn '1500' typed in a box into a number?", ['Value(txtAmount.Text)', 'Text(txtAmount)'], 0, 'Value turns text into a number.']
      ],
      diff: I, pre: ['Controls & screens'],
      fa: 'Check claim amounts and save records without code.',
      ex: {
        steps: [
          'In your claim app, rename the amount box in the form to txtAmount',
          'Set the Submit button DisplayMode to If(Value(txtAmount.Text) > 0, DisplayMode.Edit, DisplayMode.Disabled)',
          'Add a label: Text = "Needs HOD approval", Visible = Value(txtAmount.Text) > 500',
          'Press F5 and type 600, then 50, then clear the box'
        ],
        result: 'At 600 the message shows, at 50 it hides, and with no amount the button is greyed out.'
      }
    },
    {
      t: 'Variables, collections & delegation', tag: 'Data',
      intro: 'Variables hold a value while the app runs. Delegation decides whether the data source or the phone does the filtering, and it is the most common reason apps miss rows.',
      blocks: [
        { k: 'table', h: 'Keep a value', w: 1, cols: ['Kind', 'Set it with', 'Lasts'], rows: [
          ['Global variable', 'Set(varCostCentre, cmbCostCentre.Selected.Value)', 'The whole app'],
          ['Context variable', 'UpdateContext({locShowHelp: true})', 'One screen'],
          ['Collection', 'ClearCollect(colLines, …) or Collect(colLines, …)', 'A small table in memory'],
          ['Named formula', 'App › Formulas: UserEmail = User().Email;', 'Always up to date; nothing to run at start']
        ] },
        { k: 'code', h: 'Collection: claim lines before Submit', code: 'ClearCollect(colLines, {Item: "Taxi to bank", Amount: 45})\nCollect(colLines, {Item: "Parking", Amount: 12.5})\nCountRows(colLines)     → 2\nSum(colLines, Amount)   → 57.5' },
        { k: 'text', h: 'Delegation in one minute', w: 1, body: "Delegable formula: SharePoint or Dataverse does the filtering and sends back only the matching rows. Not delegable: the app downloads only the first 500 rows (up to 2,000 in Settings › General › Data row limit) and works on those, so later rows are silently missed. Studio warns you with a blue underline and a yellow triangle." },
        { k: 'table', h: 'On a big SharePoint list', cols: ['Formula', 'Delegated?'], rows: [
          ['Filter(Claims, Amount > 500)', 'Yes'],
          ['Filter(Claims, StartsWith(Title, txtSearch.Text))', 'Yes'],
          ['Search(Claims, txtSearch.Text, Title)', 'No'],
          ['Filter(Claims, txtSearch.Text in Title)', 'No'],
          ['CountRows(Claims), Sum(Claims, Amount)', 'No'],
          ['ClearCollect(colAll, Claims)', 'No, and Studio does not warn you']
        ] },
        { k: 'check', h: 'Stay safe', items: [
          'Test with a copy of the list that has more than 2,000 rows',
          'While testing, set Data row limit to 1: any gallery showing one row is not delegated',
          'Use StartsWith instead of Search on SharePoint',
          'Filter first (by status, month or staff), then show the result',
          'Totals across a big list: Power BI or a flow, not the app',
          'A list that will always stay under 500 rows is safe even with the warning'
        ] }
      ],
      key: 'Delegable formula on a delegable source = every row. A delegation warning = only the first 500 rows (2,000 at most).',
      mistakes: [
        'Raising the row limit to 2,000 and ignoring the warning: the list will grow past it',
        'Totalling a big SharePoint list with Sum() inside the app'
      ],
      tip: 'What is delegation? The data source runs the query and returns only the matches. If it cannot, the app works on the first 500 to 2,000 rows only.',
      quiz: [
        ['A formula is not delegable and the list has 3,000 rows. With default settings, how many rows does the app look at?', ['500', '2,000', '3,000'], 0, '500 by default; 2,000 at most.'],
        ['A delegable search on a SharePoint list?', ['StartsWith', 'Search', 'in'], 0, 'Search and in are not delegated to SharePoint.'],
        ['A variable for one screen only?', ['UpdateContext', 'Set', 'ClearCollect'], 0, 'Context variables belong to one screen.']
      ],
      diff: I, pre: ['Power Fx formulas'],
      fa: 'Correct search results, even when the list grows past 2,000 claims.',
      ex: {
        steps: [
          'Open your claim app › Settings › General › Data row limit: set it to 1',
          'Press F5 and look at every gallery and drop-down',
          'Note any that now show only one row',
          'Set the limit back to 500 and fix those formulas'
        ],
        result: 'Every gallery still shows all its matching claims, so its formula is delegated.'
      }
    },
    {
      t: 'Run a flow from your app', tag: 'Apps + flows',
      intro: 'The app collects the data; a flow does the work after Submit, such as approvals, emails and PDFs. The flow can send a result back to the app.',
      blocks: [
        { k: 'flow', h: 'How it works', w: 1, steps: [
          'Button in the app (OnSelect)',
          'Flow starts: Power Apps (V2) trigger, with inputs',
          'Flow does the work: approval, email, PDF',
          'Respond to a Power App or flow: sends outputs back',
          'App shows the result'
        ] },
        { k: 'code', h: 'Call the flow (button OnSelect)', w: 1, code: 'Set(varReply, ClaimApproval.Run(galClaims.Selected.ID, txtNote.Text));\nNotify("Sent to " & varReply.approver, NotificationType.Success)' },
        { k: 'list', h: 'Good jobs for an app + flow', items: [
          'Claim submitted → HOD approves in Teams → status updated in the list',
          'Asset count finished → the variance list is emailed to Finance',
          'Payment request → PDF voucher saved to SharePoint, link returned to the app',
          'New vendor form → post in the AP channel in Teams'
        ] },
        { k: 'check', h: 'Get it right', items: [
          'Add the flow from the app: Power Automate (left rail) › Add flow',
          'Inputs arrive in the order you list them in the trigger',
          'Name outputs in lower case (e.g. approver); that is how the app sees them',
          'Changed the flow inputs or outputs? Remove and re-add the flow in the app, then save and publish',
          'Power Apps Premium covers premium connectors in flows that run as part of the app'
        ] }
      ],
      key: 'Keep the app light: it collects and shows. Put approvals, emails and file work in a flow.',
      mistakes: [
        'Changing the flow and forgetting to remove and re-add it in the app',
        'Doing the approval inside the app, so nothing happens once the user closes it'
      ],
      tip: 'How does an app talk to a flow? The flow starts with the Power Apps (V2) trigger, takes inputs and returns outputs with Respond to a Power App or flow; the app calls FlowName.Run(…).',
      quiz: [
        ['Trigger for a flow started from an app?', ['Power Apps (V2)', 'Recurrence', 'When a new email arrives'], 0, 'When Power Apps calls a flow (V2).'],
        ['Send a value back to the app?', ['Respond to a Power App or flow', 'Compose', 'Send an email'], 0, 'Its outputs become fields of the result.'],
        ['You added an input to the flow. In the app you…', ['Remove and re-add the flow', 'Do nothing'], 0, 'The app keeps the old details until you re-add it.']
      ],
      diff: I, pre: ['Power Fx formulas'],
      fa: 'Submit a claim in the app; the HOD approves it in Teams.',
      ex: {
        steps: [
          'In Studio: Power Automate (left rail) › Create new flow',
          'Give the Power Apps (V2) trigger a text input called note, then add Send an email (V2) to yourself with the note',
          'Add Respond to a Power App or flow with a text output called result = sent, and save',
          'On a button: Set(varReply, YourFlowName.Run("Test")); Notify(varReply.result)'
        ],
        result: 'You get the email, and the app shows "sent".'
      }
    },
    {
      t: "AI in Power Platform: what's current", tag: 'AI',
      intro: 'AI help in Power Apps and Power Automate changed a lot in late 2026. Here is what still works, what has retired, and what AI Builder needs.',
      blocks: [
        { k: 'table', h: 'Status on 3 Dec 2026', w: 1, cols: ['Feature', 'What it does', 'Status'], rows: [
          ['AI Builder', 'Ready-made AI in apps and flows: read invoices, receipts and text in images, or run your own prompt', 'Available. Premium, and uses Copilot Credits'],
          ['Copilot Studio', 'Build AI agents that answer from your files and take actions', 'Available. Licence: see the Copilot Studio card'],
          ['Copilot in Power Apps', 'Describe the tables you need; it drafts them and an app', 'Available where your region and IT allow'],
          ['Explain this formula', 'Explains a Power Fx formula in plain words', 'Still available'],
          ['Create a formula, Power Apps Ideas', 'Wrote Power Fx from plain words', 'Retiring after 11 Dec 2026'],
          ['Copilot in the Power Automate designer, Describe it to design it', 'Built or changed cloud flows from a description', 'Retired 30 Nov 2026. Start from a template or build it yourself'],
          ['Power Apps vibe and the App Builder agent', 'Built apps from a chat', 'Retired 30 Nov 2026. Replaced by Copilot Cowork and Apps in Copilot Studio (preview)']
        ], note: 'AI features change often. Check Microsoft Learn before you plan around one.' },
        { k: 'table', h: 'AI Builder models Finance uses', cols: ['Model', 'Gives you'], rows: [
          ['Invoice processing', 'Vendor, invoice number, dates, total and tax'],
          ['Receipt processing', 'Merchant, date and total, for claims'],
          ['Text recognition', 'Text from a photo or scan'],
          ['Prompt', 'Your own instruction, e.g. sort an email into payment query, statement or other']
        ] },
        { k: 'flow', h: 'Invoice reading flow', w: 1, steps: [
          'Email with a PDF arrives in the AP mailbox',
          'AI Builder: Extract information from invoices',
          'Low confidence score? → a person checks first',
          'Add a row to the AP log',
          'AP clerk reviews before posting'
        ] },
        { k: 'check', h: 'Before you use AI', items: [
          'Ask IT if your environment has Copilot Credits: new and renewed premium licences have had no AI Builder credits since 1 Nov 2026',
          'Flows with AI Builder actions are premium',
          'Test with 20 real documents, including bad scans',
          'A person checks before anything is posted or paid'
        ] }
      ],
      key: 'AI reads and drafts; a person checks and approves. Check what is still available before you plan around it.',
      mistakes: [
        'Posting AI-read invoice amounts without a person checking',
        'Planning a flow around Copilot in the Power Automate designer, which retired on 30 Nov 2026'
      ],
      tip: 'Talk about AI with its controls: a confidence threshold, a person reviewing, and a log of what the AI read.',
      quiz: [
        ['Read invoice numbers and totals from PDFs?', ['AI Builder invoice processing', 'Power BI', 'Flash Fill'], 0, 'The prebuilt invoice model.'],
        ['What do AI Builder actions now run on?', ['Copilot Credits', 'Nothing, they are free'], 0, 'AI Builder credits are being phased out.'],
        ['After 11 Dec 2026, which still works in Power Apps?', ['Explain this formula', 'Create a formula', 'Power Apps Ideas'], 0, 'Only formula writing retires.']
      ],
      diff: I, pre: ['Run a flow from your app'],
      fa: 'Invoices and receipts read automatically, with a person checking.'
    },
    {
      t: 'Security, sharing & ALM', tag: 'Govern',
      intro: 'Keep apps safe, owned and movable: who can use them, which connectors are allowed, and how changes reach the live app. ALM means application lifecycle management.',
      blocks: [
        { k: 'table', h: 'Key ideas', w: 1, cols: ['Idea', 'Means'], rows: [
          ['Environment', 'A separate space for apps, flows and data: Dev, Test, Production'],
          ['Default environment', 'Where everyone builds unless told otherwise; fine for personal apps, not important ones'],
          ['Share as User or Co-owner', 'Users run the app; co-owners can also edit and share it'],
          ['Security roles', 'Dataverse: who can read, create, edit or delete each table'],
          ['Data policies (DLP)', "IT's rules on which connectors can be used together"],
          ['Solution', 'A package of apps, flows, tables and settings that moves between environments'],
          ['Environment variable', 'A setting that changes per environment, e.g. the SharePoint site or the approver email'],
          ['Managed Environments', 'Extra admin controls; every user needs a premium licence']
        ] },
        { k: 'flow', h: 'From Dev to Production', w: 1, steps: [
          'Build in Dev, inside a solution',
          'Export the solution (managed)',
          'Import to Test',
          'Users test with real cases',
          'Import to Production',
          'Changes start again in Dev'
        ] },
        { k: 'check', h: 'Good habits', items: [
          'Build important apps and flows inside a solution from day one',
          'Use environment variables, not emails, site addresses or IDs typed into formulas',
          'Share with a security group IT manages, not one person at a time',
          'Add a co-owner, or use a service account if IT allows',
          'Write one page: what it does, data source, owner, licence',
          'Review who has access every quarter'
        ] },
        { k: 'text', h: 'Developer environments have changed', body: 'Microsoft is retiring the free Power Apps Developer Plan. Since 15 Nov 2026 no new unmanaged developer environments can be created; existing ones are suspended from 15 Dec 2026 and deleted from 15 Jan 2027. Export your solutions first, or ask IT for a managed developer or sandbox environment.' }
      ],
      key: 'An important app = a solution + environment variables + a co-owner + one page of notes.',
      mistakes: [
        'Editing the live app in Production directly',
        'Typing your own email as the approver: it breaks when you go on leave'
      ],
      tip: 'What is a solution? A package of apps, flows, tables and environment variables you export from Dev and import into Test and Production.',
      quiz: [
        ['The approver email is different in Test and Production. Use…', ['An environment variable', 'A context variable', 'Type it in'], 0, 'Set once per environment.'],
        ['Move an app and its flows to Production?', ['Export and import a solution', 'Email the app link'], 0, 'A solution carries everything together.'],
        ['A co-owner can…', ['Edit and share the app', 'Only run it'], 0, 'Users can only run it.']
      ],
      diff: A, pre: ['Where the data lives'],
      fa: 'Apps that pass audit and keep running when the maker is on leave.'
    },
    {
      t: 'Errors, testing & performance', tag: 'Fix',
      intro: 'Most problems are delegation, access or a flow that changed. Find them before your users do.',
      blocks: [
        { k: 'table', h: 'Problem → fix', w: 1, cols: ['Problem', 'Likely cause', 'Fix'], rows: [
          ['Gallery misses old claims', 'Formula not delegable', 'Use delegable functions; check the warning'],
          ['App slow to open', 'Too much in App.OnStart', 'Move values to named formulas; load data when a screen opens'],
          ["User can't see the data", 'List not shared with them', 'Give access to the list, not only the app'],
          ['Same claim saved twice', 'Button tapped twice', 'Disable the button while saving'],
          ['Flow call fails after a change', 'The app has the old flow details', 'Remove and re-add the flow, then publish'],
          ['Flow fails at night', 'Expired connection or a locked file', 'Fix it from the run history, then Resubmit']
        ] },
        { k: 'code', h: 'Stop double saves', code: 'btnSubmit.DisplayMode:\n  If(frmClaim.Valid And !varSaving, DisplayMode.Edit, DisplayMode.Disabled)\nbtnSubmit.OnSelect:\n  Set(varSaving, true); SubmitForm(frmClaim)\nfrmClaim.OnSuccess and frmClaim.OnFailure:\n  Set(varSaving, false)' },
        { k: 'table', h: 'Find the problem', cols: ['Tool', 'Shows'], rows: [
          ['App checker (Studio)', 'Formula errors, delegation and accessibility warnings'],
          ['Live monitor (Advanced tools › Open live monitor)', 'Every data call and formula while the app runs'],
          ['Flow run history', "Each step's inputs and outputs; the failed step in red"],
          ['Notify() and IfError()', 'A clear message for the user instead of a silent failure']
        ] },
        { k: 'check', h: 'Test before you share', items: [
          'Sign in as a normal user, not the owner',
          'Phone and PC layouts',
          'Empty fields, letters in the amount, a date in the future',
          'More than 2,000 rows (on a copy of the list)',
          'Two people saving at the same time'
        ] }
      ],
      key: 'Test as a user, with more than 2,000 rows, on a phone. Fix delegation and access first.',
      mistakes: [
        'Testing only as the owner, who can see everything',
        'No message when a save fails, so users think it worked'
      ],
      tip: 'How do you debug a canvas app? App checker for warnings, Live monitor for data calls, and Notify or IfError so users see clear errors.',
      quiz: [
        ['See every data call while the app runs?', ['Live monitor', 'Version history', 'Tree view'], 0, 'Advanced tools › Open live monitor.'],
        ['App is slow to start. First thing to try?', ['Move work out of App.OnStart', 'Add more screens'], 0, 'Named formulas are worked out only when needed.'],
        ['Who should you test as?', ['A normal user', 'Only yourself, the owner'], 0, 'Owners can see more than users.']
      ],
      diff: A, pre: ['Variables, collections & delegation'],
      fa: "A claim app that doesn't lose claims at month-end."
    },
    {
      t: 'Practice projects for Finance', tag: 'Practise',
      intro: 'Five small projects that build real skills. Do them in a test environment with dummy data.',
      blocks: [
        { k: 'table', h: 'Five projects', w: 1, cols: ['#', 'Project', 'You will use', 'Licence'], rows: [
          ['1', 'Petty cash claim app with HOD approval', 'Canvas app, SharePoint list, Approvals', 'Microsoft 365'],
          ['2', 'Year-end fixed asset count with barcode scan', 'Canvas app, Barcode reader, SharePoint list', 'Microsoft 365'],
          ['3', 'Weekly overdue AR email to each salesperson', 'Scheduled flow, Excel table', 'Microsoft 365'],
          ['4', 'Supplier invoices read into an AP log', 'AI Builder, Power Automate', 'Premium + Copilot Credits'],
          ['5', 'Vendor master change requests with stages', 'Model-driven app, Dataverse, business process flow', 'Premium']
        ] },
        { k: 'flow', h: 'Every project', w: 1, steps: [
          'Write the steps down with the people who do them',
          'Design the list or tables',
          'Build the app',
          'Build the flows',
          'Test as a user',
          'Share, train, write it up'
        ] },
        { k: 'list', h: 'Show for each project', items: [
          'The problem in one line, and the time saved per month',
          'A screenshot of the app and of the flow',
          'How you handled errors and access',
          'What you would do differently'
        ] },
        { k: 'text', h: 'Where to practise', body: 'Ask IT for a test or sandbox environment, or use the Default environment for small personal practice if IT allows. The free Developer Plan no longer creates environments (see Security, sharing & ALM). Never practise with real bank, salary or customer data.' }
      ],
      key: 'One small finished project teaches more than ten tutorials.',
      mistakes: [
        'Building before writing down the process',
        'Practising with real bank, salary or customer data',
        'A flow that runs on your own account with no co-owner'
      ],
      tip: 'In an interview, walk through one project end to end: the problem, the data, the app, the flow, the testing, and the hours saved.',
      quiz: [
        ['Which project needs Premium?', ['Vendor changes on Dataverse', 'Petty cash on a SharePoint list'], 0, 'Dataverse is premium.'],
        ['First step of any project?', ['Write down the process', 'Open Power Apps Studio'], 0, 'Understand the process first.'],
        ['Practice data should be…', ['Dummy data', 'Real salary data'], 0, 'Never practise on real sensitive data.']
      ],
      diff: I,
      fa: 'A small portfolio you can show your HOD or an interviewer.'
    },
    {
      t: 'Interview Q&A', tag: 'All topics',
      intro: 'Power Apps questions with short answers.',
      qa: true,
      blocks: [
        { k: 'qa', w: 1, items: [
          ['Canvas vs model-driven?', 'Canvas: you design each screen and can use many data sources. Model-driven: built from Dataverse tables; forms and views are generated.'],
          ['What is delegation?', "The data source does the filtering and returns only the matches. If a formula isn't delegable, the app works on the first 500 rows (2,000 at most)."],
          ['Set, UpdateContext or a collection?', 'Set: a value for the whole app. UpdateContext: a value for one screen. Collection: a small table in memory.'],
          ['Patch or SubmitForm?', 'SubmitForm saves a form with its checks. Patch writes the fields you name, with or without a form.'],
          ['SharePoint or Dataverse?', 'SharePoint for simple team apps on Microsoft 365 licences. Dataverse for relationships, roles, audit and large data, with Premium licences.'],
          ['How does an app run a flow?', 'The flow uses the Power Apps (V2) trigger; the app calls FlowName.Run(…) and reads the outputs of Respond to a Power App or flow.'],
          ['How do you move an app to Production?', 'Build it in a solution with environment variables, export it from Dev, then import it to Test and Production.'],
          ['How do you secure an app?', "Share the app and the data with the right groups, use Dataverse security roles, and follow IT's data policies."]
        ] }
      ],
      key: 'Answer with an example: what the app does, where the data lives, and how you tested it.',
      mistakes: ["Saying 'it works on my account' without testing as a user"],
      tip: '',
      quiz: [
        ['Built from Dataverse tables?', ['Model-driven app', 'Canvas app'], 0, 'Forms and views are generated.'],
        ['A variable for the whole app?', ['Set', 'UpdateContext'], 0, 'Set = global.'],
        ['A package to move apps between environments?', ['Solution', 'Collection'], 0, 'Solutions carry apps, flows and tables.']
      ],
      diff: R
    },
    {
      t: 'Cheat sheet', tag: 'Summary',
      intro: 'Power Apps on one page.',
      cheat: true,
      blocks: [
        { k: 'flow', h: 'Build order', w: 1, steps: [
          'Write the process',
          'Make the list (right column types)',
          'Start with data',
          'Rename controls',
          'Add checks (Power Fx)',
          'Add the flow',
          'Test as a user',
          'Solution, co-owner, share'
        ] },
        { k: 'code', h: 'Formulas', w: 1, code: 'Navigate(scrEdit, ScreenTransition.Fade)    Back()\nNewForm(frmClaim)    SubmitForm(frmClaim)    ResetForm(frmClaim)\nFilter(Claims, Status.Value = "Submitted")\nFilter(Claims, StartsWith(Title, txtSearch.Text))\nLookUp(Staff, Email = User().Email)\nPatch(Claims, Defaults(Claims), {Title: txtDesc.Text, Amount: Value(txtAmount.Text)})\nSet(varSaving, true)    UpdateContext({locShowHelp: true})\nClearCollect(colLines, {Item: "Taxi", Amount: 45})    Sum(colLines, Amount)\nNotify("Claim saved", NotificationType.Success)\nSet(varReply, ClaimApproval.Run(galClaims.Selected.ID, txtNote.Text))' },
        { k: 'table', h: 'Shortcuts in Studio', cols: ['Keys', 'Does'], rows: [
          ['F5', 'Preview the app'],
          ['Alt + click', 'Try a button while editing'],
          ['Ctrl + S', 'Save'],
          ['Ctrl + Z', 'Undo'],
          ['Ctrl + C, Ctrl + V', 'Copy controls, also to another screen']
        ] },
        { k: 'check', h: 'Golden rules', items: [
          'Number column for money',
          'Name every control',
          'Delegable formulas on big lists',
          'Share the app AND the data',
          'Flows for approvals and emails',
          'A person checks AI results',
          'Solution and co-owner for important apps'
        ] }
      ],
      key: 'Right data, clear names, delegable formulas, tested as a user.',
      mistakes: [],
      tip: '',
      quiz: [],
      diff: R
    }
  ]
};
if (!hb.subjects.some(s => s.id === AP.id)) hb.subjects.push(AP);

// Power Automate pages: append-only extras, matched by subject id + page title + block heading
const S = id => { const s = hb.subjects.find(x => x.id === id); if (!s) throw new Error('subject ' + id); return s; };
const P = (sid, t) => { const p = S(sid).pages.find(x => x.t === t); if (!p) throw new Error('page ' + sid + ' ' + t); return p; };
const blk = (pg, h) => { const b = pg.blocks.find(x => x.h === h); if (!b) throw new Error('block ' + h); return b; };
const addRow = (b, row) => { if (!b.rows.some(r => r[0] === row[0])) b.rows.push(row); };
const addItem = (arr, x) => { if (!arr.includes(x)) arr.push(x); };
const addBlock = (pg, b) => { if (!pg.blocks.some(x => x.h === b.h)) pg.blocks.push(b); };

const glance = P('pa', 'Power Automate at a glance');
addRow(blk(glance, 'Types of flow'), ['Business process flow', 'You work on a record in a model-driven app', 'Vendor set-up guided through Request › Check › Approve (Dataverse, Premium)']);
addItem(blk(glance, 'Where to build').items, 'Power Apps Studio › Power Automate (left rail), for a flow your app runs');

const appr = P('pa', 'Approvals & reminders');
addRow(blk(appr, 'Approval types'), ['Sequential', 'One approval after another, e.g. HOD, then Finance Manager']);
addBlock(appr, { k: 'list', h: 'Where people see it', items: [
  'Approvals app in Teams, also on the Teams phone app',
  'Outlook email with Approve and Reject buttons',
  'Teams: Post message in a chat or channel, for updates',
  'Outlook: Send an email (V2), for the final result'
], note: 'The Power Automate phone app and its push notifications ended on 31 Aug 2026. Flows that used Send me a mobile notification need a Teams or email step instead.' });

const logic = P('pa', 'Excel, conditions & loops');
addRow(blk(logic, 'Control actions'), ['Compose', 'See what an expression gives while you test']);
addRow(blk(logic, 'Control actions'), ['Variables', 'Running totals or counters: Initialize at the top level of the flow, then Set or Increment']);

const errs = P('pa', 'Errors, sharing & desktop flows');
addItem(blk(errs, 'Keep it running').items, 'Check the retry policy on steps that call other systems (step › Settings)');
addItem(blk(errs, 'Keep it running').items, 'Failed run? Fix the cause, then Resubmit it from the run history');

const paqa = P('pa', 'Interview Q&A').blocks.find(b => b.k === 'qa');
[['What is Compose for?', 'To build or check a value; its output shows in the run history, which makes testing easier.'],
 ['What is a business process flow?', 'Guided stages for a Dataverse record in a model-driven app, e.g. Request › Check › Approve.']]
  .forEach(q => { if (!paqa.items.some(x => x[0] === q[0])) paqa.items.push(q); });

fs.writeFileSync('handbook.json', JSON.stringify(hb));

// ---------------------------------------------------------------- data.json
const d = JSON.parse(fs.readFileSync('data.json', 'utf8'));
const Q = 'Why does my Power App show only 500 items or miss some rows?';
if (!d.faq.some(f => f.q === Q)) d.faq.push({ app: 'p', q: Q, a: [
  "It's delegation: the data source can't run that formula, so the app only looks at the first 500 rows",
  'In Power Apps Studio the formula has a blue underline and a yellow warning triangle',
  "On SharePoint lists, use Filter with =, < or > and StartsWith; Search() and the in operator aren't delegated",
  'Settings › General › Data row limit goes up to 2,000, but that only delays the problem',
  'For big or growing lists, filter first (by month, status or staff), or move the data to Dataverse'
], tip: 'A list that will always stay under 500 rows is safe even with the warning. More in Handbook › Power Apps › Variables, collections & delegation.' });

const syn = ['delegation', 'delegable', 'non-delegable', 'row limit', 'data row limit'];
if (!d.synonyms.some(s => s[0] === syn[0])) d.synonyms.push(syn);

[['Understand delegation in a canvas app (Microsoft Learn)', 'https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/delegation-overview'],
 ['Create a canvas app that can trigger a Power Automate flow (Microsoft Learn)', 'https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/how-to/trigger-flow'],
 ['Best practices when updating a flow used by a Power App (Microsoft Learn)', 'https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-apps/connections/best-practices-when-updating-a-flow'],
 ['Named formulas: App object (Microsoft Learn)', 'https://learn.microsoft.com/en-us/power-platform/power-fx/reference/object-app'],
 ['Debugging canvas apps with Live monitor (Microsoft Learn)', 'https://learn.microsoft.com/en-us/power-apps/maker/monitor-canvasapps'],
 ['Important changes (deprecations) coming in Power Apps and Power Automate (Microsoft Learn)', 'https://learn.microsoft.com/en-us/power-platform/important-changes-coming'],
 ['End of AI Builder credits (Microsoft Learn)', 'https://learn.microsoft.com/en-us/ai-builder/endofaibcredits'],
 ['AI Builder licensing (Microsoft Learn)', 'https://learn.microsoft.com/en-us/ai-builder/administer-licensing'],
 ['About the Power Apps Developer Plan (Microsoft Learn)', 'https://learn.microsoft.com/en-us/power-platform/developer/plan']]
  .forEach(s => { if (!d.sources.some(x => x[1] === s[1])) d.sources.push(s); });

const DAY = '2026-12-03';
let ch = d.changes.find(c => c.date === DAY);
if (!ch) { ch = { date: DAY, items: [] }; d.changes.unshift(ch); }
[
  'New Handbook subject: Power Apps, 15 pages. Power Platform family, canvas or model-driven, a first app from a SharePoint list, data sources, Dataverse, controls, Power Fx, variables and delegation, running a flow from an app, AI, security and ALM, errors and testing, Finance practice projects, interview Q&A and a cheat sheet. Written in this site\'s own words with Finance examples. Direct link: add #handbook-ap to the site address (Microsoft Learn: Understand delegation in a canvas app; Create a canvas app that can trigger a flow; Live monitor; Named formulas).',
  'Power Automate Handbook: added business process flows, sequential approvals, where people see approvals, Compose and variables, retry policy and Resubmit, building a flow from Power Apps, and two interview questions. Nothing was removed.',
  'Late-2026 changes noted in the new pages: the Power Automate phone app and its push notifications ended 31 Aug 2026; Copilot in the Power Automate designer, Describe it to design it, Power Apps vibe and the App Builder agent retired 30 Nov 2026; Power Apps Ideas and Create a formula retire after 11 Dec 2026 (Explain this formula stays); AI Builder now uses Copilot Credits; Dataverse for Teams and the free Developer Plan are retiring (Microsoft Learn: Important changes coming in Power Apps and Power Automate; End of AI Builder credits; Message center MC1505609).',
  'New common question: why a Power App shows only 500 items or misses rows (delegation).'
].forEach(x => { if (!ch.items.includes(x)) ch.items.push(x); });

fs.writeFileSync('data.json', JSON.stringify(d, null, 1));
console.log('ok: handbook subjects', hb.subjects.length, '| Power Apps pages', AP.pages.length, '| faq', d.faq.length, '| sources', d.sources.length);
