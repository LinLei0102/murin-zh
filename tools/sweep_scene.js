const fs=require('fs');
const {trString}=require('../build/trtest.js');
const BT=String.fromCharCode(96);
const files=['sectWorldScene-BgBf4-qB.js','index-Cojd88qe.js'];
const out=new Set();
for(const f of files){
  const src=fs.readFileSync('site/assets/'+f,'utf8');
  let i=-1;
  while((i=src.indexOf(BT,i+1))!==-1){
    const en=src.indexOf(BT,i+1); if(en===-1) break;
    const s=src.slice(i+1,en); i=en;
    if(!s||s.length>90||s.length<3) continue;
    if(!/[A-Za-z]{2,}/.test(s)) continue;
    if(/[<>]|\$\{|=\s|\bconst\b|function|return |=>/.test(s)) continue;
    if(/^(bg|text|border|flex|grid|px|py|gap|font|size|w-|h-|lg:|sm:|md:|absolute|relative|inset|rounded|shadow|ring|pointer|opacity|transition|animate|chamfer|from-|to-|via-|max-|min-|z-|top-|bottom-|left-|right-|overflow|whitespace|tracking|leading|uppercase|tabular|items-|justify-|shrink|grow|basis|col-|row-|place-|self-|order-|sr-)/.test(s)) continue;
    const t=trString(s);
    if(t===null) out.add(s);
  }
}
const arr=[...out].sort((a,b)=>b.length-a.length);
console.log('untranslated candidates:',arr.length);
console.log(arr.slice(0,120).join('\n'));