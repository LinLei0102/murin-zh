const fs=require('fs'), path=require('path');
const dir='site/assets';
for(const f of fs.readdirSync(dir).filter(x=>x.endsWith('.js'))){
  const src=fs.readFileSync(path.join(dir,f),'utf8');
  for(const kw of ['stored','and effects','Circulate','seclusion','Circular']){
    const low=src.toLowerCase(), k=kw.toLowerCase();
    let i=-1,c=0;
    while((i=low.indexOf(k,i+1))!==-1 && c<1){ console.log(f+' @'+kw+': '+JSON.stringify(src.slice(Math.max(0,i-140), i+120))); c++; }
  }
}