const fs=require('fs'), path=require('path');
const dir='site/assets';
for(const f of fs.readdirSync(dir).filter(x=>x.endsWith('.js'))){
  const src=fs.readFileSync(path.join(dir,f),'utf8');
  for(const kw of ['closed room','ready to circulate','Unfit for combat','of body in the next fight']){
    let i=-1,c=0;
    while((i=src.indexOf(kw,i+1))!==-1 && c<1){ console.log(f+' @'+kw+': '+JSON.stringify(src.slice(Math.max(0,i-200), i+160))); c++; }
  }
}