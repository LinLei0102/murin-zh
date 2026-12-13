const {trString}=require('../build/trtest.js');
const t='Second Rate: the Dantian rose';
const b="I felt the change in your pulse before you told me: Second Rate. The elders of the neighboring sects sent Spirit Stones as a gift, which is how the Murim says 'we are watching'.";
console.log(trString(t)||'MISS');
console.log(trString(b)||'MISS');