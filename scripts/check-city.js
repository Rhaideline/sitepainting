#!/usr/bin/env node
/*
 * Source-level gate for ONE town file in lib/local (no build needed).
 *
 *   node scripts/check-city.js <city-slug> [--max 0.10]
 *
 * 1. Type-checks lib/local/<slug>.ts on its own (other towns being written
 *    in parallel cannot break it).
 * 2. Structure: title <= 60, description <= 155, >= 6 sections, >= 5 FAQs,
 *    3-5 links, a source URL on every permit fact, no [INSERT ...] placeholder,
 *    one page per city service (plus the town hub, if exported).
 * 3. Site-wide uniqueness: title, description, H1, every heading and every FAQ
 *    question must not appear on any other rewritten page.
 * 4. Overlap: 5-word shingles of the page's own text, containment
 *    |A n B| / min(|A|,|B|) against every other rewritten page (all towns).
 *    Fails above --max (default 0.10, i.e. each page at least 90% its own).
 *
 * Exit code 0 = pass. Prints a short report either way.
 */
const fs = require('fs');
const path = require('path');
const ts = require('typescript');

const ROOT = path.resolve(__dirname, '..');
const DIR = path.join(ROOT, 'lib', 'local');
const slug = process.argv[2];
const maxArg = process.argv.indexOf('--max');
const MAX = maxArg > 0 ? Number(process.argv[maxArg + 1]) : 0.10;
if (!slug) { console.log('usage: node scripts/check-city.js <city-slug>'); process.exit(2); }
const file = path.join(DIR, slug + '.ts');
if (!fs.existsSync(file)) { console.log('FAIL missing ' + file); process.exit(1); }

let problems = 0;
const fail = (m) => { problems++; console.log('FAIL  ' + m); };

/* ── 1. type-check this file alone ─────────────────────────────────────── */
const cfg = ts.readConfigFile(path.join(ROOT, 'tsconfig.json'), ts.sys.readFile);
const parsed = ts.parseJsonConfigFileContent(cfg.config, ts.sys, ROOT);
const program = ts.createProgram([file], { ...parsed.options, noEmit: true, incremental: false });
const diags = ts.getPreEmitDiagnostics(program).filter((d) => d.file && path.resolve(d.file.fileName) === path.resolve(file));
for (const d of diags.slice(0, 15)) {
  const { line } = d.file.getLineAndCharacterOfPosition(d.start || 0);
  fail(`TS line ${line + 1}: ${ts.flattenDiagnosticMessageText(d.messageText, ' ')}`);
}
if (diags.length) { console.log(`\n${slug}: ${problems} problem(s)`); process.exit(1); }

/* ── load every town file (transpile only) ─────────────────────────────── */
function load(f) {
  const out = ts.transpileModule(fs.readFileSync(f, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2019 } }).outputText;
  const m = { exports: {} };
  new Function('module', 'exports', 'require', out)(m, m.exports, (r) => (r.startsWith('.') ? {} : require(r)));
  return m.exports;
}
const all = [];
for (const f of fs.readdirSync(DIR)) {
  if (!f.endsWith('.ts') || f === 'index.ts' || f === 'types.ts') continue;
  const town = f.replace(/\.ts$/, '');
  let ex; try { ex = load(path.join(DIR, f)); } catch (e) { if (town === slug) { fail('cannot load: ' + e.message); } continue; }
  for (const [k, v] of Object.entries(ex)) {
    if (Array.isArray(v) && /Pages$/.test(k)) v.forEach((p) => all.push({ town, p }));
    if (v && typeof v === 'object' && !Array.isArray(v) && /Hub$/.test(k) && v.key) all.push({ town, p: v, hub: true });
  }
}
const mine = all.filter((x) => x.town === slug);
const others = all.filter((x) => x.town !== slug);

/* ── 2. structure ──────────────────────────────────────────────────────── */
const SERVICES = ['interior-painting', 'exterior-painting', 'cabinet-refinishing', 'commercial-painting'];
const keys = new Set(mine.filter((x) => !x.hub).map((x) => x.p.key));
for (const s of SERVICES) if (!keys.has(`${slug}/${s}`)) fail(`missing page ${slug}/${s}`);
if (!mine.some((x) => x.hub)) fail(`missing town hub export (${slug} hub page, key '${slug}')`);

const textOf = (p) => {
  const parts = [p.lede, ...(p.intro || [])];
  for (const s of p.sections || []) {
    parts.push(s.intro, s.body, ...(s.paragraphs || []));
    for (const i of s.items || []) parts.push(typeof i === 'string' ? i : `${i.title} ${i.text}`);
    for (const st of s.steps || []) parts.push(`${st.title} ${st.desc}`);
    for (const r of s.rows || []) parts.push(r.join(' '));
    if (s.permit) parts.push(...s.permit.rules);
  }
  for (const f of p.faqs || []) parts.push(f.q, f.a);
  return parts.filter(Boolean).join(' ');
};
const headingsOf = (p) => (p.sections || []).flatMap((s) => [s.heading, ...((s.items || []).filter((i) => i && i.title).map((i) => i.title))]).filter(Boolean);
const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();

for (const { p } of mine) {
  const k = p.key;
  if (!p.title || p.title.length > 60) fail(`${k}: title ${p.title ? p.title.length : 0} chars (max 60)`);
  if (!p.description || p.description.length > 155) fail(`${k}: description ${p.description ? p.description.length : 0} chars (max 155)`);
  if (!p.h1) fail(`${k}: no h1`);
  if ((p.sections || []).length < 6) fail(`${k}: ${(p.sections || []).length} sections (min 6)`);
  if ((p.faqs || []).length < 5) fail(`${k}: ${(p.faqs || []).length} FAQs (min 5)`);
  const nl = (p.links || []).length; if (nl < 3 || nl > 5) fail(`${k}: ${nl} links (3-5)`);
  for (const s of p.sections || []) {
    if (s.kind === 'permit' && !(s.permit && /^https?:\/\//.test(s.permit.sourceUrl || ''))) fail(`${k}: permit section without source URL`);
    if (s.kind === 'proof') fail(`${k}: 'proof' section not allowed (no real job data) - remove it`);
  }
  if (/\(?\b\d{3}\)?[-. ]\d{3}[-. ]\d{4}\b|\bcall (us|now|today)|give us a call|\bphone\b|\btel:/i.test(JSON.stringify(p))) fail(`${k}: mentions a phone number or calling (site is form + chat only)`);
  if (/top[- ]rated|\b#1\b|best in|trusted by|years of experience|years in business|warranty|licensed and insured|award/i.test(JSON.stringify(p))) fail(`${k}: unverifiable company claim (warranty/years/awards/superlative)`);
  if (/\[INSERT/i.test(JSON.stringify(p))) fail(`${k}: has an [INSERT ...] placeholder`);
  for (const l of p.links || []) if (!/^\/[a-z0-9\-\/]*$/.test(l.href)) fail(`${k}: link href must be an internal path: ${l.href}`);
}

/* ── 3. site-wide uniqueness of title/description/h1/headings/FAQ q ────── */
const seen = new Map();
const own = (field, val, key) => { const n = norm(val); if (!n) return; if (!seen.has(field + n)) seen.set(field + n, []); seen.get(field + n).push(key); };
for (const { p } of all) {
  own('title', p.title, p.key); own('desc', p.description, p.key); own('h1', p.h1, p.key);
  for (const h of headingsOf(p)) own('heading', h, p.key);
  for (const f of p.faqs || []) own('faq', f.q, p.key);
}
const mineKeys = new Set(mine.map((x) => x.p.key));
for (const [k, list] of seen) {
  const uniq = [...new Set(list)];
  if (uniq.length > 1 && uniq.some((x) => mineKeys.has(x))) fail(`repeated ${k.match(/^(title|desc|h1|heading|faq)/)[1]} "${k.replace(/^(title|desc|h1|heading|faq)/, '').slice(0, 70)}" on ${uniq.join(', ')}`);
}

/* ── 4. overlap ────────────────────────────────────────────────────────── */
const shingles = (t) => { const w = norm(t).split(' ').filter(Boolean); const s = new Set(); for (let i = 0; i + 5 <= w.length; i++) s.add(w.slice(i, i + 5).join(' ')); return s; };
const areasSrc = fs.readFileSync(path.join(ROOT, 'lib', 'data.ts'), 'utf8');
const names = [...new Set([...areasSrc.matchAll(/\n    name: "([^"]+)",\r?\n    county:/g)].map((m) => norm(m[1])))].sort((a, b) => b.length - a.length);
const nameRx = new RegExp('\\b(' + names.join('|') + ')\\b', 'g');
const sets = all.map((x) => ({ key: x.p.key, town: x.town, s: shingles(norm(textOf(x.p)).replace(nameRx, 'town')) }));
let worst = 0;
for (const a of sets.filter((x) => x.town === slug)) {
  let max = 0, who = '';
  for (const b of sets) {
    if (b.key === a.key) continue;
    let inter = 0; for (const g of a.s) if (b.s.has(g)) inter++;
    const c = inter / Math.max(1, Math.min(a.s.size, b.s.size));
    if (c > max) { max = c; who = b.key; }
  }
  worst = Math.max(worst, max);
  const words = norm(textOf(all.find((x) => x.p.key === a.key).p)).split(' ').length;
  console.log(`${a.key.padEnd(40)} ${String(words).padStart(5)} words  max overlap ${(max * 100).toFixed(1)}% (${who})`);
  if (max > MAX) fail(`${a.key}: overlaps ${(max * 100).toFixed(1)}% with ${who} (max ${(MAX * 100).toFixed(0)}%)`);
  if (words < 700) fail(`${a.key}: only ${words} words of own content (min 700)`);
}
console.log(`\n${slug}: ${mine.length} pages, worst overlap ${(worst * 100).toFixed(1)}%, ${problems} problem(s)`);
process.exit(problems ? 1 : 0);
