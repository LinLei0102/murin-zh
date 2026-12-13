const {trString}=require('../build/trtest.js');
const cases=['Breakthrough! Ascended to Second Rate.','Breakthrough! Ascended to Third Rate.','Win a fight where your Torso or Head dropped to 25% or less.','Current mission and Sect alerts','Inspect Sect Leader','Close inspector'];
for(const s of cases) console.log((trString(s)||'MISS')+'  <=  '+s.slice(0,60));