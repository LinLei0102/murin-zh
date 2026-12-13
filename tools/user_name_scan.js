const fs=require('fs'), path=require('path');
const BT=String.fromCharCode(96);
const dir='site/assets';
const pats=[/sectName/,/accountName/,/character\.name/,/\bplayerName\b/,/nameOf/];
const out=new Set();
for(const f of fs.readdirSync(dir).filter(x=>x.endsWith('.js'))){
  const src=fs.readFileSync(path.join(dir,f),'utf8');
  let i=-1;
  while((i=src.indexOf(BT,i+1))!==-1){
    const en=src.indexOf(BT,i+1); if(en===-1) break;
    const s=src.slice(i+1,en); i=en;
    if(s.length<4||s.length>160) continue;
    if(!pats.some(p=>p.test(s))) continue;
    if(!/[A-Za-z]{2,}/.test(s.replace(/\$\{[^}]*\}/g,''))) continue;
    out.add(s);
  }
}
const arr=[...out];
console.log('templates with user names:',arr.length);
console.log(arr.join('\n'));