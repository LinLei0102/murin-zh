const {trString}=require('../build/trtest.js');
const cs=['长袍：River-Guard Coat. 更换','River-Guard Coat','Ferry River-Guard','+12% SWIFT: CLASH OF ITS FORMS WHEN ANSWERED','Drills · +1 every 4h','Tu Lan Ge 门派'];
for(const s of cs) console.log((trString(s)||'(保持原文)')+'  <=  '+s);