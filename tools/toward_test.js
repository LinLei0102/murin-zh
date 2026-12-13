const {trString}=require('../build/trtest.js');
const cases=['Closed-Door Meditation · toward Second Rate','Closed-Door Meditation · toward','Closed-Door Meditation · Towards Third Rate'];
for(const s of cases) console.log((trString(s)||'MISS')+'  <=  '+s);