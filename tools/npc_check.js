const fs=require('fs');
const cat=JSON.parse(fs.readFileSync('site/api/catalog.json','utf8'));
const names=new Set();
const walk=(o)=>{ if(Array.isArray(o)) return o.forEach(walk);
  if(o&&typeof o==='object'){ for(const [k,v] of Object.entries(o)){ if(k==='name'&&typeof v==='string') names.add(v); else walk(v);} } };
walk(cat);
for(const n of ['Crimson Dock Viper','River Iron Brawler','Zankos','Zankas']) console.log(n, '->', names.has(n) ? 'IN catalog' : 'not in catalog');