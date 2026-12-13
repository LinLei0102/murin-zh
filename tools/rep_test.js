const {trString}=require('../build/trtest.js');
for(const s of ['Known in the Province','Lv.3 · Sells every manual','Sells every manual']) console.log((trString(s)||'MISS')+'  <=  '+s);