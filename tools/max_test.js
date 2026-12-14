const {trString}=require('../build/trtest.js');
for(const s of ['Max 熟练度','Max','Max HP']) console.log((trString(s)||'MISS')+'  <=  '+s);