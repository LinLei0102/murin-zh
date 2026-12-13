const fs=require('fs');
const raw=fs.readFileSync('site/api/catalog.json','utf8');
const cat=JSON.parse(raw);
const found=[];
const walk=(o,path)=>{ if(Array.isArray(o)) return o.forEach((x,i)=>walk(x,path+'['+i+']'));
  if(o&&typeof o==='object'){ for(const [k,v] of Object.entries(o)){
    if(typeof v==='string' && /snow lotus|Cheon Ma|Runner-up|Semifinalist|quarterfinals/i.test(v)) found.push([path+'.'+k, v.slice(0,140)]);
    else walk(v, path+'.'+k); } } };
walk(cat,'');
console.log('hits', found.length);
found.slice(0,12).forEach(f=>console.log(f[0], '=>', f[1]));
console.log('--- top-level keys ---', Object.keys(cat).join(', '));