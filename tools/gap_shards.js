const fs=require('fs');
let arr=JSON.parse(fs.readFileSync('build/gap4_clean.json','utf8'));
arr=arr.filter(s=>!/^(Euler:|Color|Material|Sprite|Stack)/.test(s));
const half=Math.ceil(arr.length/2);
fs.mkdirSync('dict/in',{recursive:true});
fs.writeFileSync('dict/in/fix11-a.json',JSON.stringify(arr.slice(0,half),null,1));
fs.writeFileSync('dict/in/fix11-b.json',JSON.stringify(arr.slice(half),null,1));
console.log('a',arr.slice(0,half).length,'b',arr.slice(half).length);