const fs=require('fs');
const {trString}=require('../build/trtest.js');
const bodies=JSON.parse(fs.readFileSync('build/mail_bodies.json','utf8'));
const out=new Set();
for(const [u,b] of bodies){ let j; try{ j=JSON.parse(b); }catch(e){ continue; }
  const walk=(o)=>{ if(Array.isArray(o)) return o.forEach(walk);
    if(o&&typeof o==='object'){ for(const v of Object.values(o)){ if(typeof v==='string'){ if(/[A-Za-z]{3,}/.test(v) && trString(v)===null && v.length>15) out.add(v); } else walk(v);} } };
  walk(j);
}
console.log('missing', out.size);
[...out].slice(0,12).forEach(s=>console.log('M| '+s));