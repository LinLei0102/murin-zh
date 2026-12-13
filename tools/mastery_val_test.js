const {trString}=require('../build/trtest.js');
const cases=['5 at M12','85% at M12','4 at M6','91% TO M6','DEMONIC CADET SWORD · 91% to M6'];
for(const s of cases) console.log((trString(s)||'MISS')+'  <=  '+s);