# 배포·검증 기록 — aidodo.kr (aidodo-lino)

## 2026-12-12 — /intake 12분 진단 설문 서버 접수

- 요약 화면에 **「진단 의뢰 접수하기」** 버튼 추가: 개인정보·비밀유지 동의 체크와 이메일 형식을 확인한 뒤 요약본을 `POST https://api.aidodo.kr/api/rfq` 로 전송(`credentials:'include'`, `site:'aidodo'`, `vertical:'AX 진단 (aidodo.kr/intake)'`).
- 로그인 회원이면 `member_id` 로 귀속되어 `cloud.aidodo.kr/account/?tab=inquiries` 「내 접수 내역」에 표시. 성공 문구는 서버 응답의 확인 메일 발송 여부를 반영한다.
- 공통 위젯 `?v=20261212w2`(허브·intake·mcp·b2b·pro·directory·en), `privacy.html` 개정.
- 검증: 로컬 하네스 POST 201·저장 확인(메일 미설정 경고), 실서버 접수 201. 1440·390 콘솔 에러 0·가로 넘침 0.
