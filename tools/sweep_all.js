const fs=require('fs'), path=require('path');
const {trString}=require('../build/trtest.js');
const BT=String.fromCharCode(96);
const dir='site/assets';
const cand=new Set();
const lits=JSON.parse(fs.readFileSync('build/literals.json','utf8'));
for(const l of lits){ const s=(l.raw||'').trim(); if(s) cand.add(s); }
for(const f of fs.readdirSync(dir).filter(x=>x.endsWith('.js'))){
  const src=fs.readFileSync(path.join(dir,f),'utf8');
  let i=-1; while((i=src.indexOf(BT,i+1))!==-1){ const en=src.indexOf(BT,i+1); if(en===-1) break; cand.add(src.slice(i+1,en)); i=en; }
}
const NOISE=/^[a-z0-9_.:\/-]+$|^[A-Z][A-Z0-9_]+$|\$\{|=>|[{}<>]|\\n|\\t|^(bg|text|border|flex|grid|px|py|gap|font|size|w-|h-|lg:|sm:|md:|absolute|relative|inset|rounded|shadow|ring|pointer|opacity|transition|animate|chamfer|from-|to-|via-|max-|min-|z-|top-|bottom-|left-|right-|overflow|whitespace|tracking|leading|uppercase|tabular|items-|justify-|shrink|grow|basis|col-|row-|place-|self-|order-|sr-|three|webgl|matrix|geometry|material|texture|shader|THREE)/i;
const miss=[...cand].filter(s=>{
  const t=s.trim(); if(!t||t.length<2||t.length>120) return false;
  if(!/[A-Za-z]{2,}/.test(t)) return false;
  if(NOISE.test(t)) return false;
  return trString(t)===null;
}).sort((a,b)=>b.length-a.length);
fs.writeFileSync('build/sweep_missing.json', JSON.stringify(miss,null,1));
console.log('remaining candidates', miss.length);
console.log(miss.slice(0,60).join(' | '));