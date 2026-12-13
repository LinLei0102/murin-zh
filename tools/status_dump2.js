const fs=require('fs');
const src=fs.readFileSync('site/assets/index-Cojd88qe.js','utf8');
const i=src.indexOf('jT={bleed');
const seg=src.slice(i, i+2600);
const names=[...seg.matchAll(/name:`([^`]+)`/g)].map(m=>m[1]);
const hints=[...seg.matchAll(/hint:`([^`]+)`/g)].map(m=>m[1]);
console.log('NAMES:', [...new Set(names)].join(' | '));
console.log('HINTS:'); hints.forEach(h=>console.log(' - '+h));