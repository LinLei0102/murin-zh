import json, time
from playwright.sync_api import sync_playwright
URL="https://murin-production.up.railway.app/"; OUT="build/probe"
US=open("murin-zh.user.js","r",encoding="utf-8").read()
SHIM='window.GM_registerMenuCommand=function(){return 1;};window.GM_unregisterMenuCommand=function(){};try{localStorage.setItem("murin-zh-lang","zh");}catch(e){}'
JS_TXT="""() => { const o=[]; const w=el=>{for(const n of el.childNodes){ if(n.nodeType===3){const t=n.textContent.trim(); if(t) o.push(t);} else if(n.nodeType===1) w(n);}}; w(document.body); return o; }"""
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge",headless=True,args=["--disable-gpu"])
    ctx=b.new_context(viewport={"width":1600,"height":900}, storage_state="build/verify/state.json")
    pg=ctx.new_page(); pg.add_init_script(SHIM); pg.add_init_script(US)
    pg.goto(URL,wait_until="networkidle",timeout=60000); time.sleep(3)
    # 山门
    print("gate:", pg.evaluate("""()=>{const bs=[...document.querySelectorAll('button')].filter(b=>b.offsetParent!==null);
      for(const b of bs){const t=(b.innerText||'').trim().split(String.fromCharCode(10))[0]; if(t==='門'){b.click(); return 'ok';}} return 'no';}"""))
    time.sleep(2.5)
    print("start:", pg.evaluate("""()=>{const bs=[...document.querySelectorAll('button,[role=button]')].filter(b=>b.offsetParent!==null&&!b.disabled);
      for(const b of bs){const t=(b.innerText||'').trim(); if(/开始|Start|出发|Depart|入/i.test(t)){b.click(); return t.slice(0,40);}} return 'no';}"""))
    time.sleep(3)
    for k in range(6):
        time.sleep(2.5)
        t=pg.evaluate(JS_TXT)
        print("t"+str(k), json.dumps(t[:50],ensure_ascii=False)[:600])
    pg.screenshot(path=f"{OUT}/fight.png")
    # 悬停 buff 图标
    boxes=pg.evaluate("""()=>[...document.querySelectorAll('button,[role=button],div')].filter(e=>{const r=e.getBoundingClientRect(); return r.width<40&&r.height<40&&r.width>8&&r.y>40&&r.y<200;}).slice(0,12).map(e=>{const r=e.getBoundingClientRect(); return {x:Math.round(r.x+r.width/2),y:Math.round(r.y+r.height/2),cls:(e.className||'').toString().slice(0,40)};})""")
    print("small boxes:", json.dumps(boxes,ensure_ascii=False)[:600])
    for b in boxes[:6]:
        pg.mouse.move(b["x"], b["y"]); time.sleep(1.2)
        t=pg.evaluate(JS_TXT)
        import re as _re
        extra=[x for x in t if _re.search('STATUS|BLEED|WOUND|FIGHT|状态|流血', x)]
        if extra: print("hover", b["x"], b["y"], json.dumps(extra[:8],ensure_ascii=False)[:400])
    pg.screenshot(path=f"{OUT}/fight-hover.png")
    print("FINAL:", json.dumps(pg.evaluate(JS_TXT)[:70],ensure_ascii=False)[:1500])
    b.close()
