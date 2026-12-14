const {trString}=require('../build/trtest.js');
for(const s of ['WOUNDED','STEADY','FALLEN','STAGGERING','ENRAGED','INVULNERABLE']) console.log((trString(s)||'(保持原文)')+'  <=  '+s);