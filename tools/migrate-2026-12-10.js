// 10 Dec 2026: two new prompts on the Copilot prompts page (asked by KieraKama), written for this site
// from ideas on CopilotTips (copilottips.com). The prompt wording is our own. This script only adds:
//  - prompts.json: "Prepare my performance review" (group: Create something new) and "Challenge my plan"
//    (group: Check or verify), each with an example, a Premium note and a link to the idea; the two group
//    blurbs name them; the credit line says where these two come from; the two CopilotTips pages as sources
//  - data.json: the change-log item and the two CopilotTips pages as sources
// Nothing else changes. Safe to run twice. Run from anywhere: node tools/migrate-2026-12-10.js
const fs = require('fs');
const path = require('path');
process.chdir(path.join(__dirname, '..'));

const REVIEW_URL = 'https://www.copilottips.com/blog/the-ultimate-performance-review-prompt';
const GRILL_URL = 'https://www.copilottips.com/blog/grill-me';

// ---------------------------------------------------------------- prompts.json
const pr = JSON.parse(fs.readFileSync('prompts.json', 'utf8'));
const NEW = [
  {
    id: 'review', n: '', t: 'Prepare my performance review',
    use: 'Yearly or year-end review: find what you did, with proof, and draft your self-review.',
    prep: 'The review period, your job title and duties, and the headings of your review form if you have one. On Basic, also your own list of work done.',
    ex: 'Prepare my self-review for April 2025 to March 2026 from my notes, under our appraisal form headings.',
    p: 'Act as my performance review coach. Help me prepare my self-review for [REVIEW PERIOD].\n'
      + 'Use [WHERE TO LOOK]. Tell me which sources you could check and what you could not see.\n'
      + 'My role: [JOB TITLE AND MAIN DUTIES]\n'
      + '1) List what I achieved: work completed, problems solved, improvements made and help I gave others. Keep my own work separate from what the team did together.\n'
      + '2) For each item, give the evidence: the date, where it came from, and any numbers such as time saved, cost saved, errors reduced or deadlines met. Mark which numbers are confirmed and which are estimates.\n'
      + '3) Pick my strongest achievements and write the top five as Situation, Task, Action, Result.\n'
      + '4) Write [WHAT I NEED] in the first person, in plain words. Headings from my review form: [FORM HEADINGS]\n'
      + 'If no headings are given, use: Summary, Key results, Feedback received, Teamwork, Learning, Challenges, Areas to develop, Goals for next year.\n'
      + '5) Separately, for me only: points to raise in the review meeting, questions my manager may ask with short answers, and what I could ask for, such as training, new responsibilities or a promotion.\n'
      + 'Do not invent achievements, numbers or feedback. Ask me about anything that is missing. Do not send or share anything.',
    f: [
      ['Review period', 'For example: April 2025 to March 2026', ['the last 12 months', 'this year so far'], 0],
      ['Where to look', 'Pick one or more', ['my Outlook emails', 'my Teams chats and meetings', 'my OneDrive and SharePoint files', 'only the notes I paste below'], 0],
      ['My role', 'Job title and main duties', [], 1],
      ['What I need', '', ['a self-review I can paste into our appraisal form', 'a self-review as a Word document', 'my top 5 achievements as short bullet points'], 0],
      ['Form headings', 'The headings on your review form, or leave it empty', [], 1]
    ],
    w: ['word'],
    fills: [
      ['From my notes (Basic)', ['April 2025 to March 2026', 'only the notes I paste below', 'Finance executive: month-end closing, monthly forecast and variance reports, AP and AR', 'a self-review I can paste into our appraisal form', 'Job knowledge, Quality of work, Initiative, Teamwork, Training needs']],
      ['From my work (Premium)', ['the last 12 months', 'my Outlook emails, my Teams chats and meetings, my OneDrive and SharePoint files', 'Accounts executive: payments, bank reconciliation and audit schedules', 'my top 5 achievements as short bullet points', 'Key results, Teamwork, Improvements made']]
    ],
    prem: 'With Premium, pick your emails, Teams chats and meetings, and files under Where to look: Copilot finds the evidence itself, but only in what your account can open.',
    note: 'Start a few weeks before your review. Check every date and number before you hand it in: Copilot can miss work, and can mix up your work with the team\'s.',
    from: ['CopilotTips: The Ultimate Performance Review Prompt', REVIEW_URL],
    s: 'Performance review'
  },
  {
    id: 'grill', n: '', t: 'Challenge my plan',
    use: 'Before you propose a plan or make a decision: Copilot asks the hard questions first.',
    prep: 'Your plan, decision or idea in a few lines: what, why and who it affects.',
    ex: 'Challenge my proposal to move the monthly accrual list from emailed Excel files to one shared Microsoft List.',
    p: 'Act as a tough but fair reviewer of my [PLAN / DECISION / IDEA].\n'
      + 'Here it is: [DESCRIBE IT]\n'
      + 'Do not rewrite it for me. Interview me instead. Ask one to three questions at a time, starting with the weakest points. After each question, tell me what you would answer and why. Point out assumptions I have not checked, risks, costs, and who may object.\n'
      + 'Be [HOW TOUGH].\n'
      + 'When I type SUMMARY, list what we agreed, the assumptions still open, the main risks and my next step.',
    f: [
      ['What it is', '', ['plan', 'decision', 'idea', 'proposal'], 0],
      ['Describe it', 'A few lines: what, why and who it affects', [], 1],
      ['How tough', '', ['friendly', 'challenging', 'tough'], 0]
    ],
    w: [],
    fills: [
      ['Example', ['proposal', 'Move the monthly accrual list from Excel files sent by email to one shared Microsoft List, with approvals in Power Automate. Goal: fewer late and duplicate entries at month-end.', 'challenging']]
    ],
    prem: 'With Premium, Copilot can also check your plan against related emails, chats and files that you can open.',
    note: 'Answer each round in your own words, and disagree when you know better: the point is to test the plan, not to agree.',
    from: ['CopilotTips: Grill Me', GRILL_URL],
    s: 'Challenge my plan'
  }
];
let added = 0;
NEW.forEach(p => { if (!pr.prompts.some(x => x.id === p.id)) { pr.prompts.push(p); added++; } });   // at the end: the page orders prompts by group
const GROUPS = { create: ['review', ', self-review', 'Images, slides, SOPs, sample data, plans, websites'],
                 check: ['grill', ', or your own plan', "Check a file without changing it, or Copilot's answer"] };
Object.entries(GROUPS).forEach(([gid, [pid, more, was]]) => {
  const g = pr.groups.find(x => x[0] === gid);
  if (!g) { console.error('Not run: prompt group ' + gid + ' not found'); process.exit(1); }
  if (!g[3].includes(pid)) g[3].push(pid);
  if (g[2] === was) g[2] = gid === 'check' ? "Check a file without changing it, Copilot's answer, or your own plan" : was + more;
});
const CREDIT_OLD = 'The prompts come from a Copilot Prompt Library drafted with Microsoft 365 Copilot (version 1.0, December 2026). The prompt wording is kept as Copilot wrote it; the boxes, examples and Basic or Premium notes were added for this site.';
if (pr.credit === CREDIT_OLD) pr.credit = 'Most prompts come from a Copilot Prompt Library drafted with Microsoft 365 Copilot (version 1.0, December 2026): their wording is kept as Copilot wrote it, and the boxes, examples and Basic or Premium notes were added for this site. “Prepare my performance review” and “Challenge my plan” were written for this site from ideas on CopilotTips.';
const SRC = [['The Ultimate Performance Review Prompt (CopilotTips)', REVIEW_URL], ['Grill Me Copilot Skill (CopilotTips)', GRILL_URL]];
SRC.forEach(x => { if (!pr.source.some(y => y[1] === x[1])) pr.source.push(x); });
pr.version = '2026-12-10';
fs.writeFileSync('prompts.json', JSON.stringify(pr, null, 1));

// ---------------------------------------------------------------- data.json (change log and sources)
const d = JSON.parse(fs.readFileSync('data.json', 'utf8'));
const DAY = '2026-12-10';
let ch = d.changes.find(c => c.date === DAY);
if (!ch) { ch = { date: DAY, items: [] }; d.changes.unshift(ch); }
['Copilot prompts: two new prompts. “Prepare my performance review” finds what you did in the review period, with proof, and drafts your self-review plus private notes for the review meeting (on Basic it works from your own notes; with Premium Copilot looks in your emails, Teams chats, meetings and files). “Challenge my plan” has Copilot ask the hard questions before you propose a plan or make a decision. Both written for this site from ideas on CopilotTips.']
  .forEach(x => { if (!ch.items.includes(x)) ch.items.push(x); });
SRC.forEach(x => { if (!d.sources.some(y => y[1] === x[1])) d.sources.push(x); });
fs.writeFileSync('data.json', JSON.stringify(d, null, 1));
console.log('ok: prompts added', added, '| prompts now', pr.prompts.length, '| change log', DAY, ch.items.length, 'items |', d.sources.length, 'sources');
