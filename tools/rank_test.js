const {trString}=require('../build/trtest.js');
for(const s of ['Ranking · 江铁拳师','Ranking','Rankings','RANKING']) console.log((trString(s)||'MISS')+'  <=  '+s);