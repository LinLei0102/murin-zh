import json, time
from playwright.sync_api import sync_playwright
URL="https://murin-production.up.railway.app/"; OUT="build/probe"
US=open("murin-zh.user.js","r",encoding="utf-8").read()
FORCE='try{localStorage.setItem("murin-zh-lang","zh");}catch(e){}'
JS_TXT="""() => { const o=[]; const w=el=>{for(const n of el.childNodes){ if(n.nodeType===3){const t=n.textContent.trim(); if(t) o.push(t);} else if(n.nodeType===1) w(n);}}; w(document.body); return o; }"""
JS_RESID="""() => { const skip={SCRIPT:1,STYLE:1,NOSCRIPT:1,TEXTAREA:1,CODE:1}; const bad=[];
  const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null); let n;
  while((n=w.nextNode())){ let el=n.parentElement,sk=false;
    while(el){ if(skip[el.tagName]||el.getAttribute('data-mz-switch')!==null||el.getAttribute('data-mz-skip')!==null){sk=true;break;} el=el.parentElement; }
    if(sk) continue; const t=(n.nodeValue||'').trim(); if(!t||!/[A-Za-z]{2,}/.test(t)) continue;
    const rest=t.replace(/online/gi,'').replace(/Lv\.?\s?\d*/gi,'').replace(/\bEN\b/g,'').replace(/[\d.,%+\/:-]+/g,'');
    if(/[A-Za-z]{2,}/.test(rest)) bad.push(t.slice(0,160)); } return bad; }"""
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge",headless=True,args=["--disable-gpu"])
    ctx=b.new_context(viewport={"width":1400,"height":900}, storage_state="build/verify/state.json")
    pg=ctx.new_page(); pg.add_init_script(FORCE); pg.add_init_script(US)
    pg.goto(URL,wait_until="networkidle",timeout=60000); time.sleep(3)
    # 医馆
    pg.evaluate("""()=>{const bs=[...document.querySelectorAll('button')].filter(b=>b.offsetParent!==null&&!b.disabled);
      for(const b of bs){const t=(b.innerText||'').trim().split(String.fromCharCode(10))[0]; if(t==='醫'){b.click();return;}}}""")
    time.sleep(2.5)
    print("INFIRMARY resid:", json.dumps(pg.evaluate(JS_RESID),ensure_ascii=False))
    print("INFIRMARY txt:", json.dumps(pg.evaluate(JS_TXT)[-22:],ensure_ascii=False)[:800])
    pg.screenshot(path=f"{OUT}/infirmary-zh.png")
    # 设置面板
    pg.goto(URL,wait_until="networkidle",timeout=60000); time.sleep(2.5)
    ok=pg.evaluate("""()=>{const b=[...document.querySelectorAll('button')].find(x=>/^(settings|设置)$/i.test((x.getAttribute('aria-label')||''))||/^(settings|设置)$/i.test((x.getAttribute('title')||'')));
      if(b){b.click(); return b.getAttribute('aria-label');} return null;}""")
    time.sleep(2.2)
    print("settings opened:", ok, "| row:", pg.evaluate("()=>!!document.querySelector('[data-mz-switch-row]')"))
    print("SETTINGS resid:", json.dumps(pg.evaluate(JS_RESID),ensure_ascii=False))
    print("SETTINGS txt:", json.dumps(pg.evaluate(JS_TXT)[-16:],ensure_ascii=False)[:800])
    pg.screenshot(path=f"{OUT}/settings-zh.png")
    pg.evaluate("()=>{const b=document.querySelector('[data-mz-switch-row] [data-mz-switch]'); if(b)b.click();}")
    time.sleep(1.2)
    print("EN txt:", json.dumps(pg.evaluate(JS_TXT)[-14:],ensure_ascii=False)[:700])
    pg.screenshot(path=f"{OUT}/settings-en.png")
    pg.evaluate("()=>{const b=document.querySelector('[data-mz-switch-row] [data-mz-switch]'); if(b)b.click();}")
    time.sleep(1.2)
    print("BACK txt:", json.dumps(pg.evaluate(JS_TXT)[-10:],ensure_ascii=False)[:600])
    b.close()
