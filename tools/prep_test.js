const {trString}=require('../build/trtest.js');
for(const s of ['Preparing the fight...','Preparing the fight…','Preparing the fight']) console.log((trString(s)||'MISS')+'  <=  '+s);