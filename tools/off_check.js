const d=require('../dict/zh.json');
for(const k of ['Off','off','On','on','Off guard']) console.log(k,'=>',JSON.stringify(d[k]));