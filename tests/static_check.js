const fs=require('fs');
const {trString}=require('../build/trtest.js');
const cat=JSON.parse(fs.readFileSync('site/api/catalog.json','utf8'));
const strings=new Set();
const add=s=>{ if(typeof s==='string'&&s.trim()&&/[A-Za-z]{2,}/.test(s)) strings.add(s.trim()); };
const NAME=new Set(['name','title']);
const PROSE=new Set(['description','intro','outro','text','hint','milestone','gain','perk','bonus']);
const SKIP=new Set(['id','realm','style','slot','rarity','grade','material','nature','category','setId','zoneId','type','key','stat','kind','perks','effects','formations','masteryLevels','nodes','bonuses','pieces','tiers','starters','afflictionHints']);
const walk=(o)=>{ if(Array.isArray(o)) return o.forEach(walk);
  if(o&&typeof o==='object'){ for(const [k,v] of Object.entries(o)){
    if(typeof v==='string'){ if(SKIP.has(k)) continue; if(NAME.has(k)||PROSE.has(k)||!SKIP.has(k)) add(v); }
    else walk(v); } } };
walk(cat);
const list=[...strings];
const ALLOW=/online|Lv\.?\d*|\bHP\b|\bCP\b|\bQi\b/gi;
const out={total:0,untranslated:[],partial:[]};
for(const s of list){
  out.total++;
  const t=trString(s);
  if(t===null){ out.untranslated.push(s); continue; }
  const rest=t.replace(ALLOW,'').replace(/[\d.,%+\/·:()×-]+/g,'');
  if(/[A-Za-z]{2,}/.test(rest)) out.partial.push([s,t]);
}
fs.writeFileSync('build/static_check.json',JSON.stringify(out,null,1));
console.log('catalog display strings',out.total,'untranslated',out.untranslated.length,'partial',out.partial.length);
console.log('--- untranslated sample ---'); console.log(out.untranslated.slice(0,25).join('\n'));
console.log('--- partial sample ---'); console.log(out.partial.slice(0,15).map(x=>x[0]+'  =>  '+x[1]).join('\n'));
