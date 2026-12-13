import json, time, os, random, string
from playwright.sync_api import sync_playwright
URL="https://murin-production.up.railway.app/"; OUT="build/verify"; os.makedirs(OUT,exist_ok=True)
US=open("murin-zh.user.js","r",encoding="utf-8").read()
JS_DUMP="""() => {
  const out=[];
  const walk=el=>{for(const n of el.childNodes){ if(n.nodeType===3){const t=n.textContent.trim(); if(t) out.push(t);} else if(n.nodeType===1) walk(n);}};
  walk(document.body);
  return out;
}"""
RESID="""() => {
  const skipTags={SCRIPT:1,STYLE:1,NOSCRIPT:1,TEXTAREA:1,CODE:1};
  const bad=[];
  const walker=document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
  let n;
  while((n=walker.nextNode())){
    let el=n.parentElement, skip=false;
    while(el){ if(skipTags[el.tagName]||el.getAttribute('data-mz-skip')!==null||el.getAttribute('data-mz-switch')!==null){skip=true;break;} el=el.parentElement; }
    if(skip) continue;
    const t=(n.nodeValue||'').trim();
    if(!t) continue;
    if(!/[A-Za-z]{2,}/.test(t)) continue;
    const rest=t.replace(/online/gi,'').replace(/Lv\.?\s?\d*/g,'').replace(/\bEN\b/g,'').replace(/\bCP\b/g,'').replace(/\bHP\b/g,'').replace(/[\d.,%+\/:-]+/g,'');
    if(/[A-Za-z]{2,}/.test(rest)) bad.push(t.slice(0,160));
  }
  return bad;
}"""
def click_any(pg, labels, exact=False):
    return pg.evaluate("""(args)=>{
      const [labels,exact]=args;
      const bs=[...document.querySelectorAll('button,[role=button]')].filter(b=>b.offsetParent!==null&&!b.disabled);
      for(const lab of labels){
        for(const b of bs){ const t=(b.innerText||'').trim();
          if(t.split(String.fromCharCode(10))[0]===lab){ b.click(); return t.slice(0,40); } }
      }
      for(const lab of labels){
        for(const b of bs){ const t=(b.innerText||'').trim().toUpperCase();
          if(t.includes(lab.toUpperCase())){ b.click(); return t.slice(0,40); } }
      }
      return null;
    }""", [labels, exact])
def dump(pg,tag,shot=True,verbose=True):
    d=pg.evaluate(JS_DUMP); r=pg.evaluate(RESID)
    json.dump({"texts":d,"residual":r},open(f"{OUT}/{tag}.json","w"),ensure_ascii=False,indent=1)
    if shot: pg.screenshot(path=f"{OUT}/{tag}.png")
    print("=====",tag,"| texts",len(d),"| residual",len(r))
    if r: print("RESID:", json.dumps(r[:30],ensure_ascii=False)[:2200])
    if verbose: print("TXT:", json.dumps(d[:80],ensure_ascii=False)[:1800])
    return d,r
user="vz"+"".join(random.choices(string.digits,k=6))
res_all={}
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge",headless=True,args=["--disable-gpu"])
    ctx=b.new_context(viewport={"width":1400,"height":900})
    pg=ctx.new_page(); pg.add_init_script(US)
    pg.goto(URL,wait_until="networkidle",timeout=60000); time.sleep(2.5)
    d,r=dump(pg,"01-login"); res_all["01-login"]=r
    pg.evaluate("""(c)=>{const set=(sel,v)=>{const el=document.querySelector(sel);const d=Object.getOwnPropertyDescriptor(el.constructor.prototype,'value').set;d.call(el,v);el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));};
      set('input[type=text]',c[0]); set('input[type=password]',c[1]);}""",[user,"Test123456!"])
    time.sleep(0.4)
    print("PLAY:", click_any(pg,["开玩","PLAY"]))
    time.sleep(6); d,r=dump(pg,"02-weapon"); res_all["02-weapon"]=r
    pg.evaluate("""()=>{const el=document.querySelector('input[type=text]'); if(el&&!el.value){const d=Object.getOwnPropertyDescriptor(el.constructor.prototype,'value').set;d.call(el,'Han');el.dispatchEvent(new Event('input',{bubbles:true}));}}""")
    time.sleep(0.4)
    print("NEXT:", click_any(pg,["下一步","YOUR SECT"]))
    time.sleep(3); d,r=dump(pg,"03-sect"); res_all["03-sect"]=r
    pg.evaluate("""()=>{const el=document.querySelector('input[type=text]'); if(el&&!el.value){const d=Object.getOwnPropertyDescriptor(el.constructor.prototype,'value').set;d.call(el,'Han');el.dispatchEvent(new Event('input',{bubbles:true}));}}""")
    time.sleep(0.4)
    print("ENTER:", click_any(pg,["入","ENTER THE MURIM"]))
    time.sleep(7); d,r=dump(pg,"04-hub"); res_all["04-hub"]=r
    ctx.storage_state(path=f"{OUT}/state.json")
    # toggle test
    print("--- toggle to EN ---")
    pg.evaluate("""()=>{const b=document.querySelector('[data-mz-switch]'); if(b)b.click();}""")
    time.sleep(1.5); d,r=dump(pg,"05-en-mode",verbose=False)
    print("EN has English labels:", any(x in d for x in ["Sect Hall","CP","Mission","Storehouse","Sect Gate"]))
    print("EN sample:", json.dumps(d[:30],ensure_ascii=False)[:900])
    pg.evaluate("""()=>{const b=document.querySelector('[data-mz-switch]'); if(b)b.click();}""")
    time.sleep(1.5); d,r=dump(pg,"06-zh-again",verbose=False)
    print("ZH again:", json.dumps(d[:20],ensure_ascii=False)[:600])
    for g in ["我","師","書","門","囊","醫","武","丹","演","練"]:
        ok=click_any(pg,[g])
        time.sleep(2.5)
        d,r=dump(pg,"07-hall-"+g,verbose=False); res_all["07-hall-"+g]=r
        pg.evaluate("""()=>{const bs=[...document.querySelectorAll('button')].filter(b=>b.offsetParent!==null); for(const b of bs){const t=(b.innerText||'').trim(); if(t==='←'){b.click();return;}}}""")
        time.sleep(1.2)
    json.dump(res_all,open(f"{OUT}/residual_all.json","w"),ensure_ascii=False,indent=1)
    print("USER",user)
    b.close()
