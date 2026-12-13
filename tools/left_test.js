const {trString}=require('../build/trtest.js');
const cases=['1m 25s left','1m 15s left','3h 59m left','45s left','2h left','5m left'];
for(const s of cases) console.log((trString(s)||'MISS')+'  <=  '+s);