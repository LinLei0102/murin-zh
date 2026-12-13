const {trString}=require('../build/trtest.js');
const cases=[
  '· Qi Clash: a tied Counter between equals becomes a contest of Internal Energy',
  '· Manifested Qi: an art used with a weapon of another style loses no strength',
  "· Invisible Sword: the weapon's material no longer limits the art's power"
];
for(const s of cases) console.log((trString(s)||'MISS')+'  <=  '+s.slice(0,52));