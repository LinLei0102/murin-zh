const {trString}=require('../build/trtest.js');
const NB='\u00a0';
const vs=['Emei 门派','Emei  门派','Emei'+NB+'门派','Emei','emei','EMEI 门派','Emei 門派'];
for(const s of vs) console.log(JSON.stringify(s)+' => '+JSON.stringify(trString(s)));