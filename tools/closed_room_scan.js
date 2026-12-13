const fs=require('fs');
const src=fs.readFileSync('site/assets/index-Cojd88qe.js','utf8');
for(const kw of ['Train in the closed room','ready to circulate','Heal now','on its own in','Turns into']){
  let i=-1,c=0;
  while((i=src.indexOf(kw,i+1))!==-1 && c<2){ console.log('@'+kw+': '+JSON.stringify(src.slice(Math.max(0,i-220), i+200))); c++; }
}