/**
 * CyberQ Study Preparation 2026 — Review and examination history lists, and the review-session detail view.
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
  function esc() { return C.esc.apply(this, arguments); }
  function exam() { return A.exam.apply(this, arguments); }
  function result() { return A.result.apply(this, arguments); }
  function scope() { return C.scope.apply(this, arguments); }
  function scopeDetails() { return A.scopeDetails.apply(this, arguments); }
  function snapDesc() { return A.snapDesc.apply(this, arguments); }
  // ===================================================== HISTORY LISTS
  function reviewHistory() {
    document.title = 'Review History · CyberQ Study Preparation 2026';
    var list = S.get('reviews').slice().sort(function (a, b) { return b.startedAt - a.startedAt; });
    var h = '<div class="page"><div class="page-head"><div><p class="eyebrow">History</p><h1 class="page-title">Review sessions</h1>' +
      '<p class="muted">Every reviewer session with its local start and end time and active study time. Times are shown in ' + esc(C.timeZoneName()) + '.</p></div><a class="btn btn-ghost btn-sm" href="#/history/concepts">Concept sessions</a></div>';
    if (!list.length) h += '<div class="empty-state"><p class="muted">No review sessions yet.</p><a class="btn btn-primary" href="#/sources">Start reviewing</a></div>';
    else {
      h += '<ul class="history-list">';
      list.forEach(function (r) {
        var st = r.status === 'active' ? C.reviewStats(r) : r.summary;
        h += '<li class="history-item"><a class="history-link" href="' + (r.status === 'active' ? '#/review' : '#/history/review/' + encodeURIComponent(r.id)) + '">' +
          '<div class="history-main"><span class="history-date">' + esc(C.fmtDate(r.startedAt)) + '</span><span class="history-title">' + esc(snapDesc(r.snapshot)) + '</span>' +
          '<span class="muted small">' + esc(C.fmtTime(r.startedAt)) + ' – ' + esc(r.endedAt ? C.fmtTime(r.endedAt) : 'now') + ' · ' + st.reviewed + ' of ' + st.total + ' reviewed</span></div>' +
          '<div class="history-side"><span class="history-big">' + esc(C.hms(r.activeMs)) + '</span><span class="status-pill st-' + r.status + '">' + r.status + '</span></div></a></li>';
      });
      h += '</ul>';
    }
    root.innerHTML = h + '</div>';
  }
  function examHistory() {
    document.title = 'Exam History · CyberQ Study Preparation 2026';
    var list = S.get('exams').slice().sort(function (a, b) { return b.startedAt - a.startedAt; });
    var h = '<div class="page"><div class="page-head"><div><p class="eyebrow">History</p><h1 class="page-title">Examination attempts</h1>' +
      '<p class="muted">Each attempt is stored separately, including retakes. Times are shown in ' + esc(C.timeZoneName()) + '.</p></div></div>';
    if (!list.length) h += '<div class="empty-state"><p class="muted">No examination attempts yet.</p><a class="btn btn-primary" href="#/sources">Choose a question set</a></div>';
    else {
      h += '<ul class="history-list">';
      list.forEach(function (e) {
        var active = e.status === 'active';
        var res = e.result || C.examResult(e);
        h += '<li class="history-item"><a class="history-link" href="' + (active ? '#/exam' : '#/exam/result/' + encodeURIComponent(e.id)) + '">' +
          '<div class="history-main"><span class="history-date">' + esc(C.fmtDate(e.startedAt)) + '</span><span class="history-title">' + esc(snapDesc(e.snapshot)) + '</span>' +
          '<span class="muted small">' + esc(C.fmtTime(e.startedAt)) + ' – ' + esc(e.endedAt ? C.fmtTime(e.endedAt) : 'in progress') + ' · ' + res.total + ' questions · ' + esc(C.hms(res.activeMs)) +
          (e.retakeOf ? ' · retake' : '') + (e.submitReason === 'time-expired' ? ' · time expired' : '') + '</span></div>' +
          '<div class="history-side"><span class="history-big">' + (active ? '—' : res.percentage + '%') + '</span><span class="status-pill st-' + e.status + '">' + (active ? 'in progress' : res.correct + '/' + res.total) + '</span></div></a></li>';
      });
      h += '</ul>';
    }
    root.innerHTML = h + '</div>';
  }
  function reviewDetail(id) {
    document.title = 'Review Session · CyberQ Study Preparation 2026';
    var r = id ? S.findById('reviews', id) : null;
    if (!r) { root.innerHTML = '<div class="page"><div class="empty-state"><h1 class="page-title">Session not found</h1><a class="btn btn-primary" href="#/history/reviews">Review history</a></div></div>'; return; }
    if (r.status === 'active') { A.go('#/review'); return; }
    var snaps = r.questionSnapshots || {};
    var h = '<div class="page"><div class="page-head"><div><p class="eyebrow">Review session</p><h1 class="page-title">' + esc(C.fmtDate(r.startedAt)) + '</h1>' +
      '<p class="muted">' + esc(snapDesc(r.snapshot)) + ' · <span class="status-pill st-' + r.status + '">' + r.status + '</span></p></div><a class="btn btn-ghost btn-sm" href="#/history/reviews">All sessions</a></div>';
    if (r.status === 'interrupted') h += '<div class="notice notice-warn">This session was not ended normally. Its end time is its last recorded activity. ' + esc(r.endNote || '') + '</div>';
    h += '<section class="grid-2"><div class="panel"><h2 class="section-title">Summary</h2>' + A.reviewSummaryHtml(r) + '</div><div class="panel"><h2 class="section-title">Scope</h2>' + scopeDetails(r.snapshot) +
      '<div class="btn-row"><button type="button" class="btn btn-primary" id="rdContinue">Continue this session</button><button type="button" class="btn btn-secondary" id="rdAgain">Review this scope again</button><button type="button" class="btn btn-secondary" id="rdExam">Take exam on this scope</button></div></div></section>';
    function listOf(title, ids) {
      if (!ids.length) return '';
      return '<section class="panel"><h2 class="section-title">' + esc(title) + ' (' + ids.length + ')</h2><ol class="mini-qa">' + ids.map(function (qid) {
        var q = snaps[qid] || D.byId[qid];
        if (!q) return '<li class="muted">Question ' + esc(qid) + ' is no longer available.</li>';
        return '<li><div class="ex-meta">' + A.sourceBadge(q.source_id) + '<span class="tag">' + esc(q.category) + '</span></div><p class="question-text">' + esc(q.question) + '</p><p class="answer-text"><strong>' + esc(q.answer) + '</strong></p></li>';
      }).join('') + '</ol></section>';
    }
    h += listOf('Marked difficult', r.difficult) + listOf('Mastered', r.mastered);
    h += '<details class="panel"><summary class="section-title">Reviewed questions (' + r.reviewed.length + ')</summary>' + listOf('Reviewed', r.reviewed) + '</details>';
    root.innerHTML = h + '</div>';
    function fresh() { var s = JSON.parse(JSON.stringify(r.snapshot)); if (s.custom) return C.customSnapshot(s.label || (s.description && s.description.label) || 'Custom set', s.questionIds.filter(function (q) { return D.byId[q]; })); delete s.questionIds; delete s.createdAt; delete s.description; return C.makeSnapshot(s); }
    byId('rdContinue').onclick = function () { C.reopenReview(r); A.go('#/review'); };
    byId('rdAgain').onclick = function () { A.beginReview(fresh()); };
    byId('rdExam').onclick = function () { S.set('pending', { snapshot: fresh(), origin: 'selection' }); A.go('#/exam/setup'); };
  }

  Object.assign(A, { examHistory: examHistory, reviewDetail: reviewDetail, reviewHistory: reviewHistory });
  Object.assign(V, { 'history-reviews': reviewHistory, 'history-exams': examHistory, 'history-review': reviewDetail });
})();
