const fs=require('fs'), path=require('path');
const dir='site/assets';

for(const f of fs.readdirSync(dir).filter(x=>x.endsWith('.js'))){
  const src=fs.readFileSync(path.join(dir,f),'utf8');
  for(const kw of ['Fight status','fight status','Bleed']){
    let i=-1,c=0;
    while((i=src.indexOf(kw,i+1))!==-1 && c<2){
      console.log(f+' @'+kw+': '+JSON.stringify(src.slice(Math.max(0,i-160), i+140)));
      c++;
    }
  }
}