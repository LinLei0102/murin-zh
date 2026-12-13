const fs=require('fs');
const src=fs.readFileSync('site/assets/index-Cojd88qe.js','utf8');
for(const kw of ['+1 ','next drill','drills in','in ${','in`']){
  let i=src.indexOf(kw);
  if(i<0){ console.log('@'+kw+': not found'); continue; }
  console.log('@'+kw+': '+JSON.stringify(src.slice(Math.max(0,i-240), i+240)));
}