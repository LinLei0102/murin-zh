const {trString}=require('../build/trtest.js');
for(const s of ['Cultivating in Closed Room','Cultivating in the Closed Room']) console.log((trString(s)||'MISS')+'  <=  '+s);