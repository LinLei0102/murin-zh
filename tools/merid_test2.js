const {trString}=require('../build/trtest.js');
const cases=['MERIDIANS OPENED','MERIDIANS OPENED · +20% Internal Energy on the next Qi Circulation','+20% Internal Energy on the next Qi Circulation.','Internal Energy on the next Qi Circulation'];
for(const s of cases) console.log((trString(s)||'MISS')+'  <=  '+s);
const parts=['MERIDIANS OPENED · +','20','% Internal Energy on the next Qi Circulation'];
console.log('split:', parts.map(x=>trString(x)||x).join(''));