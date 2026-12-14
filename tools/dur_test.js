const {trString}=require('../build/trtest.js');
for(const s of ['6d 21h','2d','1d 2h 30m','3h 59m']) console.log((trString(s)||'(保持原文)')+'  <=  '+s);