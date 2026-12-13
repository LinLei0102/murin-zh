const fs=require('fs'), path=require('path');
const {trString}=require('../build/trtest.js');
const BT=String.fromCharCode(96);
const dir='site/assets';
const out=new Map();
const pats=[/\?\s*'+BT+'([^'+BT+']{2,80})'+BT+'\s*:\s*'+BT+'([^'+BT+']{2,80})'+BT,/g,
            /(?:notice|error|message|toast|alert|warn|reason|why)\\s*:\\s*'+BT+'([^'+BT+']{2,160})'+BT,/g];
for(const f of fs.readdirSync(dir).filter(x=>x.endsWith('.js'))){
  const src=fs.readFileSync(path.join(dir,f),'utf8');
  for(const re of pats){ let m; while((m=re.exec(src))){ for(const g of [m[1],m[2]]){ if(!g) continue; const s=g.trim(); if(!/[A-Za-z]{2,}/.test(s)) continue; if(/[{}<>=_]|\$\{/.test(s)) continue; out.set(s,f);} } }
}
const miss=[...out.keys()].filter(s=>trString(s)===null).sort((a,b)=>b.length-a.length);
console.log('candidates', out.size, 'missing', miss.length);
console.log(miss.slice(0,50).join(' | '));