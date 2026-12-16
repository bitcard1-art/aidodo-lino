/* ─────────────────────────────────────────────────────────────
   aidodo.kr/card — 명함 위의 세 가지
     ① AI 전화   : api.aidodo.kr/v1/in-call (realtime-session → 음성인식·voice-turn·음성합성)
     ② 담당자 연결: 판크(PANC) AI 명함 + 긴급 콜백 접수(/v1/in-call/complete → cs-suite 티켓)
     ③ AI 채팅   : cs.aidodo.kr 고객센터 (링크)
   원칙: 통화는 끊기지 않는다. 마이크가 없으면 같은 API로 입력창 통화. 확정은 사람 몫.
   ───────────────────────────────────────────────────────────── */
(function () {
  "use strict";

  var API = "https://api.aidodo.kr";
  var TENANT = "aidodo";        /* 대화 테넌트 — AIDODO 전용 응대 */
  var TICKET_TENANT = "krsys";  /* CS 접수 원장 — cs-suite 테넌트 목록에 aidodo가 없어 접수번호는 이 원장으로 발급된다(화면 비노출) */

  /* 명함 맥락 — 서버 지식팩 위에 이 명함의 사실만 얹는다(서버 수정 없이).
     서버가 [추가 지시]를 1200자에서 자르므로 900자 안쪽으로 유지한다. */
  var CARD_CONTEXT = [
    "[명함 지식팩] 이 통화는 이영도 의장의 AIDODO 디지털 명함(aidodo.kr/card)으로 걸려온 인바운드입니다. 상대는 명함을 본 고객·협력사·지인입니다. 아래 내용이 위 지식팩보다 우선합니다.",
    "· 정체: 이영도는 AIDODO 의장(Chairman, AIDODO)입니다. 위 지식팩에 적힌 다른 회사 이름·대표번호·계열사·제품(무인수납기·상하수도 ARS·전자결재 등)은 이 명함과 무관하므로 언급하지 않습니다. 회사를 물으면 AIDODO라고만 답합니다.",
    "· 슬로건: AI가 실행하고, 사람이 승인합니다. 저서 「AI가 일하는 회사」.",
    "· AIDODO 9대 핵심 플랫폼 + 대표 허브·통합 고객센터: aidodo.kr(대표 허브) · axc.aidodo.kr(AX 경영진단, 4쪽 맞춤 진단 리포트 149달러(백사십구 달러), 영업일 24시간) · cloud.aidodo.kr(AI 직원·업무) · bpo.aidodo.kr(AI 아웃소싱) · b2b.aidodo.kr(글로벌 무역) · kamf.aidodo.kr(매장 AI 매니저) · pro.aidodo.kr(전문가 마켓) · showcase.aidodo.kr(경험 기록) · pay.aidodo.kr(결제·정산) · geo.aidodo.kr(AI 검색 진단) · cs.aidodo.kr(고객센터).",
    "· 연락: 이메일 godori@aidodo.kr, 명함 주소 aidodo.kr/card. 전화 대표번호는 이 명함에 없습니다. 연결을 원하시면 명함 아래 긴급 콜백 예약에 이름과 연락처를 남기시라고 안내합니다.",
    "· 담당자 연결은 명함 아래 긴급 콜백 예약으로 24시간 접수하고, 확인 후 연락드린다고 안내합니다.",
    "· 무인수납기·상하수도 ARS·전자결재 같은 다른 회사 제품 문의는 AIDODO에서 취급하지 않는다고 짧게 답합니다.",
    "· 가격·계약·일정은 단정하지 않고 담당자 확인·콜백으로 넘깁니다. 의장 개인 휴대폰 번호는 알려주지 않습니다."
  ].join("\n");

  var $ = function (id) { return document.getElementById(id); };
  var el = {
    panel: $("aiCall"), chip: $("callChip"), timer: $("callTimer"), mode: $("callMode"),
    state: $("callState"), sub: $("callSub"),
    start: $("callStart"), end: $("callEnd"), tts: $("callTts"),
    turns: $("callTurns"), interim: $("callInterim"),
    form: $("callSay"), input: $("callInput"), send: $("callSend"),
    summary: $("callSummary"), sumBadge: $("callSummaryBadge"),
    sumIntent: $("sumIntent"), sumCategory: $("sumCategory"), sumText: $("sumText"),
    sumNext: $("sumNext"), sumJson: $("sumJson"), sumTicket: $("sumTicket"), sumOut: $("sumOut")
  };
  var cb = {
    form: $("cbForm"), name: $("cbName"), contact: $("cbContact"), msg: $("cbMsg"),
    submit: $("cbSubmit"), out: $("cbOut")
  };
  var toastEl = $("toast");

  var S = {
    running: false, state: "idle", busy: false, ttsOn: true,
    mode: null, session: null,
    history: [], callId: null, startedAt: 0, duration: 0,
    timerId: null,
    rec: null, listening: false,
    speaking: false, spoken: "", speakGuard: null,
    pc: null, dc: null, mic: null, audio: null,
    lastSummary: null, lastTicket: null, urgency: "보통"
  };

  /* ── 작은 도구 ── */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function toast(msg, ms) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    requestAnimationFrame(function () { toastEl.classList.add("show"); });
    clearTimeout(toast._t);
    toast._t = setTimeout(function () {
      toastEl.classList.remove("show");
      setTimeout(function () { toastEl.hidden = true; }, 200);
    }, ms || 2600);
  }
  function fmtDur(sec) {
    sec = Math.max(0, Math.round(sec));
    return String(Math.floor(sec / 60)).padStart(2, "0") + ":" + String(sec % 60).padStart(2, "0");
  }
  function isPhone(s) {
    var t = String(s || "").trim();
    if (!/^[\d+\-().\s]{8,24}$/.test(t)) return false;
    var d = t.replace(/\D/g, "");
    return d.length >= 8 && d.length <= 15;
  }
  function isEmail(s) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(s || "").trim()); }

  function setState(state, title, sub) {
    S.state = state;
    if (el.panel) el.panel.setAttribute("data-state", state);
    if (el.chip) {
      el.chip.setAttribute("data-s", state);
      el.chip.textContent = {
        idle: "통화 전", connecting: "연결 중", listening: "듣는 중",
        thinking: "AI 응답 생성", speaking: "AI 말하는 중", ended: "통화 종료", error: "연결 오류"
      }[state] || "통화 전";
    }
    if (title && el.state) el.state.textContent = title;
    if (sub && el.sub) el.sub.textContent = sub;
  }

  function turn(who, text) {
    if (!el.turns) return;
    var li = document.createElement("li");
    li.className = "turn " + (who || "system");
    var label = who === "ai" ? "명함 AI" : who === "caller" ? "나" : "안내";
    li.innerHTML = '<span class="who">' + esc(label) + "</span><span class=\"txt\">" + esc(text) + "</span>";
    el.turns.appendChild(li);
    el.turns.scrollTop = el.turns.scrollHeight;
  }

  /* ── 음성합성(브라우저) ── */
  function pickVoice() {
    if (!("speechSynthesis" in window)) return null;
    var voices = [];
    try { voices = window.speechSynthesis.getVoices() || []; } catch (e) { voices = []; }
    if (!voices.length) return null;
    var ko = voices.filter(function (v) { return /^ko([-_]?KR)?$/i.test(v.lang) || /Korean/i.test(v.name); });
    return ko.filter(function (v) { return /female|여성|Yuna|SunHi|Google/i.test(v.name); })[0] || ko[0] || null;
  }
  function stopSpeaking(barge) {
    if (S.speakGuard) { clearTimeout(S.speakGuard); S.speakGuard = null; }
    try { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); } catch (e) {}
    // 말한 문장은 지우지 않고 남긴다 — 마이크가 AI 목소리를 되받은 것인지 6초간 대조한다.
    S.spokenAt = Date.now();
    if (S.speaking) {
      S.speaking = false;
      if (barge && S.running) turn("system", "끼어들기 감지 — AI 발화를 멈췄습니다(Barge-in)");
    }
  }
  function speak(text) {
    S.spoken = String(text || "");
    S.spokenAt = 0;
    if (!S.ttsOn || !text || !("speechSynthesis" in window)) {
      if (S.running) setState("listening", "🎙️ 듣는 중", "말씀하세요 — AI가 듣고 있습니다");
      return false;
    }
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(String(text));
      u.lang = "ko-KR"; u.rate = 1.02; u.pitch = 1;
      var v = pickVoice(); if (v) u.voice = v;
      u.onstart = function () { S.speaking = true; if (S.running) setState("speaking", "🤖 AI가 말하는 중", "끼어들어 말하면 바로 멈춥니다"); };
      u.onend = function () { S.speaking = false; S.spokenAt = Date.now(); if (S.running) setState("listening", "🎙️ 듣는 중", "말씀하세요 — AI가 듣고 있습니다"); };
      u.onerror = u.onend;
      window.speechSynthesis.speak(u);
      S.speaking = true;
      setState("speaking", "🤖 AI가 말하는 중", "끼어들어 말하면 바로 멈춥니다");
      // 헤드리스·음성목록 없는 환경에서 상태가 멈추지 않게 하는 안전장치
      S.speakGuard = setTimeout(function () {
        S.speaking = false;
        if (S.running && S.state === "speaking") setState("listening", "🎙️ 듣는 중", "말씀하세요 — AI가 듣고 있습니다");
      }, Math.min(30000, 1600 + String(text).length * 100));
      return true;
    } catch (e) { S.speaking = false; return false; }
  }

  /* ── 마이크 인식 ── */
  function startMic() {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      turn("system", "이 브라우저는 음성인식을 지원하지 않아 입력창으로 통화합니다. AI 답변은 목소리로 들립니다.");
      setState("listening", "⌨️ 입력으로 통화 중", "아래 입력창에 말하듯 적어 주세요");
      greet();
      return;
    }
    var rec = new SR();
    rec.lang = "ko-KR"; rec.continuous = true; rec.interimResults = true;
    rec.onstart = function () {
      S.listening = true;
      if (el.mode) { el.mode.hidden = false; el.mode.textContent = "Web Speech + voice-turn"; }
      if (S.running && !S.busy && !S.speaking) setState("listening", "🎙️ 듣는 중", "말씀하세요 — AI가 듣고 있습니다");
    };
    rec.onresult = function (ev) {
      var finalText = "", interim = "";
      for (var i = ev.resultIndex; i < ev.results.length; i++) {
        var r = ev.results[i];
        if (r.isFinal) finalText += r[0].transcript;
        else interim += r[0].transcript;
      }
      if (interim && S.speaking && similar(interim, S.spoken) < 0.5) stopSpeaking(true);   // 진짜 끼어들기만 멈춘다(AI 목소리 반향 제외)
      if (el.interim) {
        el.interim.hidden = !interim;
        el.interim.textContent = interim ? "“" + interim + "”" : "";
      }
      if (finalText.trim()) {
        if (el.interim) { el.interim.hidden = true; el.interim.textContent = ""; }
        sendTurn(finalText.trim(), "voice");
      }
    };
    rec.onerror = function (ev) {
      S.listening = false;
      if (ev.error === "not-allowed" || ev.error === "service-not-allowed") {
        turn("system", "마이크 권한이 꺼져 있어 입력창으로 이어갑니다.");
        setState("listening", "⌨️ 입력으로 통화 중", "아래 입력창에 말하듯 적어 주세요");
      } else if (ev.error !== "no-speech" && ev.error !== "aborted") {
        turn("system", "음성인식 오류(" + ev.error + ") — 입력창으로 계속할 수 있습니다.");
      }
    };
    rec.onend = function () {
      S.listening = false;
      // AI가 말하는 중에도 계속 듣는다 — 그래야 끼어들기(Barge-in)가 된다. 반향은 아래 유사도 검사로 버린다.
      if (S.running) setTimeout(function () {
        if (S.running && !S.listening) { try { rec.start(); } catch (e) {} }
      }, 320);
    };
    S.rec = rec;
    try { rec.start(); } catch (e) {}
    setState("listening", "🎙️ 듣는 중", "말씀하세요 — AI가 듣고 있습니다");
    greet();
  }

  function greet() {
    var greeting = "안녕하세요, 이영도 의장의 AIDODO 디지털 명함 AI입니다. AIDODO 플랫폼 문의나 일정, 담당자 연결 중 무엇이 필요하신가요?";
    turn("ai", greeting);
    S.history.push({ role: "ai", text: greeting });
    speak(greeting);
  }

  /* ── OpenAI Realtime(WebRTC) — 세션이 열리면 브라우저가 직접 양방향 음성 ── */
  function startRealtime(session) {
    return new Promise(function (resolve, reject) {
      if (!session || !session.client_secret || !session.webrtc) { reject(new Error("no_secret")); return; }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { reject(new Error("no_mic")); return; }
      navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } })
        .then(function (stream) {
          S.mic = stream;
          var pc = new RTCPeerConnection(); S.pc = pc;
          var audio = new Audio(); audio.autoplay = true; audio.setAttribute("playsinline", ""); S.audio = audio;
          pc.ontrack = function (ev) { audio.srcObject = ev.streams[0]; if (audio.play) audio.play().catch(function () {}); };
          stream.getTracks().forEach(function (t) { pc.addTrack(t, stream); });
          var dc = pc.createDataChannel(session.webrtc.events_channel || "oai-events"); S.dc = dc;
          dc.onmessage = function (ev) {
            var m; try { m = JSON.parse(ev.data); } catch (e) { return; }
            if (!m || !m.type) return;
            if (m.type === "response.audio_transcript.delta" && m.delta) S.spoken += m.delta;
            else if (m.type === "response.audio_transcript.done" && m.transcript) {
              turn("ai", m.transcript); S.history.push({ role: "ai", text: m.transcript });
            } else if (m.type === "conversation.item.input_audio_transcription.completed" && m.transcript) {
              turn("caller", m.transcript); S.history.push({ role: "caller", text: m.transcript });
            } else if (m.type === "input_audio_buffer.speech_started") {
              S.spoken = ""; turn("system", "끼어들기 감지 — AI 응답을 멈췄습니다(Barge-in)");
            } else if (m.type === "response.created") {
              setState("speaking", "🤖 AI가 말하는 중", "끼어들면 바로 멈춥니다");
            } else if (m.type === "response.done") {
              setState("listening", "🎙️ 듣는 중", "말씀하세요 — AI가 듣고 있습니다");
            }
          };
          pc.onconnectionstatechange = function () {
            if ((pc.connectionState === "failed" || pc.connectionState === "disconnected") && S.running && S.mode === "realtime") {
              turn("system", "실시간 연결이 끊겨 브라우저 음성인식으로 자동 전환합니다.");
              try { pc.close(); } catch (e) {}
              S.mode = "webspeech"; startMic();
            }
          };
          return pc.createOffer()
            .then(function (o) { return pc.setLocalDescription(o).then(function () { return o; }); })
            .then(function (o) {
              return fetch(session.webrtc.sdp_endpoint, {
                method: "POST",
                headers: { Authorization: "Bearer " + session.client_secret, "Content-Type": "application/sdp" },
                body: o.sdp
              }).then(function (r) { if (!r.ok) throw new Error("sdp_" + r.status); return r.text(); });
            })
            .then(function (answer) { return pc.setRemoteDescription({ type: "answer", sdp: answer }); })
            .then(function () {
              S.mode = "realtime";
              if (el.mode) { el.mode.hidden = false; el.mode.textContent = "Realtime WebRTC"; }
              turn("system", "실시간 음성 세션이 연결됐습니다. 편하게 말씀하세요.");
              setState("listening", "🎙️ 듣는 중", "말씀하세요 — AI가 실시간으로 듣고 있습니다");
              resolve();
            });
        })
        .catch(function (err) { reject(err); });
    });
  }

  /* ── 한 턴: 음성·입력 공통 ── */
  function sendTurn(text, via) {
    text = String(text || "").trim();
    if (!text || !S.running) return;
    // 마이크가 AI 목소리를 되받은 경우(6초 내 55% 이상 유사)는 발화로 치지 않는다.
    if (S.spoken && S.spokenAt && Date.now() - S.spokenAt < 6000 && similar(text, S.spoken) > 0.55) return;
    if (S.busy) { toast("AI가 답하는 중입니다 — 잠시 뒤 다시 말씀해 주세요."); return; }
    if (S.speaking) stopSpeaking(true);
    turn("caller", text);
    S.history.push({ role: "caller", text: text });
    S.busy = true;
    setState("thinking", "… AI가 답을 만드는 중", "명함 지식에서 근거를 찾아 통화할 말로 정리합니다");

    var body = {
      tenant: TENANT, call_id: S.callId,
      history: S.history.slice(0, -1).slice(-14),
      user_text: text,
      instructions_extra: CARD_CONTEXT
    };
    fetch(API + "/v1/in-call/voice-turn", {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body)
    })
      .then(function (res) {
        return res.json().catch(function () { return null; }).then(function (j) { return { status: res.status, ok: res.ok, json: j }; });
      })
      .then(function (out) {
        S.busy = false;
        var b = out.json;
        if (!out.ok || !b || b.ok === false) throw new Error((b && b.detail) || (b && b.error) || ("HTTP " + out.status));
        S.history.push({ role: "ai", text: b.reply });
        turn("ai", b.reply);
        if (via === "voice") speak(b.reply); else if (!speak(b.reply)) setState("listening", "🎙️ 듣는 중", "말씀하세요 — AI가 듣고 있습니다");
      })
      .catch(function (err) {
        S.busy = false;
        var msg = err && err.message ? err.message : "network";
        turn("system", "AI 응답을 받지 못했습니다(" + msg + ") — 다시 말씀해 주시거나 명함 아래 긴급 콜백 예약을 남겨 주세요.");
        setState("listening", "🎙️ 듣는 중", "다시 말씀해 주세요");
      });
  }

  function similar(a, b) {
    var x = String(a || "").replace(/\s+/g, ""), y = String(b || "").replace(/\s+/g, "");
    if (!x || !y) return 0;
    var g = {};
    for (var i = 0; i < x.length - 1; i++) { var k = x.substr(i, 2); g[k] = (g[k] || 0) + 1; }
    var hit = 0;
    for (var j = 0; j < y.length - 1; j++) { var h = y.substr(j, 2); if (g[h]) { hit++; g[h]--; } }
    return (2 * hit) / Math.max(1, x.length + y.length - 2);
  }

  /* ── 통화 시작 ── */
  function startCall() {
    if (S.running) return;
    S.running = true; S.busy = false; S.history = []; S.lastSummary = null; S.lastTicket = null;
    S.callId = "CARD-" + Date.now().toString(36).toUpperCase();
    S.startedAt = Date.now(); S.mode = null;
    if (el.turns) el.turns.innerHTML = "";
    if (el.summary) el.summary.hidden = true;
    if (el.interim) { el.interim.hidden = true; el.interim.textContent = ""; }
    if (el.sumOut) { el.sumOut.textContent = ""; el.sumOut.className = "cs-out"; }
    if (el.mode) el.mode.hidden = true;
    el.start.disabled = true; el.end.disabled = false;
    el.input.disabled = false; el.send.disabled = false;
    if (el.tts) S.ttsOn = el.tts.getAttribute("aria-pressed") !== "false";
    timerStart();
    setState("connecting", "☎ 연결 중…", "AI 세션을 여는 중입니다(실시간 우선, 안 되면 자동으로 음성인식 통화)");
    turn("system", "웹 AI 음성 통화를 시작합니다 · 통화 ID " + S.callId);

    fetch(API + "/v1/in-call/realtime-session", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ tenant: TENANT, locale: "ko-KR", instructions_extra: CARD_CONTEXT })
    })
      .then(function (r) { return r.json(); })
      .then(function (s) {
        S.session = s || {};
        if (s && s.mode === "realtime") {
          return startRealtime(s).catch(function (err) {
            turn("system", "실시간 연결 실패(" + (err && err.message) + ") → 브라우저 음성인식 + 지식 응답으로 전환합니다.");
            startMic();
          });
        }
        startMic();
      })
      .catch(function (err) {
        S.running = false;
        timerStop();
        el.start.disabled = false; el.end.disabled = true;
        el.input.disabled = true; el.send.disabled = true;
        setState("error", "연결 실패 — AI 서버 응답 없음", "잠시 뒤 다시 시도하시거나 명함 아래 긴급 콜백 예약을 남겨 주세요");
        turn("system", "API 응답 없음(" + ((err && err.message) || "network") + ") · " + API);
      });
  }

  /* ── 통화 종료 → 요약 ── */
  function endCall() {
    if (!S.running) return;
    var dur = Math.max(1, Math.round((Date.now() - S.startedAt) / 1000));
    S.duration = dur;
    S.running = false;
    timerStop();
    stopSpeaking(false);
    if (S.rec) { try { S.rec.onend = null; S.rec.stop(); } catch (e) {} }
    if (S.dc) { try { S.dc.close(); } catch (e) {} }
    if (S.pc) { try { S.pc.close(); } catch (e) {} }
    if (S.mic) { try { S.mic.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {} }
    if (S.audio) { try { S.audio.srcObject = null; } catch (e) {} }
    S.busy = false;
    el.start.disabled = false; el.end.disabled = true;
    el.input.disabled = true; el.send.disabled = true;
    if (el.timer) el.timer.textContent = fmtDur(dur);

    var said = S.history.filter(function (h) { return h.role === "caller"; }).length;
    if (!said) {
      setState("ended", "통화를 종료했습니다", "다시 시작하거나 명함 아래 긴급 콜백 예약을 남겨 주세요");
      turn("system", "통화 시간 " + fmtDur(dur) + " · 남긴 말씀이 없어 요약은 생략했습니다.");
      return;
    }
    setState("thinking", "통화 종료 — 요약을 만드는 중", "의도·분류·후속 조치를 정리해 담당자에게 전달합니다");

    fetch(API + "/v1/in-call/complete", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        tenant: TICKET_TENANT, call_id: S.callId,
        started_at: new Date(S.startedAt).toISOString(), ended_at: new Date().toISOString(),
        duration_sec: dur,
        contact: (cb.contact && cb.contact.value || "").trim(),
        source: "디지털 명함 AI 전화",
        history: S.history
      })
    })
      .then(function (r) { return r.json(); })
      .then(function (p) {
        if (!p || !p.summary) throw new Error("no_summary");
        applySummary(p.summary, p);
      })
      .catch(function (err) {
        var local = localSummary(dur);
        turn("system", "요약 서버 응답 없음(" + ((err && err.message) || "network") + ") — 브라우저에서 정리한 요약을 보여 드립니다.");
        applySummary(local, { cs: { state: "unavailable" }, intake: { recommended: false } });
      });
  }

  function localSummary(dur) {
    var mine = S.history.filter(function (h) { return h.role === "caller"; }).map(function (h) { return h.text; });
    var ai = S.history.filter(function (h) { return h.role === "ai"; }).map(function (h) { return h.text; });
    return {
      call_id: S.callId, duration_sec: dur, intent: "일반 문의", category: "기타 문의",
      summary: (mine.length ? "고객: " + mine.join(" ").slice(0, 200) : "고객 발화 없음") + (ai.length ? " → AI 안내: " + ai[ai.length - 1].slice(0, 120) : ""),
      next_action: "담당자 확인 후 회신", needs_ticket: true, ppr: false, urgency: "보통", sentiment: "중립"
    };
  }

  function applySummary(sum, payload) {
    S.lastSummary = sum;
    S.lastTicket = (payload && payload.ticket) || null;
    setState("ended", "통화를 종료했습니다", "요약이 만들어졌습니다 — 필요하면 담당자에게 바로 접수하세요");
    if (!el.summary) return;
    el.summary.hidden = false;
    el.sumIntent.textContent = sum.intent + (sum.intent_detail ? " · " + sum.intent_detail : "");
    el.sumCategory.textContent = sum.category || "기타 문의";
    el.sumText.textContent = sum.summary || "—";
    el.sumNext.textContent = sum.next_action || "—";
    el.sumJson.textContent = JSON.stringify(sum, null, 2);
    el.sumBadge.textContent = (sum.ppr ? "PPR 이관" : sum.needs_ticket ? "CS 접수 권장" : "AI 자동 해결") + " · 시연";
    el.sumOut.textContent = "";
    el.sumOut.className = "cs-out";
    if (el.sumTicket) {
      el.sumTicket.disabled = false;
      if (payload && payload.cs && payload.cs.state === "unavailable") {
        el.sumOut.textContent = "지금은 접수 서버 응답이 없어 접수번호가 발급되지 않습니다.";
        el.sumOut.className = "cs-out err";
      }
    }
    try { el.summary.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (e) {}
  }

  /* ── 통화 요약을 CS로 접수 ── */
  function ticketFromCall() {
    if (!S.lastSummary) return;
    var contact = (cb.contact && cb.contact.value || "").trim();
    if (!isPhone(contact) && !isEmail(contact)) {
      if (cb.msg && !cb.msg.value.trim() && S.lastSummary.summary) cb.msg.value = S.lastSummary.summary.slice(0, 300);
      if (cb.contact) { cb.contact.focus(); cb.contact.setAttribute("aria-invalid", "true"); }
      toast("연락처(전화·이메일)를 입력하면 접수번호가 발급됩니다.");
      try { document.getElementById("staff").scrollIntoView({ behavior: "smooth", block: "center" }); } catch (e) {}
      return;
    }
    el.sumTicket.disabled = true;
    el.sumOut.textContent = "접수 중…";
    el.sumOut.className = "cs-out";
    fetch(API + "/v1/in-call/complete", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        tenant: TICKET_TENANT, call_id: S.callId, duration_sec: S.duration,
        contact: contact,
        customer_name: (cb.name && cb.name.value || "").trim() || "명함 방문 고객",
        source: "디지털 명함 AI 전화",
        history: S.history,
        create_ticket: true, force_ticket: true
      })
    })
      .then(function (r) { return r.json(); })
      .then(function (p) {
        var t = p && p.ticket;
        if (t && t.receipt_no) {
          el.sumOut.textContent = "접수번호 " + t.receipt_no + " · 담당자가 확인 후 연락드립니다.";
          el.sumOut.className = "cs-out ok";
        } else {
          el.sumOut.textContent = "접수가 완료되지 않았습니다(" + ((p && p.cs && p.cs.state) || "unknown") + "). 명함 아래 긴급 콜백 예약을 남겨 주세요.";
          el.sumOut.className = "cs-out err";
          el.sumTicket.disabled = false;
        }
      })
      .catch(function () {
        el.sumOut.textContent = "접수 서버에 닿지 못했습니다. 명함 아래 긴급 콜백 예약을 남겨 주세요.";
        el.sumOut.className = "cs-out err";
        el.sumTicket.disabled = false;
      });
  }

  /* ── 콜백 예약 접수 ── */
  function submitCallback(e) {
    e.preventDefault();
    var name = (cb.name.value || "").trim();
    var contact = (cb.contact.value || "").trim();
    var msg = (cb.msg.value || "").trim();
    var bad = null;
    if (!name) bad = cb.name;
    else if (!isPhone(contact) && !isEmail(contact)) bad = cb.contact;
    [cb.name, cb.contact].forEach(function (f) { f.removeAttribute("aria-invalid"); });
    if (bad) {
      bad.setAttribute("aria-invalid", "true");
      bad.focus();
      cbOut("err", "이름과 연락처(전화번호 또는 이메일)를 확인해 주세요.");
      return;
    }
    var subject = msg || "담당자 연결 요청";
    var lines = ["[긴급 콜백 예약] " + (S.urgency === "긴급" ? "긴급 · " : "") + subject];
    if (S.lastSummary && S.lastSummary.summary) lines.push("직전 AI 통화 요약: " + S.lastSummary.summary);
    if (S.lastSummary && S.lastSummary.next_action) lines.push("요청 후속: " + S.lastSummary.next_action);
    var body = {
      tenant: TICKET_TENANT,
      call_id: "CALLBACK-" + Date.now().toString(36).toUpperCase(),
      contact: contact,
      customer_name: name,
      source: "디지털 명함 긴급 콜백 예약",
      duration_sec: 0,
      meta: { callback: true, urgency: S.urgency, card: "aidodo.kr/card", subject: subject },
      history: [{ role: "caller", text: lines.join(" / ") }],
      create_ticket: true,
      force_ticket: true
    };
    cb.submit.disabled = true;
    cbOut("", "접수 중…");
    fetch(API + "/v1/in-call/complete", {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body)
    })
      .then(function (r) { return r.json(); })
      .then(function (p) {
        var t = p && p.ticket;
        if (t && t.receipt_no) {
          cbOut("ok", "<b>" + esc(name) + "님, 콜백 예약이 접수됐습니다.</b><br>접수번호 " + esc(t.receipt_no) +
            " · " + esc(S.urgency) + " · 담당자가 확인 후 " + esc(contact) + "로 연락드립니다.");
          cb.form.reset();
          setUrgency("보통");
          if (S.lastSummary) S.lastSummary = null;
        } else {
          cbOut("err", "접수번호가 발급되지 않았습니다(" + esc((p && p.cs && p.cs.state) || "unknown") + "). 잠시 뒤 다시 시도하시거나 godori@aidodo.kr로 알려 주세요.");
        }
      })
      .catch(function () {
        cbOut("err", "접수 서버에 닿지 못했습니다. 잠시 뒤 다시 시도하시거나 godori@aidodo.kr로 알려 주세요.");
      })
      .then(function () { cb.submit.disabled = false; });
  }
  function cbOut(kind, html) {
    if (!cb.out) return;
    cb.out.hidden = false;
    cb.out.className = "cb-out" + (kind ? " " + kind : "");
    cb.out.innerHTML = html;
  }
  function setUrgency(v) {
    S.urgency = v;
    Array.prototype.forEach.call(document.querySelectorAll(".urg-b"), function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-urg") === v ? "true" : "false");
    });
  }

  /* ── 타이머 ── */
  function timerStart() {
    S.startedAt = Date.now();
    timerStop();
    S.timerId = setInterval(function () {
      var sec = Math.round((Date.now() - S.startedAt) / 1000);
      if (el.timer) el.timer.textContent = fmtDur(sec);
    }, 500);
  }
  function timerStop() { if (S.timerId) clearInterval(S.timerId); S.timerId = null; }

  /* ── 공유 ── */
  function share() {
    var url = "https://aidodo.kr/card/";
    var data = { title: "이영도 · AIDODO 의장 디지털 명함", text: "AI가 실행하고, 사람이 승인합니다 — 이영도 의장 디지털 명함", url: url };
    if (navigator.share) {
      navigator.share(data).catch(function () {});
      return;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () { toast("명함 주소를 복사했습니다."); })
        .catch(function () { toast(url); });
    } else { toast(url); }
  }

  /* ── 이벤트 연결 ── */
  if (el.start) el.start.addEventListener("click", startCall);
  if (el.end) el.end.addEventListener("click", endCall);
  if (el.tts) el.tts.addEventListener("click", function () {
    S.ttsOn = !S.ttsOn;
    el.tts.setAttribute("aria-pressed", S.ttsOn ? "true" : "false");
    el.tts.textContent = S.ttsOn ? "🔊 음성 켜짐" : "🔇 음성 꺼짐";
    if (!S.ttsOn) stopSpeaking(false);
  });
  if (el.form) el.form.addEventListener("submit", function (e) {
    e.preventDefault();
    var v = (el.input.value || "").trim();
    if (!v) return;
    el.input.value = "";
    sendTurn(v, "text");
  });
  if (el.sumTicket) el.sumTicket.addEventListener("click", ticketFromCall);
  if (cb.form) cb.form.addEventListener("submit", submitCallback);
  Array.prototype.forEach.call(document.querySelectorAll(".urg-b"), function (b) {
    b.addEventListener("click", function () { setUrgency(b.getAttribute("data-urg")); });
  });
  var shareBtn = document.querySelector("[data-share]");
  if (shareBtn) shareBtn.addEventListener("click", share);
  var jump = document.querySelector("[data-scroll-call]");
  if (jump) jump.addEventListener("click", function () {
    try { document.getElementById("aiCall").scrollIntoView({ behavior: "smooth", block: "start" }); } catch (e) {}
    setTimeout(function () { if (el.start && !el.start.disabled) el.start.focus(); }, 420);
  });
  // 음성 목록은 비동기로 채워진다(모바일).
  try { if ("speechSynthesis" in window) window.speechSynthesis.getVoices(); } catch (e) {}

  window.__cardAi = { state: S, sendTurn: sendTurn, startCall: startCall, endCall: endCall };
})();
