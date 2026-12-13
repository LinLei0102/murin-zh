const {trString}=require('../build/trtest.js');
const cs=['Lv.3 · Epic pills · pills yield +16%','Epic pills','pills yield +16%','Epic','Common','Rare','Legendary'];
for(const s of cs) console.log((trString(s)||'MISS')+'  <=  '+s);