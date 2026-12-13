const fs=require('fs');
const lits=JSON.parse(fs.readFileSync('build/literals.json','utf8'));
const u=[...new Set(lits.map(l=>l.raw))];
const hits=u.filter(s=>/Shattered|Incapacitated|wound|Wound|Deep|Infirmary/i.test(s)&&s.length<320&&/[A-Za-z]{2,}/.test(s));
console.log('wound strings:',hits.length);
console.log(hits.join('\n'));