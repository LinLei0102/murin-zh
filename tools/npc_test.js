const {trString}=require('../build/trtest.js');
for(const s of ['Crimson Dock Viper','River Iron Brawler','Zankos']) console.log((trString(s)||'(保持原文)')+'  <=  '+s);