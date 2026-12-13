const fs=require('fs');
const lits=JSON.parse(fs.readFileSync('build/literals.json','utf8'));
const u=[...new Set(lits.map(l=>l.raw))];
const hits=u.filter(s=>/Fight status|Bleed|Wound|Burn|Poison|Deviation|Exposed|Broken|Steady|Staggering|Fallen|Stunned/i.test(s)&&s.length<90);
console.log('status/buff strings:', hits.length);
console.log(hits.join('\n'));