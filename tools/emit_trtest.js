const fs=require('fs');
const engine=fs.readFileSync('src/engine.js','utf8');
const dict=JSON.parse(fs.readFileSync('dict/zh.json','utf8'));
const tpl=JSON.parse(fs.readFileSync('src/templates.json','utf8'));
const tplUser=JSON.parse(fs.readFileSync('src/templates_user.json','utf8'));
const terms=JSON.parse(fs.readFileSync('src/terms.json','utf8'));
const start=engine.indexOf('/* TR-START */'), end=engine.indexOf('/* TR-END */');
const body=engine.slice(start,end);
const D='$';
const pre=[
  'const DICT='+JSON.stringify(dict)+';',
  'const TPL_RAW='+JSON.stringify(tpl)+';',
  'const TERMS='+JSON.stringify(terms)+';',
  'const TPL_USER_RAW='+JSON.stringify(tplUser)+';',
  'const TPLS = TPL_RAW.map(function (p) { return [new RegExp(p[0]), p[1]]; });',
  'const TPLS_USER = TPL_USER_RAW.map(function (p) { return [new RegExp(p[0]), p[1]]; });',
  'const HAS_ASCII = /[A-Za-z]/;',
  'const termKeys = Object.keys(TERMS).sort(function (a, b) { return b.length - a.length; });',
  'const escapeRe = function (s) { return s.replace(/[.*+?^'+D+'{}()|[\]\\\\]/g, \'\\\\'+D+'&\'); };',
  'const TERM_RE = new RegExp(\'\\\\b(\' + termKeys.map(escapeRe).join(\'|\') + \')\\\\b\', \'g\');'
].join('\n');
fs.writeFileSync('build/trtest.js', pre+'\n'+body+'\nmodule.exports={trString:trString,DICT:DICT,TERMS:TERMS,TPLS:TPL_RAW};\n');
console.log('emitted build/trtest.js');
