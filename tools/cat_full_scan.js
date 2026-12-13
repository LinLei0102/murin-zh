const fs=require('fs');
const {trString}=require('../build/trtest.js');
const cat=JSON.parse(fs.readFileSync('site/api/catalog.json','utf8'));
const out=new Map();
const walk=(o,key)=>{
  if(Array.isArray(o)){ for(const x of o) walk(x,key); return; }
  if(o&&typeof o==='object'){ for(const [k,v] of Object.entries(o)){ if(typeof v==='string'){ if(/[A-Za-z]{2,}/.test(v) && trString(v)===null && v.length>8) out.set(v,k); } else walk(v,k); } }
};
walk(cat,'');
console.log('missing', out.size);
[...out.keys()].slice(0,15).forEach(s=>console.log('- '+s.slice(0,110)));