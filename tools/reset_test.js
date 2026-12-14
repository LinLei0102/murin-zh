const {trString}=require('../build/trtest.js');
const cs=['1st reach','Last season\'s top 10','Resets 00:00 UTC','Last season\'s top 10.'];
for(const s of cs) console.log((trString(s)||'(保持原文)')+'  <=  '+s);