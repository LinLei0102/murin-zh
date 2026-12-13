const fs=require('fs'), path=require('path');
const dir='site/assets';
for(const f of fs.readdirSync(dir).filter(x=>x.endsWith('.js'))){
  const src=fs.readFileSync(path.join(dir,f),'utf8');
  for(const kw of ['Stone Lift','Plum Post Footwork','Horse Stance Breathing','drills ready','DRILLS','UP TO','for Second Rate','Sink and hold']){
    let i=-1,c=0;
    while((i=src.indexOf(kw,i+1))!==-1 && c<1){ console.log(f+' @'+kw+': '+JSON.stringify(src.slice(Math.max(0,i-150), i+180))); c++; }
  }
}