const fs=require('fs');
const {trString}=require('../build/trtest.js');
const corpus=JSON.parse(fs.readFileSync('build/corpus2.json','utf8'));
const ALLOW=/online|Lv\.?\d*|\bHP\b|\bCP\b|\bQi\b/gi;
function noise(s){
  if(/[<>]/.test(s) && /class=|aria-|style=|<svg|<div/.test(s)) return true;
  if(/#if|#endif|#else|gl_|vec[234]|uniform |varying |precision |void main|matrix|shader|Shader|texture|Texture|worldPosition|mvPosition|transformed|gl_Position/i.test(s)) return true;
  if(/\$\{|=>|function\(|return |const |let |catch|throw |null|undefined|NaN|!==|===|\}\)|\{\{/.test(s)) return true;
  if(/^[a-z0-9_.:/-]+$/.test(s)) return true;
  if(s.length>220) return true;
  return false;
}
let total=0, un=0, part=0;
const unList=[], partList=[];
for(const e of corpus){
  const s=e.text; if(!/[A-Za-z]{2,}/.test(s)) continue;
  if(noise(s)) continue;
  total++;
  const t=trString(s);
  if(t===null){ un++; unList.push(s); continue; }
  const rest=t.replace(ALLOW,'').replace(/[\d.,%+\/·:()×-]+/g,'');
  if(/[A-Za-z]{2,}/.test(rest)){ part++; partList.push(s+' => '+t); }
}
console.log('UI corpus',total,'untranslated',un,'partial',part);
console.log('--- untranslated ---'); console.log(unList.join('\n').slice(0,3000));
console.log('--- partial ---'); console.log(partList.join('\n').slice(0,3000));
