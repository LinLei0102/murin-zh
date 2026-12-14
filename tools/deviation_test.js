const {trString}=require('../build/trtest.js');
const cs=['The 心魔 won: your reflection knew every strike before you did.','−14.7 yrs of Qi.','走火入魔 Qi Deviation: Deep Wound.'];
for(const s of cs) console.log((trString(s)||'(保持原文)')+'  <=  '+s);