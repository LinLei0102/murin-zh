const fs = require('fs');
const lits = JSON.parse(fs.readFileSync('build/literals.json', 'utf8'));
const bad = s => /void main\(|gl_FragColor|uniform |varying |precision |#include|#ifdef|#elif|#endif/.test(s);
const html = s => /^\s*</.test(s);
const url = s => /^(https?:)?\/\//.test(s) || s.startsWith('data:') || s.startsWith('/');
const fileish = s => /\.(js|css|png|jpg|jpeg|svg|woff2?|webp|mp3|ogg|json|glsl|ktx2|hdr|glb)$/i.test(s) || /^assets\//.test(s);
const color = s => /^#[0-9a-fA-F]{3,8}$/.test(s) || /^(rgb|hsl)/i.test(s);
const b64 = s => /^[A-Za-z0-9+/=]{24,}$/.test(s);
const hasUpperOrSpace = s => /[A-Z]/.test(s) || / /.test(s.trim());
const map = new Map();
for (const l of lits) {
  const s = l.raw;
  if (!s.trim()) continue;
  if (bad(s) || html(s) || url(s) || fileish(s) || color(s) || b64(s)) continue;
  const letters = s.match(/[A-Za-z]/g) || [];
  if (letters.length < 2) continue;
  if (/^[a-z][A-Za-z0-9_]*$/.test(s) && s.length > 20) continue; // minified ident
  if (/^[\s\S]{0,2}$/.test(s)) continue;
  const key = s;
  if (!map.has(key)) map.set(key, { s, files: new Set(), n: 0 });
  const e = map.get(key); e.n++; e.files.add(l.file);
}
const rows = [...map.values()].map(e => ({ s: e.s, n: e.n, f: [...e.files].join(',') }));
const isNatural = r => / /.test(r.s.trim()) || /[A-Za-z]{4,}/.test(r.s);
const natural = rows.filter(isNatural);
natural.sort((a,b) => (b.s.length - a.s.length));
fs.writeFileSync('build/candidates.json', JSON.stringify(natural, null, 0));
console.log('all unique:', rows.length, 'natural:', natural.length);
// language / settings probe
const probes = /(language|locale|i18n|translate|settings|options|zh|chinese)/i;
console.log('--- lang/settings hits ---');
console.log(rows.filter(r => probes.test(r.s)).slice(0,40).map(r=>JSON.stringify(r.s)).join('\n'));
