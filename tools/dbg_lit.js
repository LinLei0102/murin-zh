const fs=require('fs');
const lits=JSON.parse(fs.readFileSync('build/literals.json','utf8'));
const hit=lits.filter(l=>/in ruins\. Win|Stunned: cannot|millstone|cultivation pill is required/i.test(l.raw));
console.log('hits',hit.length);
for(const h of hit.slice(0,6)) console.log(JSON.stringify({file:h.file, raw:h.raw.slice(0,200)}));
const files=new Set(lits.map(l=>l.file));
console.log('files', files.size);
console.log('has sectWorldScene', files.has('sectWorldScene-BgBf4-qB.js'));