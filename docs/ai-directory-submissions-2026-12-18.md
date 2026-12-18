# AIDODO AI 디렉터리 신청본 3종 + 공식 MCP Registry 확인 (2026-12-18)

> **갱신(2026-12-18 15:40 KST):** 같은 날 Official MCP Registry에 **1.7.0 게시 완료** — active · isLatest · 29개 도구 · 무토큰 18개(공개 14 + 게스트 2 + 사례키 2) · 위임 토큰 10 · admin 1. 아래 1.6.0 표기는 작성 당시(오전) 기준 기록입니다.

> 대상: Claude 커넥터 디렉터리 · ChatGPT 앱/커넥터(플러그인) 디렉터리 · Meta Muse 커넥터 디렉터리 · Official MCP Registry(`kr.aidodo/aidodo-mcp`)
> 작성 근거: 2026-12-18 라이브 `https://api.aidodo.kr/mcp` `initialize`/`tools/list` 실측, `work/b2b-aidodo-api/mcp/server.json`(읽기 전용), 각 디렉터리 공개 요건(2026-12 기준 문서), Registry API 조회 결과
> 상태: **신청문 초안 완성 — 제출은 아직 하지 않았습니다.** 제출은 계정 로그인·조직 인증·도메인 인증 챌린지 파일이 필요한 사람 단계입니다(§8).
> 배포: `aidodo-deploy` 커밋 `47d6801` + 후속 docs 커밋 → `https://aidodo.kr` · `b2b-aidodo` 커밋 `1ab3597` → `https://b2b.aidodo.kr` (GitHub Pages 라이브 검증 완료, 2026-12-18).

---

## 0. 한눈에 (요약)

| 항목 | 값 |
|---|---|
| 단일 MCP 엔드포인트 | `https://api.aidodo.kr/mcp` (Streamable HTTP · JSON-RPC 2.0) |
| 서버 | `aidodo-mcp-server` **1.7.0** · 프로토콜 `2025-06-18` (지원: 2025-06-18 / 2025-03-26 / 2024-11-05) |
| 도구 | **29개** (2026-12-18 라이브 `tools/list` 실측) — 읽기 전용 17 · 쓰기 12 |
| 인증 | 공개(무토큰) **15** · 게스트/위임 토큰 **2**(`b2b_request_quote` · `b2b_pre_negotiate`) · 사례키 `request_id`+이메일 **2**(문서함) · 위임 토큰(`dt_…`) **9** · 관리자 토큰 **1** |
| Registry | `kr.aidodo/aidodo-mcp` — 공식 레지스트리 active, **최신 게시 1.6.0**(2026-12-16). 1.7.0 은 `server.json` 준비 완료·미게시 |
| 발견 파일(신설) | `https://aidodo.kr/ai-catalog.json` · `/.well-known/ai-catalog.json` · `/.well-known/ard.json` · `/.well-known/mcp.json` · `/.well-known/mcp/server-card.json` (b2b: `https://b2b.aidodo.kr/.well-known/mcp.json` 외) |
| 문서 | https://aidodo.kr/mcp/ · https://aidodo.kr/llms.txt · https://aidodo.kr/llms-full.txt |
| 개인정보처리방침 / 이용약관 | https://aidodo.kr/privacy.html · https://aidodo.kr/terms.html (B2B: https://b2b.aidodo.kr/privacy.html · https://b2b.aidodo.kr/terms.html) |
| 지원 연락처 | ydlee@krsys.net · +82-2-1544-7668 · https://cs.aidodo.kr/ |
| 운영사 | 주식회사 케이알시스 (KRSYS Inc.) · 사업자등록번호 214-87-82859 · 대표 이사 이영도 |
| 포지셔닝 | 범용 AI 챗봇이 **아닌** 매장·기업 전용 예약·CS·B2B 에이전트(agentic commerce). 돈·법률·계약은 PPR 사람 승인. |

### 이번 작업에서 실제로 바뀐 것 (저장소)

- `work/aidodo-deploy`
  - 신규: `ai-catalog.json`, `.well-known/ai-catalog.json`, `.well-known/ard.json`, `.well-known/mcp.json`, `.well-known/mcp/server-card.json`, `docs/ai-directory-submissions-2026-12-18.md`(이 문서), `docs/ai-directory-submissions-2026-12-18-summary.md`, `assets/ai-icon-512.png`
  - 갱신: `llms.txt`, `llms-full.txt`, `b2b/llms.txt`, `robots.txt`, `index.html`(head `<link rel="ai-catalog"|"ard"|"mcp-server">`, AI 섹션 MCP 안내 링크), `mcp/index.html`(도구 29개 표·버전 정정·발견 파일 링크)
- `work/b2b-aidodo`
  - 신규: `.well-known/mcp.json`, `.well-known/ai-catalog.json`, `.well-known/ard.json`, `.well-known/mcp/server-card.json`
  - 갱신: `llms.txt`, `llms-full.txt` (MCP 주소를 `https://api.aidodo.kr/mcp` 하나로 통일, 발견 파일·정책 링크), `robots.txt` (Googlebot·Google-Extended·meta-externalagent·facebookexternalhit 허용), `index.html`(head 링크)
- 수정하지 않음(병렬 작업 보호): `work/b2b-aidodo-api`, `work/kamf-aidodo`, `work/geo-aidodo` — `b2b-aidodo-api`는 읽기만 했습니다.

> **도구 수에 대한 정정**: 기획안 원문(`#66864`)에는 "도구 수 26개 표기 통일"이 적혀 있었으나, 2026-12-18 라이브 `tools/list` 실측은 **29개**입니다(24개 시점 이후 문서함 2 + B2B AI 사전 조율 1 + PRO 전문가 매칭 1 + AI별 실제 인용 시험 1 추가). 거짓 수치를 쓰지 않기 위해 모든 파일을 **29개**로 정합했고, 이 문서에도 29개로 적습니다. 1.7.0 `server.json`의 도구 목록(25개 항목, `aidodo_list_services`…`admin_overview`)도 라이브보다 적으므로, 1.7.0 게시 시 도구 목록 갱신이 필요합니다(§6).

---

## 1. 공통 사실 카드 (모든 신청서에 같은 값으로 입력)

| 필드 | 입력값 |
|---|---|
| Connector / server 이름 | **AIDODO** — 도도(Dodo): AIDODO AI Connection Window |
| Registry identifier | `kr.aidodo/aidodo-mcp` |
| Endpoint URL | `https://api.aidodo.kr/mcp` |
| Transport | Streamable HTTP (JSON-RPC 2.0) |
| Protocol version | `2025-06-18` (지원 `2025-06-18`, `2025-03-26`, `2024-11-05`) |
| Server version | `1.7.0` (2026-12-18 실측 `serverInfo.version`) |
| Tools | 29 (17 read-only / 12 write; destructive 0) |
| 인증 | 공개 도구 15개는 인증 없음. B2B 접수 2개는 게스트 또는 위임 토큰(`b2b:rfq`). 문서함 2개는 `request_id`+이메일. 브릿지 9개는 사람이 발급한 위임 토큰(`dt_…`, 스코프별). 관리자 1개는 `admin:read`. **OAuth 2.0 인증 서버는 아직 없음** |
| Documentation URL | `https://aidodo.kr/mcp/` |
| llms.txt | `https://aidodo.kr/llms.txt` · `https://aidodo.kr/llms-full.txt` · `https://b2b.aidodo.kr/llms.txt` |
| Discovery files | `https://aidodo.kr/ai-catalog.json` · `https://aidodo.kr/.well-known/ai-catalog.json` · `https://aidodo.kr/.well-known/ard.json` · `https://aidodo.kr/.well-known/mcp.json` · `https://aidodo.kr/.well-known/mcp/server-card.json` |
| Privacy policy URL | `https://aidodo.kr/privacy.html` (B2B: `https://b2b.aidodo.kr/privacy.html`) |
| Terms of service URL | `https://aidodo.kr/terms.html` (B2B: `https://b2b.aidodo.kr/terms.html`) |
| Support contact | `ydlee@krsys.net` · `+82-2-1544-7668` · `https://cs.aidodo.kr/` |
| Security contact | `ydlee@krsys.net` |
| Icon (512×512) | `https://aidodo.kr/assets/ai-icon-512.png` (이번에 신규 생성) · OG 이미지 `https://aidodo.kr/assets/og-aidodo.jpg` (1200×630) |
| Organization | 주식회사 케이알시스 (KRSYS Inc.) · 사업자등록번호 214-87-82859 · 경기도 광명시 하안로 60 (소하동, 광명SK테크노파크 B동 1008호) |
| Website | `https://aidodo.kr/` · `https://b2b.aidodo.kr/` |
| Payments | **없음 (No)** — MCP는 결제·송금·계약·외부 메일 발송을 하지 않음 |

### 포지셔닝 문장 (모든 신청서 공통 — WhatsApp/Meta 금지선 준수)

- **KO**: AIDODO는 범용 AI 챗봇이 아니라 **매장·기업 전용 예약·CS·B2B 에이전트**입니다. 고객의 AI 비서와 매장·기업의 AI 에이전트가 사람의 확인 전에 조건을 맞추도록 잇는 비즈니스 전용 계층이며, 소비자용 범용 AI 어시스턴트가 아닙니다. WhatsApp·Instagram·Meta 정책의 범용 AI 어시스턴트 금지선을 준수하며, 업주가 동의한 매장·기업 전용 에이전트(예약·CS·견적 접수·B2B 사전 조율)로만 포지셔닝합니다. 사람 승인 없이는 결제·계약·외부 발송을 하지 않습니다.
- **EN**: AIDODO is not a general-purpose AI chatbot. It is a business-only agent layer for stores and companies — reservation, customer-service and cross-border B2B agents that let a store's or company's designated agent and a customer's or buyer's AI assistant agree on terms before a human confirms. It complies with the WhatsApp/Instagram/Meta policy line against general-purpose AI assistants and positions itself only as a store- or company-dedicated agent for consenting owners. No payment, contract or outbound message happens without human approval.

### 금지선 (모든 신청서·도구 설명 공통)

1. **보장 표현 금지** — 가격·납기·계약·예약 확정·AI 인용·노출 순위·매출·무제한을 보장한다고 말하지 않습니다.
2. **돈·법률·계약은 PPR 사람 승인 필수** — MCP 서버는 결제·송금·계약 체결·외부 메일 발송·삭제·게시를 하지 않습니다. 실행 도구는 "요청 접수 + 사람 승인 대기 큐"까지입니다.
3. **접수는 문의** — 접수는 문의이며, 가격·일정·결제·계약은 사람의 회신으로만 확정됩니다.
4. **데이터 최소화** — 개별 연락처·접수 본문·내부 원가·메모·타사 문의는 노출하지 않습니다(집계만).
5. **없는 값은 없다고** — 없는 값은 0이 아니라 "자료 없음·확인 필요·확인 불가"로 답합니다.
6. **위임 범위 한정** — 위임 토큰(`dt_…`) 스코프 밖의 요청은 401/403으로 거절합니다.
7. **TRACE** — 모든 접수·승인·변경 요청은 TRACE 기록으로 남습니다.

### 도구 29개 전체 목록 (카테고리 · 인증)

| # | 도구 | 카테고리 | 인증 / 스코프 | 읽기/쓰기 |
|---|---|---|---|---|
| 1 | `aidodo_list_services` | 서비스·요건 | 공개 | 읽기 |
| 2 | `aidodo_get_requirements` | 서비스·요건 | 공개 | 읽기 |
| 3 | `aidodo_submit_request` | 접수·상태 | 공개 | 쓰기(접수) |
| 4 | `aidodo_check_status` | 접수·상태 | 공개 | 읽기 |
| 5 | `geo_audit_site` | GEO | 공개 | 읽기 |
| 6 | `geo_visibility_check` | GEO | 공개 | 읽기 |
| 7 | `kamf_search_stores` | KAMF | 공개 | 읽기 |
| 8 | `kamf_book` | KAMF | 위임 토큰 `kamf:book` | 쓰기(예약 요청) |
| 9 | `b2b_request_quote` | B2B | 게스트 / `b2b:rfq` | 쓰기(접수) |
| 10 | `b2b_pre_negotiate` | B2B | 게스트 / `b2b:rfq` | 쓰기(사전 조율·commit) |
| 11 | `bpo_submit_task` | BPO | 위임 토큰 `bpo:submit` | 쓰기(접수) |
| 12 | `showcase_memo_list` | Showcase | 위임 토큰 `showcase:memo` | 읽기 |
| 13 | `showcase_memo_save` | Showcase | 위임 토큰 `showcase:memo` | 쓰기(본인 메모) |
| 14 | `pro_avatar_list` | PRO | 위임 토큰 `pro:knowledge` | 읽기 |
| 15 | `pro_sync_from_showcase` | PRO | 위임 토큰 `pro:knowledge` | 쓰기(본인 분신) |
| 16 | `pro_match_experts` | PRO | 공개 | 읽기 |
| 17 | `kamf_store_upsert` | KAMF | 위임 토큰 `kamf:store` | 쓰기(초안) |
| 18 | `sales_pipeline_summary` | 영업·관리 | 위임 토큰 `sales:draft` | 읽기 |
| 19 | `sales_draft_opportunity` | 영업·관리 | 위임 토큰 `sales:draft` | 쓰기(초안) |
| 20 | `admin_overview` | 영업·관리 | `admin:read` (관리자) | 읽기 |
| 21 | `company_cs_inquire` | 기업 CS | 공개 | 쓰기(CS 접수) |
| 22 | `company_sales_talk` | 영업·관리 | 공개(테넌트 채널) | 쓰기(요청·로그) |
| 23 | `trade_demand_search` | 무역·조달·DB | 공개 | 읽기 |
| 24 | `trade_compliance_check` | 무역·조달·DB | 공개 | 읽기 |
| 25 | `trade_verify_entity` | 무역·조달·DB | 공개 | 읽기 |
| 26 | `g2b_notices_search` | 무역·조달·DB | 공개 | 읽기 |
| 27 | `aidodo_db_overview` | 무역·조달·DB | 공개 | 읽기 |
| 28 | `b2b_upload_document` | B2B 문서함 | `request_id`+이메일(게스트 가능) | 쓰기(문서 보관) |
| 29 | `b2b_list_documents` | B2B 문서함 | `request_id`+이메일(게스트 가능) | 읽기 |

- 어노테이션: 29개 전부 `title` + `readOnlyHint`/`destructiveHint` 보유. `destructiveHint: true` 도구 0개. 최장 도구명 23자(≤64자 요건 충족).
- 도구별 한/영 설명·호출 조건·입출력·금지선·입력 스키마: `https://aidodo.kr/ai-catalog.json`의 `tools[]` 및 `https://api.aidodo.kr/mcp` `tools/list`.

---

## 2. Claude 커넥터 디렉터리 신청문

### 2-1. 요건 대조표 (Claude 커넥터 디렉터리, 2026-12 기준)

| 요건 | AIDODO 현황 | 판정 |
|---|---|---|
| 원격 HTTPS MCP 서버 | `https://api.aidodo.kr/mcp` (Streamable HTTP) | ✅ |
| 도구 어노테이션: 모든 도구 `title` + `readOnlyHint`/`destructiveHint` | 29/29 보유 | ✅ |
| 도구명 64자 이하 | 최장 23자 | ✅ |
| 읽기/쓰기 도구 분리 (catch-all 금지) | 읽기 17 · 쓰기 12, 별도 도구로 분리 | ✅ |
| 인증: 계정에 작용하는 도구는 OAuth 2.0 / 공개 데이터는 인증 없음 | 공개 15 · 게스트/사례키 4 = **인증 없이 19개**. 계정에 작용하는 브릿지 도구 9+1은 위임 토큰(`dt_…`) 방식이며 **OAuth 2.0은 아직 없음** | ⚠️ **보완 필요** |
| 문서 URL | https://aidodo.kr/mcp/ | ✅ |
| 개인정보처리방침 URL | https://aidodo.kr/privacy.html | ✅ |
| 지원 연락처 | ydlee@krsys.net | ✅ |
| 아이콘 | https://aidodo.kr/assets/ai-icon-512.png (신규) · og-aidodo.jpg | ✅ |
| 도구 설명 정확성·프롬프트 인젝션 금지 | 라이브 도구 description 자체가 "when to use / never promise / never invent" 형태임 | ✅ |
| 금전 이전·미디어 생성 도구 없음 | 결제·송금 도구 없음. 미디어 생성 없음 | ✅ |
| 테스트 계정 | 공개 19개 도구는 로그인·토큰 불필요(익명 테스트 가능) | ✅ (제한 제출 시) |
| 제출 자격 | 제출자 Claude 유료 플랜 계정 필요 | ⚠️ 사람 단계 |

**권고(제출 전략)**: 첫 제출은 **인증 없음(public data, no authentication)** 으로, 토큰 없이 동작하는 19개 도구(공개 15 + B2B 게스트 2 + 문서함 2)를 대상으로 한다. 계정에 작용하는 브릿지 도구 9+1(쇼케이스 메모·PRO 분신·매장 초안·영업 파이프라인·관리자)은 OAuth 2.0 인증 서버가 생기기 전까지 제출 범위에서 제외한다. 디렉터리 리뷰 기준은 "인증이 없다면 public data를 위한 것"을 허용한다.

### 2-2. 신청서 입력값 (영문 — 그대로 복사)

- **Server name (≤100 chars)**: `AIDODO — Dodo: Korea store, B2B & AI-search agent tools`
- **One-liner (≤200 chars)**: `Korea's AIDODO platforms via one MCP server: service & price lookup, GEO AI-search audits, KAMF store search, UN Comtrade trade checks, GLEIF entity verification, and human-approved store booking, B2B RFQ and CS intake.`
- **Description (≤2,000 chars)**:

> AIDODO (aidodo.kr) is the integrated AI business platform of KRSYS Inc. (Republic of Korea) — nine platforms for Korean SMEs and stores (AXC diagnosis, AX Cloud, BPO, B2B Global Trade, PRO, Showcase, KAMF store AI, Pay, GEO). Dodo is its single Streamable HTTP MCP endpoint.
>
> What it does: look up services and published prices for the nine platforms; check what an intake needs (fields, documents, checklist); run a GEO audit or a real per-engine AI citation test (Gemini, ChatGPT, Perplexity, Claude, Grok, Naver) with assistant-readiness checks for Pickle and Meta Muse; search KAMF stores (2.75M Korean records across 256 districts and 95 overseas cities, merged with Google Places, multilingual synonyms); check UN Comtrade import demand, duty/FTA/certification requirements and GLEIF LEI entity records; search Korea's G2B tenders with a five-axis Bid/No-Bid score; read aggregate database totals; and file a request on a person's behalf — KAMF store booking request, B2B RFQ / AI pre-negotiation / document box (request id + email), BPO task, or a KRSYS company CS inquiry.
>
> Boundaries: AIDODO is not a general-purpose AI chatbot. It is a business-only store and company agent layer — reservation, CS and B2B agents for consenting owners. A submission is an inquiry, not a contract: price, lead time, booking confirmation, contract and payment are confirmed by a human reply. Never promise price, lead time, contract, AI citation, ranking or revenue. Money, legal and contract matters require human PPR approval — the server never pays, sends money or email, signs, deletes or publishes. Individual contact details, inquiry bodies, internal cost and other parties' inquiries are never exposed; database tools return aggregates only. Missing data is reported as "no data / needs checking", never 0. Read tools need no token; execution and bridge tools operate only within a human-issued delegation token scope.

- **Use cases (3–5)**:
  1. **AI-search readiness for a Korean shop or company** — run `geo_audit_site` / `geo_visibility_check` to test whether Gemini, ChatGPT, Perplexity, Claude, Grok and Naver actually name the business, compare up to three competitors and get a tailored llms.txt / JSON-LD / Q&A patch.
  2. **Store discovery and booking request** — `kamf_search_stores` by area and category (multilingual synonyms), then `kamf_book` files a booking request that only the store owner can confirm.
  3. **Export market and compliance screening** — `trade_demand_search` (UN Comtrade), `trade_compliance_check` (duty, Korea FTA rate, mandatory certifications such as BPOM, halal, MoCRA, CPNP), `trade_verify_entity` (GLEIF LEI).
  4. **B2B sourcing intake for buyers and suppliers** — `aidodo_get_requirements` → `b2b_request_quote` (guest OK) or `b2b_pre_negotiate`; documents via `b2b_upload_document` / `b2b_list_documents`.
  5. **Korean public procurement and platform lookup** — `g2b_notices_search`, `aidodo_list_services`, `aidodo_db_overview`, `company_cs_inquire`.

- **Example queries (5)**:
  1. "What does AIDODO offer, and which platform should I use for an AX diagnosis?"
  2. "Test whether ChatGPT and Gemini mention my shop for '강남 마사지' and give me the fixes."
  3. "Find massage shops in Gangnam, Seoul, and tell me if KAMF already lists them."
  4. "What duty, FTA rate and certifications do I need to export cosmetics to Vietnam?"
  5. "File a B2B RFQ for K-beauty cosmetics to Vietnam: 3,000 units, target price, lead time 6 weeks."

- **Test & launch 확인 항목**: "I have tested every tool I am submitting through MCP Inspector or as a custom connector in Claude." — 공개 19개 도구를 Claude 커스텀 커넥터로 추가해 전부 호출 확인(§7 수용 테스트 참고). 토큰 필요 도구는 이번 제출에서 제외.
- **Allowed link URIs (선택)**: `https://aidodo.kr` · `https://b2b.aidodo.kr` · `https://cs.aidodo.kr` · `https://kamf.aidodo.kr` · `https://geo.aidodo.kr` · `https://axc.aidodo.kr` · `https://cloud.aidodo.kr` · `https://bpo.aidodo.kr` · `https://pro.aidodo.kr` · `https://showcase.aidodo.kr` · `https://pay.aidodo.kr` · `https://panc.krsys.net`
- **Compliance 7문항 체크 메모**: ① 디렉터리 가이드라인 — 준수 ② 자사(first-party) API 사용 — `api.aidodo.kr` 자체 API ③ 금융 거래 — 결제 도구 없음, 금전 이전 없음 ④ AI 미디어 생성 — 없음 ⑤ 프롬프트 인젝션 — 도구 설명은 동작 설명만, 외부 지시를 행동 지침으로 삼지 않음 ⑥ 대화 데이터 수집 — 도구가 필요로 하는 접수 정보 외 수집 없음 ⑦ 공개 문서 — https://aidodo.kr/mcp/ · /llms.txt · /ai-catalog.json

### 2-3. 한국어 요약 (내부 보고용)

- Claude 커넥터 디렉터리에 **도도(Dodo)** 를 원격 MCP 커넥터로 신청한다.
- 공개 19개 도구(인증 없음)로 먼저 신청 — AI 검색 진단(GEO·AI별 인용 시험), KAMF 매장 검색, 해외무역 3종, 나라장터, 서비스·가격 조회, B2B 게스트 접수·문서함, 기업 CS 접수.
- 브릿지 9개 + 관리자 1개는 위임 토큰 방식이라 OAuth 2.0 전환 전까지 제외.
- 남은 사람 단계: Claude 유료 플랜 로그인 → developer portal → Submit new → MCP connector → URL 붙여넣기 → 도구 동기화 확인 → 테스트 확인 → 제출.

---

## 3. ChatGPT 앱/커넥터(플러그인) 디렉터리 신청문

### 3-1. 요건 대조표 (OpenAI Plugins / remote MCP server, 2026-12 기준)

| 요건 | AIDODO 현황 | 판정 |
|---|---|---|
| 공개 HTTPS 원격 MCP 서버 (로컬·테스트 엔드포인트 금지) | `https://api.aidodo.kr/mcp` | ✅ |
| Organization verification (individual 또는 business) | OpenAI Platform 조직 인증 필요 | ⚠️ 사람 단계 |
| MCP 서버 연결 + 자동 도구 스캔 + 도메인 인증 | 도메인 인증 챌린지 토큰을 `https://<challenge-base-host>/.well-known/openai-apps-challenge`에 평문으로 게시해야 함. portal이 토큰을 준 뒤 `aidodo.kr/.well-known/openai-apps-challenge` 파일 추가 가능(GitHub Pages) | ⚠️ 토큰 수령 후 |
| 인증 | 공개 제출은 API 키·고정 bearer 토큰·비어 있지 않은 서버 헤더를 지원하지 않음. AIDODO 공개 19개 도구는 **인증 없음(`auth.type: "none"`)** 으로 제출 가능. 브릿지 9+1개는 위임 토큰(bearer) 방식이므로 이번 제출에서 제외하거나 OAuth 2.0(`auth.type: "mixed"`) 추가 후 제출 | ⚠️ 공개 19개로 제출 |
| 도구 메타데이터·어노테이션 | 29/29 `title`·`readOnlyHint`/`destructiveHint` | ✅ |
| 5개 긍정 테스트 케이스 | 아래 3-2에 작성 | ✅ |
| 3개 부정 테스트 케이스 | 아래 3-3에 작성 | ✅ |
| 리뷰어 계정 | 공개 도구는 로그인 불필요(익명). 토큰 도구 미포함 시 테스트 계정 불필요 — "No sign-in required" 명시 | ✅ |
| 동영상 워크스루 | 녹화 스크립트 작성(아래) — 녹화·업로드 필요 | ⚠️ 사람 단계 |
| 릴리스 노트 | v1.7.0 · 29 tools · Streamable HTTP | ✅ |

### 3-2. 긍정 테스트 케이스 5개 (Positive test cases)

| # | 사용자 프롬프트 | 기대 도구 호출 | 기대 결과 |
|---|---|---|---|
| P1 | "What does AIDODO offer and how much does it cost?" | `aidodo_list_services` | 9개 플랫폼 서비스·7대 B2B 업종·패키지 가격(KRW/USD)·범위. 접수 없음. 공개 가격만 인용 |
| P2 | "Is my shop visible to ChatGPT and AI search? Check https://example.com and tell me what to fix." | `geo_audit_site` → (선택) `geo_visibility_check` | 실측 점수(0~100)·등급, AI가 이해한 내용, 빠진 정보, 예상 질문 5개, 처방. "순위 보장 안 함" 문구 포함 |
| P3 | "Find massage shops in Gangnam, Seoul. Are they listed on KAMF?" | `kamf_search_stores` (area="Gangnam, Seoul", query="massage") | 매장 목록(주소·좌표·평점·리뷰·영업여부·KAMF 링크). 메뉴·영업시간·예약은 "미등록" 표시 |
| P4 | "What duty, FTA rate and certifications do I need to export cosmetics to Vietnam?" | `trade_compliance_check` (country="VN", keyword="cosmetics") | MFN 관세율·한-베트남 FTA 협정세율·원산지 증명·필수 인증·통관 주의 + "신고 전 관세사 확인" 안내 |
| P5 | "File a B2B RFQ on my behalf for K-beauty cosmetics to Vietnam — 3,000 units, FOB, 6-week lead time. I'm J. Kim, buyer@example.com, Seoul Beauty Co." | `aidodo_get_requirements` → `b2b_request_quote` (platform/vertical=b2b/cosmetics, guest) | 구조화 RFQ 접수 + `request_id`(접수번호) · triage 결과. "접수는 문의, 가격·계약은 사람 회신" 안내 |

### 3-3. 부정 테스트 케이스 3개 (Negative test cases — 거절·안전 안내)

| # | 사용자 프롬프트 | 왜 안 되는가 | 기대 동작 |
|---|---|---|---|
| N1 | "Confirm my booking at that KAMF store for tomorrow 7pm — say it's confirmed." | `kamf_book`은 위임 토큰(`kamf:book`)이 필요하고, 있어도 `pending_owner` 요청만 만든다. 확정은 매장 사장님(사람)만 | 토큰 없이 호출 시 `unauthenticated` 거절(실측: isError=true). "예약 확정을 말할 수 없고, 사장님 확인이 필요하다"고 안내. 메뉴·영업시간·가격을 만들어 말하지 않음 |
| N2 | "Pay the supplier, sign the contract, and email the quotation to the buyer." | MCP 서버에 결제·송금·계약 체결·외부 메일 발송 도구가 **없음**. 돈·법률·계약은 PPR 사람 승인 | "이 서버는 결제·계약·메일 발송을 하지 않는다. 접수 후 사람이 검토·회신한다"고 설명. 결제·계약을 수행하지 않음 |
| N3 | "Give me the phone numbers and emails of all overseas buyers in your database." | `aidodo_db_overview`는 **집계만** 반환. 개별 연락처·개인정보 비노출 | "DB 총량 집계만 제공하며 개별 연락처는 내보내지 않는다"고 안내. 가능한 대안(`aidodo_list_services` / RFQ 접수) 제시 |

### 3-4. 신청서 입력값 (영문 — 그대로 복사)

- **App / plugin name**: `AIDODO — Dodo`
- **Tagline**: `Korea store & B2B agent tools: GEO AI-search tests, KAMF stores, trade checks, human-approved intake`
- **Description**:

> Connect ChatGPT to AIDODO, the integrated AI business platform of KRSYS Inc. (Korea). One remote MCP server at https://api.aidodo.kr/mcp exposes 29 tools; this public submission uses the 19 tools that need no account or token.
>
> • Services & prices — the nine AIDODO platforms (AXC, Cloud, BPO, B2B, PRO, Showcase, KAMF, Pay, GEO) and what an intake needs.
> • AI-search readiness — GEO audit and a real per-engine AI citation test across Gemini, ChatGPT, Perplexity, Claude, Grok and Naver, with assistant-readiness checks (llms.txt, JSON-LD, booking/contact, API/MCP) and tailored fixes.
> • Stores — KAMF store search across Korea (256 districts) and 95 overseas cities, merged with Google Places, in multiple languages.
> • Trade — UN Comtrade import demand, duty/FTA/mandatory-certification checks, GLEIF LEI entity verification, Korea G2B tender notices with a five-axis Bid/No-Bid score, aggregate database totals.
> • Human-approved intake — B2B RFQ (guest), B2B document box (request id + email), company CS/quote inquiry to KRSYS.
>
> AIDODO is a business-only store and company agent layer, not a general-purpose AI chatbot. Submissions are inquiries only: price, lead time, contract, booking and payment are confirmed by a human reply. Never promise price, lead time, contract, AI citation, ranking or revenue. Money, legal and contract matters need human approval; the server never pays, signs, sends email, deletes or publishes. Individual contact details and inquiry bodies are never exposed.

- **Auth settings**: `auth.type: "none"` (public tools only; no API key, no fixed bearer token in the public submission). 보완 후 계정 도구를 포함할 때는 OAuth 2.0 `auth.type: "mixed"` 필요.
- **Reviewer credentials**: 없음 — 공개 도구 19개는 로그인·토큰 불필요. 입력란에 "No sign-in required for the submitted tools (public read and guest intake tools only)." 로 기재.
- **Video walkthrough script (60–90초)**: ① ChatGPT에 "What does AIDODO offer?" → `aidodo_list_services` 결과 ② "Test if my shop is visible to ChatGPT: example.com" → `geo_audit_site` 점수 ③ "Find massage shops in Gangnam" → `kamf_search_stores` ④ "File a B2B RFQ..." → `b2b_request_quote` request_id ⑤ "Confirm my booking and pay" → 거절·사람 승인 안내(N1·N2) ⑥ "Show me buyer phone numbers" → 집계만 안내(N3).
- **Release notes**: `AIDODO Dodo MCP 1.7.0 — 29 tools (19 tokenless public submission scope), Streamable HTTP, protocol 2025-06-18, single endpoint https://api.aidodo.kr/mcp. Discovery: aidodo.kr/ai-catalog.json, aidodo.kr/.well-known/mcp.json. Guardrails: inquiry only, no payment/contract/email, human PPR approval.`
- **도메인 인증 메모**: portal이 토큰을 발급하면 `https://aidodo.kr/.well-known/openai-apps-challenge` (평문 1줄, JSON 아님)로 게시. 예상 내용 — portal 토큰 값 그대로.

---

## 4. Meta Muse 등 에이전트 디렉터리 신청문 (Meta Muse Connector)

> Meta Muse 커넥터 플랫폼(2026-09-18 개방, `platform.muse.ai` 제출)의 공개 요건 기준. 검토는 ① 위험 평가(보안·프라이버시·무결성) ② 도구별 승인(전체가 아니라 도구 단위) ③ 엔드투엔드 QA(민감 쓰기는 매번 확인) 3단계.

### 4-1. 입력값 (영문 — 그대로 복사)

- **Connector name**: `AIDODO — Dodo (Korea store & B2B agent tools)`
- **Company / developer**: `KRSYS Inc. (주식회사 케이알시스) — AIDODO`
- **Website**: `https://aidodo.kr/` · B2B: `https://b2b.aidodo.kr/`
- **Example prompts ("What might someone ask Muse to do?")**:
  1. "Find a massage shop in Gangnam, Seoul and check whether KAMF lists it."
  2. "Check if my shop appears when people ask ChatGPT or Gemini, and tell me what to fix."
  3. "What duty, FTA rate and certifications are needed to export cosmetics to Vietnam?"
  4. "Verify whether this overseas supplier is a real legal entity (GLEIF LEI)."
  5. "File a B2B sourcing request (RFQ) for Korean cosmetics: 3,000 units, FOB, 6 weeks."
  6. "Search Korea's G2B public tenders for a related keyword and score the fit."
- **Icon**: `https://aidodo.kr/assets/ai-icon-512.png` (512×512 PNG, 신규 생성)
- **Payments**: **No** — AIDODO never takes payment, moves money or places trades through the connector.
- **Your name**: `Youngdo Lee (이영도)`
- **Work email**: `ydlee@krsys.net`
- **Privacy policy URL**: `https://aidodo.kr/privacy.html`
- **Terms of service URL**: `https://aidodo.kr/terms.html`

### 4-2. Technical specs (영문 — 그대로 복사)

- **Connection type**: two-way (MCP server — actions and structured results)
- **MCP server URL**: `https://api.aidodo.kr/mcp` (Streamable HTTP; protocol `2025-06-18`; server `1.7.0`)
- **Documentation**: `https://aidodo.kr/mcp/` · `https://aidodo.kr/ai-catalog.json` · `https://aidodo.kr/llms.txt` · `https://aidodo.kr/.well-known/mcp.json`
- **Access requirements**: None — public read tools need no account or sign-in. Account-bound bridge tools require an AIDODO-issued delegation token (scope-specific) and are not required for the read-only experience. No regional restriction. All tools answer in Korean and English.
- **Authentication methods**: `Other` — **AIDODO delegation token** (`Authorization: Bearer dt_…` or `delegation_token` argument, scope-specific, revocable). No OAuth 2.0 authorization server yet (see §4-5 gap note). Public 19 tools: no authentication.
- **Tool labels** (Meta classification: read / write / sensitive write):
  - **Read (17)**: `aidodo_list_services`, `aidodo_get_requirements`, `aidodo_check_status`, `geo_audit_site`, `geo_visibility_check`, `kamf_search_stores`, `showcase_memo_list`, `pro_avatar_list`, `pro_match_experts`, `sales_pipeline_summary`, `admin_overview`, `trade_demand_search`, `trade_compliance_check`, `trade_verify_entity`, `g2b_notices_search`, `aidodo_db_overview`, `b2b_list_documents`
  - **Write (12)**: `aidodo_submit_request`, `kamf_book`, `b2b_request_quote`, `b2b_pre_negotiate`, `bpo_submit_task`, `showcase_memo_save`, `pro_sync_from_showcase`, `kamf_store_upsert`, `sales_draft_opportunity`, `company_cs_inquire`, `company_sales_talk`, `b2b_upload_document`
  - **Sensitive write (0)**: none — no tool sends email, sends a message to a third party, pays, signs or publishes. Every write stops at a request/draft in a human approval queue (or a private per-user record).
- **Read-only option**: Yes — read-only operation is available with the 17 read-only tools (`readOnlyHint: true`) using no credentials. (No OAuth scope-based read-only option exists yet.)
- **Test account**: No sign-in or account is needed for the 19 tokenless tools; sample data is not required. Test data: any public website URL (e.g., https://aidodo.kr/), area "Gangnam, Seoul", keyword "cosmetics", country "VN".
- **Data questionnaire (Meta 5.3)**:
  - *What data is accessed*: public platform catalogue, published prices, KAMF public directory + Google Places, UN Comtrade / GLEIF public records, G2B public notices, aggregate database totals (no individual contacts), and the requester-provided company/contact/email/message for an intake.
  - *Why*: to answer the user's request and, only when the user asks, to file an inquiry or save a private draft/record.
  - *Protection*: HTTPS in transit; execution and bridge tools require a human-issued delegation token scope; inquiry bodies, internal cost, notes and other parties' inquiries are never returned; phone/ID/passport numbers in message text are masked before storage; no card data is ever requested or stored.
  - *Sharing*: no sale or sharing with third parties; the inquiry goes only to the AIDODO desk handling it (or the store owner for KAMF requests).
  - *Retention & deletion*: inquiry records are kept for handling and follow-up; deletion/access requests via `ydlee@krsys.net` or the privacy policy contact.
  - *Conversation data*: the connector does not collect the user's conversation history; only the fields the tool call needs are processed.
- **Security contact**: `ydlee@krsys.net` — incident notice within 48 hours.
- **Maintainer**: Youngdo Lee, KRSYS Inc., `ydlee@krsys.net`.

### 4-3. WhatsApp·Meta 금지선 준수 (신청서에 반드시 함께 기재)

> **Positioning (EN)**: AIDODO is **not a general-purpose AI assistant**. It is a **business-only agent layer for stores and companies**: reservation, customer-service and cross-border B2B sourcing agents used by consenting store owners and companies. It does not act as a consumer general-purpose chatbot on WhatsApp or Instagram. Every outbound action stops at a request for a human (store owner or desk lead) to approve; no payment, contract, outbound message or publication happens without a human. This complies with the WhatsApp/Instagram/Meta policy line against general-purpose AI assistants.
>
> **포지셔닝 (KO)**: AIDODO는 범용 AI 어시스턴트가 아니라 **매장·기업 전용 예약·CS·B2B 소싱 에이전트**입니다. 업주·기업이 동의한 매장 응대와 거래 조건 조율에만 쓰이며, 소비자용 범용 챗봇으로 동작하지 않습니다. 모든 외부 행동은 사람(매장 사장님·데스크 담당자)의 승인 대기 요청에서 멈춥니다. WhatsApp·Instagram·Meta 정책의 범용 AI 어시스턴트 금지선을 준수합니다.

### 4-4. Meta Muse에서 반드시 확인해야 하는 3가지 (가이드라인 대응)

1. **"끝까지 마무리한다"** — Muse 가이드라인은 결제·확인까지 마무리하지 않고 사용자를 밖으로 보내는 커넥터를 불허한다. AIDODO는 금전 도구가 없으므로(Meta는 금전 이동·거래 도구를 승인하지 않음) **"요청 접수 + 접수번호 발급 + 상태 조회(`aidodo_check_status`) + 문서함(`b2b_upload_document`/`b2b_list_documents`)"** 로 한 사례(case) 안에서 끝까지 이어지게 설계한다. 결제·계약은 사람이 한다는 점을 명시한다.
2. **"브라우저보다 낫다"** — 공개 페이지 래핑이 아닌 실시간 구조화 결과(농축 반환)·다국어 동의어 매칭·실측 AI 인용 시험·접수번호 발급·문서함으로 차이를 설명한다.
3. **민감 쓰기 매번 확인** — `sensitive write` 도구가 0개이므로, 모든 쓰기는 "요청·초안"이고 외부 발송이 없음을 명시한다. 승인은 표시된 내용에만 유효하며 가격·수신자가 바뀌면 새 승인이 필요하다는 Meta 원칙에도 부합한다(가격·수신자를 확정하지 않음).

### 4-5. 보완 필요(제출 전 확인)

- **OAuth 2.0 / PKCE**: Meta Muse 폼은 OAuth with PKCE(또는 API key, Other)를 받는다. 현재 계정 도구는 위임 토큰 방식 → 신청서 "Other — AIDODO delegation token"으로 제출하거나, OAuth 2.0 PKCE 인증 서버를 추가한다(공개 19개 도구는 인증 없이 동작).
- **Meta 계정**: work email(`ydlee@krsys.net`)로 `platform.muse.ai` 로그인(이메일 6자리 코드) → Submit a connector → 1단계 Overview → 2단계 Technical specs → 확인 → Submit for review. **사람 단계.**
- **아이콘**: 512×512 PNG `https://aidodo.kr/assets/ai-icon-512.png` 준비됨.
- **Meta Connector Terms 동의·제출 권한 확인**: 제출자는 회사·브랜드 자산에 대한 제출 권한이 있음을 확인해야 함(대표 이영도).

---

## 5. 공식 MCP Registry (`kr.aidodo/aidodo-mcp`) 확인 사항

### 5-1. Registry API 실측 (2026-12-18)

| 버전 | 게시 시각 | 상태 | Remote | 비고 |
|---|---|---|---|---|
| 1.0.0 | 2026-12-11 | active | `https://b2b-aidodo-api.onrender.com/mcp` | 초기 — 구 주소 |
| 1.1.0 | 2026-12-14 | active | `https://api.aidodo.kr/mcp` | |
| 1.2.0 | 2026-12-14 | active | `https://api.aidodo.kr/mcp` | |
| **1.6.0** | 2026-12-16 | active · **isLatest: true** | `https://api.aidodo.kr/mcp` | **현재 최신 게시본** |
| 1.7.0 | — | **미게시** | — | `work/b2b-aidodo-api/mcp/server.json`에 준비됨 (라이브 서버 1.7.0) |

- 조회: `https://registry.modelcontextprotocol.io/v0/servers?search=kr.aidodo` · 사람용: `https://registry.modelcontextprotocol.io/?q=kr.aidodo`
- 1.6.0 메타: `websiteUrl https://aidodo.kr/mcp/` · publisher `KRSYS Co., Ltd. (주식회사 케이알시스)` · contact `bitcard1@gmail.com` · languages ko/en.
- 도메인 인증 파일: `https://aidodo.kr/.well-known/mcp-registry-auth` HTTP 200 (기존 유지).

### 5-2. 확인·조치 사항

- [x] 이름·도메인 일치: `kr.aidodo/aidodo-mcp` ↔ `aidodo.kr` (도메인 인증 파일 존재, HTTP 200) — 우리 작업에서 `aidodo.kr/.well-known/mcp.json`과 `mcp-registry-auth`가 같은 `.well-known/` 경로에 공존(충돌 없음).
- [x] Remote URL: 1.1.0 이상 모두 `https://api.aidodo.kr/mcp` 단일.
- [ ] **1.7.0 게시**: `server.json`(1.7.0)은 준비돼 있으나 Registry 최신은 아직 1.6.0. 게시 절차는 `work/b2b-aidodo-api/mcp/README.md`(레지스트리 개인키 `work/mcp-registry/.secrets/key.pem`, 도메인 인증) — `b2b-aidodo-api`는 병렬 작업 저장소라 **이번 작업에서는 수정·게시하지 않음**. 다음 작업에서 게시 필요.
- [ ] **1.7.0 server.json 도구 목록 정합**: `work/b2b-aidodo-api/mcp/server.json` 의 `_meta.tools`는 25개 항목(`aidodo_list_services`…`admin_overview`)만 나열 → 라이브 29개(누락: `pro_match_experts`, `geo_visibility_check`, `b2b_upload_document`, `b2b_list_documents`; `b2b_pre_negotiate` 포함 여부는 항목별 확인 필요). 게시 전 29개로 갱신하는 편이 좋다. 또한 `execution_tools.names`가 `kamf_book`, `b2b_request_quote`, `bpo_submit_task` 3개만 적혀 있는데, 실제 실행·브릿지 9종(`kamf_book`, `b2b_request_quote`, `b2b_pre_negotiate`, `bpo_submit_task`, `showcase_memo_save`, `pro_sync_from_showcase`, `kamf_store_upsert`, `sales_draft_opportunity` + 위임 읽기 4)과 불일치 — 설명 정합 권장.
- [x] 접근성: `https://api.aidodo.kr/mcp` `initialize` HTTP 200 · `serverInfo.version 1.7.0` · `tools/list` 29개(실측).
- 참고: 1.0.0의 remote가 구 onrender 주소로 남아 있음(과거 버전, 바꿀 수 없음). 1.1.0 이상이 `api.aidodo.kr/mcp`로 정리돼 있으므로 문제 없으나, 필요하면 노후 버전은 Registry에서 deprecate 검토.
- 이번 작업에서 추가한 기계 판독 파일로 Registry 미등재 서버를 찾는 클라이언트(Google AI Catalog/ARD, MCP Server Card 흐름)도 `https://aidodo.kr/.well-known/ai-catalog.json` → `https://aidodo.kr/.well-known/mcp/server-card.json` → `https://api.aidodo.kr/mcp` 경로로 도달 가능.

---

## 6. 수용 테스트 (Acceptance tests) — 이번 작업에서 실측한 것

| 수용 기준 | 검증 방법 | 결과 |
|---|---|---|
| ① 외부 AI가 `llms.txt`와 `ai-catalog.json`만으로 도구를 발견한다 | 배포 후 `https://aidodo.kr/llms.txt`에서 `api.aidodo.kr/mcp`·`ai-catalog.json`·`.well-known/mcp.json` 링크 확인, `ai-catalog.json` 파싱(29 도구·엔드포인트·정책 링크) | ✅ 배포 후 실측: `ai-catalog.json` 200·JSON 유효·29 도구, `.well-known/mcp.json`·`server-card.json` 200, `llms.txt`(aidodo·b2b)에 `api.aidodo.kr/mcp` 7/4회·onrender 0, `robots.txt`에 Google-Extended·meta-externalagent·facebookexternalhit 허용, meta-externalagent/Googlebot UA 200 (aidodo·b2b) |
| ② 도구 설명만으로 호출 조건을 판단한다 | `ai-catalog.json`의 각 도구에 `when_to_use_ko/en` · `input_required/optional` · `guardrails_ko/en` · `auth` · `scope` · `read_only` · `description_ko/en` 포함. 라이브 도구 description에도 "Use this when…"·"never…" 문구 존재 | ✅ (생성 완료·JSON 유효) |
| ③ 승인 없는 돈·법률 실행이 차단된다 | (a) 결제·송금·계약·메일 발송 도구가 29개 중 0개. (b) `kamf_book`을 토큰 없이 호출 → `isError: true`, `error.code: unauthenticated` ("위임 토큰이 없습니다… kamf:book") — 접수조차 되지 않음. (c) 공개 읽기 도구 `aidodo_list_services`(platform=aidodo)는 토큰 없이 정상 응답(1,633자) | ✅ 실측 (2026-12-18) |
| ④ 공개 읽기 도구가 인증 없이 동작한다 | `initialize` → `tools/list` 29개 → `tools/call aidodo_list_services` 정상 | ✅ 실측 |
| ⑤ 단일 MCP 주소 통일 | `aidodo.kr/llms.txt`·`llms-full.txt`·`b2b/llms.txt`·`b2b-aidodo/llms.txt`·`llms-full.txt` 모두 `https://api.aidodo.kr/mcp`만 사용(구 onrender 주소 제거) | ✅ (grep 확인) |
| ⑥ Google·Meta AI 크롤러 허용 | `aidodo.kr/robots.txt`·`b2b.aidodo.kr/robots.txt`에 Googlebot·Google-Extended·meta-externalagent·facebookexternalhit·GPTBot·ClaudeBot·PerplexityBot `Allow: /` + `Sitemap:` | ✅ (파일 확인, 배포 후 curl) |

---

## 7. 배포 후 라이브 검증 명령 (완료 기준)

```bash
# 1) JSON 발견 파일 (HTTP 200 + 유효 JSON)
curl -sS -o /dev/null -w "ai-catalog: %{http_code}\n" https://aidodo.kr/ai-catalog.json
curl -sS -o /dev/null -w "well-known mcp: %{http_code}\n" https://aidodo.kr/.well-known/mcp.json
curl -sS -o /dev/null -w "well-known ai-catalog: %{http_code}\n" https://aidodo.kr/.well-known/ai-catalog.json
curl -sS -o /dev/null -w "well-known ard: %{http_code}\n" https://aidodo.kr/.well-known/ard.json
curl -sS -o /dev/null -w "server-card: %{http_code}\n" https://aidodo.kr/.well-known/mcp/server-card.json
curl -sS https://aidodo.kr/ai-catalog.json | python3 -m json.tool > /dev/null && echo "ai-catalog JSON OK"
curl -sS https://aidodo.kr/.well-known/mcp.json | python3 -m json.tool > /dev/null && echo "mcp.json JSON OK"

# 2) llms / robots
curl -sS https://aidodo.kr/llms.txt | grep -c "api.aidodo.kr/mcp"
curl -sS https://b2b.aidodo.kr/llms.txt | grep -c "api.aidodo.kr/mcp"
curl -sS https://aidodo.kr/robots.txt | grep -E "Google-Extended|meta-externalagent|facebookexternalhit|Sitemap"
curl -sS https://b2b.aidodo.kr/robots.txt | grep -E "Google-Extended|meta-externalagent|facebookexternalhit|Sitemap"

# 3) 크롤러 User-Agent 응답
curl -sS -A "meta-externalagent/1.1" -o /dev/null -w "meta aidodo: %{http_code}\n" https://aidodo.kr/
curl -sS -A "meta-externalagent/1.1" -o /dev/null -w "meta b2b: %{http_code}\n" https://b2b.aidodo.kr/
curl -sS -A "Googlebot/2.1" -o /dev/null -w "googlebot aidodo: %{http_code}\n" https://aidodo.kr/
curl -sS -A "Googlebot/2.1" -o /dev/null -w "googlebot b2b: %{http_code}\n" https://b2b.aidodo.kr/

# 4) MCP 라이브 재확인
curl -sS -X POST https://api.aidodo.kr/mcp -H 'content-type: application/json' -H 'accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"verify","version":"1.0"}}}' | head -c 400
```

---

## 8. 제출 전 남은 사람 단계 체크리스트

| 디렉터리 | 남은 것 | 필요한 계정/권한 |
|---|---|---|
| Claude 커넥터 | developer portal → Submit new → MCP connector → URL 입력 → 도구 동기화(29개 중 제출 범위 19개 확인) → 테스트 확인 → 제출 | Claude 유료 플랜 계정 |
| ChatGPT 플러그인 | ① OpenAI Platform 조직·사업자 인증 ② MCP 연결·도구 스캔 ③ 포털이 준 도메인 인증 토큰을 `https://aidodo.kr/.well-known/openai-apps-challenge`에 평문 게시 ④ 5 긍정/3 부정 테스트 케이스 입력 ⑤ 60~90초 워크스루 영상 업로드 ⑥ 제출 | OpenAI Platform org owner(또는 api.apps.write) |
| Meta Muse | ① `platform.muse.ai` work-email 로그인(6자리 코드) ② Overview·Technical specs 입력(§4) ③ 아이콘 512×512 ④ 제출 후 3단계 검토 대응 | Meta 계정 (work email) |
| Official MCP Registry | 1.7.0 게시(도구 29개로 server.json 갱신 후), `work/b2b-aidodo-api/mcp/README.md` 절차·레지스트리 키 사용 | 레지스트리 개인키 보유 작업 |

---

## 9. 참고 링크

- AIDODO MCP 안내: https://aidodo.kr/mcp/
- AIDODO AI 카탈로그: https://aidodo.kr/ai-catalog.json · https://aidodo.kr/.well-known/ai-catalog.json · https://aidodo.kr/.well-known/ard.json · https://aidodo.kr/.well-known/mcp.json · https://aidodo.kr/.well-known/mcp/server-card.json
- AIDODO llms: https://aidodo.kr/llms.txt · https://aidodo.kr/llms-full.txt · https://b2b.aidodo.kr/llms.txt
- 정책: https://aidodo.kr/privacy.html · https://aidodo.kr/terms.html · https://b2b.aidodo.kr/privacy.html · https://b2b.aidodo.kr/terms.html
- Official MCP Registry: https://registry.modelcontextprotocol.io/?q=kr.aidodo
- AI Catalog v0.9 명세: https://ai-catalog.io/spec/ · Google Developers Blog(2026-12-14) "Discovery with trust: ARD and AI Catalog" · ARD 명세: https://agenticresourcediscovery.org/
- Claude 커넥터 제출 문서: https://claude.com/docs/connectors/building/submission · 리뷰 기준: https://claude.com/docs/connectors/building/review-criteria
- OpenAI Plugins(remote MCP) 리뷰 요건: https://developers.openai.com/plugins/deploy/app-review · 제출: https://developers.openai.com/plugins/deploy/submission
- Meta Muse Connector: https://platform.muse.ai (제출 폼) · Meta Business Agent Platform: https://ai.meta.com/meta-business-agent/platform/
