const {trString}=require('../build/trtest.js');
const cs=['Steel-plated fighting gloves like those of Gwak Kyung, the Heavy Handed Tiger Tamer of the Hao Sect.',"Blade Mastery: this art's XP raises it too (damage and Clash of all saber arts).",'Emei Sect','Yu Lan Ge Sect','Han Sect','Hao Sect'];
for(const s of cs) console.log((trString(s)||'(保持原文)').slice(0,60)+'  <=  '+s.slice(0,50));