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
    pg.evaluate("""()=>{const bs=[...document.querySelectorAll('button')].filter(b=>b.offsetParent!==null);
      for(const b of bs){const t=(b.innerText||'').trim().split(String.fromCharCode(10))[0]; if(t==='門'){b.click(); return;}}}""")
    time.sleep(2.5)
    pg.evaluate("""()=>{const bs=[...document.querySelectorAll('button,[role=button]')].filter(b=>b.offsetParent!==null&&!b.disabled);
      for(const b of bs){const t=(b.innerText||'').trim(); if(/从这里开始|Start|出发|Depart/.test(t)){b.click(); return;}}}""")
    time.sleep(10)
    box=pg.evaluate("""()=>{
      const els=[...document.querySelectorAll('*')].filter(e=>e.children.length===0 && /^(稳|受伤|踉跄|倒地|眩晕|破绽|已破)$/.test((e.textContent||'').trim()));
      if(!els.length) return null; const r=els[0].getBoundingClientRect();
      return {x:Math.round(r.x+r.width/2), y:Math.round(r.y+r.height/2), txt:(els[0].textContent||'').trim()};
    }""")
    print("chip:", box)
    if box:
        pg.mouse.move(box["x"], box["y"]); time.sleep(1.6)
        t=pg.evaluate(JS_TXT)
        print("ALL after hover:", json.dumps(t[:45],ensure_ascii=False)[:1200])
        pg.screenshot(path=f"{OUT}/buff-tooltip.png")
    b.close()
