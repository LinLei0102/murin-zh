const fs=require('fs'), path=require('path');
const dir='site/assets';
const kws=['Cheon Ma','Nokrim','Vaira','Demonic Blade','Blood Demon','Flame Hall Captain','Yangtze','Cheon-Gwang','Black Market Saber','Runner-up','Semifinalist','quarterfinals','WEEKLY BRACKET','CLOSES IN','CHALLENGE','snow lotus','herbal brew','Tiger bone','root older'];
const seen=new Set();
for(const f of fs.readdirSync(dir).filter(x=>x.endsWith('.js'))){
  const src=fs.readFileSync(path.join(dir,f),'utf8');
  for(const kw of kws){
    let i=src.indexOf(kw);
    if(i<0) continue;
    const seg=src.slice(Math.max(0,i-160), i+220);
    if(seen.has(kw)) continue; seen.add(kw);
    console.log('@'+kw+': '+JSON.stringify(seg));
  }
}