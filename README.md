# 武林世界 Online · 简体中文汉化

> 原游戏：**Murin World Online** — <https://murin-production.up.railway.app/>
> 本仓库只做**文本汉化层**，不含游戏源码，不分发游戏本体。

游戏自带界面是英文（少量汉字装饰），没有任何语言系统。因此本项目采用 **运行时覆盖层（油猴脚本）** 路线：
把游戏资源全量抓到本地 → 从 bundle 与 `/api/catalog` 抽取全部展示字符串 → 编译成词典 → 由油猴脚本在浏览器里按 DOM 文本精确替换，并保留「中/EN」切换用于对照原文。

## 目录

| 路径 | 说明 |
| --- | --- |
| `site/` | **全量提取的游戏资源镜像**：`index.html`、24 个 JS chunk、CSS、`api/catalog.json`、`icons/`、`sect/sect-map.webp`、favicon |
| `MIRROR.md5` | 镜像文件清单与 MD5 |
| `dict/` | 词典源：`in/` 待译分片、`out/` 分片成品、`fix*.txt` 人工修订表、`zh.json` 合并结果 |
| `src/` | 覆盖层引擎 `engine.js`、正则模板 `templates.json`、词级兜底表 `terms.json` |
| `murin-zh.user.js` | **成品油猴脚本**（词典内联，单文件自包含） |
| `glossary.md` | 术语表（游戏名定译、必译统一表、门派/境界/属性译名、标点规范） |
| `TRANSLATION_RULES.md` | 翻译规则（占位符、招式命名、标点、长度） |
| `tools/` | 抽取（`lex.js`）、分片（`shards.js`）、缺口分析（`gap.js`/`gap2.js`/`gap4.js` 反引号全文扫描）、构建（`build_userscript.js`）、爬屏校验（`crawl3.py`）、胶囊标签校验（`check_pills.js`）、镜像（`mirror2.js`） |
| `tests/` | 静态覆盖率校验（`static_check.js`、`corpus_check.js`） |
| `report/` | 验收报告与截图 |

## 安装

**方式一（推荐）**：脚本猫商店一键安装 → <https://scriptcat.org/zh-CN/script-show-page/9615>

**方式二**：从 GitHub raw 安装 → <https://raw.githubusercontent.com/LinLei0102/murin-zh/main/murin-zh.user.js>

**方式三**：手动粘贴完整脚本（见下）（油猴脚本）

1. 浏览器安装 Tampermonkey（脚本管理器）。
2. 打开 Tampermonkey 面板 → **添加新脚本** → 清空模板 → 粘贴 `murin-zh.user.js` 全文 → 保存（当前版本 **v2.9.22**）。
   - 更新已有安装：把新版全文覆盖旧脚本后保存，再对游戏页 **Ctrl+Shift+R** 硬刷新；只刷新页面而脚本没重存，仍会跑旧版本。
3. 打开 <https://murin-production.up.railway.app/>，界面默认即为中文。
4. 切回英文对照：点浏览器工具栏的 **Tampermonkey 图标 → 武林世界 Online 汉化 → 语言：中文 ✓ → 切换为 English**（菜单项会显示当前语言）。再点一次回到中文。
   - 自检版本：控制台执行 `__murinZH.version`，应为 `2.6.1`；`__murinZH.translate('Drills · +1 every 4h')` 应返回「演练 · 每 4 小时 +1」。
   - 首屏若有英文闪一下：看 `__murinZH.bootAt`（脚本启动时刻，毫秒）。正常 `document-start` 下应很小；若是几百毫秒，说明脚本管理器把 `@run-at` 改成了 `document-idle`，请在脚本头保留 `// @run-at document-start`。

> 语言开关完全放在**油猴脚本菜单**里，不往游戏 UI 里塞任何按钮；菜单同时提供「重新扫描当前界面」用于补翻新出现的文本。可选快捷键：`Alt+L` 切换语言、`Alt+R` 重新扫描（脚本管理器无菜单时的兜底）。

## 更新提醒

脚本会读取脚本猫上架的版本号（每 10 分钟最多查一次，走 `GM_xmlhttpRequest` 避开跨域限制）：

- 本地版本落后时，**右下角弹一次提示**：当前版本 / 最新版本，三个按钮 —— **去更新**（打开商店页）、**稍后**（本次关掉，下次刷新再提醒）、**不再提醒**（永久关闭）
- 关掉后可在脚本菜单里重新开启：**版本更新提醒：关 → 开启**
- 开关与最新版本号存在 `localStorage`（`murin-zh-update-hint` / `murin-zh-latest`），不联网上传任何信息

## 玩家名与 NPC 名撞车怎么办

**内置白名单**：`Murin`、`LinLei`、`Zankos`、`Zankas`、`Yu Lan Ge` 这些玩家/门派自建名永远原样保留（改 `src/engine.js` 里的 `NAME_WHITELIST` 即可增删）。

NPC 名（大会选手、比武场对手等）进了词典会被翻译；如果你的角色名/门派名恰好和某个 NPC 重名，用**不译名单**把它排除：

- 油猴菜单 → **把某个名字加入「不译名单」** → 输入你的名字（会立刻把界面上已翻成中文的该名字回退成原文）
- 油猴菜单 → **清空「不译名单」**
- 控制台等价写法：`__murinZH.addSkip('Yu Lan Ge')`、`__murinZH.clearSkip()`、`__murinZH.skipList`

名单存在 `localStorage['murin-zh-skip']`，只对完全相同的整串生效。

## 仓库

<https://github.com/LinLei0102/murin-zh> —— 脚本猫通过「源码同步」跟这个仓库：

- 同步地址：`https://raw.githubusercontent.com/LinLei0102/murin-zh/main/murin-zh.user.js`（必须是 raw 直链，填仓库首页会解析失败）
- push 后由 Webhook 触发自动同步；也可在脚本猫里点「保存并同步一次」手动拉取

## 仓库结构

```
murin-zh.user.js          ← 发布产物（脚本猫/油猴直接装这个）
src/engine.js             ← 运行时引擎（词典、模板、DOM 观察、更新提醒）
src/templates.json        ← 整句模板（"+" 号开头的是正则，第二条是替换式）
src/templates_user.json   ← 允许保留玩家名的模板
src/terms.json            ← 词条兜底
dict/in/  dict/out/       ← 词典分片与合并产物
dict/fixNN.txt            ← 逐批补译（"原文||译文" 每行一条）
tools/                    ← 构建、扫描、验证、发布脚本
tests/                    ← 静态与语料校验
glossary.md               ← 术语表
report/acceptance.md      ← 验收报告（引擎机制与历史问题）
```

体积较大的 `build/`（构建缓存、诊断快照）、`site/`（游戏静态镜像）、`report/screenshots/` 不入库，见 `.gitignore`。

## 发版流程

```bash
# 1. 改词典/模板/引擎后重建
node tools/build_userscript.js      # 产出 murin-zh.user.js
node tests/static_check.js          # 静态校验（半译应为 0）
node tools/emit_trtest.js           # 同步测试用引擎

# 2. 递增 src/engine.js 顶部的 @version 与底部 VERSION 常量（两处一致）

# 3a. 走仓库：提交并推送，脚本猫 Webhook 自动同步
git add -A && git commit -m "vX.Y.Z: …" && git push
# 3b. 或走 API：SCRIPT_CAT_KEY=… node tools/scriptcat_publish.js update
```

## 重新构建

```bash
node tools/fix2_build.js        # 合并 dict/fix*.txt 人工修订表 → dict/out/fixup.json
node tools/build_userscript.js  # 合并所有分片 → dict/zh.json + murin-zh.user.js
node tools/emit_trtest.js       # 导出与脚本同源的翻译函数，供校验使用
```

## 校验

```bash
node tests/static_check.js   # 用 catalog 全量展示字符串跑翻译，输出未译/半译条数
node tests/corpus_check.js   # 用 bundle + 运行时抓到的字符串跑同一套逻辑
node tools/gap.js | node tools/gap2.js   # 从 bundle 里找“未进词典”的英文候选
python tools/crawl3.py       # 真浏览器加载油猴脚本，遍历全部面板/堂口，导出残留英文
```

## 汉化范围与已知限制

- 覆盖：登录/建角色/立门派、主界面九大堂口（门派大厅、闭关室、藏经阁、演武场、丹房、比武堂、医馆、山门、库房）、角色属性面板、装备与栏位、任务与区域叙述、战斗术语、设置面板、信鸽、驻地总览、招式名与武功描述、兵器/装备/丹药/门派套装、竞技场对手、境界与词条。
- 不译：玩家自建的角色名/门派名、id 与存档键、动画实验馆（Animation Lab）里的部分开发标签、three.js 引擎报错文本。
- 游戏内已有的汉字装饰（三流/一流/絕頂/化境/師/練/書/丹/醫/門/囊 等）原样保留，不二次改写。

## 跟版维护

1. `curl https://murin-production.up.railway.app/api/catalog > site/api/catalog.json`，比对 `MIRROR.md5` 找出改动的 chunk（chunk 文件名带 hash，一变即知）。
2. 重新执行 `tools/lex.js` → `tools/gap.js` → `tools/gap2.js`，得到新增未译条目。
3. 新条目追加进 `dict/fix*.txt`（`英文||中文` 一行一条）或新建分片，重新构建。
4. 跑 `python tools/crawl3.py`，残留英文清单必须只剩白名单项（玩家名、`Lv.`、`Online`）。

## 许可与致谢

- 游戏《Murin World Online》的一切权利归原作者所有；本仓库仅提供中文文本覆盖层与提取脚本，不分发游戏本体。
- 术语译名参考武侠/武林通行译法（门派、境界、武功、心法、真气、丹田、轻功等）。
- 字形回退使用系统字体（微软雅黑 / 思源黑体 / 苹方），未内置任何字体文件。
