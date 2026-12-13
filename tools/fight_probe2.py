import json, time, re
from playwright.sync_api import sync_playwright
URL="https://murin-production.up.railway.app/"; OUT="build/probe"
US=open("murin-zh.user.js","r",encoding="utf-8").read()
SHIM='window.GM_registerMenuCommand=function(){return 1;};window.GM_unregisterMenuCommand=function(){};try{localStorage.setItem("murin-zh-lang","zh");}catch(e){}'
JS_TXT="""() => { const o=[]; const w=el=>{for(const n of el.childNodes){ if(n.nodeType===3){const t=n.textContent.trim(); if(t) o.push(t);} else if(n.nodeType===1) w(n);}}; w(document.body); return o; }"""
JS_RESID="""() => { const skip={SCRIPT:1,STYLE:1,NOSCRIPT:1,TEXTAREA:1,CODE:1}; const bad=[];
  const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null); let n;
  while((n=w.nextNode())){ let el=n.parentElement,sk=false;
    while(el){ if(skip[el.tagName]){sk=true;break;} el=el.parentElement; }
    if(sk) continue; const t=(n.nodeValue||'').trim(); if(!t||!/[A-Za-z]{2,}/.test(t)) continue;
    const rest=t.replace(/online/gi,'').replace(/Lv\.?\s?\d*/gi,'').replace(/\bEN\b/g,'').replace(/[\d.,%+\/:-]+/g,'');
    if(/[A-Za-z]{2,}/.test(rest)) bad.push(t.slice(0,120)); } return bad; }"""
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge",headless=True,args=["--disable-gpu"])
    ctx=b.new_context(viewport={"width":1600,"height":900}, storage_state="build/verify/state.json")
    pg=ctx.new_page(); pg.add_init_script(SHIM); pg.add_init_script(US)
    pg.goto(URL,wait_until="networkidle",timeout=60000); time.sleep(3)
    pg.evaluate("""()=>{const bs=[...document.querySelectorAll('button')].filter(b=>b.offsetParent!==null);
      for(const b of bs){const t=(b.innerText||'').trim().split(String.fromCharCode(10))[0]; if(t==='門'){b.click(); return;}}}""")
    time.sleep(2.5)
    pg.evaluate("""()=>{const bs=[...document.querySelectorAll('button,[role=button]')].filter(b=>b.offsetParent!==null&&!b.disabled);
      for(const b of bs){const t=(b.innerText||'').trim(); if(/从这里开始|Start|出发|Depart/.test(t)){b.click(); return;}}}""")
    time.sleep(3)
    # 悬停状态徽标（Wounded 等）
    for sel in ['[class*=status]','[class*=buff]']:
        try:
            el=pg.query_selector(sel)
            if el: el.hover(); time.sleep(1.2); break
        except Exception: pass
    print("HUD resid:", json.dumps(pg.evaluate(JS_RESID),ensure_ascii=False)[:600])
    print("HUD txt:", json.dumps(pg.evaluate(JS_TXT)[:40],ensure_ascii=False)[:900])
    # 等战斗结束（阵亡/胜利）
    for k in range(20):
        time.sleep(3)
        t=pg.evaluate(JS_TXT)
        if any(('defeat' in x.lower()) or ('victory' in x.lower()) or ('败北' in x) or ('胜利' in x) or ('重试' in x) for x in t):
            print("RESULT at", k*3, "s")
            break
    print("RESULT resid:", json.dumps(pg.evaluate(JS_RESID),ensure_ascii=False)[:800])
    print("RESULT txt:", json.dumps(pg.evaluate(JS_TXT)[:60],ensure_ascii=False)[:1400])
    pg.screenshot(path=f"{OUT}/result.png")
    b.close()
