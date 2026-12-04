/**
 * CyberQ Study Preparation 2026 — Reviewer view: PDF-style Q&A reading mode with reveal, mastery marks, navigation and active-time tracking.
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
  function sourceBadge() { return A.sourceBadge.apply(this, arguments); }
  function toast() { return A.toast.apply(this, arguments); }
  function weak() { return A.weak.apply(this, arguments); }
  // ============================================================ REVIEWER
  var FILTER_ICON = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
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
    document.title = 'Reviewer · CyberQ Study Preparation 2026';
    var r = C.getActiveReview();
    if (!r) {
      root.innerHTML = '<div class="page"><div class="empty-state"><h1 class="page-title">No active review session</h1><p class="muted">Choose sources, numbers and categories, then press <strong>Review selected</strong>.</p><a class="btn btn-primary" href="#/sources">Go to Study Sources</a></div></div>';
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
    var showAll = !!prefs.reviewer.showAllAnswers;
    var shown = {}; r.reviewed.forEach(function (id) { shown[id] = true; });
    var segs = segmentsOf(ids);

    var collapsed = {}; // explanations the user closed (they are open by default)
    var filterOpen = window.innerWidth >= 1024, query = '';
    var jumpOpen = false; // phone layout: category/number jump buttons

    function curSegIndex() { var id = ids[r.position]; for (var i = 0; i < segs.length; i++) if (segs[i].ids.indexOf(id) !== -1) return i; return 0; }

    function markCurrent() {
      var id = ids[r.position];
      C.addUnique(r.viewed, id);
      C.updateProgress(id, function (p) { p.v = 1; p.lv = Date.now(); });
      if (showAll || shown[id]) markReviewed(id);
      C.saveReview(r);
    }
    function markReviewed(id) {
      if (r.reviewed.indexOf(id) === -1) r.reviewed.push(id);
      C.updateProgress(id, function (p) { p.r = 1; p.lr = Date.now(); });
    }

    function draw(scrollToCurrent) {
      var si = curSegIndex(), seg = segs[si];
      var first = D.byId[seg.ids[0]];
      var st = C.reviewStats(r);
      var prog = C.getProgress();
      var h = '<div class="page page-review">';
      h += '<div class="rv-bar">' +
        '<button type="button" class="btn btn-ghost btn-sm" id="rvBack" aria-label="Back">←<span class="wide"> Back</span></button>' +
        '<div class="rv-bar-mid"><span class="rv-timer" id="rvTimer" title="Active study time in this session">' + C.hms(r.activeMs) + '</span><span class="rv-idle" id="rvIdle" hidden>idle — paused</span>' +
        '<span class="rv-count">' + st.reviewed + ' / ' + st.total + ' reviewed</span></div>' +
        '<div class="btn-row"><button type="button" class="btn btn-secondary btn-sm" id="rvExam"><span class="wide">Take </span><span class="cap">exam</span></button><button type="button" class="btn btn-ghost btn-sm" id="rvEnd">End<span class="wide"> session</span></button></div></div>';
      h += bar(C.pct(st.reviewed, st.total), 'bar-thin');
      h += '<div class="rv-layout"><aside class="rv-outline" aria-label="Search and filter">' +
        '<div class="rv-find"><input type="search" id="rvSearch" class="rv-search" placeholder="Search questions" aria-label="Search the questions in this review" autocomplete="off" value="' + esc(query) + '">' +
        '<button type="button" class="btn btn-ghost rv-filter" id="rvFilter" aria-expanded="' + filterOpen + '" aria-controls="rvPanel" aria-label="Show answers and categories" title="Show answers and categories">' + FILTER_ICON + '</button></div>' +
        '<ul class="rv-results" id="rvResults" hidden></ul>' +
        '<div class="rv-panel" id="rvPanel"' + (filterOpen ? '' : ' hidden') + '>' +
        '<label class="switch"><input type="checkbox" id="rvShowAll"' + (showAll ? ' checked' : '') + '> <span>Show all answers</span></label>' +
        '<h2 class="rv-panel-title">' + segs.length + ' categor' + (segs.length === 1 ? 'y' : 'ies') + '</h2><ol class="outline-list">';
      var lastGroup = null;
      segs.forEach(function (sg, i) {
        if (sg.group_key !== lastGroup) {
          lastGroup = sg.group_key;
          h += '<li class="outline-num">' + esc(D.sources[sg.group_key.split('::')[0]].code) + ' · ' + esc(numberLabel(sg.group_key)) + '</li>';
        }
        var done = sg.ids.every(function (id) { return r.reviewed.indexOf(id) !== -1; });
        var cnt = sg.ids.filter(function (id) { return r.reviewed.indexOf(id) !== -1; }).length;
        h += '<li><button type="button" class="outline-cat' + (i === si ? ' current' : '') + (done ? ' done' : '') + '" data-seg="' + i + '">' + esc(catName(sg.category_key)) + ' <span class="muted">' + cnt + '/' + sg.ids.length + '</span></button></li>';
      });
      h += '</ol></div></aside><section class="rv-main">';
      h += '<header class="rv-head"><div class="rv-crumbs">' + sourceBadge(first.source_id) + '<span class="rv-number">' + esc(D.numberLabel(first.source_id, first.source_number).toUpperCase()) + '</span>' +
        (D.sources[first.source_id].numbers.filter(function (n) { return n.key === first.group_key; })[0].title ? '<span class="muted">' + esc(D.sources[first.source_id].numbers.filter(function (n) { return n.key === first.group_key; })[0].title) + '</span>' : '') +
        (first.term ? '<span class="term-chip">' + esc(first.term) + '</span>' : '') + '</div>' +
        '<h1 class="rv-cat"><span class="muted">CATEGORY:</span> ' + esc(first.category) + '</h1>' +
        '<p class="muted small">Category ' + (si + 1) + ' of ' + segs.length + ' · ' + seg.ids.length + ' questions</p></header>';
      h += '<ol class="rv-list">';
      seg.ids.forEach(function (id, n) {
        var q = D.byId[id];
        var isCur = ids[r.position] === id;
        var vis = showAll || shown[id];
        var p = prog[id] || {};
        var topicLine = (q.source_id === 'ias_handouts' && q.topic && q.topic !== q.category) ? '<div class="rv-topic">' + esc(q.topic) + '</div>' : '';
        h += '<li class="rv-q' + (isCur ? ' current' : '') + '" id="rq-' + esc(id) + '" data-qid="' + esc(id) + '">' +
          '<div class="rv-top"><span class="rv-num">' + (n + 1) + '.</span>' +
          (!vis ? '<button type="button" class="btn btn-sm rv-reveal" data-reveal="' + esc(id) + '">Show answer</button>' :
            showAll ? '' : '<button type="button" class="btn btn-sm rv-reveal on" data-hide="' + esc(id) + '">Hide answer</button>') +
          '</div><div class="rv-body">' + topicLine + questionHtml(q) +
          (vis ? (collapsed[id] ? answerHtml(q, true).replace('<details class="explain" open>', '<details class="explain">') : answerHtml(q, true)) : '') +
          '<div class="rv-meta">' +
          (q.exam_eligible ? '' : '<span class="tag tag-muted" title="' + esc(q.reviewer_only_reason || '') + '">Reviewer-only</span>') +
          (q.verify_note ? '<span class="tag tag-warn" title="' + esc(q.verify_note) + '">Requires verification</span>' : '') + '</div>' +
          '<div class="rv-actions">' +
          '<button type="button" class="btn btn-sm toggle mark-ok' + (p.m ? ' on-ok' : '') + '" data-master="' + esc(id) + '" aria-pressed="' + !!p.m + '">' + (p.m ? '✓ Mastered' : 'Mark mastered') + '</button>' +
          '<button type="button" class="btn btn-sm toggle mark-warn' + (p.d ? ' on-warn' : '') + '" data-diff="' + esc(id) + '" aria-pressed="' + !!p.d + '">' + (p.d ? '! Difficult' : 'Mark difficult') + '</button>' +
          '</div></div></li>';
      });
      h += '</ol>';
      h += '<nav class="rv-nav" aria-label="Reviewer navigation">' +
        '<div class="rv-nav-row"><button type="button" class="btn btn-ghost" id="prevQ"' + (r.position === 0 ? ' disabled' : '') + '>← Prev<span class="wide">ious question</span></button>' +
        '<span class="rv-pos">Question ' + (r.position + 1) + ' of ' + ids.length + '</span>' +
        '<button type="button" class="btn btn-ghost rv-jump" id="rvJump" aria-expanded="' + jumpOpen + '" aria-controls="rvJumpRow" aria-label="Question ' + (r.position + 1) + ' of ' + ids.length + '. Jump by category or number">' + (r.position + 1) + '/' + ids.length + ' <span class="chev" aria-hidden="true"></span></button>' +
        '<button type="button" class="btn btn-primary" id="nextQ"' + (r.position >= ids.length - 1 ? ' disabled' : '') + '>Next<span class="wide"> question</span> →</button></div>' +
        '<div class="rv-nav-row secondary' + (jumpOpen ? ' open' : '') + '" id="rvJumpRow"><button type="button" class="btn btn-ghost btn-sm" id="prevNum">« Prev number</button>' +
        '<button type="button" class="btn btn-ghost btn-sm" id="prevCat">‹ Prev category</button>' +
        '<button type="button" class="btn btn-ghost btn-sm" id="nextCat">Next category ›</button>' +
        '<button type="button" class="btn btn-ghost btn-sm" id="nextNum">Next number »</button></div></nav>';
      h += '</section></div></div>';
      root.innerHTML = h;
      bind();
      if (scrollToCurrent) {
        var el = document.getElementById('rq-' + ids[r.position]);
        var phone = window.matchMedia('(max-width: 767px)').matches;
        if (phone && r.position === 0) window.scrollTo(0, 0);
        else if (el && el.scrollIntoView) el.scrollIntoView({ block: phone ? 'start' : 'center', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      }
    }

    // Search within this review; picking a result jumps to that question.
    function showResults() {
      var box = document.getElementById('rvResults'), term = query.trim().toLowerCase();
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
      }).join('') + '<li class="muted small rv-hit-count">' + (!hits.length ? 'No matching questions.' : hits.length > max ? 'Showing ' + max + ' of ' + hits.length + ' matches.' : hits.length + ' match' + (hits.length === 1 ? '' : 'es') + '.') + '</li>';
      Array.prototype.forEach.call(box.querySelectorAll('[data-hit]'), function (b) {
        b.onclick = function () { query = ''; if (window.innerWidth < 1024) filterOpen = false; setPos(ids.indexOf(b.getAttribute('data-hit'))); };
      });
    }

    function setPos(p, scroll) {
      if (p < 0 || p >= ids.length) return;
      r.position = p; markCurrent(); draw(scroll !== false);
    }
    function jumpSeg(delta) {
      var si = curSegIndex() + delta;
      if (si < 0 || si >= segs.length) return;
      setPos(ids.indexOf(segs[si].ids[0]));
    }
    function jumpNum(delta) {
      var si = curSegIndex(), g = segs[si].group_key, i = si;
      if (delta > 0) { while (i < segs.length && segs[i].group_key === g) i++; if (i >= segs.length) return; }
      else {
        while (i >= 0 && segs[i].group_key === g) i--;
        if (i < 0) return;
        var g2 = segs[i].group_key; while (i > 0 && segs[i - 1].group_key === g2) i--;
      }
      setPos(ids.indexOf(segs[i].ids[0]));
    }

    function bind() {
      var si = curSegIndex();
      var gk = segs[si].group_key;
      document.getElementById('prevCat').disabled = si === 0;
      document.getElementById('nextCat').disabled = si === segs.length - 1;
      document.getElementById('prevNum').disabled = !segs.slice(0, si).some(function (s) { return s.group_key !== gk; });
      document.getElementById('nextNum').disabled = !segs.slice(si + 1).some(function (s) { return s.group_key !== gk; });
      document.getElementById('rvJump').onclick = function () {
        jumpOpen = !jumpOpen; this.setAttribute('aria-expanded', jumpOpen);
        document.getElementById('rvJumpRow').classList.toggle('open', jumpOpen);
      };
      document.getElementById('prevQ').onclick = function () { setPos(r.position - 1); };
      document.getElementById('nextQ').onclick = function () { setPos(r.position + 1); };
      document.getElementById('prevCat').onclick = function () { jumpSeg(-1); };
      document.getElementById('nextCat').onclick = function () { jumpSeg(1); };
      document.getElementById('prevNum').onclick = function () { jumpNum(-1); };
      document.getElementById('nextNum').onclick = function () { jumpNum(1); };
      document.getElementById('rvSearch').oninput = function () { query = this.value; showResults(); };
      showResults();
      document.getElementById('rvFilter').onclick = function () {
        filterOpen = !filterOpen; this.setAttribute('aria-expanded', filterOpen); document.getElementById('rvPanel').hidden = !filterOpen;
      };
      document.getElementById('rvShowAll').onchange = function () {
        var p = S.get('prefs'); p.reviewer.showAllAnswers = this.checked; S.set('prefs', p);
        showAll = this.checked; if (showAll) markReviewed(ids[r.position]); C.saveReview(r); draw(false);
      };
      document.getElementById('rvBack').onclick = function () { finishReview('back'); };
      document.getElementById('rvExam').onclick = function () { finishReview('exam'); };
      document.getElementById('rvEnd').onclick = function () { finishReview('end'); };
      Array.prototype.forEach.call(root.querySelectorAll('[data-seg]'), function (b) {
        b.onclick = function () { if (window.innerWidth < 1024) filterOpen = false; setPos(ids.indexOf(segs[+b.getAttribute('data-seg')].ids[0])); };
      });
      Array.prototype.forEach.call(root.querySelectorAll('.rv-q'), function (li) {
        li.addEventListener('click', function (e) {
          if (e.target.closest('button, a, summary, details')) return;
          var p = ids.indexOf(li.getAttribute('data-qid'));
          if (p !== r.position) setPos(p, false);
        });
      });
      Array.prototype.forEach.call(root.querySelectorAll('.rv-q details.explain'), function (d) {
        d.addEventListener('toggle', function () { collapsed[d.closest('.rv-q').getAttribute('data-qid')] = !d.open; });
      });
      Array.prototype.forEach.call(root.querySelectorAll('[data-reveal]'), function (b) {
        b.onclick = function () { var id = b.getAttribute('data-reveal'); shown[id] = true; r.position = ids.indexOf(id); C.addUnique(r.viewed, id); markReviewed(id); C.saveReview(r); draw(false); };
      });
      Array.prototype.forEach.call(root.querySelectorAll('[data-hide]'), function (b) {
        b.onclick = function () { delete shown[b.getAttribute('data-hide')]; draw(false); };
      });
      Array.prototype.forEach.call(root.querySelectorAll('[data-master]'), function (b) {
        b.onclick = function () {
          var id = b.getAttribute('data-master');
          var e = C.updateProgress(id, function (p) { p.m = p.m ? 0 : 1; if (p.m) { p.r = 1; p.lr = Date.now(); } });
          if (e.m) { C.addUnique(r.mastered, id); C.addUnique(r.reviewed, id); } else C.removeVal(r.mastered, id);
          C.saveReview(r); draw(false);
        };
      });
      Array.prototype.forEach.call(root.querySelectorAll('[data-diff]'), function (b) {
        b.onclick = function () {
          var id = b.getAttribute('data-diff');
          var e = C.updateProgress(id, function (p) { p.d = p.d ? 0 : 1; });
          if (e.d) C.addUnique(r.difficult, id); else C.removeVal(r.difficult, id);
          C.saveReview(r); draw(false);
        };
      });
      document.onkeydown = function (e) {
        if (e.target.closest && e.target.closest('input, textarea, select')) return;
        if (document.getElementById('modalRoot').innerHTML) return;
        if (e.key === 'ArrowRight') { e.preventDefault(); setPos(r.position + 1); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); setPos(r.position - 1); }
      };
    }

    function finishReview(kind) {
      var fin = C.finalizeReview(r, 'completed', kind === 'exam' ? 'Ended to start an examination.' : kind === 'back' ? 'Ended with Back (returned to selection).' : 'Ended by the user.');
      var after = function () {
        if (kind === 'exam') { S.set('pending', { snapshot: fin.snapshot, origin: 'review', reviewId: fin.id }); go('#/exam/setup'); }
        else if (kind === 'back') {
          if (!fin.snapshot.custom) {
            var sel = JSON.parse(JSON.stringify(fin.snapshot));
            delete sel.questionIds; delete sel.createdAt; delete sel.description;
            C.saveSelection(sel);
          }
          go(fin.snapshot.custom ? '#/weak' : '#/sources');
        } else go('#/history/review/' + encodeURIComponent(fin.id));
      };
      if (kind === 'end') { after(); return; }
      reviewSummaryModal(fin, kind === 'exam' ? 'Continue to exam settings' : 'Back to selection', after);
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

    markCurrent();
    draw(true);
  }
  Object.assign(A, { beginReview: beginReview, sameScope: sameScope, segmentsOf: segmentsOf, viewReview: viewReview });
  Object.assign(V, { 'review': viewReview });
})();
