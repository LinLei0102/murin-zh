const fs=require('fs');
const cat=JSON.parse(fs.readFileSync('site/api/catalog.json','utf8'));
console.log('top keys:', Object.keys(cat).join(', '));
for(const k of Object.keys(cat)){
  const v=cat[k];
  console.log(k, Array.isArray(v)? 'array['+v.length+']' : typeof v);
  if(Array.isArray(v)&&v[0]&&typeof v[0]==='object') console.log('   item keys:', Object.keys(v[0]).join(','));
}
// collect all string values
const strings=new Map();
const walk=(o,path)=>{ if(typeof o==='string'){ strings.set(o,(strings.get(o)||0)+1); return;}
  if(Array.isArray(o)) o.forEach((x,i)=>walk(x,path)); else if(o&&typeof o==='object') for(const k of Object.keys(o)) walk(o[k],path+'.'+k); };
walk(cat,'');
let prose=[...strings.keys()].filter(s=>/\s/.test(s.trim())&&/[A-Za-z]{2,}/.test(s));
console.log('total unique strings', strings.size, 'prose-ish', prose.length);
fs.writeFileSync('build/catalog_strings.json', JSON.stringify([...strings.keys()],null,1));
console.log('--- long texts sample ---');
console.log(prose.sort((a,b)=>b.length-a.length).slice(0,5).join('\n---\n').slice(0,1500));
