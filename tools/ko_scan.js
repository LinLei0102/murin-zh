const fs=require('fs');
const lits=JSON.parse(fs.readFileSync('build/literals.json','utf8'));
const u=[...new Set(lits.map(l=>l.raw))];
console.log(u.filter(s=>/\bKO\b|Head|Torso|Limb|Wound out|Bleed out/i.test(s)&&s.length<40).join(' | '));