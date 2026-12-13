const {trString}=require('../build/trtest.js');
const cs=['LinLei · Recovering','Murin · Recovering','Recovering','Off guard','Yu Lan Ge Sect'];
for(const s of cs) console.log((trString(s)||'(保持原文)')+'  <=  '+s);