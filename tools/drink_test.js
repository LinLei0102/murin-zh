const {trString}=require('../build/trtest.js');
const cs=['Drink Tiger Bone Decoction: +2 drills','Drink Snow Lotus Decoction: +4 drills','Drink Ginseng Decoction: +3 drills','Tiger Bone Decoction'];
for(const s of cs) console.log((trString(s)||'MISS')+'  <=  '+s);