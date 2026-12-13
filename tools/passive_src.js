const fs=require('fs');
const bodies=JSON.parse(fs.readFileSync('build/mail_bodies.json','utf8'));
const out=new Set();
for(const [u,body] of bodies){
  const walk=(o)=>{ if(Array.isArray(o)) return o.forEach(walk);
    if(o&&typeof o==='object'){ for(const v of Object.values(o)){ if(typeof v==='string'){ if(/\bSWIFT\b|\bFURY\b|\bFLOW\b|\bPRESSURE\b|\bROOTED\b|\bEXECUTION\b/.test(v)) out.add(v); } else walk(v);} } };
  try{ walk(JSON.parse(body)); }catch(e){}
}
console.log('sheet passive hits', out.size);
[...out].slice(0,10).forEach(s=>console.log('- '+s.slice(0,100)));
const src=fs.readFileSync('site/assets/index-Cojd88qe.js','utf8');
for(const kw of ['SWIFT','FURY','PRESSURE','ROOTED','EXECUTION']){
  const i=src.indexOf(kw); if(i<0){console.log(kw+': not in bundle'); continue;}
  console.log(kw+': '+JSON.stringify(src.slice(Math.max(0,i-120), i+120)));
}