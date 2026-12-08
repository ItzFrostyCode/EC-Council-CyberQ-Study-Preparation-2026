/**
 * CyberQ Study Preparation 2026 — Examination view: A-D choices, ANSWER with immediate feedback, navigator, pause and timer display.
 */
(function () {
  'use strict';
  var D = window.CQData, S = window.CQStore, C = window.CQ = window.CQ || {}, M = window.CQMusic;
  var A = window.CQApp = window.CQApp || {}, V = window.CQViews = window.CQViews || {};
  var LETTERS = A.LETTERS;
  var esc = function (s) { return C.esc(s); };
  var root = A.root, viewTimers = A.viewTimers, viewCleanups = A.viewCleanups;
  function each(sel, fn) { Array.prototype.forEach.call(root.querySelectorAll(sel), fn); }
  function byId(id) { return document.getElementById(id); }
  // Cross-module helpers (resolved at call time, so load order only matters for top-level code)
  function badgeFor() { return A.badgeFor.apply(this, arguments); }
  function bar() { return A.bar.apply(this, arguments); }
  function choiceText() { return A.choiceText.apply(this, arguments); }
  function confirmSubmit() { return A.confirmSubmit.apply(this, arguments); }
  function esc() { return C.esc.apply(this, arguments); }
  function explanationBlock() { return A.explanationBlock.apply(this, arguments); }
  function letterOf() { return A.letterOf.apply(this, arguments); }
  function questionHtml() { return A.questionHtml.apply(this, arguments); }
  function result() { return A.result.apply(this, arguments); }
  function settings() { return A.settings.apply(this, arguments); }
  // ============================================================ EXAM
  function exam() {
    document.title = 'Examination · CyberQ Study Preparation 2026';
    var e = C.getActiveExam();
    if (!e) {
      var p = S.get('pending');
      var last = S.get('exams').filter(function (x) { return x.status === 'completed'; }).sort(function (a, b) { return b.endedAt - a.endedAt; })[0];
      root.innerHTML = '<div class="page narrow"><div class="empty-state"><h1 class="page-title">No examination in progress</h1>' +
        '<p class="muted">Select sources, modules and categories, then choose <strong>Take exam</strong>.</p><div class="btn-row center">' +
        (p && p.snapshot ? '<a class="btn btn-primary" href="#/exam/setup">Continue to exam settings</a>' : '') +
        '<a class="btn ' + (p && p.snapshot ? 'btn-ghost' : 'btn-primary') + '" href="#/sources">Choose a question set</a>' +
        (last ? '<a class="btn btn-ghost" href="#/exam/result/' + encodeURIComponent(last.id) + '">Latest result (' + last.result.percentage + '%)</a>' : '') + '</div></div></div>';
      return;
    }
    e = C.wakeExam(C.recoverExam(e));
    var auto = C.checkAutoSubmit(e);
    if (auto) { done(auto); return; }
    var selected = {}; // unsubmitted choice per question (memory only)
    var NAV_PAGE = 40, navPage = null; // navigator page; null follows the current question

    function done(fin) {
      if (fin.submitReason === 'time-expired') A.toast('Time is up. Your examination was submitted automatically.', 'warn');
      A.go('#/exam/result/' + encodeURIComponent(fin.id));
    }
    function answeredCount() { return Object.keys(e.answers).length; }

    function timerText() {
      var rem = C.examRemaining(e);
      return rem === null ? C.hms(C.examElapsed(e)) : C.hms(Math.max(0, rem));
    }

    var wide = window.matchMedia('(min-width: 768px)');
    var onWidth = function () { draw(); };
    if (wide.addEventListener) { wide.addEventListener('change', onWidth); A.viewCleanups.push(function () { wide.removeEventListener('change', onWidth); }); }

    function draw(focusSel) {
      var q = e.questions[e.current], snap = q.snap, ans = e.answers[q.id];
      var paused = !!e.timer.pausedAt;
      var rem = C.examRemaining(e);
      var n = e.questions.length, last = e.current === n - 1;
      var h = '<div class="page page-exam">';
      // One compact row on every screen size: timer + position on the left, controls on the right.
      h += '<div class="ex-bar"><div class="ex-info">' +
        '<div class="ex-timer ' + A.timerState(rem) + '" role="timer" aria-label="' + (rem === null ? 'Elapsed time' : 'Time remaining') + '"><span id="exTimer">' + timerText() + '</span><span class="ex-timer-kind">' + (rem === null ? 'elapsed' : 'remaining') + '</span></div>' +
        '<div class="ex-sub"><span class="ex-pos">Question <strong>' + (e.current + 1) + '</strong> of ' + n + '</span><span class="ex-answered">' + answeredCount() + ' answered</span></div></div>' +
        '<div class="btn-row ex-controls"><button type="button" class="btn btn-ghost btn-sm" id="exPause">' + (paused ? 'Resume' : 'Pause') + '</button><button type="button" class="btn btn-tinted btn-sm" id="exSubmit">Submit</button></div></div>';
      h += A.bar(C.pct(answeredCount(), n), 'bar-thin');
      h += '<div class="ex-layout"><section class="ex-main">';
      if (paused) {
        h += '<div class="pause-card panel"><h2 class="section-title">Exam paused</h2><p class="muted">The timer is stopped and the question is hidden. Paused at ' + esc(C.fmtTime(e.timer.pausedAt)) + '.</p>' +
          '<button type="button" class="btn btn-primary btn-lg" id="exResume">Resume exam</button></div>';
      } else {
        h += '<article class="ex-card panel" aria-labelledby="exQ"><div class="ex-meta"><span class="ex-num" aria-label="Question ' + (e.current + 1) + '">' + (e.current + 1) + '.</span>' + badgeFor(snap) + '</div><div id="exQ" class="ex-question">' + questionHtml(snap) + '</div>';
        h += '<div class="choices" role="radiogroup" aria-label="Answer choices">';
        q.order.forEach(function (cid, i) {
          var txt = choiceText(snap, cid);
          var cls = 'choice';
          var isSel = ans ? ans.choiceId === cid : selected[q.id] === cid;
          if (ans) {
            if (cid === snap.correct_choice_id) cls += ' correct';
            else if (cid === ans.choiceId) cls += ' wrong';
            else cls += ' dim';
          } else if (isSel) cls += ' selected';
          h += '<button type="button" class="' + cls + '" role="radio" aria-checked="' + isSel + '" data-choice="' + esc(cid) + '"' + (ans ? ' aria-disabled="true"' : '') + '>' +
            '<span class="choice-letter">' + LETTERS[i] + '</span><span class="choice-text">' + esc(txt) + '</span>' +
            (ans && cid === snap.correct_choice_id ? '<span class="choice-tag ok">✓ Correct answer</span>' : '') + '</button>';
        });
        h += '</div>';
        if (ans) {
          h += '<div class="feedback ' + (ans.correct ? 'ok' : 'bad') + '" role="status" tabindex="-1" id="exFeedback">' +
            '<div class="feedback-head">' + (ans.correct ? '✓ Correct' : '✕ Incorrect') + '</div>' +
            (ans.correct ? '' : A.choiceNoteHtml(snap, ans.choiceId, letterOf(q, ans.choiceId))) +
            A.otherNotesHtml(q, ans.choiceId) +
            explanationBlock(snap, true) + '</div>';
        }
        h += '</article>';
        h += '<div class="ex-actions"><button type="button" class="btn btn-ghost" id="exPrev"' + (e.current === 0 ? ' disabled' : '') + '>← Previous</button>';
        if (!ans) {
          h += '<button type="button" class="btn btn-ghost" id="exSkip"' + (last ? ' disabled' : '') + '>Skip</button>' +
            '<button type="button" class="btn btn-primary ex-go" id="exAnswer"' + (selected[q.id] ? '' : ' disabled') + '>Answer</button>';
        } else if (!last) {
          h += '<button type="button" class="btn btn-primary ex-go" id="exNext">Next question →</button>';
        } else {
          h += '<button type="button" class="btn btn-primary ex-go" id="exFinish">Finish &amp; submit</button>';
        }
        h += '</div>';
      }
      var pages = Math.ceil(n / NAV_PAGE), page = navPage === null ? Math.floor(e.current / NAV_PAGE) : navPage;
      var from = page * NAV_PAGE, to = Math.min(n, from + NAV_PAGE);
      var right = e.questions.filter(function (qq) { var a = e.answers[qq.id]; return a && a.correct; }).length;
      h += '</section><aside class="ex-side panel" aria-label="Question navigator">';
      if (pages > 1) h += '<div class="nav-pager"><button type="button" class="nav-step" data-page="' + (page - 1) + '" aria-label="Previous set of questions"' + (page === 0 ? ' disabled' : '') + '>‹</button>' +
        '<span class="num">' + (from + 1) + '–' + to + ' of ' + n + '</span>' +
        '<button type="button" class="nav-step" data-page="' + (page + 1) + '" aria-label="Next set of questions"' + (page === pages - 1 ? ' disabled' : '') + '>›</button></div>';
      h += '<div class="navgrid">';
      e.questions.slice(from, to).forEach(function (qq, k) {
        var i = from + k, a = e.answers[qq.id];
        var st = a ? (a.correct ? 'ok' : 'bad') : 'open';
        h += '<button type="button" class="nav-cell ' + st + (i === e.current ? ' current' : '') + '" data-go="' + i + '" aria-label="Question ' + (i + 1) + ', ' + (a ? (a.correct ? 'correct' : 'incorrect') : 'unanswered') + '"' + (paused ? ' disabled' : '') + '>' + (i + 1) + '</button>';
      });
      h += '</div><ul class="legend"><li><span class="nav-cell ok mini"></span>Correct ' + right + '</li><li><span class="nav-cell bad mini"></span>Incorrect ' + (answeredCount() - right) + '</li><li><span class="nav-cell open mini"></span>Left ' + (n - answeredCount()) + '</li></ul>' +
        '<p class="muted small">' + (e.settings.mode === 'countdown' ? 'Time limit ' + C.humanDuration(e.settings.limitMs) : 'No time limit') + ' · started ' + esc(C.fmtTime(e.startedAt)) + '</p></aside></div></div>';
      root.innerHTML = h;
      // Tablet and desktop: Previous / Skip / Answer sit in the right column, so a long explanation never pushes them away.
      var actions = root.querySelector('.ex-actions');
      if (actions && wide.matches) { var side = root.querySelector('.ex-side'); side.insertBefore(actions, side.firstChild); }
      bind();
      if (focusSel) { var f = root.querySelector(focusSel); if (f) f.focus({ preventScroll: true }); }
    }

    function fresh() { // re-read in case another tab changed the attempt
      var x = S.findById('exams', e.id);
      if (!x || x.status !== 'active') { if (x) done(x); else A.go('#/'); return false; }
      e = x; return true;
    }
    function selectChoice(cid) {
      var q = e.questions[e.current];
      if (e.answers[q.id] || e.timer.pausedAt) return;
      selected[q.id] = cid; draw('.choice.selected');
    }
    function submitAnswer() {
      if (!fresh()) return;
      var q = e.questions[e.current];
      if (e.answers[q.id]) { draw(); return; }
      if (!selected[q.id]) { A.toast('Select an answer first.', 'warn'); return; }
      var res = C.answerQuestion(e, q.id, selected[q.id]);
      if (!res.ok && res.reason !== 'already-answered') { A.toast(res.reason, 'warn'); return; }
      draw('#exFeedback');
    }
    function move(i) { if (!fresh()) return; if (i < 0 || i >= e.questions.length) return; C.goTo(e, i); navPage = null; draw(); window.scrollTo(0, 0); }

    function bind() {
      byId('exPause').onclick = function () { if (!fresh()) return; if (e.timer.pausedAt) C.resumeExam(e); else C.pauseExam(e); draw(); };
      byId('exSubmit').onclick = function () { if (!fresh()) return; confirmSubmit(e, function (fin) { if (fin) done(fin); }); };
      var r = byId('exResume'); if (r) r.onclick = function () { if (!fresh()) return; C.resumeExam(e); draw(); };
      each('[data-choice]', function (b) { b.onclick = function () { selectChoice(b.getAttribute('data-choice')); }; });
      each('[data-page]', function (b) { b.onclick = function () { navPage = +b.getAttribute('data-page'); draw(); }; });
      each('[data-go]', function (b) { b.onclick = function () { move(+b.getAttribute('data-go')); }; });
      var el;
      if ((el = byId('exPrev'))) el.onclick = function () { move(e.current - 1); };
      if ((el = byId('exSkip'))) el.onclick = function () { move(e.current + 1); };
      if ((el = byId('exNext'))) el.onclick = function () { move(e.current + 1); };
      if ((el = byId('exAnswer'))) el.onclick = submitAnswer;
      if ((el = byId('exFinish'))) el.onclick = function () { if (!fresh()) return; confirmSubmit(e, function (fin) { if (fin) done(fin); }); };
      document.onkeydown = function (ev) {
        if (byId('modalRoot').innerHTML || e.timer.pausedAt) return;
        if (ev.target.closest && ev.target.closest('input, textarea, select')) return;
        var q = e.questions[e.current];
        var k = ev.key.toLowerCase();
        var idx = 'abcdefgh'.indexOf(k); if (idx === -1 && /^[1-8]$/.test(k)) idx = +k - 1;
        if (idx >= 0 && idx < q.order.length && !ev.ctrlKey && !ev.metaKey && !ev.altKey) { ev.preventDefault(); selectChoice(q.order[idx]); return; }
        if (ev.key === 'Enter' && !(ev.target.closest && ev.target.closest('button, a'))) {
          ev.preventDefault();
          if (!e.answers[q.id]) submitAnswer(); else if (e.current < e.questions.length - 1) move(e.current + 1);
        }
      };
    }

    // The clock stops whenever this screen is left, hidden or closed.
    var away = function () { var x = C.getActiveExam(); if (x && x.id === e.id) e = C.suspendExam(x); };
    var back = function () { var x = C.getActiveExam(); if (x && x.id === e.id) { e = C.wakeExam(x); draw(); } };
    var onVisibility = function () { if (document.visibilityState === 'hidden') away(); else back(); };
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pagehide', away);
    window.addEventListener('pageshow', back);
    A.viewCleanups.push(function () { document.removeEventListener('visibilitychange', onVisibility); window.removeEventListener('pagehide', away); window.removeEventListener('pageshow', back); away(); });
    var ticks = 0;
    // Focused exam: the header keeps only Back, light/dark and music, so there is no shortcut to the answers.
    document.body.classList.add('in-exam'); A.closeMenu();
    byId('examBack').onclick = function () {
      A.modal({ title: 'Leave the exam?', html: '<p>Your answers are saved and the timer pauses until you return.</p>',
        actions: [{ label: 'Stay in exam' }, { label: 'Leave', cls: 'btn-primary', fn: function () { var x = C.getActiveExam(); A.go((x && x.snapshot.returnTo) || '#/'); } }] });
    };
    A.viewCleanups.push(function () { document.body.classList.remove('in-exam'); });

    // Display ticker. The timer value is always derived from stored timestamps.
    A.viewTimers.push(setInterval(function () {
      if (e.status !== 'active') return;
      if (++ticks % 20 === 0 && document.visibilityState === 'visible') { var x = C.getActiveExam(); if (x && x.id === e.id) { e = x; C.touchExam(e); } }
      var fin = C.checkAutoSubmit(e);
      if (fin) { done(fin); return; }
      var t = byId('exTimer'); if (t) t.textContent = timerText();
      var rem = C.examRemaining(e);
      if (rem !== null && !e.timer.pausedAt) {
        var tb = t && t.parentNode; if (tb) tb.className = 'ex-timer ' + A.timerState(rem);
        e.warned = e.warned || {};
        if (rem <= 60000 && !e.warned.m1) { e.warned.m1 = true; e.warned.m5 = true; C.saveExam(e); A.toast('1 minute remaining.', 'warn'); }
        else if (rem <= 5 * 60000 && !e.warned.m5 && e.settings.limitMs > 5 * 60000) { e.warned.m5 = true; C.saveExam(e); A.toast('5 minutes remaining.', 'warn'); }
      }
    }, 250));
    draw();
  }

  Object.assign(A, { exam: exam });
  Object.assign(V, { 'exam': exam });
})();
