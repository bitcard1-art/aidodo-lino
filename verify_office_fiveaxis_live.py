#!/usr/bin/env python3
"""aidodo.kr/office/ — STEP 2 AIDODO 영업 5축 문구·이영도 의장 라이브 검증 (1440·390 + EN)."""
import asyncio, json, os, sys
os.environ.setdefault("LD_LIBRARY_PATH", "/workspace/.libs/ext/usr/lib/x86_64-linux-gnu")
from playwright.async_api import async_playwright
URL = "https://aidodo.kr/office/"
OUT = "/workspace/downloads"
RESULT = "/workspace/work/.q_admin/verify_office_fiveaxis_live_result.json"

async def main():
    res = {"checks": []}
    def check(name, ok, detail=""):
        res["checks"].append({"name": name, "ok": bool(ok), "detail": str(detail)[:300]})
        print(("PASS " if ok else "FAIL ") + name + ((" :: " + str(detail)[:200]) if detail and not ok else ""))
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for w, h, tag in [(1440, 900, "1440"), (390, 844, "390")]:
            ctx = await b.new_context(viewport={"width": w, "height": h})
            pg = await ctx.new_page()
            errs = []
            pg.on("console", lambda m: errs.append("console:" + m.text[:200]) if m.type == "error" else None)
            pg.on("pageerror", lambda e: errs.append("pageerror:" + str(e)[:200]))
            await pg.goto(URL, wait_until="domcontentloaded", timeout=90000)
            try:
                await pg.wait_for_function("() => { const el = document.querySelector('#pipeGrid .stage:nth-child(2) .nt'); return el && el.textContent && el.textContent.trim().length > 0; }", timeout=30000)
            except Exception:
                pass
            await pg.wait_for_timeout(2500)
            o = await pg.evaluate("""() => {
              const stages = [...document.querySelectorAll('#pipeGrid .stage')].map(s => ({ lb: (s.querySelector('.lb')||{}).textContent||'', nt: (s.querySelector('.nt')||{}).textContent||'' }));
              const txt = document.body.innerText;
              return { stages, hasOld: txt.includes('이영도 대표'), hasChair: txt.includes('이영도 의장'),
                       overflow: document.documentElement.scrollWidth - innerWidth, note2: (stages[1]||{}).nt || '' };
            }""")
            res["office_" + tag] = o
            check(f"[{tag}] office STEP 2 note = AIDODO 영업 5축 (협업·승인 대상)", "AIDODO 영업 5축 (협업·승인 대상)" in o["note2"], o["note2"])
            check(f"[{tag}] office '이영도 대표' 0", o["hasOld"] is False, o["hasOld"])
            check(f"[{tag}] office '이영도 의장' 표기", o["hasChair"] is True, o["hasChair"])
            check(f"[{tag}] office 가로 넘침 0", o["overflow"] <= 0, o["overflow"])
            check(f"[{tag}] office 콘솔·페이지 에러 0", len(errs) == 0, errs[:5])
            await pg.screenshot(path=f"{OUT}/office-fiveaxis-{tag}.png")
            await ctx.close()
        # EN note (5개국어 중 EN)
        ctx = await b.new_context(viewport={"width": 1440, "height": 900})
        pg = await ctx.new_page()
        await pg.goto(URL + "?lang=en", wait_until="domcontentloaded", timeout=90000)
        try:
            await pg.wait_for_function("() => { const el = document.querySelector('#pipeGrid .stage:nth-child(2) .nt'); return el && el.textContent && el.textContent.trim().length > 0; }", timeout=30000)
        except Exception:
            pass
        await pg.wait_for_timeout(1500)
        n_en = await pg.evaluate("() => ((document.querySelector('#pipeGrid .stage:nth-child(2) .nt')||{}).textContent||'')")
        res["en_note"] = n_en
        check("[EN] office STEP 2 note translated", "AIDODO Sales 5 Axes" in n_en, n_en)
        await ctx.close()
        await b.close()
    total = len(res["checks"]); passed = sum(1 for c in res["checks"] if c["ok"])
    res["summary"] = {"total": total, "passed": passed, "failed": total - passed}
    json.dump(res, open(RESULT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"\n== {passed}/{total} PASS ==")
    sys.exit(0 if passed == total else 1)

if __name__ == "__main__":
    asyncio.run(main())
