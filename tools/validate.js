const fs=require('fs');
const shards=['names-1','names-2','names-3','prose-1','prose-2','prose-3','prose-4','prose-5','prose-6'];
let totalMiss=0, totalBad=0;
const report=[];
for(const s of shards){
  const inp='dict/in/'+s+'.json', out='dict/out/'+s+'.json';
  if(!fs.existsSync(out)){ report.push(s+': MISSING OUTPUT'); continue; }
  const arr=JSON.parse(fs.readFileSync(inp,'utf8'));
  let obj; try{ obj=JSON.parse(fs.readFileSync(out,'utf8')); }catch(e){ report.push(s+': JSON PARSE ERROR '+e.message); continue; }
  const miss=arr.filter(k=>!(k in obj));
  const extra=Object.keys(obj).filter(k=>arr.indexOf(k)===-1);
  const badPh=[];
  for(const [k,v] of Object.entries(obj)){
    const ph=(x)=>(x.match(/\$\{[^}]*\}|%[sd]|\{[0-9]\}/g)||[]).sort().join(',');
    if(ph(k)!==ph(v)) badPh.push([k,v]);
    if(typeof v!=='string'||!v.trim()) badPh.push([k,'<empty>']);
  }
  totalMiss+=miss.length; totalBad+=badPh.length;
  report.push(s+': in='+arr.length+' out='+Object.keys(obj).length+' miss='+miss.length+' extra='+extra.length+' placeholder-bad='+badPh.length);
  if(miss.length) report.push('   missing: '+miss.slice(0,5).join(' | '));
  if(badPh.length) report.push('   bad: '+badPh.slice(0,5).map(x=>x[0]+' => '+x[1]).join(' | '));
}
console.log(report.join('\n'));
console.log('TOTAL miss', totalMiss, 'bad', totalBad);
