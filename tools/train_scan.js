const fs=require('fs'), path=require('path');
const dir='site/assets';
for(const f of fs.readdirSync(dir).filter(x=>x.endsWith('.js'))){
  const src=fs.readFileSync(path.join(dir,f),'utf8');
  let i=-1,c=0;
  while((i=src.indexOf('Train',i+1))!==-1 && c<6){ console.log(f+' @Train: '+JSON.stringify(src.slice(Math.max(0,i-120), i+160))); c++; }
}