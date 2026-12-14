const {trString}=require('../build/trtest.js');
const cs=['刀 SABER · PERFORMS WITH STRENGTH 22/10','劍 SWORD · PERFORMS WITH STRENGTH 22/10','Sword · Performs with Strength 22/10'];
for(const s of cs) console.log((trString(s)||'MISS')+'  <=  '+s);