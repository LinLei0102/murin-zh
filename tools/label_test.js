const {trString}=require('../build/trtest.js');
const cases=[
  '招式 · chain up to 3',
  '招式 · CHAIN UP TO 3',
  'FORMS · CHAIN UP TO 3',
  'DEMONIC CADET SWORD · 91% TO M6',
  'Demonic Cadet Sword · 91% to M6',
  'FORMATION I - THRUST · COMBO',
  'Formation I - Thrust · Combo',
  'Formation III - Parry'
];
for(const s of cases) console.log((trString(s)||'MISS')+'  <=  '+s);