const fs=require('fs');
const path=require('path');
// merge dict shards: ui first, then names, then prose (later wins)
const order=['ui','names-1','names-2','names-3','prose-1','prose-2','prose-3','prose-4','prose-5','prose-6','fix11-a','fix11-b','fixup'];
const dict={};
const missing=[];
for(const name of order){
  const p='dict/out/'+name+'.json';
  if(!fs.existsSync(p)){ missing.push(name); continue; }
  let obj;
  try{ obj=JSON.parse(fs.readFileSync(p,'utf8')); }catch(e){ console.log('PARSE FAIL',name,e.message); continue; }
  let n=0;
  for(const [k,v] of Object.entries(obj)){ if(!k||!v) continue; dict[k]=v; n++; }
  console.log('merged',name,n);
}
fs.writeFileSync('dict/zh.json', JSON.stringify(dict,null,1));
console.log('total dict entries', Object.keys(dict).length, 'missing shards:', missing.join(',')||'none');

const engine=fs.readFileSync('src/engine.js','utf8');
const tpl=JSON.parse(fs.readFileSync('src/templates.json','utf8'));
const terms=JSON.parse(fs.readFileSync('src/terms.json','utf8'));
const tplUser=JSON.parse(fs.readFileSync('src/templates_user.json','utf8'));
const out=engine
  .replace('__DICT__', JSON.stringify(dict))
  .replace('__TPL__', JSON.stringify(tpl))
  .replace('__TPL_USER__', JSON.stringify(tplUser))
  .replace('__TERMS__', JSON.stringify(terms));
fs.writeFileSync('murin-zh.user.js', out);
console.log('userscript bytes', Buffer.byteLength(out), 'dict entries', Object.keys(dict).length);
