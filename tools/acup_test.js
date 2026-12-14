const {trString}=require('../build/trtest.js');
const cs=['Lv.6 · Acupuncture (3 max) · Deep in 30 s, Shattered in 5 min','30 s','5 min','Lv.4 · Acupuncture (2 max) · Deep in 2 min'];
for(const s of cs) console.log((trString(s)||'(保持原文)')+'  <=  '+s);