# AIDODO AI 발견성·디렉터리 신청본 — 주요 요약 (2026-12-18)

> **갱신(2026-12-18 15:40 KST):** 같은 날 Official MCP Registry에 **1.7.0 게시 완료** — active · isLatest · 29개 도구 · 무토큰 18개(공개 14 + 게스트 2 + 사례키 2) · 위임 토큰 10 · admin 1. 아래 1.6.0 표기는 작성 당시(오전) 기준 기록입니다.

전체 문서: `docs/ai-directory-submissions-2026-12-18.md`

## 핵심 수치 (2026-12-18 라이브 실측)

- **MCP 단일 엔드포인트**: `https://api.aidodo.kr/mcp` (Streamable HTTP · protocol `2025-06-18` · server `1.7.0`)
- **도구 29개**: 읽기 전용 17 · 쓰기 12 (`destructive` 0)
  - 인증: 공개(무토큰) 15 · 게스트/위임 2 · 사례키(`request_id`+이메일) 2 · 위임 토큰(`dt_…`) 9 · admin 1
  - 카테고리: 서비스·요건 2 · 접수·상태 2 · GEO 2 · KAMF 3 · B2B 4 · BPO 1 · PRO 3 · Showcase 2 · 영업·관리 4 · 기업 CS 1 · 무역·조달·DB 5
- **공식 MCP Registry** `kr.aidodo/aidodo-mcp`: active, 최신 게시 **1.6.0**(2026-12-16) · 라이브 1.7.0은 **미게시**(server.json 준비됨, 25개 도구 목록 → 29개로 갱신 필요)
- 기존 기획안의 "도구 26개" 표기는 라이브 실측 **29개**로 정정(거짓 수치 금지).

## 새로 만든/정리한 발견 파일

| 위치 | 내용 |
|---|---|
| `https://aidodo.kr/ai-catalog.json` | 루트 카탈로그 — 도구 29개 한/영 설명·호출 조건·입출력·금지선·정책 링크·포지셔닝·entry(type `application/mcp-server-card+json`) |
| `https://aidodo.kr/.well-known/ai-catalog.json` · `/.well-known/ard.json` | 같은 문서 — AI Catalog v0.9 / ARD 도메인 발견 경로(Google AI Catalog·ARD 대응) |
| `https://aidodo.kr/.well-known/mcp.json` | MCP 발견 문서(엔드포인트·전송·버전·도구 요약·인증·정책) |
| `https://aidodo.kr/.well-known/mcp/server-card.json` | MCP Server Card(SEP-2127·official schema 기반) |
| `https://b2b.aidodo.kr/.well-known/mcp.json` (+ ai-catalog / ard / server-card) | B2B 전용 발견 문서 — 같은 단일 엔드포인트·B2B 관련 14종 도구 안내 |
| `llms.txt` · `llms-full.txt` (aidodo·b2b·b2b 레거시) | MCP 주소 단일화, 도구 29개, 발견 파일·개인정보·이용약관 링크, 금지선·포지셔닝 |
| `robots.txt` (aidodo·b2b) | Googlebot · Google-Extended · meta-externalagent · facebookexternalhit · GPTBot · ClaudeBot · PerplexityBot `Allow: /` + `Sitemap:` |
| `index.html` head (aidodo·b2b) | `<link rel="ai-catalog" ...>` · `<link rel="ard" ...>` · `<link rel="mcp-server" href="https://api.aidodo.kr/mcp">` |
| `mcp/index.html` | 도구 29개 표(전체 29종), Registry 최신 1.6.0/라이브 1.7.0 정정, 발견 파일 링크 |
| `assets/ai-icon-512.png` | 디렉터리 신청용 512×512 아이콘(브랜드 파비콘 마크 기반) |

## 디렉터리 신청본 3종 상태

| 디렉터리 | 신청문 | 차단/보완 사항(사람 단계) |
|---|---|---|
| Claude 커넥터 디렉터리 | 완성(영문 listing copy·use cases·예시 쿼리·수용 테스트) | Claude 유료 플랜 제출 계정. 계정 도구 9+1은 OAuth 2.0 필요 → **공개 19개 도구(무인증)로 먼저 제출** 권고 |
| ChatGPT 앱/커넥터(플러그인) | 완성(listing·긍정 5/부정 3 테스트 케이스·워크스루 스크립트·릴리스 노트) | OpenAI 조직 인증, 포털 도메인 인증 토큰 → `/.well-known/openai-apps-challenge` 게시, 워크스루 영상. 공개 제출은 API키·고정 bearer 불가 → 공개 19개 무인증(`auth.type: none`)로 제출 |
| Meta Muse 커넥터 | 완성(Overview·Technical specs·도구 라벨·데이터 질문지·48시간 사고 통지·금지선) | work email Meta 로그인 후 `platform.muse.ai` 제출. payments **No**, sensitive write **0**. WhatsApp·Meta 범용 AI 금지선 준수 문구 포함. OAuth PKCE 또는 "Other — delegation token" 선택 |

## 검증 결과

- `aidodo_list_services` 토큰 없이 정상 응답 · `kamf_book` 토큰 없이 호출 시 `isError: true` / `unauthenticated` 거절 — "승인 없는 돈·법률 실행 차단" 실측.
- `ai-catalog.json`·`.well-known/mcp.json` JSON 유효, 도구 29개·단일 엔드포인트 확인.
- 배포 후 라이브 curl 검증 명령은 본 문서 §7 참고.
