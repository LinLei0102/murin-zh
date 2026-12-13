const fs=require('fs');
const cat=JSON.parse(fs.readFileSync('site/api/catalog.json','utf8'));
const DICT=JSON.parse(fs.readFileSync('dict/zh.json','utf8'));
const out=new Set();
const walk=(o)=>{ if(Array.isArray(o)) return o.forEach(walk);
  if(o&&typeof o==='object'){ for(const [k,v] of Object.entries(o)){
    if(typeof v==='string'){ if(['stat','label','value','text','hint','note'].includes(k) && /[A-Za-z]{2,}/.test(v)) out.add(v.trim()); }
    else walk(v); } } };
walk(cat);
const todo=[...out].filter(s=>!(s in DICT));
fs.writeFileSync('build/effects_todo.json',JSON.stringify(todo,null,1));
console.log('effect strings',out.size,'todo',todo.length);
console.log(todo.slice(0,40).join('\n'));
