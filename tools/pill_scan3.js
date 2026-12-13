const fs=require('fs');
const src=fs.readFileSync('site/assets/index-Cojd88qe.js','utf8');
const BT=String.fromCharCode(96);
const out=new Set();
const needle='KE('+BT;
let i=-1;
while((i=src.indexOf(needle,i+1))!==-1){
  const st=i+needle.length; const en=src.indexOf(BT, st);
  if(en===-1) break; const s=src.slice(st,en);
  if(s && s.length<=90 && /[A-Za-z]/.test(s)) out.add(s);
}
console.log('KE labels:',out.size);
console.log([...out].join('\n'));
const j=src.indexOf('rD={');
console.log('--- rD block ---');
console.log(src.slice(j, j+900));