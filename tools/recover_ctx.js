const fs=require('fs');
const src=fs.readFileSync('site/assets/index-Cojd88qe.js','utf8');
let i=-1,c=0;
while((i=src.indexOf('Recovering',i+1))!==-1 && c<2){ console.log('@Recovering:', JSON.stringify(src.slice(Math.max(0,i-300), i+260))); c++; }