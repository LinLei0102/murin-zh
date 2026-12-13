const fs=require('fs');
const {trString}=require('../build/trtest.js');
const bodies=JSON.parse(fs.readFileSync('build/mail_bodies.json','utf8'));
const hit=bodies.find(b=>b[1].includes('Black Pine'));
if(!hit){ console.log('no letter found'); process.exit(0); }
const j=JSON.parse(hit[1]);
const out=new Map();
const walk=(o,p)=>{ if(Array.isArray(o)) return o.forEach((x,i)=>walk(x,p+'['+i+']'));
  if(o&&typeof o==='object'){ for(const [k,v] of Object.entries(o)){ if(typeof v==='string'){ if(/[A-Za-z]{3,} [A-Za-z]{2,}/.test(v)&&trString(v)===null) out.set(v,p+'.'+k); } else walk(v,p+'.'+k);} } };
walk(j,'');
console.log('missing strings in sheet:', out.size);
[...out].slice(0,10).forEach(([s,p])=>console.log(p+' => '+s.slice(0,100)));