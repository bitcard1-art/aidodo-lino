#!/usr/bin/env python3
"""aidodo.kr #promo-video 5개국어 홍보 영상 검증 (로컬/라이브 공용).
usage: python3 verify_promo_video.py [base_url] [out_prefix]
"""
import asyncio, json, os, sys
os.environ.setdefault("LD_LIBRARY_PATH", "/workspace/.libs/ext/usr/lib/x86_64-linux-gnu")
from playwright.async_api import async_playwright

BASE = (sys.argv[1] if len(sys.argv) > 1 else "https://aidodo.kr").rstrip("/") + "/"
PREFIX = sys.argv[2] if len(sys.argv) > 2 else "live"
OUT = "/workspace/downloads"
RESULT = f"/workspace/work/.q_admin/verify_promo_video_{PREFIX}.json"
LANGS = ["ko", "en", "vi", "ja", "zh"]


async def main():
    res = {"base": BASE, "checks": []}

    def check(name, ok, detail=""):
        res["checks"].append({"name": name, "ok": bool(ok), "detail": str(detail)[:300]})
        print(("PASS " if ok else "FAIL ") + name + ((" :: " + str(detail)[:200]) if detail and not ok else ""))

    async with async_playwright() as p:
        b = await p.chromium.launch()
        for w, h, tag in [(1440, 900, "1440"), (390, 844, "390")]:
            for lang in LANGS:
                ctx = await b.new_context(viewport={"width": w, "height": h})
                pg = await ctx.new_page()
                errs, bad_req = [], []
                pg.on("console", lambda m: errs.append("console:" + m.text[:200]) if m.type == "error" else None)
                pg.on("pageerror", lambda e: errs.append("pageerror:" + str(e)[:200]))
                pg.on("response", lambda r: bad_req.append(f"{r.status} {r.url[:120]}") if r.status >= 400 else None)
                await pg.goto(BASE + "?lang=" + lang, wait_until="domcontentloaded", timeout=90000)
                try:
                    await pg.wait_for_function("() => !!document.querySelector('#promo-video #promoVideo')", timeout=20000)
                except Exception:
                    pass
                await pg.wait_for_timeout(1200)
                if BASE.startswith("http://127.0.0.1") or BASE.startswith("http://localhost"):
                    errs = [e for e in errs if "api.aidodo.kr" not in e and "ERR_FAILED" not in e]
                o = await pg.evaluate("""() => {
                  const sec = document.querySelector('#promo-video');
                  const v = document.querySelector('#promoVideo');
                  const s = document.querySelector('#promoSource');
                  const act = [...document.querySelectorAll('[data-promo-lang].is-active')].map(b => b.getAttribute('data-promo-lang'));
                  const r = sec ? sec.getBoundingClientRect() : null;
                  const vt = (document.querySelector('#promoTitle') || {}).textContent || '';
                  return {
                    exists: !!sec, inMain: sec ? !!sec.closest('main') : false,
                    afterHero: sec && document.querySelector('.hero') ? (sec.getBoundingClientRect().top >= document.querySelector('.hero').getBoundingClientRect().bottom - 2) : false,
                    beforePurpose: sec && document.querySelector('#purpose') ? (sec.getBoundingClientRect().top < document.querySelector('#purpose').getBoundingClientRect().top) : false,
                    src: s ? s.getAttribute('src') : '', vsrc: v ? v.currentSrc : '',
                    poster: v ? v.getAttribute('poster') : '', dlang: v ? v.getAttribute('data-lang') : '',
                    active: act, title: vt, htmlLang: document.documentElement.lang,
                    overflow: document.documentElement.scrollWidth - innerWidth,
                    promoOverflow: (() => { const sx = document.querySelector('#promo-video'); if(!sx) return -1; let m = sx.scrollWidth - sx.clientWidth; sx.querySelectorAll('*').forEach(el => { const r = el.getBoundingClientRect(); if (r.right > innerWidth + 0.5) m = Math.max(m, Math.ceil(r.right - innerWidth)); }); return m; })(),
                    vw: v ? v.videoWidth : 0, vh: v ? v.videoHeight : 0,
                    vwBox: v ? Math.round(v.getBoundingClientRect().width) : 0
                  };
                }""")
                res[f"{tag}_{lang}"] = o
                check(f"[{tag}/{lang}] #promo-video exists in main, after hero, before #purpose",
                      o["exists"] and o["inMain"] and o["afterHero"] and o["beforePurpose"], o)
                check(f"[{tag}/{lang}] video source = aidodo-promo-{lang}.mp4",
                      o["src"].endswith(f"/video/aidodo-promo-{lang}.mp4"), o["src"])
                check(f"[{tag}/{lang}] poster-{lang}.jpg + data-lang={lang}",
                      o["poster"].endswith(f"/assets/aidodo-promo-poster-{lang}.jpg") and o["dlang"] == lang, o["poster"])
                check(f"[{tag}/{lang}] active chip = {lang}",
                      o["active"] == [lang], o["active"])
                check(f"[{tag}/{lang}] html lang = {lang}", o["htmlLang"] == lang, o["htmlLang"])
                check(f"[{tag}/{lang}] title localized ({o['title'][:30]})", len(o["title"].strip()) > 0)
                check(f"[{tag}/{lang}] 가로 넘침 0", o["overflow"] <= 0, o["overflow"])
                check(f"[{tag}/{lang}] #promo-video 내부 가로 넘침 0", o.get("promoOverflow", -1) <= 0, o.get("promoOverflow"))
                check(f"[{tag}/{lang}] 콘솔·페이지 에러 0", len(errs) == 0, errs[:4])
                check(f"[{tag}/{lang}] 실패 요청 0", len(bad_req) == 0, bad_req[:4])
                # HTTP source check + metadata (first bytes) + poster via fetch
                net = await pg.evaluate("""async (lang) => {
                  const out = {};
                  try {
                    const r = await fetch('/video/aidodo-promo-' + lang + '.mp4', {method:'GET', headers:{'Range':'bytes=0-2047'}});
                    out.video = {status:r.status, ct:r.headers.get('content-type'), cr:r.headers.get('content-range')};
                  } catch(e){ out.video = {err:String(e)}; }
                  try {
                    const r2 = await fetch('/assets/aidodo-promo-poster-' + lang + '.jpg');
                    out.poster = {status:r2.status, ct:r2.headers.get('content-type')};
                  } catch(e){ out.poster = {err:String(e)}; }
                  return out;
                }""", lang)
                res[f"net_{tag}_{lang}"] = net
                check(f"[{tag}/{lang}] MP4 HTTP 200/206 video/mp4",
                      net["video"].get("status") in (200, 206) and "video/mp4" in (net["video"].get("ct") or ""), net["video"])
                check(f"[{tag}/{lang}] poster HTTP 200 image",
                      net["poster"].get("status") == 200 and "image" in (net["poster"].get("ct") or ""), net["poster"])
                # 실제 재생 확인 (데스크톱 첫 언어·영어만 시간 소모 줄이기 위해 1440에서만)
                if tag == "1440" and lang in ("ko", "en"):
                    play = await pg.evaluate("""async () => {
                      const v = document.querySelector('#promoVideo');
                      v.muted = true;
                      try { await v.play(); } catch(e) { return {err:String(e)}; }
                      await new Promise(r => setTimeout(r, 1500));
                      const out = {t:v.currentTime, rs:v.readyState, w:v.videoWidth, h:v.videoHeight, err:v.error ? v.error.code : 0};
                      v.pause();
                      return out;
                    }""")
                    res[f"play_{tag}_{lang}"] = play
                    check(f"[{tag}/{lang}] 재생 동작 (t>0, 1280x720, 에러 0)",
                          play.get("t", 0) > 0.2 and play.get("w") == 1280 and play.get("h") == 720 and play.get("err", 0) == 0, play)
                await pg.screenshot(path=f"{OUT}/aidodo-promo-{PREFIX}-{lang}-{tag}.png")
                await ctx.close()

        # 칩 클릭으로 영상 언어만 바꾸기 (사이트 언어는 유지) — 1440 ko
        ctx = await b.new_context(viewport={"width": 1440, "height": 900})
        pg = await ctx.new_page()
        errs = []
        pg.on("console", lambda m: errs.append("console:" + m.text[:200]) if m.type == "error" else None)
        pg.on("pageerror", lambda e: errs.append("pageerror:" + str(e)[:200]))
        await pg.goto(BASE + "?lang=ko", wait_until="domcontentloaded", timeout=90000)
        await pg.wait_for_timeout(1200)
        await pg.click('[data-promo-lang="ja"]')
        await pg.wait_for_timeout(1000)
        if BASE.startswith("http://127.0.0.1") or BASE.startswith("http://localhost"):
            errs = [e for e in errs if "api.aidodo.kr" not in e and "ERR_FAILED" not in e]
        o = await pg.evaluate("""() => {
          const v = document.querySelector('#promoVideo'), s = document.querySelector('#promoSource');
          return {src:s.getAttribute('src'), poster:v.getAttribute('poster'), dlang:v.getAttribute('data-lang'),
                  active:[...document.querySelectorAll('[data-promo-lang].is-active')].map(b=>b.getAttribute('data-promo-lang')),
                  htmlLang:document.documentElement.lang};
        }""")
        res["chip_ja"] = o
        check("[chip] 클릭으로 영상 ja 전환 · 사이트 언어 ko 유지",
              o["src"].endswith("aidodo-promo-ja.mp4") and o["active"] == ["ja"] and o["htmlLang"] == "ko", o)
        check("[chip] 에러 0", len(errs) == 0, errs[:3])
        await pg.screenshot(path=f"{OUT}/aidodo-promo-{PREFIX}-chip-ja-1440.png")
        await ctx.close()
        await b.close()

    total = len(res["checks"]); passed = sum(1 for c in res["checks"] if c["ok"])
    res["summary"] = {"total": total, "passed": passed, "failed": total - passed}
    os.makedirs(os.path.dirname(RESULT), exist_ok=True)
    json.dump(res, open(RESULT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"\n== {passed}/{total} PASS ==  ({RESULT})")
    return 0 if passed == total else 1


if __name__ == "__main__":
    sys.exit(asyncio.run(main()))
