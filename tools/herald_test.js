const {trString}=require('../build/trtest.js');
const cs=['武林 Herald','Wulin Herald','THIS WEEK\'S RESULT · 二流','NEXT BRACKET','Champion: 血沙鬼','Champion: 天魔影'];
for(const s of cs) console.log((trString(s)||'MISS')+'  <=  '+s);