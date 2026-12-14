const fs=require('fs');
const {trString}=require('../build/trtest.js');
const cat=JSON.parse(fs.readFileSync('site/api/catalog.json','utf8'));
const bad=[];
const walk=(o)=>{ if(Array.isArray(o)) return o.forEach(walk);
  if(o&&typeof o==='object'){ for(const v of Object.values(o)){ if(typeof v==='string'){ const t=trString(v); if(t && /[A-Za-z]{2,}/.test(t)) bad.push([v,t]); } else walk(v);} } };
walk(cat);
if(bad.length){ const [a,b]=bad[0]; console.log('SRC:', a); console.log('OUT:', b); }