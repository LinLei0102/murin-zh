import json, time, os, random, string
from playwright.sync_api import sync_playwright
URL="https://murin-production.up.railway.app/"; OUT="build/probe"; os.makedirs(OUT, exist_ok=True)
JS_DUMP = """() => {
  const LF=String.fromCharCode(10);
  const out=[];
  const walk=el=>{for(const n of el.childNodes){ if(n.nodeType===3){const t=n.textContent.trim(); if(t) out.push(t);} else if(n.nodeType===1) walk(n);}};
  walk(document.body);
  const btns=[...document.querySelectorAll('button,[role=button],a')].filter(b=>b.offsetParent!==null).map(e=>({txt:(e.innerText||'').trim().split(LF).join('|').slice(0,80),dis:e.disabled}));
  return {texts:out, btns};
}"""
JS_TABS = """() => {
  const LF=String.fromCharCode(10);
  const bs=[...document.querySelectorAll('button,[role=button]')].filter(b=>b.offsetParent!==null&&!b.disabled);
  return bs.map((b,i)=>({i, txt:(b.innerText||'').trim().split(LF).join('|').slice(0,60)}));
}"""
def dump(pg, tag, store):
    try:
        d=pg.evaluate(JS_DUMP)
    except Exception as e:
        print("dumpfail",tag,e); return None
    json.dump(d, open(f"{OUT}/{tag}.json","w"), ensure_ascii=False, indent=1)
    try: pg.screenshot(path=f"{OUT}/{tag}.png")
    except Exception: pass
    store[tag]=d['texts']
    print("==",tag,"|", json.dumps(d['texts'][:60], ensure_ascii=False)[:900])
    return d
def click_idx(pg, i):
    return pg.evaluate("""(i)=>{const bs=[...document.querySelectorAll('button,[role=button]')].filter(b=>b.offsetParent!==null&&!b.disabled); const b=bs[i]; if(!b) return null; const t=(b.innerText||'').trim().slice(0,40); b.click(); return t;}""", i)
store={}
user="hz"+"".join(random.choices(string.digits,k=6))
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge", headless=True, args=["--disable-gpu"])
    ctx=b.new_context(viewport={"width":1400,"height":900})
    pg=ctx.new_page()
    resp=[]
    def on_resp(r):
        try:
            if "/api/" in r.url and r.request.method=="POST":
                resp.append({"url":r.url,"status":r.status,"body":r.text()[:20000]})
        except Exception: pass
    pg.on("response", on_resp)
    pg.goto(URL, wait_until="networkidle", timeout=60000); time.sleep(2)
    pg.evaluate("""(creds)=>{const set=(sel,val)=>{const el=document.querySelector(sel);const d=Object.getOwnPropertyDescriptor(el.constructor.prototype,'value').set;d.call(el,val);el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));};
      set('input[type=text]',creds[0]); set('input[type=password]',creds[1]);}""", [user,"Test123456!"])
    time.sleep(0.5)
    dump(pg,"e01-login",store)
    pg.evaluate("""()=>{const b=[...document.querySelectorAll('button')].find(x=>(x.innerText||'').toUpperCase()=='PLAY'); if(b){b.disabled=false;b.click();}}""")
    time.sleep(6); dump(pg,"e02-weapon",store)
    # name field
    pg.evaluate("""()=>{const el=document.querySelector('input[type=text]'); if(el&&!el.value){const d=Object.getOwnPropertyDescriptor(el.constructor.prototype,'value').set;d.call(el,'Han');el.dispatchEvent(new Event('input',{bubbles:true}));}}""")
    time.sleep(0.5)
    click_idx(pg, [i for i in range(0,10)] and 3)  # next button index 3
    time.sleep(3); dump(pg,"e03-sect",store)
    pg.evaluate("""()=>{const el=document.querySelector('input[type=text]'); if(el&&!el.value){const d=Object.getOwnPropertyDescriptor(el.constructor.prototype,'value').set;d.call(el,'Han Sect');el.dispatchEvent(new Event('input',{bubbles:true}));}}""")
    time.sleep(0.5)
    pg.evaluate("""()=>{const b=[...document.querySelectorAll('button')].find(x=>(x.innerText||'').toUpperCase().includes('ENTER THE MURIM')); if(b){b.disabled=false;b.click();}}""")
    time.sleep(7); dump(pg,"e04-hub",store)
    ctx.storage_state(path=f"{OUT}/state2.json")
    json.dump({"user":user,"pass":"Test123456!"}, open(f"{OUT}/creds.json","w"))
    # walk halls
    for g in ["師","練","書","演","丹","武","醫","門","囊","我"]:
        r1=pg.evaluate("""(lab)=>{const bs=[...document.querySelectorAll('button,[role=button]')].filter(b=>b.offsetParent!==null&&!b.disabled); for(const b of bs){const t=(b.innerText||'').trim(); if(t.split(String.fromCharCode(10))[0]===lab){b.click(); return t.slice(0,40);}} return null;}""", g)
        time.sleep(3)
        print("HALL", g, "->", r1)
        d=dump(pg,"e05-hall-"+g,store)
        # sub-tabs: click each visible button one by one
        n=0
        try: n=len(pg.evaluate("()=>[...document.querySelectorAll('button,[role=button]')].filter(b=>b.offsetParent!==null&&!b.disabled).length"))
        except Exception: pass
        for i in range(min(n,12)):
            try:
                t=click_idx(pg,i); time.sleep(2.2)
                if t: dump(pg, f"e06-{g}-{i}", store)
            except Exception as e: print("skip",i,e)
        # back to hub
        pg.evaluate("""()=>{const bs=[...document.querySelectorAll('button,[role=button]')].filter(b=>b.offsetParent!==null); for(const b of bs){const t=(b.innerText||'').trim(); if(t==='←'||t.toUpperCase().includes('BACK')){b.click(); return;}}}""")
        time.sleep(2)
    json.dump(store, open(f"{OUT}/all_texts.json","w"), ensure_ascii=False, indent=1)
    json.dump(resp, open(f"{OUT}/api_bodies.json","w"), ensure_ascii=False, indent=1)
    b.close()
print("SCREENS", len(store), "API POSTs", len(resp), "USER", user)
