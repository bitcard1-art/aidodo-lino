# 배포·검증 기록 — aidodo.kr (aidodo-lino)

## 2026-12-31 (bpo-bar-copy) — 🏷️ #axes 슬림 BPO 카드 문구 정돈 — ① 걸려오는 전화·인바운드 ② AI가 먼저 거는 전화·아웃바운드 + `2027년 1~3월 무료` 알약 (커밋 `e03053a`)

- **요청**: 의장 승인 — BPO B안 적용과 함께 슬림 BPO 요약 1장 문구를 마케미 제안대로(01~04 카드·레이아웃·수치 무변경).
- **변경(2파일)**: `index.html` `.axis-bpo` — `BPO` 배지 옆 `.axis-bpo-free` 금색 알약 `2027년 1~3월 무료` 추가 · `① 병의원·매장 AI CS` / `② BUYDESK 구매 BPO` → `① 걸려오는 전화·인바운드` / `② AI가 먼저 거는 전화·아웃바운드` · CTA `bpo.aidodo.kr →` 유지 · `assets/i18n.js` `addBpoBar` 5개국어(ko·en·vi·ja·zh) 교체 + `axes.bpo.free` 신규 · `i18n.js?v=20261231bpo2line2`.
- **검증(라이브 Playwright 390×844 · 1440×900 × ko·en·vi·ja·zh = 10회)**: `scrollWidth` 390/1440 · 가로 넘침 0px · `scrollX 0` · 콘솔·페이지 오류 0 · 알약·문구 5개국어 표시 확인. 캡처 `downloads/aidodo-bpo-pill-390.png`.
- **Pages**: push `15e29d8..e03053a` → run 52875505349 success.

## 2026-12-30 (5) — 🃏 #axes 네 가지 번호 카드(01~04) · 03 병의원 AI 두 제품+사례 · 02 GEO '우리 회사' 기준 · 서랍 상담·문의 CS 단독 (커밋 `d776eea` · `7047aa8` · `e81f27d`)

- **지시(의장 2026-12-30 14:12·14:13·14:27·14:29)**: ① 14:12 캡처(`16284-*.jpg`) "이 병원 쪽도 무슨 내용인지를 모르겠어. 1, 2, 3 이런 식으로 구분을 해서 심플하게" → `#axes`를 01·02·03·04 번호 카드로 재편 ② 14:13 "병원 안에서의 구분… 병원에 CS 일체 응대 제품도 하나, 입원(소모품)·구매 대행 제품도 있고… 그리고 그거에 대한 사례를 얘기해 줘야지" + "기업 구매 대행의 예시가 병원 쪽이라면 지금 현재의 구도가 맞아" → 03 카드 안에 병원 2제품+각 사례 1줄, 04는 병원 외 기업 예시로 분리 ③ 14:27 "GEO는 우리 가게 개념이 아니라 우리 회사 개념" → 02 카드 `우리 회사` 기준(5개국어) ④ 14:29 캡처(`16286-*.jpg`) "여기는 CS가 들어가야 하는데 도도톡이 들어가야 하는 게 아니라" → ☰ 서랍 `상담 · 문의`에서 `💬 도도톡` 링크 제거, `통합 고객센터 (CS)`(cs.aidodo.kr) 단독.
- **커밋 3건** → origin/main push → GitHub Pages 반영 확인(라이브 `index.html` sha256 `191358d9…` · `assets/i18n.js` `a4519e9b…` 로컬 일치 · `?v=20261230cards4`).
- **#axes 개편(4카드 · 5개국어 `assets/i18n.js` 끝 `addCards4` 오버레이 · 기존 `addA30` axes 키 덮음)**:
  - 제목 `지금 바로 시작하는 네 가지` (eyebrow `START HERE · 네 가지 주력`) — 카드마다 번호 배지 `01`~`04` + 짧은 이름 + 제목 + 설명 1줄 + 가격 1줄 + 버튼 1개(03은 제품별 버튼) + 도메인 1줄.
  - **01 · 동네 가게** — `AI가 찾아주는 무료 지도` · `AI가 내 가게를 찾아 예약·주문·견적까지 받아 줍니다.` · `기본 0원 · 카드 없음` · `내 가게 무료로 시작 →` → `https://kamf.aidodo.kr/`
  - **02 · AI 검색 진단** — `AI 검색에 우리 회사가 나오는지 확인` · `ChatGPT·Gemini·Claude 등에 우리 회사·홈페이지를 물어본 결과를 보여 드립니다.` · `무료 진단 0원 · 정비 199,000원(1회) · 월 99,000원` · `무료 진단 받기 →` → `https://geo.aidodo.kr/`
  - **03 · 병의원 AI** — `병원 안 두 가지 — 문의 응대와 소모품 구매` 안에 ① **병의원 CS 1차 응대** `사례: 밤중 외국인 시술 문의를 영어로 1차 응대하고 원장님께 3줄 요약으로 넘깁니다.` → `병의원 음성 체험 →` `https://kamf.aidodo.kr/clinic/mio/` ② **병의원 소모품·장비 구매 대행** `사례: 피부과 니트릴 장갑 20박스 등 소모품 견적 비교·단가 조율.` → `구매 대행 예시 보기 →` `https://trade.aidodo.kr/buydesk/` · 가격 `월 49만 / 99만 / 199만 원 · 2주 파일럿 상담`(옛 `99만~150만 원`·`2027년 1~3월 0원` 제거).
  - **04 · 기업 구매 대행** — `견적 비교·협상을 정리하는 AI 구매 담당` · `공급사 조건을 비교·조율해 담당자 승인 직전까지 준비합니다.` · `사례: 택배박스 3호 2,000개 분할 협상 — 병원 외 제조·유통·사무 기업` · `월 49만 / 99만 / 199만 원 · 2주 파일럿 상담` · `구매 대행(BUYDESK) 보기 →` → `https://trade.aidodo.kr/buydesk/`
  - **레이아웃 CSS**: `.axes-grid--focus` 4열(`align-items:start`) · ≤1120px 2열 · ≤640px 1열 · `.axis-no` 번호 배지 · `.axis-subs/.axis-sub/.axis-eg` 서브 블록. 기존 `#axesLegacy`(이전 3축 접힘)·모바일 화면고정·히어로 3숫자(`1.13억+ · 512만+ · 50개국`)·히어로 금색 CTA 없음 그대로 유지.
- **서랍 수정**: `index.html` `.rail-contact`의 `<a href="https://dodotalk.aidodo.kr/" data-i18n="rail.room">💬 도도톡</a>` 및 앞 ` · ` 삭제 → `통합 고객센터 (CS)`(cs.aidodo.kr, i18n `rail.cs` 5개국어)만 남김.
- **검증(라이브 Playwright 390×844 · 1440×900 × ko·en·vi·ja·zh = 10회)**: `scrollWidth` = 390/1440(전체 스크롤 최대값 동일) · 가로 넘침 **0px(전·후 0)** · `scrollX 0` 강제 후에도 0 · 콘솔 오류 **0** · 페이지 오류 **0** · 실패 요청 **0** · `#axes` 카드 **4개**(390 1열 · 1440 4열) · 히어로 금색 CTA 0 · 서랍 `.rail-contact` = `상담 · 문의 / 통합 고객센터 (CS)` · 도도톡 링크 0 · 링크 4개 URL 200(`kamf`·`geo`·`kamf/clinic/mio`·`trade/buydesk`). 로컬 QA의 콘솔 오류 4건은 127.0.0.1→`api.aidodo.kr` CORS뿐(같은 출처 라이브 0).
- **캡처**: `downloads/aidodo-kr-cards-1234-390.png` · `downloads/aidodo-kr-cards-1234-section-390.png` · `downloads/aidodo-kr-cards-1234-1440.png` · `downloads/aidodo-kr-cards-1234-section-1440.png` · `downloads/aidodo-kr-drawer-cs-390.png` · QA JSON `work/.scratch/aidodo-cards4-20261230/{local,live}_qa.json`.

## 2026-12-30 (4) — 🔒 모바일 화면고정·가로 밀림 완치 + 히어로 금색 CTA 제거 + 캄프 카드 타이틀 「AI가 찾아주는 무료 지도」 통일 (커밋 `c977923`)

- **지시(의장 2026-12-30 13:45~13:50, 삼성 인터넷 캡처 `attachments/2026-12-30/16274·16272·16270-*.jpg`)**: "화면고정" · "왜 고치고 나서 화면을 고정을 안 시키는 거야?" · "캄프 들어가는 게 위에도 있고 바로 밑에도 또 있잖아." · "캄프 소개할 때 그렇게 캄프에 있는 타이틀을 써 줘." → 추가 지시: "타이틀을 AI가 찾아주는 무료 지도로." · "위에도 3개는 밑에 있잖아. 얘는 금색을 없애는 게 맞을 것 같은데."
- **커밋 `c977923`** → origin/main push → GitHub Pages run success(headSha `c977923…`) → 라이브 sha256 로컬 일치 (`index.html` c40f13f2…, `assets/i18n.js` 188084fb… · `?v=20261230lock1`).
- **변경(2파일)**:
  - **화면고정(삼성 인터넷 가로 밀림·확대 잠금)**: `<meta name="viewport">` → `width=device-width, initial-scale=1, maximum-scale=1.0, user-scalable=no, viewport-fit=cover` · `html,body{max-width:100%;overflow-x:hidden;overflow-x:clip;overscroll-behavior-x:none}` + `body{touch-action:pan-y;text-size-adjust:100%}` · 가로 스크롤 칩 레일 `.org-gchips{touch-action:pan-x pan-y}`(의도된 가로 스크롤 유지) · 하단 JS 가드(scrollX≠0이면 `scrollTo({left:0,top:scrollY,behavior:'instant'})` 즉시 복귀 · `gesturestart` 차단 · coarse pointer에서 `dblclick` 차단).
  - **히어로 정리**: 금색 `내 가게 무료로 시작 →` 버튼(`.hero-cta-row`) · 요약 줄(`.hero-cta-note`) · 보조 링크 2개(`.hero-alt`) 제거(아래 `#axes` 세 갈래 카드와 중복) + 관련 CSS 삭제. 데이터 3숫자(`1.13억+ · 512만+ · 50개국`)가 첫 화면에 크게 — 모바일 `.hero-facts--focus b` 26px·간격 24px.
  - **캄프 카드 타이틀 통일**: `#axes` 첫 카드 `h3` = **`AI가 찾아주는 무료 지도`**(구: `내 가게를 AI가 찾고, 예약번호까지`) · 설명 `axes.f1.d`에 예약·주문·견적 유지(`…찾아 예약·주문·견적까지 받아 줍니다.`) · 5개국어 `assets/i18n.js` `addA30.axes.f1.t/d` 동일 반영(en `The free map where AI finds your shop` · vi `Bản đồ miễn phí để AI tìm thấy quán của bạn` · ja `AIがお店を見つけてくれる無料の地図` · zh `AI 找得到您店铺的免费地图`). 카드 CTA `내 가게 무료로 시작`(kamf)은 이제 첫 화면 1곳뿐이라 유지.
- **검증(라이브 Playwright 390×844 · 1440×900 × ko·en·vi·ja·zh = 10회)**: `scrollWidth` 항상 390/1440(전체 스크롤 구간 최대값 390 · 1440, 라이브 높이 8,463 / 6,116) · 가로 넘침 요소 **0건**(클립 조상 제외 기준 0) · `window.scrollTo(9999,…)` 강제 후 `scrollX 0` · viewport meta 확인 · body `touch-action: pan-y` · 히어로 금색 CTA **0개**(`.hero a` 0) · `#axes` 카드 3개 · 3숫자 첫 화면 안(bottom 444/536/627 < 844) = API `unified_total 113,491,205`·`mining.total 5,127,874` → `1.13억+ · 512만+ · 50개국` · sticky 헤더 top 0(스크롤 1200) · 콘솔 오류 **0** · 페이지 오류 **0** · 실패 요청 **0**.
- **원인 1줄**: 가로 넘침 요소 실측 0(390)인데도 `body{overflow-x:hidden}`만으로 방치 + `user-scalable` 미지정이라 삼성 인터넷이 가로 팬·핀치 확대를 허용 → `maximum-scale=1.0, user-scalable=no` + `overflow-x:clip` + `touch-action:pan-y` + scrollX 0 가드로 잠금.
- **캡처**: `downloads/aidodo-kr-locked-hero-390.png` · `downloads/aidodo-kr-locked-axes-390.png`(+`-axes-cards-390.png`) · QA JSON `work/.scratch/aidodo-lockfix-20261230/{local,live}_qa.json`.

## 2026-12-30 (3) — ✂️ 헤더 우측 중복 `내 가게 무료로 시작` 버튼 제거 · 히어로 금색 CTA 1개만 유지 (커밋 `9952e02`)

- **지시(의장 2026-12-30 13:27)**: 모바일 캡처 `attachments/2026-12-30/16266-70a7ec62d18d4207a58210f748c13f00.jpg` — 헤더 우측 검은 버튼과 히어로 금색 버튼이 같은 문구로 2번 노출 → **"중복임"**.
- **커밋 `9952e02`** → origin/main push → GitHub Pages built(`9952e02`) → 라이브 `index.html`·`assets/i18n.js?v=20261230dedup1` sha256 로컬 일치.
- **변경(2파일)**: ① `index.html` 헤더 `a.btn.btn-primary.btn-sm.nav-cta`(kamf) 삭제 + `.nav-cta` CSS 4줄 삭제(기본·≤1120 숨김·≤1120 노출·≤600 패딩) — 데스크톱·모바일 모두 헤더에서 제거, 히어로 `.hero-cta-main`(금색 `내 가게 무료로 시작 →`) 1개만 유지. ☰ 서랍 하단 `rail-cta`·`#axes` 첫 카드 CTA는 그대로 둠(첫 화면 중복 아님). ② `assets/i18n.js` `hero.focus2.v` 정적 fallback 5개국어 `528만+`→`512만+`(`5.12M+`·`5,12 triệu+`·`512万+`) + `index.html` `#heroFocusLeads` 정적값 동기화 · i18n.js 캐시버스터 `?v=20261230dedup1`.
- **리드 수치 확인(지시 사항)**: `aidodo.kr` JS는 이미 `/v1/public/stats`의 `mining.total`(=`unified.breakdown.leads`=5,127,874)을 읽고 있었고, 12:16 시점 `5,287,002`(528만+)에서 API 정본 자체가 13:28 `5,127,874`(512만+)로 내려감 — 화면 `512만+`는 stale이 아니라 API 실시간 정본과 일치. 백엔드 무수정.
- **검증(라이브 Playwright 390×844 · 1440×900 × ko·en·vi·ja·zh = 10회)**: 헤더 `.nav-cta` **0(비표시 0)** · 첫 화면(첫 뷰포트) `내 가게 무료로 시작` 버튼 **1개**(금색 `rgb(176,131,68)` 히어로 CTA, 390: 18~372 × 354~413) · 헤더 자식 가로 넘침 0 · 페이지 가로 넘침 **0px**(scrollWidth=390/1440) · 콘솔 오류 **0** · 페이지 오류 **0** · 실패 요청 **0** · 히어로 3칸 `1.13억+ · 512만+ · 50개국`(en/vi/ja/zh `113.4M+ · 5.12M+ · 512万+`) = API `unified_total 113,491,205`·`mining.total 5,127,874`와 일치 · `#wlbLeads 5,127,874` 일치.
- **캡처**: `downloads/aidodo-kr-dedup-cta-390.png` · `downloads/aidodo-kr-dedup-cta-1440.png` · QA JSON `work/.scratch/aidodo-dedup-cta-20261230/{local,live}_qa.json`.

## 2026-12-30 (2) — 📊 첫 화면 대표 숫자 3칸 실시간 API 연동 — `0원 · 19개 항목 · 2주` → `1.12억+ · 528만+ · 50개국` (커밋 `d5c9948`)

- **지시(의장 2026-12-30 12:07)**: "대외적으로 볼 때에는 데이터를 갖고 있는 게 훨씬 더 회사가 커 보이지, GEO 19개·BPO 2주가 뭐가 더 커 보여. 그리고 우리가 실적이 데이터에 대한 부분을 왜 다 뺐어?" — 히어로 3칸을 데이터 규모 수치로 즉시 복구.
- **커밋 `d5c9948`** → origin/main push → GitHub Pages 반영 (라이브 `index.html` sha256 = 로컬 `09717e3f…` 일치 · `assets/i18n.js?v=20261230herostats1` sha256 일치).
- **히어로 3칸(`#heroLiveFacts`)**: ① `1.12억+` — `통합 매장·기업 DB` ② `528만+` — `글로벌 영업 리드` ③ `50개국` — `글로벌 수집·매장 풀`.
  - ①·②는 `#worldLiveBar`와 **같은 `/v1/public/stats` 응답 · 같은 `paintLive()`** 안에서 채움(추가 호출 0 · 30초 자동 갱신 · 언어 전환 시 재도색). 실측 `unified_total 112,160,643` → `1.12억+`, `mining.total 5,287,002` → `528만+`(floor/1만). 하드코딩 부풀리기 없음(정적 값은 API 실패 시 fallback).
  - ③은 API에 `countries` 필드 없음 → 정본 `50개국` 유지(응답에 `countries` 생기면 `paintLive()`가 자동 대체, 5개국어 단위 처리).
  - 5개국어 `assets/i18n.js` `addA30`의 `hero.focus1~3.v/l` 갱신(ko·en·vi·ja·zh) — en `112.1M+ / 5.28M+ / 50 countries`, vi `5,28 triệu+`, ja `528万+ / 50か国`, zh `528万+ / 50国`.
- **`0원 · 19개 항목 · 2주` 유지**: 버튼 아래 작은 보조 줄 **`캄프 0원 · GEO 19개 무료 진단 · BPO 2주 파일럿`**(`hero.cta.note`, 5개국어)로 이동 — 정보 삭제 0.
- **모바일 390 각주 가림 수정**: `AI 상담` 플로팅 버튼(283~380 × 782~834)이 각주 1행 끝을 실제로 덮던 문제(수정 전 rect 겹침 측정) → ≤720px `.hero{padding-bottom:84px}` + `.hero-datacaveat{padding-right:112px}` (각주 텍스트 rect 18~249 · 버튼 283~ → 겹침 0).
- **검증(라이브 Playwright 390×844 · 1440×900 × ko·en·vi·ja·zh = 10회)**: 콘솔 오류 **0** · 페이지 오류 **0** · 실패 요청 **0** · 가로 넘침 **0px** · 3칸 값·라벨과 `#worldLiveBar`(`wlbLeads 5,287,002 · +491 · 54,355 · 80,770 · 실시간 · 12. 30. 12:18 갱신`) API 실측 일치 · 각주↔버튼 rect 겹침 **0**.
- **캡처**: `downloads/aidodo-kr-hero-stats-390.png` · `downloads/aidodo-kr-hero-stats-1440.png` · QA `work/.scratch/aidodo-hero-stats-20261230/live_qa.json` (로컬 `local_qa.json`).

## 2026-12-30 — 🧭 A안 허브 IA 재설계 — 홈 8섹션 · ☰ 서랍 3그룹+접힘 · 지도 브리지·실시간 지표 바 · 요금 3줄 · DB 1.12억+ 통일 (커밋 `ed401cb`)

- **지시(의장 2026-12-30 10:09→10:23→10:26)**: 기획미×마케미 정본 `work/pmm-worker/plans/aidodo-kr-hub-ia-redesign-20261230.md` **A안(추천)** 로컬 구현 → 캡처 확인 후 **"로컬에서 멈추지 말고 다 적용(배포)해"** → 추가 지적 *"지금 계속 채굴하는데 aidodo.kr 수치가 하나도 안 바뀐 것 같다"* → 지도 아래 **실시간 숫자 바** 반영.
- **커밋 `ed401cb`** → origin/main push → GitHub Pages built(`ed401cb`) → 라이브 sha256 로컬 일치(5개 파일 200: index.html 375,490B · assets/i18n.js · assets/aidodo-brand.js · llms.txt · llms-full.txt).
- **변경 5파일**: `index.html` · `assets/i18n.js`(?v=20261230aplan1 · 끝에 5개국어 오버라이드 97+6키 추가, 전 언어 DB 숫자 통일) · `assets/aidodo-brand.js`(?v=20261230aplan1 · 법인 표기 통일 + `#brandStorySlot` 삽입) · `llms.txt` · `llms-full.txt`.
- **홈 8섹션(보이는 섹션 12 → 8)**: ①hero(주 버튼 `내 가게 무료로 시작`→kamf · `0원·카드 없음·1분·로그인 한 번` · 보조 링크 2(GEO 무료 진단 · BPO 10분 데모) · 주력 3숫자 0원/19개 항목/2주 · 검색·칩·11개 나열·옛 숫자 3개는 접힘 `하고 싶은 일로 찾기`) ②`#axes` 세 갈래 3카드(캄프 무료 · GEO 199,000/월 99,000 · BPO 병의원 CS·BUYDESK 2주 파일럿) ③`#world` 지도 유지 + 브리지 3버튼 + 11칩 접힘 + **실시간 지표 바** ④`#cases-proof` ⑤`#fees` 주력 3줄 + `전체 11개 플랫폼 요금 보기` 접힘(GEO `별도 유료 구독 없음` 삭제→유료 라인업 199,000/99,000/프로 290,000 예정) ⑥`#knowledge` ⑦`#hub-faq` ⑧`#more` 더 보기 접힘 4개(`#purpose`+`#axc` · `#assets` · `#directors` · `#brand-story`) — 텍스트 삭제 0 · 기존 앵커 id 80개 전부 보존(+13 신규). 해시 이동 시 조상 `<details>` 전부 자동 열기(딥링크 11개 검증).
- **☰ 서랍(41항목 → 보이는 12줄 + 더 보기 접힘 1 + 하단 CTA)**: 3그룹(지금 시작하는 세 갈래 3 · 알아보기 5 · 회사 4) + 접힘(다른 플랫폼 8개·자료·유틸 18) + 하단 고정 `내 가게 무료로 시작 →`(kamf). 서랍 스크롤 0(데스크톱 758px·모바일 702px = client 높이와 동일). 헤더 CTA도 `내 가게 무료로 시작`(kamf) 교체 + 모바일(≤600px) 노출(390px 우측 376px 안).
- **P0 정합 3건**: ① DB 대표 숫자 정적 `1.16억+` 19곳 → **`1.12억+`**(라이브 API `unified_total 112,001,362`, 기준일 2026-12-30 표기, breakdown 372만/513만/382만/공공·G2B 30만/9,902만으로 정정) + paintLive가 `unified_total`로 main 본문 문구까지 갱신 ② GEO 유료 라인업 반영(옛 `유료 구독 없음`·`첫 3개월 무료` 잔재 0) ③ 법인 표기 `AIDODO (aidodo.kr) · 운영: 주식회사 케이알시스` 통일(`주식회사 에이아이도도` 0). JSON-LD OfferCatalog(GEO Offer 2개 추가)·FAQPage·ItemList·llms.txt·llms-full.txt 동기화.
- **실시간 지표 바 신설(`#worldLiveBar`, 지도 바로 아래)**: `리드 5,286,927 · 오늘 +416 · 이메일 54,126 · SNS 80,252 · 실시간 · 12. 30. 10:31:24 갱신` — `/v1/public/stats`의 `mining.total`·`today.new_leads`·`carry.email`·`carry.sns`·`updated_at` 30초 자동 갱신, 실패 시 정적 fallback(5,127,721/+399/54,062/80,124).
- **검증(라이브 Playwright 1440·390)**: 콘솔 오류 **0** · 페이지 오류 **0** · 실패 요청 **0** · 깨진 이미지 0 · 링크 437 · 가로 넘침 0px(모바일 `scrollWidth 390`, 전체 details 열고 58,689px에서도 390) · 문서 높이 10,877→6,280 / 17,336→8,549 · `bitcard1` 0 · `RSI` 0 · `1.16억` 0 · 헤더 CTA·hero 버튼(모바일 bottom 413 < 844) 확인.
- **캡처**: `work/pmm-worker/plans/shots-aidodo-kr-a-local-20261230/` (`desktop-1440-*.png` 11장 · `mobile-390-*.png` 7장 = 로컬 18장(+`_local-api-mock-world.png`), `live-desktop-1440-*.png` 6장 · `live-mobile-390-*.png` 5장 = 라이브 11장, `_verify_a-local.json` · `_verify_live.json`).


## 2026-12-25 — 🚀 /mcp/geo · /mcp/bpo · /mcp/b2b 공식 엔드포인트 표·설명 추가 — 슬림 무토큰 엔드포인트 8종 (커밋 `16018bd`)

- **배경**: Claude 공식 디렉터리 2순위 제출 — 백엔드에 `/mcp/geo`·`/mcp/bpo`·`/mcp/b2b` 게스트 엔드포인트 3종 신설(b2b-aidodo-api `f293268`·`175dbc3`, 서울 Lightsail 배포 완료)에 맞춰 문서 https://aidodo.kr/mcp/ 에 3종 행·설명 추가.
- **커밋 `16018bd`** → origin/main push → GitHub Pages 반영 (라이브 `mcp/index.html`·`llms.txt`·`llms-full.txt` SHA-256 = 로컬 일치 · 200). 변경 3파일: `mcp/index.html` · `llms.txt` · `llms-full.txt`.
- **mcp/index.html**: 「슬림 엔드포인트 5종」 → **8종(무토큰)** — 표에 `https://api.aidodo.kr/mcp/geo`(3개: `geo_audit_url`·`geo_get_action_card`·`geo_request_fix`) · `https://api.aidodo.kr/mcp/bpo`(3개: `bpo_list_services`·`bpo_get_case_study`·`bpo_request_pilot`) · `https://api.aidodo.kr/mcp/b2b`(3개: `b2b_search_suppliers`·`b2b_get_supplier_detail`·`b2b_request_inquiry`) 행 추가 · 사용 예 5개씩 추가 · meta/og 설명·curl 안내·Registry 줄의 5종→8종 갱신.
- **llms.txt · llms-full.txt**: 같은 8종 목록·설명(한/영) 동기화.
- **검증(라이브)**: `https://aidodo.kr/mcp/` 200 · 37,833 bytes — `/mcp/geo`·`/mcp/bpo`·`/mcp/b2b` 등장 ✓ · `https://aidodo.kr/llms.txt` 200 67,250 bytes · `llms-full.txt` 200 72,614 bytes — 로컬 SHA-256 일치.
- **도도 광장**: `TRACE-1206` (d10 · kind dev · status done).


## 2026-12-25 — 🔌 /mcp/kamf · /mcp/ip 공식 엔드포인트 표·설명 추가 — 슬림 무토큰 엔드포인트 5종 (커밋 `3bf531b`)

- **배경**: Claude 공식 디렉터리 제출 패키지(2026-12-25) — 문서 URL https://aidodo.kr/mcp/ 에 `/mcp/kamf`·`/mcp/ip` 미등재(실측 0회) → KAMF·IP 문구 정리 배포(b2b-aidodo-api `d8b66cd`)와 함께 표·설명 추가.
- **커밋 `3bf531b`** → origin/main push → GitHub Pages 반영 (라이브 `mcp/index.html`·`llms.txt`·`llms-full.txt` SHA-256 = 로컬 일치 · 200). 변경 3파일: `mcp/index.html` · `llms.txt` · `llms-full.txt`.
- **mcp/index.html**: 「슬림 엔드포인트 3종」 → **5종(무토큰)** — 표에 `https://api.aidodo.kr/mcp/kamf`(3개: `kamf_search_stores`·`kamf_request_quote`·`kamf_check_request`) · `https://api.aidodo.kr/mcp/ip`(3개: `ip_search_catalog`·`ip_get_detail`·`ip_request_inquiry`) 행 추가 · 사용 예 5개씩 note · 코드 블록 2줄 · meta/og description · Registry 카드(슬림 무토큰 5종) 갱신.
- **llms.txt · llms-full.txt**: 같은 5종 목록·설명(한/영) 동기화.
- **검증(라이브)**: `https://aidodo.kr/mcp/` 200 · 33,440 bytes — `/mcp/kamf`·`/mcp/ip` 각 8회 · "엔드포인트 5종" ✓ · `https://aidodo.kr/llms.txt` 200 65,939 bytes · `llms-full.txt` 200 71,680 bytes — 로컬 SHA-256 일치.


## 2026-12-24 (6) — 🌐 메인 #assets 「외부용 한눈 구성」 교체 — 확보 총량 4.98억 → 통합 고유 ≈2.33억 → 즉시 사용 이메일 5,370만 + 권역별 분포표 (커밋 `2e5667c`)

- **지시(의장 2026-12-24 23:39)**: "aidodo.kr 메인 DB 통계를 복잡한 내부 용어 빼고 '확보 총량 4.98억 → 통합 고유 약 2.33억(표본 실측) + 권역별 분포표' 한 줄 흐름으로 바로 교체·배포해 주세요."
- **정본**: `work/agents/shared/unified-dedup-canonical-analysis-20261224.md` (운영 DB 116,023,275 × Global Lake 193,246,693 교차 중복 실측 · 통합 고유 232,960,239 · 범위 223,456,189~239,263,357).
- **커밋 `2e5667c`** → origin/main push → GitHub Pages built(`2e5667c`) 확인. 변경 4파일: `index.html` · `assets/i18n.js`(끝 5개국어 키 50개 추가, `?v=20261224oneline1`) · `llms.txt` · `llms-full.txt`.
- **#assets 교체 내용**: ① 한 줄 흐름 간판 3칸 — **확보 총량 `4.98억`**(전 세계 254개국 원시 수집 · 중복 포함) → **통합 고유 사업체 `≈ 2.33억`**(운영 DB·Global Lake 교차 중복 제거 · 표본 실측, 범위 2.23~2.39억) → **즉시 사용 이메일 `5,370만`**(Global Lake 정제 완료 · 지속 확대 중) ② 바로 아래 **권역별 분포표** 7행(유럽 · 남미·중남미 · 북미 · 동북아 · 동남아 · 오세아니아 · 중동·남아시아·아프리카·기타, 390px에서는 카드형 3열로 펼침) ③ 하단 실전 배지 `국내 기업 3,822,435` · `글로벌 바이어 72,609` · `조달 낙찰 304,456건` ④ 정직한 각주 1줄.
- **제거(내부 용어)**: Bronze/Silver 라벨 · `운영 DB와 별도` · `교차 중복 제거 진행 중` · 이전 `1.16억+`·`1.93억`·`5,369만` 카드 · `수치 기준(db-basis)` · 실시간 상황판(`#liveBoard`) · `asset-mini`(7·9·2·11) · 기존 각주 — #assets 안에서 전부 제거. 금지 문구(`통합 6.14억`·`고유 4.98억`·`3.09억 고유`) 0건.
- **5개국어**: KO/EN/VI/JA/ZH 50키(흐름 3칸 · 권역 표 4+21 · 배지 6 · 각주 · 리드) 추가 — EN 498M/≈233M/53.7M · VI 498 triệu/≈233 triệu/53,7 triệu · JA 4.98億/≈2.33億/5,370万 · ZH 4.98 亿/≈2.33 亿/5,370 万.
- **llms 동기화**: `llms.txt` §3 · `llms-full.txt` §5 — 한 줄 흐름 표 + 권역별 분포표 + 실전 배지 + 각주. 글로벌 바이어 72,609(해외 바이어 32,379 + 수입 인콰이어리 40,230) · 조달 낙찰 304,456건. 구 `1.93억`/`5,369만` 표기 0.
- **검증(로컬·라이브 Playwright)**: 로컬 5개국어 × 390·1440 **330/330 PASS** · 라이브 5개국어 × 390·1440 **346/346 PASS** — 콘솔 오류 0 · 페이지 오류 0 · 실패 요청 0 · 가로 넘침 **0px**(`scrollWidth == innerWidth`, #assets 자식 넘침 0) · 흐름 3칸·권역 7행·배지 3·각주 확인. 스크린샷 `downloads/aidodo-hub-unified-390.png` · `downloads/aidodo-hub-unified-1440.png` (+ `-section-390/1440`). QA `work/.scratch/aidodo-unified-1224/{local,live}-qa-result.json`.

## 2026-12-24 (5) — 📊 메인 통계 Global Lake 반영·메인 노출 + W01 캐미 주기 정정 (커밋 `b24c214`)

- **지시(의장 2026-12-24 22:22~22:26)**: "Aidodo.kr 도. 통계 변경해" + "보여 주기 위한 것도 커" → 운영 DB 정본 `1.16억+`는 유지하고 **Global Lake 데이터 레이크**(원시 4.98억 · 중복 제거 활성 고유 1.93억 · 즉시사용 이메일 5,369만)를 메인 화면에서 한눈에 크게. (추가) W01 캐미 카드 옛 표기 `매일 02:05` → `매시간 순환`.
- **커밋 `b24c214`** → origin/main push → GitHub Pages built(`b24c214`) 확인. 변경 5파일: `index.html` · `assets/i18n.js`(끝에 5개국어 오버레이 추가, `?v=20261224lake1`) · `assets/global-lake-stats.json`(신규 스냅샷) · `llms.txt` · `llms-full.txt`.
- **통계 밴드 메인 노출**: 하단 접힘 `#aiDevInfo` 안에 있던 `#assets`(숫자로 보는 AIDODO)를 꺼내 `#world` 바로 아래로 이동(`main > section` 순서 axes→world→assets→directors→…). 텍스트 삭제 0.
- **Global Lake 지표 카드(`#lakeBand`)**: 다크 밴드 안 청록 카드 3장 — 원시 수집(Bronze) **4.98억** · 중복 제거 활성 고유(Silver) **1.93억** · 즉시사용 이메일 **5,369만**(숫자 58px 데스크톱 / 36px 모바일). 헤더에 정직 라벨 칩 **"교차 중복 제거 진행 중 · 운영 DB와 별도"**, 각주(별도 데이터 레이크 · 합산 안 함 · 교차 중복 제거 진행 중) + 기준 시각(`2026-12-25 00:33 KST`).
- **스냅샷 정본**: `assets/global-lake-stats.json` — `work/kr-ax-cloud/scripts/build_global_lake_snapshot.py --out work/aidodo-deploy/assets/global-lake-stats.json`로 생성. 값: bronze 497,891,670(451파일·23.60GB, P1~P3 492,190,666 + UK CH 5,701,004) · silver active_unique 193,246,693(활성 216,430,429 − 교차중복 23,183,736) · email_usable 53,695,505 · queue 40,028,295 · lake_carry 585. 페이지가 같은 출처로 fetch(실패 시 HTML 정본값 유지).
- **운영 DB 정본 유지**: `#assetStores` 1.16억+ (live `/v1/public/stats` unified_total 116,023,230 → 1.16억+), 바이어 32,379 · 국내 기업 3,822,435, 실시간 상황판 7,595,070 매장 · 5,278,728 리드 — 그대로.
- **5개국어**: KO 4.98억/1.93억/5,369만 · EN 497.9M/193.2M/53.7M · VI 497,9 triệu/193,2 triệu/53,7 triệu · JA 4.98億/1.93億/5,369万 · ZH 4.98亿/1.93亿/5,369万. 새 키 `lake.*` 11개 + `db.basis.lake` · `assets.lead` · `hsec.82` 갱신(5개국어). 언어 전환 시 `__paintLake` 재도색.
- **같이 갱신**: meta description · og:description · JSON-LD FAQ · 화면 FAQ에 Global Lake 문구, `llms.txt`·`llms-full.txt` 실측 자산 표에 Global Lake 행.
- **W01 캐미 주기**: `org.wk2.t1` `매일 02:05` → **`매시간 순환`**(스케줄 `🌏-캐미-해외-매장-매일-순환-수집` every 1h · 2026-12-22 의장 확정). EN Hourly cycle · VI Chu kỳ mỗi giờ · JA 毎時巡回 · ZH 每小时循环.
- **검증(로컬·라이브 Playwright)**: 390·1440(라이브) 가로 넘침 **0px** · 콘솔 오류 **0** · 실패 요청 **0** · `#assets` details 밖 · lakeVisible · 숫자/칩/기준시각 확인 · 4개 언어(lang=) 넘침 0 · 미번역 0. 스크린샷 `downloads/aidodo-hub-stats-live-390.png` · `downloads/aidodo-hub-stats-live-1440.png`.

## 2026-12-24 (4) — 🏥 KAMF 업종 드롭다운 정리 · 피부과·성형외과 전담(장우석) 라우팅 JSON 반영 (커밋 `682811a`)

- **지시(의장 2026-12-24 14:31~14:36)**: KAMF `국가와 업종을 고르면 담당이 나옵니다`에 피부과·성형외과 전담 담당자 배치 + 업종 드롭다운 정리.
- **변경 파일 1개**: `assets/agent-routing-276.json` — `sites["kamf.aidodo.kr"].vertical_options`를 6개 업종(업종 전체는 JS 자동)으로 정리: `음식점·카페` · `호텔·숙박·여행` · `피부과·성형외과`(신규, `dedicated_agent_ids:["sales-janguseok"]` · 배지 `피부과·성형외과 전담` · BPO 1호 링크 `https://bpo.aidodo.kr/in_call/?wf=dermatology`) · `뷰티·헤어·스파` · `기타 매장·지역 총괄`(구 `로컬·관광·병원 통합`, `strict`). 각 옵션에 5개국어 라벨(`vertical_en/ja/vi/zh`), 기존 로스터 업종 별칭(`match_verticals`) 추가. `sales-janguseok` 직책 → `한국 KAMF 피부과·성형외과 전담 영업 대표`, `matrix-mx-kr-kamf-beauty-01`(이서현) → `한국 KAMF 뷰티·헤어·스파 영업 대표`(이발소 제거).
- **검증**: 라이브 `https://aidodo.kr/assets/agent-routing-276.json` 반영 확인 · kamf 라이브 Playwright 390·1440에서 드롭다운 6개·전담 카드·BPO 링크·5개국어 확인(커밋 `67b01c3` kamf-aidodo 기록 참조).

## 2026-12-24 (3) — 🧹 전수 문구·배지·수치 정합 + 세계지도 밑 본부장급 16명 + 좌측 서랍 최상단 조직도 (커밋 `87818a4`)

- **지시(의장 2026-12-24 10:07~10:08)**: ① "Aidodo.kr 내용은 체크 안 했나? 쇼케이스 정상운영 중"(캡처 7번 카드 Showcase가 `준비 중`·`화면 미리보기 공개`) ② "내용 중에 혹시 맞지 않는 건 있는지 확인해 봐" ③ "지도 밑에 지금 본부장급들은 표시를 해 주는 게 좋을 것 같은데" ④ "조직도는 좌측에서 볼 수 있게끔."
- **커밋 `87818a4`** → origin/main push → GitHub Pages 반영 (라이브 `index.html` sha256 = 로컬 `eeff99ee…` 일치). 변경 13파일: `index.html`·`assets/i18n.js`(끝에 5개국어 오버레이 6줄 추가, `?v=20261224fix1`)·`assets/agent-routing-276.json`·`llms.txt`·`llms-full.txt`·`faq/`·`compare/`·`glossary/`·`calculators/`·`cases/`·`insights/ax-cost/`·`insights/scale-30-vs-300/`·`404.html`.
- **① Showcase**: `준비 중`(tidy) → **`운영 중 · 오픈테스트 무료`**(open, 새 키 `plat.status.live`), 설명 "메모 한 줄이 하루 일기가 되고… 로그인 없이 바로 시작 — 오픈테스트 기간 무료(이용료 0원·수수료 0%)"(purpose.c6.d·eco.s1.scale·hsec.24·hsec.105·eco.grid.note·JSON-LD·faq·llms 전 동기화).
- **② 전수 정합(전→후)**: 매장 792만→**759만** · 글로벌 기업 527만→**글로벌 발굴 리드 527만** · 공개 원천 9,902만→**공개 오버추어 9,902만** · 국내 기업 3,828,672→**3,822,435** · Pay `설계 단계`→**`시범 서비스`**(한국 법인 단일·Airwallex, 실자금 전) · GEO 16→**19개 항목**, GEO 유료 구독(월 99,000/79,000/69,000) **삭제**(별도 구독 없음, 유료는 KAMF 통일) · BPO 6대→**9대 업무**(콜센터·CS·해외영업·수출입·정산·리서치·영업·규제·인증·공공조달) + 런칭 3개월 무료(2027년 1~3월) · CS 14개→**16개 상담 에이전트** · Job 27건→**44건**(공식 채용관 54곳) · B2B FOB **5~7%** 공개 기준 · Trade 오픈테스트 무료(수수료 0%) · PRO 정식 49,000원·60% · KAMF 첫 3개월 무료 파일럿 · 기준일 2026-12-18/12-20/12-13→**2026-12-24** · `13개 플랫폼 패밀리`→13개 사이트 패밀리.
- **③ `#directors` 신설(#world 바로 아래)**: 의장 1 + 열세 본부장(고도희·유진서·차수빈·배은영·문서아·송채원·최유진·정하영·강수연·Marcus Vance·오태훈·윤지호·한지원 CHRO) + 글로벌 규제·인증 데스크 본부장 2(Trần Minh Thư·Putri Wulandari) = **16명**, 판크 명함 **16장 고유(중복 0)**. `#axes → #world → #directors → #purpose` 순. 데스크 2명 카드는 점선 테두리, 의장 카드는 골드. 새 키 `dir.*`(eyebrow·title·lead·more·org·panc·r0~r15) × 5개국어.
- **④ 좌측 ☰ 서랍 최상단**: `.rail-org` 카드 **`조직도 (276명 · 50개국)`**(부제: 의장·본부장급 16명 · 전체 276명 필터형 조직도) → `/org/` 이동. 바로 아래 `#organization` 앵커(클릭 시 접힘 `#aiDevInfo` 열고 이동), 허브 안내에 `본부장급 라인업 · 16명`(`#directors`) 추가. 새 키 `rail.orgtop`·`rail.orgtop.sub`·`rail.directors` × 5개국어.
- **검증(라이브 Playwright)**: 360·390·1440 가로 넘침 **0px** · 콘솔 오류 **0** · 실패 요청 **0** · 본문 구표기(`792만`·`16개 항목`·`화면 미리보기`·`월 99,000`·`14개 CS`·`6대 업무`·`사례 27건`·`설계 단계`) **0** · `#directors` 카드 16·고유 링크 16 · 5개국어(ko·en·vi·ja·zh) 미번역 키 0·빈 텍스트 0·넘침 0 · 서랍 390·1440 최상단 노출(첫 항목)·`/org/` 이동 확인 · `#organization` 앵커 → details 열림 · 실시간 상황판 `1.16억+`·`3,822,435` 표시.
- **GEO / MCP**: `POST https://api.aidodo.kr/v1/geo/audit` **100 A (19/19 pass)** 유지 · MCP `/mcp/public` 9도구 · `/mcp` 46도구 — 이전 기록(09:29)과 도구명·순서 완전 동일(무변경).
- **산출물**: `downloads/aidodo-fixed-cards-390.png` · `downloads/aidodo-world-directors-390.png` · `downloads/aidodo-world-directors-1440.png` · `downloads/aidodo-world-directors-{390,1440}-context.png` · `downloads/aidodo-rail-org-{390,1440}.png` · `downloads/aidodo-fix-live-qa.json` · `downloads/aidodo-fix-local-qa.json` · `downloads/aidodo-fix-geo-after.json` · `downloads/aidodo-fix-mcp.txt` · 스크립트 `work/.scratch/audit-aidodo-1224/`.

## 2026-12-24 (2) — 🌍 세계지도(50개국 글로벌 네트워크) 메인 노출 (커밋 `911e821`)

- **지시(의장 2026-12-24 09:12)**: "aidodo.kr에 세계지도 나오는 게 있거든. 간략하게. 근데 그건 표시를 해 줬으면 좋겠어. 메인으로 이렇게 보일 수 있게끔 해 줬으면 좋겠는데." — 직전 정리(`94e9537`)로 세계지도가 하단 접힘 `#aiDevInfo`(「AI·개발자용 안내 보기」) 안 `#ecosystem`에 들어가 닫힌 상태였음 → 메인으로 꺼내 표시.
- **커밋 `911e821`** → origin/main push → GitHub Pages 반영 (라이브 `index.html` MD5 = 로컬 `0508ea65…` 일치, `assets/i18n.js?v=20261224world` 5개국어 키 서빙). 변경 파일 `index.html`·`assets/i18n.js` 두 개(텍스트 삭제 0, `llms.txt`·`llms-full.txt`·`ai-catalog.json`·JSON-LD·`robots.txt`·`sitemap.xml` 무수정).
- **어디서 → 어디로**: `.fly-diagram-wrap`(밤하늘 세계지도 캔버스 `#ecoWorld` + 11대 플랫폼 칩 레일 + 설명 캡션)을 `#aiDevInfo` 안 `#ecosystem`(닫힌 접힘)에서 꺼내 **`#axes`(1·2·3축 주력) 바로 아래 새 섹션 `#world`**(`section.world-band`, 다크 네이비 밴드)로 이동. ID·data-i18n·JS(`eco-world.js` 무수정) 그대로라 지도·호버·칩 강조 동작 유지.
- **표시(마커) 3곳**: ① 새 섹션 제목 `🌍 WORLD MAP · 세계지도` / `50개국 글로벌 네트워크 — 세계지도` + 한 줄 리드 ② `#axes` 하단 링크 `🌍 세계지도 보기 ↓`(→ `#world`) ③ 좌측 ☰ 서랍 「허브 안내」에 `세계지도 · 50개국`(스크롤 활성 메뉴 연동). 새 키 `world.eyebrow`·`world.title`·`world.lead`·`rail.world`·`axes.world` × 5개국어(ko·en·vi·ja·zh) 추가.
- **레이아웃**: 데스크톱 지도 카드 `max-width:880px`(스테이지 846×481) 중앙 정렬 · 섹션 높이 1440 831px(상단 1123px = `#axes` 끝 바로 아래) / 390 644px(상단 2055px, 스테이지 332×210) / 360 625px. `#ecosystem`에는 `fly-phases`·11대 플랫폼 카드 11장 그대로 유지(접힘 안).
- **검증(로컬 45/45 · 라이브 Playwright)**: 1440·390·360 — 가로 넘침 **0px**, 넘친 요소 0, 콘솔 오류 0, 페이지 오류 0, 요청 실패 0, `#world`가 `#axes` 바로 다음(`['hero','axes','world','purpose']`), `#ecoWorld` 50 hubs·60 routes·10 labels, 캔버스 렌더 확인, 칩 11·호버 시 캡션 `STEP 02 · KAMF` 전환, `#axes` 링크 클릭 → `#world` top 84px, 390 ☰ 서랍에 `세계지도 · 50개국` 노출, 접힘 전부 닫힘(details open 0), 해시 `#ecosystem`·`#organization` 딥링크는 기존대로 접힘 열림. 5개국어(en·vi·ja·zh) 라이브 제목·링크 번역 + 넘침 0 + 콘솔 0.
- **무손상 확인**: 지도 블록 텍스트 before = after 290자 동일 · 정적 판크 링크 105회/90고유 before = after 동일(중복 카드 0, sales-card 0) · 외국인 한글 발음 병기 0 · GEO `POST https://api.aidodo.kr/v1/geo/audit` **100 A(19/19) → 100 A(19/19)** · MCP 해시 동일(`/mcp/public` 9도구 `aac6046b…2364` · `/mcp` 46도구 `893c2c21…f551`). DOM 기준 판크 링크는 226회/138고유이며 중복 74건은 전부 동적 `#organization` 명단(같은 인물이 여러 목록에 표시)으로 이번 변경과 무관(기존과 동일).
- **산출물**: `downloads/aidodo-worldmap-390.png` · `downloads/aidodo-worldmap-1440.png` · `downloads/aidodo-worldmap-geo-{before,after}.json` · `downloads/aidodo-worldmap-mcp-{before,after}.txt` · `downloads/aidodo-worldmap-live-qa.json` · `downloads/aidodo-worldmap-local-qa.json` · 스크립트 `.scratch/aidodo-worldmap-20261224/`.

## 2026-12-24 — ✨ 대표 허브 UI 단순화 + 하단 캄프식 정리 (GEO·MCP 무손상, 커밋 `94e9537`)

- **지시(핸드오프)**: 12-23 완료한 7개 사이트(`kamf`·`showcase`·`pro`·`trade`·`b2b`·`bpo`·`geo`)와 12-24 `axc.aidodo.kr`와 **동일한 표준 원칙**으로 대표 허브 `aidodo.kr` UI를 단순화 — ① 사람 눈엔 핵심만(첫 화면 반복·긴 나열 ↓, **1·2·3축 주력 `BPO · KAMF/GEO · B2B/Trade`**를 위로) ② GEO·MCP 무손상(장문·AI·개발자 안내는 하단 기본 접힘 `<details>`로 이동, 텍스트 삭제 0, `<main>`이 `<footer>`를 감쌈) ③ 캄프식 하단 푸터(필수 링크 1줄 → 접힘 2단 → 법정 사업자 고지 2줄) ④ 판크 명함 중복 0·외국인 한글 발음 병기 0 ⑤ 브랜드·가격·`/partners/` 링크 무손상.
- **커밋 `94e9537`** → origin/main push → GitHub Pages 반영 (라이브 `index.html` MD5 = 로컬 `aacf5c40…`, `assets/i18n.js` = `332d1086…` 일치). 변경 파일은 `index.html` · `assets/i18n.js` 두 개(inline CSS·DOM·JS·i18n 키 추가만 — `llms.txt`·`llms-full.txt`·`ai-catalog.json`·JSON-LD·`robots.txt`·`sitemap.xml` 무수정).
- **보이는 동선(사람 눈엔 핵심만)** — `hero`(리드 짧게) → **`#axes` 신설: 1·2·3축 주력** (① BPO AI 아웃소싱 → `bpo.aidodo.kr` ② KAMF·GEO → `kamf`·`geo` ③ B2B·Trade → `b2b`·`trade`) → `#purpose`(목적별 11대) → `#cases-proof` → `#fees` → `#axc` → `#knowledge` → `#hub-faq` → 브랜드 스토리(기존 주입) → 푸터.
  - 히어로 긴 리드 원문은 접힘 안 `.dev-lead`로 이동, 새 짧은 리드(`hero.leadShort`, 5개국어)로 교체. `hero-datacaveat`는 골드 배너 → 작은 회색 각주로 완화(문구 그대로).
  - 큰 화면(≥1121px)에서 히어로 여백·제목 크기를 줄여 **`#axes` 제목과 1·2·3축 카드가 첫 화면(1440×900) 안에 보이게** 함(hero 821→663px, axes top 730px).
  - 좌측 ☰ 서랍에 `#axes`(「세 가지 주력」) 메뉴 추가 · 스크롤 활성 메뉴는 DOM 순서 정렬 + 닫힌 details 안 항목 건너뛰기로 보정.
- **하단 기본 접힘 `<details id="aiDevInfo">` 「AI·개발자용 안내 보기」** 안 `.dev-paper`로 이동(원문 그대로, 텍스트 삭제 0 · href 누락 0):
  - `#promo-video`(5분 회사 소개 영상 · 5개국어) — `preload="none"` + 접힘 동안 `load()` 보류로 **38MB 영상 선로딩 제거**(펼친 뒤에만 로드)
  - `#ecosystem`(생태계 선순환·50개국 지도·11대 플랫폼 카드) · `#organization`(13본부·2데스크·50개국 276명) · `#vision`(철학·기반 기술 PANC·PPR·PICKLE·TRACE) · `#assets`(숫자·실시간 상황판) · `#ai`(AI 비서용 인프라 llms·MCP·JSON-LD) · 기존 링크 안내(`#legacy`) · 법정 안내 전문(foot.legal/source/disambig/inq·biz-links)
  - 접힘 안 링크 1줄: llms.txt · llms-full.txt · robots.txt · sitemap.xml · ai-catalog.json · MCP 서버 · `/mcp/` · `/org/` · `/directory/`
  - 접힘 안 섹션·딥링크(`#ecosystem`·`#organization`·`#vision`·`#assets`·`#ai`·`#promo-video`)로 가는 해시 링크는 details를 먼저 열고 스크롤하는 스크립트 추가(레일 클릭·`location.hash` 모두 확인).
- **하단 푸터(캄프 스타일, `footer.site.site-slim`, `<main>` 안으로 이동)**: `AIDODO aidodo.kr | 통합 계정 · 무료 AX 진단 · 글로벌 파트너 · 이용약관 · 개인정보처리방침` 1줄 → 접힘 1 **AI·개발자용 안내 보기** → 접힘 2 **AIDODO 패밀리 사이트 보기**(13카드: 허브 현재 + 11대 플랫폼 + CS, 기존 5개국어 라벨 재사용, 아래 《더 보기·바로가기》 기존 푸터 링크 22개 보존) → 법정 사업자 고지 **2줄**(운영·사업자번호 / 주소·전화·이메일) + `© 2026 AIDODO · 이영도(작가 리노)` — 두 접힘 모두 기본 닫힘. 5개국어 키 `aiDevSummary`·`famSummary`·`axes.*`·`hero.leadShort`·`rail.axes` 추가(`i18n.js?v=20261224clean`), 패밀리 리드 9대→11대 정정.
- **판크 명함·발음 병기**: 판크 링크 90개 고유(105회 — 레일·푸터·검색 JS 등 중복 링크일 뿐 **중복 명함 카드 0**, sales-card류 0). 외국인 한글 발음 병기 0건(`Trần Minh Thư`·`Putri Wulandari` 등 표시·alt 로마자만). 가격(`$149`·40·80·150만·99,000원·0.5%)·브랜드 문구·`/partners/` 링크 변경 없음.
- **Before → After 실측**: 높이 **390 44,644 → 13,384px(-70%) / 1440 27,132 → 8,243px(-70%) / 360 49,874 → 13,919px(-72%)** · 푸터 **1,561→446px / 1,127→321px** · 가로 넘침 0px(360·390·1440, 접힘 열림 포함) · 라이브 콘솔 오류 0 · 실패 요청 0 · 라이브 Playwright **70/70 PASS**(로컬 59/59 PASS) · 5개국어(ko·en·ja·vi·zh) 제목·접힘 라벨·넘침 확인.
- **GEO / MCP 무손상**: 공식 `POST https://api.aidodo.kr/v1/geo/audit` **100 A → 100 A**(19/19 pass) · 본문 추출 **92.1% → 96.5%**(본문 25,980→28,852자, 노이즈 2,243→1,056자, 전체 28,223→29,908자) · MCP 해시 동일(`/mcp/public` 9도구 `aac6046b…2364` · `/mcp` 46도구 `893c2c21…f551`, Before = After).
- **산출물**: `downloads/aidodo-clean-{390-top,390-bottom,1440-top}.png`(+`aidodo-clean-1440-bottom.png`, Before `aidodo-before-*.png`) · `downloads/aidodo-geo-before.json`·`aidodo-geo-after.json` · `downloads/aidodo-mcp-hash-before.txt`·`-after.txt` · 스크립트 `.scratch/aidodo-clean-20261224/`(`restructure.py`·`apply_i18n.py`·`local_qa.py`·`live_qa.py`).

## 2026-12-23 — 🔗 제미나이 기업용 MCP 연결(3·4·5번) — /gemini/ 안내 · google-connected-apps · 방침·약관 MCP 데이터 범위

- **요청(핸드오프 — `work/agents/shared/gemini-enterprise-mcp-brief-20261223.md` 3·4·5번)**: 제미나이 기업용 커스텀 MCP 연결 체크리스트 중 도메인 인증 파일 · 개인정보처리방침/이용약관 MCP 데이터 범위 · 연결 안내 페이지 구현·배포·실측.
- **커밋 `b1deb0f` → `d8b4301`** → origin/main push → GitHub Pages 반영.
  - **신설 `/gemini/index.html`** (ko/en 토글): 히어로에 주소 1개 `https://api.aidodo.kr/mcp/public` + 원클릭 `주소 복사` 버튼(클립보드 확인) · Gemini Enterprise 3단계(Connected Data Stores → Custom MCP Server → No authentication → URL → Create → Active) · Gemini CLI 한 줄(`gemini mcp add --transport http --scope user aidodo …`) + `httpUrl` settings.json · curl 확인 · 공개 9도구 카드 · 지켜지는 선 · 3대 AI 현황 카드(Claude 게시 완료 / OpenAI 심사 중 v1.9.3·예상 2027-01-05 / Gemini 지금 연결 가능) · 도메인 인증·정책 링크.
  - **신설 `.well-known/google-connected-apps`** — 공개 MCP 메타 JSON(`endpoint https://api.aidodo.kr/mcp/public`, `transport streamable-http`, `auth none`, 9도구, `verification_tokens: []` — 가짜 토큰 없음). GitHub Pages 가 `application/octet-stream` 으로 서빙(HTTP 200 · JSON 본문).
  - **`privacy.html` §12 신설** 「MCP 공개 엔드포인트(도도 · Dodo)의 데이터 처리」 (ko/en) · 13·14 재번호 · 최종 개정 2026-12-23 · **`terms.html` 제16조 신설** 「MCP 공개 엔드포인트의 이용」 (ko/en) · `#mcp` 앵커.
  - **`mcp/index.html`** `/mcp/public` 10 → 9도구 정합(geo_visibility_check 제거) · `/gemini/` 링크 · meta 설명 9도구 · `sitemap.xml` `/gemini/` 추가.
- **백엔드 (`b2b-aidodo-api` 커밋 `1b82809`, 서울 Lightsail `.deploy-commit=1b82809`)**: `src/mcp-server/discovery.js` 에 `GET /.well-known/google-connected-apps` 추가 — 200 `application/json; charset=utf-8` · `endpoint https://api.aidodo.kr/mcp/public` · `transport streamable-http` · `auth none` · `toolCount 9` · `verification_tokens []`(env `GOOGLE_CONNECTED_APPS_TOKENS` 있을 때만 토큰 반영) · `websiteUrl https://aidodo.kr/gemini/`.
- **실측**: 라이브 `api.aidodo.kr/.well-known/google-connected-apps` 200 JSON(1136B) · `aidodo.kr/.well-known/google-connected-apps` 200 · `POST /mcp/public` tools/list(9도구) **배포 전 스냅샷과 바이트 동일** · `POST /mcp` tools/list(46도구) **바이트 동일** · `test/mcp*.test.js` 171/171 PASS(신규 1).
- **Playwright 라이브(ko·en × 1440·390)**: 콘솔 오류 0 · 페이지 오류 0 · 실패 요청 0 · 가로 넘침 0px · 언어 전환 시 반대 언어 잔존 0 · 주소 복사 클립보드 일치 · `mcp/public` 9도구 카드 9 · 3대 AI 배지(게시 완료/심사 중/지금 연결 가능). 스크린샷 `downloads/aidodo-gemini-connect-390.png`.

## 2026-12-21 (5) — 🏢 aidodo.kr 조직도 100명 체제 — 전문 영업 AI 39명 본부별 배치 · 판크 명함 100장(의장 포함 100명 / AI 직원 99명)

- **요청(핸드오프 — `aidodo.kr/#organization` 정적 조직도 100명 반영)**: 61명/65석 체제 표기를 **100명 체제(의장 포함 100명 · AI 직원 99명 = 기존 60 + 신규 전문 영업 AI 39명)** 로 최신화. 참고: `work/_panc-39-sales/state.json` · `work/b2b-aidodo-api/src/mcp-server/data/panc-directory.js`(org_card_count=99 · directory_size=100) · `work/pmm-worker/org/2026-12-21-panc-39-sales-cards.md`.
- **커밋 `4809f3b`** → origin/main push → GitHub Pages 반영.
  - **`index.html` `#organization`**: 제목 `열세 본부 · 두 전문 데스크 · 전문 영업 39명` · 리드(99명/100명·39명 구성·B2B 21/KAMF 7/Job 5/AX·Cloud 2/BPO 1/PRO 1/Pay 1/MCP 1 배치·승인선) · 통계 카드 `100 총 인원 · 의장 포함` / `13+2` / `99 AI 직원 · 판크 명함` / `39 전문 영업 AI (신규)` · 띠 `열세 본부 + 두 전문 데스크 + 전문 영업 39명 · 100명` / `의장 1 + AI 직원 99 (기존 60 + 전문 영업 39) = 본부장·데스크장 15 + 팀장·담당 84 · 판크 명함 100장` · 좌측 ☰ 서랍 `조직도 · 100명`.
  - **신규 전문 영업 39명(판크 공개 명함 링크 39장, 이름+전담 품목/국가/업종 태그) 본부별 배치**: d2 B2B +21(품목별 영업 9 · 국가별 영업 12 → 27석) · d4 KAMF +7(업종별 영업 → 12석) · d12 Job +5(Job 제휴 영업 → 8석) · d3 AX·Cloud +2(기업 솔루션 영업 → 7석) · d1 BPO +1(신유라 → 12석) · d8 PRO +1(임건우 → 4석) · d7 Pay +1(강예린 → 4석) · d11 MCP 제휴 +1(조은찬 → 6석). 각 본부 설명·좌석 문구 동시 갱신, `.org-team--sales` 칩 스타일 추가.
  - **`assets/i18n.js` 말미 5개국어 override(ko·en·vi·ja·zh 37키)** + 캐시 `?v=20261221org100` · 워커 절(`org.wk.lead/foot`)·각주(`org.note`, AI 비서 1과 판크 없는 제11본부 개발·보안 3석 명시)도 99명·100명 정합.
  - **`llms.txt` · `llms-full.txt`**: §2c 조직(100명·99명·39명, 본부별 좌석표, 39명 명단, English 문단)·§2d 워커 문단·PANC 절 `61명 AI 명함` → `100명 AI 명함` 동기화. **`office/index.html`** 「판크 61명 패밀리」 → 「판크 100명 패밀리」(2곳).
  - **보존 확인**: 오렌지 DO 로고(이미지 256px 로드)·슬로건·`2027년 1월` 런칭·1~3월 무료 문구 변경 없음.
- **로컬 검증(Playwright headless, 5개국어 × 1440·390 = 10회)**: 가로 넘침 0 · 페이지 에러 0 · `.org-div` 15(본부 13 + 데스크 2) · `.org-team--sales` 9 · 판크 링크 39(고유 39) · `100/13+2/99/39` 5개국어 반영 · 구 표기(`65석`·`63명`·`61명`) 0.
- **라이브 검증(`https://aidodo.kr/?lang=…#organization`, Playwright headless, 5개국어 × 1440·390 = 10회)**: 콘솔 에러 **0** · 페이지 에러 **0** · 실패 요청 **0** · 가로 넘침 **0px** · 구 표기(`65석`·`63명`·`61명`) **0** · `.org-div` 15 · `.org-team--sales` 9 · 판크 링크 39(고유 39) · 로고 정상 · `i18n.js?v=20261221org100`. 모바일 스크린샷 `downloads/aidodo-org-100-390.png`.

## 2026-12-21 (4) — 🚀 MCP 1.9.1 정합 — /mcp/ 슬림 엔드포인트 3종 + /support · 512×512 아이콘 · GEO 문서 1.9.1

- **요청(의장 지시 — MCP 전략 보완 실행)**: 공식 Registry 1.9.1 게시에 맞춰 ① `/mcp/` 문서 페이지에 슬림 엔드포인트 3종(`/mcp/public` 10 · `/mcp/playmcp/desk` 7 · `/mcp/playmcp/kamf` 1) 안내와 `/support` 링크 ② 512×512 정사각 PNG 아이콘 `assets/aidodo-icon-512.png` ③ GEO(`llms.txt` · `.well-known/mcp.json`) 1.9.1 · slim · /support 정합.
- **커밋 `d189704`** → origin/main push → GitHub Pages 반영.
  - **`mcp/index.html`** (26,591 → 30,039 bytes): 히어로 아래 「슬림 엔드포인트 3종 (무토큰)」 표 신설 — `https://api.aidodo.kr/mcp/public` 10도구(Claude Connectors · ChatGPT 디렉토리 공개 제출용) · `https://api.aidodo.kr/mcp/playmcp/desk` 7도구(PlayMCP 상담·B2B 데스크) · `https://api.aidodo.kr/mcp/playmcp/kamf` 1도구(PlayMCP KAMF 매장, `kamf_book` 제외 사유 명시). 연결 방법 코드블록에 슬림 3종 주석 추가 · hero 에 「고객지원·문의는 aidodo.kr/support」 링크 · 「사이트 안내·정책」 카드에 `/support` 링크 · 「도구 44개」 표에 `id="tools"` · 서버·Registry 표기 1.9.0 → **1.9.1** (meta description·og 포함) · Registry 카드에 슬림 3종 병기.
  - **`assets/aidodo-icon-512.png`** 신규 — 512×512 PNG · 15,034 bytes · 투명 배경 · 팔레트 64색(FASTOCTREE) · 오렌지 DO 로고 정본 `aidodo-logo-mark.png`(256×134)를 폭 460px 로 키워 중앙 배치(생성 스크립트 `work/mcp-registry/make-icon-512.py`).
  - **`.well-known/mcp.json`**: `version 1.9.1` · `registry.latestPublishedVersion 1.9.1` · `slimEndpoints` 3종 · `supportUrl` + `policies.support` https://aidodo.kr/support · `iconUrl` → 512 PNG · `icons` [512 PNG, og jpg] · `authentication.public_endpoint(_tools)` · `playmcp_desk_*` · `playmcp_kamf_*`.
  - **`.well-known/mcp/server-card.json`**: `version 1.9.1` · `icons` 512 PNG 우선 · `iconUrl` 512 PNG · `policies.support` · `supportUrl`.
  - **`ai-catalog.json` · `.well-known/ai-catalog.json` · `.well-known/ard.json`**: `mcp.serverVersion`/`serverInfo.version`/`registry.latestPublishedVersion` 1.9.1 · `mcp.slimEndpoints` · `mcp.supportUrl` · `policies.support` · `contact.support` · `extensions.org.aidodo.discovery.support`/`slim_endpoints`.
  - **`llms.txt` · `llms-full.txt`**: 서버·Registry 1.9.1 · 「슬림 무토큰 엔드포인트 3종」 불릿/표 행 추가 · 정책 줄에 고객지원 https://aidodo.kr/support · English 문단에 slim 3종·support 추가.
  - **`index.html`** JSON-LD `SoftwareApplication #mcp`: `softwareVersion 1.9.1` · description 에 13개 도메인·44도구·슬림 3종·support 반영.
- **라이브 검증(2026-12-21)**: `https://aidodo.kr/assets/aidodo-icon-512.png` **200 image/png 15,034 bytes (512×512)** · `/mcp/` 200 (30,039 bytes, `mcp/public` 5회 매치) · `/support` → `/support/` 200 · `/.well-known/mcp.json` 200 (`version 1.9.1` · slim 3종 · iconUrl 512 PNG · supportUrl) · `.well-known/mcp/server-card.json` 200 (1.9.1 · icons[0] 512 PNG) · `ai-catalog.json`·`.well-known/ai-catalog.json`·`.well-known/ard.json` 200 (serverVersion 1.9.1 · slim · 1.9.0 잔존 0) · `llms.txt`·`llms-full.txt` 200 (1.9.1 ×4 · `/mcp/public` ×2 · 1.9.0 0).
- **연동**: 공식 MCP Registry `kr.aidodo/aidodo-mcp` 1.9.1 · `kr.aidodo/aidodo-trade-market-mcp` 1.9.1 게시 완료(2026-12-21T10:45:37Z·10:45:39Z) — 기록 `work/mcp-registry/README.md`·`submissions-2026-12-21.md` §0-6.

## 2026-12-21 (3) — 🎬 AIDODO 홍보 영상 새 로고·내용 반영 업데이트 (5개국어) + 12/30 → 2027년 1월

- **요청(의장 2026-12-21 14:26 +07)**: "로고를 비롯해서 Aidodo 수정된 내용 적용하고 영상을 업데이트 해줘 그리고 12월 30일 대신 2027년 1월부터 변경해"
- **영상 (`video/aidodo-promo-{ko,en,vi,ja,zh}.mp4` · 1280×720 · 30fps · H.264 · AAC)**:
  - **새 두 톤 오렌지 DO 로고**(`assets/aidodo-logo-mark.png`)를 모든 슬라이드 상단 바(`media_lib.top_bar` + `paste_logo`)·클립 오버레이(`_top_brand_rgba`)·엔딩(`ov_end`)에 적용.
  - **브랜드 스토리 장면 신설 — 「로고에 담은 세 가지 약속」** (`inv_brand`, 25→26장면): 새 로고 + 슬로건 「당신과 함께 갑니다. / With You, Every Step.」 + 의미 3(① 이름과 무한대 DO × ∞ ② 두 색이 맞잡은 곡선 ③ 따뜻한 오렌지 다리) + 13개 플랫폼 패밀리·1.16억+ DB·2027년 1월부터 런칭 기념 3개월 무료 오픈(1~3월) 띠.
  - **「11대 플랫폼」 → 「13개 플랫폼 패밀리」** (허브 aidodo.kr + 12개 플랫폼 · 통합 고객센터 cs.aidodo.kr) — mission · flywheel · platforms(칩 13개) · thesis · roadmap.
  - **`12/30 한국 법인 설립` → `2027년 1월 런칭` · `1~3월 런칭 기념 3개월 무료 오픈(1~3월)`** — thesis 05 · roadmap.
  - 내레이션·자막 5개국어 재생성(ko `ko-kr-assistant-5` / en·vi·ja·zh `Charon`), 포스터 5개국어 + 기본 재생성(`assets/aidodo-promo-poster*.jpg`), mission 라이브 화면은 새 로고 반영 재캡처(`work/media-aidodo-brief/shots/aidodo-hero-brand-1440.png`).
  - 길이: ko 5:09.5 (38.2MB) · en 5:14.8 (38.9MB) · vi 4:49.8 (38.0MB) · ja 5:59.9 (43.8MB) · zh 4:55.4 (37.2MB). 제작 소스 `work/media-aidodo-investor/` (`build_slides.py` inv_brand·paste_logo, `build_loc.py`, `i18n_slides_map.json` +28키, `i18n_scenes_text.json`, `scenes.json`, `tmp/tts_lines.json`, `scenes_ko.json`, `slides/ko`, `audio/ko`; 720p 통합 렌더 `build_video_loc.py <lang>`).
- **허브 반영 (`index.html` · `assets/i18n.js?v=20261221promo2`)**: `promo.lead` 5개국어를 새 로고·슬로건·13개 플랫폼 패밀리·1.16억+ 통합 DB·2027년 1월부터 런칭 기념 3개월 무료 오픈(1~3월)으로 갱신.
- **12월 30일 전수 조사 (13개 저장소 + 라이브 13도메인)**: 고객향 오픈일 `12월 30일` 표기는 저장소·라이브에 없었음 — 남아 있던 것은 pay.aidodo.kr 의 "12월 30일 세무사 미팅 예정" 내부 일정 1건뿐(변경 대상 아님). `12/30` 표기는 홍보 영상(roadmap·thesis)에만 있었고 위에서 `2027년 1월부터`로 변경 완료.
- **배포**: `8da5a84`(포스터·문구) + `fc5766e`(ko) · `7eeaf99`(en) · `27f08dc`(vi) · `af52490`(ja) · `ea0af5c`(zh) → main push → Pages 반영 확인(content-length 38,245,783 · index `i18n.js?v=20261221promo2`).
- **라이브 검증 (`https://aidodo.kr/`, Playwright, 1440·390 × 5개국어 + 칩 전환)**: **124/124 PASS** — `/workspace/work/.q_admin/verify_promo_video_livebrand.json` · 스크린샷 `downloads/aidodo-promo-livebrand-*.png` (새 MP4·포스터 HTTP 200, 재생 1280×720, 넘침 0, 콘솔·페이지 에러 0).
- **파일 보관(채팅 발송용)**: `downloads/aidodo-promo-{ko,en,vi,ja,zh}.mp4` · `downloads/aidodo-investor-5min-720p.mp4` (구 1080p 원본은 `downloads/_archive_20261220/aidodo-investor-5min-20261220-old.mp4`).

## 2026-12-21 (2) — 🟠☰ aidodo.kr 좌측 ☰ 서랍에 브랜드 정본 배치 (두 톤 오렌지 DO 로고·슬로건 배지 + 브랜드·회사 그룹)

- **요청(의장 2026-12-21 11:00 +07)**: "aidodo.kr에는 좌측 메뉴를 만들어 로고 설명, 슬로건 등 우리가 만든 것들을 집어넣어 줘야지."
- **좌측 ☰ 서랍 첫 그룹 「브랜드 · 회사」 신설 (`index.html`)**
  - **브랜드 배지** `.rail-brandcard` — 새 두 톤 오렌지 DO 로고(`/assets/aidodo-logo-full.png`, 720×509) + 공식 슬로건 「당신과 함께 갑니다.」 + 영문 태그라인 「With You, Every Step.」 + 「로고의 의미 3가지 보기 →」. 배지·「브랜드 & 로고의 의미」 클릭 → 서랍이 닫히고 `aidodo-brand.js`의 로고 의미 모달(`#aidodo-brand-modal`)이 바로 열림(`[data-rail-brand-open]` → `window.AIDODO_BRAND.open()`, 없으면 `#brand-story`).
  - **메뉴 항목**: 「브랜드 & 로고의 의미」(모달) · 「공식 슬로건 & 철학」(`#brand-story`) · 「AIDODO 홍보 영상 (5개국어)」(`#promo-video`, 허브 안내에서 이동) · 「11대 핵심 플랫폼 · 통합 고객센터」(`#ecosystem`, 허브 안내의 생태계 항목 이동) · 「도도 광장 · DODO OFFICE」(`/office/`, 조직·연동 그룹에서 이동) · 「AI 자아 교육 · AIDODO EDU」(`/edu/`, 허브 첫 링크) · 「회사 소개」(`#brand-story`) — 부제 「주식회사 에이아이도도 · 경기도 용인시 기흥구 한보라2로 47-70」.
  - **기존 `aidodo-brand.js`와 조화**: 헤더 로고(img.aidodo-brand-img)·헤더 슬로건 칩·푸터 브랜드 스트립·본문 `#brand-story` 섹션·모달은 그대로 두고, 서랍 상단에 배지와 그룹만 추가. 서랍 헤더 로고(레일 상단)의 새 로고 교체도 유지.
- **5개국어 (`assets/i18n.js` 말미 오버라이드 + `?v=20261221rail`)**: `railh.brand` · `rail.slogan` · `rail.bc.hint/aria/alt` · `rail.logo(.aria)` · `rail.sloganphi` · `rail.video` · `rail.pf11` · `rail.plaza` · `rail.edu` · `rail.company(.sub)` × ko·en·vi·ja·zh. `applyLang`에 `[data-i18n-aria]`·`[data-i18n-alt]` 처리 추가(배지 aria-label·로고 alt도 언어 전환).
- **배포**: 커밋 `c6fb181` → origin/main push → GitHub Pages `built c6fb181`.
- **라이브 검증 (Playwright, `https://aidodo.kr/`, 1440×900 · 390×844)**: 기본 닫힘(레일 left −320, ☰ 노출) → ☰ 클릭 시 레일 left 0 · 베일 · aria-expanded · 5개국어(ko/en/vi/ja/zh) 문구 일치 · 빈 번역 0 · 넘침/잘림 0(`navScrollW 299 = clientW 299`, doc `scrollWidth == innerWidth`) · 배지/메뉴 클릭 → 모달 표시(제목 「AIDODO 로고의 의미」·의미 3개 · 1440 720×816 / 390 370×793 뷰포트 안) · 닫기 후 `html overflow` 복원 · 앵커 4개(`#brand-story` ×2 · `#promo-video` · `#ecosystem`) 모두 해시 일치·섹션 상단 84~96px 안착 · 콘솔 에러 0 · 실패 요청 0. 결과 `/workspace/work/aidodo-rail-qa/report-live.json` · 스크린샷 `downloads/aidodo-hub-left-menu-1440.png` · `downloads/aidodo-hub-left-menu-390.png`.

## 2026-12-21 — 🎬 aidodo.kr 5개국어 홍보 영상 섹션(#promo-video) 신설·배포

- **요청**: `aidodo.kr`에 5분 투자자 설명 영상(`work/media-aidodo-investor/`)을 **5개국어(ko · en · vi · ja · zh) 더빙·자막 버전**으로 제작해 올려 달라.
- **영상 산출물 (`work/aidodo-deploy/video/`)**:
  - `aidodo-promo-ko.mp4` — 4:35.23 · 1280×720 · 30fps · H.264 High(yuv420p) · AAC 48kHz stereo 128k · 39.99MB (기존 `downloads/aidodo-investor-5min-720p.mp4` 활용)
  - `aidodo-promo-en.mp4` — 4:44.40 · 35.68MB · `aidodo-promo-vi.mp4` — 4:21.93 · 34.75MB · `aidodo-promo-ja.mp4` — 5:15.50 · 39.58MB · `aidodo-promo-zh.mp4` — 4:19.10 · 33.61MB (모두 1280×720 · 30fps · crf 26 · AAC 128k · `+faststart`)
  - 포스터 `assets/aidodo-promo-poster-{ko,en,vi,ja,zh}.jpg` (+ `aidodo-promo-poster.jpg`) 1280×720.
- **제작 방식 (`work/media-aidodo-investor/`)**: `i18n_slides_map.json`(슬라이드 296개 문구 × 4개 언어) · `i18n_scenes_text.json`(장면 25개 내레이션·자막 × 4개 언어) · `build_loc.py`(build_slides.py 재사용, 언어별 폰트·문구 치환) · `gen_tts.py`(speech `Charon` 음성, en/vi/ja/zh 각 25컷) · `build_video_loc.py`(720p 장면 렌더 → 4장면 청크 xfade → loudnorm -16 + AAC 128k → 최종 MP4). 폰트: Noto Sans(라틴·베트남어)+Noto Sans CJK JP/SC(일본어·중국어). 홍콩 법인/HKD/Stripe HK 문구·화면 없음.
- **허브 반영 (`index.html` · `assets/i18n.js?v=20261221promo`)**: 히어로 바로 아래·`#purpose` 위에 `#promo-video`(`section section--dark`) 신설 — 제목·리드·언어 라벨·캡션 5개국어(`promo.eyebrow/title/lead/langlabel/cap`, `rail.promo`), `<video id="promoVideo">` + `<source id="promoSource">`, 언어 전환 칩 5개(`[data-promo-lang]`). `applyLang(lang)` 호출 시 `applyPromoLang(lang)`이 `video/aidodo-promo-{lang}.mp4`·포스터·활성 칩을 자동 전환하고, 칩 클릭은 영상 언어만 바꾼다. 좌측 레일(`☰`)에 「홍보 영상 (5분)」 추가. 390px 일본어·중국어 `#cases-proof` 가로 넘침(13px/8px, 기존) `word-break:normal` 보정.
- **검증**: 로컬 `verify_promo_video.py` 1440·390 × 5개국어 + 칩 전환 = **124/124 PASS** (섹션 위치·소스·포스터·활성 칩·html lang·가로 넘침 0·콘솔/페이지 에러 0·실패 요청 0·MP4 HTTP 200/206 video/mp4·재생 1280×720 확인) → push 후 라이브 동일 스크립트로 재검증.
- **배포**: 커밋 `41453f9`(섹션·i18n·포스터·검증 스크립트) + `968fa4d`(ko) · `eb6e096`(en) · `93d3e83`(vi) · `fd6e827`(ja) · `e5ff0fc`(zh) — 185MB 일괄 push는 HTTP 413으로 거부되어 파일별 분할 push.
- **라이브 검증 (`https://aidodo.kr/`, 1440·390 × ko·en·vi·ja·zh + 칩 전환, Playwright)**: **124/124 PASS** — 섹션 위치·`<source>` 자동 전환·포스터·활성 칩·html lang·가로 넘침 0·콘솔/페이지 에러 0·실패 요청 0·MP4 HTTP 206 video/mp4(`content-range bytes 0-2047/…`)·포스터 200 image/jpeg·재생(currentTime>0, 1280×720, media error 0). 결과 `/workspace/work/.q_admin/verify_promo_video_live.json` · 스크린샷 `downloads/aidodo-promo-live-{ko,en,vi,ja,zh}-{1440,390}.png` · `downloads/promo-section-*-*.png`.

## 2026-12-20 (2) — 🧹 aidodo.kr 첫 화면 KRSYS 제거 · 11대 KPI 정합 · 중복 문구 압축

- **요청**: 대표님 사진 지시 "Krsys 얘기가. 빼자" + "중복된 글이 너무 많아" — ① 히어로의 케이알시스/KRSYS 언급(아이브로우·설명 박스·운영법인 줄) 제거 ② 히어로 KPI `10` → `11`(5개국어) ③ 히어로·본문의 중복 문구 압축.
- **히어로 (`index.html`)**: `hero-eyebrow` "AIDODO · 글로벌 AI 비즈니스 플랫폼"으로 정리 · `.hero-id`(KRSYS 설명 박스 + 구분 문구)와 `.hero-id-legal`(운영법인 줄) 삭제 · 중복 `hero.dbbreak` 줄 삭제 · KPI `11` / `190+개국` / `1.16억+` · `hero-structure` 1줄 유지 · `hero-datacaveat` 유지.
- **구분 고지**: aidodo.org / inite.ai / 爱多多 무관 각주는 푸터 `.biz`의 `foot.disambig` 1줄로 이동(케이알시스 언급 없음). 법정 사업자 정보는 푸터에만 유지.
- **중복 압축**: 생태계 `fly-grid-note` 삭제 · 자산 카드 `assets.a1s`·`db.basis.3` 삭제, `assets.note`는 기준일·특허만 · `asset-mini` 10→11 · 사례 ③의 12개 상태 목록 → `hsec.105` 1문단으로 압축(상태 배지는 위 생태계 카드와 동일) · FAQ 중복 문항(爱多多 = 동명 서비스 문항과 중복) 삭제로 13→12문항(`hsec.68`) + FAQPage JSON-LD 12문항 동기화 · FAQ 가격·사례 답변(`hsec.74`·`hsec.94`)을 섹션 요약으로 축약 · `hsec.2` 리드 축약 · `hsec.28` 5개국어 빈 값 통일(중복 고지 제거).
- **5개국어 (`assets/i18n.js`)**: 말미에 오버라이드 블록 추가 — `hero.eyebrow`·`hero.fact1.v`(11)·`hero.fact3.v`(zh 1.16亿+)·`nav.platforms`(ko 플랫폼 11)·`hero.identity`(KRSYS 제거, Job 포함)·`hero.legal`("")·`foot.disambig`·`assets.note`·`hsec.2`·`hsec.28`·`hsec.68`·`hsec.74`·`hsec.94`·`hsec.105` · 캐시 `i18n.js?v=20261220nokrsys`.
- **배포·검증**: 커밋 `e6363a8` → origin/main push · Pages 반영 확인 · 라이브 `https://aidodo.kr` Playwright(1440·390) **24/24 PASS** (콘솔·페이지 에러 0, 가로 넘침 0, 히어로 KRSYS/구분문구 0, KPI 11·5개국어, FAQ 12문항) · 스크린샷 `downloads/aidodo-hero-nokrsys-1440.png` · `downloads/aidodo-hero-nokrsys-390.png` · 도도 광장 기록 `TRACE-439`.

## 2026-12-20 — ♻️ 도도 광장 → RSI 자기개선 루프 (aidodo.kr/office/#rsi)

- **요청**: 사용자 "도도광장에 모인 의견이나 합리적인 판단으로 rsi가 되어야함" — `aidodo.kr/office/` 도도 광장 안건·의견·합의를 RSI(재귀적 자기 개선 1~9단계)로 자동 연결.
- **`office/index.html` (커밋 `d8d154a`)**:
  - ☰ 서랍에 `♻️ 도도 광장 → RSI 개선 루프`(`#rsi`) 추가.
  - `#rsi` 섹션: KPI 4장(후보·의장 승인 대기·적용·효과 측정/환류) · 흐름 체인 · 상태/단계/키워드/테스트 필터 · `지금 스캔(운영자)` · 후보 카드(합리성 점수·RSI 단계·기준 적중 칩·의장 승인선 게이트·출처 TRACE-<root>/통합 TRACE·환류 상태·의장 승인/보류/반려·효과 측정 입력·원래 안건 보기).
  - 협의 안건 상세에 `♻️ RSI 개선 루프` 박스 — `consult.rsi` 상태·점수·단계·후보 id · `♻️ RSI 개선 상정` 버튼(제목·단계 선택) · 이벤트 스레드 `type:'rsi'` 표시 · 안건 카드 배지 `♻️ RSI <상태>`.
  - 협의 의견/상태 변경/안건 열기 뒤 RSI 목록을 함께 갱신 · 390px 가로 넘침 0.
- **라이브 검증**: `work/verify_dodo_rsi_live.py` **34/34** — 1440·390 후보 카드·안건 상세 RSI 박스/이벤트/상정 버튼 확인 · 스크린샷 `downloads/office-rsi-live-{1440,390}.png` · `office-rsi-consult-{1440,390}.png` · 테스트 데이터 정리 후 원장 원복.

## 2026-12-19 (3) — 👨‍💻 AI 플랫폼·개발·인프라 제11본부(60석) 신설 + 오태훈 판크 개설 + GEO AI검색 본부 명칭 정리

- **요청**: 핸드오프 `👨‍💻 aidodo.kr 개발·기술 본부(제11본부) 신설 및 판크 개설` — ① `#org-d11` AI 플랫폼·개발·인프라 본부 신설(본부장 오태훈 24년 차, `api.aidodo.kr` / MCP·통합 DB·보안·클라우드 인프라 담당) ② 오태훈 프로필 사진 생성·판크 명함 개설·응답 테스트 ③ 제5본부 명칭을 `GEO AI검색 본부`로 정리 ④ 수치·5개국어 i18n·llms 동기화 후 커밋·푸시·라이브 검증.
- **제11본부 신설 (`#org-d11`)**: `AI 플랫폼·개발·인프라 본부` — 본부장 **오태훈**(24년 차 · 판크 명함 `https://panc.krsys.net/c/cmxtnpjr001siiuvemgsn7ne8` · 얼굴 `/assets/org/otaehoon.webp` 400×400 · AI 생성 프로필 사진) + 팀장 3명 **임도현**(백엔드·MCP 아키텍처, 25년 차) · **최시우**(통합 DB·데이터 파이프라인, 24년 차) · **한예진**(AI 보안·인프라·QA, 22년 차). 도메인 `api.aidodo.kr`. 4석 · 본부장 1 + 팀장 3.
- **명칭 정리**: 제5본부 `GEO AI검색·플랫폼 기술 본부` → **`GEO AI검색 본부`** (5개국어: GEO AI Search / Bộ phận GEO AI Search / GEO AI検索本部 / GEO AI 搜索本部).
- **수치 정합**: 총 좌석 56→**60** · 본부+데스크 `10+2`→**`11+2`** · AI 실행 인력 54→**58**(11대 본부 50 + 데스크 8) · 팀장·담당·상담원 42→**45** · 본부장·데스크장 12→**13**. `org.title/lead/vp.role/band/band.sub/desk.band.sub/wk.lead/wk.foot/note/rail.orgchart` + `org.d11.*` 5개국어(ko·en·vi·ja·zh) 오버라이드 블록을 `assets/i18n.js` 말미에 추가, 캐시 `i18n.js?v=20261219d11`. `llms.txt`·`llms-full.txt` §2c 조직(11대 본부·60석·제11본부 4석·판크 URL)·§2d 워커 문단 동기화.
- **판크(오태훈)**: COMPANY 명함 — title `AIDODO AI 플랫폼·개발·인프라 본부장 (24년 차)`, organization `AIDODO AI 플랫폼·개발·인프라 본부`, website `https://api.aidodo.kr`, region 경기, specialistTags `AI 플랫폼·MCP·인프라`, 아바타 512/128 업로드, AI 설정(역할 요약·공개사실 2항목), 학습자료 2건 READY(`오태훈 · AIDODO AI 플랫폼·개발·인프라 본부장 응대기준 (2026-12-19)` 5,969자 + `비회원 건의·수정요청 응대 필수 규칙 (2026-12-17)`), PUBLIC 발행. 공개 페이지 응답 테스트 1회 통과(MCP 주소 `https://api.aidodo.kr/mcp`·도구 34개·1억+ DB·PPR/TRACE 답변 확인). 스크린샷 `downloads/panc-otaehoon-card.png`.
- **로컬 검증(Playwright headless, 5개국어 × 1440·390 = 10회)**: 가로 넘침 **0px** · 콘솔/페이지 에러 **0** · `#organization .org-div` 13(본부 11 + 데스크 2) · `#org-d11` 존재·오태훈 얼굴 400×400 로드·판크 링크 정확 · `60/11+2/58/45` 5개국어 반영 · 구 표기(`56석`·`10+2`·`54명`·`열 본부`·`10대 본부`) 0 · d5 제목 `GEO AI검색 본부` 확인. 스크린샷 `downloads/local-orgd11-ko-1440.png`·`-390.png`.
- **커밋**: `56c34e4 feat(hub): AI 플랫폼·개발·인프라 제11본부(60석) 신설·오태훈 판크 + GEO AI검색 본부 정리` → main push · Pages 반영 확인(`i18n.js?v=20261219d11`·`#org-d11` 라이브 200).
- **라이브 검증(`https://aidodo.kr/`, Playwright headless · 5개국어 × 1440·390 = 10회)**: 가로 넘침 0px · 콘솔/페이지 에러 0 · 실패 요청 0 · `.org-div` 13 · `#org-d11`·오태훈 얼굴 400×400·판크 링크 정확 · `60석/11+2/58/45` 5개국어 반영 · 구 표기 0 · `i18n.js?v=20261219d11` 확인. 스크린샷 `downloads/live-aidodo-390-orgd11.png` · `downloads/live-aidodo-1440-orgd11.png` · `downloads/live-aidodo-390-orgtop.png`.

## 2026-12-19 (2) — 🌍 AIDODO Trade 외국인 본부 편성(제10본부·56석) + DB 출처 정합(첫 화면 중립·출처는 하단 고지)

- **요청**: 핸드오프 `🌍 AIDODO Trade 외국인 본부장·직원 판크 마무리` — ① 판크(`panc.krsys.net`) Trade 외국인 4명(Marcus Vance·Elena Rostova·Kenji Takahashi·Minh Nguyen) 명함 마무리 ② `aidodo.kr/#organization`에 Trade 전담 외국인 본부장·팀원 반영, `1억+` DB·출처 권장안 정합 확인 후 커밋·푸시·라이브 검증.
- **조직도 제10본부 신설 (`#org-d10`)**: `AIDODO Trade 글로벌 AI 무역장터 본부` — 본부장 **Marcus Vance**(`https://panc.krsys.net/c/cmxtj7t2h01eliuvecjv0b7vi` · 얼굴 `/assets/org/trade-marcus.webp` 400×400 · 판크 아바타에서 내려받음), 팀장 3명 **Elena Rostova**(KYB·신뢰/검증·분쟁 예방) · **Kenji Takahashi**(AI 호가·MCP 장터 운영) · **Minh Nguyen**(아세안·소상공인·호스티드 브리지) 각 판크 명함 링크. 도메인 `trade.aidodo.kr`.
- **수치 정합**: 총 좌석 52→**56** · 본부+데스크 `9+2`→**`10+2`** · AI 실행 인력 50→**54**(10대 본부 46 + 데스크 8) · 팀장·담당·상담원 39→**42** · 본부장 11→**12**. `org.title/lead/vp.role/band/band.sub/desk.band.sub/wk.lead/wk.foot/note/rail.orgchart` 5개국어(ko·en·vi·ja·zh) 갱신. `AIDODO Trade`가 전담 외국인 본부장·팀원 4명임을 문구에 명시.
- **DB 출처 권장안(2026-12-19 04:42 사용자 `권장안대로`) 정합**: 첫 화면·본문의 `글로벌 DB 풀` → **`AIDODO 글로벌 통합 DB`**, 404b577에서 다시 들어온 `Overture … 9,902만` 표기 → **`공개 원천 9,902만`**으로 중립화(히어로 KPI·meta description·og·JSON-LD·목적·생태계·조직 d4·자산·db.basis·live.*Sub·FAQ·llms). 구체 출처는 **하단 고지(`foot.source`, 5개국어)와 `terms.html` 제11조**에만 남김 — `Overture Maps(CDLA-Permissive-2.0) · Google Places · 공공데이터포털 등`. 첫 화면 문구는 `AIDODO 글로벌 통합 DB (공개 원천 + 자체 AI 검증·연락처 보강)`. i18n 캐시 `?v=20261219tr1`.
- **llms.txt · llms-full.txt**: §2c 조직(10대 본부·56석 · Trade 4석 · 본부장/팀장 판크 URL)·§2d 워커 문단·DB 표기 동기화.
- **로컬 검증(Playwright headless, 5개국어 × 1440·390 = 10회)**: 가로 넘침 0px · 콘솔/페이지 에러 0 · `#organization .org-div` 12(본부 10 + 데스크 2) · `#org-d10` 링크 4장 판크 정확 · 구 표기(`52석`·`9대 본부`·`9 divisions`) 0 · `Overture`는 하단 고지 1건만.
- **라이브 검증(`https://aidodo.kr/`, Playwright headless · 5개국어 × 1440·390 = 10회, 2026-12-19 05:2x +07)**: 가로 넘침 0px · 콘솔/페이지 에러 0 · `.org-div` 12 · `#org-d10`·판크 링크 4장 실재 · `56석/10+2/54/42` ko·en·vi·ja·zh 반영 · 구 표기 0 · `Overture` 하단 고지 1건만.
- **커밋**: `b7d9a20 feat(hub): AIDODO Trade 외국인 제10본부(56석) + 글로벌 통합 DB 출처 정합(첫 화면 중립·출처는 하단·약관)` → main push · Pages 반영 확인(i18n `?v=20261219tr1`·`#org-d10` 라이브 200).

## 2026-12-19 — 🪪 의장 사진 + 🌌 세계지도 야경 시뮬레이션 + 🏷️ 10대 핵심 플랫폼(trade.aidodo.kr) · KPI 최신화

- **요청**: ① 핸드오프 `🌌 aidodo.kr 세계지도 시뮬레이션·의장 사진 추가` — 사용자가 `aidodo.kr` 모바일 스크린샷과 함께 "이영도 의장 사진 추가" + "우주에서 밤에 본 세계지도 야경처럼 반짝반짝하고 선이 움직이는 시뮬레이션" 요청. ② 같은 날 추가 지시(노트북 화면 사진) — "Aidodo.kr 내용을 업데이트 해줘": `9대` → **`trade.aidodo.kr`(AI 무역장터) 포함 10대 핵심 플랫폼**(`AXC · Cloud · BPO · B2B · Trade · PRO · Showcase · KAMF · Pay · GEO`, 대표 허브·통합 고객센터 포함 도메인 12개), 상단 KPI를 `3,184,227` → **`1억+` 글로벌 DB 풀**(자체 구축 매장 792만·글로벌 기업 527만·국내 중소기업 125만 + Overture 원천 9,902만 실시간 연결)·**`190+개국`** 으로 최신화(유료 계약·도입 실적 아님 고지 유지).
- **의장 사진**: `downloads/panc_profile_youngdo.jpg`(512×512) 얼굴 중심 크롭 → `assets/org/youngdo.webp`(400×400 · 11.6KB). ① `#organization` 의장 카드 `.org-chair-face`(원형 104px·모바일 86px, 골드 링) ② `card/` `.vcard-photo`(원형 64px·≤360px 56px, 기존 YL 봉인 대체, `card.css?v=20261219a`).
- **세계지도 야경 시뮬레이션**: 정적 원형 플라이휠 SVG를 `#ecoWorld` Canvas 2D(`assets/eco-world.js`, 75KB · 외부 라이브러리 0)로 교체.
  - **지도**: Natural Earth 110m 육지 폴리곤(간소화 117개·2,510점, Web Mercator 80N~56S), 깊은 우주 배경·성운·별·경위선, 대륙 야간 톤+시안 림. 밤하늘 불빛 **521점**(도시 221 + 육지 스파클 300)·도시 밀집 글로우 30곳이 위상차로 **반짝반짝(twinkling/pulse)**.
  - **거점 9곳**: 광명·서울(본사·통합 허브, 골드 펄스) · 나트랑 · 도쿄 · 싱가포르 · 두바이 · 프랑크푸르트 · 런던 · 뉴욕 · 실리콘밸리. 허브에 마우스 올리면 해당 지역 설명 툴팁(모바일은 탭).
  - **연결선 21개** — 4유형 `무역(골드) · 데이터(하늘) · 결제(민트) · 상담(보라)` 곡선 아크 + 흐르는 빛 입자 패킷(꼬리 포함) 실시간 애니메이션. 가짜 실시간 거래 건수 등 수치 없음.
  - **플랫폼 선순환 칩 10개**(Showcase → KAMF → PRO → AXC → AX Cloud → BPO → B2B → Trade → Pay → GEO): 호버/포커스 시 해당 유형 연결선만 밝아지고 나머지는 흐려지며, 캡션에 `STEP 0N · 플랫폼 — 흐름 · 태그` 표시, 클릭 시 각 사이트 이동.
  - **성능·접근성**: 데스크톱·모바일 60fps 실측, DPR 상한 2(모바일 1.75), 화면 밖(IntersectionObserver)·탭 숨김 시 정지, `prefers-reduced-motion`이면 정적 1프레임. 캔버스 `aria-hidden`, 조작은 실제 링크(칩)로 제공.
- **10대 플랫폼 · KPI 최신화**: 히어로 KPI `10 · 190+개국 · 1억+` + 분해 문장(`hero.dbbreak`), `hero.lead/identity/structure`. 목적별 카드 10장(5번 Trade 신설, 6~10번 재번호 · `purpose.c10.*`), 생태계 카드 10장(STEP 08 Trade 신설 · Pay `eco.s9.*`·GEO `eco.s10.*`로 키 이전), 좌측 레일 플랫폼 10개(`rail.p10`), 푸터 생태계 카드 12개(대표 허브·Trade·CS 포함)·바로가기 링크, `#i-trade` 심볼, 목적 검색 `PLATFORMS`에 Trade·GEO 추가. JSON-LD `ItemList` 12항목(position 1~12) · `FAQPage`(플랫폼 10대/도메인 12개 · 1억+ DB 풀 문답) · 메타·OG·`Organization` 설명, `llms.txt`·`llms-full.txt` 일괄 갱신.
- **수치 정합**: `#assets` 첫 카드 `1억+ 글로벌 DB 풀`(자체 구축 매장 792만·글로벌 기업 527만·국내 중소기업 125만 + Overture 글로벌 원천 9,902만 실시간 연결) — JS 실시간 덮어쓰기 제외(`paintLive`), 실시간 상황판은 종전대로 `/v1/public/stats` 30초 갱신. KAMF 목적·생태계 카드·조직 4본부·`db.basis`·`live.*Sub` 문구도 새 풀 기준으로 통일. "공개 데이터·자체 구축 풀 기준이며 유료 계약·도입 실적이 아닙니다" 고지 유지.
- **다국어(ko·en·vi·ja·zh)**: `assets/i18n.js` 말미에 10대·1억+·Trade 키 49종 × 5개 언어 오버라이드 블록 추가, `eco.s8→s9·s9→s10` 키 이전. 캐시 `i18n.js?v=20261219ew1` · `eco-world.js?v=20261219ew1`.
- **로컬 검증(Playwright, 5개국어 × 1440·390 = 10회)**: 가로 넘침 **0px** · 콘솔 에러 0 · 페이지 에러 0 · 목적 카드 10 · 생태계 카드 STEP 01~10 · 칩 10 · 레일 10 · 푸터 카드 12 · 구 표기(`9대 핵심 플랫폼`·`3,184,227`) 노출 0. 상호작용: Trade 칩 호버 → `STEP 08 · Trade — AI 비서끼리 24시간 협상하는 무역장터 …`, GEO 칩 → `STEP 10`, 허브 툴팁(광명·서울/나트랑), 검색 "무역장터" → AIDODO Trade, 화면 밖 정지·복귀 재생, reduced-motion 정적, 60fps(1440·390 DPR3→1.75 상한). JSON-LD 2블록 파싱 ok(ItemList 12항목 · FAQ 13문항).
- **라이브 검증(`https://aidodo.kr/`, Playwright · 5개국어 KO·EN·VI·JA·ZH × 1440·390 = 10회 + `/card/` 2회)**: **가로 넘침 0px · 콘솔 에러 0 · 페이지 에러 0 · 실패 요청 0**. 히어로 KPI `10 · 190+개국 · 1억+`(언어별 `100M+`·`1億+`·`1亿+`·`100 triệu+`), 목적 카드 10 · 생태계 카드 STEP 01~10 · 지도 칩 10 · 레일 10 · 푸터 생태계 카드 12 · 구 표기(`9대 핵심 플랫폼`·`3,184,227`) 0. 세계지도 Canvas 상태 9 hubs · 21 routes · 521 lights · elapsed 진행(1440·390), 의장 사진 `youngdo.webp` 400×400 로드(조직도·명함), Trade 칩 호버 캡션·허브 툴팁·언어 전환(ko→en→ja 실시간)·`/card/` 0 오류. 스크린샷 `downloads/aidodo-live-hero-ko-{1440,390}.png` · `aidodo-live-ecoworld-ko-{1440,390}.png` · `aidodo-live-chair-ko-{1440,390}.png` · `aidodo-live-card-ko-{1440,390}.png`, 결과 JSON `work/tmp/ew_live_qa.json`.
- **참고**: `trade.aidodo.kr` 도메인은 DNS가 GitHub Pages(185.199.108~111)를 향하지만 아직 사이트 페이지가 배포되지 않아 응답이 없습니다(기획서 v1.0 · 1차 구축 착수 단계). 페이지에는 10대 플랫폼 5번으로 링크·설명을 반영해 두었으니, trade 저장소 배포가 끝나면 그대로 살아납니다.
- **커밋**: `404b577 feat(hub): 세계지도 야경 시뮬레이션·의장 사진 + 10대 핵심 플랫폼(trade.aidodo.kr)·KPI 1억+ (5개국어)` → main push · Pages 반영 확인(라이브 `ecoWorldCanvas`·`eco-world.js` 200·`youngdo.webp` 200).
## 2026-12-18 (4) — 🧭 GEO 1단계 — 브랜드 구분(爱多多·aidodo.org 무관) · PotentialAction(ContactAction) · FAQ 4문항

- **요청**: 핸드오프 `🚀 aidodo.kr 1단계 GEO 보강 실행`.
- **브랜드 구분**: `llms.txt`·`llms-full.txt` 정체성 블록과 JSON-LD `Organization.disambiguatingDescription`에 「AIDODO(aidodo.kr)는 주식회사 케이알시스(KRSYS Inc., 대표 이영도)가 운영하는 한국의 AI 전환(AX) 통합 플랫폼으로, 중국 상표 爱多多(AIDODO)나 해외 API 사이트 aidodo.org와 무관한 별개 서비스입니다.」 + 영문 병기.
- **PotentialAction**: `WebSite` JSON-LD에 `potentialAction` → `ContactAction`(AIDODO 상담·문의 접수 · target `https://cs.aidodo.kr/` · inLanguage 5개국어) 추가.
- **FAQ 4문항**: ① 중국 상표 爱多多(AIDODO)나 해외 API 사이트 aidodo.org와 같은 서비스인가요? ② AIDODO는 어떤 서비스를 제공하나요? ③ AIDODO 서비스 견적은 어떻게 받나요? ④ AIDODO 이용 후기와 사례는 어디서 볼 수 있나요? — `FAQPage` JSON-LD(7→11문항) · 화면 `#hub-faq`(「먼저 묻는 열한 가지」 7→11장) · `llms.txt`(## 10 절) · `llms-full.txt`(§9 FAQ) 같은 문답.
- **검증(라이브)**: `POST https://api.aidodo.kr/v1/geo/visibility-check` → AI 비서 준비도 **6/6**(`jsonld_action` ContactAction 통과 · 누락 0). `scripts/geo-monitor.mjs` 실측 **100/100 A**(`llms.txt` 32,738B·14절 · `llms-full.txt` 40,352B · `FAQPage` 11문항 · 제안 0).
- **커밋**: `a73e7be feat(geo): …` → main push · Pages built.

## 2026-12-18 (3) — 🔧 도도 오피스 P1·P2 6건 + 판크 짧은 답변 분기 — "직접 눌러 보니 걸리는 곳" 정리

- **요청**: 의장이 `https://aidodo.kr/office/` 를 직접 테스트해 준 P1·P2 보완점 6건 + 백엔드 판크 응답 분기 1건(핸드오프 `🔧 도도 오피스 P1·P2 6건 및 판크 짧은 답변 분기 수정`).
- **[P1] 390 헤더 겹침**: `.top-in` 을 `flex-wrap` 으로 바꿔 넘치면 둘째 줄로 내리고(절대 로고를 덮지 않음), 430px 이하에서 배지를 짧은 표기(`체험`/`운영자`)로 줄였다. 실측(390): brand 104px · pill 49px · ☰ · 운영자 모드 — **겹침 0쌍**, doc/header scrollWidth 390 = 뷰포트.
- **[P1] `판크 경유` 필터 0건 문제**: 원인은 칩이 `source_type` 으로만 비교한 것. 타임라인 배지는 판크 명함을 거친 기록에 `판크 경유` 를 붙이는데, 그 기록의 `source_type` 은 `sales` 라 필터에서 빠졌다. 백엔드 `SOURCE_FILTERS`·`filterCodesOf` 로 **배지 기준 필터**(`panc_ai`·`pickle`·`approval`)를 정의하고 표(PostgREST) 경로도 같은 규칙으로 거르게 했다. 라이브 실측: 판크 경유 칩 2건 = 타임라인 2건, **13개 칩 전수 검사에서 배지 불일치 0**.
- **[P1] 경로 B 전송 버튼 문구**: 골드 버튼 대비를 3.4:1 → **5.0:1**(#8A6A2F)로 올리고, 전송 중 `disabled` 반투명(0.5)으로 흐려지던 것을 **불투명 유지 + 스피너 + `판크 AI에 전달 중…`** 으로 바꿨다. 라이브 실측 opacity=1 · 대비 5.02.
- **[P2] 전송 후 검색어가 남아 새 기록이 가려짐**: 저장 성공 시 `refreshAfterWrite()` 가 검색어를 비우고 **새 기록의 출처 칩으로 이동**해 목록을 다시 읽는다(공간 필터가 다르면 함께 해제). 필터 때문에 0건일 때는 "필터를 지우고 전체 보기" 버튼을 보여 준다.
- **[P2] TRACE 수치가 새로고침 전까지 옛 숫자**: 경로 A·B·직접 등록·HR·Finance·결재 승인/반려 직후 `pipeline`·`trace`(필요 시 `approvals`·HR·Finance)를 함께 재조회.
- **[P2] 관리자 키 마스킹**: 배포본은 이미 `type="password"` 였고, 요청대로 **보기/숨기기 토글**만 더했다(기본 가림, 모달을 열 때마다 가림 상태로 초기화).
- **판크 짧은 답변 분기(API)**: `classifyPancAsk()` — 단순 질문·인사·한 줄 확인은 `brief`(1~3문장만), 견적·검토·제안은 `work`(핵심 쟁점·판단 지점·다음 행동)로 지시문을 갈랐다. 결과는 `panc.mode`·`item.meta.panc_mode` 에 남는다. 실측 — "도도 오피스는 어떤 일을 도와 주나요?" → 3문장 171자(이전엔 ①②③ 장문), 견적 요청 → 3단 정리 유지.
- **검증(라이브 · Playwright)**: 1440×900 · 390×844 — 콘솔·페이지 오류 0, 가로 넘침 0, 칩 13개 전수 일치, 경로 B 실제 전송(짧은 답변 3문장 139자 저장 확인), 관리자 키 마스킹·토글, TRACE 즉시 갱신. 로컬(실API+실판크)에서는 운영자 모드 승인까지 포함 **24개 검사 전부 통과**.
- **스크린샷**: `downloads/office-fix-390.png`(390 헤더) · `office-fix-390-dispatch.png` · `office-fix-390-collab.png` · `office-fix-1440.png` · `office-fix-panc-filter.png`(판크 경유 2건) · `office-fix-busy-1440.png`(전송 중 스피너) · `office-fix-key-1440.png`(키 마스킹). 검사 스크립트 `work/_office_fix_e2e.py`·`work/_office_live_check.py`.
- **커밋**: `987d891 fix(office): …`(+문서 커밋) → main push · Pages 반영 확인(`keyEye`·`pill-mini`). API `a2c7157 fix(dodo-office): …` → Render 자동 배포(`office/config` sources 에 `basis` 필드·`counts.by_filter` 확인).

## 2026-12-18 (2) — 🏢 도도 오피스(DODO OFFICE) 별도 오피스 신설 — `aidodo.kr/office/`

- **요청**: 핸드오프 `🏢 도도 오피스 협업 저장공간 & 판크·피클 연동 구축` + 방향 정정 4건(① 어드민 탭이 아니라 **별도 오피스** ② 우리 내부용이 아니라 **클라우드·CS·영업에서 오피스까지 진행 과정을 고객사·도입 검토자가 직접 확인** ③ `aidodo.kr/office/` 경로 ④ KR-OFFICE 캡처(HR·Finance) 참조해 **HR·Finance 모듈**까지).
- **화면**: `office/index.html` (정적 1장, Pretendard · 허브 톤). 구성 —
  - **CS → 영업 → 도도 오피스 연결 흐름**(6단계, 단계마다 모듈 배지 `PANC · PPR · Agent Hub · TRACE · 도도 오피스` — 4모듈 설계서 정합)
  - ① **협업 저장공간** 타임라인 · 안건/참여자/출처 필터 · 검색 · 상세(모듈 역할·게이트·판크 응답·다음 행동·TRACE·피클 전달) · 직접 등록
  - ② **외부 일 → 판크·피클** — 경로 A(영업·CS 유입 테스트) / 경로 B(판크 명함 AI 전달 → 응답 자동 적재 → 피클 전달 큐)
  - ③ **HR** — AI봇 활동 현황(휴가·초과근로·연차촉진·근태마감), 봇 승인 대기, 봇 실행 폼(KR-OFFICE HR 캡처의 통계 카드·표·승인 대기 구성 참조)
  - ④ **Finance** — 전표 처리 현황(계정과목 초안·자동/대기), AI 학습 규칙, 전표 등록·규칙 등록 폼(KR-OFFICE Finance 캡처의 카드·표 구성 참조)
  - ⑤ **결재함 · 판단코어 · 통합 TRACE** — A4/A5 대기 목록·승인/반려(운영자), TRACE 6단계 단계 표시, 모듈 범례
  - **운영자 모드**: 통합 로그인(cloud.aidodo.kr SSO 쿠키) 자동 인식 또는 관리자 키(탭 세션에만 보관). 체험(비로그인)은 **데모 기록만** 조회하고, 실행한 테스트도 데모 기록으로 저장된다.
- **API**: `api.aidodo.kr` — `/v1/dodo/*`(공개·체험) · `/v1/admin/dodo/*`(관리자) · 유입 훅(b2b RFQ·CS 접수·CS→영업·판크 브리지). 상세는 `work/b2b-aidodo-api/README.md` 의 「🏢 도도 오피스」 절.
- **연결 위치**: 허브 레일 「조직·연동·문의」에 `도도 오피스 (DODO OFFICE)`, sitemap `/office/`, cloud.aidodo.kr/admin 사이드바에 `🏢 도도 오피스 ↗`(새 탭) 한 줄.
- **검증(라이브 `https://aidodo.kr/office/` · Playwright 1440×900 · 390×844)**: 섹션 7곳 전부 **가로 넘침 0px** · **콘솔 에러 0 · 페이지 에러 0 · HTTP 4xx/5xx 0** · 타임라인 8건 렌더 · 기록 클릭 → 상세 패널 표시 · 경로 A/경로 B/HR봇/전표 폼 실제 제출 → 결과 패널 + 타임라인 반영 확인(경로 B는 판크 AI 실제 응답 220자 적재) · 운영자 모드 모달 열림.
- **스크린샷**: `downloads/office-live-1440.png` · `office-live-390.png` · `office-detail-1440.png` · `office-hr-1440.png` · `office-finance-1440.png` · `office-governance-1440.png` · `office-dispatch-result-1440.png` · `office-auth-modal-1440.png`(각 390 짝). QA `work/_dodo_office_qa.py`·`_dodo_office_interaction.py` → `work/_dodo_office_*json`.
- **커밋**: `1013ffc feat(office): 도도 오피스…` → main push · Pages 반영 확인(office/ 신설, index.html 레일 1줄, sitemap 1건).

## 2026-12-18 — 🏷️ 정체성·동명 혼동 방지 + 본사 주소·특허번호 표기 보강

- **요청**: 핸드오프 `🏷️ aidodo.kr 동명 혼동 방지 및 본사 주소 보강`. 외부 AI(Gemini·ChatGPT)가 동명의 해외 AI API 플랫폼이나 옛 영수증 매칭 앱과 혼동하지 않도록 정체성을 명시하고, MCP `geo_audit_site`가 지적한 `address_hint` 누락·특허번호 전화번호 오인을 해소.
- **① 정체성 명시**: ① 히어로 eyebrow `AIDODO · 글로벌 AI 비즈니스 플랫폼 · 주식회사 케이알시스 운영` ② 히어로 리드 아래 정체성 스트립(`.hero-id` — 좌측 금색 보더) 2줄: `대한민국 주식회사 케이알시스(KRSYS, krsys.net)가 운영하는 글로벌 AI 비즈니스 플랫폼 AIDODO — AXC · Cloud · BPO · B2B · PRO · Showcase · KAMF · Pay · GEO 9대 플랫폼 통합 허브` + `AI 모델을 중개·재판매하는 API 플랫폼도, 영수증 매칭 앱도 아닙니다. …` ③ title·og:site_name·og:description·meta description에 같은 정체성, 헤더 부제 `brand.sub`도 5개국어 `글로벌 AI 비즈니스 플랫폼`으로 통일.
- **② JSON-LD**: `Organization`에 `legalName`(주식회사 케이알시스) · `description` · **`disambiguatingDescription`** · `address`(PostalAddress) · `identifier`(사업자등록번호·특허 출원번호 2건) 추가, `contactPoint.availableLanguage`를 5개국어로, `WebSite.description` 추가, **`SoftwareApplication`**(AIDODO MCP 도도 · api.aidodo.kr/mcp · v1.7.0) 노드 신설. `FAQPage`에 「다른 동명의 AIDODO 서비스와 같은 곳인가요?」 추가(6→7문항, 화면 `#hub-faq`도 7장·제목 `먼저 묻는 일곱 가지`).
- **③ 본사 주소**: 푸터 `#biz-info`에 `운영 주식회사 케이알시스(KRSYS, krsys.net)` · `본사 경기도 광명시 하안로 60 (소하동, 광명SK테크노파크 B동 1008호)` · `사업자등록번호 214-87-82859 · 통신판매업신고 제2014-경기광명-0064호` 추가(5개국어 `foot.oper`·`foot.addr`·`foot.tel`·`foot.bizno`). `terms.html`·`privacy.html`의 건물명도 `광명테크노파크` → `광명SK테크노파크`로 통일(조달청 나라장터 등록 주소와 같은 표기).
- **④ 특허번호 표기**: `특허 출원 제10-2026-0142305호` 형식은 audit 전화번호 정규식 `(?:\+?\d{1,3}[\s.-]?)?(?:\(?\d{2,4}\)?[\s.-]?)\d{3,4}[\s.-]?\d{4}`에 **여전히 잡힘**(실측: `2026-0142305`가 매치, 13자리 → 통과). 그래서 표시용은 en dash로 `특허 출원 제10–2026–0142305호 · 제10–2026–0142332호`(`assets.note`·`assets.noteLive` 5개국어 포함 25곳). 하이픈 원형은 텍스트 스캔 대상이 아닌 JSON-LD `identifier`와 llms.txt/llms-full.txt에 남겨 기계 판독용으로 보존하고, 두 문서에는 「출원번호이며 전화번호가 아닙니다」를 명시.
- **⑤ AI 문서**: `llms.txt`·`llms-full.txt` 첫머리에 **정체성 문단**(국·영문, `먼저 이 문장을 읽으세요` / `Identity first`, 동명 서비스 무관 명시), 0절 표에 정체성·아닌 것·본사 행 추가, 연락 절에 본사 주소와 특허번호 주의 문구, 특허 표기 갱신, 최종 갱신일 2026-12-18.
- **검증(로컬 8131 · 라이브 `https://aidodo.kr` · Playwright 5개국어 KO·EN·VI·JA·ZH × 1440×900·390×844 = 10회)**: 가로 넘침 **0px** · 라이브 **콘솔 에러 0 · 페이지 에러 0 · HTTP 4xx/5xx 0**(로컬은 `api.aidodo.kr` CORS 4건만, localhost 오리진 한정) · ☰ 드로어 열림 left **0** / ESC 닫힘 **-320**(전 언어·전 폭) · 정체성 문구·푸터 회사정보 5개국어 정상(로마자 주소는 EN/VI/JA/ZH) · JSON-LD 2블록 파싱 ok(`Organization·WebSite·SoftwareApplication·ItemList` + `FAQPage`) · `Organization.address.streetAddress` = `경기도 광명시 하안로 60 (소하동, 광명SK테크노파크 B동 1008호)`.
- **GEO 진단 재호출(`POST https://api.aidodo.kr/v1/geo/audit` → geo-audit 1.1.0)**: **100/100 A 유지**(16항목 전부 pass, `contact 4/4 연락처 2개`, `title 6/6 55자`, `description 6/6 340자`, `body 6/6 17870자`). `facts.contacts` — **before** `phones: [10-2026-0142305, 10-2026-0142332, 02-1544-7668]`, `address_hint: null` → **after** `phones: [02-1544-7668]`(대표전화만), `address_hint: 경기도 광명시 하안로 60`. audit의 Gemini 판독(`ai.understanding`)도 before "글로벌 AI 플랫폼…" → after **"aidodo.kr은 대한민국 주식회사 케이알시스가 운영하는 글로벌 AI 비즈니스 플랫폼입니다. AI 모델 중개 API나 영수증 매칭 앱이 아니며, … 9대 핵심 플랫폼을 하나의 계정으로 잇는 통합 허브입니다."** 로 바뀌어 혼동 방지 문장이 실제로 전달됨을 확인. 호출 결과 `work/_geo_hub_before.json`·`work/_geo_hub_after.json`.
- **커밋**: `59422f5 feat(hub): aidodo.kr 정체성·동명 혼동 방지 + 본사 주소·특허번호 표기 보강 …` → main push · Pages 반영 확인(6파일, +172/−58). 로컬 사전 검증은 `work/b2b-aidodo-api/src/geo/parse.js`(운영 파서)로 `extractPage()` 직접 실행해 `phones=['02-1544-7668']`·`address_hint='경기도 광명시 하안로 60'` 확인.
- **스크린샷**: `downloads/aidodo-id-live-ko-1440.png` · `-ko-390.png` · `-en-1440.png` · `-ja-1440.png` · `-vi-1440.png` · `-zh-1440.png`(라이브 첫 화면 정체성 스트립), `downloads/aidodo-id-footer-ko-1440.png` · `-en-1440.png` · `-ja-390.png`(푸터 회사정보). QA `work/_hub_identity_qa.py` → `work/_hub_identity_qa_local.json`·`work/_hub_identity_qa_live.json`.

## 2026-12-17 (6) — ☰ 전 화면 공통 드로어(기본 접힘)

- **요청**: 핸드오프 `🎨 aidodo.kr 전 화면 ☰ 접힘형 통일`. 데스크톱(1440px 등)에서도 좌측 레일을 기본 접힘으로 두고, 헤더 좌측 ☰ 를 눌렀을 때만 드로어로 연다. 레퍼런스는 `cs.aidodo.kr`·`kr-ax-cloud`의 전 화면 공통 ☰ 서랍.
- **CSS**: `.hub-rail` 264px 고정 레일 → `left:-320px` · `width:min(300px,86vw)` · `visibility:hidden` · `transition:left .22s` · 그림자. `body.rail-open .hub-rail{left:0;visibility:visible}`. `.rail-toggle`·`.rail-x`를 전 폭에서 표시. 데스크톱 전용 `body.has-rail{padding-left:264px}` · `header{left:264px}` · `header .brand{display:none}` 삭제 — 본문은 전체 폭, 헤더에는 ☰ · AIDODO 로고 · 🌐 KO · 통합 계정 유지. 열린 동안 `body{overflow:hidden}`, 헤더 backdrop-filter 해제(딤 레이어가 덮이도록), 계정 위젯 `display:none`.
- **JS**: 메뉴 클릭 자동 닫힘·열 때 첫 항목 포커스의 `window.innerWidth < 1120` 조건 제거(전 폭 공통), 브레이크포인트 `matchMedia` 자동 닫힘 제거. 앵커 이동·스크롤 활성 메뉴(`aria-current`)·ESC·베일·✕ 닫힘 로직은 그대로.
- **유지**: 3개 테마군 23행, 9개 앵커, 하단 CTA, 5개국어(`rail.*`), `<noscript>` 폴백, 섹션·기능은 변경 없음(48줄 중 19추가·29삭제, 레일 CSS·JS만).
- **검증(로컬 8128 · 라이브 aidodo.kr · Playwright 1440×900 · 390×844, KO/EN)**: 기본 상태 레일 left **-320px**·visibility hidden·`body padding-left 0px`·header 폭 1440/390·로고 표시·☰ 표시·**가로 넘침 0px**. ☰ 클릭 → left **0**·폭 300·베일 표시·`aria-expanded=true`. 닫기 4경로(메뉴 클릭 · ✕ · 베일 · ESC) 모두 정상, 링크 클릭 후 목적 섹션 top=**84px**·활성 메뉴 이동·스크롤 위치 유지(5214→5214). 열린 동안 넘침 0px·본문 스크롤 잠금. 5개국어 라벨 전환·넘침 0. **콘솔 에러 0 · 페이지 에러 0 · HTTP 4xx/5xx 0.** 딥링크 `/#organization`에서 드로어 닫힘 유지·섹션 top=84px.
- **스크린샷**: `downloads/aidodo-drawer-1440.png`(데스크톱 기본 접힘) · `downloads/aidodo-drawer-1440-open.png`(데스크톱 드로어) · `downloads/aidodo-drawer-390.png` · `downloads/aidodo-drawer-390-open.png` · `downloads/aidodo-drawer-1440-open-en.png`. QA 스크립트 `work/_hub_drawer_qa.py`, 결과 `work/_hub_qa_local.json`·`work/_hub_qa_live.json`.

## 2026-12-17 (5) — 🧭 대표 허브 좌측 테마별 사이드메뉴(264px 고정 레일)

- **요청**: 핸드오프 `🎨 aidodo.kr 대표 허브 좌측 테마별 사이드메뉴 추가`. `b2b.aidodo.kr`·`bpo.aidodo.kr`와 통일된 264px 좌측 레일을 허브에도 넣는다. 섹션·앵커·다국어·기존 기능은 그대로. (직전에 검토된 「피클·판크 위임 카드」 추가 지시는 철회 — 허브에는 실행 기능이 없으므로 안내만 유지)
- **① 레일 구성**(3개 테마군, 23행 + 하단 CTA):
  - **허브 안내** — 소개·첫 화면(#top) · 목적별 바로가기(#purpose) · 생태계·플랫폼 지도(#ecosystem) · AX 진단·가격(#axc) · 철학·기반 기술(#vision) · 숫자로 보는 AIDODO(#assets) · 지식센터·인사이트(/insights/)
  - **9대 플랫폼** — AXC(1) · AX Cloud(2) · BPO(3) · B2B(4) · PRO(5) · Showcase(6) · KAMF(7) · Pay(8) · GEO(9) — 목적별 카드와 같은 번호
  - **조직·연동·문의** — 조직도·52석(#organization) · AI 비서용·피클 MCP(#ai) · 자주 묻는 질문(#hub-faq) · 통합 회원 SSO · 앱 테스트(/apps/) · 통합 고객센터(cs) · 리노 AI 명함
  - 하단 고정 CTA `무료 AX 진단 → axc.aidodo.kr`(모바일에서 숨겨지는 상단 CTA를 레일이 대신함)
- **② 헤더**: 상단 메뉴 8개와 로고는 레일로 옮기고 헤더에는 ☰(모바일)·🌐 KO·통합 계정·로그인·무료 AX 진단만 남김. 데스크톱은 `body{padding-left:264px}` + `header{left:264px}`로 본문이 264px 오른쪽에서 시작.
- **③ 모바일(≤1119px)**: 헤더 왼쪽 ☰ → 좌측 드로어(min(300px,86vw)) + 딤 베일 + ✕·ESC·링크 클릭으로 닫힘, 열린 동안 본문 스크롤 잠금. 가로 넘침 0px(320·360·390·430·600·768·1024·1119 확인).
- **④ 스크롤 활성 메뉴**: 8개 앵커에 `IntersectionObserver` 대신 rAF 스크롤 계산 — 현재 구간에 `aria-current="true"`, 활성 항목이 바뀌면 레일 안에서만 보이도록 정렬.
- **⑤ 5개국어**: `assets/i18n.js`에 `rail.*`(27키 × KO·EN·VI·JA·ZH) 추가, 캐시 버전 `?v=20261217hub5`. 숫자·도메인은 언어와 무관하게 그대로.
- **⑥ 무JS 대비**: `<noscript>`에서 레일·☰를 숨기고 데스크톱은 이전 헤더 메뉴로 복귀.
- **검증(로컬 8123 · Playwright 1440×900 · 390×844, KO/EN)**: 가로 넘침 **0px**(12개 너비 × 2언어) · 페이지 에러 **0** · HTTP 4xx/5xx **0** · 레일 264px/본문 264px 오프셋 · 앵커 클릭 시 목적 섹션 top=84px(고정 헤더 66px 아래) · 활성 메뉴 이동(소개→조직도) · 드로어 열림/링크클릭 닫힘/✕ 닫힘 정상. 로컬 콘솔 에러는 `api.aidodo.kr` CORS(localhost 오리진 한정)뿐.
- **커밋·라이브**: `2270fa3` → main push · Pages 반영 확인. 라이브 `https://aidodo.kr` 재검증 — 콘솔 에러 **0** · 페이지 에러 **0** · 4xx/5xx **0** · 넘침 **0px** · 레일 링크 14개 전부 **200** · `?lang=ko/en` 전환 정상 · 딥링크 `/#organization`에서 목적 섹션 top=84px·활성 메뉴 정상(1440·390) · 레거시 해시(`#pricing`→`axc.aidodo.kr/#pricing`) 리다이렉트 유지.
- **스크린샷**: `downloads/aidodo-rail-1440.png`(KO 데스크톱) · `downloads/aidodo-rail-390-drawer.png`(모바일 드로어) · `downloads/aidodo-rail-1440-en.png`(EN). QA 스크립트 `work/_rail_qa.py`·`work/_rail_sweep.py`.

## 2026-12-17 (4) — 🔒 외부 DB 수집 출처 표기 숨김 — 중립 표기 전환

- **요청**: 핸드오프 `🔒 aidodo.kr 외부 DB 출처 표기 숨김`. 공개 화면에서 데이터 수집 출처·경로(`Overture`, `Google Places`, `공공데이터`, `256개 지자체`, `KOTRA 바이어` 등)를 지우고 중립 표현으로 바꾼다.
- **새 표기**: 3,184,227 풀 = **`AIDODO 통합 DB`(기초 풀)** = `국내 소상공인 매장 2,753,778` + `해외 95개 도시 430,449`. 보강분은 **`실시간 보강·적재 매장 DB` / `AIDODO 자체 보강분`**, 실시간 판의 채널 2칸은 **`수집 채널 A`·`수집 채널 B`**(id `liveChA`·`liveChB`, i18n 키 `live.chA`·`live.chB`·`live.chASub`·`live.chBSub`).
- **유지**: 실시간 숫자 API(`api.aidodo.kr/v1/public/stats`) 호출·수치·30초 갱신·합계는 그대로. 「유료 계약·도입 실적이 아니다」, 「공개 데이터·자체 구축 풀 기준」 고지는 유지(과장 방지 문구).
- **5개국어**: `assets/i18n.js` KO·EN·VI·JA·ZH — `assets.a1s`·`assets.a1sLive`·`live.storesSub`·`live.domesticSub`·`db.basis.1`·`db.basis.2`와 채널 라벨 키 갱신. 캐시 버전 `?v=20261217hub4`.
- **함께 고친 공개 화면**: `faq/`(FAQ 2곳), `insights/scale-30-vs-300/`, `mcp/`(`수집 매장 DB(Google·Overture)`→`자체 수집 매장 DB`, `KOTRA 바이어`→`해외 바이어`, `공공데이터포털 인증키`→`조달청 OpenAPI 인증키`), `llms.txt`·`llms-full.txt`(국·영문 문단·표).
- **남긴 것**: `KOTRA`는 조직도의 **해외 공공조달·입찰 데스크 지원사업 이름**(G-PASS·조달청·KOTRA 선도기업)으로만 남김 — DB 출처가 아니라 고객용 서비스 안내. `directory/data/ai-feed.json`의 공공데이터·KOTRA 피드 라벨은 데이터 인덱스 기능값이라 손대지 않음.
- **검증**: 로컬 5개 언어 × 1440·390 — 금지어 0건, 콘솔 에러 0, 가로 넘침 0, 실시간 수치 정상 표시.

## 2026-12-17 (3) — 🌍 전문 데스크 해외 현지 담당자 외국 이름 변경 (판크·조직도 동기화)

- **요청**: 핸드오프 `🌍 해외 현지 담당자 외국 이름 변경 및 조직도·판크 동기화`. 베트남 DAV·인도네시아 BPOM 현지 포지션 두 명이 한국 이름으로 노출되고 있었다.
- **변경**: `김서현` → **`Trần Minh Thư (쩐 민 트)`**(베트남), `이나경` → **`Putri Wulandari (푸트리 울란다리)`**(인도네시아). 판크 명함 이름·소개글·지역을 먼저 바꾸고(`godori@aidodo.kr` 명함 `cmxqrqzu700t4jgl1hxg6jsfx`·`cmxqs29wo00ucjgl1oix1bgir`) 사이트를 맞췄다.
- **얼굴 사진은 그대로**: `assets/org/desk-kimseohyun.webp`·`desk-enagyeong.webp` 파일을 변경·교체하지 않았다(지시대로). `alt` 텍스트만 새 이름으로 갱신.
- **수정 파일**: `index.html`(`#org-x1` 구성원 2명 — 이름 링크 텍스트·`alt`), `llms.txt`·`llms-full.txt` 2d 전문 데스크 표. 직함(i18n `org.x1.m1`·`m2`)은 이름을 포함하지 않아 그대로.
- **그 밖**: 같은 기준으로 9대 본부·전문 데스크 50명 전체를 훑었으나, 나머지는 한국 본사 인물이거나 이미 현지 이름(Nguyen Minh Anh · Daniel Miller)이라 손대지 않았다.

## 2026-12-17 (2) — 🏛️ 조직도 52석 최신화 (9대 본부 42 + 전문 데스크 2 · 8 / 의장 1 + AI 비서 1)

- **요청**: 핸드오프 `🏛️ aidodo.kr 조직도 52석 최신화` — 2026-12-17 개설된 전문 데스크 2곳(8명)을 `#organization`에 반영.
- **① 상단 통계 띠**: `44 총 좌석 / 9 본부 / 42 AI 실행 인력 / 33 팀장·상담원` → **`52 총 좌석 / 9+2 본부 + 전문 데스크 / 50 AI 실행 인력 / 39 팀장·담당·상담원`**. 구분 기준은 기존 본부 카드와 동일 — 본부장·데스크장 11(9+2), 팀장·담당·상담원 39(기존 33 + 신규 담당 6).
- **② 띠·제목·리드**: `9대 본부 · 44석` → **`아홉 본부 + 두 전문 데스크 · 52석`**(서브 `의장 1 + AI 비서 1 + 본부장 11 + 팀장·담당·상담원 39`). 섹션 제목 `일하는 조직 — 하나의 승인선, 아홉 본부와 두 전문 데스크`(데스크톱 2줄 균형 `line break`, 720px 이하에서는 `br` 숨김), 리드는 `50명`·`국가·제도별 실무` 반영. AI 비서 노드 역할도 `9개 본부 · 2 전문 데스크 · 9대 핵심 플랫폼 …`.
- **③ 전문 데스크 카드 2장 신설**(9대 본부 카드 아래, 워커 밴드 위 · `#org-x1` `#org-x2`): 금색 띠 `전문 데스크 2 · 8석` + 같은 승인선 위의 국가·제도 실무 조직 설명. 카드 구성은 본부 카드 톤 유지 — `D1/D2` 번호 · 키커(영문 도메인 대신 `GLOBAL REGULATORY · DAV / BPOM`, `PUBLIC PROCUREMENT · G-PASS / KOTRA`) · 데스크명 · 범위 설명 · **구성원 4명(얼굴 54px · 이름 = 판크 명함 링크 · 직함 · 본부장 배지)** · 좌석 칩(`4석 · 본부장 2 + 담당 2`, `4석 · 담당 4`). 데스크톱 4열 / 768 2열 / 390 1열.
- **구성원·판크 명함 8장**: 김서현 `cmxqrqzu700t4jgl1hxg6jsfx` · 이나경 `cmxqs29wo00ucjgl1oix1bgir` · 최도현 `cmxqs5wta000o9w8xu1c707iz` · 장민석 `cmxqs9rgs001a9w8xwszmdnrk` / 박준영 `cmxqtbje600cl9w8xcltdm3i6` · Nguyen Minh Anh `cmxqtpptk00do9w8xtvdkzebv` · 임채원 `cmxqtxy7f00ei9w8xub54fyc2` · Daniel Miller `cmxqu7ptx00fh9w8xs5o4r1uj`. 얼굴은 판크 프로필 사진(AI 생성)을 224px webp로 변환해 `assets/org/desk-*.webp` 8장으로 추가.
- **④ 범위 원칙 문구 고정**: 규제·인증 데스크는 `공시 준비 상담·문서 점검`, 실제 신청 주체는 현지 수입자·유통사이며 AIDODO는 대신하지 않음. 조달·입찰 데스크는 `공고 탐색·자격·서류·제안서·일정 정리`, 실제 제출·신청 주체는 고객 기업이며 낙찰·선정을 보장하지 않음.
- **⑤ 워커 밴드·각주 정합**: `위 9대 본부·2 전문 데스크 50명은 PPR 판단 인격`, `좌석 52석과 따로 세며`, 각주 `본부장·팀장·담당 50명은 AI 페르소나…`.
- **⑥ 다국어·AI 문서**: `assets/i18n.js`에 2026-12-17 보강 블록 추가(KO·EN·VI·JA·ZH — 제목·리드·띠·통계 라벨·데스크 2장 전체 26키 갱신) · `?v=20261217hub2`로 캐시 버전 갱신. `llms.txt`·`llms-full.txt` 2c/2d 절도 52석·전문 데스크 표·영문 문단 동기화.
- **커밋**: `f03aadf feat(hub): 조직도 52석 최신화 — 9대 본부 42 + 전문 데스크 2·8명 …` · `d7fd223 chore(hub): i18n.js 캐시 버전 갱신(hub2)` → main push · Pages 반영 확인.
- **검증(로컬 8099 · 라이브 `https://aidodo.kr` 양쪽, Playwright 1440×900 · 390×844)**: 콘솔 에러 **0** · 페이지 에러 **0**(API CORS는 localhost 오리진에서만 발생, 라이브 0) · HTTP 4xx/5xx **0** · 가로 넘침 **0px** · 데스크 2장 × 구성원 4명 = **8명 전원 링크·얼굴 로드(224px)** · 통계·띠·각주 수치 일치 · 5개국어(KO·EN·VI·JA·ZH) 제목/띠/데스크명/좌석 정상·넘침 0.
- **스크린샷**: `downloads/aidodo-org-52-1440.png`(조직도 상단 + 신규 데스크 2장), `downloads/aidodo-org-52-390.png`(모바일), `downloads/aidodo-org-52-desks-1440.png`(데스크 확대). QA JSON: `work/live_report.json`·`work/org52_report.json`.

## 2026-12-17 — 🏠 본진 수치·상태·톤 통일 정비 (9대 핵심 플랫폼 + 허브·CS / 공개 데이터 기초 풀 / 상태 배지)

- **요청**: 핸드오프 `🏠 aidodo.kr 본진 수치·상태·톤 통일 정비` — 2026-12-17 라이브 분석의 지적사항 3건 해소.
- **① 플랫폼 개수·도메인 혼재 통일**: 기준을 **9대 핵심 플랫폼(AXC·Cloud·BPO·B2B·PRO·Showcase·KAMF·Pay·GEO) + 대표 허브(aidodo.kr) + 통합 고객센터(cs.aidodo.kr)** 로 고정. 「9개 플랫폼 / 10개 사이트 / 11개 도메인」 혼용을 index.html·i18n.js(5개국어)·FAQ·약관·개인정보·404·용어사전·MCP·카드·디렉터리·b2b 사본·llms.txt/llms-full.txt에서 정리. 히어로 사실 칸 10→**9**(`9대 핵심 플랫폼 · 한 계정`)과 구조 줄(`9대 핵심 플랫폼 + 대표 허브 aidodo.kr + 통합 고객센터 cs.aidodo.kr (도메인 11개 · 플랫폼은 9개)`) 추가. JSON-LD ItemList 11항목(9+허브+CS), 푸터 생태계에 CS 카드 추가, 약관 표에 cs.aidodo.kr 행 추가.
- **② 매장·DB 수치 기준 통일 + 첫 화면 고지**: 히어로 리드 바로 아래 금색 고지 띠 `※ 매장·바이어·기업 수치는 공개 데이터·자체 구축 풀 기준이며, 유료 계약·도입 실적이 아닙니다.` 추가(데스크톱 첫 화면 y≈469px). `#assets`에 「수치 기준 — 무엇을 세는 숫자인가」 박스 신설: **기초 풀 3,184,227 = 국내 소상공인 공개 DB 2,753,778(256개 지자체, 약 275만) + 해외 95개 도시 430,449(약 43만)**, Cloud·KAMF의 275만·43만은 기초 풀의 부분집합, **실시간 보강·적재 매장 DB(상황판 947,835)는 Overture·Google Places 보강 KAMF 점수 테이블 기준으로 기초 풀과 합산하지 않음 — 원본 api.aidodo.kr/v1/public/stats · cloud.aidodo.kr/admin**. 상황판 제목·라벨을 `실시간 보강·적재 매장 DB`로, 국내 칸을 `기초 풀 국내 매장 데이터(275만)`으로 변경.
- **③ 플랫폼별 상태 배지 + 보장 톤 완화**: 목적별 카드 9장·생태계 STEP 01~09 카드·푸터 카드에 상태 배지 — **오픈/상담 가능**(AXC·B2B·GEO) · **표시 정비**(Showcase 화면 프로토타입) · **시범·파일럿**(Cloud·BPO·PRO·KAMF) · **참조 구현**(Pay). 상태 기준 문장과 범례를 카드 안내에 명시. 보장·과장 톤 완화 — eco.lead/loop(「무한 선순환 환류 구조」→「선순환 구조 (설계)」, 「검증된 신용 자산으로 축적됩니다」→「이어지는 설계입니다, 어떤 성과·수익도 보장하지 않습니다」), Pay(「안전 결제·0.5%로 낮추고 안전하게 정산」→ 참조 구현·0.5% 자사 수수료·파트너 실비 별도·실자금 결제는 파트너 계약 후 가동), GEO(「AI 검색에 나오게 합니다」→ 기술 항목 준비도·노출 순위 비보장), PRO(수익 쌓임→무료 체험 기간), KAMF(自動 조율→공개 데이터 기초 풀·2주 파일럿), B2B(연결합니다→연결하도록 돕습니다).
- **커밋**: `ccd7410` (23 files, +630/−271) — `aidodo-lino` main push → GitHub Pages `built` 확인. `sitemap.xml` 홈·/faq/ lastmod 2026-12-17.
- **검증(라이브 Playwright, 5개국어 KO·EN·VI·JA·ZH × 1440·390 = 10회)**: **콘솔 에러 0 · 페이지 에러 0 · 가로 넘침 0px** · JSON-LD 2블록 파싱 ok · 옛 표기(`열 개|10개 사이트|9개 플랫폼|11대 플랫폼`) 히어로·본문 0건 · 배지 9개 언어별 정상 · 상황판 라이브 값 947,835 로드. 하위 페이지(`/faq/`·`/card/`·`/terms.html`·`/404.html`·`/mcp/`·`/directory/`) 1440·390 = 12회 전부 200 · 넘침 0 · 콘솔 에러 0. `i18n.js?v=20261217hub1` 서빙 확인.
- **스크린샷**: `downloads/aidodo-hub-live-1440-top.png` · `-390-top.png` · `-en-1440-top.png` · `-en-390-top.png` · `aidodo-hub-live-{1440,390}-db-basis.png` · `-fly-cards.png` · `-footer.png` · `aidodo-hub-live-en-1440-db-basis.png`. QA JSON: `work/_hubfix/live_out/qa_live.json`, `work/_hubfix/live_out/qa_pages.json`.

## 2026-12-16 (4) — 🪪 `aidodo.kr/card/` 순수 AIDODO 전용 정리 + 판크(PANC) AI 명함 연결

- **요청**: 핸드오프 `🪪 aidodo.kr/card 순수 AIDODO 전용 정리 및 판크 연결` — 명함에서 KRSYS/케이알시스 흔적을 전부 걷어내고 AIDODO 전용으로, 판크 명함(`https://panc.krsys.net/c/cmxq3nh1h008jjgl13l813fgl`)과 연결.
- **명함(`card/index.html`)**: 직함 `AIDODO 의장 (Chairman, AIDODO)` · 연락 `godori@aidodo.kr` · `aidodo.kr/card` · `aidodo.kr`. **제거**: `주식회사 케이알시스` 표기(직함·푸터·JSON-LD `legalName`/`sameAs`), 대표전화 `1544-7668`(명함·연락처 행·담당자 직통 카드·JSON-LD `telephone`), `krsys.net` 링크. 페이지 내 `tel:` 링크 **0건**. `panc-verify` 메타(`PANC-DZYQT5`)는 그대로 유지.
- **판크 연결 3곳**: ① 빠른 실행 2번째 「🪪 판크(PANC) AI 명함」(틸 포인트 · `의장 AI와 바로 대화`) ② 연락처 행 ③ 담당자 연결 패널 최상단 카드(직통 전화 카드를 대체). 히어로·푸터에는 넣지 않아 명함 본문은 AIDODO만 남겼다.
- **빠른 실행**: 3버튼 → 4버튼(AI 전화 · 판크 AI 명함 · AI 채팅 · 이메일), 데스크톱 2열·모바일 1열. **AI 채팅**은 내부 시연 콘솔(`cloud.aidodo.kr/in_call?tenant=krsys`) 대신 고객용 **`cs.aidodo.kr`** 로 교체.
- **플랫폼 밴드**: `AIDODO 9대 플랫폼 + 고객센터` → **`AIDODO 11대 플랫폼`**(대표 허브 `aidodo.kr` 포함 11칩).
- **AI 전화·콜백(`card/card.js`)**: 대화 테넌트 `aidodo`(서버가 400 없이 수락 — 지식팩은 기본 팩으로 폴백). `instructions_extra`(934자, 상한 1200자)를 AIDODO 11개 플랫폼 전용으로 재작성 — 다른 회사명·대표번호·계열사·무인수납기/상하수도 ARS/전자결재 언급 금지, 연락은 `godori@aidodo.kr`+긴급 콜백, 담당자 연결은 24시간 콜백 접수. 인사말·오류 문구에서 `1544-7668` 제거(→ 명함 아래 긴급 콜백 / `godori@aidodo.kr`). **CS 접수(`/v1/in-call/complete`)는 `TICKET_TENANT="krsys"`** — cs-suite 테넌트 목록에 `aidodo`가 없어 접수번호는 기존 원장으로만 발급된다(화면 비노출, 코드 상수 1줄).
- **og-card.jpg 재생성·vCard**: 1200×630 다시 렌더 — `AIDODO 의장 (Chairman, AIDODO)` · `godori@aidodo.kr · aidodo.kr/card` · 하단 `AI 전화 · 판크(PANC) AI 명함 · 긴급 콜백`. `youngdo-lee.vcf` 는 `ORG:AIDODO`·`TEL` 제거·판크 URL 추가.
- **테스트 티켓 정리**: 라이브 검증으로 생긴 `CS-20261216-0019`·`0020`·`0021`(전부 `[웹 AI 통화 시연]` IN_CALL)을 확인 후 **하드 삭제**(`DELETE /v1/cs-suite/api/v1/cs/tickets/<접수번호>?tenant=krsys` — 테스트·샘플 정리용 엔드포인트). krsys CS 원장 11건 → **8건**(실제 문의만 남음).
- **검증(로컬 1440·390)**: 가로 넘침 **0px** · 콘솔 오류 0 · 요청 실패 0 · 화면 텍스트 `krsys`/`1544`/`케이알시스` **0건**(소스에 `krsys` 3건은 판크 명함 URL뿐) · 플랫폼 11 · `tel:` 0.
- **검증(라이브 `https://aidodo.kr/card/`, Pages `built` 후)**: 1440·390 — 가로 넘침 **0px** · 콘솔 오류 0 · 요청 실패 0 · 화면 텍스트 `krsys`/`1544`/`케이알시스` **0건** · `panc-verify=PANC-DZYQT5` 유지 · 판크 링크 3곳 · 플랫폼 11 · `tel:` 0 · `.vcf` 200(ORG `AIDODO`·TEL 없음) · `og-card.jpg` 200(1200×630).
- **기능 검증(라이브·390 자동화)**: AI 전화 시작 → `realtime-session` 200 → `voice-turn` 3회 200 → `complete` 200(요약 표시) → 긴급 콜백 예약 → **접수번호 `CS-20261216-0020` 발급** → 검증 티켓 즉시 삭제(원장 8건 유지). 응답: "AX 진단 얼마예요"→"백사십구 달러·사쪽 맞춤 진단 리포트·영업일 24시간", "전화번호 알려주세요"→"명함에 전화번호 없음, 긴급 콜백 예약으로", "회사가 어디세요"→"AIDODO", "케이알시스 아세요"→"제 자료에 없다, 담당자 확인"(회사명 주장 없음), "무인수납기 견적"→"AIDODO에서 취급하지 않는다".
- **오류 복구 기록**: 1차 푸시(`c41a679`)에서 `CARD_CONTEXT` 배열 마지막 항목의 쉼표 누락으로 `card.js`가 `Unexpected string` 문법 오류로 로드되지 않아 약 5분간 명함의 AI 전화 버튼이 동작하지 않았다 — `987b224`로 수정·재배포 후 `window.__cardAi` 정상·전 기능 재검증 통과(이후 `node --check` 문법 검사 단계 추가).
- **커밋**: `c299717 feat(card): 순수 AIDODO 전용 명함` · `c41a679 fix(card-ai): AX 진단 가격 149달러 명시 + 타사 제품은 AIDODO 미취급` · `987b224 fix(card-ai): 지식맥락 배열 쉼표 누락(문법 오류) 수정` · `6c02c52 chore(card): card.js 캐시 버전 갱신(cardf)` — `index.html`이 `?v=20261216f` 참조.
- **스크린샷**: `work/_card2/local-1440-*` · `local-390-*` · 라이브 `live-*`(같은 폴더), 결과 JSON `work/_card2/qa_local.json` · `qa_live.json`.

## 2026-12-16 (3) — 🪪 판크 명함 웹사이트 인증 메타 (`aidodo.kr/card/`)

- **요청**: 판크 `godori@aidodo.kr` 의 `이영도 · AIDODO 의장` 명함(`cmxq3nh1h008jjgl13l813fgl`) 웹사이트 칸을 `https://aidodo.kr` → `https://aidodo.kr/card/` 로 바꾸면서 판크가 요구한 소유 인증.
- **변경**: `card/index.html` `<head>` 에 `<meta name="panc-verify" content="PANC-DZYQT5">` 1줄 추가(그 외 변경 없음).
- **커밋**: `3195754 chore(card): 판크 웹사이트 인증 메타 추가 (panc-verify PANC-DZYQT5)` → push(main) · Pages `built` · `https://aidodo.kr/card/` 200, 메타 서빙 확인.
- **결과**: 판크 명함 웹사이트 칸 `AIDODO · 인증됨`(owner_code) 로 저장됨.
- **남은 것**: `aidodo.kr/card/` 페이지 본문에는 아직 케이알시스 표기(`주식회사 케이알시스 의장`, `krsys.net` 링크 행, `1544-7668` 대표전화·직통 연결·푸터·vCard·`card.js` 지식팩/오류 문구)가 남아 있다 — 판크 명함은 순수 AIDODO 로 정리됐지만 이 페이지는 별도 정리 필요(전화번호를 빼면 남는 연결 창구는 페이지 내장 AI 전화 + 긴급 콜백).

## 2026-12-16 (2) — 🪪 `aidodo.kr/card/` 이영도 의장 디지털 명함 + 명함 안 AI 전화

- **요청**: 이영도 의장 지시 — "AIDODO 디지털 명함 페이지를 만들고, 명함 화면에서 AI와 바로 통화되게" (핸드오프 `🪪 aidodo.kr/card 이영도 의장 디지털 명함·AI전화 구축`).
- **파일**: `card/index.html` · `card/card.css` · `card/card.js` · `card/qr.svg` · `card/youngdo-lee.vcf` · `card/og-card.jpg` (1200×630) · `sitemap.xml` 에 `/card/` 추가. 그 외 페이지·자산 변경 없음.
- **명함**: 이영도(Youngdo Lee) · AIDODO 의장 / 주식회사 케이알시스 의장 · 슬로건 `AI가 실행하고, 사람이 승인합니다` · 저서 「AI가 일하는 회사」 · `godori@aidodo.kr` · 대표번호 `1544-7668`(개인 휴대폰 미노출) · `aidodo.kr` · `krsys.net`. AIDODO 9대 플랫폼 + CS 10개 칩(axc·cloud·bpo·b2b·kamf·pro·showcase·pay·geo·cs) 모두 실제 링크. QR은 `https://aidodo.kr/card/` 를 담은 **인라인 SVG**(모바일 페인트 보장), `.vcf` 저장·공유 버튼. JSON-LD `Person`+`Organization`, OG/Twitter 카드(`/card/og-card.jpg`).
- **① AI 전화 (페이지 내장)**: `POST /v1/in-call/realtime-session` → (현재 서버는 OpenAI 키 미설정으로 `mode:fallback`) 브라우저 Web Speech 한국어 인식 + `POST /v1/in-call/voice-turn` + 음성합성, AI 말 중 끼어들면 즉시 중단(Barge-in), 마이크가 없거나 조용한 곳은 같은 API로 **입력창 통화**. Realtime 세션이 열리는 환경이면 WebRTC 경로(`oai-events`, server VAD)로 자동 전환. 통화 종료 시 `POST /v1/in-call/complete` → 의도·분류·요약·후속 JSON 표시 + `이 통화 CS로 접수` 버튼(`create_ticket:true`).
- **명함 지식 주입**: 서버 수정 없이 `instructions_extra`(729자, 서버 상한 1200자)로 명함 지식팩을 얹었다 — 회사·의장·9대 플랫폼·연락·"가격 확정은 담당자"·"개인 휴대폰 비노출". 실서버 응답 확인: "AX 진단 비용은 **백사십구 달러**", "KAMF는 매장 예약·안내를 돕는 AI 매니저", "담당자 연결은 평일 9시부터 6시까지".
- **② 담당자 연결 · 긴급 콜백**: `tel:1544-7668` 원클릭 발신 카드 + 이름/연락처/용건/긴급도(보통·긴급) 폼 → `POST /v1/in-call/complete`(`create_ticket:true, force_ticket:true`)로 **cs-suite 실제 티켓 접수** 후 접수번호 표시. 직전 AI 통화 요약이 있으면 함께 첨부.
- **③ AI 채팅**: `https://cloud.aidodo.kr/in_call/?tenant=krsys` 새 창.
- **검증(로컬 6뷰포트: 1440·1280·1024·768·390·360)**: 가로 넘침 **0px**, 콘솔 오류 0, 요청 실패 0, 카드 424/584/354/324px, 10개 플랫폼 링크, QR 96×96.
- **검증(실서버 `https://aidodo.kr/card/`)**: 1440·390 — **가로 넘침 0px · 콘솔 오류 0 · 요청 실패 0**, QR 인라인 SVG 렌더, 10개 플랫폼 링크, `.vcf` 200. 기능: `realtime-session` 200 → `voice-turn` 200(명함 맥락 답변) → `complete` 200(요약: 의도·분류·요약·후속), 콜백 예약 폼 제출 → **접수번호 `CS-20261216-0021` 발급**(검증용 티켓, `card-verify@aidodo.kr`·긴급·"명함 구축 검증(이영도 의장)" — CS 콘솔에서 종결 처리 필요).
- **스크린샷**: `work/_cardqa/final-1440.png` · `final-390.png` · `final-card-390.png` · `final-aicall-390.png` · `final-call-390.png` · `downloads/aidodo-card-*.png`. 결과 JSON `work/_cardqa/qa_final.json`, `qa_live.json`.
- **커밋**: `cae50e3 feat(card): 이영도 의장 디지털 명함 — 명함 화면 AI 전화·담당자 연결·긴급 콜백 (모바일 우선·QR·vCard)` · `c878164 fix(card): QR 인라인 SVG(모바일 페인트 보장)·태블릿 폭·앵커 여백` · `7756daa fix(card-ai): 끼어들기(Barge-in) 중에도 마이크 유지 + AI 목소리 반향 차단(6초 유사도)`.
- **이어서(선택)**: ① 백엔드에 `aidodo` 테넌트·지식팩을 넣으면 명함 맥락을 페이지가 아니라 서버가 들고 간다(지금은 `instructions_extra` 로 주입). ② OpenAI Realtime 키를 넣으면 WebRTC 실시간 통화로 자동 전환. ③ `cloud.aidodo.kr/in_call` 의 `#simulator` 앵커는 실제로 없어 링크를 패널 기본 화면으로 걸었다.

## 2026-12-16 — 📊 「숫자로 보는 AIDODO」 실시간 상황판 (api.aidodo.kr /v1/public/stats · 30초 자동 갱신)

- **요청**: 의장 지시(2026-12-16 13:45) *"Aidodo.kr 상황판에 숫자를 실시간 적용해"*
- **API**: `GET /v1/public/stats` (b2b-aidodo-api `4cc7a0e` v1.44.0 · 공개 · 60초 캐시) — `directory`(국내 2,753,778 · 해외 430,449 = 3,184,227), `databases`(바이어 32,379 · 국내 기업 108,295), `stores`(kamf_place_scores 186,781 = Overture 181,424 + Google 4,461 + 기타 896 · 이메일 175,808 · SNS 180,551), `mining`(mined_leads 누적·오늘), `collect`(캐미-매장-1~5 워커 상태 · 수집 도시 98 · 키워드 52)
- **변경(`index.html` #assets)**: ① 큰 숫자 카드 3장(`#assetStores`·`#assetBuyers`·`#assetCompanies`)과 매장 내역 줄을 API 값으로 교체 ② `#liveBoard` 실시간 상황판 신설 — 수집 매장 DB 186,781(틸 강조) · Overture · Google Places · 이메일 · SNS · 국내 2,753,778 · 발굴 리드(오늘 +N) · 수집 도시 98, 하단 `캐미-매장-1~5` 상태 칩 ③ 갱신 시각 + 「30초 자동 갱신」 배지, 페이지 로드 즉시 1회 + 30초마다(탭 숨김 시 멈춤) + 탭 복귀 시 갱신 ④ 각주를 "실시간 갱신 {시각} · …"으로
- **5개국어(ko·en·vi·ja·zh)**: `assets/i18n.js` 에 `live.*` 34키 + `assets.a1sLive`·`assets.noteLive` 추가(언어별 416키 누락 0, 캐시 `?v=20261216live1`). 워커 이름·권역·상태·도시/키워드 문구가 언어 전환 때 다시 칠해짐(`applyLang` → `window.__paintLive`)
- **검증(라이브 2026-12-16 13:59 +07, `https://aidodo.kr/?lang=…#assets`)**: 5개국어 × 1440·390 = 10회 — **콘솔 에러 0 · 페이지 에러 0 · 가로 넘침 0px** · `/v1/public/stats` 200 · `186,781 / 181,424 / 4,461 / 175,808 / 180,551 / 2,753,778` · 워커 칩 5기 · 한국어 `발굴 리드 47,849 오늘 +44,219`(발굴 진행 중이라 실시간 변동)
- **스크린샷**: `downloads/aidodo-live-stats-1440.png` · `-390.png` (ko, `#liveBoard`) · `work/_liveassets/live-{ko,en,vi,ja,zh}-{1440,390}.png` · 결과 JSON `work/_liveassets/live_qa.json`
- **커밋**: `b071271 feat(hub): 숫자로 보는 AIDODO 실시간 상황판 — api.aidodo.kr/v1/public/stats 30초 자동 갱신 (5개국어)`
- **이어서(다른 저장소)**: `cloud.aidodo.kr/admin/` 통합 대시보드·`#mining` 에 해외 매장 수집 DB 카드(`kr-ax-cloud` `820f082`)

## 2026-12-15 (3) — 조직도 하위 「24시 자동화 워커」 밴드 (캐미 · 보내미 · 비추미 · 이어미 · 셈이)

- **요청**: 이영도 님 — 발굴(12권역)·실행 에이전트 이름을 **도도 패밀리 순우리말**로 확정(2026-12-15 20:30 선택 카드 1번). 조직도에 반영해 라이브 배포.
- **정정(같은 날 20:31 사용자 지적)**: “워커는 PPR하고 틀린 거지.” → 캐미·보내미·비추미·이어미·셈이는 PPR 판단 인격이 아니라 **24시간 자동화 워커(실행 엔진)**. 9대 본부(PPR 인격 42명)와 **층을 분리해 `24시 자동화 워커 (발굴 · 실행 엔진)` 구역**으로 표기.
- **변경**: `index.html` `#organization` 의 본부 카드 9장 아래에 **`#org-workers` 다크 밴드** 신설(각주 위). ① 키커 `24시 자동화 워커 · 발굴 · 실행 엔진` + `16기 · 24시간` 칩 → ② 제목 “판단은 본부가, 24시간 실행은 워커가 맡습니다” → ③ 리드: 본부 42명은 PPR 판단 인격, 워커 16기는 승인선 밖 실행 엔진이며 **좌석이 아니라 프로세스로 셈** → ④ 카드 5장(캐미는 전폭 wide + 12권역 칩, 나머지 4장은 2열) → ⑤ 각주: 16기=발굴12+실행4, 좌석 44석과 별도, 발송·차단·환불은 PPR 인력·의장 승인.
- **에이전트 표기**: 캐미 `KAMI · 12`(발굴 · 동아시아·동남아·남아시아·중동·서유럽·북유럽·남유럽·동유럽·북미·중남미·아프리카·오세아니아) · 보내미 `BONAEMI · 1`(발송 — 영업·바이어·파트너 메일, 회신 수확) · 비추미 `BICHUMI · 1`(진단 — GEO AI 검색·색인·llms.txt) · 이어미 `IEOMI · 1`(매칭 — RFQ→견적→PPR) · 셈이 `SEMI · 1`(정산 — 결제·수수료 집계·이상 감지). 권역 12개 명칭은 `b2b-aidodo-api/src/mining/seed.js` 의 `REGIONS` 라벨과 동일하게 맞췄다.
- **디자인 구분**: 인격 카드(흰 카드·골드 포인트)와 섞이지 않도록 워커 밴드는 **네이비 그라디언트 패널 + 틸 포인트**(`#34D3C0`)와 모노스페이스 코드 칩을 쓴다. 720px 이하에서는 1열, 카드명 16px.
- **5개국어**: `assets/i18n.js` 말미에 `org.wk.*` 27키(KO·EN·VI·JA·ZH 각 27, 누락 0) 추가. 인물 아닌 엔진이므로 이름은 고유명으로 한글 유지 + 로마자 병기(Kaemi·Bonaemi·Bichumi·Ieomi·Semi). `i18n.js` 캐시 버전 `?v=20261215orgw1`.
- **AI 문서**: `llms.txt`·`llms-full.txt` 에 **2d 절 「24시 자동화 워커 — 발굴 · 실행 엔진」** 추가(엔진 5종 표 + 12권역 + 승인 경계, 국·영문). 2c(9대 본부)와 층이 다름을 명시.
- **검증(로컬 Playwright, 1440·390 × 5개국어 10회)**: 콘솔 에러 0 · 페이지 에러 0 · 요청 실패 0(로컬 한정 `api.aidodo.kr` 세션 CORS 1종은 오리진 탓으로 분리) · 가로 넘침 **0px** · `org.wk` 키 누락 0 · 비한국어 한글 잔존 0 · 카드 5 · 권역 칩 12. 밴드 크기 1124×661(ko 1440) · 354×1108(ko 390).
- **검증(실서버 `https://aidodo.kr/`, 같은 10회 — Pages 빌드 `addf3f7` 완료 후)**: 5개국어(KO/EN/VI/JA/ZH) × 1440·390 전부 **콘솔 에러 0건 · 페이지 에러 0건 · 요청 실패 0건 · 가로 넘침 0px**, 언어 드롭다운 전환 정상(밴드 문구·권역 칩이 언어별로 바뀜). 스크린샷 `work/_orgwk/shots/live-{ko,en,vi,ja,zh}-{1440,390}-orgworkers.png`, 결과 JSON `work/_orgwk/shots/qa_wk_live.json` (검증 스크립트 `work/_orgwk/qa_wk.py`).
- **커밋**: `addf3f7 feat(hub): 조직도 하위 「24시 자동화 워커」 밴드 — 캐미 12권역·보내미·비추미·이어미·셈이 (PPR 인격과 층 분리, 5개국어)`.
- **이어서 완료(다른 저장소, 2026-12-15)**: `cloud.aidodo.kr/admin/#agentmap` 에 같은 이름표 밴드(캐미 `KAMI · 12` · 보내미 · 비추미 · 이어미 · 셈이, `GET /v1/admin/divisions/status` 실시간) · 발굴 화면 `캐미 12기 동시 가동`·`캐미-권역 #01` · 영업 실행 `보내미 · BONAEMI 1` 반영(`kr-ax-cloud` 커밋 `eea6763`). API 워커 라벨(`b2b-aidodo-api` mining `name: 캐미-권역`, outreach `보내미`, divisions `WORKER_NAMES`)은 이미 같은 이름으로 동작 중임을 확인)

## 2026-12-15 (2) — 조직도 `#organization` 9대 본부 · 44석 · 본부장 얼굴 반영

- **요청**: godori@aidodo.kr 판크 26장 추가 발행 완료에 맞춰, 대표 허브 조직도를 **9대 본부 42명(본부장 9 + 팀장·상담원 33) + 의장 + AI 비서 = 44석** 체제로 업그레이드.
- **변경**: `index.html` `#organization` 섹션을 전면 교체. ① 상단 통계 띠 **44석 · 9본부 · 42명 · 33명** → ② 의장 이영도(PPR 최종 승인선) → `승인 · 보고` → ③ **AI 비서 오케스트레이터 빅토리아P · 프란시스**(9개 본부 · 10개 사이트) → ④ `9대 본부 · 44석` 띠(의장1+AI1+본부장9+팀장33) → ⑤ **본부 카드 9장** — 본부장 **얼굴 사진(원형 104px)**·번호·소속 사이트·본부명·이름(판크 명함 링크)·직함·연차·`판크 명함 ↗`·설명·**팀별 인원 칩(이름 + 연차, 팀장 23명은 공개 명함 링크)**·좌석 칩(`11석 · 본부장 1 + 팀장·상담원 10`).
- **얼굴 사진**: `downloads/panc-avatar-*.png`(1254×1254) 9장을 얼굴 중심 1:1 크롭 → 400×400 **WebP q84** 로 `assets/org/{godohui,yujinseo,chasubin,baeeunyeong,munseoa,songchaewon,choeyujin,jeonghayeong,gangsuyeon}.webp` 저장(9장 합계 약 100KB, lazy 미적용·`decoding=async`).
- **레이아웃**: 본부 1~4(팀 2~3개)는 설명 아래 팀 박스 가로 배치, 팀 1개인 본부 5~9는 `org-div--oneteam`(데스크톱 2열: 설명 좌 / 팀 박스 우)로 빈 공간 정리. 720px 이하에서는 1열 스택, 얼굴 74px, `판크 명함` 칩 숨김(이름 링크로 대체).
- **5개국어**: `assets/i18n.js` 의 `org.*` 블록을 5개 언어 전부 재작성(62키 × KO·EN·VI·JA·ZH, 섹션 내 키 누락 0). 본부명·설명·팀 이름·좌석 표기·각주 5개 언어, 인물 이름은 고유명이라 공통 한글, 연차 칩은 `data-yr` + `org.yrs`(`25년 차`/`25 yrs`/`25 năm`/`25年目`/`25 年`).
- **각주(구분 표기)**: “본부장·팀장 42명은 AI 페르소나이며 얼굴 사진도 AI로 생성한 가상 인물. 법적 대표자는 의장 이영도(작가 리노)” — 5개 언어.
- **AI 문서**: `llms.txt`·`llms-full.txt` 2c 절을 9대 본부 표(사이트 9개 분리: pay·pro·showcase 독립 본부) + 본부별 팀·인원 표 + 본부장 9명 공개 판크 URL 로 교체. `sitemap.xml` 홈 `lastmod` 2026-12-15.
- **검증(로컬 Playwright, 1440·1024·768·390 × 5개국어 20회)**: 가로 넘침 **0px**(doc scrollWidth = clientWidth), 섹션 밖으로 나간 요소 0, 콘솔 에러 0(localhost 한정 `api.aidodo.kr` CORS 1종 제외), 얼굴 9장 전부 로드(naturalWidth 400), 본부 카드 9 · 팀 칩 33 · 판크 명함 링크 9. 실서버 검증은 아래 푸시 후 별도 기록.
- **검증(실서버 `https://aidodo.kr/`, 같은 20회)**: 가로 넘침 0px, 키 누락 0, 얼굴 9장 로드, **콘솔 에러 0건 · 요청 실패 0건**, 언어 드롭다운 전환·연차 칩 단위(`25년 차`/`25 yrs`/`25 năm`/`25年目`/`25 年`) 정상. 스크린샷: `work/_org9/shots/live-ko-1440-org.png`·`live-ko-390-org.png`.
- **커밋**: `3280cb6 feat(hub): 조직도 9대 본부·44석 업그레이드 — 본부장 9명 얼굴 사진·팀 33명·5개국어` · `0102563 chore(hub): i18n.js 캐시 버전 갱신(org9)`.
- **남은 일**: 판크 미기록 상담원 10명(김도윤·한서연·서지연·박현우·최민준·강지혜·이수진·정태우·윤미래·오성진)의 카드 ID가 계정 `/cards` 에만 있어 조직도에서 링크 없이 이름·연차만 표기 — ID를 받으면 같은 칩에 링크만 걸으면 된다.
- **주의**: 케이알시스 내부 자료(`kr-ai-sales`·`kr-ai-edc`·`krsys-sales-harness`)는 포함하지 않았다.

## 2026-12-15 — 전체 조직도 섹션 `#organization` 신설 (6대 본부)

- **요청**: 이영도 님 — “우리도 AI 도도에 … 조직도 그려 놔.” (확정된 편제 그대로 반영)
- **변경**: 허브 `index.html` 의 「생태계 · 플랫폼」(`#ecosystem`) 바로 뒤에 **조직도 섹션**을 넣었다. 위에서부터 ① 의장 · 최고 의사결정 **이영도**(법률 · 자금 · 핵심 계약 · `PPR 최종 승인선`) → 점선 연결 `승인 · 보고` → ② **AI 총괄 오케스트레이터 빅토리아P**(11개 플랫폼 · 영업 · 개발 · 일정 총괄) → `6대 본부` 띠 → 본부 카드 6장(BPO·B2B·AXC·Cloud·KAMF·GEO·CS, 각기 사이트 링크·본부장·연차·역할 한 줄) → **① 본부 상세 11명 체제**(고도희 + EDC·특수 위탁 2명 · 인바운드 CS 4명 · 아웃바운드·B2B 4명) → 각주(본부장 6인 전원 21~27년 차 여성 베테랑, 최종 승인은 의장).
- **5개국어**: `assets/i18n.js` 에 `org.*` 37키 × KO·EN·VI·JA·ZH 추가(키 누락 0). 경력 연차 칩은 `data-yr` + `org.yrs` 서식으로 언어별 표기(`25년 차` / `25 yrs` / `25 năm` / `25年目` / `25 年`), 이름(고도희·유진서·차수빈·배은영·문서아·송채원·김도윤…)은 인물 고유명이라 공통 한글 표기.
- **내비**: 상단·푸터 「바로가기」에 `#organization` 링크 추가. 베트남어·일본어는 데스크톱(≥1121px) 상단 메뉴 폭이 넘치므로 `nav.org` 를 숨기고 모바일 메뉴·푸터에만 남겼다(기존 `nav.insights` 와 같은 규칙).
- **AI 문서**: `llms.txt`·`llms-full.txt` 에 **2c 조직 절**(의장·AI 총괄 표 + 6대 본부 표 + 본부 1의 3팀) 추가, 갱신일 2026-12-15.
- **검증(실서버)**: `https://aidodo.kr/#organization` 1440·390 × KO·EN·VI·JA·ZH — 키 누락 0, **콘솔 에러 0건**, 요청 실패 0건, 가로 넘침 0px(`scrollWidth == clientWidth`), 카드 겹침 0, 언어 드롭다운 실시간 전환·연차 칩 단위 전환·내비 클릭 앵커(상단 84px)·`#organization` 직접 접속 정상.
- **남은 일(이번에 건드리지 않음)**: 베트남어 데스크톱 상단 메뉴는 이전부터 항목이 언어 선택기 위로 넘친다(1440px 에서 마지막 항목 우측 1015px > 언어 선택기 좌측 914px). 조직도 메뉴를 숨겨 예전 상태로 되돌려 두었고, 근본 수정은 베트남어 메뉴 라벨 축약이 필요하다.
- **커밋**: `c3c213d feat(hub): aidodo.kr 전체 조직도 섹션 — 의장·AI 총괄·6대 본부`.

## 2026-12-13 (2) — 생태계 플로우·플랫폼 지도 두 섹션을 STEP 01~09 카드 한 벌로 통합

- **요청**: 이영도 님 — “AI 생태계 선순환 플로우에 9개가 나열돼 있고, 밑으로 가면 AI 플랫폼 지도가 또 있는데, 두 가지 중에 한 가지만 있으면 되니 필요한 걸 섞어서 하나로 합쳐줘.”
- **변경**: `#ecosystem`·`#platforms` 가 각각 9개 카드를 두 번 나열하던 것을 **한 섹션(`#ecosystem`)** 으로 합쳤다. 상단은 원형 플라이휠 SVG + 4대 단계 요약 그대로, 하단은 **STEP 01~09 카드 한 벌(3×3)** — 카드마다 `STEP`·상태 배지(라이브/베타/파일럿)·태그·플랫폼 이름·순환 동작 한 줄·환류 설명·**누구에게·규모·가격**·도메인·`사이트 열기 ↗`·다음 단계 힌트를 함께 담았다. `#platforms` 는 같은 섹션의 **앵커 별칭**으로 남겨 기존 링크·404·외부 링크가 그대로 작동한다.
- **정리**: 상단 내비·푸터 메뉴의 `생태계 플로우` + `플랫폼 10` → **`생태계 · 플랫폼` 하나**. 카드형 플랫폼 지도 전용 CSS(`.plat-*`, `.badge`) 삭제, 낡은 `플랫폼 8` 표기를 `9`(대표 허브 포함 열 개 사이트)로, `ItemList(8)` 문구를 `ItemList(10)`으로 바로잡음. `404.html` 메뉴 링크도 `#ecosystem` 으로.
- **5개국어**: `assets/i18n.js` 3차 보강(IIFE)으로 `nav.ecosystem`·`eco.eyebrow/title/lead`·`eco.grid.note`·`eco.scale`·`eco.s1~9.scale` 41키를 KO·EN·VI·JA·ZH 에 추가(키 누락 0 검증). `llms.txt` 2절 머리말에 홈이 통합 섹션 `#ecosystem` 하나로 실린다는 안내 추가.
- **모바일 수정**: 메타 라벨(`누구에게`/`규모 · 가격`)을 74px 고정 열 + `nowrap` 으로 바꿔 라벨이 `Scal e · price` 로 쪼개지던 문제를 고치고, 일본어·중국어는 띄어쓰기가 없어 `keep-all` 로 줄이 바뀌지 않던 카드·환류 박스 문장에 글자 단위 줄바꿈을 허용(JA 390px 가로 넘침 521px → 390px).
- **검증(실서버)**: `https://aidodo.kr/` 1440·390 × KO·EN·VI·JA·ZH — 카드 9장·구 카드 0장, **콘솔 에러 0건**, 가로 넘침 **0px**(doc scrollWidth = clientWidth), `#platforms` 앵커·내비 클릭·5개국어 전환 정상, `llms.txt` 반영 확인.
- **같은 이름 정리(다른 저장소)**: `b2b-aidodo`(81곳)·`pro-aidodo`(14곳)의 `KR AX Cloud` → `AX Cloud`(본문·영문·생성 스크립트·5개국어 사전 키). `outsourcing-aidodo` 는 이미 `AX Cloud`. 별도 커밋·푸시.

## 2026-12-13 — 대표 허브 전면 개편 + AXC 전용 도메인(axc.aidodo.kr) 분리

- **구조 변경**: `aidodo.kr` 은 여덟 플랫폼을 잇는 **글로벌 대표 허브**로 전면 교체. 기존 리노 AX 진단 사이트(구 루트)는 `axc.aidodo.kr`(저장소 `bitcard1-art/axc-aidodo`, CNAME `axc.aidodo.kr`)로 분리해 그대로 보존·배포했다.
- **허브 첫 화면**: 슬로건 **“AI가 일하고, 사람이 결정합니다.” / “AI Works. You Decide.”**, 목적 검색창(5개국어 키워드 매칭) + **목적별 8개 카드**(① AXC → `https://axc.aidodo.kr`, ② Cloud, ③ BPO, ④ B2B, ⑤ PRO, ⑥ Showcase, ⑦ KAMF, ⑧ Pay).
- **본문**: 여섯 가지 약속(개인·전문가·소상공인·기업·무역·결제), 기반 기술 4종(PANC·PPR·Pickle·TRACE), 실측 자산(매장 2,967,607 · 바이어 32,379 · 기업 108,358 · 7 업종 · 6 업무 · 특허 2), 플랫폼 지도 8장(역할·대상·현재 상태), AXC 상품 안내(₩0/$149/40·80만/150만), AI 비서용 인프라(llms.txt·MCP·sitemap·JSON-LD).
- **5개국어**: 상단 KO·EN·VI·JA·ZH 선택기 + 모바일 메뉴 안 언어 행. 문구는 `assets/i18n.js`(약 170키 × 5언어), 선택은 `?lang=` 과 localStorage에 유지. `link[hreflang]` 5종 + x-default.
- **기존 링크 보존**: `/pro/`·`/intake/`·`/en/`·`/axc/` 는 `axc.aidodo.kr` 의 같은 경로로 **meta refresh + JS 이동**(쿼리·해시 유지). 예전 홈의 해시(`#check`·`#sample`·`#pricing`·`#cases`·`#run`·`#books`·`#documents`·`#terms`·`#faq`)는 허브 스크립트가 `axc.aidodo.kr` 의 같은 절로 넘긴다. `/directory/`·`/b2b/` 는 이 사이트에 유지.
- **AI 인프라 갱신**: `llms.txt`(허브 라우팅·8플랫폼·실측 데이터·가격·링크 호환)와 `llms-full.txt`(상세·FAQ·계정/API) 전면 재작성, `sitemap.xml`(허브·directory·b2b 7업종·mcp·약관), `robots.txt`(axc sitemap 추가), JSON-LD(`Organization` + 8개 `Service` ItemList), 404 페이지를 8플랫폼 기준으로 교체.
- **검증**: 로컬 Playwright 1440·1024·390·320 — 가로 넘침 0px(문서·헤더), 카드 8·플랫폼 8, 5개국어 h1 전환 정상, 검색 매칭(해외판매→b2b, AI직원→cloud, 가게홍보→kamf) 정상. 콘솔 에러는 로컬 한정 `api.aidodo.kr` CORS 1종(운영 도메인에서는 허용).
- **AXC 사이트 검증**: `https://axc.aidodo.kr/` 200 · HTTPS 인증서 발급 · canonical/OG/sitemap 모두 axc 기준, `/pro/`·`/intake/`·`/en/` 200.
- **API CORS**: `b2b-aidodo-api` `src/config.js` 의 `ALWAYS_ALLOWED` 에 `https://axc.aidodo.kr`·`https://www.axc.aidodo.kr` 추가(+ CORS 테스트 2종), 테스트 378건 통과 후 `main` 푸시 → Render 자동 배포. 프리플라이트 204·세션 probe 200 모두 `access-control-allow-origin: https://axc.aidodo.kr` 확인. axc 사이트 `/intake/` 접수·통합 로그인 위젯이 정상 동작.
- **남은 일**: 서버 접수 메일 설정(`b2b-aidodo-api` 의 `MAIL_TO`/`MAIL_REPLY_TO`)이 아직 대표 개인 메일 — 공개 주소만 `ydlee@krsys.net`.

## 2026-12-13 — QA 수정: 본진 정체성·8개 사이트 지도·동의/회신 기준·404

- **본진 정체성**: 첫 화면 eyebrow·리드를 "AIDODO 본진 · 작가 리노(Lino)의 AX 경영진단", "aidodo.kr은 AIDODO 8개 사이트의 관문"으로 고치고, 주 CTA를 **무료 자가진단 1분**(`#check`)으로 모음(보조: 진단서 견본, 텍스트 링크: /intake/ 12분).
- **8개 사이트 지도**: 본문 "6대 플랫폼" 표현을 전부 **AIDODO 8개 사이트(본진·Cloud·B2B·BPO·Pay·PRO·KAMF·Showcase)** 로 통일. `#run` 의 플랫폼 카드를 6장 → **8장**(진단 1 + 실행 4 + 접점 2 + 기록 1)으로 늘리고 각 카드에 **대상**과 **지금 상태**(PRO 실제 1명·Showcase 로컬 데모)를 적어 역할이 겹치지 않게 분리. 푸터 생태계 카드 8장의 역할 문구도 같은 기준으로 교체. `llms.txt`·`llms-full.txt`·JSON-LD·og/twitter 메타 동기화.
- **동의·회신 기준**: `/intake/`·`/pro/` 에 개인정보 수집·이용 동의(수집 항목·목적·보유·거부권)와 **영업일 24시간 내 회신**(주말·공휴일 제외)·`ydlee@krsys.net` 안내를 넣고, 접수 성공 문구에 **접수 번호**를 표시. `/intake/` 요약 화면은 "서버로 전송되는 것은 없습니다" 문구를 서버 접수 중심으로 고침. `/intake/` 2·3단계 선택 시 `/pro/` 신청서로 이어지는 안내 추가.
- **메일 단일화**: aidodo.kr(허브·pro·intake·en/intake·mcp·llms)의 대표 개인 메일 → `ydlee@krsys.net`. 전화 표기는 `02-1544-7668` 로 통일.
- **로그인 라벨**: 헤더에 정적 "로그인" 폴백(`data-aidodo-fallback`)을 두고, 공통 위젯이 open shadow root 안에 430px 이하에서도 라벨을 유지하는 규칙 1개를 덧붙임(본진·pro·intake·404).
- **404**: 브랜드 `404.html` 신설 — 홈·무료 자가진단·/intake/·/pro/·견본·가격·8개 사이트 지도·개인정보처리방침 링크, 사업자 정보·계정/개인정보 문의 경로.
- **푸터**: 계정·개인정보 문의 경로(`/account/` 접수 내역·로그인 세션, ydlee@krsys.net, 02-1544-7668, 영업일 24시간 내 회신) 추가.
- 검증: 1440×900·390×844 로 `/`·`/pro/`·`/intake/`·`/privacy.html`·`/terms.html`·`/404.html` 가로 넘침 0px, 콘솔 에러 0(로컬은 api CORS 제외), `/privacy.html`·`/terms.html` 200.
- 남은 일: 서버 접수 메일 설정(`b2b-aidodo-api` 의 `MAIL_TO`/`MAIL_REPLY_TO`)이 아직 대표 개인 메일 — 공개 주소만 바뀌었으므로 서버 설정도 `ydlee@krsys.net` 로 맞춰야 회신이 같은 주소로 돌아온다.

## 2026-12-12 — /intake 12분 진단 설문 서버 접수

- 요약 화면에 **「진단 의뢰 접수하기」** 버튼 추가: 개인정보·비밀유지 동의 체크와 이메일 형식을 확인한 뒤 요약본을 `POST https://api.aidodo.kr/api/rfq` 로 전송(`credentials:'include'`, `site:'aidodo'`, `vertical:'AX 진단 (aidodo.kr/intake)'`).
- 로그인 회원이면 `member_id` 로 귀속되어 `cloud.aidodo.kr/account/?tab=inquiries` 「내 접수 내역」에 표시. 성공 문구는 서버 응답의 확인 메일 발송 여부를 반영한다.
- 공통 위젯 `?v=20261212w2`(허브·intake·mcp·b2b·pro·directory·en), `privacy.html` 개정.
- 검증: 로컬 하네스 POST 201·저장 확인(메일 미설정 경고), 실서버 접수 201. 1440·390 콘솔 에러 0·가로 넘침 0.

## 2026-12-13 — AI 고객센터 임베드 챗봇 (cs.aidodo.kr)

- `index.html` 끝에 한 줄: `<script src="https://cs.aidodo.kr/widget.js" data-site="aidodo" defer></script>` — 우측 하단 「AI 상담」 → 도리(Dori) 창구 · 고도리(01, AIDODO 영업대표) 인사 → 상담 접수·전체 화면(`https://cs.aidodo.kr/?site=aidodo`).
- 라이브 검증(Playwright 1440×900 · 390×844): 위젯 노출·전담 에이전트 인사말·콘솔 에러 0·페이지 오류 0·가로 넘침 0px(`scrollWidth == innerWidth`).
- 스크린샷: `work/cs-aidodo/.qa/embed8/aidodo-*.png`

## 2026-12-20 — 제12본부 Job · 제13본부 HR · 제11본부 QA 워커 신설 (65석 · 13+2 · 63명)

- **조직도(`#organization`)**: 제12본부 글로벌 고용·체류(Job) 본부(윤지호 본부장 · 이다은 국가별 비자·체류 사례 큐레이션 매니저 · 정민재 1단계 안전·컴플라이언스·리뷰 운영 매니저, 3석 · job.aidodo.kr), 제13본부 인사·조직관리(HR) 본부(한지원 인사담당 임원·CHRO, 1석) 신설. 제11본부 AI 플랫폼·개발·인프라에 상시 QA·로그인 검수 워커 검수미(21년 차) 추가(4석→5석).
- **수치 동기화(5개국어)**: 총 좌석 60→**65** · 본부+데스크 11+2→**13+2** · AI 실행 인력 58→**63** · 팀장·담당·상담원 45→**48** · 본부장·데스크장 13→**15**. `assets/i18n.js` 말미 오버라이드(`?v=20261220d13`), `llms.txt`·`llms-full.txt` §2c·§2d 동기화.
- **고도희 총괄(d1) 직무**: 「AIDODO 전체 AI 도구 체계 통합 설명 및 안내」를 `org.d1.d`에 반영(5개국어).
- **신규 인물**: 프로필 사진 `assets/org/{yoonjiho,leedaeun,jungminjae,hanjiwon,geomsumi}.webp`(400×400), 판크 명함(윤지호 `cmxvsve8q0gahiuvestz28ykp` · 이다은 `cmxvsvl8x0gbdiuve1wcwgnma` · 정민재 `cmxvsvss10gc6iuvejktgg9vo` · 한지원 `cmxvsvzsh0gd0iuvemfa2ynna` · 검수미 `cmxvsw74c0gduiuvewat2k8i7`).

## 2026-12-23 — 글로벌 파트너 모집 요강 신설 (aidodo.kr/partners/)

- `partners/index.html` 신설 — 정본 `work/agents/shared/global-partner-blueprint-50-20261223.md` 기반. 50개국·1차 확정 5개국(KR·JP·VN·TW·ID) 모집 거점 도시, 3대 트랙(B2B+Trade · BPO+Cloud · KAMF 캡틴/상권 크루 2층 구조)과 트랙별 "가장 중요한 일", 성과 연동 수익 배분표(고정비 0원), 1년 계약·윈윈 보호 원칙, Level 1~3 성장 사다리, 합류 4단계(상세 접수 → ①1차 면접: PANC AI 명함 사전 인터뷰 → ②2차 화상 인터뷰 → 온라인 기본 교육·30일 파일럿 → 정식 1년 계약), 나라별 순회 현장 설명회(로드맵 순서만, 일정 미확정), 핵심 제품 7종 라이브 링크(GEO·Pay 앞뒤 두 기둥 포함), 예상 수익 계산기, 수익 Q&A, 법률·계약 유의사항, 50개국 드롭다운 상세 접수 폼.
- 다국어: `assets/partners-i18n.js`(5개국어 385키 + 50개국 이름), 비한국어 화면 한글 잔존 0자(Playwright 스캔 390/1440), `html[lang=ja/zh]`는 word-break:normal 보정.
- 접수: `POST https://api.aidodo.kr/v1/cs/consultations`(site=aidodo, category=도입 의향, agent_id=manager) 실제 DB 저장 + 접수번호(CS-YYYYMMDD-XXXX). 실패 시 가짜 완료 없이 요약·복사·mailto(godori@aidodo.kr) fallback. 허니팟 필드 포함.
- 메뉴 연결: 홈 상단 `#navLinks`·☰ 서랍 `#hubRail`·푸터, `/org/` 서랍에 `/partners/` 추가. `assets/i18n.js` 말미에 nav.partners·rail.partners·foot.link.partners(5개국어) 추가, `index.html` i18n.js 버전 `?v=20261223ptn`. sitemap.xml·llms.txt 반영. sw.js 없음.
- 라이브 검증: https://aidodo.kr/partners/ HTTP 200 · 5개국어 390/1440 콘솔 오류 0 · 가로 넘침 0px · 계산기·폼 검증·서랍 동작 · 실서버 접수 201(접수번호 발급 확인).

## 2026-12-23 — /partners/ 1·2·3년 차 현실 수익 로드맵(소형 vs 중형) + 교차 소개 30%

- `partners/index.html` 수익 계산기(`#calc`) 바로 아래 `#roadmap` 섹션 신설 — 복합 캡틴형 1팀 기준 1·2·3년 차 연 수익(월 평균)을 **보수형(소형)**·**중형 체급** 두 열로 비교하는 표(연차·KAMF 매장 / 보수형·소형 B2B $5만·BPO 월 200만 / 중형 체급 B2B $20만·BPO 월 500만), 계산 기준 각주, 「역할 분리 + 교차 소개 30%」 강조 카드(개인 크루 단독 월 29만→65만→109만 원 · 교차 소개 보수 30%), 차분한 붉은 포인트 유의 문구(legal-box 톤).
  - 확정 수치(환율 1,350원, 예시 시뮬레이션): 1년 차 소형 연 2,463만(월 205만)·중형 연 5,973만(월 498만) / 2년 차 소형 연 6,158만(월 513만)·중형 연 1억 3,470만(월 1,122만) / 3년 차 소형 연 1억 1,258만(월 938만)·중형 연 2억 3,790만(월 1,982만). AIDODO 본사 몫 수치는 공개 표에서 제외.
- 반응형: ≤640px에서는 표를 연차별 카드(소형·중형 2열)로 재배치, 641px 이상은 3열 표 유지.
- 다국어: `assets/partners-i18n.js`에 `ptn.rm.*` 46키 × 5개국어(ko/en/vi/ja/zh) 추가(총 437키/언어), 캐시버스터 `partners-i18n.js?v=20261223b`.
- 검증(로컬·라이브 Playwright): 5개국어 × 390/1440 가로 넘침 0px · 콘솔/페이지 오류 0 · 비한국어 한글 잔존 0자 · 폭 360/390/414/640/641/768/900/1024/1440 스윕 이상 없음 · 기존 계산기·드로어·폼 검증 회귀 없음. 라이브 https://aidodo.kr/partners/ HTTP 200 · 스크린샷 `downloads/aidodo-partners-roadmap-390.png`.

## 2026-12-23 — /partners/ GEO·PRO·AXC 입구 상품 수수료 원칙 + 본사(AIDODO AI) 4단계 지원 블록 (5개국어)

- **요청(의장 2026-12-23 확정)**: ① GEO 유료화 시 배분 예정 · PRO·AXC는 BPO+Cloud 트랙 입구 상품 포함(PRO는 "올려놓고 자고 있을 때 팔리는 플랫폼" 톤 · 지인 초대 자동 배분·1단계 직접 추천 보너스/다단계 아님 · 기업 대표엔 가벼운 AX 진단 입구) ② 본사가 먼저 해 드리는 4단계 지원(데이터 채굴·확보 / 24시간 AI 1차 영업·응대 / 담당 권역 연결·서포트 / 입금 확인 후 투명 정산).
- **커밋 `4e84249`(GEO·PRO·AXC) + `8e5904d`(본사 4단계 지원)** → origin/main push → GitHub Pages 반영.
  - **`partners/index.html` `#share` 하단 `.edge` 블록 신설**: GEO 카드(현재 무료 입구 · 유료화 시 소개 15~20% / 직접 관리 25% · 단가 확정 후 적용 · geo.aidodo.kr) + PRO·AXC 카드(BPO+Cloud 트랙 입구 상품 자동 포함 · 지인 전문가·작가 PRO 초대 자동 배분 / 기업 대표엔 가벼운 AX 진단 입구 → 단발 소개 30%(1회) + BPO·Cloud 전환 시 12개월 20~40% 반복 · "1단계 직접 추천 보너스(다단계 아님·2단계 이상 없음) — 지인/AI 페르소나 수익 미차감, AIDODO 플랫폼 몫 안에서 지급" · "안 팔면 그만" 톤) + 차분한 붉은 포인트 유의(legal-box: 예정치·수익 보장 아님·입금 확인·법률 검토 후 단계 적용). 본문 5개국어 링크 geo/pro/axc.
  - **`#support` 섹션 신설(철학 섹션 뒤 · `.ptn-sec--hq` 그라데이션)**: `"아, 본사에서 어느 정도는 해 주는구나" — 본사(AIDODO AI)가 먼저 해 드리는 4단계 지원` — ① 데이터 채굴·확보(이미 가동 중) 1차 5개국 실측 192만+ 매장 · 104만+ 리드 · 50만+ 이메일 · 150만+ SNS(매일 확장) ② 24시간 AI 1차 영업·응대(다국어 메일 초안·발송 준비·문의 접수·가견적 초안·GEO 노출, AI 팀 276명) ③ 담당 권역 연결 & 파트너 서포트(직접 영업 건은 직접 클로징 50% 등 더 높은 몫) ④ 입금 확인 후 투명 정산(Pay 비수탁 허브 · 수익 보장 아님) + 정직 고지("아무것도 하지 않아도 수익이 생긴다는 뜻은 아닙니다").
  - **문구 보강**: `ptn.prod.geo.p`(현재 무료·유료화 시 파트너 배분 예정) · `ptn.prod.show.p`(PRO에 지인 전문가·작가 초대·자동 배분) · `ptn.tr.t2.p/m`(BPO에 AX Cloud·PRO·AXC 입구 상품 포함 · 단발 AX 진단 소개 30%(1회)).
  - **다국어**: `assets/partners-i18n.js`에 `ptn.edge.*` 16키 + `ptn.hq.*` 20키 × 5개국어(ko/en/vi/ja/zh) 추가(총 473키/언어), 캐시버스터 `partners-i18n.js?v=20261223c`.
- **검증(로컬·라이브 Playwright, 5개국어 × 1440·390 = 10회)**: HTTP 200 · 가로 넘침 0px · 콘솔/페이지/요청 오류 0 · 비한국어 한글 잔존 0자 · `#edge`(카드 2 · geo/pro/axc 링크 · 15~20%/25%/30%/20~40%)·`#support`(4단계 · 지표 4) 렌더 · 미번역 키 0. 스크린샷 `downloads/partners-edge-live-{lang}-{1440,390}.png` · `downloads/partners-hq-live-{lang}-{1440,390}.png`.

## 2026-12-23 — /partners/ 지역별 실측 데이터 클릭형 조회기 (1차 5개국 · 국가·도시 2단 선택기 · 5개국어)

- **`partners/index.html` `#countries` 업그레이드**: 정적 거점 카드 5장을 클릭형 「지역별 실제 데이터 채굴 현황」 조회기로 교체.
  - 상단 1줄 안내(5개국어): "전 세계 50개국 데이터 채굴 시스템이 24시간 순환 가동 중입니다. 아래에서 국가·도시를 눌러 현재까지의 실측 현황을 확인하세요. (기준일: 2026-12-23)".
  - 1단 국가 탭 5개(KR·JP·VN·TW·ID) + 선택 국가 총계 카드(수집 매장 · 발굴 리드 · 매장 이메일 · 매장 SNS · 보강 완료 · 글로벌 SME · KOTRA 바이어), 2단 거점 도시 칩(1단계/2단계 구분) → 클릭 즉시 도시별 실측 상세 표시.
  - 정직 표기: KR 별도 `kr_companies` 3,822,435 · KAMF 국내 매장 디렉토리 2,753,778(256개 시군구) + 도시별 로컬 매장(서울 552,422 · 부산 157,296 · 인천 136,379 등), KR 도시별 발굴 리드는 `집계 중`(timeout, 추정 금지), 매장 0 도시(하이퐁·껀터·빈즈엉·동나이·고베·센다이 등)는 `리드 보유 · 매장 추가 수집 예정`, 2단계 도시 이메일·SNS·보강은 `미측정`, 냐짱 외곽·나트랑 NT 각주.
  - 데이터 정본: `.tmp/factsheet/{measure5,jp_contact,mined_city_fixed,t1_contact,db-stats}.json` + `primary4-db-measure-20261222.json` → `window.AIDODO_PTN_REGION_DATA`(90개 도시 5개국어 명칭)로 `assets/partners-i18n.js`에 수록. `ptn.ct.*` 36키 + `ptn.hq.s1.p/link` 5개국어 반영(언어별 473→511키), 캐시버스터 `partners-i18n.js?v=20261223d`.
  - `#support` ①번 카드 문구 정돈 + `[지역별 실측 보기 ↓]` 버튼(`.hq-link` → `#countries`).
- **커밋 `a409ff9`** → origin/main push → GitHub Pages 반영. 라이브 HTTP 200.
- **검증(로컬·라이브 Playwright, 5개국어 × 390/1440 = 10회)**: 가로 넘침 0px · 콘솔/페이지/HTTP 오류 0 · 비한국어 한글 잔존 0자 · 클릭 동작(KR→서울 6,282/552,422/847,523 · VN→호치민 146,761/30,203/80,787/144,168/5,615 · VN→하이퐁 '리드 보유 · 매장 추가 수집 예정'+3,796 · JP→도쿄 55,524/40,122/52,567/54,586/6,794) 확인. 폭 320~1440 스윕에서 #countries 넘침 0. 스크린샷 `downloads/partners-city-data-390.png` · `downloads/partners-city-data-full-390.png` · `downloads/partners-city-data-1440.png` · `downloads/partners-city-data-vn-hcmc-390.png` · 라이브 QA JSON `downloads/partners-city-data-live-qa.json`.

## 2026-12-23 — /partners/ 창립 파트너(Founding Partner) 4대 성장 혜택 섹션(#founding) 신설 (5개국어 · 정본 blueprint §10)

- **요청(핸드오프)**: 「창립 파트너(Founding Partner) 4대 성장 혜택 & 공통 가치관」 섹션을 `https://aidodo.kr/partners/`에 5개국어(KO·EN·JA·VI·ZH) 동시 반영. 정본 `work/agents/shared/global-partner-blueprint-50-20261223.md` §10.
- **커밋 `762e384`** → origin/main push → GitHub Pages 반영(라이브 200 · `partners-i18n.js?v=20261223e`).
  - **`partners/index.html` `#founding` 신설(`#support` 바로 아래 · `.ptn-sec--fnd` 소프트→화이트 그라데이션)**: 헤드 인용문 “AI도도가 크면 여러분도 더 커집니다. 우리는 같은 가치관으로, 늘 힘들고 어렵고 불편한 고객들을 위해 함께 일하는 동반자입니다.” + 4대 혜택 카드 ① 창립 파트너 공식 배지(Founding Partner) ② 본사 유입 리드·문의 우선 배정 ③ 새 사업·기능·정책 선행 공유 & 우선권 ④ 성장 보너스·스톡옵션 풀 검토 자격 + 법률 유의 한 줄(`.legal-box.legal-box--fnd` 흰 배경 · 좌측 3px #9F1239 선): 「지분·스톡옵션·추가 성장 보상은 법인 설립, 법률 검토 및 개별 서면 계약 후 확정하며, 현재 단계에서 확정 약정이나 수익 보장으로 표시하지 않습니다.」.
  - **스타일**: `.ptn-sec--fnd` · `.fnd-quote`(네이비 카드 · 골드 라인) · `.fnd-grid` 2열(모바일 1열 ≤980px) · `.fnd-card`/`.fnd-no` · `.legal-box--fnd`. 모바일(≤640px) 여백 조정.
  - **다국어**: `assets/partners-i18n.js`에 `ptn.fnd.*` 13키 × 5개국어(ko·en·vi·ja·zh) 추가(총 522키/언어), 캐시버스터 `partners-i18n.js?v=20261223e`.
- **검증(로컬·라이브 Playwright, 5개국어 × 390x844·1440x900 = 10회)**: HTTP 200 · 콘솔/페이지/요청 오류 0 · 가로 넘침 0px · 비한국어 한글 잔존 0자(섹션·페이지 전체) · 카드 4 · 그리드 2열(1440)/1열(390) · 법률 박스 rgb(255,255,255) + 3px rgb(159,18,57) 확인. 결과 `work/.scratch/founding_qa_local_20261223.json` · `work/.scratch/founding_qa_live_20261223.json`. 스크린샷 `downloads/aidodo-partners-founding-390.png` · `downloads/aidodo-partners-founding-1440.png`.

## 2026-12-23 — /partners/ 「영상」 메뉴·섹션(#videos) 신설 — 1편 웹 재생 + 2~5편 예고 (5개국어)

- **요청(핸드오프)**: `https://aidodo.kr/partners/`에 「영상」 메뉴와 섹션(`#videos`)을 신설해 1편을 웹에서 바로 재생되게 배포하고 2~5편 자리를 함께 구성.
- **커밋 `feat(partners): 영상 섹션(#videos)`** → origin/main push → GitHub Pages 반영.
  - **`partners/media/` 신규**: `ep1-web.mp4` 1280×720 · H.264 Main L3.1 · 30fps · 640k video + 96k AAC stereo 48k · 2-pass · faststart · 3:24.53(204.53s) · **19,093,837 bytes(약 19.1MB, 18.2MiB)**; `ep1-poster.jpg` 1280×720 · 115,772 bytes · progressive; `ep1-ko.vtt` WebVTT 57큐(원본 SRT `downloads/aidodo-partner-ep1-ko.srt` 변환).
  - **`partners/index.html`**: ① 좌측 ☰ 서랍 「허브 안내」에 `파트너 영상 (1편)` → `/partners/#videos` ② 히어로 CTA에 `1편 영상 보기 ▶` → `#videos` ③ 철학 섹션 뒤 `#videos` 신설(`.ptn-sec--vid` 화이트→소프트 그라데이션 · `scroll-margin-top:74px`).
  - **1편 플레이어 카드**: `<video id="ep1Player" controls preload="metadata" playsinline poster="/partners/media/ep1-poster.jpg">` + `<source ep1-web.mp4>` + `<track kind="subtitles" srclang="ko" src="ep1-ko.vtt">`(언어별 label 번역) · 제목 `1편 · 당신이 잘하는 일에만 집중하세요` · `3:24` · `지금 재생 가능` 배지 · `한국어 자막 포함` · `영상 보고 접수하기 →`.
  - **2~5편 예고 카드 4장**(2열 980px↓ · 1열 640px↓): 2편 `B2B + Trade — AI가 찾고, 당신이 닫습니다`(제작 중) · 3편 `BPO + AX Cloud — 기업의 반복 업무를 24시간으로`(준비 중) · 4편 `KAMF 캡틴 · 상권 크루 — 동네 50~100곳에서 시작하는 AI 검색`(준비 중) · 5편 `접수부터 1년 계약까지 — 판크 1차·화상 2차·5개국 로드쇼`(준비 중).
  - **하단**: 수익 예시 고지 한 줄(legal) + `AIDODO Global 공식 채널` YouTube 버튼(`https://www.youtube.com/channel/UCv3zleBREhkoqnOGp5yjUJQ`).
  - **YouTube 교체 구조**: 인라인 스크립트 `PTN_VIDEOS = { ep1..ep5 }` — `youtube` 값에 영상 ID 또는 embed URL을 넣으면 `initVideos()`가 플레이어를 `iframe`으로 자동 교체(`youtube: null`이면 로컬 mp4 `<video>` 재생).
  - **다국어**: `assets/partners-i18n.js`에 `ptn.vid.*` 30키 + `rail.videos` + `ptn.hero.cta3` × 5개국어(ko/en/vi/ja/zh) 추가(총 550키/언어), 캐시버스터 `partners-i18n.js?v=20261223f`.
- **검증(로컬 Playwright, 5개국어 × 1440·390 = 10회)**: HTTP 200 · 가로 넘침 0px · 콘솔/페이지/요청 오류 0 · 비한국어 한글 잔존 0자 · `readyState=4` · duration 204.53 · 1280×720 · `play()` 진행 확인(currentTime>1s) · VTT 200(57큐) · 카드 5(ep1~ep5) · 미번역 키 0 · ☰ 서랍 클릭 → `#videos`(top 74px). 기존 섹션 회귀(수익 계산기·지역 조회기·접수 폼·로드맵 16개) 정상. 스크린샷 `downloads/aidodo-partners-videos-390.png` · `downloads/aidodo-partners-videos-1440.png`.

## 2026-12-26 — 무인 자동 워커 15종 — W15 마케미 추가 (허브 #orgWorkers · aidodo.kr/org/ 밴드 신설 · 5개국어)

- **요청(의장 지시 2026-12-26 05:43 KST)**: "마케미 … aidodo.kr/org/ 조직도에도 반영해 주세요."
- **커밋 `a51f8e0`** → origin/main push → GitHub Pages 빌드 완료(`a51f8e0` · 2026-12-25T20:52:42Z built) → 라이브 반영.
  - **`assets/i18n.js`**: `addWorkers15` 블록 append(5개국어 ko·en·ja·vi·zh) — `org.wk2.title`("무인 자동 워커 — 15종")·`lead`·`foot`·`globalsum` 15종으로 갱신, `org.wk2.sep` 신설, W15 키(`org.wk2.n15` 마케미/Makemi · `r15` 13개 도메인 카피·콘텐츠·캠페인 초안 · `a15` 마케팅 · 콘텐츠 · `t15` 매일 08:40) 추가. 캐시버스터 `i18n.js?v=20261226w15`(허브·/org/).
  - **`index.html`(허브 #organization)**: `#orgWorkers` 14종 → **15종** — W15 카드 추가(기존 `.ow-card` 스타일 그대로 · NEW 배지 없음), 제목·lead·foot·상단 `org.globalsum` 문구 15종으로 갱신.
  - **`org/index.html`(aidodo.kr/org/)**: 276명 조직 트리 아래에 「무인 자동 워커 — 15종」 밴드 신설(`section.org-workers-band > #orgWorkers`, 허브와 같은 `.ow-card` 그리드·문구·i18n 키, W01~W15 카드 15장, 5개국어) + 별도 고지 `org.wk2.sep`("워커 15종은 판크 명함이 없어 276명 통합 조직도와 별도로 셉니다"). 276명 통계 카드·`agent-routing-276.json`·판크 명함 수치는 무변경.
  - **`work/agents/shared/workers-roster-20261222.md`(워크스페이스)**: §3 「2026-12-26 신설 워커 (1종 · W15)」 — 마케미(마케팅·콘텐츠, 매일 08:40, 판크 명함 없음) 추가, 헤더 14종 → 15종.
  - `work/makemi-worker/onboarding.json` `public_site_reflected: true` + `public_site_reflection`(a51f8e0) · README 변경 기록 갱신 · `verify_onboarding.py` PASS.
- **검증(라이브 Playwright, /org/ 5개국어 × 1440·390 + 허브 5개국어 × 1440·390)**: HTTP 200 · `#orgWorkers` 카드 **15**(W01~W15) · W15 `마케미`/`Makemi` · 제목 "무인 자동 워커 — 15종"(5개국어 번역) · 가로 넘침 0px · 콘솔/페이지 오류 0 · 비한국어 한글 잔존 0자 · /org/ `statTotal 276`·`statCards 276`·`276 / 276명 표시`·판크 링크 454 유지 · 허브 `.org-stat` 276·50·13+2·276 유지. 스크린샷 `downloads/aidodo-org-w15-{1440,390}.png` · `downloads/aidodo-hub-w15-{1440,390}.png`.
- **도도 광장**: `TRACE-1283` (`[조직도 반영·정정] 무인 자동 워커 W15 마케미 — aidodo.kr/org/·허브 #orgWorkers 15종 배포 완료` · `employee: d1:고도희`(고도희 총괄) · kind ops · status done · 의장 지시 05:43 KST). ※ 먼저 올린 `TRACE-1282`는 CLI `employee_name` 경로로 작성자 표기가 `d1:d1:고도희`로 저장되어 `TRACE-1283`으로 다시 기록하고, `TRACE-1282`에 보완(`TRACE-1285`)으로 정정 안내를 남김.
