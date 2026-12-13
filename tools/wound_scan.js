const fs=require('fs');
const cat=JSON.parse(fs.readFileSync('site/api/catalog.json','utf8'));
const {DICT}=require('../build/trtest.js');
const out=new Set();
const walk=(o,k)=>{ if(Array.isArray(o)) return o.forEach(x=>walk(x,k));
  if(o&&typeof o==='object'){ for(const [kk,v] of Object.entries(o)){
    if(typeof v==='string'){ if(/^(label|name|title|text|hint)$/.test(kk) && !DICT[v]) out.add(v); }
    else walk(v,kk); } } };
walk(cat,'');
console.log('undetected labels', out.size); console.log([...out].join(' | ').slice(0,2000));
console.log('--- health shape ---', JSON.stringify(cat.martialArts[0].masteryLevels||null).slice(0,300));
console.log('--- starters ---', JSON.stringify(cat.starters).slice(0,400));