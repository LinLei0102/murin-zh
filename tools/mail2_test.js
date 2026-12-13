const {trString}=require('../build/trtest.js');
const cs=['1 letter from the Sect','1 封来自Sect的信','Four were left on the stage and your name was one of them. In the tavern they already argue over who would have won the final.','Han Sect','Yu Lan Ge Sect','Wulin Tournament 2026-12-07: Semifinalist'];
for(const s of cs) console.log((trString(s)||'(保持原文)')+'  <=  '+s.slice(0,70));