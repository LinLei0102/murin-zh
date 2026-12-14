const {trString}=require('../build/trtest.js');
for(const s of ['2× 下品 少林 灵药','2× 下品 少林灵药','长袍：江卫袍 Coat']) console.log(JSON.stringify(trString(s))+'  <=  '+s);