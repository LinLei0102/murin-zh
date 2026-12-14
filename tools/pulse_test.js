const {trString}=require('../build/trtest.js');
const mk=(r,q)=>`I felt the change in your pulse before you told me: ${r}. The elders of the neighboring sects sent Spirit Stones as a gift, which is how the Murim says ${q}we are watching${q}.`;
for(const r of ['First Rate','Second Rate','Third Rate']) console.log((trString(mk(r,'"'))||'MISS'));