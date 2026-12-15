# 《武林世界 Online》汉化验收报告

- 原站：<https://murin-production.up.railway.app/>（Murin World Online）
- 定译名：**武林世界 Online**
- 路线：**O 运行时覆盖层**（油猴脚本）+ 全量静态提取做词典。理由：游戏是 Vite/React 打包的 SPA，**没有 i18n 系统**（bundle 中 `locale`/`i18n`/语言 键命中 0），文本硬编码在 chunk 与 `/api/catalog` 里，且上游每次发布会改 chunk hash。
- 成品：`murin-zh.user.js`（单文件、词典内联、无外部请求）

## 1. 全量提取

| 项目 | 数量 | 说明 |
| --- | --- | --- |
| 镜像文件总数 | **146** | `site/`，4.6 MB |
| JS chunk | 24 + 入口 `index.html` | 含 `fighterPose`(672 KB)、`arenaScene`(118 KB) 等懒加载块 |
| CSS | 1 | `index-2RedZHkr.css`（77 KB） |
| 数据接口 | 1 | `/api/catalog`（212 KB）：境界、武功、心法、轻功、兵器、装备、套装、区域、势力、竞技场对手、丹药、词条 |
| 图标/地图 | 114 + 1 | `/icons/{arts,weapons,gear,pills,stats,training,masters,pvp-tiers,decoctions}/*.webp`、`/sect/sect-map.webp` |
| 清单 | `MIRROR.md5` | 逐文件 MD5，便于跟版 diff |

提取方式：`curl` 拉静态资源 + Playwright 真浏览器记录全部同源响应（`build/net/responses.json`）+ 按 catalog id 探测图标目录。

不可提取项：账号态接口（`/api/character`、`/api/mail` 等）返回 401，属服务端进度数据而非静态资源；其展示文本已由 bundle 字面量覆盖。

## 2. 词典

| 来源 | 条数 |
| --- | --- |
| `ui`：人工整理的界面标签/按钮/表头 | 181 |
| `names-1..3`：武功/兵器/装备/丹药/区域/势力/竞技场对手/招式名 | 334 |
| `prose-1..6`：武功描述、区域叙述、词条、套装效果 | 238 |
| `fix11-a/b`：地图胶囊标签、战斗/修炼提示、界面说明的整句补译 | 109 |
| `fix*.txt`：逐轮补漏（枚举词、效果词条、设置面板、医馆、实验室、伤势等级、冲突消歧） | 250 键 |
| `fix30`：全量 UI 属性串扫描（`children/label/title/hint/description/cue/flavor/empty/notice…`）补译 | 95 |
| **合并后 `dict/zh.json`** | **1597** |

一致性：跨分片同键异译 **5 处**（`Bandit on the road`、`Black Pine Pass`、`Golden Eye Shrine`、`Northern Road`、`Old Ferry Town`），按游戏内实际渲染与术语表统一为：道旁山贼 / 黑松关 / 金瞳神殿 / 北方官道 / 旧渡镇。

术语表见 `glossary.md`：门派/境界/属性/战斗术语全部锁定（门派=门派、境界=三流…空虚境、CP=战力、Qi=真气、Dantian=丹田、Stance=架势、Clash=交锋、Parry=招架…）。

## 3. 覆盖层引擎设计

三层匹配，先精确后模糊，且**拒绝半英半中的输出**：

1. **精确词典**（1597 条）：整串相等才命中，另有归一化索引兜住不可见字符差异；
2. **复合拆分**：按 ` · ` / ` — ` / `: ` / ` / ` 切成子串递归翻译（`Start: Fight 1 · Bandit on the road` → `开始：第 1 战 · 道旁山贼`）；
3. **有序正则模板**（15 条）：`+3% Increased attack speed`、`Lv.5 · 针灸 (1 max, every 4h) · Deep in 4 min`、`Seal of the ${nd(e.sectName)}` 等动态串；
4. **短语级补齐**：对模板/插值留下的英文片段按词典逐段替换（`伤势：Severe` → `伤势：重伤`），并由 clean 规则兜底判定；
5. **整元素合译**（`tryElement`）：React 常把一句话拆成多个相邻文本节点（`Drills · +1 every ` + `4` + `h`、`109 more for Combat Experience Lv ` + `6.`），逐节点翻译会各翻各的、甚至整句都翻不出；此时对「只有文本子节点」的元素按整串翻译一次，再写回单一节点。切回英文时按存的原串逐字还原。
   - **已停用整元素合译**：实测它会和 React 的增量渲染互相踩踏（出现「可自愈为 无恙 ，约需 1m 04s无恙!」这类错位/重复文本）。现在改为「逐节点翻译 + 片段级词条」：把 `Turns into`、`on its own in`、`Drills · +1 every`、`more for Combat Experience Lv` 这类**片段**直接进词典，让相邻文本节点各自译完后自然拼成整句，节点对象一律不动。
   - **不能重建节点**：若要合译，只改现有文本节点的 `nodeValue`（首节点写译文、其余置空），**禁止用 `element.textContent = …`**。React 持有这些文本节点的引用，一旦被替换，下一次 diff 会 `insertBefore(newNode, 已不存在的子节点)` → 抛 `Failed to execute 'insertBefore' on 'Node'`（游戏会弹「出错了！」错误边界）。
   - **重绘要重译**：合译结果缓存在元素上，若框架之后又把内容写回英文（React 重渲染），缓存必须失效重算——否则要等常驻兜底扫描才会翻。现在缓存里同时存译文，比对内容不一致就立即重译；`characterData` / `childList` 两类变更都会触发元素级合译。
   - **不等兜底扫描**：`observer` 之后同帧补扫一次（`requestAnimationFrame` + 微任务），并在每次批量变更后开 1 秒「50 ms 快速补扫」窗口；面板动画结束（`animationend/transitionend`）也补扫一次。
   - 实测：元素首次插入 **3 ms** 出中文；框架重绘回英文后 **69 ms** 内恢复；点开医馆面板后 **80 ms 截图已无任何英文帧**（`build/probe/flash-80ms.png`）。
6. **半译节点分段再译**（`mixedPass`）：React 有时把「已译前缀 + 英文尾巴」合成**同一个文本节点**（如 `战意只由实战而来： 109 more for Combat Experience Lv 6.`），整串既不是英文原句也不匹配模板；此时按「中文段 / 英文段」切分，只把英文段重新走一遍翻译再拼回去；
7. **clean 规则**：任何一步的结果若仍残留 ≥2 个连写拉丁字母（白名单 `Online/Lv./HP/CP/Qi/VS/Esc/ID`），判定不合格、回退不译——避免「After a Dodge: 25% more 闪避 power」这类半翻译。短语补齐时跳过 `Lv / x / EN / VS / ID` 这类缩写，防止把已经正确的 `Lv.6` 二次翻成 `等级.6`。

其它：`MutationObserver` 同步补翻新增节点；翻译 `title/placeholder/aria-label/alt`；不触碰 `SCRIPT/STYLE/textarea/canvas`；原文逐字留存于 `WeakMap`，切英文时**逐字还原**。

## 4. 中英切换入口

- 位置：**油猴脚本菜单**（Tampermonkey 图标 → 「语言：中文 ✓ → 切换为 English」），菜单项实时显示当前语言；同菜单有「重新扫描当前界面」。
- 不移入游戏 UI：脚本不再向页面插入任何语言按钮，游戏界面保持原样。
- 兜底快捷键：`Alt+L` 切换语言、`Alt+R` 重新扫描（脚本管理器不支持菜单时可用）。
- 默认中文；切英文后所有节点逐字恢复原文（实测 `Sect Hall / Closed Room / Library / CP / Mission · Act 1` 全部还原），再切回中文逐字还原译本。
- 设置面板本身也已全中文（设置 / 音频 / 音乐 / 音效 / 开 / 账号 / 保存账号）。

## 5. 验证

### 5.1 静态全量校验（`tests/static_check.js`）

用与油猴脚本**同源**的 `trString`（`build/trtest.js`，由 `tools/emit_trtest.js` 从 `src/engine.js` 抽取，零漂移）跑 catalog 全部展示字符串：

- 展示字符串 **616** 条
- 未命中 **26** 条，全部是内部 id/enum（`pine-trail`、`bandit-camp`、`demonic-cadet-sword` 等），游戏按 id 索引后渲染 `name`，不会出现在界面上
- 半译（译文残留英文）**0** 条

### 5.2 bundle + 运行时语料校验（`tests/corpus_check.js`）

- 语料 **968** 条（bundle 字面量 + 运行时抓到的文本）
- 未命中 123 条，逐条核对**全部为** three.js 着色器源码、Tailwind class 串、路径与引擎报错（非展示文本）
- 半译 **1** 条：一条 Tailwind class 拼接串（同样非展示文本）

### 5.3 真浏览器遍历（`tools/crawl3.py`）

Edge + Playwright 注入成品油猴脚本，遍历设置面板、信鸽、驻地总览 + 九大堂口（门派大厅/闭关室/藏经阁/演武场/丹房/比武堂/医馆/山门/库房），每屏再点开至多 12 个面板按钮，**70 屏**截图 + 残留英文扫描（`build/crawl3.log`）：

- 最终残留 **2** 条：`Murin`（玩家名）、`Han Sect`（玩家自建门派名）——均为用户数据，不属于待译文本。
- 追加复测（`tools/quick_check.py`）：医馆整屏中文（`无恙 / 无伤…/ 针灸在医馆 Lv.2 开放。/ 打通经脉 / 疗伤 / 回元散`），设置面板整屏中文，残留 0
- 运行时无脚本错误：`pageerror` 0 条、`console.error` 0 条，加载后 `document.documentElement[data-mz-lang]="zh"`、`#murin-zh-style` 已注入、`window.__murinZH` 可访问（可自测：控制台执行 `__murinZH.translate("Sect Hall")` → `门派大厅`）

### 5.4 地图胶囊标签专项（用户反馈项）

用户在驻地/世界地图上看到 `门派大厅 / Sect works`、`藏经阁 / In ruins · no master` 这类**两行胶囊**——第一行是堂口名（已译），第二行是**状态副标题**（漏译）。

这类副标题不是静态词，而是由 `sectWorldScene` 里的一批工厂函数返回（`KE(...)`），整个字段从未进入语料。处理方式：

1. 扫描 bundle 中所有 `KE(` 调用，取出 13 条状态标签：`Sect works`、`Works: Sect → Lv.${n}`、`In ruins · no master`、`Pills and purge`、`Technique index`、`Qi Circulation in progress`、`Qi Circulation · Seclusion`、`No wound`、`Wound ${label}`、`Your Realm's challengers beaten` …
2. 逐条译入 `fix10`，并补 `Works: Sect → Lv.N`、`Wound X`、`Level N` 三条模板；
3. 顺带把伤势等级（`Light/Severe/Critical/Deep/Grave/Moderate`）补进 `fix12`。

验证（`tools/check_pills.js`）：`Sect works → 门派营造`、`In ruins · no master → 已成废墟 · 尚无师父`、`Pills and purge → 炼丹与清毒`、`Technique index → 心法目录`、`Wound Severe → 伤势：重伤`。

### 5.5 夹带玩家自建名字的条目（反馈项）

用户截图里的 `Yu Lan Ge Sect`：`Yu Lan Ge` 是玩家自建的宗门名（不译），`Sect` 是要译的部分。这类字符串是「固定词 + 用户数据」拼出来的，普通词典与普通模板都吃不下：

- 普通模板要求译文不残留英文 → 用户名字是英文 → 被 clean 规则拒掉；
- 词典只能整串命中 → 名字一变就失效。

解法：单独一层**用户数据模板**（`src/templates_user.json`，允许保留捕获到的名字）：

| 模式 | 译文 | 例 |
| --- | --- | --- |
| `^(.+?) Sect$` | `$1 门派` | `Yu Lan Ge Sect` → `Yu Lan Ge 门派` |
| `^(.+?) sect compound$` | `$1 门派驻地` | `Han sect compound` → `Han 门派驻地` |
| `^Seal of the (.+)$` | `$1之印` | `Seal of the Han` → `Han之印` |
| `^(.+?) with current equipment$` | `$1 当前装备` | 角色名 + 装备页标题 |
| `^(.+?) circulating Qi$` / `^(.+?) finishing the Qi Circulation$` | `$1 正在行气` / `$1 行气完毕` | 打坐/行气提示 |
| `^(.+?) · Qi ×(.+)$` | `$1 · 真气 ×$2` | 真气倍率条 |
| `^(.+?) is on the road$` | `$1 已上路` | 出征中提示 |
| `^Sect of (.+)$` | `$1 门派` | 反向写法 |

顺带把「非用户数据但夹在句子里的名字」也修了：`Swap <物品>`、`On road · <区域>`、`Act N · <区域>` 这类模板改成先整串套模板、再按 `·` 拆分，并用短语补齐把物品/区域名译进去（`Swap Cotton Martial Robe` → `更换 棉布武袍`、`Act 1 · Old Ferry Town` → `第 1 幕 · 旧渡镇`）。

实测：改前残留在籍条目 `Han Sect`；改后 70 屏遍历残留只剩 `Murin`（玩家角色名），`Han Sect` 渲染为 `Han 门派`。

### 5.6 战斗界面、BUFF 与结算屏（反馈项）

用户截图里大量战斗 HUD 仍是英文（`BACK`、`SOUND`、`STEADY/STAGGERING/WOUNDED/FALLEN`、`BLEED / FIGHT STATUS` 气泡、`DEFEAT`、`NEW MASTER`、`RECEIVED`、`ENLIGHTENMENT`、`RETRY (FROM START)`、`VIEW HISTORY`、`+140 XP · 5 skills`）。

这些不在任何静态语料里——它们是**运行时按注册表拼出来的**。做法是进战斗抓 DOM（`tools/fight_probe3.py` 打到阵亡出结算屏），同时反查 bundle 里的注册表：

| 注册表 | 内容 | 处理 |
| --- | --- | --- |
| 状态图标 `jT` | `Bleed / Chill / Burn / Sealed Acupoint / Illusion / Exposed / Internal Injury / Stunned / Stance Break / Fury`、副标题 `Fight status`、各条 `hint` | 全译（`fix16`） |
| 战斗日志 `wT` / `TT` | `Parried / Dodged / Countered / Traded blows / Release / Trade / Graze` | 全译 |
| 主角活动 `lA` | `Wandering Sect / Cultivating Qi / Drilling Body / Recovering / On Expedition` | 全译（`fix19`） |
| HUD 与结算 | `Back / Sound / Steady / Wounded / Broken / Defeat / Victory / New Master / Received / Enlightenment / Retry…  / View history / Heal (infirmary)` | 全译（`fix13`/`fix15`） |
| 击倒判定 | `Head KO / Torso KO / Limb KO`、`Shattered Wound`、`Incapacitated…` 长提示 | 全译 + 数字模板（`fix17`/`fix18`） |
| 数值条目 | `+71 XP · 1 ↑`、`+140 XP · 5 skills`、`M3`、`Lv 1` | 模板化 |
| 主界面任务托盘 | `Train in the closed room`、`1 pill ready to circulate`、`Wound Deep` | 全译 + 计数模板（`fix20/21`） |
| 闭关室面板 | `Combat XP`、`Qi Circulation`、`Circulate · Circular`、`Safe circulations left (no Qi Deviation):`、`Seclusion opens at Closed Room Lv.2.`、`Enter seclusion`、`(absorption 100%)` | 全译（`fix22/24`） |
| 设置/物品 | `Music and effects`、`In inventory`、`PILL` | 全译 |
| 库房/地图胶囊 | `5 items stored`、`1 pill ready` | 计数模板 |
| 结算按钮 | `再 RETRY…` | 改为「**再次** 重试（从头）/（当前节点）」（`fix23`） |
| 突破进度提示（节点被拆） | `Combat XP only comes from fights:` + 数字 + `more for Combat Experience Lv 6.` | 首尾各一条模板（`还需 109 点升到战意 Lv.6`），整句也留一条模板 |
| 混排残片 | `年 Qi`、`万源真功 · Qi ×1` | 短语补齐的最小长度从 3 降到 2，`Qi` 这类二字单位也能补（`年 真气`） |
| 半译长节点 | `战意只由实战而来： 109 more for Combat Experience Lv 6.`（单节点混合） | 新增 `mixedPass`：按中英边界分段重译英文段 → `战意只由实战而来：还需 109 点升到战意 Lv.6` |
| 演武场面板 | `DRILLS · +1 EVERY 4h`、`UP TO +400 XP / DRILL`、`30 · 32 for Second Rate · cap 41`、`3 drills ready` | 全译 + 模板（`演练 · 每 4 小时 +1`、`每次演练最多 +400 经验`、`30 · 32 达二流 · 上限 41`） |
| 演练条目 | `Stone Lift`、`Plum Post Footwork`、`Horse Stance Breathing`、`Sink and hold`、`Perfect/Good/Miss`、`START` | 举石 / 梅花桩步法 / 马步调息 / 沉身不动 / 完美·良好·失手 / 开始（`fix25`） |
| 行气小游戏 | `Hold`（按住环带）/`Finish`（松手结算）、结算页 `Continue`、`Gain`、`Nothing this time` | 按住 / 完成 / 继续 / 获得 / 这次没有收获（`fix26`） |
| 大小写两副面孔 | DOM 里是 Title Case（`Drills · +1 every 4h`、`Up to +400 XP / drill`、`New: The Training Yard is open`），CSS 才转大写 | 模板改用大小写无关写法（`[Dd][Rr][Ii][Ll][Ll][Ss]` 等），两种形态都能命中（`fix27/28`） |
| 大厅解锁通告 | `NEW: THE TRAINING YARD IS OPEN` 及各大厅同款 | `新：演武场已开放`；`THE X IS OPEN` 一条模板 + 大写厅名表兜底 |
| 演练小游戏 | `Beat 1/3`、`Space / Enter or tap Strike on the gold mark`、`RECORDING...`、`No drills ready: one returns every 4h.` | 第 1/3 拍 / 空格 / 回车，或点「出手」命中金色标记 / 录制中… / 暂无演练可用：每 4 小时恢复一场。 |
| 被拆成多节点的整句 | `Drills · +1 every `+`4`+`h`、`…Combat Experience Lv `+`6.` | 新增 `tryElement` 整元素合译（v1.3.0） |
| 闭关时长胶囊 | `Lv.2 · Seclusion up to 5h` | `Lv.2 · 可闭关至 5 小时`（`fix31`） |
| 营造中提示 | `The Sect is already under construction.` | 门派已在营造中。（`fix33`） |
| 句子碎片 | `Turns into` / `on its own in` / `Drills · +1 every` / `more for Combat Experience Lv` | 片段级词条，按节点自然拼句（`fix34`）；`Drills · +1 every` 译为「演练 · 每回 +1，每隔」，拼上时间即为「演练 · 每回 +1，每隔 4 小时」，**+1 语义不丢** |
| 服务端 NPC 名 | `Cheon Ma's Shadow`、`Nokrim Iron Sovereign`、`Shaolin Vaira Abbot`、`Demonic Blade Guardian`、`Blood Demon Vanguard`、`Flame Hall Captain`、`Mount Hua Sword Elder`、`Yangtze River Reaver`、`Cheon-Gwang Cadet`、`Black Market Saber` | 全部定译（天魔影/绿林铁霸王/少林金刚方丈/魔刀护法/血魔先锋/炎堂统领/华山剑长老/长江劫客/天光剑徒/黑市刀客）。**玩家自建名不在词典 → 一律不动** |
| 赛制与奖励档位 | `WEEKLY BRACKET`、`CLOSES IN 3h 59min`、`CHALLENGE`、`Runner-up`、`Semifinalist`、`Out in the quarterfinals`、`WORKS` | 每周赛制 / 剩余 3 小时 59 分 / 挑战 / 亚军 / 四强 / 止步八强 / 营造中 |
| 汤药描述 | 四款汤药的 flavour 文本（服务端下发） | 全部意译，保留"可支撑 N 场演练"的数值语义 |
| 大会（Wulin）NPC 名 | `Hyeol Sa-gwi`、`Yun Seo-ha`、`Jin Mu-hyeon`、`Monk Hye-gong`、`Han Bing-ah`、`Namgung Ryeon`、`Seol Ha-yeon`、`Northern Ice Palace`、`Namgung Family`、`Emei` | 血沙鬼 / 尹瑞河 / 陈武贤 / 慧空僧 / 韩冰娥 / 南宫莲 / 雪夏妍 / 北海冰宫 / 南宫世家 / 峨眉（`fix49`） |
| 信鸽 | `READ THE MAIL`、`1 letter from the 门派` | 读信 / 1 封来自门派的信（模板带数字） |
| 武器卡 | `LEARNED · MASTERY 6` | 已学会 · 熟练 6 |
| 生效状态标签 | `Active` | 生效中（`Inactive`→未生效，大小写三态都收） |
| 装备换位提示 | `Already in another slot: the two swap places.` | 已在其他栏位：两者互换位置。（带句号与不带句号两种都收） |
| 全大写标签被当成专名 | `GUARD BREAK -25 · STANCE BREAK` 显示成「格挡 BREAK -25 · 破防」：新增的「允许专名残留」把 `BREAK` 当成人名放过 | `accept()` 再加一条：**全大写残留一律拦下**（专名是 `LinLei`/`Murin` 这种混合大小写，全大写只可能是未译标签）；同时补 `GUARD BREAK -N` 数值模板。实测 `破格挡 -25 · 破防` |
| 游戏内更新提醒 | 玩家不会主动去商店更新 | 加载后 2.5 s 查一次商店版本（10 分钟缓存，`GM_xmlhttpRequest` + `@connect scriptcat.org`）；落后则右下角卡片提示「当前 vX · 最新 vY」，提供 **去更新 / 稍后 / 不再提醒**；开关持久化，菜单可重新开启。实测：v2.4.0 对 v9.9.9 正常弹窗，点「不再提醒」后写入 `off` 并关闭，`pageerror` 0 |
| 带玩家名的状态 | `LinLei · Recovering` | LinLei · 疗伤中；引擎的 clean 规则升级为「允许专名残留」：输出里的英文若**原文里本来就有**、且首字母大写、且不是词典词，就放行（玩家名/门派名场景）；`Off guard` 这类词仍会被拦下不半译 |
| 音频设置 | `Effects volume`、`Music volume` | 音效音量 / 音乐音量（另收总音量、静音、已静音） |
| **短语替换污染英文句子**（根因） | `Off guard` 被译成「关 格挡」：`Off`→关、`guard`→格挡 各自命中 | 把 `On/Off` 与被动关键词（Swift/Fury/Flow/Pressure/Execution/Rooted）从**短语替换**里排除，只保留整串命中；被动改走专门路径 `+N% KEYWORD: 描述`（关键词与描述分别查词典后再拼），实测 4 类被动全部正常、`Off guard` 不再被半译 |
| 招式补遗（8 条） | `Sentence of the Hall`、`Back of the Blade`、`Crossed Forearms`、`Demon Hammer`、`Straight Fist`、`Head Taker`、`Spine Chop`、`Rib Hook` | 堂前宣判 / 刀背 / 交臂 / 魔锤 / 直拳 / 取首 / 断脊 / 勾肋；清单 9 条复扫仅剩玩家名 `LinLei` |
| 招式全量（61 条） | `4th Form: Five Tigers Break the Door, Finisher`、`7th Form: Dragon Roars From Afar, Ranged` 等 | 61 个招式名全部定译（五虎破门/龙吟远震/二十四花/千影…）+ 招式类型补 `Ranged`→远程、`Ultimate`→绝招；序数模板从 1–5 扩到 1–10。清单 65 条复扫后仅剩 3 个玩家名 |
| 声望与书商 | `Known in the Province`、`Lv.3 · Sells every manual` | 省内闻名 / Lv.3 · 出售全部秘籍（并预置城中/门内/天下闻名与高深/基础秘籍等变体；这类文案由服务端下发，catalog 里没有） |
| 经脉胶囊第三种写法 | `MERIDIANS OPENED · +20% QI ON THE NEXT QI CIRCULATION`（多一个 `THE`，且用 QI 而非 Internal Energy） | 补 6 条模板覆盖 `OPEN/OPENED` × `QI ON NEXT / QI ON THE NEXT` × 大小写；术语对齐：**QI → 真气**、**Internal Energy → 内力** |
| 经脉胶囊第二种写法 | `MERIDIANS OPEN · +20% QI ON NEXT CIRCULATION`（不是 `OPENED … Internal Energy`，白名单正则只认 `OPENED` 所以没合译） | 白名单放宽为 `/^MERIDIANS OPEN/i`，并补两种写法的整串模板与片段（`% Qi on next circulation` 等）；实测拆成 3 段 / 4 段都输出「经脉已通 · +20% 内力（下次行气）」 |
| **插值语序错位**（根因） | `MERIDIANS OPENED · +20% Internal Energy on the next Qi Circulation` 被 React 拆成 4 段（`…· +` / `20` / `% Internal Energy ` / `on the next Qi Circulation`），逐段翻译必然语序错乱 | 对**白名单静态胶囊**恢复「整元素合译」：把该元素下所有后代文本节点拼起来整体翻译，结果写回第一个文本节点、其余置空（只改 `nodeValue`，不动节点对象，React 安全）。白名单：经脉胶囊 / `Drills · +1 every` / `Seclusion up to` / `Closed-Door Meditation ·`。实测输出「经脉已通 · +20% 内力（下次行气）」，`pageerror` 0 |
| 经脉胶囊 | `MERIDIANS OPENED · +20% Internal Energy on the next Qi Circulation` | 经脉已通 · +20% 内力（下次行气）；把早期那条「内力 +」的错误片段改成「内力（下次行气）」，避免 `+20下次行气内力 + % 真气` 这类错位；另在 `finish()` 把「汉字 + 半角句点」统一为「。」 |
| 清单第二批（18 条） | `Grade`、`In slot I`、`Mastery rises by using the art in fights.`、`OK` | 品阶 / 位于栏位一 / 熟练度通过战斗中使用该武学提升。/ 确定（其余 14 条是符号、单字母、数字，不该翻） |
| 提取器优化（外部工具） | 原脚本把 `·`、`×`、`→`、`▴`、`✕`、`I`、`M`、`11.6k` 也报成「未汉化」 | 交付 `锅巴汉化-文本提取器-2.0.user.js`：表情/箭头/几何符号/零宽字符清洗、纯数字与单字母过滤、要求 ≥2 拉丁字母且含元音、去重归一化；实测页面上 84 条清单过滤到 50 条真实文案、18 条过滤到 5 条 |
| 批量清单（84 条） | 招式 \`1st Form: Cadet's Thrust, Combo\`、关卡 \`Fight 1 · Bandit on the road (won)\`、熟练 \`M10 +14%\`/\`M1/12\`/\`Mastery 1 of 12: what it gives\`、无障碍 \`X. Show what it does\`/\`.Collapse\`、\`-piece\`、\`/s\`、\`Loading\` | 一次清零：补 60 条词条（招式名/招式类型/武学名/关卡名/状态）+ 18 条模板（序数式、\`. Show what it does\`、栏位/心法/轻功前缀、Fight 行、M 值行）。复扫 84 → 剩 26 条全是数字、符号、玩家名 |
| 体魄评分突破门槛 | `131 · 137 for Profound`（bundle 内 `eA()` 拼接：`${t} · ${minBodyScore} for ${realm.label}${cap}`） | `131 · 晋升玄境需 137`；带上限时 `… · 上限 N`；无突破目标时 `131 / No cap` → `131 / 无上限`。新增 2 条带数字捕获的模板 + 1 条词典 `No cap` |
| 比武堂防守战报 | `Log (1)`、`Lost`（源码 `Log (${t})` / `attackerWon ? Lost : Held`，视觉大写由 CSS 完成） | `战报（1）`、`败`；同时补 `Held` → 守住、`Log` → 战报。`Log out` 仍为退出登录，未受影响 |
| **索引懒初始化导致兜底失效**（根因） | `NORM_DICT`/`LC_DICT` 只在 `phrasePass` 里才构建，而三次兜底查找发生在它之前 → 引号差异、NBSP、全角、大小写这类兜底**在首次翻译时全部失效**；这就是「词典里明明有、界面上却不翻」反复出现的原因 | 在 `trCore` 入口就 `buildNormDict()`（同时建好归一化与小写索引）；并把引号统一（`' " “ ” ’ ‘` 一律归一为 `'`），解决 `says "we are watching"` 与 `says 'we are watching'` 不匹配 |
| 新邮件（突破到二流） | `Second Rate: the Dantian rose` + 正文（服务端下发） | 二流：丹田已开 / 还没等你开口，我先从你的脉象里听出来了：二流。邻近各派的宿老送来灵石作贺礼——这就是武林说「我们正看着你」的方式。 |
| 闭关按钮目标 | `Closed-Door Meditation · toward Second Rate`（拆段时是 `Closed-Door Meditation · toward`） | 闭关打坐 · 冲击二流；`toward` 作片段词条（→冲击），境界名走词典，拆段也能拼回 |
| 突破提示 / 成就 / aria | `Breakthrough! Ascended to Second Rate.`、`Win a fight where your Torso or Head dropped to 25% or less.`、`Current mission and Sect alerts`、`Inspect Sect Leader`、`Close inspector` | 突破成功！已晋入二流。/ 在一场战斗中获胜，且躯干或头部曾降至 25% 或更低。/ 当前任务与门派提醒 / 查看掌门 / 关闭查看面板 |
| 闭关按钮与次数 | `CLOSED-DOOR MEDITATION · 100%`、`Attempts 1/1`（DOM 里是 `Closed-Door Meditation · ` + `Attempts ` 两段） | 闭关打坐 · 100% / 次数 1/1（词条 + 片段：`Attempts`→次数，尾部空格已处理） |
| 倒计时短语 | `1m 25s left`、`3h 59m left`、`45s left` | 剩余 1 分 25 秒 / 剩余 3 小时 59 分 / 剩余 45 秒（h/m/s 组合共 6 条模板） |
| 装备提示条（真实文案） | `Copper Thumb Ring is ready in your inventory`（截图里的「…」是 CSS 截断，不是原文） | 铜扳指已在行囊中，可装备；`(.+?) is ready in your inventory` 模板，物品名走词典 |
| 装备提示条 | `EQUIP GEAR FOR THE EMPTY SLOT`、`Copper Thumb Ring is ready …` | 为空栏位装备 / 铜扳指已就绪（`(.+?) is ready\s*(…|\.\.\.)?` 模板，物品名走词典；注意省略号前有空格，早期模板漏了 `\s*` 导致整句不匹配） |
| 战斗结束按钮 | `REPLAY` | **再战**（此处语义是「再打一场该战斗」，不是观战回放；大小写三态都收） |
| 境界不足提醒 | `You are Third Rate — expect to lose; break through in the Closed Room first` | 你现在是三流，硬拼多半要输；先去闭关室突破（境界名走词典，破折号与连字符两种写法都覆盖） |
| 熟练度数值列的语义 | `4 at M6`、`85% at M12`、`91% TO M6`（原文意为「熟练度 6 时该值为 4」「距熟练 6 还差 9%」） | 改译「熟练 6 时 4」「熟练 12 时 85%」「熟练 6 进度 91%」，避免「4 于熟练 6」这种把条件读成方位的表达 |
| 被动描述（全量） | `+12% SWIFT: …`、`+40% FURY: …`、`+25% FLOW: …`、`+15% PRESSURE: …` 等 | 来源是 catalog 的 `martialArts[].effects[].stat`（46 条，已全量核对 0 缺口）；词条化关键词（迅捷/怒意/顺流/压迫/处决/定身）与描述短语，任意 `+N%` 数值由通用模板补 |
| 「同时供给」熟练度 | `Blade Mastery: this art's XP raises it too (damage and Clash of all saber arts).` | 拆成「武器熟练 + 说明」两段：`Sword Mastery`→剑法熟练、`Saber Mastery`→刀法熟练、`Unarmed Mastery`→徒手熟练…；后半句用模板带武器类捕获 |
| 中文标点归一 | 拼接处出现半角冒号「熟练: …」 | `finish()` 统一把「汉字 + 半角冒号」改成全角「：」 |
| 被动描述 | `+40% EXECUTION: ITS FORMS ON AN OPEN TARGET`、`+40% ROOTED: CLASH OF ITS GUARD AND COUNTER` | `+(\d+)% (.+)` 通用模板 + 关键词词条（处决/定身/敞开目标/格挡与反击的交锋） |
| 熟练度说明（带数字） | `Numbers at your M1. Mastery raises…(×0.87 today, ×1.03 at M12).` | 数值按熟练度 $1 计…（模板捕获 M 等级与两个系数），M5/M12 等任意值都能套 |
| 主线按钮 | `MEET ELDER SEO`、`RETURN TO THE 门派` | 拜见徐长老 / 返回门派（`MEET (.+)`、`RETURN TO THE (.+)` 模板，名字走词典；`Elder Seo`→徐长老） |
| 伤势来源长句 | `A defeat (or draw) in a zone, event or Arena, a Qi Deviation or a failed breakthrough.` | 在区域、活动或比武中落败（或打平）、走火入魔，或突破失败。 |
| 交锋加成 | `Clash won takes 4 more Stance` | 交锋获胜额外削 4 点架势（模板带数字） |
| 比武堂胶囊副标题 | `4 challengers of your Realm` | `4 名同境界挑战者`（模板带数字捕获；拆成 `4 ` + `challengers of your Realm` 两段时由片段词条补齐） |
| 标签被拆成「Slot 」+ 数字 | 真实 DOM 文本节点是 `Slot `（罗马数字在相邻元素里），整串词条 `Slot II· …` 命不中 | 补 `Slot`→栏位 片段词条 + `II/III/IV/V` 单节点模板（→ 二/三/四/五）；实测三段节点渲染为「栏位二· 开放于二流」 |
| **分隔符是「·」不是「-」**（根因） | 真实 DOM：`Formation II · Slash · Combo`（中点分隔），而模板只写了 `Formation II - …`（连字符），永远不命中 | 补 10 条中点分隔模板（Title Case 与全大写各 5 条）+ `Formation I…V` 片段词条；实测 `第二式 · 斩 · 连招` |
| 术语统一 | `combo`（小写键）曾是「连击」，与 `Combo`→连招 冲突（小写索引先到先得） | 统一为 **Combo→连招**、**CHAIN→连击**，`CHAIN ×10` 仍为「连击 ×10」 |
| **模板产物被大写卡住**（根因） | `FORMATION I - THRUST · COMBO`：模板已把前缀换成「第一式 -」，但残留的 `THRUST · COMBO` 全大写，短语补齐是**大小写敏感**的，替换不掉 → clean 规则判定残留英文 → 整句回退成原文 | 短语补齐改为 **大小写不敏感**（正则加 `i` + 小写索引兜底）：`THRUST`/`thrust`/`Thrust` 都能命中；实测全大写与 Title Case 均输出「第一式 - 突刺 · 连招」 |
| 标签大小写混排 | `招式 · chain up to 3`（DOM 小写、CSS 转大写）、`Formation I - Thrust · Combo`、`Demonic Cadet Sword · 91% to M6` | 模板补大小写无关写法；罗马数字式改为「第一式/第二式…」，避免 `I`/`II` 被判定为残留英文；`Formation` 系列 10 条模板覆盖 Title Case 与全大写 |
| 境界词条（数组载体） | `Qi Clash: a tied Counter…`、`Manifested Qi: …`、`Invisible Sword: …` | 补译三条；根因是 catalog 里 `realms[].perks` 是**字符串数组**，早期抽取器只处理对象字段、跳过数组元素，已补 `tools/array_scan.js` 专门扫数组载体（复扫后仅剩 id 类 21 条） |
| **旧译文被冻结**（根因） | `Emei 门派` 长期不修：早期词典把 `Emei Sect` 翻成「Emei 门派」（用户模板只译固定词），节点记录里存了这条半译；之后词典补了 `Emei`，但 `applyText` 见「当前文本 === 已记录译文」就直接跳过，永远不会重译 | 加**词典版本戳** `DICT_SIG = VERSION + 词典条数`：戳变了就从**原文**重算，不再信任节点上那条旧译文。同时**用户模板的捕获组也会翻译**（`Emei Sect` → 峨眉 门派，而 `Yu Lan Ge Sect` 仍保留玩家名） |
| 门派名混排 | `Emei 门派`（已翻固定词、残留英文门派名） | `Emei`→峨眉 已在 `fix49`；本轮补 `Emei 门派` 等组合与 NBSP/全角变体验证，四种写法均输出「峨眉 门派」 |
| 玩家名撞车保护 | 若玩家自建名恰好等于某 NPC 名会被翻译 | 新增**不译名单**：油猴菜单「把某个名字加入不译名单」/「清空不译名单」，存 localStorage，命中即原样保留；加入时会把已翻成中文的节点回退成原名。API：`__murinZH.addSkip(name)` / `__murinZH.skipList` |
| 不可见字符/全角（通用能力） | `Top\u00a010%`、`Top 10％`、`Top １０%` 等变体匹配失败 | `normalizeKey` 增加全角数字、全角百分号、NBSP 归一化；模板匹配也先试归一化串；补 `Top`→前 的片段词条 |
| 大小写兜底（通用能力） | DOM 里 `DEMONIC CADET SWORD`、`sword`、`MID` 等与词典 Title Case 不一致 | 新增 `LC_DICT`：归一化后再小写建第三级索引，全大写/全小写都能命中 |
| 武功/招式面板整批 | `Shaolin Vajra Abbot`、`Weekly Bracket· 三流`、`Slot II· 开放于二流`、`打坐: 真气 ×1 in Qi Circulation · ceiling of 60 yrs of Internal Energy`、`FORMATION I - THRUST · COMBO`…`FORMATION IV`、`+20% SWIFT: …`、`FORMS · CHAIN UP TO 3`、`DEMONIC CADET SWORD · 91% TO M6`、`4 at M6`、`85% at M12`、`MID 136%`、熟练度长说明 | 全部补译（`fix47` + 8 条模板）；`Vajra` 拼写与原 `Vaira` 并存 |
| 战斗徽标大小写 | `Guard break -25 · Stance break`（DOM 是 Title Case，CSS 才转大写；之前只收了 `GUARD BREAK`） | 补 `Guard break`/`Stance break` 的 Title Case，徽标现在读「破格挡 -25 · 破防」 |
| 伤势长描述 | `The next zone, event or Arena fight starts with 30% body. … Heals on its own in 5min at Infirmary Lv.1, 30s at Lv.6, or instantly with Recovery Elixir at the Infirmary.` | 带数字的整句模板（分钟/秒/医馆等级自动填入） |
| 比武界面零散词 | `DRINK`（汤药按钮） | 服用（`fix45`）；`REROLL`/`WEEKLY BRACKET` 本已收录 |
| 加载自检 | 无法一眼确认脚本版本 | 控制台启动横幅「武林世界汉化 vX.Y.Z 已加载（词典 N 条）」+ 油猴菜单显示 `｜vX.Y.Z` |
| 战报日志 | `BACK TO`、`GUARD BREAK`、`STANCE BREAK`、`ENEMY`、`CHAIN ×10`、`· 3rd Form: Back of the Blade` | 返回 / 破格挡 / 破防 / 敌 / 连击 ×10 / · 第三招：刀背（`fix43/44`） |
| 归一化匹配 | 全角空格、`’`、`–`、零宽字符导致同名串匹配不上 | 新增 `NORM_DICT`：词典键做归一化后建二级索引，细微字符差异也能命中 |
| 段位名重复 | `天 Heaven Rank` 渲染成「天 天阶」 | 段位英文名映射为零宽字符，只保留游戏自带汉字段位字（天/地/玄/黄），下方 `Top 10%` → 前 10% |
| NPC 名续补 | `Baek Cheon-Gye` | 白千桂（`fix42`） |
| 门派营造/角色/比武面板整批 | `Lv.3 · Seclusion up to 6h · 2 Breakthrough attempts`、`Milestones pay +14% Gold`、`Deep in 3 min, Shattered in 8 min`、`until collected`、`3/6 slots`、`MARTIAL ARTS`/`CULTIVATION TECHNIQUE`、`STR`/`AGI`、`Slot II · opens at 二流`、`REOLL`、`DAILY TICKETS`、`Yellow/Heaven/Earth/Mystic Rank`、`Top 10%`、`1st reach`、`Jade Gate Swordsman`、状态面板长描述 | 全部补译（`fix40/41`）；罗马数字栏位改中文「栏位二/三」，避免 `II` 被判定为残留英文 |
| 被拆成三段的标签 | `Up to +` + 数字 + ` XP / drill`、`+1 IN ` + 时间（React 把插值拆成多个文本节点） | 片段词条：`Up to +`→每次最多 +、`XP / drill`→经验、`+1 IN`→+1 倒计时：；并补 `h/m/s` 单字母单位模板 |
| 下一步引导（服务端下发） | `Run the drills at the Training Yard`、`Circulate Qi in the Closed Room`、`Heal at the Infirmary`、`Buy X at the Y` | 新增 4 条动作模板：`去$1完成演练` / `在$1行气` / `去$1疗伤` / `在$2购买$1`（`fix36`） |
| 医馆疗伤卡 | `Heal now`、`Turns into <X> on its own in <time>`、`Unfit for combat`、`of body in the next fight` | 全译；拆成「可自愈为 … ，约需 …」以适配节点顺序 |
| 计时格式 | `3m 2s`、`45s`、`1h 5m`、`10min` | 模板化 → 3 分 2 秒 / 45 秒 / 1 小时 5 分 |

实测（重新跑一次战斗到「败北」）：

- HUD：`← 返回 / ×1 / ×2 / 音效 / 稳 / 受伤 / 已破 / 真气 / 体力 / 架势`
- 结算：`败北 · 头部重创 / 本轮合计 / 经验 / +71 经验 · 1 ↑ / 等级 2 / 熟练 3 / 剑法熟练 / 力量 / 身法 / 疗伤（医馆）/ 再 重试（从头）/ 再 重试（当前节点）/ 查看历史`
- 残留在册：**0**（只剩玩家名 `Murin`）
- 伤势系统：`Heal the wound at the Infirmary`、`Shattered Wound`、`Incapacitated…` 长提示（含 10min/5min、医馆 Lv.）均按模板带数字译出
- 主界面任务托盘（截图 `10-hub-tray-zh.png`）：`練 在闭关室修炼 / 有 1 枚丹药可行气`、`醫 伤势：深伤 / 4 分 52 秒`、角色徽记 `恢复中`
- 医馆（截图 `11-infirmary-heal-zh.png`）：`伤势：深伤 / 医馆 Lv.1 / 30% 下场战斗中的体魄 / 立即疗伤 / 针灸 / 打通经脉 / 疗伤 / 回元散`

### 5.6b UI 属性串全量补译（第二轮清扫）

按「组件属性」而不是「散文」再扫一遍：把 bundle 里所有 `children / label / title / subtitle / hint / description / cue / flavor / empty / text / note / placeholder / aria-label` 后面的字符串字面量全部抓出来（含 `get xxx(){return \`…\`}` 写法）。

- 命中 **388** 条 UI 串，其中未在词典的 **99** 条（去掉 3 条 CSS 类名）全部补译，例如：
  `Technique ceiling reached`→心法已达上限、`Seclusion costs double`→闭关代价翻倍、`Prize sent to Mailbox`→奖励已寄至信鸽、`Ten Great Masters`→十大宗师、`Seclusion: collect`→闭关：收取、`出關 · Seclusion over`→出关 · 闭关结束、`行 Continue the run`→行 继续此程、`Restore drill`→恢复一场演练、`Qi-projectile`→真气弹、`Weak weapon`→兵器不合、`✓ Cleared`→✓ 已通过、`Swap`→更换、`Yang/Yin`→阳/阴 …
- 复扫后仅剩 **7** 条，全是 CSS 类名（`5-col`、`Grid`、`text-bone-soft` 等），非展示文本
- 另跑一次散文式反引号扫描（≥3 个小写单词），剩余 **89** 条全部是 three.js 引擎报错（控制台输出，不上海报面）
- **第三类载体**：文本直接写在 HTML 模板字面量里（`<span …>Click to inspect Character, Gear &amp; Techniques`），属性扫描抓不到。补了「去标签 + 解实体」的扫描：去掉 `<...>` 与 `\${…}` 后取纯文本段，命中 **2** 条真实文案，补译 `Click to inspect …`、`Tap to see what Mastery gives.`、`Something went wrong!`；复扫仅剩 1 条 TanStack 开发期警告（`Stale read from`），非玩家可见

### 5.7 同类条目全量清扫（举一反三）

针对反馈做了「同族排查」：用 `tools/gap4.js` 对**全部 24 个 chunk** 做反引号原文扫描 + 散文过滤，得到 **196** 条候选 → 去噪后 **110** 条真实游戏文本（战斗招式说明、修炼/闭关说明、堂口提示、失败提示等），分两片译入 `fix11-a/b`。

同时把引号插值导致的残留英文做了根治：新增**短语级替换**（`phrasePass`）——模板/插值留下的英文片段（如 `伤势：Severe`）会用词典逐段补齐，仍然遵守「结果不得残留英文」的 clean 规则。性能实测 2 万次调用 35 ms。

### 5.8 漏翻复查（举一反三）

不只修单条，按「同族排查」把同类一次扫净：

| 触发 | 同族范围 | 处理 |
| --- | --- | --- |
| 医馆 `Healthy / Open Meridians / Cure shop` 未译 | 所有堂口空态与操作按钮 | 扫全部 bundle 字符串，补 `fix.txt` |
| `After a Dodge: 25% more damage…` 半译 | catalog `effects[].stat` 字段整体未被抽取 | 补抽 88 条效果串、译 36 条（`fix5`） |
| 设置面板 `Audio / Account / Save account` 未译 | 从未访问过的面板（信鸽、驻地总览） | 补 `fix6`，并把面板纳入爬屏脚本 |
| `thrust / slash / parry / counter` 未译 | catalog 枚举值（招式类型） | 补 16 条（`fix3`） |
| `Lv.2 · Acupuncture (1 max, every 4h)…` 模板失效 | 模板命中后捕获组仍是英文 | 改为「复合拆分 + 原子模板」，并加 clean 规则 |
| `7th Form:…`、kata 描述、tempo 串未译 | 动画实验馆与 registry 文案 | 补 `fix4` |

## 6. 已知限制

1. 玩家自建的角色名 / 门派名不译（属用户数据）。
2. 动画实验馆（Animation Lab）与 three.js 引擎报错保留英文。
3. 游戏内既有的汉字装饰（三流/絕頂/化境/師/練/書/丹/醫/門/囊 等）原样保留。
4. 战斗主体是 canvas/WebGL；DOM 层的招式名、伤害飘字、按键提示已覆盖，canvas 内直接绘制的文字不在覆盖层能力范围内（实测未发现）。
5. 该游戏进度存于服务端，**不存在可交付的「残局存档」文件**；替代物是本报告的遍历截图（`report/screenshots/`）与可复跑的 `tools/crawl3.py`。

## 7. 复现

```bash
node tools/lex.js site/assets build/literals.json   # 抽取全部字符串字面量
node tools/segments.js                              # 切分 names/prose/ui
node tools/fix2_build.js                            # 合并人工修订表
node tools/build_userscript.js                      # 生成 murin-zh.user.js
node tools/emit_trtest.js                           # 导出同源翻译函数
node tests/static_check.js && node tests/corpus_check.js
python tools/crawl3.py                              # 真浏览器 62 屏残留扫描
```

## 8. 交付物

- `murin-zh.user.js`：油猴脚本 v2.9.22（约 178 KB，1952 条词典内联，已上架 ScriptCat，脚本 ID 9615）
- `锅巴汉化-文本提取器-2.0.user.js`：抓漏翻用的文本提取器（已过滤符号/数字/表情）
- `dict/zh.json`、`dict/in`、`dict/out`、`dict/fix*.txt`：词典与来源
- `site/`、`MIRROR.md5`：游戏全量镜像与清单
- `glossary.md`、`TRANSLATION_RULES.md`：术语表与翻译规则
- `report/screenshots/`：主界面、设置（中/英）、医馆、角色面板、山门任务截图
