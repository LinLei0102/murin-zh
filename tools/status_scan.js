const fs=require('fs');
const cat=JSON.parse(fs.readFileSync('site/api/catalog.json','utf8'));
const hits=new Set();
const walk=(o)=>{ if(Array.isArray(o)) return o.forEach(walk);
  if(o&&typeof o==='object'){ for(const [k,v] of Object.entries(o)){ if(typeof v==='string'&&/^(Steady|Illusion|Stable|Focus|Poise|Guard|幻|稳)/i.test(v)) hits.add(k+': '+v.slice(0,40)); else walk(v);} } };
walk(cat);
[...hits].slice(0,15).forEach(s=>console.log('-',s));
const keys=Object.keys(cat); console.log('top keys:', keys.join(','));