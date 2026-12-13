const fs = require('fs');
const lits = JSON.parse(fs.readFileSync('build/literals.json','utf8'));
const TW = /^(bg|text|border|flex|grid|gap|px|py|pt|pb|pl|pr|mx|my|mt|mb|w|h|size|min|max|rounded|shadow|ring|font|leading|tracking|items|justify|inset|top|bottom|left|right|z|absolute|relative|fixed|sticky|overflow|whitespace|uppercase|lowercase|truncate|animate|chamfer|mask|pointer|select|object|fill|stroke|opacity|transition|duration|origin|rotate|scale|translate|backdrop|outline|sr|order|col|row|space|divide|from|to|via|cursor|touch|aspect|shrink|grow|basis|self|place|content|hidden|inline|block|table|static|isolate|mix|blur|brightness|contrast|grayscale|sepia|saturate|hue|invert|drop|filter|last|first|odd|even|group|peer|sm|md|lg|xl|2xl|hover|focus|active|disabled|dark|motion|print|supports|aria|data)-/;
const pathData = s => /^[MmLlHhVvCcSsQqTtAaZz][0-9\s.,-]/.test(s.trim());
const engine = s => /\bTHREE\.|WebGL|gl_FragColor|#define|#include|KeyframeTrack|BufferGeometry|Material material|varying |uniform |void main|precision (highp|mediump)|attribute |Matrix4|Quaternion|Texture|Curve:|PropertyBinding|Interpolant|Euler:|Color:/i.test(s);
const tokens = s => s.trim().split(/\s+/);
const twish = s => { const t = tokens(s); if (t.length < 2) return false; let n = 0; for (const x of t) if (TW.test(x) || /^[a-z]+(-[a-z0-9]+)+$/.test(x) && !/[A-Z]/.test(x)) n++; return n / t.length > 0.4; };
const isProse = s => {
  if (!/[A-Za-z]{2,}\s+[A-Za-z]{1,}/.test(s)) return false;
  if (pathData(s) || engine(s) || twish(s)) return false;
  if (/^[\s\S]{200,}$/.test(s) && !/\. /.test(s)) return false;
  if (/^[a-z][a-zA-Z0-9_$]*$/.test(s)) return false;
  return true;
};
const map = new Map();
for (const l of lits) {
  const s = l.raw;
  if (!isProse(s)) continue;
  if (!map.has(s)) map.set(s, { s, n: 0, f: new Set() });
  const e = map.get(s); e.n++; e.f.add(l.file);
}
const rows = [...map.values()].map(e => ({ s: e.s, n: e.n, f: [...e.f].join(',') }));
rows.sort((a,b)=> b.s.length - a.s.length);
fs.writeFileSync('build/prose.json', JSON.stringify(rows, null, 1));
fs.writeFileSync('build/prose.txt', rows.map(r=>r.n+'\t'+r.f+'\t'+r.s.replace(/\n/g,'\\n')).join('\n'));
console.log('prose count', rows.length);
console.log('files:', JSON.stringify(rows.reduce((a,r)=>{(a[r.f]=a[r.f]||0+1); return a;},{})));
