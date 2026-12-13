const d=require('../dict/zh.json');
for(const k of ['COMBO','Combo','combo','CHAIN','Chain','chain']) console.log(k,'=>',JSON.stringify(d[k]));