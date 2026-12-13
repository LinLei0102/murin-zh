const fs=require('fs');
const cat=JSON.parse(fs.readFileSync('site/api/catalog.json','utf8'));
const out=new Set();
const walk=(o)=>{ if(Array.isArray(o)) return o.forEach(walk);
  if(o&&typeof o==='object'){ for(const v of Object.values(o)){ if(typeof v==='string'){ if(/^\+\d+% /.test(v)) out.add(v); } else walk(v);} } };
walk(cat);
console.log('passive strings', out.size);
[...out].sort().forEach(s=>console.log(s));