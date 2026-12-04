# M365 & Power Platform Notes

Self-learning notes on Microsoft 365 for finance & accounts work.

- `index.html` – the page (layout and behaviour)
- `data.json` – feature cards, how-to steps, tasks (with sample pictures), versions, IT blocks, licences, change log
- `ribbon.json` – 'Start here: basics' button guide for 16 apps, file types, tips, word list, YouTube channels
- `formulas.json` – new Excel functions and old → new replacements
- `dax.json` – DAX formulas page: every DAX function with a Finance example, sorted into task groups (`uses`, what you want to do) as well as Microsoft's own groups (`cats`), plus how DAX is used in Power BI and Power Automate
- `prompts.json` – Copilot prompts page: ready prompts from a Copilot Prompt Library (made with Microsoft 365 Copilot), grouped by what you want to do (`groups`) and what you are working with (`with`); each [bracket] in a prompt is a fill-in box (`f`), with Basic and Premium notes
- `xlfns.json` – Excel formulas page, top part: every Excel function in Microsoft's Excel functions list, with what it does, the syntax, an example, what it gives, a tip and the first Excel version that has it; grouped by what you want to do (`uses`) as well as Microsoft's own groups (`cats`). `formulas.json` still holds the old → new list and the new functions further down the page
- `handbook.json` – Handbook pages (Excel, Power Query, Power BI, Power Automate, Word, PowerPoint, Outlook, Teams, Copilot, Power Apps) with quizzes, What to know Q&A and cheat sheets; shown as a Book or as Slides, and printed on A4 with Print / PDF
- `lib/page-flip.browser.js` – page turning for the Handbook Book view (page-flip 2.0.7 by Nodlik, MIT licence in `lib/page-flip.LICENSE.txt`)
- `build-index.js` – rebuilds the folded Site index at the bottom of index.html (run: node build-index.js)
- `filetypes.json` – every Save-as type with what it is, when to use it, pros and cons

The page reads `data.json`, so content updates only touch that file.
`lastChecked` and `changes` in `data.json` show on the page under "Updates & suggestions".
`comments` holds the Google Form (posting) and the published Google Sheet CSV (approved comments shown on the site). No login needed.

© 2026 KieraKama. All rights reserved.
Microsoft product names are trademarks of the Microsoft group of companies. Not affiliated with Microsoft.
