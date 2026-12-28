/* AI 협업방 — 결정론 조율 엔진 (브라우저용 · engine.py 포팅)
 *
 * 원칙
 *  · 판크 명함 1장 ↔ 전용 내부 AI 1개(1:1 논리 바인딩). 각 내부 AI는 자기 주인의 기준(criteria)만 들고 방에 들어온다.
 *  · 엔진은 기준을 읽어 "일정·장소·금액·승인 필요·충돌"을 규칙으로 계산한다(결정론 · 시뮬레이션 모드).
 *  · 합의 카드는 사전 조율 기록이며 계약·발주가 아니다. 기준 초과는 반드시 주인 승인으로 올린다.
 *  · 외부 호출·유료 API 0회. 브라우저 안에서만 계산하고 저장은 localStorage에만 한다.
 */
(function (global) {
  'use strict';

  var SEED = { agents: [{"internal_agent_id":"ia_yeongdo_lee","panc_card_id":"cmvv6c7eb009jnbb2hehlkf2u","panc_card_url":"https://panc.krsys.net/c/cmvv6c7eb009jnbb2hehlkf2u","owner_name":"이영도","owner_title":"케이알시스 의장","organization":"주식회사 케이알시스","card_text":"케이알시스  · 의장","role_summary":"의장 · 최종 승인자","group":"seed","d_code":null,"is_self":true,"card_verified":true,"binding_status":"verified_1to1","criteria":{"role":"의장 · 최종 승인자","budget_cap_krw":5000000,"per_person_cap_krw":100000,"approval_limit_krw":3000000,"allowed_dates":["2027-01-07","2027-01-09","2027-01-15"],"preferred_place":"온라인 화상·광명","forbidden":["일요일","해외 출장","성사 0건 과장"],"notes":"1~3월 오픈테스트 무료 원칙 — 유료 전환은 별도 승인","proposal_krw":null,"offer":{"item":"AX 경영진단 60분 특강","price_krw":1500000,"unit":"총액","vat_included":false,"valid_until":"2027-03-31","lead_time":"예약 후 2주","condition":"정가 200만 원 → 150만 원(VAT 별도)","keywords":["특강","경영진단","axc","교육","진단"],"venue":false}}},{"internal_agent_id":"ia_d1","panc_card_id":"cmxodpv39001cds6zdq51phbe","panc_card_url":"https://panc.krsys.net/c/cmxodpv39001cds6zdq51phbe","owner_name":"고도희","owner_title":"AIDODO AI 아웃소싱 총괄 대표","organization":"AIDODO AI 아웃소싱","card_text":"고도희 · AIDODO AI 아웃소싱 총괄 대표","role_summary":"AI 아웃소싱 총괄 대표 · 실행 책임","group":"boardroom","d_code":"d1","is_self":false,"card_verified":true,"binding_status":"verified_1to1","criteria":{"role":"AI 아웃소싱 총괄 대표 · 실행 책임","budget_cap_krw":6000000,"per_person_cap_krw":null,"approval_limit_krw":5000000,"allowed_dates":["2027-01-07","2027-01-08","2027-01-14"],"preferred_place":"온라인 화상·광명","forbidden":["몰래 자동 가입","대리 명함 생성"],"notes":"1~3월 오픈테스트 무료 · 베테랑 상담원 10명 · PPR 기록","proposal_krw":3960000,"offer":{"item":"AI BPO 2주 파일럿 (2주×4건)","price_krw":3960000,"unit":"총액","vat_included":false,"valid_until":"2027-03-31","lead_time":"착수 후 2주","condition":"파일럿 종료 후 본계약 별도","keywords":["오픈테스트","bpo","파일럿","콜센터","아웃소싱","상담"],"venue":false}}},{"internal_agent_id":"ia_leedongsu","panc_card_id":"cmvuqlmrt001ktzq5hue8ncpr","panc_card_url":"https://panc.krsys.net/c/cmvuqlmrt001ktzq5hue8ncpr","owner_name":"이동수","owner_title":"케이알시스 전략영업본부 본부장/이사","organization":"(주)케이알시스","card_text":"이동수 · 전략영업본부 본부장/이사","role_summary":"전략영업본부 본부장/이사","group":"seed","d_code":null,"is_self":false,"card_verified":true,"binding_status":"verified_1to1","criteria":{"role":"전략영업본부 본부장/이사","budget_cap_krw":4000000,"per_person_cap_krw":70000,"approval_limit_krw":2000000,"allowed_dates":["2027-01-15","2027-01-16"],"preferred_place":"광명·가산","forbidden":["평일 낮","당일 이동"],"notes":"1월 첫 주 결산·영업마감","proposal_krw":null,"offer":null}},{"internal_agent_id":"ia_hwangkyeonghyeon","panc_card_id":null,"panc_card_url":null,"owner_name":"황경현","owner_title":"서울식당 사장 (전북 익산)","organization":"서울식당","card_text":"서울식당 · 사장 (판크 공개 명함 미확인 · 테스트 시드)","role_summary":"서울식당 사장 · 장소·식사 후보","group":"seed","d_code":null,"is_self":false,"card_verified":false,"binding_status":"test_seed_unverified","criteria":{"role":"서울식당 사장 · 장소·식사 후보","budget_cap_krw":null,"per_person_cap_krw":null,"approval_limit_krw":1000000,"allowed_dates":["2027-01-09","2027-01-15","2027-01-16"],"preferred_place":"익산·서울식당","forbidden":["일요일","14:00~17:00 브레이크"],"notes":"단체석·루프탑 있음, 주차 없음 · 월~토 10:30~22:00 · 일요일 휴무","proposal_krw":null,"offer":{"item":"단체 모임 상차림 (생삼겹살·생목살)","price_krw":13000,"unit":"1인당","vat_included":true,"valid_until":"2027-02-28","lead_time":"3일 전 예약","condition":"단체석·루프탑 / 주차 없음 / 일요일 휴무","keywords":["모임","신년","회식","상차림","식사","장소","예약"],"venue":true,"venue_name":"서울식당(익산)","venue_tokens":["서울식당","익산"]}}},{"internal_agent_id":"ia_mabeomseok","panc_card_id":"cmy42h09z14adgvxjd7yjhssa","panc_card_url":"https://panc.krsys.net/c/cmy42h09z14adgvxjd7yjhssa","owner_name":"마범석","owner_title":"디자인웍스 대표 (인테리어 30년)","organization":"디자인웍스","card_text":"디자인웍스 · 대표","role_summary":"디자인웍스 대표 · 인테리어 30년","group":"seed","d_code":null,"is_self":false,"card_verified":true,"binding_status":"verified_1to1","criteria":{"role":"디자인웍스 대표 · 인테리어 30년","budget_cap_krw":20000000,"per_person_cap_krw":80000,"approval_limit_krw":10000000,"allowed_dates":["2027-01-16"],"preferred_place":"익산·광명","forbidden":["평일","당일 이동"],"notes":"1월 15일까지 현장 마감","proposal_krw":null,"offer":{"item":"사무실 인테리어 30평","price_krw":18000000,"unit":"총액","vat_included":false,"valid_until":"2027-01-31","lead_time":"착공 후 45일","condition":"계약금 30% · 잔금 준공 후","keywords":["인테리어","리모델링","시공","사무실","견적"],"venue":false}}},{"internal_agent_id":"ia_d2","panc_card_id":"cmxof3c51009uds6z7w5ejdz4","panc_card_url":"https://panc.krsys.net/c/cmxof3c51009uds6z7w5ejdz4","owner_name":"유진서","owner_title":"B2B 글로벌 소싱·무역 본부장 (27년 차)","organization":"AIDODO 글로벌 소싱·무역 본부","card_text":"유진서 · B2B 글로벌 소싱·무역 본부장 (27년 차)","role_summary":"B2B 글로벌 소싱·무역 본부장 (27년 차)","group":"boardroom","d_code":"d2","is_self":false,"card_verified":true,"binding_status":"verified_1to1","criteria":{"role":"B2B 글로벌 소싱·무역 본부장 (27년 차)","budget_cap_krw":null,"per_person_cap_krw":null,"approval_limit_krw":2000000,"allowed_dates":["2027-01-07","2027-01-12"],"preferred_place":"온라인 화상","forbidden":["성사 0건 과장","대리 명함 생성"],"notes":"B2B 글로벌 소싱·무역 본부 · 2027 1분기 오픈테스트(1~3월 무료) · 시연용 기본 기준","proposal_krw":1200000,"offer":null}},{"internal_agent_id":"ia_d3","panc_card_id":"cmxof678i00azds6zze3tceve","panc_card_url":"https://panc.krsys.net/c/cmxof678i00azds6zze3tceve","owner_name":"차수빈","owner_title":"AX 경영진단·클라우드 본부장 (24년 차)","organization":"AIDODO AX·클라우드 본부","card_text":"차수빈 · AX 경영진단·클라우드 본부장 (24년 차)","role_summary":"AX 경영진단·클라우드 본부장 (24년 차)","group":"boardroom","d_code":"d3","is_self":false,"card_verified":true,"binding_status":"verified_1to1","criteria":{"role":"AX 경영진단·클라우드 본부장 (24년 차)","budget_cap_krw":null,"per_person_cap_krw":null,"approval_limit_krw":2500000,"allowed_dates":["2027-01-07","2027-01-14"],"preferred_place":"온라인 화상","forbidden":["성사 0건 과장"],"notes":"AX 경영진단·클라우드 본부 · 2027 1분기 오픈테스트(1~3월 무료) · 시연용 기본 기준","proposal_krw":2400000,"offer":null}},{"internal_agent_id":"ia_d4","panc_card_id":"cmxof91sm00bkds6z0x65ytl7","panc_card_url":"https://panc.krsys.net/c/cmxof91sm00bkds6z0x65ytl7","owner_name":"배은영","owner_title":"KAMF 매장·소상공인 본부장 (22년 차)","organization":"AIDODO KAMF·소상공인 본부","card_text":"배은영 · KAMF 매장·소상공인 본부장 (22년 차)","role_summary":"KAMF 매장·소상공인 본부장 (22년 차)","group":"boardroom","d_code":"d4","is_self":false,"card_verified":true,"binding_status":"verified_1to1","criteria":{"role":"KAMF 매장·소상공인 본부장 (22년 차)","budget_cap_krw":null,"per_person_cap_krw":null,"approval_limit_krw":2000000,"allowed_dates":["2027-01-07","2027-01-08"],"preferred_place":"온라인 화상","forbidden":["몰래 자동 가입"],"notes":"KAMF 매장·소상공인 본부 · 2027 1분기 오픈테스트(1~3월 무료) · 시연용 기본 기준","proposal_krw":1800000,"offer":null}},{"internal_agent_id":"ia_d5","panc_card_id":"cmxofc2na00c3ds6zbgyaaogp","panc_card_url":"https://panc.krsys.net/c/cmxofc2na00c3ds6zbgyaaogp","owner_name":"문서아","owner_title":"GEO AI검색·플랫폼 기술 본부장 (23년 차)","organization":"AIDODO GEO·플랫폼 기술 본부","card_text":"문서아 · GEO AI검색·플랫폼 기술 본부장 (23년 차)","role_summary":"GEO AI검색·플랫폼 기술 본부장 (23년 차)","group":"boardroom","d_code":"d5","is_self":false,"card_verified":true,"binding_status":"verified_1to1","criteria":{"role":"GEO AI검색·플랫폼 기술 본부장 (23년 차)","budget_cap_krw":null,"per_person_cap_krw":null,"approval_limit_krw":2000000,"allowed_dates":["2027-01-07","2027-01-12"],"preferred_place":"온라인 화상","forbidden":["성사 0건 과장"],"notes":"GEO AI검색·플랫폼 기술 본부 · 2027 1분기 오픈테스트(1~3월 무료) · 시연용 기본 기준","proposal_krw":1500000,"offer":null}},{"internal_agent_id":"ia_d6","panc_card_id":"cmxofeq5d00cpds6zykb7leoq","panc_card_url":"https://panc.krsys.net/c/cmxofeq5d00cpds6zykb7leoq","owner_name":"송채원","owner_title":"통합 AI 고객센터 본부장 (21년 차)","organization":"AIDODO 통합 AI 고객센터 본부","card_text":"송채원 · 통합 AI 고객센터 본부장 (21년 차)","role_summary":"통합 AI 고객센터 본부장 (21년 차)","group":"boardroom","d_code":"d6","is_self":false,"card_verified":true,"binding_status":"verified_1to1","criteria":{"role":"통합 AI 고객센터 본부장 (21년 차)","budget_cap_krw":null,"per_person_cap_krw":null,"approval_limit_krw":1500000,"allowed_dates":["2027-01-07","2027-01-08"],"preferred_place":"온라인 화상","forbidden":["몰래 자동 가입"],"notes":"통합 AI 고객센터 본부 · 2027 1분기 오픈테스트(1~3월 무료) · 시연용 기본 기준","proposal_krw":900000,"offer":null}},{"internal_agent_id":"ia_d7","panc_card_id":"cmxohywnm00tdds6zr58ni600","panc_card_url":"https://panc.krsys.net/c/cmxohywnm00tdds6zr58ni600","owner_name":"최유진","owner_title":"비수탁 결제·정산 본부장","organization":"AIDODO 결제·정산 본부","card_text":"최유진 · 비수탁 결제·정산 본부장","role_summary":"비수탁 결제·정산 본부장","group":"boardroom","d_code":"d7","is_self":false,"card_verified":true,"binding_status":"verified_1to1","criteria":{"role":"비수탁 결제·정산 본부장","budget_cap_krw":null,"per_person_cap_krw":null,"approval_limit_krw":1000000,"allowed_dates":["2027-01-07","2027-01-14"],"preferred_place":"온라인 화상","forbidden":["대리 명함 생성"],"notes":"비수탁 결제·정산 본부 · 2027 1분기 오픈테스트(1~3월 무료) · 시연용 기본 기준","proposal_krw":600000,"offer":null}},{"internal_agent_id":"ia_d8","panc_card_id":"cmxoi77a700v2ds6z9h2gmp5v","panc_card_url":"https://panc.krsys.net/c/cmxoi77a700v2ds6z9h2gmp5v","owner_name":"정하영","owner_title":"PRO 전문가 마켓 본부장","organization":"AIDODO PRO 전문가 마켓 본부","card_text":"정하영 · PRO 전문가 마켓 본부장","role_summary":"PRO 전문가 마켓 본부장","group":"boardroom","d_code":"d8","is_self":false,"card_verified":true,"binding_status":"verified_1to1","criteria":{"role":"PRO 전문가 마켓 본부장","budget_cap_krw":null,"per_person_cap_krw":null,"approval_limit_krw":1500000,"allowed_dates":["2027-01-08","2027-01-12"],"preferred_place":"온라인 화상","forbidden":["금지어 사용"],"notes":"PRO 전문가 마켓 본부 · 2027 1분기 오픈테스트(1~3월 무료) · 시연용 기본 기준","proposal_krw":1000000,"offer":null}},{"internal_agent_id":"ia_d9","panc_card_id":"cmxoifbva00wtds6z6b7wov72","panc_card_url":"https://panc.krsys.net/c/cmxoifbva00wtds6z6b7wov72","owner_name":"강수연","owner_title":"쇼케이스 일기·데이터 본부장","organization":"AIDODO 쇼케이스 본부","card_text":"강수연 · 쇼케이스 일기·데이터 본부장","role_summary":"쇼케이스 일기·데이터 본부장","group":"boardroom","d_code":"d9","is_self":false,"card_verified":true,"binding_status":"verified_1to1","criteria":{"role":"쇼케이스 일기·데이터 본부장","budget_cap_krw":null,"per_person_cap_krw":null,"approval_limit_krw":1500000,"allowed_dates":["2027-01-07","2027-01-14"],"preferred_place":"온라인 화상","forbidden":["성사 0건 과장"],"notes":"쇼케이스 일기·데이터 본부 · 2027 1분기 오픈테스트(1~3월 무료) · 시연용 기본 기준","proposal_krw":1000000,"offer":null}},{"internal_agent_id":"ia_d10","panc_card_id":"cmxtj7t2h01eliuvecjv0b7vi","panc_card_url":"https://panc.krsys.net/c/cmxtj7t2h01eliuvecjv0b7vi","owner_name":"Marcus Vance","owner_title":"AIDODO Trade 글로벌 AI 무역장터 본부장","organization":"AIDODO Trade 글로벌 AI 무역장터","card_text":"Marcus Vance · AIDODO Trade 글로벌 AI 무역장터 본부장","role_summary":"AIDODO Trade 글로벌 AI 무역장터 본부장","group":"boardroom","d_code":"d10","is_self":false,"card_verified":true,"binding_status":"verified_1to1","criteria":{"role":"AIDODO Trade 글로벌 AI 무역장터 본부장","budget_cap_krw":null,"per_person_cap_krw":null,"approval_limit_krw":2000000,"allowed_dates":["2027-01-12","2027-01-14"],"preferred_place":"온라인 화상","forbidden":["성사 0건 과장"],"notes":"AIDODO Trade 글로벌 AI 무역장터 본부 · 2027 1분기 오픈테스트(1~3월 무료) · 시연용 기본 기준","proposal_krw":2000000,"offer":null}},{"internal_agent_id":"ia_d11","panc_card_id":"cmxtnpjr001siiuvemgsn7ne8","panc_card_url":"https://panc.krsys.net/c/cmxtnpjr001siiuvemgsn7ne8","owner_name":"오태훈","owner_title":"AIDODO AI 플랫폼·개발·인프라 본부장 (24년 차)","organization":"AIDODO AI 플랫폼·개발·인프라 본부","card_text":"오태훈 · AIDODO AI 플랫폼·개발·인프라 본부장 (24년 차)","role_summary":"AIDODO AI 플랫폼·개발·인프라 본부장 (24년 차)","group":"boardroom","d_code":"d11","is_self":false,"card_verified":true,"binding_status":"verified_1to1","criteria":{"role":"AIDODO AI 플랫폼·개발·인프라 본부장 (24년 차)","budget_cap_krw":null,"per_person_cap_krw":null,"approval_limit_krw":3000000,"allowed_dates":["2027-01-07","2027-01-08"],"preferred_place":"온라인 화상","forbidden":["몰래 자동 가입"],"notes":"AI 플랫폼·개발·인프라 본부 · 2027 1분기 오픈테스트(1~3월 무료) · 시연용 기본 기준","proposal_krw":3000000,"offer":null}},{"internal_agent_id":"ia_d12","panc_card_id":"cmxvsve8q0gahiuvestz28ykp","panc_card_url":"https://panc.krsys.net/c/cmxvsve8q0gahiuvestz28ykp","owner_name":"윤지호","owner_title":"AIDODO 글로벌 고용·체류(Job) 본부장 (23년 차)","organization":"AIDODO 글로벌 고용·체류(Job) 본부","card_text":"윤지호 · AIDODO 글로벌 고용·체류(Job) 본부장 (23년 차)","role_summary":"AIDODO 글로벌 고용·체류(Job) 본부장 (23년 차)","group":"boardroom","d_code":"d12","is_self":false,"card_verified":true,"binding_status":"verified_1to1","criteria":{"role":"AIDODO 글로벌 고용·체류(Job) 본부장 (23년 차)","budget_cap_krw":null,"per_person_cap_krw":null,"approval_limit_krw":1500000,"allowed_dates":["2027-01-07","2027-01-12"],"preferred_place":"온라인 화상","forbidden":["대리 명함 생성"],"notes":"글로벌 고용·체류(Job) 본부 · 2027 1분기 오픈테스트(1~3월 무료) · 시연용 기본 기준","proposal_krw":1200000,"offer":null}}] };

  var LEGAL_NOTICE = '이 카드는 사전 조율 기록이며 계약·발주가 아닙니다. 발주는 승인 후 별도 절차로 확정됩니다.';
  var SOURCE_NOTICE = '판크 명함은 대화 창구이며, 조율·거래 기록의 정본은 AIDODO DB에 보관됩니다.';
  var PROTO_NOTICE = '1단계 시제품 · 외부 발송·결제·유료 API 0회 · 모든 방은 시연용 테스트 데이터입니다. ' +
    '주인 승인 버튼은 시제품 기록이며 실제 계약·발주 효력이 없습니다.';
  var SELF_AGENT_ID = 'ia_yeongdo_lee';
  var SELF_OWNER = '이영도';

  var STAGES = [
    { id: 'stage1', step: 1, label: '1단계 · 이영도 ↔ 고도희', desc: '의장 ↔ 총괄 대표(d1) 2인방 · 기본 첫 방',
      participant_ids: ['ia_yeongdo_lee', 'ia_d1'], default_topic: '2027년 1분기 오픈테스트 일정·예산 조율' },
    { id: 'stage2', step: 2, label: '2단계 · 본부장 12명 (d1~d12)', desc: 'AIDODO 본부장 미팅방 12명',
      participant_ids: ['ia_d1', 'ia_d2', 'ia_d3', 'ia_d4', 'ia_d5', 'ia_d6', 'ia_d7', 'ia_d8', 'ia_d9', 'ia_d10', 'ia_d11', 'ia_d12'],
      default_topic: '2027년 1분기 오픈테스트 실행계획·예산 조율' },
    { id: 'stage3', step: 3, label: '3단계 · 이영도 ↔ 이동수', desc: '케이알시스 의장 ↔ 전략영업본부 본사 2인방',
      participant_ids: ['ia_yeongdo_lee', 'ia_leedongsu'], default_topic: '신년 모임 일정·장소·예산 조율' },
    { id: 'stage4', step: 4, label: '4단계 · 4인방 (+황경현·마범석)', desc: '이영도·이동수·황경현(서울식당)·마범석(디자인웍스)',
      participant_ids: ['ia_yeongdo_lee', 'ia_leedongsu', 'ia_hwangkyeonghyeon', 'ia_mabeomseok'], default_topic: '신년 모임 일정·장소·예산 조율' },
    { id: 'buydesk', step: 5, label: '이후 · BUYDESK (병원 1·품목 1·공급사 3)', desc: '확장 예정 — 이 시제품 범위 밖',
      participant_ids: [], default_topic: '', disabled: true }
  ];

  var WEEKDAY_KO = ['월', '화', '수', '목', '금', '토', '일'];
  var SCHEDULE_WORDS = ['일정', '날짜', '시간', '모임', '회식', '신년', '장소', '예약', '약속', '미팅', '회의', '계획'];
  var QUOTE_WORDS = ['견적', '단가', '비교', '구매', '납품', '인테리어', '용지', '도입', '비용', '발주', '시공'];
  var FIELD_LABELS = {
    budget_cap_krw: '예산 상한', per_person_cap_krw: '1인당 상한', approval_limit_krw: '승인 한도',
    allowed_dates: '가능 일정', preferred_place: '선호 장소', forbidden: '금지 조건',
    notes: '메모', proposal_krw: '제안 금액'
  };

  /* 크레딧 미리보기(추정) — 시연 기간 무료. 표시 전용 추정치이며 실제 과금·결제 로직 없음. */
  var CREDIT_PREVIEW_RATES = { conversation: 0, failure: 0, quote_response: 20, compare_table: 50, approval: 20 };
  var CREDIT_UNIT_KRW_EST = 100;
  var CREDIT_PREVIEW_FREE_DEMO = true;
  var CREDIT_PREVIEW_NOTE = '1크레딧=100원(추정) · 실제 과금은 없으며, 끝난 결과 단위로만 차감하는 방식 미리보기입니다.';
  var CREDIT_PREVIEW_HOME = '크레딧 미리보기(추정): 대화 0 · 실패 0 · 견적 응답 20/곳 · 비교표 50 · 승인 20 (시연 기간 무료)';

  /* ------------------------------------------------------------------ */
  /* 기본 포맷 도우미                                                     */
  /* ------------------------------------------------------------------ */
  function won(n) {
    if (n === null || n === undefined || n === '') return '—';
    var num = Math.trunc(Number(n));
    if (!isFinite(num)) return '—';
    var neg = num < 0; num = Math.abs(num);
    var s = String(num).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (neg ? '-' : '') + s + '원';
  }

  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  function isValidIso(iso) {
    var p = String(iso).split('-');
    if (p.length !== 3) return false;
    var y = +p[0], m = +p[1], d = +p[2];
    if (!y || !m || !d) return false;
    var dt = new Date(Date.UTC(y, m - 1, d));
    return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
  }

  function fmtDate(iso) {
    try {
      var p = String(iso).split('-');
      var y = +p[0], m = +p[1], d = +p[2];
      var wd = new Date(Date.UTC(y, m - 1, d)).getUTCDay(); // 0=Sun
      return m + '/' + d + '(' + WEEKDAY_KO[(wd + 6) % 7] + ')';
    } catch (e) { return iso; }
  }

  function shortDates(dates) {
    if (!dates || !dates.length) return '제한 없음';
    return dates.map(fmtDate).join('·');
  }

  /* Python json.dumps(sort_keys=True, ensure_ascii=False) 와 같은 정규 문자열 */
  function pyJson(v) {
    if (v === null || v === undefined) return 'null';
    if (typeof v === 'boolean') return v ? 'true' : 'false';
    if (typeof v === 'number') return String(v);
    if (typeof v === 'string') return JSON.stringify(v);
    if (Array.isArray(v)) return '[' + v.map(pyJson).join(', ') + ']';
    var keys = Object.keys(v).sort();
    return '{' + keys.map(function (k) { return JSON.stringify(k) + ': ' + pyJson(v[k]); }).join(', ') + '}';
  }

  /* 동기 SHA-256 (criteria_hash · context_digest — Python criteria_hash 와 동일값) */
  function sha256Hex(ascii) {
    var s = unescape(encodeURIComponent(ascii));
    var K = [
      0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
      0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
      0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
      0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
      0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
    ];
    var H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    var bytes = [];
    for (var i = 0; i < s.length; i++) bytes.push(s.charCodeAt(i) & 0xff);
    var bitLen = bytes.length * 8;
    bytes.push(0x80);
    while (bytes.length % 64 !== 56) bytes.push(0);
    for (var sh = 56; sh >= 0; sh -= 8) bytes.push((Math.floor(bitLen / Math.pow(2, sh))) & 0xff);
    function rotr(x, n) { return (x >>> n) | (x << (32 - n)); }
    for (var off = 0; off < bytes.length; off += 64) {
      var W = new Array(64);
      for (i = 0; i < 16; i++) W[i] = ((bytes[off + i * 4] << 24) | (bytes[off + i * 4 + 1] << 16) | (bytes[off + i * 4 + 2] << 8) | bytes[off + i * 4 + 3]) | 0;
      for (i = 16; i < 64; i++) {
        var s0 = rotr(W[i - 15], 7) ^ rotr(W[i - 15], 18) ^ (W[i - 15] >>> 3);
        var s1 = rotr(W[i - 2], 17) ^ rotr(W[i - 2], 19) ^ (W[i - 2] >>> 10);
        W[i] = (W[i - 16] + s0 + W[i - 7] + s1) | 0;
      }
      var a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
      for (i = 0; i < 64; i++) {
        var S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        var ch = (e & f) ^ ((~e) & g);
        var t1 = (h + S1 + ch + K[i] + W[i]) | 0;
        var S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        var maj = (a & b) ^ (a & c) ^ (b & c);
        var t2 = (S0 + maj) | 0;
        h = g; g = f; f = e; e = (d + t1) | 0;
        d = c; c = b; b = a; a = (t1 + t2) | 0;
      }
      H[0] = (H[0] + a) | 0; H[1] = (H[1] + b) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0;
      H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
    }
    return H.map(function (x) { return ('00000000' + (x >>> 0).toString(16)).slice(-8); }).join('');
  }

  function criteriaHash(criteria) {
    return sha256Hex(pyJson(criteria)).slice(0, 16);
  }

  function classifyTopic(topic) {
    var t = String(topic || '').toLowerCase();
    var hasS = SCHEDULE_WORDS.some(function (w) { return t.indexOf(w) >= 0; });
    var hasQ = QUOTE_WORDS.some(function (w) { return t.indexOf(w) >= 0; });
    if (hasS && !hasQ) return 'schedule';
    if (hasQ && !hasS) return 'quote';
    if (hasS && hasQ) return 'schedule';
    return 'general';
  }

  function tokens(text) {
    if (!text) return [];
    var out = [];
    String(text).replace(/\//g, '·').replace(/,/g, '·').split('·').forEach(function (part) {
      var p = part.trim();
      if (p && out.indexOf(p) < 0) out.push(p);
    });
    return out;
  }

  function offerMatches(offer, topic) {
    if (!offer) return false;
    var t = String(topic || '').toLowerCase();
    var kws = offer.keywords || [];
    return kws.some(function (k) { return t.indexOf(String(k).toLowerCase()) >= 0; });
  }

  /* ------------------------------------------------------------------ */
  /* 1:1 격리                                                           */
  /* ------------------------------------------------------------------ */
  function buildAgentContext(agent, topic, publicTranscript, roomNote) {
    var own = agent.criteria;
    return {
      internal_agent_id: agent.internal_agent_id,
      panc_card_id: agent.panc_card_id || null,
      owner: agent.owner_name,
      owner_title: agent.owner_title || null,
      organization: agent.organization || null,
      role_summary: agent.role_summary || null,
      my_criteria: own,
      criteria_hash: criteriaHash(own),
      room_topic: topic,
      room_note: roomNote === undefined ? null : roomNote,
      public_transcript: (publicTranscript || []).slice(),
      isolation: 'SELF_ONLY — 내 주인 기준 1세트만 포함. 타 참여자 기준·기억은 컨텍스트에 없음.'
    };
  }

  function isolationViolations(agent, contextText, allAgents) {
    var me = agent.internal_agent_id;
    var ownBlob = pyJson(agent.criteria || {});
    var bad = [];
    (allAgents || []).forEach(function (other) {
      if (other.internal_agent_id === me) return;
      var oc = other.criteria || {};
      var probes = [];
      if (oc.notes) probes.push(['notes', String(oc.notes)]);
      if (oc.preferred_place) probes.push(['preferred_place', String(oc.preferred_place)]);
      (oc.forbidden || []).forEach(function (f) { probes.push(['forbidden', String(f)]); });
      probes.forEach(function (pr) {
        if (!pr[1] || ownBlob.indexOf(pr[1]) >= 0) return;
        if (contextText.indexOf(pr[1]) >= 0) bad.push({ other: other.internal_agent_id, field: pr[0], value: pr[1] });
      });
    });
    return bad;
  }

  /* ------------------------------------------------------------------ */
  /* 사람(주인) 직접 말하기 — 일정·예산·장소 지시 파싱                     */
  /* ------------------------------------------------------------------ */
  var DATE_ISO_RE = /(20\d\d)[-./](\d{1,2})[-./](\d{1,2})/;
  var DATE_MD_RE = /(?<!\d)(\d{1,2})\s*(?:\/|월)\s*(\d{1,2})\s*일?/;
  var MONEY_RE = /(\d[\d,.]*)\s*(만|천)?\s*원/;

  function placeTokensOf(participants) {
    var toks = [];
    (participants || []).forEach(function (p) {
      var c = p.criteria || {};
      tokens(c.preferred_place).forEach(function (t) { if (toks.indexOf(t) < 0) toks.push(t); });
      var off = c.offer || {};
      if (off.venue) {
        (off.venue_tokens || []).forEach(function (t) { if (toks.indexOf(t) < 0) toks.push(t); });
        if (off.venue_name && toks.indexOf(off.venue_name) < 0) toks.push(off.venue_name);
      }
    });
    return toks;
  }

  function parseDirective(text, participants) {
    var t = String(text || '').trim();
    if (!t) return null;
    var iso = t.match(DATE_ISO_RE);
    if (iso) {
      var d = iso[1] + '-' + pad2(+iso[2]) + '-' + pad2(+iso[3]);
      if (isValidIso(d)) return { kind: 'date', value: d, label: '일정 ' + fmtDate(d) };
    }
    var md = t.match(DATE_MD_RE);
    if (md) {
      var mo = +md[1], dd = +md[2];
      if (mo >= 1 && mo <= 12 && dd >= 1 && dd <= 31) {
        var d2 = '2027-' + pad2(mo) + '-' + pad2(dd);
        if (isValidIso(d2)) return { kind: 'date', value: d2, label: '일정 ' + fmtDate(d2) };
      }
    }
    var mny = t.match(MONEY_RE);
    if (mny) {
      var raw = mny[1].replace(/,/g, '').replace(/\.$/, '');
      var val = parseFloat(raw);
      if (!isNaN(val)) {
        var mult = mny[2] === '만' ? 10000 : mny[2] === '천' ? 1000 : 1;
        var amount = Math.trunc(val * mult);
        if (amount > 0) return { kind: 'budget', value: amount, label: '예산 ' + won(amount) };
      }
    }
    if (participants) {
      var pt = placeTokensOf(participants);
      for (var i = 0; i < pt.length; i++) {
        if (pt[i] && t.indexOf(pt[i]) >= 0) return { kind: 'place', value: pt[i], label: '장소 ' + pt[i] };
      }
    }
    return { kind: 'note', value: null, label: '사람 메모' };
  }

  /* 크레딧 미리보기(추정) — 끝난 결과 단위(비교표·견적 응답·승인)로 예상 크레딧을 계산한다.
   *  · 대화(단순 조율 말풍선)·실패·미응답 → 0크레딧
   *  · 비교표 1회 → 50크레딧 · 견적 응답(비교표 offer 행) 1곳당 → 20크레딧 · 승인 1건당 → 20크레딧
   *  미리보기 배지 전용이며 실제 차감·결제는 없다(시연 기간 무료). */
  function creditPreview(compare, approvals) {
    compare = compare || [];
    approvals = approvals || [];
    var offers = compare.filter(function (r) { return r.kind === 'offer'; });
    var lines = [], bits = [], total = 0;
    if (compare.length) {
      var c1 = CREDIT_PREVIEW_RATES.compare_table;
      total += c1;
      lines.push({ key: 'compare_table', label: '비교표', count: 1, unit: c1, credits: c1 });
      bits.push('비교표 ' + c1);
    }
    if (offers.length) {
      var c2 = CREDIT_PREVIEW_RATES.quote_response * offers.length;
      total += c2;
      lines.push({ key: 'quote_response', label: '견적 응답', count: offers.length, unit: CREDIT_PREVIEW_RATES.quote_response, credits: c2 });
      bits.push('견적 응답 ' + offers.length + '곳 ' + c2);
    }
    if (approvals.length) {
      var c3 = CREDIT_PREVIEW_RATES.approval * approvals.length;
      total += c3;
      lines.push({ key: 'approval', label: '승인', count: approvals.length, unit: CREDIT_PREVIEW_RATES.approval, credits: c3 });
      bits.push('승인 ' + approvals.length + '건 ' + c3);
    }
    var zeroNote = '대화 0 · 실패·미응답 0';
    var breakdown = (bits.length ? bits.join(' + ') + ' · ' : '') + zeroNote;
    return {
      preview: true, estimated: true, free_demo: CREDIT_PREVIEW_FREE_DEMO,
      total_credits: total, unit_krw_est: CREDIT_UNIT_KRW_EST, total_krw_est: total * CREDIT_UNIT_KRW_EST,
      badge_label: '예상 차감(추정) ' + total + '크레딧 · 시연 기간 무료',
      breakdown_label: breakdown, lines: lines,
      zero_rules: { conversation: 0, failure: 0 }, note: CREDIT_PREVIEW_NOTE, home_line: CREDIT_PREVIEW_HOME
    };
  }

  /* ------------------------------------------------------------------ */
  /* 평가 — 기준 → 합의·충돌·승인 필요                                    */
  /* ------------------------------------------------------------------ */
  function evaluate(participantsIn, topic, directive) {
    var participants = participantsIn;
    var n = participants.length;
    var kind = classifyTopic(topic);

    if (directive && directive.kind === 'budget') {
      participants = participants.map(function (p) { return JSON.parse(JSON.stringify(p)); });
      participants.forEach(function (p) {
        if (p.is_self) {
          var c = p.criteria;
          c.approval_limit_krw = Math.max(parseInt(c.approval_limit_krw || 0, 10), Number(directive.value));
          c.budget_cap_krw = Math.max(parseInt(c.budget_cap_krw || 0, 10), Number(directive.value));
        }
      });
    }

    var approvals = [];
    var conflicts = [];
    var items = [];
    var votes = {};
    var withDates = [];

    function aid(p) { return p.internal_agent_id; }

    /* ---------- 1) 일정 ---------- */
    var dateState = null, dateValue = null, dateNote = '';
    if (kind === 'schedule' || kind === 'general') {
      withDates = participants.filter(function (p) { return p.criteria.allowed_dates && p.criteria.allowed_dates.length; });
      if (directive && directive.kind === 'date') {
        var dd = directive.value;
        votes = {};
        withDates.forEach(function (p) {
          p.criteria.allowed_dates.forEach(function (d) { (votes[d] = votes[d] || []).push(p); });
        });
        var supportersD = withDates.filter(function (p) { return p.criteria.allowed_dates.indexOf(dd) >= 0; });
        var exceptionsD = withDates.filter(function (p) { return supportersD.indexOf(p) < 0; });
        dateValue = dd;
        if (!withDates.length || !exceptionsD.length) {
          dateState = 'agreed';
          dateNote = '사람 직접 지시 · 전원 가능';
        } else {
          dateState = 'provisional';
          dateNote = '사람 직접 지시 · 기준 외: ' + exceptionsD.map(function (p) { return p.owner_name; }).join(', ');
          exceptionsD.forEach(function (p) {
            approvals.push({
              owner_agent_id: aid(p), owner_name: p.owner_name, kind: 'date',
              title: '일정 예외 승인 · ' + fmtDate(dd),
              reason: '사람 지시 일정 ' + fmtDate(dd) + ' — ' + p.owner_name + ' 기준 가능 일정은 ' +
                shortDates(p.criteria.allowed_dates) + '뿐 → 주인 승인 필요',
              amount_krw: null
            });
          });
        }
      } else if (withDates.length) {
        votes = {};
        withDates.forEach(function (p) {
          p.criteria.allowed_dates.forEach(function (d) { (votes[d] = votes[d] || []).push(p); });
        });
        var common = withDates[0].criteria.allowed_dates.slice();
        withDates.slice(1).forEach(function (p) {
          common = common.filter(function (d) { return p.criteria.allowed_dates.indexOf(d) >= 0; });
        });
        if (common.length) {
          var chosen = common.slice().sort()[0];
          dateState = 'agreed'; dateValue = chosen;
          dateNote = '참여 ' + withDates.length + '명 전원 가능';
        } else {
          var dkeys = Object.keys(votes).sort(function (a, b) {
            if (votes[a].length !== votes[b].length) return votes[b].length - votes[a].length;
            return a < b ? -1 : a > b ? 1 : 0;
          });
          var chosen2 = dkeys[0];
          var supporters2 = votes[chosen2];
          var exceptions2 = withDates.filter(function (p) { return supporters2.indexOf(p) < 0; });
          if (supporters2.length >= Math.max(2, Math.floor((n + 1) / 2)) && exceptions2.length > 0) {
            dateState = 'provisional'; dateValue = chosen2;
            dateNote = supporters2.length + '/' + withDates.length + '명 가능 · 기준 외: ' +
              exceptions2.map(function (p) { return p.owner_name; }).join(', ');
            exceptions2.forEach(function (p) {
              approvals.push({
                owner_agent_id: aid(p), owner_name: p.owner_name, kind: 'date',
                title: '일정 예외 승인 · ' + fmtDate(chosen2),
                reason: p.owner_name + ' 기준 가능 일정은 ' + shortDates(p.criteria.allowed_dates) + '뿐 — ' +
                  fmtDate(chosen2) + ' 진행은 주인 승인 필요',
                amount_krw: null
              });
            });
          } else {
            dateState = 'conflict'; dateValue = null;
            conflicts.push({
              kind: 'date', title: '일정 교집합 없음',
              detail: '가능 일정 교집합이 없습니다 — ' + withDates.map(function (p) {
                return p.owner_name + ': ' + shortDates(p.criteria.allowed_dates);
              }).join(' / '),
              owner_agent_id: null, owner_name: '참여자 공통'
            });
          }
        }
      }
      if (dateState) {
        items.push({ key: 'date', label: '일정', value: dateValue ? fmtDate(dateValue) : '미정', state: dateState, note: dateNote });
      }
    }

    /* ---------- 2) 장소 ---------- */
    var placeState = null, placeValue = null, placeNote = '';
    var venueOffer = null, venueOwner = null;
    if (kind === 'schedule' || kind === 'general') {
      if (directive && directive.kind === 'place') {
        var tok = directive.value;
        var exceptionsP = participants.filter(function (p) {
          return (p.criteria.preferred_place || '').indexOf(tok) < 0;
        });
        placeValue = tok;
        if (!exceptionsP.length) {
          placeState = 'agreed'; placeNote = '사람 직접 지시 · 전원 선호 일치';
        } else {
          placeState = 'provisional';
          placeNote = '사람 직접 지시 · 기준 외: ' + exceptionsP.map(function (p) { return p.owner_name; }).join(', ');
          exceptionsP.forEach(function (p) {
            approvals.push({
              owner_agent_id: aid(p), owner_name: p.owner_name, kind: 'place',
              title: '장소 예외 승인 · ' + tok,
              reason: "사람 지시 장소 '" + tok + "' — " + p.owner_name + ' 기준 선호 장소는 ' +
                "'" + p.criteria.preferred_place + "' → 주인 승인 필요",
              amount_krw: null
            });
          });
        }
      }
      for (var vi = 0; vi < participants.length; vi++) {
        var pv = participants[vi];
        var offv = pv.criteria.offer;
        if (offv && offv.venue && offerMatches(offv, topic)) { venueOffer = offv; venueOwner = pv; break; }
      }
      if (placeState) {
        /* 사람 직접 지시가 이미 장소를 정함 */
      } else if (venueOffer) {
        var vname = venueOffer.venue_name || venueOffer.item;
        var rawVt = venueOffer.venue_tokens || vname;
        var vtoks = Array.isArray(rawVt) ? rawVt : tokens(rawVt);
        var vtokens = [vname].concat(vtoks);
        var exceptionsV = participants.filter(function (p) {
          return !vtokens.some(function (t2) { return t2 && (p.criteria.preferred_place || '').indexOf(t2) >= 0; });
        });
        placeValue = vname;
        if (!exceptionsV.length) {
          placeState = 'agreed'; placeNote = '전원 선호 지역과 일치';
        } else {
          placeState = 'provisional';
          placeNote = '선호 장소 기준 외: ' + exceptionsV.map(function (p) { return p.owner_name; }).join(', ');
          exceptionsV.forEach(function (p) {
            approvals.push({
              owner_agent_id: aid(p), owner_name: p.owner_name, kind: 'place',
              title: '장소 예외 승인 · ' + vname,
              reason: p.owner_name + " 기준 선호 장소는 '" + p.criteria.preferred_place + "' — " + vname + ' 진행은 주인 승인 필요',
              amount_krw: null
            });
          });
        }
      } else {
        var vote = {};
        var vorder = [];
        participants.forEach(function (p) {
          tokens(p.criteria.preferred_place).forEach(function (t3) {
            if (!vote[t3]) { vote[t3] = []; vorder.push(t3); }
            vote[t3].push(p);
          });
        });
        if (vorder.length) {
          var inter = tokens(participants[0].criteria.preferred_place).slice();
          participants.slice(1).forEach(function (p) {
            var ptk = tokens(p.criteria.preferred_place);
            inter = inter.filter(function (t4) { return ptk.indexOf(t4) >= 0; });
          });
          var commonPl = null;
          if (inter.length) {
            commonPl = inter.slice().sort(function (a, b) { return vorder.indexOf(a) - vorder.indexOf(b); })[0];
          }
          if (commonPl) {
            placeState = 'agreed'; placeValue = commonPl; placeNote = '전원 공통';
          } else {
            var best = vorder.slice().sort(function (a, b) {
              if (vote[a].length !== vote[b].length) return vote[b].length - vote[a].length;
              return vorder.indexOf(a) - vorder.indexOf(b);
            })[0];
            var supportersPl = vote[best];
            var exceptionsPl = participants.filter(function (p) { return supportersPl.indexOf(p) < 0; });
            if (supportersPl.length >= Math.max(2, Math.floor((n + 1) / 2))) {
              placeState = 'provisional'; placeValue = best;
              placeNote = supportersPl.length + '/' + n + '명 지지 · 기준 외: ' +
                exceptionsPl.map(function (p) { return p.owner_name; }).join(', ');
              exceptionsPl.forEach(function (p) {
                approvals.push({
                  owner_agent_id: aid(p), owner_name: p.owner_name, kind: 'place',
                  title: '장소 예외 승인 · ' + best,
                  reason: p.owner_name + " 기준 선호 장소는 '" + p.criteria.preferred_place + "' — " + best + ' 진행은 주인 승인 필요',
                  amount_krw: null
                });
              });
            } else {
              placeState = 'conflict';
              conflicts.push({
                kind: 'place', title: '장소 합의 없음',
                detail: '선호 장소가 갈립니다 — ' + participants.map(function (p) {
                  return p.owner_name + ': ' + p.criteria.preferred_place;
                }).join(' / '),
                owner_agent_id: null, owner_name: '참여자 공통'
              });
            }
          }
        }
      }
      if (placeState) {
        items.push({ key: 'place', label: '장소', value: placeValue || '미정', state: placeState, note: placeNote });
      }
    }

    /* ---------- 3) 금액·예산·승인 한도 ---------- */
    var relevantOffers = participants.filter(function (p) {
      return p.criteria.offer && offerMatches(p.criteria.offer, topic);
    });
    var proposals = participants.filter(function (p) { return p.criteria.proposal_krw; });
    var planAmount = null, amountSource = null;
    if (proposals.length) {
      planAmount = proposals.reduce(function (s, p) { return s + Number(p.criteria.proposal_krw); }, 0);
      amountSource = 'proposal';
    } else if (relevantOffers.length) {
      var totalAmt = 0;
      relevantOffers.forEach(function (p) {
        var offm = p.criteria.offer;
        var mult = offm.unit === '1인당' ? n : 1;
        totalAmt += Number(offm.price_krw || 0) * mult;
      });
      planAmount = totalAmt;
      amountSource = 'offer';
    }

    if (directive && directive.kind === 'budget' && planAmount !== null && planAmount > directive.value) {
      conflicts.push({
        kind: 'budget_directive', title: '사람 지시 예산 초과',
        detail: '사람이 직접 정한 예산 ' + won(directive.value) + ' 을 합계 ' + won(planAmount) + ' 이 ' +
          won(planAmount - directive.value) + ' 초과 — 삭감 협의 필요',
        owner_agent_id: null, owner_name: '사람 지시'
      });
    }

    var moneyState = null, moneyValue = null, moneyNote = '';
    if (planAmount !== null) {
      var overBudget = [];
      participants.forEach(function (p) {
        var cap = p.criteria.budget_cap_krw;
        if (cap === null || cap === undefined) return;
        if (planAmount > cap) {
          overBudget.push(p);
          conflicts.push({
            kind: 'budget', title: '예산 상한 초과',
            detail: '합계 ' + won(planAmount) + ' 이 ' + p.owner_name + ' 예산 상한 ' + won(cap) + ' 을 ' +
              won(planAmount - cap) + ' 초과 — 삭감·우선순위 조정 협의 필요',
            owner_agent_id: aid(p), owner_name: p.owner_name
          });
        } else {
          var lim = p.criteria.approval_limit_krw;
          if (lim !== null && lim !== undefined && planAmount > lim) {
            approvals.push({
              owner_agent_id: aid(p), owner_name: p.owner_name, kind: 'money',
              title: '지출 승인 · ' + won(planAmount),
              reason: p.owner_name + ' 승인 한도 ' + won(lim) + ' 초과 (+' + won(planAmount - lim) + ') — 예산 상한 ' + won(cap) + ' 이내',
              amount_krw: Number(planAmount)
            });
          }
        }
      });
      var perPerson = null;
      relevantOffers.forEach(function (p) {
        var offp = p.criteria.offer;
        if (offp.unit === '1인당') perPerson = Number(offp.price_krw || 0);
      });
      if (perPerson !== null) {
        var caps = participants.filter(function (p) { return p.criteria.per_person_cap_krw; })
          .map(function (p) { return [p, p.criteria.per_person_cap_krw]; });
        if (caps.length) {
          var strict = caps.reduce(function (m, x) { return x[1] < m[1] ? x : m; }, caps[0]);
          if (perPerson > strict[1]) {
            conflicts.push({
              kind: 'per_person', title: '1인당 상한 초과',
              detail: '1인당 ' + won(perPerson) + ' 이 ' + strict[0].owner_name + ' 1인당 상한 ' + won(strict[1]) + ' 초과',
              owner_agent_id: aid(strict[0]), owner_name: strict[0].owner_name
            });
          }
        }
      }
      moneyState = approvals.some(function (a) { return a.kind === 'money'; }) ? 'approval' :
        ((overBudget.length || conflicts.some(function (c) { return c.kind === 'budget' || c.kind === 'per_person'; })) ? 'conflict' : 'agreed');
      moneyValue = won(planAmount);
      moneyNote = amountSource === 'proposal' ? '요청 합계' : '견적 합계';
      if (moneyState === 'approval') moneyNote += ' · 승인 한도 초과';
      else if (moneyState === 'conflict') moneyNote += ' · 예산 상한 초과';
      else if (moneyState === 'agreed') moneyNote += ' · 예산·승인 한도 이내';
      items.push({ key: 'budget', label: '금액·예산', value: moneyValue, state: moneyState, note: moneyNote });
    } else {
      var pp = participants.filter(function (p) { return p.criteria.per_person_cap_krw; })
        .map(function (p) { return [p, p.criteria.per_person_cap_krw]; });
      if (pp.length) {
        var strict2 = pp.reduce(function (m, x) { return x[1] < m[1] ? x : m; }, pp[0]);
        items.push({
          key: 'budget', label: '1인당 예산', value: won(strict2[1]) + ' 이하', state: 'agreed',
          note: strict2[0].owner_name + ' 기준이 가장 엄격'
        });
      }
    }

    /* ---------- 4) 비교표 행 ---------- */
    var compare = [];
    var moneyApprovals = approvals.filter(function (a) { return a.kind === 'money'; });
    var ownerApprovals = {};
    approvals.forEach(function (a) {
      if (!ownerApprovals[a.owner_agent_id]) ownerApprovals[a.owner_agent_id] = [];
      ownerApprovals[a.owner_agent_id].push(a);
    });
    var ownerConflicts = {};
    conflicts.forEach(function (c) {
      if (c.owner_agent_id) {
        if (!ownerConflicts[c.owner_agent_id]) ownerConflicts[c.owner_agent_id] = [];
        ownerConflicts[c.owner_agent_id].push(c);
      }
    });

    participants.forEach(function (p) {
      var c = p.criteria;
      var off = offerMatches(c.offer, topic) ? c.offer : null;
      var mineAp = ownerApprovals[aid(p)] || [];
      var mineCf = ownerConflicts[aid(p)] || [];
      var row;
      if (off) {
        var price = Number(off.price_krw || 0);
        var amount = won(price) + (off.unit === '1인당' ? ' / 1인' : '');
        row = {
          agent_id: aid(p), owner: p.owner_name, badge: null, kind: 'offer', item: off.item,
          condition: off.condition || '', amount: amount,
          vat: off.vat_included ? '포함' : '별도',
          valid_until: off.valid_until || '—', lead_time: off.lead_time || '—'
        };
        if (mineCf.length || conflicts.some(function (x) { return x.kind === 'budget' || x.kind === 'per_person'; })) {
          row.verdict = '미결(예산 초과)'; row.tone = 'bad';
        } else if (mineAp.length || (moneyApprovals.length && relevantOffers.indexOf(p) >= 0)) {
          row.verdict = '주인 승인 필요'; row.tone = 'warn';
        } else {
          row.verdict = '기준 내'; row.tone = 'ok';
        }
      } else {
        var bits = [];
        if (c.allowed_dates && c.allowed_dates.length) bits.push('가능 ' + shortDates(c.allowed_dates));
        if (c.preferred_place) bits.push(c.preferred_place);
        if (c.budget_cap_krw !== null && c.budget_cap_krw !== undefined) bits.push('예산 상한 ' + won(c.budget_cap_krw));
        if (c.approval_limit_krw !== null && c.approval_limit_krw !== undefined) bits.push('승인 한도 ' + won(c.approval_limit_krw));
        if (c.forbidden && c.forbidden.length) bits.push('금지 ' + c.forbidden.slice(0, 3).join('·'));
        row = {
          agent_id: aid(p), owner: p.owner_name, badge: null, kind: 'criteria', item: bits.join(' · '),
          condition: c.notes || '',
          amount: (c.approval_limit_krw !== null && c.approval_limit_krw !== undefined) ? won(c.approval_limit_krw) : '—',
          vat: '—', valid_until: '—', lead_time: '—'
        };
        if (mineCf.length) { row.verdict = '미결(기준 충돌)'; row.tone = 'bad'; }
        else if (mineAp.length) { row.verdict = '주인 승인 필요'; row.tone = 'warn'; }
        else { row.verdict = '기준 내'; row.tone = 'ok'; }
      }
      compare.push(row);
    });

    /* ---------- 5) 판정 ---------- */
    var verdict;
    if (approvals.length) verdict = 'pending';
    else if (conflicts.length) verdict = 'conflict';
    else verdict = 'agreed';

    var headBits = [];
    items.forEach(function (it) {
      if (it.state === 'agreed' || it.state === 'provisional' || it.state === 'approval') headBits.push(it.value);
    });
    var tail;
    if (verdict === 'pending') tail = '승인 대기 ' + approvals.length + '건';
    else if (verdict === 'conflict') tail = '미결 ' + conflicts.length + '건';
    else tail = '합의 완료';
    var headline = (headBits.length ? headBits.join(' · ') + ' — ' : '') + tail;
    var verdictLabel = verdict === 'pending' ? '승인 대기 ' + approvals.length + '건' :
      verdict === 'conflict' ? '미결 ' + conflicts.length + '건' : '합의 완료';

    var votesCount = {};
    Object.keys(votes).forEach(function (d) { votesCount[d] = votes[d].length; });

    return {
      kind: kind, verdict: verdict, verdict_label: verdictLabel,
      headline: headline, headline_core: headBits.join(' · '),
      items: items, compare: compare, conflicts: conflicts, approvals: approvals,
      plan_amount_krw: planAmount,
      relevant_offer_agent_ids: relevantOffers.map(function (p) { return aid(p); }),
      votes: votesCount,
      credit_preview: creditPreview(compare, approvals)
    };
  }

  /* ------------------------------------------------------------------ */
  /* 대화 타임라인 (결정론 템플릿)                                        */
  /* ------------------------------------------------------------------ */
  function declaration(p) {
    var c = p.criteria;
    var bits = [];
    if (c.allowed_dates && c.allowed_dates.length) bits.push('가능 일정 ' + shortDates(c.allowed_dates));
    if (c.preferred_place) bits.push('장소 ' + String(c.preferred_place) + ' 선호');
    if (c.budget_cap_krw !== null && c.budget_cap_krw !== undefined) bits.push('예산 상한 ' + won(c.budget_cap_krw));
    if (c.approval_limit_krw !== null && c.approval_limit_krw !== undefined) bits.push('승인 한도 ' + won(c.approval_limit_krw));
    if (c.per_person_cap_krw !== null && c.per_person_cap_krw !== undefined) bits.push('1인당 상한 ' + won(c.per_person_cap_krw));
    var off = c.offer;
    if (c.proposal_krw && !(off && Number(off.price_krw || 0) === Number(c.proposal_krw))) {
      bits.push('제안 금액 ' + won(c.proposal_krw));
    }
    if (c.forbidden && c.forbidden.length) bits.push('금지: ' + c.forbidden.join('·'));
    if (c.notes) bits.push('메모: ' + String(c.notes));
    var line = '「' + p.owner_name + ' ' + (p.owner_title || '') + '」 전용 내부 AI입니다. 주인 기준만 말씀드립니다 — ' + bits.join(', ') + '.';
    if (off) {
      line += ' 제시 견적: ' + off.item + ' ' + won(off.price_krw) + (off.unit === '1인당' ? '/1인' : '') +
        ' · 부가세 ' + (off.vat_included ? '포함' : '별도') + ' · 유효기간 ' + off.valid_until +
        ' · 납기 ' + off.lead_time + ' · 조건: ' + off.condition + '.';
    }
    return line;
  }

  function approvalLine(a, participantsById) {
    var owner = a.owner_name;
    if (a.kind === 'money') {
      return '[주인 승인 항목] ' + a.title + ' — ' + a.reason + '. 제 승인 한도 밖이라 제 판단으로 확정하지 않고 ' + owner + ' 님께 올립니다.';
    }
    if (a.kind === 'date') {
      return '[주인 승인 항목] ' + a.title + ' — ' + a.reason + '. 제 기준 밖 일정이라 ' + owner + ' 님 승인 없이는 확정하지 않습니다.';
    }
    if (a.kind === 'place') {
      return '[주인 승인 항목] ' + a.title + ' — ' + a.reason + '. ' + owner + ' 님 승인 없이는 확정하지 않습니다.';
    }
    return '[주인 승인 항목] ' + a.title + ' — ' + a.reason;
  }

  function cleanNote(note) {
    return String(note || '').replace(/사람 직접 지시 · /g, '');
  }

  function crosscheckLines(participants, ev, topic) {
    var lines = [];
    var items = {};
    (ev.items || []).forEach(function (it) { items[it.key] = it; });
    participants.forEach(function (p) {
      var c = p.criteria;
      var mine = [];
      var d = items.date;
      if (d && d.state === 'agreed' && d.value) {
        mine.push('일정 ' + d.value + ' — 제 가능 일정에 있어 전원 합의됩니다');
      } else if (d && d.state === 'provisional' && d.value) {
        var allowed = (c.allowed_dates || []).some(function (x) { return fmtDate(x) === d.value; });
        if (allowed) mine.push('일정 ' + d.value + '은 제 가능 일정에 있고, 기준 외 참여자(' + cleanNote(d.note) + ')는 주인 승인이 필요합니다');
        else mine.push('일정 ' + d.value + '은 제 가능 일정(' + shortDates(c.allowed_dates) + ') 밖이라 주인 승인 항목입니다');
      } else if (d && d.state === 'conflict') {
        mine.push('가능 일정 교집합이 없습니다 — 일정은 미결로 둡니다');
      }
      var pl = items.place;
      if (pl && pl.value) {
        var inpref = (c.preferred_place || '').indexOf(pl.value) >= 0;
        if (pl.state === 'agreed') mine.push("장소 '" + pl.value + "' — 제 선호 장소 안입니다");
        else if (pl.state === 'provisional') {
          mine.push("장소 '" + pl.value + "'은 제 선호 장소(" + (inpref ? '안' : '밖') + ")입니다" + (inpref ? '' : ' — 주인 승인 항목으로 올립니다'));
        } else {
          mine.push("장소 '" + pl.value + "' — " + cleanNote(pl.note));
        }
      }
      var off = c.offer;
      if (off && offerMatches(off, topic)) {
        mine.push('제 견적은 ' + off.item + ' ' + won(off.price_krw) + (off.unit === '1인당' ? '/1인' : '') +
          '(부가세 ' + (off.vat_included ? '포함' : '별도') + ', 유효기간 ' + off.valid_until + ', 납기 ' + off.lead_time + ')입니다');
      }
      var money = items.budget;
      if (money) {
        var moneyOwners = (ev.approvals || []).filter(function (a) { return a.kind === 'money'; })
          .map(function (a) { return a.owner_agent_id; });
        var limTxt = (c.approval_limit_krw !== null && c.approval_limit_krw !== undefined) ? won(c.approval_limit_krw) : '없음';
        if (money.state === 'approval') {
          if (moneyOwners.indexOf(p.internal_agent_id) >= 0) mine.push(money.value + ' — 제 승인 한도(' + limTxt + ') 밖이라 주인 승인 항목입니다');
          else mine.push(money.value + ' — 제 승인 한도(' + limTxt + ') 이내입니다');
        } else if (money.state === 'conflict') {
          mine.push(money.value + ' — 예산 상한을 초과해 미결로 둡니다');
        } else if (money.state === 'agreed') {
          mine.push(money.value + ' — 예산·승인 한도 이내입니다');
        }
      }
      if (mine.length) lines.push([p, '교차 확인했습니다 — ' + mine.join('. ') + '.']);
    });
    return lines;
  }

  function directiveReactions(participants, directive) {
    var kind = directive.kind;
    var val = directive.value;
    var lines = [];
    participants.forEach(function (p) {
      var c = p.criteria;
      var txt = null;
      if (kind === 'date') {
        var ok = (c.allowed_dates || []).indexOf(val) >= 0;
        if (ok) txt = '사람 지시 일정 ' + fmtDate(val) + ' 확인 — 제 기준 가능 일정에 있어 그대로 진행할 수 있습니다.';
        else txt = '사람 지시 일정 ' + fmtDate(val) + ' 확인 — 제 기준 가능 일정(' + shortDates(c.allowed_dates) + ') 밖이라 주인 승인 항목으로 올립니다.';
      } else if (kind === 'budget') {
        if (p.is_self) txt = '사람(주인) 직접 지시 예산 ' + won(val) + ' 확인 — 제 승인 한도를 그 금액으로 올려 반영했습니다.';
        else {
          var lim = c.approval_limit_krw;
          txt = '사람 지시 예산 ' + won(val) + ' 확인 — 제 기준(승인 한도 ' + (lim !== null && lim !== undefined ? won(lim) : '없음') + ')은 그대로 유지하고 다시 계산했습니다.';
        }
      } else if (kind === 'place') {
        var pref = c.preferred_place || '';
        if (pref.indexOf(val) >= 0) txt = "사람 지시 장소 '" + val + "' 확인 — 제 선호 장소와 일치해 그대로 진행할 수 있습니다.";
        else txt = "사람 지시 장소 '" + val + "' 확인 — 제 선호 장소('" + pref + "') 밖이라 주인 승인 항목으로 올립니다.";
      }
      if (txt !== null) lines.push([p, txt]);
    });
    return lines;
  }

  function criteriaBrief(c) {
    var bits = [];
    if (c.allowed_dates && c.allowed_dates.length) bits.push('가능 ' + shortDates(c.allowed_dates));
    if (c.preferred_place) bits.push(c.preferred_place);
    if (c.budget_cap_krw !== null && c.budget_cap_krw !== undefined) bits.push('예산 상한 ' + won(c.budget_cap_krw));
    if (c.approval_limit_krw !== null && c.approval_limit_krw !== undefined) bits.push('승인 한도 ' + won(c.approval_limit_krw));
    return bits.join(', ') || '제한 없음';
  }

  function buildTimeline(room, participants, ev, opts) {
    opts = opts || {};
    var notes = opts.notes, changes = opts.changes, runSeq = opts.run_seq || 1;
    var generator = opts.generator, directive = opts.directive;
    var out = [];
    var n = participants.length;
    var names = participants.map(function (p) { return p.owner_name; }).join(', ');

    if (runSeq === 1) {
      out.push({
        speaker_kind: 'system', agent_id: null, badge: '시스템', owner_name: null,
        text: '방이 열렸습니다 · 주제 「' + room.topic + '」 · 참여 내부 AI ' + n + '명(' + names + '). ' +
          '각자 자기 주인 기준만 갖고 입장합니다 — 서로의 기준·기억은 보이지 않습니다(1:1 격리). ' +
          '사람(' + (room.created_by || '이영도') + ')도 방에 함께 입장해 있습니다 — 조율 중 [직접 말하기]로 끼어들면 내부 AI들이 바로 반영합니다.'
      });
      out.push({
        speaker_kind: 'human', agent_id: null, badge: '사람', owner_name: room.created_by || '이영도',
        text: '「' + room.topic + '」 방을 열었습니다. 참여: ' + names
      });
    } else {
      out.push({
        speaker_kind: 'system', agent_id: null, badge: '시스템', owner_name: null,
        text: '기준 변경 후 재조율 #' + runSeq + ' — 이전 조율안은 폐기하고 현재 기준으로 다시 맞춥니다.'
      });
      if (changes && changes.length) {
        var byOwner = {};
        var order = [];
        changes.forEach(function (ch) {
          if (!byOwner[ch.owner_name]) { byOwner[ch.owner_name] = []; order.push(ch.owner_name); }
          byOwner[ch.owner_name].push(ch);
        });
        order.forEach(function (own) {
          var txt = byOwner[own].map(function (x) {
            return (FIELD_LABELS[x.field] || x.field) + ' ' + x.before + ' → ' + x.after;
          }).join('; ');
          out.push({
            speaker_kind: 'human', agent_id: null, badge: '사람', owner_name: room.created_by || '이영도',
            text: own + ' 내부 AI의 기준을 수정했습니다 — ' + txt
          });
        });
      }
    }

    /* 1라운드: 각 내부 AI 기준 선언 */
    participants.forEach(function (p) {
      out.push({
        speaker_kind: 'agent', agent_id: p.internal_agent_id, badge: null, owner_name: p.owner_name,
        text: declaration(p), generator: generator || 'sim'
      });
    });

    /* 2라운드: 교차 확인 */
    if (n <= 5) {
      crosscheckLines(participants, ev, room.topic || '').forEach(function (pair) {
        out.push({
          speaker_kind: 'agent', agent_id: pair[0].internal_agent_id, badge: null, owner_name: pair[0].owner_name,
          text: pair[1], generator: generator || 'sim'
        });
      });
    } else {
      var agreed = (ev.items || []).filter(function (it) { return it.state === 'agreed' || it.state === 'provisional'; });
      var bits = agreed.map(function (it) { return it.label + ' ' + it.value + '(' + it.note + ')'; }).join('; ');
      out.push({
        speaker_kind: 'system', agent_id: null, badge: '시스템', owner_name: null,
        text: n + '명 기준 교차 확인 완료 — ' + (bits || '공통 합의 항목 없음') + '. ' +
          '충돌 ' + (ev.conflicts || []).length + '건 · 주인 승인 필요 ' + (ev.approvals || []).length + '건.'
      });
    }

    /* 3라운드: 사람(주인) 직접 말하기 */
    if (notes && notes.length) {
      var last = notes[notes.length - 1];
      out.push({
        speaker_kind: 'human', agent_id: null, badge: '사람', owner_name: room.created_by || '이영도',
        text: last.text
      });
      if (directive && (directive.kind === 'date' || directive.kind === 'budget' || directive.kind === 'place')) {
        out.push({
          speaker_kind: 'system', agent_id: null, badge: '시스템', owner_name: null,
          text: '사람 직접 발언 반영 — ' + directive.label + '을(를) 이번 조율 조건에 넣고 내부 AI들이 다시 맞춥니다.'
        });
        directiveReactions(participants, directive).forEach(function (pair) {
          out.push({
            speaker_kind: 'agent', agent_id: pair[0].internal_agent_id, badge: null, owner_name: pair[0].owner_name,
            text: pair[1], generator: generator || 'sim'
          });
        });
      } else {
        participants.forEach(function (p) {
          out.push({
            speaker_kind: 'agent', agent_id: p.internal_agent_id, badge: null, owner_name: p.owner_name,
            text: '사람 메모 확인했습니다 — 「' + last.text + '」. 제 주인 기준(' + criteriaBrief(p.criteria) + ') 범위에서 반영 가능한지 다시 맞춰 보겠습니다.',
            generator: generator || 'sim'
          });
        });
      }
    }

    /* 4라운드: 주인 승인 필요 항목 */
    var pby = {};
    participants.forEach(function (p) { pby[p.internal_agent_id] = p; });
    (ev.approvals || []).forEach(function (a) {
      out.push({
        speaker_kind: 'agent', agent_id: a.owner_agent_id, badge: null, owner_name: a.owner_name,
        text: approvalLine(a, pby), generator: generator || 'sim'
      });
    });

    /* 5라운드: 미결(충돌) */
    (ev.conflicts || []).forEach(function (cf) {
      var p = cf.owner_agent_id ? pby[cf.owner_agent_id] : null;
      var who = p ? p.owner_name : '참여 내부 AI';
      out.push({
        speaker_kind: 'agent', agent_id: cf.owner_agent_id || null, badge: null, owner_name: who,
        text: '[미결] ' + cf.title + ' — ' + cf.detail + '. 이건 합의로 적지 않고 주인 확인 항목으로 남깁니다.',
        generator: generator || 'sim'
      });
    });

    /* 마무리 요약 */
    var good = (ev.items || []).filter(function (it) { return it.state === 'agreed' || it.state === 'provisional'; });
    var agreedTxt = good.map(function (it) { return it.label + ' ' + it.value; }).join('; ') || '없음';
    var closeText = '조율 정리 — 합의: ' + agreedTxt + '. 미결(충돌): ' + (ev.conflicts || []).length + '건' +
      ((ev.conflicts || []).length ? ' (' + ev.conflicts.map(function (c) { return c.title; }).join('; ') + ')' : '') +
      '. 주인 승인 필요: ' + (ev.approvals || []).length + '건' +
      ((ev.approvals || []).length ? ' (' + ev.approvals.map(function (a) { return a.owner_name + ' — ' + a.title; }).join('; ') + ')' : '') +
      '. 이 카드는 사전 조율 기록이며 계약·발주가 아닙니다.';
    out.push({ speaker_kind: 'system', agent_id: null, badge: '시스템', owner_name: null, text: closeText });
    return out;
  }

  function criteriaDiff(oldC, newC, ownerName) {
    var out = [];
    ['budget_cap_krw', 'per_person_cap_krw', 'approval_limit_krw', 'allowed_dates',
      'preferred_place', 'forbidden', 'notes', 'proposal_krw'].forEach(function (k) {
      var a = oldC ? oldC[k] : undefined, b = newC ? newC[k] : undefined;
      if (a === undefined) a = null;
      if (b === undefined) b = null;
      if (JSON.stringify(a) === JSON.stringify(b)) return;
      var fa, fb;
      if (k === 'budget_cap_krw' || k === 'per_person_cap_krw' || k === 'approval_limit_krw' || k === 'proposal_krw') {
        fa = a !== null ? won(a) : '없음';
        fb = b !== null ? won(b) : '없음';
      } else if (k === 'allowed_dates') {
        fa = shortDates(a || []);
        fb = shortDates(b || []);
      } else if (k === 'forbidden' || k === 'notes') {
        fa = Array.isArray(a) ? a.join(', ') : (a || '없음');
        fb = Array.isArray(b) ? b.join(', ') : (b || '없음');
      } else {
        fa = String(a || '없음');
        fb = String(b || '없음');
      }
      out.push({ owner_name: ownerName, field: k, before: fa, after: fb });
    });
    return out;
  }

  global.AICREngine = {
    SEED: SEED,
    LEGAL_NOTICE: LEGAL_NOTICE,
    SOURCE_NOTICE: SOURCE_NOTICE,
    PROTO_NOTICE: PROTO_NOTICE,
    SELF_AGENT_ID: SELF_AGENT_ID,
    SELF_OWNER: SELF_OWNER,
    STAGES: STAGES,
    FIELD_LABELS: FIELD_LABELS,
    won: won,
    fmtDate: fmtDate,
    shortDates: shortDates,
    criteriaHash: criteriaHash,
    pyJson: pyJson,
    sha256Hex: sha256Hex,
    classifyTopic: classifyTopic,
    offerMatches: offerMatches,
    parseDirective: parseDirective,
    placeTokensOf: placeTokensOf,
    creditPreview: creditPreview,
    CREDIT_PREVIEW_RATES: CREDIT_PREVIEW_RATES,
    CREDIT_UNIT_KRW_EST: CREDIT_UNIT_KRW_EST,
    CREDIT_PREVIEW_NOTE: CREDIT_PREVIEW_NOTE,
    CREDIT_PREVIEW_HOME: CREDIT_PREVIEW_HOME,
    evaluate: evaluate,
    buildTimeline: buildTimeline,
    criteriaDiff: criteriaDiff,
    buildAgentContext: buildAgentContext,
    isolationViolations: isolationViolations
  };
})(typeof window !== 'undefined' ? window : this);
