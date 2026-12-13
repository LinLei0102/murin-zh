const fs=require('fs');
const lits=JSON.parse(fs.readFileSync('build/literals.json','utf8'));
const u=[...new Set(lits.map(l=>l.raw))];
const CJK=/[\u4e00-\u9fff]/;
console.log('--- CJK literals ---');
console.log(u.filter(s=>CJK.test(s)&&s.length<40).join(' | '));
console.log('--- api refs (raw substring around /api/ or catalog) ---');
const src=fs.readFileSync('site/assets/index-Cojd88qe.js','utf8');
for(const kw of ['/api/','catalog','apiFetch','auth/get-session','register','sign-in']){
  let idx=-1, out=0;
  while((idx=src.indexOf(kw, idx+1))!==-1 && out<3){ console.log(kw, '@', idx, ':', JSON.stringify(src.slice(Math.max(0,idx-120), idx+160))); out++; }
}
