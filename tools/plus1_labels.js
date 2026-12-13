const fs=require('fs');
const src=fs.readFileSync('site/assets/index-Cojd88qe.js','utf8');
const BT=String.fromCharCode(96);
const out=new Set();
let i=-1;
while((i=src.indexOf('+1',i+1))!==-1){
  const start=Math.max(0,i-40), seg=src.slice(start, i+40);
  if(/label:|children:/.test(seg)) out.add(seg.replace(/\s+/g,' '));
  if(out.size>12) break;
}
console.log([...out].join('\n'));