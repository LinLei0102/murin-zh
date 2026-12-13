const fs = require('fs');
const lits = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const isCss = s => /\.(js|css|png|jpg|svg|woff2?|webp|mp3|ogg|json)$/i.test(s) || s.startsWith('assets/');
const looksBase64 = s => /^[A-Za-z0-9+/=]{24,}$/.test(s);
const color = s => /^#?[0-9a-fA-F]{3,8}$/.test(s) || /^(rgb|hsl)/i.test(s);
const url = s => /^(https?:)?\/\//.test(s) || s.startsWith('data:');
const hasLetter = s => /[A-Za-z]/.test(s);
const words = s => (s.match(/[A-Za-z]{2,}/g) || []).length;
const cats = { empty: [], css: [], base64: [], color: [], url: [], code: [], text: [] };
for (const l of lits) {
  const s = l.raw;
  if (!s.trim()) { cats.empty.push(l); continue; }
  if (url(s)) { cats.url.push(l); continue; }
  if (isCss(s)) { cats.css.push(l); continue; }
  if (color(s)) { cats.color.push(l); continue; }
  if (looksBase64(s)) { cats.base64.push(l); continue; }
  if (!hasLetter(s)) { cats.code.push(l); continue; }
  const w = words(s);
  const spaced = /\s/.test(s.trim());
  const sentencePunct = /[.!?:;,'"()\[\]-] /.test(s) || /[.!?]$/.test(s);
  const camelOrDash = /^[a-z][A-Za-z0-9]*$|^[a-z0-9]+(-[a-z0-9]+)+$/.test(s);
  if (w >= 2 && (spaced || sentencePunct)) { cats.text.push(l); continue; }
  if (w === 1 && s.length > 2 && /^[A-Z]/.test(s) && !camelOrDash) { cats.text.push(l); continue; }
  cats.code.push(l);
}
for (const k of Object.keys(cats)) console.log(k, cats[k].length);
const uniq = new Set(cats.text.map(l => l.raw));
console.log('unique text candidates', uniq.size);
console.log('--- sample 60 ---');
console.log([...uniq].slice(0, 60).map(s => JSON.stringify(s)).join('\n'));
console.log('--- sample code 40 ---');
console.log([...new Set(cats.code.map(l=>l.raw))].slice(0,40).map(s=>JSON.stringify(s)).join('\n'));
