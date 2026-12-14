const {trString}=require('../build/trtest.js');
const s="Steel-plated fighting gloves like those of Gwak Kyung, the Heavy Handed Sword of the North: they turn a blade aside.";
const t=trString(s);
console.log('null?', t===null);
if(t){ const a=[...s], b=[...t]; console.log('len', a.length, b.length); for(let i=0;i<Math.max(a.length,b.length);i++){ if(a[i]!==b[i]){ console.log('first diff at', i, JSON.stringify(a.slice(i,i+25).join('')), '->', JSON.stringify(b.slice(i,i+25).join(''))); break; } } }