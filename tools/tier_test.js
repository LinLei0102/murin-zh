const {trString}=require('../build/trtest.js');
for(const s of ['RENOWNED 门派','Renowned','LOCAL 门派','PROVINCIAL 门派']) console.log((trString(s)||'MISS')+'  <=  '+s);