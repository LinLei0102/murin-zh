const fs=require('fs'), path=require('path'), https=require('https');
const BASE='https://murin-production.up.railway.app';
const cat=JSON.parse(fs.readFileSync('site/api/catalog.json','utf8'));
const paths=new Set();
// 1) 已记录的响应
try{
  const resp=JSON.parse(fs.readFileSync('build/net/responses.json','utf8'));
  for(const u of Object.keys(resp)){
    if(!u.startsWith(BASE)) continue;
    if((resp[u].ct||'').includes('text/html')) continue;
    if(resp[u].status!==200) continue;
    paths.add(u.slice(BASE.length));
  }
}catch(e){}
// 2) 静态入口
['/favicon.png','/favicon.ico','/sect/sect-map.webp','/api/catalog'].forEach(p=>paths.add(p));
// 3) 目录图标：按 catalog id 探测
const groups={arts:[],
  weapons:cat.weapons.map(x=>x.id),
  gear:cat.gear.map(x=>x.id),
  pills:cat.pills?cat.pills.map(x=>x.id):[],
  stats:['agility','attack','clash','combat-experience','cp','defense','hp','mastery','qi','stamina','strength'],
  training:['acupuncture','qi-circulation'],
  masters:['alchemy-hall','arena-hall','closed-room','infirmary','precious-library','training-yard','sect-hall'],
  'pvp-tiers':['earth','heaven','mystic','yellow'],
  decoctions:['herbal-decoction','snow-lotus-decoction','thousand-year-ginseng-decoction','tiger-bone-decoction'],
};
for(const a of (cat.martialArts||[])) groups.arts.push(a.id);
for(const q of (cat.qinggongs||[])) groups.arts.push(q.id);
for(const c of (cat.cultivationTechniques||[])) groups.arts.push(c.id);
for(const [g,ids] of Object.entries(groups)) for(const id of ids) paths.add('/icons/'+g+'/'+id+'.webp');
fs.mkdirSync('build',{recursive:true});
fs.writeFileSync('build/mirror_paths.json',JSON.stringify([...paths].sort(),null,1));
function download(p){
  return new Promise((resolve)=>{
    const dest=path.join('site', p.replace(/^\//,'').replace(/\?.*$/,''));
    if(fs.existsSync(dest)) return resolve([p,200,'exists']);
    fs.mkdirSync(path.dirname(dest),{recursive:true});
    https.get(BASE+p,(res)=>{
      if(res.statusCode!==200){ res.resume(); resolve([p,res.statusCode,'skip']); return; }
      const ws=fs.createWriteStream(dest); res.pipe(ws);
      ws.on('finish',()=>ws.close(()=>resolve([p,200,'ok'])));
    }).on('error',e=>resolve([p,0,e.message]));
  });
}
(async()=>{
  const list=[...paths];
  const res=[];
  for(const p of list) res.push(await download(p));
  const ok=res.filter(r=>r[2]==='ok').length, ex=res.filter(r=>r[2]==='exists').length;
  console.log('paths',list.length,'new',ok,'existing',ex);
  for(const r of res) if(r[2]!=='ok'&&r[2]!=='exists') console.log('  miss',r[0],r[1]);
})();
