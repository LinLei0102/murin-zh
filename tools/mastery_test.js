const {trString}=require('../build/trtest.js');
const cases=["Sword Mastery: this art's XP raises it too (damage and Clash of all sword arts).","Saber Mastery: this art's XP raises it too (damage and Clash of all saber arts).",'+12% SWIFT: CLASH OF ITS FORMS WHEN ANSWERED'];
for(const s of cases) console.log((trString(s)||'MISS')+'  <=  '+s.slice(0,60));