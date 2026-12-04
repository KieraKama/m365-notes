// Rebuilds the folded "Site index" at the bottom of index.html from the JSON files.
// Run: node build-index.js [path/to/index.html]
const fs = require('fs');
const file = process.argv[2] || 'index.html';
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const d = JSON.parse(fs.readFileSync('data.json','utf8'));
const hb = JSON.parse(fs.readFileSync('handbook.json','utf8'));
const fx = JSON.parse(fs.readFileSync('formulas.json','utf8'));
const rb = JSON.parse(fs.readFileSync('ribbon.json','utf8'));
const ft = JSON.parse(fs.readFileSync('filetypes.json','utf8'));
const dx = fs.existsSync('dax.json') ? JSON.parse(fs.readFileSync('dax.json','utf8')) : null;
const pr = fs.existsSync('prompts.json') ? JSON.parse(fs.readFileSync('prompts.json','utf8')) : null;
const xf = fs.existsSync('xlfns.json') ? JSON.parse(fs.readFileSync('xlfns.json','utf8')) : null;
const apps = Object.fromEntries(d.apps.map(a => [a.id, a.name]));
let h = '<details class="site-index" id="site-index"><summary>Site index: everything on this site</summary><div class="si-grid">';
h += '<section><h3>Feature notes</h3>' + d.apps.map(a => {
  const list = d.features.filter(f => f.app === a.id);
  return list.length ? `<p><b>${esc(a.name)}:</b> ${list.map(f => `<a href="#notes" data-siq="${esc(f.name)}">${esc(f.name)}</a>`).join(' · ')}</p>` : '';
}).join('') + '</section>';
h += '<section><h3>Common questions</h3><p>' + (d.faq||[]).map(f => `<a href="#faq" data-sifaq="${esc(f.q)}">${esc(f.q)}</a>`).join(' · ') + '</p></section>';
h += '<section><h3>Handbook</h3>' + hb.subjects.map((s, si) => `<p><b>${esc(s.name)}:</b> ${s.pages.map((p, pi) => `<a href="#handbook" data-sihb="${si}|${pi}">${esc(p.t)}</a>`).join(' · ')}</p>`).join('') + '</section>';
h += '<section><h3>Excel formulas</h3>';
if (xf) {
  h += '<p><b>Most used:</b> ' + xf.fns.filter(f => f[7].includes('*')).map(f => `<a href="#formulas" data-sixf="${esc(f[0])}">${esc(f[0])}</a>`).join(' · ') + '</p>';
  h += '<p><b>By what you want to do:</b> ' + xf.uses.map(u => `<a href="#formulas" data-sixfuse="${esc(u[0])}">${esc(u[1])}</a>`).join(' · ') + ` · <a href="#formulas" data-sixfuse="az">All A–Z</a> (${xf.fns.length} functions)</p>`;
}
h += '<p><b>New functions:</b> ' + fx.fns.map(f => `<a href="#formulas" data-sifx="${esc(f[0])}">${esc(f[0])}</a>`).join(' · ') + '</p>';
h += '<p><b>Old → new:</b> ' + fx.swaps.map(s => `<a href="#formulas" data-sifx="${esc(s[1].split(' ')[0])}">${esc(s[0])} → ${esc(s[1])}</a>`).join(' · ') + '</p></section>';
if (dx) {
  h += '<section><h3>DAX formulas</h3><p><b>How DAX is used:</b> ' + dx.guide.map(g => `<a href="#dax-${esc(g.id)}">${esc(g.h)}</a>`).join(' · ') + '</p>';
  h += '<p><b>Most used:</b> ' + dx.fns.filter(f => f[7].includes('*')).map(f => `<a href="#dax" data-sidax="${esc(f[0])}">${esc(f[0])}</a>`).join(' · ') + '</p>';
  const groups = dx.uses || dx.cats.map(c => [c[0], c[1]]);
  h += '<p><b>By what you want to do:</b> ' + groups.map(u => `<a href="#dax" data-sidaxuse="${esc(u[0])}">${esc(u[1])}</a>`).join(' · ') + ` · <a href="#dax" data-sidaxuse="az">All A–Z</a> (${dx.fns.length + dx.info.names.length} functions)</p></section>`;
}
if (pr) {
  h += '<section><h3>Copilot prompts</h3><p><b>By what you want to do:</b> ' + pr.groups.map(g => `<a href="#prompts" data-sipromptg="${esc(g[0])}">${esc(g[1].replace(/^★ /, ''))}</a>`).join(' · ') + ` · <a href="#prompts" data-sipromptg="all">All prompts</a></p>`;
  h += '<p><b>Prompts:</b> ' + pr.prompts.map(p => `<a href="#prompts" data-siprompt="${esc(p.id)}">${esc(p.t)}</a>`).join(' · ') + ' · <a href="#prompts-tips">Tips for better results</a></p></section>';
}
h += '<section><h3>Start here: basics (button guide)</h3><p>' + rb.apps.map(a => `<a href="#basics">${esc(a.name)}</a> (${a.tabs.map(t => esc(t.name)).join(', ')})`).join(' · ') + '</p></section>';
h += '<section><h3>Learning paths</h3><p>' + (d.paths||[]).map(p => `<a href="#paths">${esc(p.name)}</a>`).join(' · ') + ' · <a href="#finance">Recommended for Finance &amp; Accounts</a></p></section>';
h += '<section><h3>Guidance</h3><p><a href="#compat">Compatibility notes</a> · <a href="#share-files">Sharing files in Finance</a> · <a href="#lic-check">Can I use it? Six checks</a> · <a href="#lic-who">Who needs which licence</a> · <a href="#copilot-check">Copilot: what can I use?</a> · <a href="#safety">Finance data safety</a> · <a href="#cycle">The learning cycle</a></p></section>';
h += '<section><h3>Which tool for the job?</h3><p>' + d.tasks.map(t => `<a href="#tools">${esc(t.task)}</a>`).join(' · ') + '</p></section>';
h += '<section><h3>Save as types</h3>' + Object.entries(ft.apps).map(([k, rows]) => `<p><b>${esc(apps[k] || k)}:</b> ${rows.map(r => esc(r[0].replace(' ★','') + ' ' + r[1])).join(' · ')}</p>`).join('') + '</section>';
h += '</div></details>';
let s = fs.readFileSync(file, 'utf8');
const A = '<!--SITE-INDEX:START-->', B = '<!--SITE-INDEX:END-->';
if (!s.includes(A)) throw new Error('markers missing in ' + file);
s = s.slice(0, s.indexOf(A) + A.length) + '\n' + h + '\n' + s.slice(s.indexOf(B));
fs.writeFileSync(file, s);
console.log('site index rebuilt in', file, '-', h.length, 'chars');
