const fs=require('fs');
const {DICT}=require('../build/trtest.js');
const cat=JSON.parse(fs.readFileSync('site/api/catalog.json','utf8'));
const out=new Set();
const walk=(o,key)=>{
  if(Array.isArray(o)){ for(const x of o){ if(typeof x==='string'){ if(/[A-Za-z]{2,}/.test(x)&&!DICT[x]) out.add(x); } else walk(x,key); } return; }
  if(o&&typeof o==='object'){ for(const [k,v] of Object.entries(o)) walk(v,k); }
};
walk(cat,'');
console.log('missing array strings:', out.size);
[...out].slice(0,40).forEach(s=>console.log('- '+s.slice(0,120)));