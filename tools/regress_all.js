const {trString}=require('../build/trtest.js');
const cases=[
  'Emei 门派','Shaolin Vajra Abbot','Shaolin Vaira Abbot','Top 10%','Weekly Bracket· 三流',
  'Formation II · Slash · Combo','DEMONIC CADET SWORD · 91% TO M6','+12% SWIFT: CLASH OF ITS FORMS WHEN ANSWERED',
  '1m 25s left','Attempts 1/1','Closed-Door Meditation · toward Second Rate',
  'Copper Thumb Ring is ready in your inventory','Breakthrough! Ascended to Second Rate.'
];
let miss=0;
for(const s of cases){ const t=trString(s); if(!t) miss++; console.log((t||'MISS')+'  <=  '+s.slice(0,48)); }
console.log('miss count', miss);