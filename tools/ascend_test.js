const {trString}=require('../build/trtest.js');
const cs=['The 心魔 fell before you. Breakthrough! Ascended to Master.','Learn 12 techniques (Martial Arts, Cultivation, Qinggong and ranged).','Breakthrough! Ascended to Master.'];
for(const s of cs) console.log((trString(s)||'MISS')+'  <=  '+s.slice(0,60));