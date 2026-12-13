const fs=require('fs'), path=require('path');
const {trString}=require('../build/trtest.js');
const BT=String.fromCharCode(96);
const dir='site/assets';
const out=new Map();
const ok=(s)=>{
  if(!/^[A-Za-z][A-Za-z0-9 ,.'’&!?%:×·\-\/]{3,140}$/.test(s)) return false;
  if(!/ [A-Za-z]/.test(s)) return false;
  if(/[=;(){}[\]]/.test(s)) return false;
  return true;
};
const push=(s,f)=>{ s=s.replace(/&amp;/g,'&').replace(/&nbsp;/g,' ').replace(/&#39;/g,"'").trim(); if(!ok(s)) return; if(!out.has(s)) out.set(s,f); };
for(const f of fs.readdirSync(dir).filter(x=>x.endsWith('.js'))){
  const src=fs.readFileSync(path.join(dir,f),'utf8');
  let i=-1;
  while((i=src.indexOf(BT,i+1))!==-1){
    const en=src.indexOf(BT,i+1); if(en===-1) break;
    const raw=src.slice(i+1,en); i=en;
    if(raw.indexOf('<')===-1) continue;
    const stripped=raw.replace(/<[^>]*>/g,'|').replace(/\$\{[^}]*\}/g,'|');
    for(const part of stripped.split('|')) push(part, f);
  }
}
const miss=[...out.keys()].filter(s=>trString(s)===null).sort((a,b)=>b.length-a.length);
console.log('candidates', out.size, 'missing', miss.length);
console.log(miss.slice(0,40).join('\n'));