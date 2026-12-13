const fs=require('fs'), path=require('path');
const dir='site/assets';
const seen=new Set();
for(const f of fs.readdirSync(dir).filter(x=>x.endsWith('.js'))){
  const src=fs.readFileSync(path.join(dir,f),'utf8');
  for(const kw of ['Click to','Tap to','click to','tap to','Hover to','hover to']){
    let i=-1,c=0;
    while((i=src.indexOf(kw,i+1))!==-1 && c<4){
      const seg=src.slice(Math.max(0,i-100), i+160);
      if(!seen.has(seg)){ seen.add(seg); console.log(kw+': '+JSON.stringify(seg)); }
      c++;
    }
  }
}