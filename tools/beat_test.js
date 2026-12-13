const {trString}=require('../build/trtest.js');
const cs=['Beat','Drill timing track','Beat 3/7','Keep the beat steady','On beat'];
for(const s of cs) console.log((trString(s)||'(保持原文)')+'  <=  '+s);