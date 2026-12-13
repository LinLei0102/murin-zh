const fs=require('fs');
const d=JSON.parse(fs.readFileSync('build/segments.json','utf8'));
fs.mkdirSync('dict/in',{recursive:true}); fs.mkdirSync('dict/out',{recursive:true});
const writeShard=(name,arr)=>{ fs.writeFileSync('dict/in/'+name+'.json', JSON.stringify(arr,null,1)); console.log(name, arr.length); };
const chunk=(a,n)=>{ const out=[]; for(let i=0;i<a.length;i+=n) out.push(a.slice(i,i+n)); return out; };
const ns=chunk(d.names, 112); ns.forEach((c,i)=>writeShard('names-'+(i+1), c));
const ps=chunk(d.prose, 40); ps.forEach((c,i)=>writeShard('prose-'+(i+1), c));
fs.writeFileSync('dict/in/ui.json', JSON.stringify(d.ui,null,1));
console.log('ui', d.ui.length);
