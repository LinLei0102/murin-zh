const fs=require('fs'), path=require('path');
const dir='site/assets';

for(const f of fs.readdirSync(dir).filter(x=>x.endsWith('.js'))){
  const src=fs.readFileSync(path.join(dir,f),'utf8');
  for(const kw of ['Safe circulations','items stored','In inventory','MUSIC AND EFFECTS','CIRCULATE','ENTER SECLUSION','absorption','Combat XP','pill ready']){
    let i=-1,c=0;
    while((i=src.indexOf(kw,i+1))!==-1 && c<1){ console.log('@'+kw+': '+JSON.stringify(src.slice(Math.max(0,i-150), i+130))); c++; }
  }
}