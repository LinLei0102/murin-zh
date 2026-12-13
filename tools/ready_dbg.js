const t=require('../src/templates.json');
const e=t.find(x=>/is ready/.test(x[0]));
console.log(JSON.stringify(e));
const {trString}=require('../build/trtest.js');
console.log(JSON.stringify(trString('Copper Thumb Ring is ready …')));
console.log(JSON.stringify(trString('Copper Thumb Ring is ready')));