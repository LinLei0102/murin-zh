// ==UserScript==
// @name         武林世界 Online 汉化（Murin World Online）
// @namespace    https://murin-production.up.railway.app/
// @version      2.9.22
// @description  Murin World Online 简体中文汉化：运行时覆盖层，默认中文，可在界面内切回英文对照原文
// @author       YG
// @match        https://murin-production.up.railway.app/*
// @run-at       document-start
// @grant        GM_registerMenuCommand
// @grant        GM_unregisterMenuCommand
// @grant        GM_xmlhttpRequest
// @grant        unsafeWindow
// @connect      scriptcat.org
// @icon         https://murin-production.up.railway.app/favicon.png
// @license      MIT
// @supportURL   https://scriptcat.org/zh-CN/script-show-page/9615
// @homepageURL  https://murin-production.up.railway.app/
// @antifeature  none
// ==/UserScript==

(function () {
  'use strict';

  /* ----------------------------- 数据 ----------------------------- */
  const DICT = __DICT__;
  const TPL_RAW = __TPL__;
  const TPL_USER_RAW = __TPL_USER__;
  const TERMS = __TERMS__;

  const TPLS = TPL_RAW.map(function (p) { return [new RegExp(p[0]), p[1]]; });
  // 允许保留玩家自建名字的模板（名字不译，只译固定词）
  const TPLS_USER = TPL_USER_RAW.map(function (p) { return [new RegExp(p[0]), p[1]]; });

  const HAS_ASCII = /[A-Za-z]/;


  const termKeys = Object.keys(TERMS).sort(function (a, b) { return b.length - a.length; });
  const escapeRe = function (s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); };
  const TERM_RE = new RegExp('(?<![A-Za-z-])(' + termKeys.map(escapeRe).join('|') + ')(?![A-Za-z-])', 'g');

  let DICT_SIG = 'v0';   // 词典版本戳（在 VERSION 定义后初始化）
  const LS_KEY = 'murin-zh-lang';
  const LS_SKIP = 'murin-zh-skip';
  // 不译名单：把玩家自建名从这里挂进去，命中则原样保留（应对玩家名与 NPC 名撞车）
  let SKIP_SET = {};
  // 内置白名单：这些是玩家/门派自建名，永远原样保留（用户仍可通过不译名单增补）
  const NAME_WHITELIST = ['Murin', 'LinLei', 'Zankos', 'Zankas', 'Yu Lan Ge'];
  function loadSkip() {
    SKIP_SET = {};
    for (let i = 0; i < NAME_WHITELIST.length; i++) SKIP_SET[NAME_WHITELIST[i]] = 1;
    try {
      const raw = localStorage.getItem(LS_SKIP);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) for (let i = 0; i < arr.length; i++) if (arr[i]) SKIP_SET[String(arr[i]).trim()] = 1;
      }
    } catch (e) {}
  }
  function addSkip(name) {
    const n = String(name || '').trim();
    if (!n) return null;
    loadSkip();
    SKIP_SET[n] = 1;
    try { localStorage.setItem(LS_SKIP, JSON.stringify(Object.keys(SKIP_SET))); } catch (e) {}
    const zh = DICT[n];
    if (zh) restoreByValue(zh, n);   // 已翻成中文的节点回退成原名
    return n;
  }
  // 把已经翻成中文的节点还原成名字原文（加入不译名单时用）
  function restoreByValue(zhText, origText) {
    if (!zhText) return 0;
    let n = 0;
    const w = document.createTreeWalker(document.body || document.documentElement, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = w.nextNode())) {
      if ((node.nodeValue || '').trim() === zhText) { node.nodeValue = node.nodeValue.replace(zhText, origText); n++; }
    }
    return n;
  }

  function clearSkip() {
    try { localStorage.removeItem(LS_SKIP); } catch (e) {}
    loadSkip();
  }
  const state = { lang: 'zh' };

  /* -------------------------- 字符串翻译 -------------------------- */
  /* TR-START */
  const CJK_CHAR = /[\u3400-\u9FFF\u3000-\u303F\uFF01-\uFF60]/;
  const ALLOW_RE = /Online|Lv\.?\d*|\bHP\b|\bCP\b|\bQi\b|\bVS\b|\bEsc\b|\bID\b|\bEN\b|\bUTC\b/g;
  function normalizeKey(s) {
    return String(s)
      .replace(/[\u00a0\u2000-\u200b\u202f\u3000]/g, ' ')
      // 全角 ASCII（含 （）：，％ 与全角数字）统一折成半角，避免「（黄）」与「(黄)」匹配不上
      .replace(/[\uff01-\uff5e]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0xfee0); })
      .replace(/[’‘']/g, "'")
      .replace(/["“”„]/g, "'")
      .replace(/[–—−]/g, '-')
      .replace(/\s+/g, ' ')
      .trim();
  }
  let NORM_DICT = null;
  let LC_DICT = null;
  function buildNormDict() {
    NORM_DICT = {};
    LC_DICT = {};
    const keys = Object.keys(DICT);
    for (let i = 0; i < keys.length; i++) {
      const k = normalizeKey(keys[i]);
      if (!Object.prototype.hasOwnProperty.call(NORM_DICT, k)) NORM_DICT[k] = DICT[keys[i]];
      const lk = k.toLowerCase();
      if (!Object.prototype.hasOwnProperty.call(LC_DICT, lk)) LC_DICT[lk] = DICT[keys[i]];
    }
  }

  function residualEnglish(s) {
    return /[A-Za-z]{2,}/.test(s.replace(ALLOW_RE, '').replace(/[\d.,%+\/·:()×》\-]+/g, ' '));
  }
  // 允许「原文里本来就有的英文」残留（玩家名、门派名等专名），只拦截新冒出来的英文
  function accept(out, src) {
    if (!out || out === src) return null;
    const rest = out.replace(ALLOW_RE, '').replace(/[\d.,%+\/·:()×》\-]+/g, ' ');
    const toks = rest.match(/[A-Za-z]{2,}/g);
    if (toks) {
      const s0 = String(src);
      for (let i = 0; i < toks.length; i++) {
        const tk = toks[i];
        if (s0.indexOf(tk) === -1) return null;                    // 原文没有 → 半译
        if (!/^[A-Z]/.test(tk)) return null;                       // 小写英文 → 半译
        if (/^[A-Z0-9]+$/.test(tk)) return null;                   // 全大写（BREAK/RAGE 这类标签）→ 半译
        if (Object.prototype.hasOwnProperty.call(DICT, tk)) return null; // 词典词没翻掉 → 半译
      }
    }
    return out;
  }

  // 短语级替换：把插值残留的英文片段（如 "伤势：Severe" 的 Severe）按词典补齐
  let PHRASE_RE = null;
  function buildPhraseRe() {
    const SKIP = { Lv: 1, lv: 1, 'Lv.': 1, x: 1, X: 1, EN: 1, VS: 1, ID: 1,
      // 这些词只在特定形态里成立（开关标签 / 被动关键词），参与短语替换会把英文句子搅坏
      On: 1, Off: 1, on: 1, off: 1,
      Swift: 1, Fury: 1, Flow: 1, Pressure: 1, Execution: 1, Rooted: 1,
      Beat: 1, beat: 1, BEAT: 1,
      Run: 1, RUN: 1, run: 1,
      Lost: 1, LOST: 1, lost: 1, Held: 1, HELD: 1, held: 1, Log: 1, LOG: 1, log: 1,   // 只在独立出现时译「行程」，避免污染英文句子   // 「节拍」只在独立出现时才成立，避免污染 "Beat 3/7" 这类句子
      SWIFT: 1, FURY: 1, FLOW: 1, PRESSURE: 1, EXECUTION: 1, ROOTED: 1 };
    const keys = Object.keys(DICT).filter(function (k) {
      if (SKIP[k]) return false;
      if (!/^[A-Za-z][A-Za-z'’ \-]*$/.test(k)) return false;
      if (k.length > 48) return false;
      // 两个字母的键只在白名单里参与短语替换（On/Off 之类会把英文句子污染成「关格挡」）
      if (k.length === 2 && !/^(Qi|HP|CP|XP|MP|Lv|VS|ID|KO)$/.test(k)) return false;
      return k.length >= 2;
    });
    keys.sort(function (a, b) { return b.length - a.length; });
    const esc = keys.map(function (k) { return k.replace(/[.*+?^?${}()|[\]\\]/g, '\\$&'); });
    // 用「前后不是字母或连字符」替代 \b：避免把 River-Guard 里的 Guard 单独换掉
    PHRASE_RE = new RegExp('(?<![A-Za-z-])(' + esc.join('|') + ')(?![A-Za-z-])', 'gi');
  }
  function phrasePass(s) {
    if (!NORM_DICT) buildNormDict();
    if (!PHRASE_RE) buildPhraseRe();
    return s.replace(PHRASE_RE, function (m) {
      if (DICT[m]) return DICT[m];
      const lc = m.toLowerCase();
      /* noop */
      if (LC_DICT && LC_DICT[lc]) return LC_DICT[lc];
      return m;
    });
  }
  function finish(out, src) {
    const t = phrasePass(out)
      .replace(/([\u4e00-\u9fff])\s*:\s*/g, '$1：')
      .replace(/([\u3000-\u303f\u4e00-\u9fff\uff00-\uffef])\s*\.\s*$/, '$1。');
    return accept(t, src);
  }

  // 半译节点：React 可能把「已译前缀 + 英文尾巴」合成一个文本节点，这里按中英边界分段再译
  const CJK_RUN = /([\u3000-\u303f\u4e00-\u9fff\uff00-\uffef]+)/;
  function mixedPass(s) {
    if (!CJK_CHAR.test(s)) return s;
    const parts = s.split(CJK_RUN);
    let changed = false;
    const out = parts.map(function (p) {
      if (!/[A-Za-z]{3,}/.test(p)) return p;
      const t = trString(p);
      if (t) { changed = true; return t; }
      return p;
    }).join('');
    return changed ? out : s;
  }

  const TR_CACHE = new Map();
  function trString(src) {
    const key = String(src);
    if (TR_CACHE.has(key)) return TR_CACHE.get(key);
    const r = trCore(key);
    if (TR_CACHE.size < 5000) TR_CACHE.set(key, r);
    return r;
  }

  function trCore(src) {
    if (!NORM_DICT) buildNormDict();
    const s = String(src).trim();
    if (!s || !HAS_ASCII.test(s)) return null;
    if (typeof SKIP_SET !== 'undefined' && SKIP_SET[s]) return null;   // 不译名单：原样保留
    // 前导分隔符（"· xxx" / "• xxx"）单独剥离后再翻
    const lead = s.match(/^([·•])\s*(.+)$/);
    if (lead) {
      const t0 = trString(lead[2]);
      if (t0) return lead[1] + ' ' + t0;
    }
    // 括号里夹一个汉字段位字（如 "Yellow Rank（黃）"）时，去掉这个装饰再试一次
    if (/[\u3400-\u9fff][）)]|[（(][\u3400-\u9fff]/.test(s)) {
      const bare = s.replace(/\s*[（(]\s*[\u3400-\u9fff]\s*[）)]/g, '').trim();
      if (bare && bare !== s) {
        const t0 = trCore(bare);
        if (t0) return t0;
      }
    }

    if (Object.prototype.hasOwnProperty.call(DICT, s)) return DICT[s];
    // 归一化兜底：全角/半角、连字符、不间断空格、零宽字符等细微差异也能命中
    const norm = normalizeKey(s);
    if (norm !== s && NORM_DICT && Object.prototype.hasOwnProperty.call(NORM_DICT, norm)) return NORM_DICT[norm];
    // 大小写兜底：DOM 里常是全大写/全小写，而词典按 Title Case 收
    if (LC_DICT && Object.prototype.hasOwnProperty.call(LC_DICT, norm.toLowerCase())) return LC_DICT[norm.toLowerCase()];

    // 被动样式 "+N% KEYWORD: 描述" —— 关键词与描述分别查词典，避免它们参与短语替换污染英文句子
    const pm = s.match(/^\+(\d+)% ([A-Za-z][A-Za-z ]+?): (.+)$/);
    if (pm) {
      const kw = trString(pm[2]);
      const desc = trString(pm[3]);
      if (kw && desc) return '+' + pm[1] + '% ' + kw + '：' + desc.replace(/\.$/, '');
    }

    // 先整串套模板（模板常按「主句 + · 副句」组织），套不上再按分隔符拆
    const normForTpl = normalizeKey(s);
    for (let i = 0; i < TPLS.length; i++) {
      if (TPLS[i][0].test(s)) {
        const ok = finish(s.replace(TPLS[i][0], TPLS[i][1]), s);
        if (ok) return ok;
      }
      if (normForTpl !== s && TPLS[i][0].test(normForTpl)) {
        const ok = finish(normForTpl.replace(TPLS[i][0], TPLS[i][1]), s);
        if (ok) return ok;
      }
    }

    const seps = [' · ', ' — ', ' – ', ': ', '：', ' / '];
    for (let k = 0; k < seps.length; k++) {
      const sep = seps[k];
      if (s.indexOf(sep) === -1) continue;
      const parts = s.split(sep);
      let changed = false;
      const out = parts.map(function (p) {
        const t = trString(p);
        if (t) { changed = true; return t; }
        return p;
      }).join(sep === ': ' ? '：' : sep);
      if (changed) { const ok = finish(out, s); if (ok) return ok; }
    }

    for (let u = 0; u < TPLS_USER.length; u++) {
      const mm = s.match(TPLS_USER[u][0]);
      // 捕获组必须像「名字」（短、无常见虚词），否则会把整句当门派名，只译掉后缀造成半译
      // 捕获组若是数字（如 "Learn 12 techniques …"），不用做「像名字」校验
      const g1 = mm && mm[1];
      const nameLike = !g1 || !/^[A-Za-z]/.test(g1) ||
        (/^[A-Za-z][A-Za-z'’\- ]{0,39}$/.test(g1) &&
         !/\b(the|of|and|with|like|those|that|from|for|in|on|a|an)\b/i.test(g1));
      if (nameLike) {
        let out = s.replace(TPLS_USER[u][0], TPLS_USER[u][1]);
        if (out !== s) {
          // 捕获到的名字若本身可译（如门派名 Emei），替换掉；玩家自建名译不出来则原样保留
          for (let gi = 1; gi < mm.length; gi++) {
            const g = mm[gi];
            if (!g) continue;
            const tg = trString(g);
            if (tg && tg !== g) out = out.split(g).join(tg);
          }
          return out;
        }
      }
    }

    // 末尾句点回退（放在模板/整句匹配之后、逐词替换之前，避免被逐词替换抢先给出半译）
    if (/\.$/.test(s) && s.length > 3) {
      const t1 = trCore(s.slice(0, -1));
      if (t1) return t1;
    }

    // 中英混排先处理：把 CJK 之间的 ASCII 片段整体送去翻译，避免被逐词替换拆碎
    const mixed = mixedPass(s);
    if (mixed !== s) { const ok = accept(mixed, s); if (ok) return ok; }

    if (s.indexOf('${') === -1) {
      const ok = finish(s.replace(TERM_RE, function (m) { return TERMS[m] || m; }), s);
      if (ok) return ok;
    }
    return finish(s, s);
  }
  /* TR-END */

  /* --------------------------- DOM 处理 --------------------------- */
  const SKIP_TAGS = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1, CODE: 1, PRE: 1, KBD: 1, SAMP: 1, IFRAME: 1, CANVAS: 1, OPTION: 0 };
  const textStore = new WeakMap();
  const attrStore = new WeakMap();
  const elStore = new WeakMap();   // 元素级合译：orig -> zh
  const elTouched = new Set();     // 便于切回英文时还原

  // 元素级合译：React 常把一句话拆成多个相邻文本节点（数字、单位各占一个），
  // 逐节点翻译会翻不完整；这里把纯文本元素当整串处理一次。
  // 只对这些「静态胶囊」做整元素合译：它们由插值拼成多段、语序与中文相反，逐节点译必然错位
  const SAFE_MERGE = [
    /^MERIDIANS OPEN/i,
    /^Drills · \+1 every/i,
    /^Seclusion up to /i,
    /^Closed-Door Meditation · /i,
  ];
  function tryElement(el) {
    if (!el || el.nodeType !== 1) return;
    const prev = elStore.get(el);
    if (prev) {
      const now = el.textContent;
      if (prev.zh === now) return;      // 已是译文
      elStore.delete(el);
    }
    // 收集该元素下所有后代文本节点（插值常被渲染成多层 span）
    const texts = [];
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null, false);
    let tn;
    while ((tn = w.nextNode())) texts.push(tn);
    if (texts.length < 2) return;
    const combined = texts.map(function (n) { return n.nodeValue; }).join('');
    const trimmed = combined.trim();
    if (!trimmed || !HAS_ASCII.test(trimmed)) return;
    if (!SAFE_MERGE.some(function (re) { return re.test(trimmed); })) return;
    const t = trString(trimmed);
    if (!t) return;
    // 关键：只改文本节点的值，不重建节点。React 持有这些节点引用，
    // 一旦用 textContent 替换，下一次 diff 会 insertBefore 到已不存在的子节点上 → 崩溃。
    const nodes = texts.slice();
    const origVals = nodes.map(function (n) { return n.nodeValue; });
    elStore.set(el, { nodes: nodes, origVals: origVals, zh: t });
    elTouched.add(el);
    nodes[0].nodeValue = t;
    for (let k = 1; k < nodes.length; k++) nodes[k].nodeValue = '';
  }

  function skippable(el) {
    while (el) {
      if (el.nodeType === 1) {
        if (SKIP_TAGS[el.tagName]) return true;
        if (el.getAttribute && el.getAttribute('data-mz-skip') !== null) return true;
      }
      el = el.parentElement || el.parentNode;
    }
    return false;
  }

  function applyText(node) {
    const parent = node.parentElement;
    if (parent && skippable(parent)) return;
    if (window.__mzTrace && window.__mzTrace.length < 400) {
      const cur0 = (node.nodeValue || '').trim();
      if (cur0 && /[A-Za-z]{3,}/.test(cur0)) {
        const res0 = trString(cur0);
        window.__mzTrace.push({
          t: Math.round(performance.now()), kind: 'text', s: cur0.slice(0, 34),
          zh: res0 ? res0.slice(0, 20) : null,
          kids: parent ? parent.children.length : -1,
          stored: textStore.has(node)
        });
      }
    }
    const cur = node.nodeValue;
    if (cur === null || cur === undefined) return;
    // 单个汉字是游戏自带的图标字（稳/幻/傷…），绝对不能改写，否则会把动态状态钉死
    if (/^[\u3400-\u9fff]$/.test(cur.trim())) return;
    const rec = textStore.get(node);

    if (state.lang === 'zh') {
      // 分三种情况：
      // 1) 节点仍是我们写下的译文，且词典没变 → 什么都不做
      // 2) 节点仍是我们写下的译文，但词典升级了 → 用当初的原文重算
      // 3) 节点已被游戏改写（如状态从 STEADY 变成 WOUNDED）→ 当前内容就是新原文
      let src;
      if (rec && rec.zh === cur) {
        if (rec.sig === DICT_SIG) return;
        src = rec.orig;
      } else {
        src = cur;
      }
      const t = trString(src);
      if (t === null) { if (rec) textStore.set(node, { orig: rec.orig, zh: rec.zh, sig: DICT_SIG }); return; }
      textStore.set(node, { orig: src, zh: t, sig: DICT_SIG });
      if (node.nodeValue !== t) node.nodeValue = t;
    } else if (rec && rec.zh === node.nodeValue) {
      node.nodeValue = rec.orig;
    }
  }

  const ATTRS = ['title', 'placeholder', 'aria-label', 'alt'];

  function applyAttrs(el) {
    if (!el || el.nodeType !== 1) return;
    for (let i = 0; i < ATTRS.length; i++) {
      const name = ATTRS[i];
      const val = el.getAttribute(name);
      if (!val || !HAS_ASCII.test(val)) continue;
      let map = attrStore.get(el);
      if (state.lang === 'zh') {
        if (map && map[name] === val) continue;
        const t = trString(val);
        if (t === null) continue;
        if (!map) { map = {}; attrStore.set(el, map); }
        if (!(name in map)) map[name + '_orig'] = val;
        map[name] = t;
        el.setAttribute(name, t);
      } else if (map && map[name] === val) {
        el.setAttribute(name, map[name + '_orig']);
      }
    }
  }

  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { applyText(root); return; }
    if (root.nodeType !== 1) return;
    if (skippable(root)) return;
    if (state.lang === 'zh') {
      tryElement(root);
      const up = root.parentElement;
      if (up && !skippable(up)) tryElement(up);
    }

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    let n;
    while ((n = walker.nextNode())) {
      const pEl = n.parentElement;
      if (state.lang === 'zh' && pEl) {
        tryElement(pEl);
        if (elStore.has(pEl)) continue;   // 整元素已合译，跳过逐节点
      }
      applyText(n);
    }

    if (root.hasAttribute && ATTRS.some(function (a) { return root.hasAttribute(a); })) applyAttrs(root);
    const tagged = root.querySelectorAll('[title],[placeholder],[aria-label],[alt]');
    for (let i = 0; i < tagged.length; i++) applyAttrs(tagged[i]);
  }

  // 本帧内补扫 + 变更后 1 秒快速补扫窗口（收敛迟到文本）
  let rescanQueued = false;
  function scheduleRescan() {
    if (rescanQueued) return;
    rescanQueued = true;
    const run = function () {
      rescanQueued = false;
      if (state.lang !== 'zh') return;
      walk(document.body || document.documentElement);
    };
    if (typeof requestAnimationFrame === 'function') requestAnimationFrame(run);
    setTimeout(run, 0);
  }

  let fastUntil = 0, fastTimer = null;
  function kickFast() {
    fastUntil = Date.now() + 1000;
    if (fastTimer) return;
    fastTimer = setInterval(function () {
      if (Date.now() > fastUntil) { clearInterval(fastTimer); fastTimer = null; return; }
      if (state.lang === 'zh') walk(document.body || document.documentElement);
    }, 50);
  }

  /* ---------------------------- 观察器 ---------------------------- */
  const mo = new MutationObserver(function (records) {
    if (window.__mzTrace && window.__mzTrace.length < 400) {
      window.__mzTrace.push({ t: Math.round(performance.now()), kind: 'mo', n: records.length, types: records.slice(0, 4).map(function (r) { return r.type; }) });
    }
    for (let i = 0; i < records.length; i++) {
      const r = records[i];
      if (r.type === 'characterData') {
        if (state.lang === 'zh') tryElement(r.target.parentElement);
        applyText(r.target);
      } else if (r.type === 'attributes') {
        applyAttrs(r.target);
      } else {
        for (let j = 0; j < r.addedNodes.length; j++) {
          const nd = r.addedNodes[j];
          if (nd.nodeType === 3) {
            if (state.lang === 'zh') tryElement(nd.parentElement);
            applyText(nd);
          } else if (nd.nodeType === 1) {
            walk(nd);
            if (state.lang === 'zh') tryElement(nd.parentElement);
          }
        }
      }
    }
    scheduleRescan();
    kickFast();
  });

  function startObserving() {
    mo.observe(document.documentElement, {
      subtree: true, childList: true, characterData: true,
      attributes: true, attributeFilter: ATTRS
    });
    walk(document.body || document.documentElement);
    document.title = trString(document.title) || document.title;
    // 早期渲染兜底：React 首屏挂载后再补扫
    let ticks = 0;
    const timer = setInterval(function () {
      walk(document.body || document.documentElement);
      if (++ticks > 40 || !state.lang) clearInterval(timer);
    }, 400);
    // 常驻兜底：某些面板整块重绘（数字/计时每隔一会儿变），确保不会漏成英文
    setInterval(function () {
      if (document.visibilityState !== 'visible') return;
      if (state.lang !== 'zh') return;
      walk(document.body || document.documentElement);
    }, 800);
  }

  /* ---------------------------- 字形与排版 ---------------------------- */
  const CSS = [
    'html[data-mz-lang="zh"] body,html[data-mz-lang="zh"] button,html[data-mz-lang="zh"] input,html[data-mz-lang="zh"] select{',
    'font-family:"Barlow","Noto Sans SC","Source Han Sans SC","Microsoft YaHei","PingFang SC","Hiragino Sans GB",sans-serif;}',
    'html[data-mz-lang="zh"] .font-display{font-family:"Barlow Condensed","Noto Sans SC","Source Han Sans SC","Microsoft YaHei",sans-serif!important;letter-spacing:0.01em;}',
    'html[data-mz-lang="zh"] .font-glyph{font-family:"Shippori Mincho B1","Noto Serif SC","Source Han Serif SC","Songti SC","STSong",serif!important;}'
  ].join('');

  function injectStyle() {
    if (document.getElementById('murin-zh-style')) return;
    const st = document.createElement('style');
    st.id = 'murin-zh-style';
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }

  function setLang(lang) {
    state.lang = lang;
    document.documentElement.setAttribute('data-mz-lang', lang);
    try { localStorage.setItem(LS_KEY, lang); } catch (e) {}
    if (state.lang === 'en') {
      elTouched.forEach(function (el) {
        const rec = elStore.get(el);
        if (rec) {
          for (let k = 0; k < rec.nodes.length; k++) {
            const nd = rec.nodes[k];
            if (nd && nd.parentNode === el) nd.nodeValue = rec.origVals[k];
          }
        }
        elStore.delete(el);
      });
      elTouched.clear();
    }
    walk(document.body || document.documentElement);
    document.title = state.lang === 'zh' ? (trString(document.title) || document.title) : document.title;
    refreshMenus();
  }

  /* ------------------ 语言切换：油猴菜单（不侵入游戏 UI） ------------------ */
  const MENU_IDS = [];
  function clearMenus() {
    if (typeof GM_unregisterMenuCommand === 'function') {
      while (MENU_IDS.length) {
        try { GM_unregisterMenuCommand(MENU_IDS.pop()); } catch (e) {}
      }
    } else {
      MENU_IDS.length = 0;
    }
  }
  function addMenu(label, fn) {
    if (typeof GM_registerMenuCommand !== 'function') return;
    try { MENU_IDS.push(GM_registerMenuCommand(label, fn)); } catch (e) {}
  }
  // ───────── 更新提醒（脚本猫有新版时在游戏内提示） ─────────
  const STORE_ID = '9615';
  const STORE_URL = 'https://scriptcat.org/zh-CN/script-show-page/9615';
  const LS_HINT = 'murin-zh-update-hint';
  let hintEnabled = true;
  try { hintEnabled = localStorage.getItem(LS_HINT) !== 'off'; } catch (e) {}
  let toastEl = null;

  function cmpVer(a, b) {
    const pa = String(a).split('.'), pb = String(b).split('.');
    const n = Math.max(pa.length, pb.length);
    for (let i = 0; i < n; i++) {
      const x = parseInt(pa[i] || '0', 10) || 0;
      const y = parseInt(pb[i] || '0', 10) || 0;
      if (x !== y) return x > y ? 1 : -1;
    }
    return 0;
  }

  function hideUpdateToast() {
    if (toastEl && toastEl.parentNode) toastEl.parentNode.removeChild(toastEl);
    toastEl = null;
  }

  function btnStyle(bg) {
    return 'cursor:pointer;border:1px solid ' + bg + ';background:transparent;color:#e8e2d4;' +
      'padding:5px 10px;border-radius:4px;font:12px/1 inherit;';
  }

  function showUpdateToast(latest) {
    if (toastEl) return;
    const wrap = document.createElement('div');
    wrap.setAttribute('data-mz-skip', '');
    wrap.id = 'mz-update-toast';
    wrap.style.cssText = 'position:fixed;right:18px;bottom:84px;z-index:2147483600;width:330px;' +
      'background:linear-gradient(180deg,#1c1712,#12100d);border:1px solid #6b5636;border-radius:6px;' +
      'box-shadow:0 10px 30px rgba(0,0,0,.55),inset 0 0 0 1px rgba(224,182,78,.16);' +
      'color:#e8e2d4;font:13px/1.65 system-ui,-apple-system,"Segoe UI","Microsoft YaHei",sans-serif;' +
      'padding:13px 15px 12px;';

    const head = document.createElement('div');
    head.style.cssText = 'font-weight:700;color:#e0b64e;letter-spacing:.5px;margin-bottom:6px;';
    head.textContent = '汉化有新版本';

    const body = document.createElement('div');
    body.style.cssText = 'color:#c9c2b2;margin-bottom:10px;';
    body.textContent = '当前 v' + VERSION + ' · 最新 v' + latest + '。更新后可获得更完整的译文。';

    const row = document.createElement('div');
    row.style.cssText = 'display:flex;gap:8px;align-items:center;';

    const go = document.createElement('button');
    go.style.cssText = btnStyle('#8a6d33') + 'background:#8a6d33;color:#fff;font-weight:600;';
    go.textContent = '去更新';
    go.onclick = function () { try { window.open(STORE_URL, '_blank', 'noopener'); } catch (e) {} };

    const later = document.createElement('button');
    later.style.cssText = btnStyle('#4a4136');
    later.textContent = '稍后';
    later.title = '本次关闭，下次刷新仍会提醒';
    later.onclick = hideUpdateToast;

    const never = document.createElement('button');
    never.style.cssText = btnStyle('#4a4136');
    never.textContent = '不再提醒';
    never.title = '关闭更新提醒，可在脚本菜单里重新开启';
    never.onclick = function () {
      hintEnabled = false;
      try { localStorage.setItem(LS_HINT, 'off'); } catch (e) {}
      hideUpdateToast();
      refreshMenus();
    };

    row.appendChild(go); row.appendChild(later); row.appendChild(never);
    wrap.appendChild(head); wrap.appendChild(body); wrap.appendChild(row);
    document.body.appendChild(wrap);
    toastEl = wrap;
  }

  const LS_LATEST = 'murin-zh-latest';
  const CACHE_MS = 10 * 60 * 1000;

  function readLatestCache() {
    try {
      const raw = localStorage.getItem(LS_LATEST);
      if (!raw) return null;
      const o = JSON.parse(raw);
      if (o && o.v && Date.now() - (o.t || 0) < CACHE_MS) return o.v;
    } catch (e) {}
    return null;
  }
  function writeLatestCache(v) {
    try { localStorage.setItem(LS_LATEST, JSON.stringify({ v: v, t: Date.now() })); } catch (e) {}
  }

  const updateStatus = { checked: false, latest: null, error: null, at: 0, shown: false };

  function checkUpdate(opts) {
    const force = !!(opts && opts.force);
    updateStatus.checked = true;
    updateStatus.at = Date.now();
    if (!hintEnabled) { updateStatus.error = 'disabled'; return updateStatus; }
    // 每次都发一次请求（JSON 只有几百字节）；缓存只在请求失败时兜底，
    // 否则「刚发版 + 10 分钟内刷新」会读到旧版本号，提示永远不出现。
    const cached = readLatestCache();
    const url = 'https://scriptcat.org/api/v2/scripts/' + STORE_ID;
    const done = function (txt) {
      try {
        const j = JSON.parse(txt);
        const latest = j && j.data && j.data.script && j.data.script.version;
        if (!latest) { updateStatus.error = 'no-version'; return; }
        updateStatus.latest = latest;
        updateStatus.error = null;
        writeLatestCache(latest);
        if (cmpVer(latest, VERSION) > 0) { showUpdateToast(latest); updateStatus.shown = true; }
      } catch (e) { updateStatus.error = 'parse: ' + e.message; }
    };
    try {
      if (typeof GM_xmlhttpRequest === 'function') {
        GM_xmlhttpRequest({
          method: 'GET', url: url, timeout: 8000,
          onload: function (r) { done(r.responseText); },
          onerror: function (e) {
            updateStatus.error = 'gm-xhr: ' + ((e && e.error) || 'network');
            if (cached) { updateStatus.latest = cached; if (cmpVer(cached, VERSION) > 0) { showUpdateToast(cached); updateStatus.shown = true; } }
          },
          ontimeout: function () {
            updateStatus.error = 'gm-xhr: timeout';
            if (cached) { updateStatus.latest = cached; if (cmpVer(cached, VERSION) > 0) { showUpdateToast(cached); updateStatus.shown = true; } }
          }
        });
        return updateStatus;
      }
      updateStatus.error = 'no-gm-xhr, try-fetch';
      fetch(url, { cache: 'no-store' })
        .then(function (r) { return r.text(); })
        .then(done)
        .catch(function (e) {
          updateStatus.error = 'fetch: ' + e.message;
          if (cached) { updateStatus.latest = cached; if (cmpVer(cached, VERSION) > 0) { showUpdateToast(cached); updateStatus.shown = true; } }
        });
    } catch (e) { updateStatus.error = 'throw: ' + e.message; }
    return updateStatus;
  }

  function refreshMenus() {
    if (typeof GM_registerMenuCommand !== 'function') return;
    if (typeof GM_unregisterMenuCommand === 'function') clearMenus();
    else if (MENU_IDS.length) return; // 管理器不支持注销时，只在首次注册
    addMenu((state.lang === 'zh' ? '语言：中文 ✓ → 切换为 English' : 'Language: English ✓ → 切换为中文') + ' ｜ v' + VERSION, function () {
      setLang(state.lang === 'zh' ? 'en' : 'zh');
    });
    addMenu('重新扫描当前界面（补翻新出现的内容）', function () {
      walk(document.body || document.documentElement);
    });
    addMenu('强制重译当前界面（清空翻译缓存后重算）', function () {
      forceRetranslate();
    });
    addMenu('把某个名字加入「不译名单」（玩家名与 NPC 撞车时用）', function () {
      const name = (typeof prompt === 'function') ? prompt('输入要原样保留的名字（例如你自己的角色名或门派名）：') : null;
      if (name) {
        const trimmed = addSkip(name);
        const zh = DICT[trimmed];
        if (zh) restoreByValue(zh, trimmed);
        walk(document.body || document.documentElement);
      }
    });
    addMenu('清空「不译名单」', function () { clearSkip(); walk(document.body || document.documentElement); });
    addMenu('版本更新提醒：' + (hintEnabled ? '开 ✓ → 关闭' : '关 → 开启'), function () {
      hintEnabled = !hintEnabled;
      try { localStorage.setItem(LS_HINT, hintEnabled ? 'on' : 'off'); } catch (e) {}
      if (!hintEnabled) hideUpdateToast(); else checkUpdate();
      refreshMenus();
    });
  }
  // 清掉「已翻译过」的记录并整体重算：用于修复早期版本留下的半译/冻结文本
  function forceRetranslate() {
    try {
      const root = document.body || document.documentElement;
      const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
      let n;
      while ((n = w.nextNode())) {
        const rec = textStore.get(n);
        if (rec && rec.zh === n.nodeValue && rec.orig) n.nodeValue = rec.orig;  // 先还原成原文
      }
      textStore.clear && textStore.clear();
      walk(root);
    } catch (e) {}
  }

  function bindHotkey() {
    document.addEventListener('keydown', function (e) {
      if (!e.altKey || e.ctrlKey || e.metaKey) return;
      const k = (e.key || '').toLowerCase();
      if (k === 'l') { setLang(state.lang === 'zh' ? 'en' : 'zh'); e.preventDefault(); }
      else if (k === 'r') { walk(document.body || document.documentElement); e.preventDefault(); }
    }, true);
  }




  /* ----------------------------- 启动 ----------------------------- */
  loadSkip();
  let saved = 'zh';
  try { saved = localStorage.getItem(LS_KEY) || 'zh'; } catch (e) {}
  state.lang = saved === 'en' ? 'en' : 'zh';

  const VERSION = '2.9.22';
  DICT_SIG = VERSION + ':' + Object.keys(DICT).length;
  const BOOT_AT = (typeof performance !== 'undefined' && performance.now) ? Math.round(performance.now()) : -1;
  const API = {
    version: VERSION,
    bootAt: BOOT_AT,
    dict: DICT, terms: TERMS, templates: TPL_RAW, translate: trString,
    get lang() { return state.lang; }, setLang: setLang, toggle: function () { setLang(state.lang === 'zh' ? 'en' : 'zh'); },
    rescan: function () { walk(document.body); },
    addSkip: addSkip, clearSkip: clearSkip, get skipList() { return Object.keys(SKIP_SET); },
    checkUpdate: function () { return checkUpdate({ force: true }); },
    forceRetranslate: forceRetranslate,
    get updateStatus() { return updateStatus; },
    get hintEnabled() { return hintEnabled; }
  };
  window.__murinZH = API;
  // 脚本管理器带 @grant 时脚本跑在沙箱里，控制台（页面上下文）拿不到 window.__murinZH
  try {
    if (typeof unsafeWindow !== 'undefined' && unsafeWindow) unsafeWindow.__murinZH = API;
  } catch (e) {}

  function boot() {
    try {
      console.log('%c武林世界汉化 v' + VERSION + ' 已加载（词典 ' + Object.keys(DICT).length + ' 条）', 'color:#e0b64e;font-weight:700');
    } catch (e) {}
    injectStyle();
    document.documentElement.setAttribute('data-mz-lang', state.lang);
    startObserving();
    refreshMenus();
    bindHotkey();
    setTimeout(function () {
      checkUpdate();
      if (updateStatus.error && updateStatus.error !== 'disabled') {
        try { console.warn('[murin-zh] 更新检查未完成：' + updateStatus.error + '（可用 __murinZH.checkUpdate() 手动重试）'); } catch (e) {}
      }
    }, 2500);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
