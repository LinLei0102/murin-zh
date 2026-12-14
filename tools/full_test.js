const {trString}=require('../build/trtest.js');
for(const s of ['Full in 11h 40min.','Full in 3h.','Full in 25min.','Full in 1m 30s.']) console.log((trString(s)||'MISS')+'  <=  '+s);