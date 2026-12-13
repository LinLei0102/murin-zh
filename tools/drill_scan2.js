const fs=require('fs'), path=require('path');
const dir='site/assets';
for(const f of fs.readdirSync(dir).filter(x=>x.endsWith('.js'))){
  const src=fs.readFileSync(path.join(dir,f),'utf8');
  const low=src.toLowerCase();
  for(const kw of ['drills ready','up to ','for second rate','per drill']){
    let i=-1,c=0;
    while((i=low.indexOf(kw,i+1))!==-1 && c<1){ console.log(f+' @'+kw+': '+JSON.stringify(src.slice(Math.max(0,i-170), i+170))); c++; }
  }
}