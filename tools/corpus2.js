const fs=require('fs');
const arr=JSON.parse(fs.readFileSync('build/corpus.json','utf8'));
const drop=s=>{
  if(/^[a-z0-9]+(-[a-z0-9]+)+$/.test(s)) return true;
  if(/^[A-Z][A-Z0-9_]{2,}$/.test(s)) return true;
  if(/^[a-z][a-zA-Z0-9]*$/.test(s)) return true;
  if(/^[A-Za-z]+(\.[A-Za-z0-9_]+)+$/.test(s)) return true;
  if(/^#[0-9a-f]+$/i.test(s)) return true;
  if(/^[\d\s.,%/·-]+$/.test(s)) return true;
  if(/^(true|false|null|undefined|NaN)$/.test(s)) return true;
  return false;
};
let kept=arr.filter(e=>!drop(e.text));
// merge runtime captures
const rt=JSON.parse(fs.readFileSync('build/probe/all_texts.json','utf8'));
const have=new Set(kept.map(e=>e.text));
for(const tag of Object.keys(rt)) for(const t of rt[tag]){
  const s=(t||'').trim(); if(!s||s.length>400) continue;
  if(/[\u4e00-\u9fff]/.test(s)) continue;
  if(/^[\d\s.,%/·+:()-]+$/.test(s)) continue;
  if(drop(s)) continue;
  if(!have.has(s)){ have.add(s); kept.push({text:s,kinds:['runtime'],srcs:['runtime:'+tag]}); }
}
kept.sort((a,b)=>b.text.length-a.text.length);
fs.writeFileSync('build/corpus2.json', JSON.stringify(kept,null,1));
console.log('kept', kept.length);
const labels=kept.filter(e=>e.text.length<=30&&!/\s{2,}/.test(e.text));
console.log('short strings', labels.length);
console.log(labels.map(e=>e.text).join(' | ').slice(0,6000));
