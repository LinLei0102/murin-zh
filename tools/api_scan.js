const fs=require('fs');
const src=fs.readFileSync('site/assets/index-Cojd88qe.js','utf8');
const calls=new Set();
const re = new RegExp('\\.api\\.[A-Za-z0-9_.]+\\(', 'g');
let m; while((m=re.exec(src))) calls.add(m[0].slice(5,-1));
console.log('api calls (' + calls.size + '):');
console.log([...calls].sort().join('\n'));
