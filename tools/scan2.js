const fs = require('fs');
const lits = JSON.parse(fs.readFileSync('build/literals.json','utf8'));
const uniq = f => [...new Set(lits.map(f))];
console.log('--- api/fetch/ws strings ---');
console.log(uniq(l => l.raw).filter(s => /\/api|fetch\(|WebSocket|socket|XMLHttpRequest|EventSource|\/trpc/i.test(s) && s.length < 160).slice(0,80).join('\n'));
console.log('--- endpoint-ish ---');
const paths = new Set();
for (const l of lits) for (const m of l.raw.matchAll(/(?:\/api\/[a-z0-9_\/-]+)/gi)) paths.add(m[0]);
console.log([...paths].join('\n'));
