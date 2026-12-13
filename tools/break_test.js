const {trString}=require('../build/trtest.js');
const cs=['GUARD BREAK -25 · STANCE BREAK','GUARD BREAK -8','Guard break -25','LinLei · Recovering','Off guard','Murin · Recovering'];
for(const s of cs) console.log((trString(s)||'(保持原文)')+'  <=  '+s);