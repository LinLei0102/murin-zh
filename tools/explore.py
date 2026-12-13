import json, time, os, sys
from playwright.sync_api import sync_playwright
URL="https://murin-production.up.railway.app/"; OUT="build/probe"; os.makedirs(OUT, exist_ok=True)
USER="murinzh"; PASS="Test123456!"
JS_DUMP = """() => {
  const LF = String.fromCharCode(10);
  const out=[];
  const walk=el=>{for(const n of el.childNodes){ if(n.nodeType===3){const t=n.textContent.trim(); if(t) out.push(t);} else if(n.nodeType===1) walk(n);}};
  walk(document.body);
  const btns=[...document.querySelectorAll('button,[role=button],a')].map(e=>({txt:(e.innerText||'').trim().split(LF).join('|').slice(0,80),dis:e.disabled,aria:e.getAttribute('aria-label')||''}));
  return {texts:out, btns};
}"""
def dump(pg, tag):
    d = pg.evaluate(JS_DUMP)
    json.dump(d, open(f"{OUT}/{tag}.json","w"), ensure_ascii=False, indent=1)
    pg.screenshot(path=f"{OUT}/{tag}.png")
    print("=====",tag,"texts",len(d['texts']))
    print("TXT:", json.dumps(d['texts'][:200], ensure_ascii=False)[:3500])
    return d
def click_label(pg, label):
    return pg.evaluate("""(lab)=>{
      const bs=[...document.querySelectorAll('button,[role=button]')].filter(b=>b.offsetParent!==null&&!b.disabled);
      for(const b of bs){ const t=(b.innerText||'').trim(); if(t===lab||t.includes(lab)){ b.click(); return t.slice(0,40);} }
      return null;
    }""", label)
reqs=[]
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge", headless=True, args=["--disable-gpu"])
    ctx=b.new_context(viewport={"width":1400,"height":900})
    pg=ctx.new_page()
    pg.on("request", lambda r: reqs.append((r.resource_type, r.url)))
    pg.goto(URL, wait_until="networkidle", timeout=60000); time.sleep(2)
    # login existing
    pg.evaluate("""(creds)=>{const set=(sel,val)=>{const el=document.querySelector(sel);const d=Object.getOwnPropertyDescriptor(el.constructor.prototype,'value').set;d.call(el,val);el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));};
      set('input[type=text]',creds[0]); set('input[type=password]',creds[1]);
      const bs=[...document.querySelectorAll('button')]; const e=bs.find(x=>(x.innerText||'').toUpperCase().includes('ENTER')); if(e){e.disabled=false;e.click();}
      return document.body.innerText.slice(0,200);}""", [USER,PASS])
    time.sleep(6)
    dump(pg,"log-01")
    for g in ["師","練","書","演","丹","武","醫","門","囊"]:
        c = click_label(pg, g); print("HALL", g, "->", c); time.sleep(3)
        dump(pg, "hall-"+g)
    json.dump(reqs, open(f"{OUT}/requests.json","w"), ensure_ascii=False, indent=1)
    ctx.storage_state(path=f"{OUT}/state.json")
    b.close()
print("REQUESTS", len(reqs))
kinds={}
for t,u in reqs: kinds[t]=kinds.get(t,0)+1
print(json.dumps(kinds, indent=1))
