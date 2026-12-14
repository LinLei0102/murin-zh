const {trString}=require('../build/trtest.js');
const mk=(p)=>`Leader, word of what you did at ${p} came down the rivers before you did. The stone merchants pay tribute to whoever clears the road; I kept the Sect's share in Spirit Stones.`;
for(const p of ['Old Ferry Town','Black Pine Pass']) console.log((trString(mk(p))||'MISS'));
for(const s of ['Old Ferry Town: the Murim is talking','Black Pine Pass: the Murim is talking']) console.log((trString(s)||'MISS')+'  <=  '+s);