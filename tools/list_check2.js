const fs=require('fs');
const {trString}=require('../build/trtest.js');
const raw=fs.readFileSync(process.argv[2],'utf8');
const items=[];
for(const line of raw.split('\n')){
  const m=line.match(/^\s*(.+?):\s*''\s*,?\s*$/);
  if(!m) continue;
  let k=m[1].trim();
  if(k.startsWith('"')||k.startsWith("'")){ try{ k=JSON.parse(k.startsWith('"')?k:k.replace(/^'|'$/g,'"')); }catch(e){ k=k.slice(1,-1); } }
  items.push(k);
}
const uniq=[...new Set(items)];
const miss=uniq.filter(s=>trString(s)===null);
console.log('total',uniq.length,'miss',miss.length);
miss.forEach(s=>console.log('M| '+JSON.stringify(s)));