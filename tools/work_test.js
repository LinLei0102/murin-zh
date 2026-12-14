const {trString}=require('../build/trtest.js');
for(const s of ['Work complete','WORK COMPLETE','Works in full once equipped']) console.log((trString(s)||'(保持原文)').slice(0,40)+'  <=  '+s);