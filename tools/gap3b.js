const fs=require('fs');
const {trString}=require('../build/trtest.js');
const lits=JSON.parse(fs.readFileSync('build/literals.json','utf8'));
const out=new Set();
for(const l of lits){
  const s=l.raw.trim();
  if(s.length<10||s.length>300) continue;
  if(/[{}<>#]|=>|===|\$\{|\\n|\\t|gl_|vec[234]|texture2D|#if/.test(s)) continue;
  const plainLower=s.split(/\s+/).filter(w=>/^[a-z]{2,}$/.test(w)).length;
  if(plainLower<3) continue;
  if(/[-\/][a-z0-9]+[-\/]/.test(s) && plainLower<5) continue;
  if(trString(s)!==null) continue;
  out.add(s);
}
const arr=[...out].sort((a,b)=>b.length-a.length);
fs.writeFileSync('build/gap3.json',JSON.stringify(arr,null,1));
console.log('prose candidates',arr.length);
console.log(arr.join('\n'));