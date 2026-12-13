const fs=require('fs');
const cat=JSON.parse(fs.readFileSync('site/api/catalog.json','utf8'));
const names=new Set(), prose=new Set();
const addN=s=>{ if(typeof s==='string'&&s.trim()&&/[A-Za-z]{2,}/.test(s)&&!/^[a-z0-9-]+$/.test(s)) names.add(s.trim()); };
const addP=s=>{ if(typeof s==='string'&&s.trim()&&/[A-Za-z]{2,}/.test(s)) prose.add(s.trim()); };
const K_NAME=new Set(['name','title']);
const K_PROSE=new Set(['description','intro','outro','text','hint','milestone','gain','perk']);
const walk=(o,key)=>{ if(Array.isArray(o)) return o.forEach(x=>walk(x,key));
  if(o&&typeof o==='object'){ for(const [k,v] of Object.entries(o)){
      if(typeof v==='string'){ if(K_NAME.has(k)||k==='perks'&&false) addN(v); else if(K_PROSE.has(k)) addP(v); else if(!['id','realm','style','slot','rarity','grade','material','nature','category','setId','zoneId','type','key','stat','kind'].includes(k)) { if(/\s/.test(v)) addP(v); else addN(v); } }
      else walk(v,k);
    } }
};
walk(cat,null);
// runtime UI strings
const rt=JSON.parse(fs.readFileSync('build/probe/all_texts.json','utf8'));
const NOISE=/\$\{|#if|#include|#define|rgba\(|vec[234]|PMREM|Cubemap|ToneMapping|EXT_|WEBGL_|keyframe|unsupported|not supported|Stale read|Error preloading|Async validation|extension not supported|but it wasn't found|<[a-z]|ToneMapping|LINEAR_|ACES_|SHADOWMAP|ENVMAP|CINEON|REINHARD|NEUTRAL_|CUSTOM_|USE_|Batching|Attribute|Geometry|Material|Shader|Precision|interpolation for|try\{|catch\{|function |=>|\}\}|\[\]|const |let |return /i;
const ui=new Set();
for(const tag of Object.keys(rt)) for(const t of rt[tag]){
  const s=(t||'').trim(); if(!s||s.length>140) continue;
  if(/[\u4e00-\u9fff]/.test(s)) continue;
  if(NOISE.test(s)) continue;
  if(/^[\d\s.,%/·+:()\-]+$/.test(s)) continue;
  ui.add(s);
}
const data={names:[...names].sort(),prose:[...prose].sort(),ui:[...ui].sort()};
fs.writeFileSync('build/segments.json', JSON.stringify(data,null,1));
console.log('names',data.names.length,'prose',data.prose.length,'ui',data.ui.length);
console.log('--- UI LIST ---');
console.log(data.ui.join(' | '));
