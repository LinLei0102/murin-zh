const t=require('../src/templates.json');
const hits=t.filter(x=>/reflection|yrs of Qi|Qi Deviation/.test(x[0]));
console.log('templates found:', hits.length);
hits.forEach(h=>{
  const re=new RegExp(h[0]);
  console.log(JSON.stringify(h[0]), '=>', re.source);
});
const s='The 心魔 won: your reflection knew every strike before you did.';
const re=new RegExp(hits[0][0]); console.log('match1:', re.test(s));
const s2='走火入魔 Qi Deviation: Deep Wound.';
const re3=new RegExp(hits[2][0]); console.log('match3:', re3.test(s2));