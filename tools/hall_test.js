const {trString}=require('../build/trtest.js');
const cs=['Lv.4 · Acupuncture (2 max) · Deep in 2 min','Lv.4 · Purge (2 max) · Pills yield +24%','· Lv.3 (Restored)','Pills yield +24%','Minor sect'];
for(const s of cs) console.log((trString(s)||'MISS')+'  <=  '+s);