import json, time, os
from playwright.sync_api import sync_playwright
URL="https://murin-production.up.railway.app/"; OUT="build/crawl3"; os.makedirs(OUT,exist_ok=True)
US=open("murin-zh.user.js","r",encoding="utf-8").read()
FORCE='try{localStorage.setItem("murin-zh-lang","zh");}catch(e){}'
JS_TXT="""() => { const o=[]; const w=el=>{for(const n of el.childNodes){ if(n.nodeType===3){const t=n.textContent.trim(); if(t) o.push(t);} else if(n.nodeType===1) w(n);}}; w(document.body); return o; }"""
JS_RESID="""() => {
  const skip={SCRIPT:1,STYLE:1,NOSCRIPT:1,TEXTAREA:1,CODE:1};
  const bad=[];
  const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null); let n;
  while((n=w.nextNode())){
    let el=n.parentElement,sk=false;
    while(el){ if(skip[el.tagName]||el.getAttribute('data-mz-switch')!==null||el.getAttribute('data-mz-skip')!==null){sk=true;break;} el=el.parentElement; }
    if(sk) continue;
    const t=(n.nodeValue||'').trim(); if(!t||!/[A-Za-z]{2,}/.test(t)) continue;
    const rest=t.replace(/online/gi,'').replace(/Lv\.?\s?\d*/gi,'').replace(/\bEN\b/g,'').replace(/[\d.,%+\/:-]+/g,'');
    if(/[A-Za-z]{2,}/.test(rest)) bad.push(t.slice(0,200));
  }
  return bad;
}"""
JS_BTNS="""() => { const LF=String.fromCharCode(10);
  return [...document.querySelectorAll('button,[role=button]')]
    .filter(b=>b.offsetParent!==null&&!b.disabled&&!b.hasAttribute('data-mz-switch')&&!b.closest('[data-mz-switch-row]'))
    .map((b,i)=>({i,txt:(b.innerText||'').trim().split(LF).join('|').slice(0,40),aria:b.getAttribute('aria-label')||''})); }"""
def resid(pg): return pg.evaluate(JS_RESID)
allres=set(); screens={}
def snap(pg,tag):
    r=resid(pg); t=pg.evaluate(JS_TXT); screens[tag]={"residual":r,"texts":t}; allres.update(r)
    try: pg.screenshot(path=f"{OUT}/{tag}.png")
    except Exception: pass
    print("==",tag,"resid",len(r), json.dumps(r[:5],ensure_ascii=False)[:250], flush=True)
def click_glyph(pg,g):
    return pg.evaluate("""(g)=>{const bs=[...document.querySelectorAll('button,[role=button]')].filter(b=>b.offsetParent!==null&&!b.disabled);
      for(const b of bs){ const t=(b.innerText||'').trim().split(String.fromCharCode(10))[0]; if(t===g){b.click(); return t;} } return null;}""",g)
def click_i(pg,i):
    return pg.evaluate("""(i)=>{const bs=[...document.querySelectorAll('button,[role=button]')]
        .filter(b=>b.offsetParent!==null&&!b.disabled&&!b.hasAttribute('data-mz-switch')&&!b.closest('[data-mz-switch-row]'));
      const b=bs[i]; if(!b)return null; const t=(b.innerText||'').trim().slice(0,40); b.click(); return t;}""",i)
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge",headless=True,args=["--disable-gpu"])
    ctx=b.new_context(viewport={"width":1400,"height":900}, storage_state="build/verify/state.json")
    pg=ctx.new_page(); pg.add_init_script(FORCE); pg.add_init_script(US)
    # 1) 图标面板
    for aria,tag in [("Settings","panel-settings"),("Carrier Pigeon","panel-pigeon"),("驻地总览","panel-overview")]:
        try:
            pg.goto(URL,wait_until="networkidle",timeout=60000); time.sleep(2.5)
        except Exception as e: print("goto",e, flush=True); continue
        ok=pg.evaluate("""(a)=>{const b=[...document.querySelectorAll('button')].find(x=>(x.getAttribute('aria-label')||'')===a||(x.getAttribute('title')||'')===a); if(b){b.click(); return true;} return false;}""",aria)
        time.sleep(2.2); print("panel",aria,ok, flush=True); snap(pg,tag)
        # 面板内按钮逐个点
        btns=pg.evaluate(JS_BTNS)
        for k in range(min(len(btns),8)):
            t=click_i(pg,k); time.sleep(1.2)
            if t: snap(pg,tag+"-b"+str(k))
    # 2) 各堂口
    for g in ["我","師","練","書","演","丹","武","醫","門","囊"]:
        try:
            pg.goto(URL,wait_until="networkidle",timeout=60000); time.sleep(2.2)
        except Exception as e: print("goto",e, flush=True); continue
        got=click_glyph(pg,g); time.sleep(2.2); snap(pg,"hall-"+g)
        btns=pg.evaluate(JS_BTNS)
        for k in range(min(len(btns),12)):
            t=click_i(pg,k); time.sleep(1.4)
            if t: snap(pg,"hall-"+g+"-b"+str(k))
    json.dump(screens,open(f"{OUT}/screens.json","w"),ensure_ascii=False,indent=1)
    json.dump(sorted(allres),open(f"{OUT}/residual_all.json","w"),ensure_ascii=False,indent=1)
    print("TOTAL residual",len(allres), flush=True)
    b.close()
