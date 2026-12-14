// ==UserScript==
// @name         锅巴汉化 - 文本提取器（优化版）
// @namespace    http://tampermonkey.net/
// @version      2.1
// @description  提取网页未汉化文本；忽略数字/符号/表情/单字母；支持 Shadow DOM、无障碍属性、去重、导出。
// @author       麦子、JAR、小蓝、好阳光的小锅巴（优化：Little Code Sauce）
// @match        *://*/*
// @grant        GM_registerMenuCommand
// @grant        GM_setClipboard
// ==/UserScript==

(function () {
    'use strict';

    // 1) 表情、箭头、几何图形、装饰符号、变体选择符、零宽字符
    const JUNK = /[\u{1F000}-\u{1FAFF}\u{1F1E6}-\u{1F1FF}\u{2190}-\u{21FF}\u{2300}-\u{23FF}\u{2460}-\u{24FF}\u{25A0}-\u{27BF}\u{2B00}-\u{2BFF}\u{2E80}-\u{2EFF}\u{3030}-\u{303F}\u{FE00}-\u{FE0F}\u{20D0}-\u{20FF}\u{200B}-\u{200F}\u{2028}-\u{202F}\u{FEFF}]/gu;
    // 2) 分隔/装饰标点
    const PUNCT = /[·•∙⋅×✕✖✦✧▴▾▲▼◀▶←→↑↓‰※§¶|｜/\\~`^_=+<>{}[\]()（）【】「」『』、，。！？；：\"'…—–\-]/g;
    // 3) 纯数字
    const NUMERIC = /^[\d\s.,:%+\-/]*$/;
    const VOWEL = /[aeiouyAEIOUY]/;

    function clean(t) {
        return String(t).replace(JUNK, ' ').replace(/\s+/g, ' ').trim();
    }

    function isValidText(text) {
        if (typeof text !== 'string' || !text) return false;
        const t = clean(text);
        if (!t || t.length < 2) return false;
        // 只有「几乎全中文」才算已汉化；中英混排（如 掌门…Yellow Rank（黄））仍要提取
        const cjk = (t.match(/[\u3400-\u9FFF\uF900-\uFAFF]/g) || []).length;
        if (cjk > 0) {
            const latin = (t.match(/[A-Za-z]/g) || []).length;
            if (cjk > latin * 3) return false;
        }
        if (NUMERIC.test(t)) return false;
        if (t.replace(PUNCT, '').trim().length < 2) return false;
        const letters = t.replace(/[^A-Za-z]/g, '');
        if (letters.length < 2) return false;
        const words = t.match(/[A-Za-z][A-Za-z'’\-]*/g) || [];
        if (words.length === 1 && words[0].length <= 2 && !/^(ok|hp|mp|xp|qi|cp|lv)$/i.test(words[0])) return false;
        let ok = false;
        for (const w of words) { if (w.length >= 2 && VOWEL.test(w)) { ok = true; break; } }
        return ok;
    }

    const extracted = new Set();
    let addedInBatch = 0;

    function tryAdd(raw) {
        if (!isValidText(raw)) return false;
        const key = clean(raw);
        if (extracted.has(key)) return false;
        extracted.add(key); addedInBatch++; return true;
    }

    function extractFromNode(node) {
        addedInBatch = 0;
        if (!node) return 0;
        const root = node.nodeType === Node.TEXT_NODE ? node.parentNode : node;
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
        let tn;
        while ((tn = walker.nextNode())) {
            const par = tn.parentNode;
            if (par && ['SCRIPT', 'STYLE', 'NOSCRIPT', 'CODE', 'PRE'].indexOf(par.nodeName) >= 0) continue;
            tryAdd(tn.nodeValue);
        }
        const els = root.nodeType === Node.ELEMENT_NODE ? [root].concat(Array.from(root.querySelectorAll('*'))) : [];
        for (const el of els) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                tryAdd(el.getAttribute('placeholder'));
                if (['button', 'submit', 'reset'].indexOf(el.type) >= 0) tryAdd(el.value);
            }
            tryAdd(el.getAttribute('title'));
            tryAdd(el.getAttribute('alt'));
            tryAdd(el.getAttribute('aria-label'));
            tryAdd(el.getAttribute('data-tooltip'));
            if (el.shadowRoot) extractFromNode(el.shadowRoot);
        }
        if (addedInBatch > 0) updateUI();
        return addedInBatch;
    }

    const mo = new MutationObserver(function (list) {
        for (const m of list) {
            if (m.type === 'characterData') tryAdd(m.target.nodeValue);
            else for (const n of m.addedNodes) extractFromNode(n);
        }
        updateUI();
    });

    const savedPos = localStorage.getItem('guobaExtractorPos');
    let pos = { top: '20px', right: '20px', left: null };
    if (savedPos) { try { const q = JSON.parse(savedPos); if (q.top && q.left) pos = { top: q.top, left: q.left, right: null }; } catch (e) {} }

    const box = document.createElement('div');
    box.style.cssText = 'position:fixed;top:' + pos.top + ';' + (pos.left ? 'left:' + pos.left : 'right:' + pos.right) + ';width:250px;background:#c0c0c0;border:2px solid;border-color:#dfdfdf #000 #000 #dfdfdf;box-shadow:inset 1px 1px #fff,inset -1px -1px #808080;font-family:\"MS Sans Serif\",Tahoma,sans-serif;font-size:12px;color:#000;z-index:2147483647;user-select:none;';
    const bar = document.createElement('div');
    bar.style.cssText = 'background:#000080;color:#fff;padding:3px 5px;font-weight:bold;display:flex;justify-content:space-between;align-items:center;cursor:move;';
    const title = document.createElement('span'); title.innerText = '文本提取器 2.0';
    const xBtn = document.createElement('button'); xBtn.innerText = 'X';
    xBtn.style.cssText = 'width:16px;height:16px;padding:0;font-size:10px;font-weight:bold;cursor:pointer;background:#c0c0c0;border:2px solid;border-color:#fff #000 #000 #fff;';
    bar.appendChild(title); bar.appendChild(xBtn);
    const body = document.createElement('div');
    body.style.cssText = 'padding:8px;display:flex;flex-direction:column;gap:8px;';
    const stat = document.createElement('div'); stat.innerText = '未汉化条目: 0';
    const btnCss = 'background:#c0c0c0;border:2px solid;border-color:#fff #000 #000 #fff;box-shadow:inset 1px 1px #dfdfdf,inset -1px -1px #808080;padding:4px;cursor:pointer;font:inherit;';
    function mk(label, fn) { const b = document.createElement('button'); b.innerText = label; b.style.cssText = btnCss; b.onclick = fn; return b; }
    body.appendChild(stat);
    body.appendChild(mk('手动提取全页', function () { extractFromNode(document.body); }));
    body.appendChild(mk('复制到剪贴板', function () {
        const txt = Array.from(extracted).sort().join('\n');
        if (typeof GM_setClipboard === 'function') GM_setClipboard(txt);
        else if (navigator.clipboard) navigator.clipboard.writeText(txt);
    }));
    body.appendChild(mk('导出 TXT（字典格式）', exportTxt));
    body.appendChild(mk('清空', function () { extracted.clear(); updateUI(); }));
    box.appendChild(bar); box.appendChild(body); document.body.appendChild(box);

    let timer;
    function updateUI() {
        if (timer) clearTimeout(timer);
        timer = setTimeout(function () { stat.innerText = '未汉化条目: ' + extracted.size; }, 100);
    }
    xBtn.onclick = function () { box.style.display = 'none'; };

    let drag = false, ox = 0, oy = 0;
    bar.addEventListener('mousedown', function (e) {
        if (e.target === xBtn) return;
        drag = true; const r = box.getBoundingClientRect(); ox = e.clientX - r.left; oy = e.clientY - r.top;
    });
    document.addEventListener('mousemove', function (e) {
        if (!drag) return;
        box.style.left = (e.clientX - ox) + 'px'; box.style.top = (e.clientY - oy) + 'px'; box.style.right = 'auto';
    });
    document.addEventListener('mouseup', function () {
        if (drag) { drag = false; localStorage.setItem('guobaExtractorPos', JSON.stringify({ top: box.style.top, left: box.style.left })); }
    });

    function exportTxt() {
        const lines = Array.from(extracted).sort(function (a, b) { return b.length - a.length; });
        const d = new Date();
        const pad = function (n) { return String(n).padStart(2, '0'); };
        const name = '待翻译条目_' + d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + '_' + pad(d.getHours()) + '-' + pad(d.getMinutes()) + '-' + pad(d.getSeconds()) + '.txt';
        const text = '// 提取数量: ' + lines.length + '\n' + lines.map(function (s) { return '    ' + JSON.stringify(s) + ": '',"; }).join('\n');
        const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob); a.download = name; a.click();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 3000);
    }

    mo.observe(document.documentElement, { subtree: true, childList: true, characterData: true });
    window.addEventListener('load', function () { extractFromNode(document.body); });
    setTimeout(function () { extractFromNode(document.body); }, 1500);
    GM_registerMenuCommand('立即提取全页', function () { extractFromNode(document.body); });
    GM_registerMenuCommand('导出 TXT', exportTxt);
    GM_registerMenuCommand('清空已收集', function () { extracted.clear(); updateUI(); });

    window.__guobaExtract = {
        list: function () { return Array.from(extracted).sort(); },
        scan: function () { extractFromNode(document.body); return extracted.size; },
        clear: function () { extracted.clear(); updateUI(); },
        test: isValidText
    };
})();