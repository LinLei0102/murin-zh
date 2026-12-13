const fs=require('fs');
const src=fs.readFileSync('site/assets/index-Cojd88qe.js','utf8');
for(const kw of ['XP / drill','Up to +','per drill','drills','IN ']){
  let i=src.indexOf(kw);
  if(i<0){ console.log('@'+kw+': not found'); continue; }
  console.log('@'+kw+': '+JSON.stringify(src.slice(Math.max(0,i-260), i+260)));
}