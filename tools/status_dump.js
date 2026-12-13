const fs=require('fs');
const src=fs.readFileSync('site/assets/index-Cojd88qe.js','utf8');
for(const key of ['jT={bleed','CT={internalInjury','wT={parry','TT={trade']){
  const i=src.indexOf(key);
  console.log('=== '+key+' ===');
  console.log(src.slice(i, i+900));
}