const {trString}=require('../build/trtest.js');
const cases=['You are Third Rate — expect to lose; break through in the Closed Room first','You are Second Rate — expect to lose; break through in the Closed Room first'];
for(const s of cases) console.log((trString(s)||'MISS')+'  <=  '+s);