const {trString}=require('../build/trtest.js');
for(const s of ['STAGGERING','The Ferrymaster','STUNNED','幻','傷']) console.log((trString(s)||'(保持原文)')+'  <=  '+s);