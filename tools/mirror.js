const fs=require('fs'), path=require('path'), https=require('https');
const BASE='https://murin-production.up.railway.app';
const resp=JSON.parse(fs.readFileSync('build/net/responses.json','utf8'));
const urls=Object.keys(resp).filter(u=>u.startsWith(BASE)).filter(u=>{
  const ct=(resp[u].ct||'');
  if(ct.includes('text/html')) return false;
  return resp[u].status===200;
}).map(u=>u.slice(BASE.length)).filter(p=>p && p!=='/');
// plus known static list
const extra=['/favicon.png','/favicon.ico','/sect/sect-map.webp','/api/catalog'];
const list=[...new Set([...urls, ...extra])];
function download(p){
  return new Promise((resolve)=>{
    const dest=path.join('site', p.replace(/^\//,''));
    fs.mkdirSync(path.dirname(dest),{recursive:true});
    https.get(BASE+p,(res)=>{
      if(res.statusCode!==200){ resolve([p,res.statusCode,'skip']); res.resume(); return; }
      const ws=fs.createWriteStream(dest);
      res.pipe(ws);
      ws.on('finish',()=>{ ws.close(()=>resolve([p,res.statusCode,'ok',fs.statSync(dest).size])); });
    }).on('error',e=>resolve([p,'ERR',e.message]));
  });
}
(async()=>{
  const results=[];
  for(const p of list) results.push(await download(p));
  const ok=results.filter(r=>r[2]==='ok');
  console.log('downloaded',ok.length,'of',list.length);
  for(const r of results) if(r[2]!=='ok') console.log('  fail',r.join(' '));
})();
