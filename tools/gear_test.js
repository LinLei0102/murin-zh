const {trString}=require('../build/trtest.js');
const cs=['FULL TODAY','头饰：Demonic Crown. 更换','长袍：Sect Silk Robe. 更换','Demonic Crown','Sect Silk Robe'];
for(const s of cs) console.log((trString(s)||'(保持原文)')+'  <=  '+s);