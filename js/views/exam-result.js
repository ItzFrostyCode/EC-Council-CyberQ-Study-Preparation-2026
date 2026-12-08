/**
 * CyberQ Study Preparation 2026 — Examination result view: score, local date/time record, per-question review, retake and mistake review.
 */
(function () {
  'use strict';
  var D = window.CQData, S = window.CQStore, C = window.CQ = window.CQ || {}, M = window.CQMusic;
  var A = window.CQApp = window.CQApp || {}, V = window.CQViews = window.CQViews || {};
  var esc = function (s) { return C.esc(s); };
  var root = A.root, viewTimers = A.viewTimers, viewCleanups = A.viewCleanups;
  function each(sel, fn) { Array.prototype.forEach.call(root.querySelectorAll(sel), fn); }
  function byId(id) { return document.getElementById(id); }
  // Cross-module helpers (resolved at call time, so load order only matters for top-level code)
  function badgeFor() { return A.badgeFor.apply(this, arguments); }
  function catLabel() { return A.catLabel.apply(this, arguments); }
  function choiceText() { return A.choiceText.apply(this, arguments); }
  function esc() { return C.esc.apply(this, arguments); }
  function exam() { return A.exam.apply(this, arguments); }
  function explanationBlock() { return A.explanationBlock.apply(this, arguments); }
  function letterOf() { return A.letterOf.apply(this, arguments); }
  function pct() { return C.pct.apply(this, arguments); }
  function questionHtml() { return A.questionHtml.apply(this, arguments); }
  function scopeDetails() { return A.scopeDetails.apply(this, arguments); }
  function settings() { return A.settings.apply(this, arguments); }
  function snapDesc() { return A.snapDesc.apply(this, arguments); }
  function weak() { return A.weak.apply(this, arguments); }
  // ============================================================ RESULT
  function result(id) {
    document.title = 'Exam Result · CyberQ Study Preparation 2026';
    var e = id ? S.findById('exams', id) : null;
    if (!e) { root.innerHTML = '<div class="page"><div class="empty-state"><h1 class="page-title">Result not found</h1><a class="btn btn-primary" href="#/history/exams">Exam history</a></div></div>'; return; }
    if (e.status === 'active') { A.go('#/exam'); return; }
    var r = e.result;
    var filter = 'all';
    var prevAttempt = e.retakeOf ? S.findById('exams', e.retakeOf) : null;

    function draw() {
      var h = '<div class="page">';
      h += '<div class="page-head"><div><p class="eyebrow">Examination result</p><h1 class="page-title">' + r.correct + ' / ' + r.total + ' correct</h1>' +
        '<p class="muted">' + esc(snapDesc(e.snapshot)) + '</p></div><a class="btn btn-ghost btn-sm" href="#/history/exams">All exam attempts</a></div>';
      if (e.submitReason === 'time-expired') h += '<div class="notice notice-warn">Time expired — this attempt was submitted automatically at the deadline.</div>';
      h += '<section class="result-hero panel"><div class="score-ring" style="--p:' + r.percentage + '"><span class="score-pct">' + r.percentage + '%</span><span class="score-sub">score</span></div>' +
        '<div class="stats-row tight">' + A.statTile('Correct', r.correct) + A.statTile('Incorrect', r.incorrect) + A.statTile('Unanswered', r.unanswered) + A.statTile('Answered', r.answered + ' / ' + r.total) + '</div></section>';
      h += '<section class="grid-2"><div class="panel"><h2 class="section-title">Time record</h2><dl class="summary-dl">' +
        '<div><dt>Exam date</dt><dd>' + esc(C.fmtDate(e.startedAt)) + '</dd></div>' +
        '<div><dt>Start time</dt><dd>' + esc(C.fmtTime(e.startedAt)) + '</dd></div>' +
        '<div><dt>End time</dt><dd>' + esc(C.fmtDateTime(e.endedAt)) + '</dd></div>' +
        '<div><dt>Time used (excl. pauses)</dt><dd>' + esc(C.hms(r.activeMs)) + '</dd></div>' +
        '<div><dt>Paused</dt><dd>' + esc(C.hms(r.pausedMs)) + ' (' + (e.timer.pauses || []).length + ' pause' + ((e.timer.pauses || []).length === 1 ? '' : 's') + ')</dd></div>' +
        '<div><dt>Timer</dt><dd>' + (e.settings.mode === 'countdown' ? 'Countdown, ' + esc(C.humanDuration(e.settings.limitMs)) : 'Elapsed (no limit)') + '</dd></div>' +
        '<div><dt>Submitted</dt><dd>' + (e.submitReason === 'time-expired' ? 'Automatically (time expired)' : 'Manually') + '</dd></div>' +
        '<div><dt>Time zone</dt><dd>' + esc(e.tz || C.timeZoneName()) + '</dd></div>' +
        (prevAttempt ? '<div><dt>Retake of</dt><dd><a href="#/exam/result/' + encodeURIComponent(prevAttempt.id) + '">' + esc(C.fmtDateTime(prevAttempt.startedAt)) + ' (' + prevAttempt.result.percentage + '%)</a></dd></div>' : '') +
        '</dl></div><div class="panel"><h2 class="section-title">Scope &amp; settings</h2>' + scopeDetails(e.snapshot) +
        '<p class="muted small">' + e.settings.count + ' questions · questions ' + (e.settings.randomizeQuestions ? 'randomized' : 'in source order') + ' · choices ' + (e.settings.randomizeChoices ? 'randomized' : 'in fixed order') + '</p>' +
        breakdownTable(e) + '</div></section>';
      h += '<div class="btn-row wrap"><button type="button" class="btn btn-primary" id="rsMistakes"' + (r.incorrect + r.unanswered ? '' : ' disabled') + '>Review mistakes</button>' +
        '<button type="button" class="btn btn-secondary" id="rsRetake">Retake exam</button>' +
        '<button type="button" class="btn btn-ghost" id="rsPracticeWrong"' + (r.incorrect ? '' : ' disabled') + '>Exam on incorrect only</button>' +
        '<a class="btn btn-ghost" href="#/weak">Weak areas</a>' +
        (e.snapshot.returnTo ? '<a class="btn btn-ghost" href="' + esc(e.snapshot.returnTo) + '">Back to modules</a>' : '') + '</div>';
      h += '<section class="panel"><div class="section-head"><h2 class="section-title">Question review</h2><div class="chip-row" role="group" aria-label="Filter questions">' +
        ['all', 'incorrect', 'unanswered', 'correct'].map(function (f) { return '<button type="button" class="chip' + (filter === f ? ' selected' : '') + '" data-filter="' + f + '" aria-pressed="' + (filter === f) + '">' + f.charAt(0).toUpperCase() + f.slice(1) + '</button>'; }).join('') +
        '</div></div><ol class="result-list">';
      e.questions.forEach(function (q, i) {
        var a = e.answers[q.id];
        var st = a ? (a.correct ? 'correct' : 'incorrect') : 'unanswered';
        if (filter !== 'all' && filter !== st) return;
        var snap = q.snap;
        h += '<li class="result-item ' + st + '"><div class="result-num">' + (i + 1) + '</div><div class="result-body"><div class="ex-meta">' + badgeFor(snap) +
          '<span class="tag tag-' + (st === 'correct' ? 'ok' : st === 'incorrect' ? 'bad' : 'muted') + '">' + st + '</span>' +
          (e.qtime && e.qtime[q.id] ? '<span class="muted small">' + esc(C.hms(e.qtime[q.id])) + ' on question</span>' : '') + '</div>' + questionHtml(snap) +
          (!a ? '<p class="your-ans muted">Not answered</p>' : a.correct ? '' : '<p class="your-ans wrong-pick"><strong>' + letterOf(q, a.choiceId) + '. ' + esc(choiceText(snap, a.choiceId)) + '</strong></p>' + A.choiceNoteHtml(snap, a.choiceId)) +
          '<p class="correct-ans">Correct answer: <strong>' + letterOf(q, snap.correct_choice_id) + '. ' + esc(choiceText(snap, snap.correct_choice_id)) + '</strong></p>' +
          A.otherNotesHtml(q, a ? a.choiceId : null) +
          explanationBlock(snap, false) + '</div></li>';
      });
      h += '</ol></section></div>';
      root.innerHTML = h;
      each('[data-filter]', function (b) { b.onclick = function () { filter = b.getAttribute('data-filter'); draw(); }; });
      byId('rsMistakes').onclick = function () {
        var ids = e.questions.filter(function (q) { var a = e.answers[q.id]; return !a || !a.correct; }).map(function (q) { return q.id; }).filter(function (qid) { return D.byId[qid]; });
        if (!ids.length) { A.toast('These questions are no longer in the current datasets.', 'warn'); return; }
        A.beginReview(C.customSnapshot('Mistakes from the exam on ' + C.fmtDateTime(e.startedAt), ids));
      };
      byId('rsRetake').onclick = function () { startRetake(e, e.questions.map(function (q) { return q.id; }), 'retake'); };
      byId('rsPracticeWrong').onclick = function () {
        var ids = e.questions.filter(function (q) { var a = e.answers[q.id]; return a && !a.correct; }).map(function (q) { return q.id; });
        startRetake(e, ids, 'mistakes');
      };
    }
    draw();
  }
  function startRetake(e, ids, origin) {
    var fb = {};
    e.questions.forEach(function (q) { if (ids.indexOf(q.id) !== -1) fb[q.id] = q.snap; });
    var snap = JSON.parse(JSON.stringify(e.snapshot));
    if (origin === 'mistakes') snap = C.customSnapshot('Incorrect answers from the exam on ' + C.fmtDateTime(e.startedAt), ids.filter(function (id) { return D.byId[id]; }));
    S.set('pending', { snapshot: snap, origin: origin, retakeOf: origin === 'retake' ? e.id : null, questionIds: ids, fallbackSnapshots: fb });
    A.go('#/exam/setup');
  }
  function breakdownTable(e) {
    var m = {};
    e.questions.forEach(function (q) {
      var k = q.snap.category_key, a = e.answers[q.id];
      var o = m[k] || (m[k] = { n: 0, c: 0 });
      o.n++; if (a && a.correct) o.c++;
    });
    var keys = Object.keys(m);
    if (keys.length < 2) return '';
    return '<details class="inline-details block"><summary>By category (' + keys.length + ')</summary><table class="data-table"><thead><tr><th>Category</th><th>Score</th></tr></thead><tbody>' +
      keys.map(function (k) { return '<tr><td>' + esc(catLabel(k)) + '</td><td>' + m[k].c + ' / ' + m[k].n + '</td></tr>'; }).join('') + '</tbody></table></details>';
  }

  Object.assign(A, { breakdownTable: breakdownTable, result: result, startRetake: startRetake });
  Object.assign(V, { 'result': result });
})();
