const fs=require('fs');
const cat=JSON.parse(fs.readFileSync('site/api/catalog.json','utf8'));
const entries=new Map();
const add=(text,kind,src)=>{ if(typeof text!=='string') return; const t=text.trim(); if(!t) return;
  if(!entries.has(t)) entries.set(t,{text:t,kinds:new Set(),srcs:new Set()});
  const e=entries.get(t); e.kinds.add(kind); e.srcs.add(src); };
const isProseish=s=>/\s/.test(s)&&/[A-Za-z]{2,}/.test(s);
const walk=(o,src)=>{ if(typeof o==='string') return; if(Array.isArray(o)) return o.forEach(x=>walk(x,src));
  if(o&&typeof o==='object'){ for(const [k,v] of Object.entries(o)){
      if(typeof v==='string'){
        if(k==='id'||k==='realm'||k==='style'||k==='slot'||k==='rarity'||k==='grade'||k==='material'||k==='nature'||k==='category'){
          // ids/enums: skip unless looks like display text
        } else if(k==='name'||k==='title') add(v,'name',src);
        else if(k==='description'||k==='intro'||k==='outro'||k==='perk'||k==='text'||k==='hint'||k==='milestone'||k==='gain') add(v,'prose',src);
        else if(k==='perks'||k==='effects'||k==='formations'||k==='masteryLevels'||k==='nodes'||k==='bonuses'||k==='pieces'||k==='tiers'||k==='starters'||k==='afflictionHints') { /* recurse below */ }
        else add(v, isProseish(v)?'prose':'label', src);
      } else walk(v,src);
    }
  }
};
walk(cat,'catalog');
// bundle strings via prose.json + literals filter
const lits=JSON.parse(fs.readFileSync('build/literals.json','utf8'));
const engine=/\bTHREE\.|WebGL|gl_FragColor|#define|#include|KeyframeTrack|BufferGeometry|varying |uniform |void main|precision |attribute |Matrix4|Quaternion|Texture|Curve:|PropertyBinding|Interpolant|Euler:|Color:|Material|Shader|Scene|Mesh|Camera|Geometry/i;
const tw=/^(bg|text|border|flex|grid|gap|px|py|pt|pb|pl|pr|mx|my|mt|mb|w|h|size|min|max|rounded|shadow|ring|font|leading|tracking|items|justify|inset|top|bottom|left|right|z|absolute|relative|fixed|sticky|overflow|whitespace|uppercase|animate|chamfer|mask|pointer|select|object|fill|stroke|opacity|transition|duration|origin|rotate|scale|translate|backdrop|outline|order|col|row|space|divide|from|to|via|cursor|touch|aspect|shrink|grow|basis|self|place|content|hidden|inline|block|static|isolate|mix|blur|brightness|contrast|grayscale|sepia|saturate|hue|invert|drop|filter|last|first|odd|even|group|peer|sm|md|lg|xl|hover|focus|active|disabled|dark|motion|print|supports|aria|data|sr)-/;
const pathData=s=>/^[MmLlHhVvCcSsQqTtAaZz][0-9\s.,-]/.test(s.trim());
for(const l of lits){
  const s=l.raw.trim(); if(!s) continue;
  if(s.length>400) continue;
  if(/[\u4e00-\u9fff]/.test(s)) continue;
  if(engine.test(s)||pathData(s)) continue;
  if(/^(https?:)?\/\//.test(s)||s.startsWith('/')||s.startsWith('data:')) continue;
  if(/\.(js|css|png|jpg|svg|woff2?|webp|mp3|json)$/i.test(s)) continue;
  const toks=s.split(/\s+/); if(toks.length<2 && !/^[A-Z]/.test(s)) continue;
  let twn=0; for(const t of toks) if(tw.test(t)) twn++;
  if(toks.length>1 && twn/toks.length>0.4) continue;
  if(/^[a-z0-9_.:-]+$/.test(s) && !/ /.test(s)) continue;
  add(s, isProseish(s)?'prose':'label', 'bundle');
}
const arr=[...entries.values()].map(e=>({text:e.text,kinds:[...e.kinds],srcs:[...e.srcs]}));
arr.sort((a,b)=>b.text.length-a.text.length);
fs.writeFileSync('build/corpus.json', JSON.stringify(arr,null,1));
const byKind={}; for(const e of arr) for(const k of e.kinds) byKind[k]=(byKind[k]||0)+1;
console.log('corpus entries', arr.length, JSON.stringify(byKind));
console.log('prose>60:', arr.filter(e=>e.text.length>60).length);
console.log('sample labels:', arr.filter(e=>e.kinds.includes('label')&&e.text.length<25).slice(0,30).map(e=>e.text).join(' | '));
