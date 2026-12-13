const fs=require('fs');
const {trString}=require('../build/trtest.js');
const cat=JSON.parse(fs.readFileSync('site/api/catalog.json','utf8'));
const out=new Set();
const walk=(o)=>{
  if(Array.isArray(o)){ for(const x of o) walk(x); return; }
  if(o&&typeof o==='object'){ for(const v of Object.values(o)){ if(typeof v==='string'){ if(/ [A-Za-z]{2,}/.test(v) && trString(v)===null && v.length>8) out.add(v); } else walk(v); } }
};
walk(cat);
console.log('prose missing', out.size);
[...out].slice(0,12).forEach(s=>console.log('- '+s.slice(0,120)));