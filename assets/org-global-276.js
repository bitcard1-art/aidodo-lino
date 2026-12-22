/* AIDODO 허브 #organization 하단 — 50개국 국가 본부장(49명) + 신규 글로벌 조직 176명 (2026-12-22)
 * - 정적 공개 JSON 1회 fetch: /assets/agent-routing-276.json (유료 API 0원 · 읽기 전용)
 * - 5개국어(ko·en·ja·vi·zh): ko는 한국어 실명·직함 / 그 외는 display_name_en·role_title_en (한글 잔존 0)
 * - html[lang] 변경 감지(MutationObserver) → 칩·카드·라벨 즉시 다시 렌더
 * - 기본 노출: 국가 본부장 49장 전부 + 신규 176명 중 12장(국가 칩 필터 · 「전체 펼치기 (176명)」 버튼)
 */
(function () {
  'use strict';
  var root = document.getElementById('orgGlobal276');
  if (!root) return;
  if (window.__AIDODO_ORG_GLOBAL_276__) return;
  window.__AIDODO_ORG_GLOBAL_276__ = true;

  var DATA_URL = '/assets/agent-routing-276.json?v=20261222a';
  var PREVIEW = 12; /* 「전체 176명」 칩 선택 시 첫 화면 기본 노출 카드 수 */
  var LANGS = ['ko', 'en', 'ja', 'vi', 'zh'];

  var chGrid = document.getElementById('orgChGrid');
  var chipsEl = document.getElementById('orgGChips');
  var newGrid = document.getElementById('orgGNewGrid');
  var countEl = document.getElementById('orgGCount');
  var moreBtn = document.getElementById('orgGMoreBtn');

  var state = { lang: detectLang(), dn: null, data: null, country: '', expanded: false };

  function detectLang() {
    var l = (document.documentElement.lang || 'ko').toLowerCase();
    for (var i = 0; i < LANGS.length; i++) if (l.indexOf(LANGS[i]) === 0) return LANGS[i];
    return 'ko';
  }

  function T(key, vars) {
    var all = window.AIDODO_I18N || {};
    var d = all[state.lang] || {};
    var ko = all.ko || {};
    var s = (d[key] != null) ? d[key] : (ko[key] != null ? ko[key] : key);
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        s = String(s).replace(new RegExp('\\{' + k + '\\}', 'g'), vars[k]);
      });
    }
    return s;
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function flag(cc) {
    if (!cc || cc.length !== 2) return '';
    try {
      return String.fromCodePoint(0x1F1E6 + cc.charCodeAt(0) - 65, 0x1F1E6 + cc.charCodeAt(1) - 65);
    } catch (e) { return cc; }
  }

  function displayNames() {
    try {
      if (typeof Intl !== 'undefined' && Intl.DisplayNames) {
        return new Intl.DisplayNames([state.lang === 'zh' ? 'zh-Hans' : state.lang], { type: 'region' });
      }
    } catch (e) {}
    return null;
  }

  function countryName(cc) {
    if (!cc) return '';
    if (state.lang === 'ko') {
      var cs = (state.data && state.data.countries) || [];
      for (var i = 0; i < cs.length; i++) if (cs[i].code === cc) return cs[i].name || cc;
      return cc;
    }
    if (state.dn) {
      try {
        var n = state.dn.of(cc);
        if (n && n !== cc) return n;
      } catch (e) {}
    }
    return cc;
  }

  function nameOf(a) {
    if (!a) return '';
    if (state.lang === 'ko') return a.display_name || a.name || '';
    return a.display_name_en || a.display_name || a.name || '';
  }

  function roleOf(a) {
    if (!a) return '';
    if (state.lang === 'ko') return a.role_title || '';
    return a.role_title_en || '';
  }

  function pfLabel(pf) {
    if (!pf) return '';
    if (pf === 'ALL') return T('org276.pf.all');
    if (pf === 'Lead') return T('org276.pf.lead');
    return pf;
  }

  function primaryCountry(a) {
    if (a.country_head_countries && a.country_head_countries.length) return a.country_head_countries[0];
    return a.country || '';
  }

  /* ---------- 50개국 국가 본부장 49명 ---------- */
  function countryHeads() {
    var list = ((state.data && state.data.agents) || []).filter(function (a) { return a.is_country_head; });
    list.sort(function (a, b) {
      var ca = primaryCountry(a), cb = primaryCountry(b);
      var ka = ca === 'KR' ? '' : (ca || 'ZZ');
      var kb = cb === 'KR' ? '' : (cb || 'ZZ');
      if (ka !== kb) return ka < kb ? -1 : 1;
      return String(a.agent_id || '').localeCompare(String(b.agent_id || ''));
    });
    return list;
  }

  function chCard(a) {
    var covers = (a.country_head_countries && a.country_head_countries.length)
      ? a.country_head_countries.slice()
      : (a.country ? [a.country] : []);
    var flags = covers.map(flag).join('');
    var cnames = covers.map(countryName).filter(Boolean).join(' · ');
    var url = a.card_url || (a.card_id ? ('https://panc.krsys.net/c/' + a.card_id) : 'https://panc.krsys.net');
    var h = '<article class="og-card og-card--ch">';
    h += '<div class="og-top"><span class="og-flag" aria-hidden="true">' + esc(flags) + '</span><span class="og-cc">' + esc(covers.join('·')) + '</span><span class="og-badge og-badge--ch">👑 ' + esc(T('org.g.ch.badge')) + '</span></div>';
    h += '<h4 class="og-name"><a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(nameOf(a)) + '</a></h4>';
    h += '<p class="og-role">' + esc(roleOf(a)) + '</p>';
    h += '<div class="og-foot"><a class="og-panc" href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(T('org.g.panc')) + '</a><span class="og-cn">' + esc(cnames) + '</span></div>';
    h += '</article>';
    return h;
  }

  function renderCh() {
    if (!chGrid) return;
    var list = countryHeads();
    if (!list.length) {
      chGrid.innerHTML = '<p class="org-global-msg">' + esc(T('org.g.error')) + '</p>';
      return;
    }
    chGrid.innerHTML = list.map(chCard).join('');
  }

  /* ---------- 신규 글로벌 조직 176명 (매트릭스 144 + 씨앗 32) ---------- */
  function newSeats() {
    return ((state.data && state.data.agents) || []).filter(function (a) {
      return a.entity_type === 'matrix' || a.entity_type === 'seed32';
    });
  }

  function newCard(a) {
    var cc = a.country || '';
    var url = a.card_url || (a.card_id ? ('https://panc.krsys.net/c/' + a.card_id) : 'https://panc.krsys.net');
    var isSeed = a.entity_type === 'seed32';
    var h = '<article class="og-card">';
    h += '<div class="og-top"><span class="og-flag" aria-hidden="true">' + esc(flag(cc)) + '</span><span class="og-cc">' + esc(cc) + '</span>';
    h += '<span class="og-badge' + (isSeed ? ' og-badge--sd' : '') + '">' + esc(isSeed ? T('org.g.seed32') : T('org.g.matrix')) + '</span>';
    if (a.is_country_head) h += '<span class="og-badge og-badge--ch">👑</span>';
    h += '</div>';
    h += '<h4 class="og-name"><a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(nameOf(a)) + '</a></h4>';
    h += '<p class="og-role">' + esc(roleOf(a)) + '</p>';
    h += '<div class="og-foot"><a class="og-panc" href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(T('org.g.panc')) + '</a>';
    if (a.platform) h += '<span class="og-pf">' + esc(pfLabel(a.platform)) + '</span>';
    h += '</div></article>';
    return h;
  }

  function chipCounts(list) {
    var map = {}, order = [];
    list.forEach(function (a) {
      var c = a.country || '';
      if (!map[c]) { map[c] = 0; order.push(c); }
      map[c]++;
    });
    order.sort(function (a, b) { return (map[b] - map[a]) || (a < b ? -1 : a > b ? 1 : 0); });
    return order.map(function (c) { return { code: c, count: map[c] }; });
  }

  function renderChips(list) {
    if (!chipsEl) return;
    var items = chipCounts(list);
    var total = list.length;
    var h = '<button type="button" class="og-chip" data-cc="" aria-pressed="' + (state.country === '' ? 'true' : 'false') + '">' + esc(T('org.g.filter.all')) + ' <b>' + total + '</b></button>';
    items.forEach(function (it) {
      h += '<button type="button" class="og-chip" data-cc="' + esc(it.code) + '" aria-pressed="' + (state.country === it.code ? 'true' : 'false') + '">' + esc(flag(it.code)) + ' ' + esc(countryName(it.code)) + ' <b>' + it.count + '</b></button>';
    });
    chipsEl.innerHTML = h;
  }

  function renderNew() {
    if (!newGrid) return;
    var all = newSeats();
    var counts = {};
    all.forEach(function (a) { counts[a.country || ''] = (counts[a.country || ''] || 0) + 1; });
    var list = state.country ? all.filter(function (a) { return (a.country || '') === state.country; }) : all.slice();
    list.sort(function (a, b) {
      var ca = a.country || '', cb = b.country || '';
      if (ca !== cb) {
        if (ca === 'KR') return -1;
        if (cb === 'KR') return 1;
        var d = (counts[cb] || 0) - (counts[ca] || 0);
        if (d) return d;
        return ca < cb ? -1 : 1;
      }
      if (a.entity_type !== b.entity_type) return a.entity_type === 'matrix' ? -1 : 1;
      return String(a.agent_id || '').localeCompare(String(b.agent_id || ''));
    });

    var showAll = !!state.country || state.expanded;
    var shown = showAll ? list : list.slice(0, PREVIEW);
    newGrid.innerHTML = shown.map(newCard).join('');
    if (countEl) countEl.textContent = T('org.g.count', { shown: shown.length, total: list.length });
    if (moreBtn) {
      if (list.length > PREVIEW) {
        moreBtn.hidden = false;
        moreBtn.textContent = showAll ? T('org.g.collapse') : T('org.g.expand', { n: list.length });
      } else {
        moreBtn.hidden = true;
        moreBtn.textContent = '';
      }
    }
  }

  function renderAll() {
    renderCh();
    renderChips(newSeats());
    renderNew();
  }

  function bind() {
    if (chipsEl) {
      chipsEl.addEventListener('click', function (e) {
        var b = e.target && e.target.closest ? e.target.closest('.og-chip') : null;
        if (!b) return;
        state.country = b.getAttribute('data-cc') || '';
        state.expanded = false;
        renderChips(newSeats());
        renderNew();
      });
    }
    if (moreBtn) {
      moreBtn.addEventListener('click', function () {
        state.expanded = !state.expanded;
        renderNew();
      });
    }
  }

  function init(data) {
    state.data = data;
    state.dn = displayNames();
    bind();
    renderAll();
  }

  try {
    new MutationObserver(function () {
      var l = detectLang();
      if (l === state.lang) return;
      state.lang = l;
      state.dn = displayNames();
      if (state.data) renderAll();
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'data-lang'] });
  } catch (e) {}

  fetch(DATA_URL, { cache: 'force-cache', credentials: 'omit' })
    .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .then(init)
    .catch(function () {
      if (chGrid) chGrid.innerHTML = '<p class="org-global-msg">' + esc(T('org.g.error')) + '</p>';
      if (newGrid) newGrid.innerHTML = '<p class="org-global-msg">' + esc(T('org.g.error')) + '</p>';
      if (countEl) countEl.textContent = '';
    });
})();
