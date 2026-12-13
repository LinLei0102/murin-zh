const fs=require('fs');
const order=['ui','names-1','names-2','names-3','prose-1','prose-2','prose-3','prose-4','prose-5','prose-6','fixup'];
const per={}, seen=new Map(), conflicts=[];
for(const n of order){
  const p='dict/out/'+n+'.json'; if(!fs.existsSync(p)) continue;
  const o=JSON.parse(fs.readFileSync(p,'utf8'));
  per[n]=Object.keys(o).length;
  for(const [k,v] of Object.entries(o)){
    if(seen.has(k) && seen.get(k)!==v) conflicts.push([k,seen.get(k),v]);
    seen.set(k,v);
  }
}
const zh=JSON.parse(fs.readFileSync('dict/zh.json','utf8'));
const lens=Object.values(zh).map(v=>v.length);
const sc=JSON.parse(fs.readFileSync('build/static_check.json','utf8'));
const out={
  dictTotal:Object.keys(zh).length,
  perShard:per,
  crossShardConflicts:conflicts.length,
  conflictSamples:conflicts.slice(0,8),
  avgLen:Math.round(lens.reduce((a,b)=>a+b,0)/lens.length),
  catalog:{total:sc.total, untranslated:sc.untranslated.length, partial:sc.partial.length, untranslatedList:sc.untranslated}
};
fs.writeFileSync('build/metrics.json',JSON.stringify(out,null,1));
console.log(JSON.stringify({dictTotal:out.dictTotal,perShard:per,conflicts:out.crossShardConflicts,avgLen:out.avgLen},null,1));
console.log('conflict sample:',JSON.stringify(conflicts.slice(0,5),null,1).slice(0,600));
