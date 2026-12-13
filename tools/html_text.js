const fs=require('fs'), path=require('path');
const {trString}=require('../build/trtest.js');
const dir='site/assets';
const out=new Map();
for(const f of fs.readdirSync(dir).filter(x=>x.endsWith('.js'))){
  const src=fs.readFileSync(path.join(dir,f),'utf8');
  const re=/>([^<>{}]{3,160})</g;
  let m;
  while((m=re.exec(src))){
    let s=m[1].replace(/&amp;/g,'&').replace(/&nbsp;/g,' ').trim();
    if(!/[A-Za-z]{2,}/.test(s)) continue;
    if(/\$\{|["'=;]/.test(s)) continue;
    if(!out.has(s)) out.set(s,f);
  }
}
const miss=[...out.keys()].filter(s=>trString(s)===null).sort((a,b)=>b.length-a.length);
console.log('html-text strings', out.size, 'missing', miss.length);
console.log(miss.slice(0,60).join('\n'));