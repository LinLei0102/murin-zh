// Extract JS string literals with offsets from minified bundles.
const fs = require('fs'), path = require('path');
function lex(src) {
  const out = []; let i = 0; const n = src.length;
  const isId = c => /[A-Za-z0-9_$]/.test(c || '');
  while (i < n) {
    const c = src[i];
    if (c === '/' && src[i+1] === '/') { while (i < n && src[i] !== '\n') i++; continue; }
    if (c === '/' && src[i+1] === '*') { i += 2; while (i < n && !(src[i] === '*' && src[i+1] === '/')) i++; i += 2; continue; }
    if (c === '"' || c === "'" ) {
      const q = c, start = i; i++;
      let raw = '';
      while (i < n) {
        const ch = src[i];
        if (ch === '\\') { raw += src[i] + src[i+1]; i += 2; continue; }
        if (ch === q) break;
        if (ch === '\n') break;
        raw += ch; i++;
      }
      out.push({ start, end: i + 1, quote: q, raw });
      i++; continue;
    }
    if (c === '`') {
      const start = i; i++;
      let raw = '', hasExpr = false;
      while (i < n) {
        const ch = src[i];
        if (ch === '\\') { raw += src[i] + src[i+1]; i += 2; continue; }
        if (ch === '`') break;
        if (ch === '$' && src[i+1] === '{') { hasExpr = true; let d = 1; raw += '${'; i += 2;
          while (i < n && d > 0) { if (src[i] === '{') d++; else if (src[i] === '}') d--; if (d>0) raw += src[i]; i++; }
          raw += '}'; continue; }
        raw += ch; i++;
      }
      out.push({ start, end: i + 1, quote: '`', raw, hasExpr });
      i++; continue;
    }
    i++;
  }
  return out;
}
const dir = process.argv[2], outFile = process.argv[3];
const files = fs.readdirSync(dir).filter(f => f.endsWith('.js'));
const all = [];
for (const f of files) {
  const src = fs.readFileSync(path.join(dir, f), 'utf8');
  for (const s of lex(src)) all.push({ file: f, ...s });
}
fs.writeFileSync(outFile, JSON.stringify(all));
const stats = {};
for (const s of all) stats[s.file] = (stats[s.file]||0)+1;
console.log('total literals', all.length);
console.log(JSON.stringify(stats, null, 1));
