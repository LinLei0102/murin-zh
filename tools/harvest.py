import json, time, os
from playwright.sync_api import sync_playwright
URL="https://murin-production.up.railway.app/"; OUT="build/net"; os.makedirs(OUT,exist_ok=True)
seen={}
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge",headless=True,args=["--disable-gpu"])
    ctx=b.new_context(viewport={"width":1400,"height":900}, storage_state="build/verify/state.json")
    pg=ctx.new_page()
    def on_resp(r):
        try:
            seen[r.url]={"status":r.status,"type":r.request.resource_type,"ct":r.headers.get("content-type",""),"len":r.headers.get("content-length","")}
        except Exception: pass
    pg.on("response", on_resp)
    pg.goto(URL,wait_until="networkidle",timeout=60000)
    time.sleep(3)
    # visit halls to trigger lazy chunks
    for g in ["我","師","練","書","演","丹","武","醫","門","囊"]:
        pg.evaluate("""(g)=>{const bs=[...document.querySelectorAll('button,[role=button]')].filter(b=>b.offsetParent!==null&&!b.disabled);
          for(const b of bs){const t=(b.innerText||'').trim().split(String.fromCharCode(10))[0]; if(t===g){b.click(); return;}}}""",g)
        time.sleep(1.6)
        # click a few panel buttons to trigger modals
        for i in range(0,4):
            pg.evaluate("""(i)=>{const bs=[...document.querySelectorAll('button,[role=button]')].filter(b=>b.offsetParent!==null&&!b.disabled); if(bs[i])bs[i].click();}""",i)
            time.sleep(0.8)
    time.sleep(2)
    json.dump(seen,open(f"{OUT}/responses.json","w"),ensure_ascii=False,indent=1)
    local=[u for u in seen if u.startswith("https://murin-production.up.railway.app")]
    print("total",len(seen),"same-origin",len(local))
    for u in sorted(local): print(u)
    b.close()
