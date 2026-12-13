const {trString}=require('../build/trtest.js');
const a='I felt the change in your pulse before you told me: Second Rate. The elders of the neighboring sects sent Spirit Stones as a gift, which is how the Murim says "we are watching".';
const b="I felt the change in your pulse before you told me: Second Rate. The elders of the neighboring sects sent Spirit Stones as a gift, which is how the Murim says 'we are watching'.";
console.log('double-quote:', trString(a)||'MISS');
console.log('single-quote:', trString(b)||'MISS');