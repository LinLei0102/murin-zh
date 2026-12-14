const {trString}=require('../build/trtest.js');
const cs=['Peng Dae-ho','Peng Family','Ko Chil-bok','Mu Myeong','Lone Wanderer','丐帮\' Union','Technique ×1.3'];
for(const s of cs) console.log((trString(s)||'MISS')+'  <=  '+s);