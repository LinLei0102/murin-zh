const fs=require('fs'), path=require('path');
const dir='site/assets';
const BT=String.fromCharCode(96);
const keys=['children','label','title','subtitle','hint','description','cue','flavor','empty','text','note','placeholder','aria-label'];
const out=new Map();
for(const f of fs.readdirSync(dir).filter(x=>x.endsWith('.js'))){
  const src=fs.readFileSync(path.join(dir,f),'utf8');
  for(const k of keys){
    const re=new RegExp('(?:^|[^A-Za-z])'+k+'\\s*:\\s*(?:'+BT+'([^'+BT+']{2,200})'+BT+'|"([^"]{2,200})"|\'([^\']{2,200})\'|\\{?get '+k+'\\(\\)\\{\\s*return\\s*'+BT+'([^'+BT+']{2,200})'+BT+')','g');
    let m;
    while((m=re.exec(src))){
      const s=(m[1]||m[2]||m[3]||m[4]||'').trim();
      if(!s||!/[A-Za-z]{2,}/.test(s)) continue;
      if(/[<>{}]|\\n|=>|\$\{/.test(s)) continue;
      if(!out.has(s)) out.set(s, f);
    }
  }
}
const {trString}=require('../build/trtest.js');
const miss=[...out.keys()].filter(s=>trString(s)===null).sort((a,b)=>b.length-a.length);
fs.writeFileSync('build/ui_props_missing.json', JSON.stringify(miss,null,1));
console.log('collected', out.size, 'missing', miss.length);
console.log(miss.slice(0,80).join('\n'));