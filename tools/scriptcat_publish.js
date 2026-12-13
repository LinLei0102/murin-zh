#!/usr/bin/env node
// 发布/更新到 ScriptCat（脚本猫）。用法：
//   set SCRIPT_CAT_KEY=sc_pat_xxx && node tools/scriptcat_publish.js update
//   node tools/scriptcat_publish.js create   # 首次创建
//   node tools/scriptcat_publish.js info     # 查看已发布信息
const fs = require('fs');
const path = require('path');
const KEY = process.env.SCRIPT_CAT_KEY;
const ID = process.env.SCRIPT_CAT_ID || '9615';
const API = 'https://scriptcat.org/api/v2';
if (!KEY) { console.error('缺少 SCRIPT_CAT_KEY 环境变量'); process.exit(1); }
const file = path.join(__dirname, '..', 'murin-zh.user.js');
const contentFile = path.join(__dirname, '..', 'build', 'scriptcat_content.md');
const code = fs.readFileSync(file, 'utf8');
const version = (code.match(/@version\s+([0-9.]+)/) || [])[1];
const content = fs.existsSync(contentFile) ? fs.readFileSync(contentFile, 'utf8') : 'Murin World Online 简体中文汉化';
const action = process.argv[2] || 'update';
async function main() {
  if (action === 'info') {
    const r = await fetch(API + '/scripts/' + ID, { headers: { Authorization: 'Bearer ' + KEY } });
    const j = await r.json();
    console.log(JSON.stringify({ id: j.data.id, name: j.data.name, version: j.data.script && j.data.script.version, status: j.data.status }, null, 1));
    return;
  }
  const fd = new FormData();
  fd.set('code', code);   // 必须作为普通字段，不能是文件块（服务端按 string 解析）
  fd.set('content', content);
  if (action === 'create') {
    fd.set('name', '武林世界 Online 汉化');
    fd.set('type', '1'); fd.set('public', '1'); fd.set('unwell', '2');
    const r = await fetch(API + '/scripts', { method: 'POST', headers: { Authorization: 'Bearer ' + KEY }, body: fd });
    console.log(await r.text());
  } else {
    fd.set('version', version);
    fd.set('changelog', process.env.SCRIPT_CAT_CHANGELOG || ('更新至 v' + version));
    const r = await fetch(API + '/scripts/' + ID + '/code', { method: 'PUT', headers: { Authorization: 'Bearer ' + KEY }, body: fd });
    console.log('publish v' + version + ' ->', await r.text());
  }
}
main().catch(function (e) { console.error(e); process.exit(1); });