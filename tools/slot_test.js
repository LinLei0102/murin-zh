const {trString}=require('../build/trtest.js');
for(const s of ['Slot','Slot ','II','III','IV','Slot II· 开放于二流']) console.log(JSON.stringify(trString(s))+'  <=  '+JSON.stringify(s));