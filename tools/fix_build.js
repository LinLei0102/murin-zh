const fs=require('fs');
const lines=fs.readFileSync('dict/fix.txt','utf8').split(/\r?\n/).filter(l=>l.includes('||'));
const out={};
for(const l of lines){ const i=l.indexOf('||'); const k=l.slice(0,i).trim(), v=l.slice(i+2).trim(); if(!k) continue; out[k]=v; }
fs.writeFileSync('dict/out/fixup.json', JSON.stringify(out,null,1));
console.log('fixup entries', Object.keys(out).length);
