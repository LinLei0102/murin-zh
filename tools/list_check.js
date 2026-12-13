const fs=require('fs');
const {trString}=require('../build/trtest.js');
const raw=fs.readFileSync(process.argv[2],'utf8');
const items=[...raw.matchAll(/'((?:[^'\\]|\\.)*)'/g)].map(m=>m[1].replace(/\\'/g,"'"));
const uniq=[...new Set(items)];
const miss=uniq.filter(s=>trString(s)===null);
console.log('total',uniq.length,'miss',miss.length);
miss.forEach(s=>console.log('M| '+s));