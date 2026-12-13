# 배포·검증 기록 — aidodo.kr (aidodo-lino)

## 2026-12-13 — QA 수정: 본진 정체성·8개 사이트 지도·동의/회신 기준·404

- **본진 정체성**: 첫 화면 eyebrow·리드를 "AIDODO 본진 · 작가 리노(Lino)의 AX 경영진단", "aidodo.kr은 AIDODO 8개 사이트의 관문"으로 고치고, 주 CTA를 **무료 자가진단 1분**(`#check`)으로 모음(보조: 진단서 견본, 텍스트 링크: /intake/ 12분).
- **8개 사이트 지도**: 본문 "6대 플랫폼" 표현을 전부 **AIDODO 8개 사이트(본진·Cloud·B2B·BPO·Pay·PRO·KAMF·Showcase)** 로 통일. `#run` 의 플랫폼 카드를 6장 → **8장**(진단 1 + 실행 4 + 접점 2 + 기록 1)으로 늘리고 각 카드에 **대상**과 **지금 상태**(PRO 실제 1명·Showcase 로컬 데모)를 적어 역할이 겹치지 않게 분리. 푸터 생태계 카드 8장의 역할 문구도 같은 기준으로 교체. `llms.txt`·`llms-full.txt`·JSON-LD·og/twitter 메타 동기화.
- **동의·회신 기준**: `/intake/`·`/pro/` 에 개인정보 수집·이용 동의(수집 항목·목적·보유·거부권)와 **영업일 24시간 내 회신**(주말·공휴일 제외)·`ydlee@krsys.net` 안내를 넣고, 접수 성공 문구에 **접수 번호**를 표시. `/intake/` 요약 화면은 "서버로 전송되는 것은 없습니다" 문구를 서버 접수 중심으로 고침. `/intake/` 2·3단계 선택 시 `/pro/` 신청서로 이어지는 안내 추가.
- **메일 단일화**: aidodo.kr(허브·pro·intake·en/intake·mcp·llms)의 `bitcard1@gmail.com` → `ydlee@krsys.net`. 전화 표기는 `02-1544-7668` 로 통일.
- **로그인 라벨**: 헤더에 정적 "로그인" 폴백(`data-aidodo-fallback`)을 두고, 공통 위젯이 open shadow root 안에 430px 이하에서도 라벨을 유지하는 규칙 1개를 덧붙임(본진·pro·intake·404).
- **404**: 브랜드 `404.html` 신설 — 홈·무료 자가진단·/intake/·/pro/·견본·가격·8개 사이트 지도·개인정보처리방침 링크, 사업자 정보·계정/개인정보 문의 경로.
- **푸터**: 계정·개인정보 문의 경로(`/account/` 접수 내역·로그인 세션, ydlee@krsys.net, 02-1544-7668, 영업일 24시간 내 회신) 추가.
- 검증: 1440×900·390×844 로 `/`·`/pro/`·`/intake/`·`/privacy.html`·`/terms.html`·`/404.html` 가로 넘침 0px, 콘솔 에러 0(로컬은 api CORS 제외), `/privacy.html`·`/terms.html` 200.
- 남은 일: 서버 접수 메일 설정(`b2b-aidodo-api` 의 `MAIL_TO`/`MAIL_REPLY_TO`)이 아직 `bitcard1@gmail.com` — 공개 주소만 바뀌었으므로 서버 설정도 `ydlee@krsys.net` 로 맞춰야 회신이 같은 주소로 돌아온다.

## 2026-12-12 — /intake 12분 진단 설문 서버 접수

- 요약 화면에 **「진단 의뢰 접수하기」** 버튼 추가: 개인정보·비밀유지 동의 체크와 이메일 형식을 확인한 뒤 요약본을 `POST https://api.aidodo.kr/api/rfq` 로 전송(`credentials:'include'`, `site:'aidodo'`, `vertical:'AX 진단 (aidodo.kr/intake)'`).
- 로그인 회원이면 `member_id` 로 귀속되어 `cloud.aidodo.kr/account/?tab=inquiries` 「내 접수 내역」에 표시. 성공 문구는 서버 응답의 확인 메일 발송 여부를 반영한다.
- 공통 위젯 `?v=20261212w2`(허브·intake·mcp·b2b·pro·directory·en), `privacy.html` 개정.
- 검증: 로컬 하네스 POST 201·저장 확인(메일 미설정 경고), 실서버 접수 201. 1440·390 콘솔 에러 0·가로 넘침 0.
