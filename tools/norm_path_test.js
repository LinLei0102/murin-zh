const {trString}=require('../build/trtest.js');
console.log('nbsp variant:', trString('Weekly\u00a0Bracket')||'MISS');
console.log('plain:', trString('Weekly Bracket')||'MISS');
console.log('quote variant:', trString('Shaolin Vajra Abbot')||'MISS');