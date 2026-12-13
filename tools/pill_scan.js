const fs=require('fs');
const lits=JSON.parse(fs.readFileSync('build/literals.json','utf8'));
const u=[...new Set(lits.map(l=>l.raw))];
const hit=u.filter(s=>/ruins|works|master|Sealed|Upgrading|Built|Empty|Idle/i.test(s) && s.length<70 && /[A-Za-z]/.test(s));
console.log('--- candidates ---');
console.log(hit.join(' | '));
const src=fs.readFileSync('site/assets/sectWorldScene-BgBf4-qB.js','utf8')+fs.readFileSync('site/assets/index-Cojd88qe.js','utf8');
for(const kw of ['ruins','Sect works','no master','\u5e9f\u5f03']){
  let i=-1,c=0;
  while((i=src.indexOf(kw,i+1))!==-1 && c<3){ console.log('\n@'+kw+':', JSON.stringify(src.slice(Math.max(0,i-260), i+180))); c++; }
}
