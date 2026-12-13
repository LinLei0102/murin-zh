const fs=require('fs');
const {trString}=require('../build/trtest.js');
const cat=JSON.parse(fs.readFileSync('site/api/catalog.json','utf8'));
const out=new Set();
const walk=(o)=>{ if(Array.isArray(o)) return o.forEach(walk);
  if(o&&typeof o==='object'){ for(const v of Object.values(o)){ if(typeof v==='string'){ if(/^(Known in|Sells |Sells$|Reputation)/i.test(v)) out.add(v); } else walk(v);} } };
walk(cat);
console.log('found', out.size);
[...out].sort().forEach(s=>console.log((trString(s)?'[OK] ':'[--] ')+s));