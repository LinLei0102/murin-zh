import json, time, os, random, string
from playwright.sync_api import sync_playwright
URL="https://murin-production.up.railway.app/"; OUT="build/probe"; os.makedirs(OUT, exist_ok=True)
def dump(pg, tag, shot=True):
    d = pg.evaluate("""() => {
      const out=[];
      const walk=el=>{for(const n of el.childNodes){ if(n.nodeType===3){const t=n.textContent.trim(); if(t) out.push(t);} else if(n.nodeType===1) walk(n);}};
      walk(document.body);
      const btns=[...document.querySelectorAll('button,[role=button],a')].map(e=>({txt:(e.innerText||'').trim().slice(0,60),aria:e.getAttribute('aria-label')||''}));
      return {texts:out, btns, url:location.href};
    }""")
    json.dump(d, open(f"{OUT}/{tag}.json","w"), ensure_ascii=False, indent=1)
    if shot: pg.screenshot(path=f"{OUT}/{tag}.png")
    print("==",tag,"| texts",len(d['texts']),"| url",d['url'])
    print(json.dumps(d['texts'][:250], ensure_ascii=False))
    print("BTNS", json.dumps(d['btns'][:50], ensure_ascii=False)[:2500])
    return d
user = "yg" + "".join(random.choices(string.digits, k=6))
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge", headless=True, args=["--disable-gpu"])
    ctx=b.new_context(viewport={"width":1400,"height":900})
    pg=ctx.new_page(); logs=[]
    pg.on("console", lambda m: logs.append(m.type+": "+m.text[:300]))
    pg.goto(URL, wait_until="networkidle", timeout=60000); time.sleep(2)
    pg.evaluate("""(u)=>{ const set=(sel,val)=>{const el=document.querySelector(sel); const d=Object.getOwnPropertyDescriptor(el.constructor.prototype,'value').set; d.call(el,val); el.dispatchEvent(new Event('input',{bubbles:true})); el.dispatchEvent(new Event('change',{bubbles:true}));}; set('input[type=text]',u); set('input[type=password]','Test123456!'); }""", user)
    time.sleep(0.5)
    pg.evaluate("""()=>{const bs=[...document.querySelectorAll('button')]; const b=bs.find(x=>x.innerText.trim().toUpperCase()==='PLAY'); b.disabled=false; b.click(); return b.innerText;}""")
    time.sleep(8)
    dump(pg,"04-after-play")
    json.dump(logs[-40:], open(f"{OUT}/console.json","w"), ensure_ascii=False, indent=1)
    print("CONSOLE", json.dumps(logs[-12:], ensure_ascii=False)[:2000])
    ctx.storage_state(path=f"{OUT}/state.json"); print("USER", user)
    b.close()
