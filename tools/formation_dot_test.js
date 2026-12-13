const {trString}=require('../build/trtest.js');
const cases=['Formation II · Slash · Combo','FORMATION I · THRUST · COMBO','Formation I · Thrust · Combo','Formation III · Parry','Formation IV · Thrust · Finisher','FORMATION II - THRUST · COMBO','CHAIN ×10'];
for(const s of cases) console.log(JSON.stringify(trString(s))+'  <=  '+s);