const {trString}=require('../build/trtest.js');
const a="The gong rang three times and the stage fell silent: this week's Wulin Tournament has its owner. Let the whole Murim hear the name of Yu Lan Ge Sect.";
const b="The gong rang three times and the stage fell silent: this week's Wulin Tournament has its owner. Let the whole Murim hear the name of Han Sect.";
console.log((trString(a)||'MISS'));
console.log((trString(b)||'MISS'));