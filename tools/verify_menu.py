import json, time, os
from playwright.sync_api import sync_playwright
URL="https://murin-production.up.railway.app/"; OUT="report/screenshots"; os.makedirs(OUT,exist_ok=True)
US=open("murin-zh.user.js","r",encoding="utf-8").read()
SHIM='''window.__menu=[];window.GM_registerMenuCommand=function(label,fn){window.__menu.push({label:label,fn:fn});return window.__menu.length;};window.GM_unregisterMenuCommand=function(){};
try{localStorage.setItem("murin-zh-lang","zh");}catch(e){}'''
JS_TXT="""() => { const o=[]; const w=el=>{for(const n of el.childNodes){ if(n.nodeType===3){const t=n.textContent.trim(); if(t) o.push(t);} else if(n.nodeType===1) w(n);}}; w(document.body); return o; }"""
JS_RESID="""() => { const skip={SCRIPT:1,STYLE:1,NOSCRIPT:1,TEXTAREA:1,CODE:1}; const bad=[];
  const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null); let n;
  while((n=w.nextNode())){ let el=n.parentElement,sk=false;
    while(el){ if(skip[el.tagName]){sk=true;break;} el=el.parentElement; }
    if(sk) continue; const t=(n.nodeValue||'').trim(); if(!t||!/[A-Za-z]{2,}/.test(t)) continue;
    const rest=t.replace(/online/gi,'').replace(/Lv\.?\s?\d*/gi,'').replace(/\bEN\b/g,'').replace(/[\d.,%+\/:-]+/g,'');
    if(/[A-Za-z]{2,}/.test(rest)) bad.push(t.slice(0,160)); } return bad; }"""
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge",headless=True,args=["--disable-gpu"])
    ctx=b.new_context(viewport={"width":1400,"height":900}, storage_state="build/verify/state.json")
    pg=ctx.new_page(); pg.add_init_script(SHIM); pg.add_init_script(US)
    pg.goto(URL,wait_until="networkidle",timeout=60000); time.sleep(3)
    print("MENU:", json.dumps(pg.evaluate("()=>window.__menu.map(m=>m.label)"),ensure_ascii=False))
    print("lang:", pg.evaluate("()=>window.__murinZH.lang"))
    # 驻地总览（世界地图）里的胶囊标签
    pg.evaluate("""()=>{const b=[...document.querySelectorAll('button')].find(x=>/驻地总览/.test(x.getAttribute('aria-label')||'')||/驻地总览/.test(x.getAttribute('title')||'')); if(b)b.click();}""")
    time.sleep(2.5)
    print("OVERVIEW resid:", json.dumps(pg.evaluate(JS_RESID),ensure_ascii=False))
    print("OVERVIEW txt:", json.dumps(pg.evaluate(JS_TXT)[:40],ensure_ascii=False)[:900])
    pg.screenshot(path=f"{OUT}/07-overview-zh.png")
    # 菜单切英文
    pg.evaluate("()=>{const m=window.__menu[0]; if(m)m.fn();}")
    time.sleep(1.5)
    print("after menu toggle lang:", pg.evaluate("()=>window.__murinZH.lang"))
    print("EN resid:", json.dumps(pg.evaluate(JS_RESID)[:6],ensure_ascii=False)[:400])
    print("MENU now:", json.dumps(pg.evaluate("()=>window.__menu.map(m=>m.label)"),ensure_ascii=False))
    pg.screenshot(path=f"{OUT}/08-overview-en.png")
    pg.evaluate("()=>{const m=window.__menu[0]; if(m)m.fn();}")
    time.sleep(1.5)
    print("back lang:", pg.evaluate("()=>window.__murinZH.lang"))
    print("ZH resid:", json.dumps(pg.evaluate(JS_RESID),ensure_ascii=False))
    b.close()
