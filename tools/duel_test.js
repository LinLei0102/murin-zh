const {trString}=require('../build/trtest.js');
const cs=['Duel','生效中 Run · 第 1 幕','第2战 · Round 1: 峨眉（未解锁）','第3战 · Round 2: Peng（未解锁）','第5战 · Semifinal: 南宫夏琳（未解锁）','Run the drills at the Training Yard'];
for(const s of cs) console.log((trString(s)||'(保持原文)')+'  <=  '+s);