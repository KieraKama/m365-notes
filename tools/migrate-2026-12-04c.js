// 4 Dec 2026 (third round): group the DAX functions by what you want to do (asked by KieraKama),
// so people pick a task ("Year to date and last year") instead of scrolling through every function.
// Adds dax.json "uses": [id, title, blurb, [function names in a helpful order]]. "INFO.*" stands for the INFO list.
// A function can sit in more than one group. Nothing existing in dax.json changes. Safe to run twice.
// Run from anywhere: node tools/migrate-2026-12-04c.js
const fs = require('fs');
const path = require('path');
process.chdir(path.join(__dirname, '..'));

const USES = [
 ['sum', 'Add up, count and average', 'Totals, counts, averages, biggest and smallest',
  ['SUM', 'SUMX', 'COUNTROWS', 'DISTINCTCOUNT', 'AVERAGE', 'AVERAGEX', 'MIN', 'MAX', 'MINX', 'MAXX', 'COUNT', 'COUNTA', 'COUNTBLANK', 'COUNTX', 'COUNTAX', 'DISTINCTCOUNTNOBLANK', 'PRODUCT', 'PRODUCTX', 'AVERAGEA', 'MAXA', 'MINA', 'APPROXIMATEDISTINCTCOUNT']],
 ['filter', 'Change what is counted', 'One company only, ignore a slicer, % of total',
  ['CALCULATE', 'FILTER', 'ALL', 'ALLSELECTED', 'ALLEXCEPT', 'REMOVEFILTERS', 'KEEPFILTERS', 'CALCULATETABLE', 'ALLNOBLANKROW', 'ALLCROSSFILTERED', 'EARLIER', 'EARLIEST']],
 ['ytd', 'Year to date and last year', 'YTD, last month, last year, rolling 12 months',
  ['TOTALYTD', 'DATESYTD', 'SAMEPERIODLASTYEAR', 'DATEADD', 'PREVIOUSMONTH', 'DATESINPERIOD', 'PARALLELPERIOD', 'TOTALMTD', 'TOTALQTD', 'DATESMTD', 'DATESQTD', 'DATESBETWEEN', 'PREVIOUSQUARTER', 'PREVIOUSYEAR', 'PREVIOUSDAY', 'NEXTDAY', 'NEXTMONTH', 'NEXTQUARTER', 'NEXTYEAR', 'STARTOFMONTH', 'STARTOFQUARTER', 'STARTOFYEAR', 'ENDOFMONTH', 'ENDOFQUARTER', 'ENDOFYEAR', 'FIRSTDATE', 'LASTDATE', 'TOTALWTD', 'DATESWTD', 'PREVIOUSWEEK', 'NEXTWEEK', 'STARTOFWEEK', 'ENDOFWEEK']],
 ['bal', 'Opening and closing balances', 'Month-end AR, stock and cash: values you must not add up across days',
  ['CLOSINGBALANCEMONTH', 'OPENINGBALANCEMONTH', 'LASTNONBLANK', 'LASTNONBLANKVALUE', 'LASTDATE', 'CLOSINGBALANCEQUARTER', 'CLOSINGBALANCEYEAR', 'OPENINGBALANCEQUARTER', 'OPENINGBALANCEYEAR', 'FIRSTNONBLANK', 'FIRSTNONBLANKVALUE', 'CLOSINGBALANCEWEEK', 'OPENINGBALANCEWEEK']],
 ['dates', 'Dates and the Date table', 'Build a Date table, month ends, days between two dates',
  ['CALENDAR', 'DATE', 'EOMONTH', 'YEAR', 'MONTH', 'DATEDIFF', 'TODAY', 'NETWORKDAYS', 'EDATE', 'DAY', 'QUARTER', 'WEEKDAY', 'WEEKNUM', 'CALENDARAUTO', 'YEARFRAC', 'NOW', 'UTCTODAY', 'UTCNOW', 'DATEVALUE', 'TIME', 'TIMEVALUE', 'HOUR', 'MINUTE', 'SECOND']],
 ['lookup', 'Look up from another table', 'Like XLOOKUP: names, rates, inactive links',
  ['RELATED', 'LOOKUPVALUE', 'RELATEDTABLE', 'USERELATIONSHIP', 'TREATAS', 'CROSSFILTER', 'CONTAINS', 'CONTAINSROW']],
 ['rank', 'Rank, top N and previous row', 'Top 10 customers, rank by sales, compare with the row before',
  ['RANKX', 'TOPN', 'RANK', 'ROWNUMBER', 'OFFSET', 'WINDOW', 'INDEX', 'ORDERBY', 'PARTITIONBY', 'MATCHBY', 'RANK.EQ']],
 ['vc', 'Quick totals on one visual', 'Running sum, moving average, % of parent (visual calculations)',
  ['RUNNINGSUM', 'MOVINGAVERAGE', 'PREVIOUS', 'NEXT', 'FIRST', 'LAST', 'RANGE', 'COLLAPSE', 'COLLAPSEALL', 'EXPAND', 'EXPANDALL', 'ISATLEVEL', 'LOOKUP', 'LOOKUPWITHTOTALS']],
 ['if', 'IF and conditions', 'Yes/no logic, ageing bands, choices',
  ['IF', 'SWITCH', 'AND', 'OR', 'NOT', 'COALESCE', 'IFERROR', 'TRUE', 'FALSE', 'IF.EAGER']],
 ['picked', 'What is selected', 'Read a slicer, spot the total row, check filters',
  ['SELECTEDVALUE', 'HASONEVALUE', 'ISINSCOPE', 'ISFILTERED', 'ISCROSSFILTERED', 'HASONEFILTER', 'FILTERS']],
 ['blank', 'Blanks, errors and data types', 'Is it blank? Is it a number? Show your own error',
  ['ISBLANK', 'BLANK', 'ISEMPTY', 'ISERROR', 'ERROR', 'CONVERT', 'CURRENCY', 'ISNUMBER', 'ISTEXT', 'ISNONTEXT', 'ISLOGICAL', 'ISEVEN', 'ISODD', 'ISBOOLEAN', 'ISCURRENCY', 'ISDATETIME', 'ISDECIMAL', 'ISDOUBLE', 'ISINT64', 'ISINTEGER', 'ISNUMERIC', 'ISSTRING']],
 ['text', 'Text and labels', 'Titles, codes, search and clean text',
  ['FORMAT', 'CONCATENATEX', 'LEFT', 'RIGHT', 'MID', 'LEN', 'SEARCH', 'FIND', 'SUBSTITUTE', 'REPLACE', 'TRIM', 'UPPER', 'LOWER', 'CONCATENATE', 'COMBINEVALUES', 'VALUE', 'FIXED', 'EXACT', 'CONTAINSSTRING', 'CONTAINSSTRINGEXACT', 'TEXTCONTAINS', 'TEXTSIMILARITY', 'REPT', 'UNICHAR', 'UNICODE']],
 ['math', 'Divide, round and maths', 'DIVIDE, ROUND, MOD, ABS and more',
  ['DIVIDE', 'ROUND', 'ROUNDUP', 'ROUNDDOWN', 'MROUND', 'INT', 'TRUNC', 'ABS', 'SIGN', 'MOD', 'QUOTIENT', 'CEILING', 'FLOOR', 'ISO.CEILING', 'POWER', 'SQRT', 'EXP', 'LN', 'LOG', 'LOG10', 'EVEN', 'ODD', 'RAND', 'RANDBETWEEN', 'GCD', 'LCM', 'FACT', 'PI', 'SQRTPI', 'BITAND', 'BITOR', 'BITXOR', 'BITLSHIFT', 'BITRSHIFT']],
 ['tables', 'Build and combine tables', 'Summary tables, lists, joins, what-if values',
  ['SUMMARIZECOLUMNS', 'ADDCOLUMNS', 'SELECTCOLUMNS', 'VALUES', 'DISTINCT column', 'DISTINCT table', 'Table Constructor', 'UNION', 'GENERATESERIES', 'SUMMARIZE', 'EXCEPT', 'INTERSECT', 'CROSSJOIN', 'ROW', 'DATATABLE', 'GENERATE', 'GENERATEALL', 'GROUPBY', 'CURRENTGROUP', 'NATURALINNERJOIN', 'NATURALLEFTOUTERJOIN', 'SUBSTITUTEWITHINDEX', 'ADDMISSINGITEMS', 'DETAILROWS']],
 ['loan', 'Loans, depreciation and investments', 'Instalments, present value, IRR, depreciation',
  ['PMT', 'IPMT', 'PPMT', 'CUMIPMT', 'CUMPRINC', 'PV', 'FV', 'NPER', 'RATE', 'ISPMT', 'XIRR', 'XNPV', 'EFFECT', 'NOMINAL', 'RRI', 'PDURATION', 'SLN', 'DB', 'DDB', 'SYD', 'VDB', 'AMORLINC', 'AMORDEGRC']],
 ['bond', 'Bonds and securities', 'Prices, yields and coupon dates (treasury work)',
  ['PRICE', 'YIELD', 'DURATION', 'MDURATION', 'ACCRINT', 'ACCRINTM', 'COUPDAYBS', 'COUPDAYS', 'COUPDAYSNC', 'COUPNCD', 'COUPNUM', 'COUPPCD', 'DISC', 'INTRATE', 'RECEIVED', 'PRICEDISC', 'PRICEMAT', 'YIELDDISC', 'YIELDMAT', 'TBILLEQ', 'TBILLPRICE', 'TBILLYIELD', 'ODDFPRICE', 'ODDFYIELD', 'ODDLPRICE', 'ODDLYIELD', 'DOLLARDE', 'DOLLARFR']],
 ['stats', 'Statistics', 'Median, percentiles, spread, trend line, probability',
  ['MEDIAN', 'MEDIANX', 'PERCENTILE.INC', 'PERCENTILE.EXC', 'PERCENTILEX.INC', 'PERCENTILEX.EXC', 'STDEV.S', 'STDEV.P', 'STDEVX.S', 'STDEVX.P', 'VAR.S', 'VAR.P', 'VARX.S', 'VARX.P', 'GEOMEAN', 'GEOMEANX', 'LINEST', 'LINESTX', 'SAMPLE', 'NORM.DIST', 'NORM.INV', 'NORM.S.DIST', 'NORM.S.INV', 'T.DIST', 'T.DIST.2T', 'T.DIST.RT', 'T.INV', 'T.INV.2t', 'CHISQ.DIST', 'CHISQ.DIST.RT', 'CHISQ.INV', 'CHISQ.INV.RT', 'BETA.DIST', 'BETA.INV', 'EXPON.DIST', 'POISSON.DIST', 'CONFIDENCE.NORM', 'CONFIDENCE.T', 'COMBIN', 'COMBINA', 'PERMUT']],
 ['sec', 'Security: who is viewing', 'Row-level security and per-person values',
  ['USERPRINCIPALNAME', 'USERNAME', 'USEROBJECTID', 'USERCULTURE', 'CUSTOMDATA']],
 ['hier', 'Hierarchies', 'Cost centre and organisation trees (parent and child)',
  ['PATH', 'PATHITEM', 'PATHITEMREVERSE', 'PATHLENGTH', 'PATHCONTAINS']],
 ['calc', 'Calculation groups', 'One YTD or last-year rule for every measure',
  ['SELECTEDMEASURE', 'ISSELECTEDMEASURE', 'SELECTEDMEASURENAME', 'SELECTEDMEASUREFORMATSTRING']],
 ['model', 'Model info and checking', 'List measures and tables, test and find mistakes',
  ['INFO.VIEW.MEASURES', 'INFO.VIEW.TABLES', 'INFO.VIEW.COLUMNS', 'INFO.VIEW.RELATIONSHIPS', 'COLUMNSTATISTICS', 'NAMEOF', 'TABLEOF', 'EVALUATEANDLOG', 'TOCSV', 'TOJSON', 'EXTERNALMEASURE', 'INFO.*']],
 ['query', 'DAX query helpers', 'Used inside other functions; Power BI writes most of these for you',
  ['ROLLUP', 'ROLLUPGROUP', 'ROLLUPADDISSUBTOTAL', 'ROLLUPISSUBTOTAL', 'ISSUBTOTAL', 'IGNORE', 'NONVISUAL', 'ISAFTER', 'ISONORAFTER']],
 ['trig', 'Trigonometry', 'Angles and curves: rarely needed in Finance',
  ['SIN', 'COS', 'TAN', 'ASIN', 'ACOS', 'ATAN', 'SINH', 'COSH', 'TANH', 'ASINH', 'ACOSH', 'ATANH', 'COT', 'COTH', 'ACOT', 'ACOTH', 'DEGREES', 'RADIANS']]
];

// ---------------------------------------------------------------- dax.json
const dx = JSON.parse(fs.readFileSync('dax.json', 'utf8'));
const names = new Set(dx.fns.map(f => f[0]));
const unknown = USES.flatMap(u => u[3]).filter(n => n !== 'INFO.*' && !names.has(n));
const covered = new Set(USES.flatMap(u => u[3]));
const missing = dx.fns.map(f => f[0]).filter(n => !covered.has(n));
if (unknown.length || missing.length) { console.error('Not run. Unknown names: ' + unknown.join(', ') + ' | Not in any group: ' + missing.join(', ')); process.exit(1); }
if (!dx.uses) dx.uses = USES;
else USES.forEach(u => { if (!dx.uses.some(x => x[0] === u[0])) dx.uses.push(u); });
fs.writeFileSync('dax.json', JSON.stringify(dx));

// ---------------------------------------------------------------- data.json (change log)
const d = JSON.parse(fs.readFileSync('data.json', 'utf8'));
const DAY = '2026-12-04';
let ch = d.changes.find(c => c.date === DAY);
if (!ch) { ch = { date: DAY, items: [] }; d.changes.unshift(ch); }
['DAX formulas: functions are now grouped by what you want to do (for example "Year to date and last year", "Look up from another table", "Rank, top N and previous row"). Tap a group to see a short list; tap a function to open its syntax and example. There is also an All A–Z list with letter buttons.']
  .forEach(x => { if (!ch.items.includes(x)) ch.items.push(x); });
fs.writeFileSync('data.json', JSON.stringify(d, null, 1));
console.log('ok:', dx.uses.length, 'task groups covering', covered.size - 1, 'functions + the INFO list | change log', DAY, '|', ch.items.length, 'items');
