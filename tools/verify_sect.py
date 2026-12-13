import json, time
from playwright.sync_api import sync_playwright
URL="https://murin-production.up.railway.app/"; OUT="report/screenshots"
US=open("murin-zh.user.js","r",encoding="utf-8").read()
SHIM='window.GM_registerMenuCommand=function(l,f){return 1;};window.GM_unregisterMenuCommand=function(){};try{localStorage.setItem("murin-zh-lang","zh");}catch(e){}'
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
    print("resid:", json.dumps(pg.evaluate(JS_RESID),ensure_ascii=False))
    print("sect-ish:", json.dumps([t for t in pg.evaluate(JS_TXT) if '门派' in t or 'Han' in t or 'Murin' in t][:12],ensure_ascii=False))
    # 驻地总览：宗门名牌
    pg.evaluate("""()=>{const b=[...document.querySelectorAll('button')].find(x=>/驻地总览/.test((x.getAttribute('aria-label')||'')+(x.getAttribute('title')||''))); if(b)b.click();}""")
    time.sleep(2.5)
    print("overview resid:", json.dumps(pg.evaluate(JS_RESID),ensure_ascii=False))
    print("overview sect:", json.dumps([t for t in pg.evaluate(JS_TXT) if '门派' in t][:10],ensure_ascii=False))
    pg.screenshot(path=f"{OUT}/09-sect-name-zh.png")
    b.close()
