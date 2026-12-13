const {trString}=require('../build/trtest.js');
const cs=['MERIDIANS OPENED · +20% QI ON THE NEXT QI CIRCULATION','MERIDIANS OPENED · +20% Qi on the next Qi Circulation','% Qi on the next Qi Circulation','MERIDIANS OPEN · +20% QI ON NEXT CIRCULATION'];
for(const s of cs) console.log((trString(s)||'MISS')+'  <=  '+s);