const fs=require('fs'), path=require('path');
const {trString}=require('../build/trtest.js');
const BT=String.fromCharCode(96);
const dir='site/assets';
const out=new Set();
for(const f of fs.readdirSync(dir).filter(x=>x.endsWith('.js'))){
  const src=fs.readFileSync(path.join(dir,f),'utf8');
  let i=-1;
  while((i=src.indexOf(BT,i+1))!==-1){
    const en=src.indexOf(BT,i+1); if(en===-1) break;
    const s=src.slice(i+1,en); i=en;
    if(s.length<10||s.length>300) continue;
    if(/[{}<>#]|=>|gl_|vec[234]|#if|#endif|\$\{/.test(s)) continue;
    const plain=s.split(/\s+/).filter(w=>/^[a-z]{2,}$/.test(w)).length;
    if(plain<3) continue;
    const caps=s.split(/\s+/).filter(w=>/^[A-Z]/.test(w)).length;
    if(caps>4) continue;
    if(trString(s)!==null) continue;
    out.add(s);
  }
}
const arr=[...out].sort((a,b)=>b.length-a.length);
fs.writeFileSync('build/gap5.json', JSON.stringify(arr,null,1));
console.log('prose gaps', arr.length);
console.log(arr.slice(0,40).join('\n'));