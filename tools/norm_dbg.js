const d=require('../dict/zh.json');
const key=Object.keys(d).find(k=>k.startsWith('I felt the change'));
const norm=(s)=>String(s).replace(/[\u00a0\u2000-\u200b\u202f\u3000]/g,' ').replace(/[\uff10-\uff19]/g,c=>String.fromCharCode(c.charCodeAt(0)-0xfee0)).replace(/\uff05/g,'%').replace(/[’‘']/g,"'").replace(/["“”„]/g,"'").replace(/[–—−]/g,'-').replace(/\s+/g,' ').trim();
const inp='I felt the change in your pulse before you told me: Second Rate. The elders of the neighboring sects sent Spirit Stones as a gift, which is how the Murim says "we are watching".';
console.log('key quote chars:', [...key].filter(c=>/['"“”’‘]/.test(c)).map(c=>c.charCodeAt(0)));
console.log('input quote chars:', [...inp].filter(c=>/['"“”’‘]/.test(c)).map(c=>c.charCodeAt(0)));
console.log('norm equal:', norm(key)===norm(inp));
console.log('key tail:', JSON.stringify(key.slice(-40)));
console.log('inp tail:', JSON.stringify(inp.slice(-40)));