const fs=require('fs');
const cat=JSON.parse(fs.readFileSync('site/api/catalog.json','utf8'));
const hits=new Set();
const walk=(o)=>{ if(Array.isArray(o)) return o.forEach(walk);
  if(o&&typeof o==='object'){ for(const v of Object.values(o)){ if(typeof v==='string'&&/Thousand-Year|River-Guard|Lesser|Heavenly Snow Lotus|Herbal|Tiger Bone|tiers/i.test(v)) hits.add(v); else walk(v);} } };
walk(cat);
[...hits].slice(0,20).forEach(s=>console.log('-', s.slice(0,90)));