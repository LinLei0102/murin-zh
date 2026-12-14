const {trString}=require('../build/trtest.js');
const b='Leader, the ranking week has closed and your name finished in Yellow Rank (黄). The Murim pays those who hold their position: here is your share. The ladder goes on, and next week has already begun.';
console.log((trString(b)||'MISS').slice(0,80));
for(const s of ['Season 2026-12-07:','Murin World Online','Yu Lan Ge Sect','Murin']) console.log((trString(s)||'(保持原文)')+'  <=  '+s);