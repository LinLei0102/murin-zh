const fs=require('fs'), path=require('path'), crypto=require('crypto');
const rows=[];
function walk(dir){
  for(const e of fs.readdirSync(dir,{withFileTypes:true})){
    const p=path.join(dir,e.name);
    if(e.isDirectory()) walk(p);
    else {
      const b=fs.readFileSync(p);
      rows.push(crypto.createHash('md5').update(b).digest('hex')+'  '+p.replace(/\\/g,'/')+'  ('+b.length+' B)');
    }
  }
}
walk('site');
rows.sort();
fs.writeFileSync('MIRROR.md5', rows.join('\n')+'\n');
console.log('files', rows.length);
