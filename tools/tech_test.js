const {trString}=require('../build/trtest.js');
for(const s of ['Technique ×1.3','Technique ×2','Technique','TECHNIQUE']) console.log((trString(s)||'MISS')+'  <=  '+s);