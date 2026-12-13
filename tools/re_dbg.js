const re=new RegExp('^(.+?) is ready(\\.\\.\\.|…|\\.)?$');
const s='Copper Thumb Ring is ready …';
console.log('test:', re.test(s));
console.log('codes tail:', [...s.slice(-6)].map(c=>c.charCodeAt(0)).join(','));
const t=require('../src/templates.json').find(x=>/is ready/.test(x[0]));
const re2=new RegExp(t[0]);
console.log('re2 test:', re2.test(s), re2.source);