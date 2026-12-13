const {trString}=require('../build/trtest.js');
const cases=[
  'READ THE MAIL','1 letter from the 门派',
  'LEARNED · MASTERY 6','LearnEd · MASTERY 6',
  '+40% EXECUTION: ITS FORMS ON AN OPEN TARGET',
  '+40% ROOTED: CLASH OF ITS GUARD AND COUNTER',
  'Numbers at your M1. Mastery raises the strength of every Form in the art (×0.87 today, ×1.03 at M12).'
];
for(const s of cases) console.log(JSON.stringify(trString(s))+'  <=  '+s.slice(0,60));