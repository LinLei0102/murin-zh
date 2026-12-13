const {trString}=require('../build/trtest.js');
const cases=['Closed-Door Meditation','CLOSED-DOOR MEDITATION · 100%','Attempts','Attempts 1/1','Attempts '];
for(const s of cases) console.log((trString(s)||'MISS')+'  <=  '+JSON.stringify(s));