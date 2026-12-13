const fs=require('fs');
const bodies=JSON.parse(fs.readFileSync('build/mail_bodies.json','utf8'));
const out=new Set();
const walk=(o)=>{ if(Array.isArray(o)) return o.forEach(walk);
  if(o&&typeof o==='object'){ for(const v of Object.values(o)){ if(typeof v==='string'){ if(/pulse before you told me|we are watching|neighboring sects/i.test(v)) out.add(v); } else walk(v);} } };
for(const [u,b] of bodies){ try{ walk(JSON.parse(b)); }catch(e){} }
console.log([...out].length);
[...out].forEach(s=>console.log('>>> '+s));