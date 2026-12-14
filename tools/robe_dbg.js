const {trString}=require('../build/trtest.js');
for(const s of ['River-Guard','River-Guard Coat.','River-Guard Coat','长袍：River-Guard Coat.']) console.log(JSON.stringify(trString(s))+'  <=  '+s);
const t=require('../src/terms.json'); console.log('terms has Guard?', Object.keys(t).filter(k=>/Guard/i.test(k)));