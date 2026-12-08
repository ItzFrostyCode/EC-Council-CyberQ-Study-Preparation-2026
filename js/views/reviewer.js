/**
 * CyberQ Study Preparation 2026 — Reviewer view: compact reading mode with search, categories, mastery marks, scroll tracking and active-time tracking.
 */
(function () {
  'use strict';
  var D = window.CQData, S = window.CQStore, C = window.CQ = window.CQ || {}, M = window.CQMusic;
  var A = window.CQApp = window.CQApp || {}, V = window.CQViews = window.CQViews || {};
  function go(h) { return A.go(h); }
  var esc = function (s) { return C.esc(s); };
  var root = A.root, viewTimers = A.viewTimers, viewCleanups = A.viewCleanups;
  function each(sel, fn) { Array.prototype.forEach.call(root.querySelectorAll(sel), fn); }
  function byId(id) { return document.getElementById(id); }
  // Cross-module helpers (resolved at call time, so load order only matters for top-level code)
  function answerHtml() { return A.answerHtml.apply(this, arguments); }
  function readingNotesHtml() { return A.readingNotesHtml.apply(this, arguments); }
  function bar() { return A.bar.apply(this, arguments); }
  function catName() { return A.catName.apply(this, arguments); }
  function esc() { return C.esc.apply(this, arguments); }
  function exam() { return A.exam.apply(this, arguments); }
  function lastInteractionAt() { return A.lastInteractionAt.apply(this, arguments); }
  function modal() { return A.modal.apply(this, arguments); }
  function numberLabel() { return A.numberLabel.apply(this, arguments); }
  function questionHtml() { return A.questionHtml.apply(this, arguments); }
  function reviewSummaryModal() { return A.reviewSummaryModal.apply(this, arguments); }
  function settings() { return A.settings.apply(this, arguments); }
  function toast() { return A.toast.apply(this, arguments); }
  function weak() { return A.weak.apply(this, arguments); }
  // ============================================================ REVIEWER
  function icon(path) { return '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="' + path + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'; }
  var ICON_BACK = icon('M15 5l-7 7 7 7'), ICON_FILTER = icon('M4 6h16M7 12h10M10 18h4'), ICON_MORE = icon('M5 12h.01M12 12h.01M19 12h.01');
  // The same template as the timed Concept Reviewer.
  function studyHtml(q, showOthers) {
    var cid = C.deck.build().byQuestion[q.id];
    if (!cid) return readingNotesHtml(q, showOthers);
    return '<div class="rv-study">' + A.cardSections(C.deck.card(cid)) + '</div>' +
      (showOthers ? readingNotesHtml(Object.assign({}, q, { explanation: '' }), true) : '') +
      (!showOthers && q.verify_note ? '<p class="notice notice-warn small">' + esc(q.verify_note) + '</p>' : '');
  }
  function sameScope(a, b) { return JSON.stringify(a.questionIds) === JSON.stringify(b.questionIds) && !!a.custom === !!b.custom; }
  function beginReview(snapshot) {
    if (!snapshot.questionIds.length) { toast('No questions match this selection.', 'warn'); return; }
    var act = C.getActiveReview();
    if (act && sameScope(act.snapshot, snapshot)) { go('#/review'); return; }
    if (act) {
      modal({
        title: 'Start a new review session?',
        html: '<p>A review session for a different selection is still open (started ' + esc(C.fmtDateTime(act.startedAt)) + ', ' + act.reviewed.length + ' reviewed).</p><p>Starting a new session will end and save that one.</p>',
        actions: [
          { label: 'Cancel' },
          { label: 'Resume previous', fn: function () { go('#/review'); } },
          { label: 'End it & start new', cls: 'btn-primary', fn: function () { C.finalizeReview(C.getActiveReview(), 'completed', 'Ended when a new review session was started.'); C.startReview(snapshot); go('#/review'); } }
        ]
      });
      return;
    }
    C.startReview(snapshot);
    go('#/review');
  }

  function segmentsOf(ids) {
    var segs = [];
    ids.forEach(function (id) {
      var q = D.byId[id];
      var last = segs[segs.length - 1];
      if (!last || last.category_key !== q.category_key) segs.push({ category_key: q.category_key, group_key: q.group_key, ids: [id] });
      else last.ids.push(id);
    });
    return segs;
  }

  function viewReview() {
    document.title = 'CyberQ';
    var r = C.getActiveReview();
    if (!r) {
      root.innerHTML = '<div class="page"><div class="empty-state"><h1 class="page-title">No active review session</h1><p class="muted">Choose sources, modules and categories, then press <strong>Review selected</strong>.</p><a class="btn btn-primary" href="#/sources">Go to Study Sources</a></div></div>';
      return;
    }
    var ids = r.snapshot.questionIds.filter(function (id) { return D.byId[id]; });
    if (!ids.length) {
      root.innerHTML = '<div class="page"><div class="notice notice-warn">None of the questions in this review session exist in the current datasets.</div><button class="btn btn-primary" id="endEmpty">End session</button></div>';
      document.getElementById('endEmpty').onclick = function () { C.finalizeReview(r, 'completed', 'No questions available.'); go('#/sources'); };
      return;
    }
    // Recovery: record a gap (refresh/close) longer than a minute as an interruption.
    var now = Date.now();
    if (now - r.lastActiveAt > 60000) { r.interruptions.push({ from: r.lastActiveAt, to: now }); }
    r.lastActiveAt = now;
    if (r.position >= ids.length) r.position = 0;
    C.saveReview(r);

    var prefs = S.get('prefs');
    var hideAnswers = !!prefs.reviewer.hideAnswers, showOthers = !!prefs.reviewer.showOtherChoices, showHints = !!prefs.reviewer.showHints;
    var shown = {}; // answers revealed by tapping, while "Hide answers" is on
    var scopeIds = ids, order = prefs.reviewer.order, segs;
    // Ordering only rearranges what is shown; the session's question set is unchanged.
    function categorySegments() {
      var lastGroup = null;
      return segmentsOf(scopeIds).map(function (sg, i, all) {
        var q = D.byId[sg.ids[0]], heading = null;
        if (sg.group_key !== lastGroup) { lastGroup = sg.group_key; heading = D.sources[q.source_id].code + ' · ' + numberLabel(sg.group_key); }
        return { title: q.category, sub: D.sources[q.source_id].short + ' · ' + D.numberLabel(q.source_id, q.source_number) + (q.term ? ' · ' + q.term : '') + ' · Category ' + (i + 1) + ' of ' + all.length, heading: heading, ids: sg.ids };
      });
    }
    // inside one list, a series or a numbered set counts up; its items sit together where the first one was
    function inStudyOrder(list) {
      var groups = {}, keys = list.map(function (id) {
        var q = D.byId[id], r = window.CQSequences.rank(q.category, q.answer), k = r ? null : D.seqKey(q.answer);
        var key = r ? q.category_key + '|' + r.series : k && k.group.charAt(0) !== '#' ? q.category_key + '|' + k.group : null;
        if (key) (groups[key] = groups[key] || []).push({ id: id, n: r ? r.n : k.n });
        return key;
      });
      var done = {};
      return list.reduce(function (out, id, i) {
        var key = keys[i];
        if (!key || groups[key].length < 2) out.push(id);
        else if (!done[key]) { done[key] = true; groups[key].sort(function (a, b) { return a.n - b.n; }).forEach(function (o) { out.push(o.id); }); }
        return out;
      }, []);
    }
    function applyOrder() {
      var keep = r.currentId;
      if (order === 'connected') segs = C.connectedSegments(scopeIds);
      else if (order === 'random') { r.randomSeed = r.randomSeed || (Date.now() % 2147483647) || 1; segs = C.randomSegments(scopeIds, r.randomSeed); }
      else { order = 'original'; segs = categorySegments(); }
      // "meta" lines up with the ids, so grouped views keep their own order
      if (order !== 'random') segs.forEach(function (sg) { if (!sg.meta) sg.ids = inStudyOrder(sg.ids); });
      ids = segs.reduce(function (all, sg) { return all.concat(sg.ids); }, []);
      r.position = keep && ids.indexOf(keep) !== -1 ? ids.indexOf(keep) : Math.min(r.position, ids.length - 1);
    }
    function sourceLine(q) { return D.sources[q.source_id].code + ' ' + D.numberLabel(q.source_id, q.source_number) + ' · ' + q.category + (q.source_reference ? ' · ' + q.source_reference : ''); }
    applyOrder();

    var collapsed = {}; // explanations the user closed (they are open by default)
    var open = '', query = ''; // open toolbar sheet: '' | 'filter' | 'menu'
    var settleTimer = null;

    function curSegIndex() { var id = ids[r.position]; for (var i = 0; i < segs.length; i++) if (segs[i].ids.indexOf(id) !== -1) return i; return 0; }
    function isVisible(id) { return !hideAnswers || !!shown[id]; }

    function markSeen(id) {
      C.addUnique(r.viewed, id);
      C.updateProgress(id, function (p) { p.v = 1; p.lv = Date.now(); });
      if (isVisible(id)) markReviewed(id);
    }
    function markCurrent() { r.currentId = ids[r.position]; markSeen(r.currentId); C.saveReview(r); }
    function markReviewed(id) {
      if (r.reviewed.indexOf(id) !== -1) return;
      r.reviewed.push(id);
      C.updateProgress(id, function (p) { p.r = 1; p.lr = Date.now(); });
    }
    function segCount(sg) { return sg.ids.filter(function (id) { return r.reviewed.indexOf(id) !== -1; }).length; }
    function countText() { var st = C.reviewStats(r); return st.reviewed + ' / ' + st.total + ' reviewed'; }

    // Reading position follows the scroll: whatever stays on screen for a moment counts as read.
    function settle() {
      if (r.status !== 'active' || document.visibilityState !== 'visible') return;
      var line = window.innerHeight * 0.4, seen = [], current = null;
      Array.prototype.forEach.call(root.querySelectorAll('.rv-q'), function (li) {
        var b = li.getBoundingClientRect(), onLine = b.top <= line && b.bottom > line;
        if (onLine) current = li.getAttribute('data-qid');
        if (onLine || (b.top >= 0 && b.bottom <= window.innerHeight)) seen.push(li.getAttribute('data-qid'));
      });
      if (!seen.length) return;
      r.position = ids.indexOf(current || seen[0]); r.currentId = ids[r.position];
      seen.forEach(markSeen);
      C.saveReview(r);
      var el = byId('rvCount'); if (el) el.textContent = countText();
      var st = C.reviewStats(r), fill = root.querySelector('.rv-bar .bar span'); if (fill) fill.style.width = C.pct(st.reviewed, st.total) + '%';
      segs.forEach(function (sg, i) {
        var n = root.querySelector('[data-seg="' + i + '"] .muted'); if (n) n.textContent = segCount(sg) + '/' + sg.ids.length;
      });
    }
    function queueSettle() { clearTimeout(settleTimer); settleTimer = setTimeout(settle, 800); }

    function draw(scrollToCurrent) {
      var si = curSegIndex(), seg = segs[si];
      var st = C.reviewStats(r);
      var prog = C.getProgress();
      var h = '<div class="page page-review">';
      h += '<div class="rv-bar" id="rvBar"><div class="rv-row">' +
        '<button type="button" class="rv-icon" id="rvBack" aria-label="Back">' + ICON_BACK + '</button>' +
        '<input type="search" id="rvSearch" class="rv-search" placeholder="Search" aria-label="Search this review" autocomplete="off" value="' + esc(query) + '">' +
        '<button type="button" class="rv-icon bar-theme" data-theme-toggle aria-label="Switch between light and dark mode" title="Light / dark mode"><svg class="i-sun" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><svg class="i-moon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></button>' +
        '<button type="button" class="rv-icon" id="rvFilter" aria-expanded="' + (open === 'filter') + '" aria-controls="rvPanel" aria-label="Categories and display options" title="Categories and display options">' + ICON_FILTER + '</button>' +
        '<button type="button" class="rv-icon" id="rvMore" aria-expanded="' + (open === 'menu') + '" aria-controls="rvMenu" aria-label="Session actions" title="Session actions">' + ICON_MORE + '</button></div>' +
        bar(C.pct(st.reviewed, st.total), 'bar-thin') +
        '<ul class="rv-sheet rv-results" id="rvResults" hidden></ul>' +
        '<div class="rv-sheet rv-menu" id="rvMenu"' + (open === 'menu' ? '' : ' hidden') + '><button type="button" class="rv-item" id="rvExam">Take exam</button><button type="button" class="rv-item" id="rvMemorize">Concept mode (timed)</button><button type="button" class="rv-item" id="rvEnd">End session</button></div>' +
        '<div class="rv-sheet" id="rvPanel"' + (open === 'filter' ? '' : ' hidden') + '>' +
        '<label class="switch"><input type="checkbox" id="rvHints"' + (showHints ? ' checked' : '') + '> <span>Show hints (highlighted clues)</span></label>' +
        '<label class="switch"><input type="checkbox" id="rvHide"' + (hideAnswers ? ' checked' : '') + '> <span>Hide answers</span></label>' +
        '<label class="switch"><input type="checkbox" id="rvOthers"' + (showOthers ? ' checked' : '') + '> <span>Explain other choices</span></label>' +
        '<div class="rv-order" role="group" aria-label="Review order">' + [['original', 'Original'], ['connected', 'Connected'], ['random', 'Random']].map(function (o) {
          return '<button type="button" data-order="' + o[0] + '" aria-pressed="' + (order === o[0]) + '">' + o[1] + '</button>';
        }).join('') + '</div>' +
        '<h2 class="rv-panel-title">' + segs.length + (order === 'original' ? ' categor' + (segs.length === 1 ? 'y' : 'ies') : order === 'connected' ? ' groups' : ' sets') + '</h2><ol class="outline-list">';
      segs.forEach(function (sg, i) {
        if (sg.heading) h += '<li class="outline-num">' + esc(sg.heading) + '</li>';
        var cnt = segCount(sg);
        h += '<li><button type="button" class="outline-cat' + (i === si ? ' current' : '') + (cnt === sg.ids.length ? ' done' : '') + '" data-seg="' + i + '">' + esc(sg.title) + ' <span class="muted">' + cnt + '/' + sg.ids.length + '</span></button></li>';
      });
      h += '</ol></div></div>';
      h += '<section class="rv-main"><header class="rv-head"><h1 class="rv-cat">' + esc(seg.title) + '</h1>' +
        '<p class="rv-sub">' + esc(seg.sub) + ' · ' + seg.ids.length + ' card' + (seg.ids.length === 1 ? '' : 's') + '</p>' +
        '<p class="rv-sub"><span id="rvCount">' + countText() + '</span> · <span class="num" id="rvTimer" title="Active study time in this session">' + C.hms(r.activeMs) + '</span><span class="rv-idle" id="rvIdle" hidden> idle — paused</span></p></header>';
      h += '<ol class="rv-list">';
      seg.ids.forEach(function (id, n) {
        var q = D.byId[id], p = prog[id] || {};
        var topicLine = (q.source_id === 'ias_handouts' && q.topic && q.topic !== q.category) ? '<div class="rv-topic">' + esc(q.topic) + '</div>' : '';
        h += '<li class="rv-q" id="rq-' + esc(id) + '" data-qid="' + esc(id) + '">' + topicLine +
          // answer (or reveal) beside the number, the description on the lines below
          '<div class="rv-lead"><span class="rv-num">' + (n + 1) + '.</span><div class="rv-reply">' +
          (isVisible(id) ? answerHtml(q) : '<button type="button" class="rv-reveal" data-reveal="' + esc(id) + '">Show answer</button>') + '</div>' +
          '<button type="button" class="rv-mark ok" data-master="' + esc(id) + '" aria-pressed="' + !!p.m + '" aria-label="Mastered" title="Mastered">✓</button>' +
          '<button type="button" class="rv-mark warn" data-diff="' + esc(id) + '" aria-pressed="' + !!p.d + '" aria-label="Difficult" title="Difficult">!</button></div>' +
          questionHtml(q) +
          (order === 'original' ? '' : '<p class="rv-src"' + (seg.meta ? ' title="' + esc(seg.meta[n].grouping_evidence) + '"' : '') + '>' + esc(sourceLine(q)) + '</p>') +
          (isVisible(id) ? studyHtml(q, showOthers) : '') + '</li>';
      });
      h += '</ol>';
      h += '<nav class="rv-next" aria-label="Category navigation">' +
        (si > 0 ? '<button type="button" class="btn btn-ghost" id="prevCat">‹ Previous</button>' : '') +
        (si < segs.length - 1 ? '<button type="button" class="btn btn-primary" id="nextCat">Next: ' + esc(segs[si + 1].title) + ' ›</button>'
          : '<button type="button" class="btn btn-primary" id="doneBtn">Finish review</button>') + '</nav>';
      h += '</section><div class="rv-step" id="rvStep"><button type="button" id="prevQ" aria-label="Previous card" title="Previous card">↑</button><button type="button" id="nextQ" aria-label="Next card" title="Next card">↓</button></div></div>';
      root.innerHTML = h;
      if (showHints) seg.ids.forEach(function (id) { C.markCues(byId('rq-' + id), D.byId[id]); });
      bind();
      if (scrollToCurrent) {
        var el = byId('rq-' + ids[r.position]);
        if (!el || seg.ids[0] === ids[r.position]) window.scrollTo(0, 0);
        else el.scrollIntoView({ block: 'start' });
      }
      queueSettle();
    }

    function setOpen(name) {
      open = name;
      byId('rvPanel').hidden = open !== 'filter'; byId('rvMenu').hidden = open !== 'menu';
      byId('rvFilter').setAttribute('aria-expanded', open === 'filter'); byId('rvMore').setAttribute('aria-expanded', open === 'menu');
      if (open) { query = ''; byId('rvSearch').value = ''; showResults(); }
    }

    // Search within this review; picking a result jumps to that question.
    function showResults() {
      var box = byId('rvResults'), term = query.trim().toLowerCase();
      box.hidden = !term;
      if (!term) { box.innerHTML = ''; return; }
      var hits = ids.filter(function (id) {
        var q = D.byId[id];
        return [q.question, (q.question_parts || []).join(' '), q.answer, (q.answer_list || []).join(' '), q.category].join(' ').toLowerCase().indexOf(term) !== -1;
      });
      var max = 20;
      box.innerHTML = hits.slice(0, max).map(function (id) {
        var q = D.byId[id], parts = q.question_parts;
        return '<li><button type="button" class="rv-hit" data-hit="' + esc(id) + '"><span class="rv-hit-q">' + esc(parts && parts.length ? parts[parts.length - 1] : q.question) + '</span><span class="muted small">#' + (ids.indexOf(id) + 1) + ' · ' + esc(q.category) + '</span></button></li>';
      }).join('') + '<li class="muted small rv-hit-count">' + (!hits.length ? 'No matching cards.' : hits.length > max ? 'Showing ' + max + ' of ' + hits.length + ' matches.' : hits.length + ' match' + (hits.length === 1 ? '' : 'es') + '.') + '</li>';
      Array.prototype.forEach.call(box.querySelectorAll('[data-hit]'), function (b) {
        b.onclick = function () { query = ''; setPos(ids.indexOf(b.getAttribute('data-hit'))); };
      });
    }

    function setPos(p, scroll) {
      if (p < 0 || p >= ids.length) return;
      r.position = p; markCurrent(); draw(scroll !== false);
    }
    // The arrows scroll to the card above or below what is on screen. They go by the screen, not by the
    // saved position, so they keep working however short the cards are.
    function step(dir) {
      var cards = Array.prototype.slice.call(root.querySelectorAll('.rv-q'));
      if (!cards.length) return;
      var at = parseFloat(getComputedStyle(cards[0]).scrollMarginTop) || 0;
      var atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      var target = dir > 0
        ? (atEnd ? null : cards.filter(function (c) { return c.getBoundingClientRect().top > at + 4; })[0])
        : cards.filter(function (c) { return c.getBoundingClientRect().top < at - 4; }).pop();
      if (target) { target.scrollIntoView({ block: 'start' }); queueSettle(); return; }
      var si = curSegIndex() + dir;
      if (dir > 0) si = segs.indexOf(segs.filter(function (sg) { return sg.ids.indexOf(cards[cards.length - 1].getAttribute('data-qid')) !== -1; })[0]) + 1;
      if (dir < 0) si = segs.indexOf(segs.filter(function (sg) { return sg.ids.indexOf(cards[0].getAttribute('data-qid')) !== -1; })[0]) - 1;
      if (si >= 0 && si < segs.length) {
        // into the neighbouring category: its first card going down, its last card going up
        var ids2 = segs[si].ids;
        setPos(ids.indexOf(ids2[dir > 0 ? 0 : ids2.length - 1]));
      } else window.scrollTo(0, dir > 0 ? document.documentElement.scrollHeight : 0);
    }
    function jumpSeg(delta) {
      var si = curSegIndex() + delta;
      if (si < 0 || si >= segs.length) return;
      setPos(ids.indexOf(segs[si].ids[0]));
    }
    function bind() {
      var prev = byId('prevCat'), next = byId('nextCat'), fin = byId('doneBtn');
      if (prev) prev.onclick = function () { jumpSeg(-1); };
      if (next) next.onclick = function () { jumpSeg(1); };
      if (fin) fin.onclick = function () { confirmEnd('end'); };
      byId('rvSearch').oninput = function () { query = this.value; if (open) { var q = query; setOpen(''); query = this.value = q; } showResults(); };
      showResults();
      byId('rvFilter').onclick = function () { setOpen(open === 'filter' ? '' : 'filter'); };
      byId('rvMore').onclick = function () { setOpen(open === 'menu' ? '' : 'menu'); };
      function setPref(key, value) { var p = S.get('prefs'); p.reviewer[key] = value; S.set('prefs', p); }
      byId('rvHide').onchange = function () { hideAnswers = this.checked; setPref('hideAnswers', hideAnswers); shown = {}; draw(false); };
      byId('prevQ').onclick = function () { step(-1); };
      byId('nextQ').onclick = function () { step(1); };
      Array.prototype.forEach.call(root.querySelectorAll('[data-order]'), function (b) {
        b.onclick = function () {
          order = b.getAttribute('data-order'); setPref('order', order);
          if (order === 'random') r.randomSeed = 0; // a fresh shuffle each time Random is chosen
          r.currentId = null; r.position = 0; applyOrder(); markCurrent(); draw(true);
        };
      });
      byId('rvHints').onchange = function () { showHints = this.checked; setPref('showHints', showHints); draw(false); };
      byId('rvOthers').onchange = function () { showOthers = this.checked; setPref('showOtherChoices', showOthers); draw(false); };
      byId('rvBack').onclick = leaveReview;
      byId('rvExam').onclick = function () { confirmEnd('exam'); };
      byId('rvMemorize').onclick = function () { A.memorize(r.snapshot); };
      byId('rvEnd').onclick = function () { confirmEnd('end'); };
      Array.prototype.forEach.call(root.querySelectorAll('[data-seg]'), function (b) {
        b.onclick = function () { open = ''; setPos(ids.indexOf(segs[+b.getAttribute('data-seg')].ids[0])); };
      });
      Array.prototype.forEach.call(root.querySelectorAll('[data-reveal]'), function (b) {
        b.onclick = function () { var id = b.getAttribute('data-reveal'); shown[id] = true; r.position = ids.indexOf(id); markCurrent(); draw(false); };
      });
      Array.prototype.forEach.call(root.querySelectorAll('[data-master]'), function (b) {
        b.onclick = function () {
          var id = b.getAttribute('data-master');
          var e = C.updateProgress(id, function (p) { p.m = p.m ? 0 : 1; if (p.m) { p.r = 1; p.lr = Date.now(); } });
          if (e.m) { C.addUnique(r.mastered, id); C.addUnique(r.reviewed, id); } else C.removeVal(r.mastered, id);
          C.saveReview(r); b.setAttribute('aria-pressed', !!e.m); queueSettle();
        };
      });
      Array.prototype.forEach.call(root.querySelectorAll('[data-diff]'), function (b) {
        b.onclick = function () {
          var id = b.getAttribute('data-diff');
          var e = C.updateProgress(id, function (p) { p.d = p.d ? 0 : 1; });
          if (e.d) C.addUnique(r.difficult, id); else C.removeVal(r.difficult, id);
          C.saveReview(r); b.setAttribute('aria-pressed', !!e.d);
        };
      });
      document.onkeydown = function (e) {
        if (e.key === 'Escape' && open) { setOpen(''); return; }
        if (e.target.closest && e.target.closest('input, textarea, select')) return;
        if (byId('modalRoot').innerHTML) return;
        if (e.key === 'ArrowRight') { e.preventDefault(); setPos(r.position + 1); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); setPos(r.position - 1); }
      };
    }

    // Back only leaves the screen: the session, its place and its study time stay saved.
    function leaveReview() {
      r.lastActiveAt = Date.now(); C.saveReview(r);
      if (!r.snapshot.custom && !r.snapshot.returnTo) {
        var sel = JSON.parse(JSON.stringify(r.snapshot));
        delete sel.questionIds; delete sel.createdAt; delete sel.description;
        C.saveSelection(sel);
      }
      go(r.snapshot.returnTo || (r.snapshot.custom ? '#/weak' : '#/sources/modules'));
      toast('Review saved (' + C.hms(r.activeMs) + ').', 'success', { label: 'Resume', fn: function () { go('#/review'); } });
    }
    // Ending a session is deliberate, so it asks first.
    function confirmEnd(kind) {
      setOpen('');
      modal({
        title: kind === 'exam' ? 'End review and take the exam?' : 'End this review session?',
        html: '<p>Study time so far: <strong>' + C.hms(r.activeMs) + '</strong> · ' + esc(countText()) + '. It will be saved to Review History.</p>',
        actions: [{ label: 'Keep reviewing' }, { label: kind === 'exam' ? 'End & take exam' : 'End session', cls: 'btn-primary', fn: function () { finishReview(kind); } }]
      });
    }
    function finishReview(kind) {
      var fin = C.finalizeReview(r, 'completed', kind === 'exam' ? 'Ended to start an examination.' : 'Ended by the user.');
      if (kind !== 'exam') { go(r.snapshot.returnTo || '#/history/review/' + encodeURIComponent(fin.id)); return; }
      reviewSummaryModal(fin, 'Continue to exam settings', function () { S.set('pending', { snapshot: fin.snapshot, origin: 'review', reviewId: fin.id }); go('#/exam/setup'); });
    }

    // Active-time ticker: counts only while this screen is visible and the user is not idle.
    var lastTick = Date.now(), ticks = 0;
    viewTimers.push(setInterval(function () {
      var t = Date.now();
      var delta = Math.min(t - lastTick, 2000);
      lastTick = t;
      var idle = t - lastInteractionAt() > C.IDLE_LIMIT_MS;
      var visible = document.visibilityState === 'visible';
      var idleEl = document.getElementById('rvIdle');
      if (idleEl) idleEl.hidden = !idle;
      if (!visible || idle || r.status !== 'active') return;
      r.activeMs += delta; r.lastActiveAt = t;
      var el = document.getElementById('rvTimer'); if (el) el.textContent = C.hms(r.activeMs);
      if (++ticks % 5 === 0) C.saveReview(r);
    }, 1000));
    var saveOnHide = function () { if (r.status === 'active') C.saveReview(r); };
    document.addEventListener('visibilitychange', saveOnHide);
    window.addEventListener('pagehide', saveOnHide);
    viewCleanups.push(function () {
      document.removeEventListener('visibilitychange', saveOnHide); window.removeEventListener('pagehide', saveOnHide);
      if (r.status === 'active') C.saveReview(r); // persist the latest active time when leaving the reviewer
    });

    // The toolbar hides while reading down and returns on any scroll up.
    var lastY = window.scrollY;
    var onScroll = function () {
      var y = Math.max(0, window.scrollY), el = byId('rvBar');
      queueSettle();
      if (!el || Math.abs(y - lastY) < 8) return;
      var busy = open || query || document.activeElement === byId('rvSearch');
      el.classList.toggle('away', y > lastY && y > 90 && !busy);
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    viewCleanups.push(function () { window.removeEventListener('scroll', onScroll); clearTimeout(settleTimer); });

    markCurrent();
    draw(true);
  }
  Object.assign(A, { beginReview: beginReview, sameScope: sameScope, segmentsOf: segmentsOf, viewReview: viewReview });
  Object.assign(V, { 'review': viewReview });
})();
