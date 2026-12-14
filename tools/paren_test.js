const {trString}=require('../build/trtest.js');
const half='Leader, the ranking week has closed and your name finished in Yellow Rank (黄). The Murim pays those who hold their position: here is your share. The ladder goes on, and next week has already begun.';
const full=half.replace('(黄)','（黄）');
console.log('half:', (trString(half)||'MISS').slice(0,30));
console.log('full:', (trString(full)||'MISS').slice(0,30));
console.log('其他:', trString('Top １０％')||'MISS', '|', trString('Drills · +1 every 4h')||'MISS');