/**
 * CyberQ Study Preparation 2026 — Dashboard view: study context, the three source cards, progress and recent activity.
 */
(function () {
  'use strict';
  var D = window.CQData, S = window.CQStore, C = window.CQ = window.CQ || {}, M = window.CQMusic;
  var A = window.CQApp = window.CQApp || {}, V = window.CQViews = window.CQViews || {};
  function go(h) { return A.go(h); }
  function render() { return A.render(); }
  var esc = function (s) { return C.esc(s); };
  var root = A.root, viewTimers = A.viewTimers, viewCleanups = A.viewCleanups;
  function each(sel, fn) { Array.prototype.forEach.call(root.querySelectorAll(sel), fn); }
  function byId(id) { return document.getElementById(id); }
  // Cross-module helpers (resolved at call time, so load order only matters for top-level code)
  function accuracyCell() { return A.accuracyCell.apply(this, arguments); }
  function bar() { return A.bar.apply(this, arguments); }
  function esc() { return C.esc.apply(this, arguments); }
  function exam() { return A.exam.apply(this, arguments); }
  function result() { return A.result.apply(this, arguments); }
  function sourceBadge() { return A.sourceBadge.apply(this, arguments); }
  function statTile() { return A.statTile.apply(this, arguments); }
  function toast() { return A.toast.apply(this, arguments); }
  // ============================================================ DASHBOARD
  function sourceProgress(sid) {
    var prog = C.getProgress(), s = D.sources[sid];
    var reviewed = 0, mastered = 0, difficult = 0;
    D.all.forEach(function (r) {
      if (r.source_id !== sid) return;
      var p = prog[r.id]; if (!p) return;
      if (p.r) reviewed++; if (p.m) mastered++; if (p.d) difficult++;
    });
    return { reviewed: reviewed, mastered: mastered, difficult: difficult, total: s.count };
  }
  function lastActivityFor(sid) {
    var rv = S.get('reviews').filter(function (r) { return r.snapshot && (r.snapshot.sources || []).indexOf(sid) !== -1; }).sort(function (a, b) { return b.startedAt - a.startedAt; })[0];
    var ex = S.get('exams').filter(function (e) { return e.status === 'completed' && e.questions.some(function (q) { return q.snap.source_id === sid; }); }).sort(function (a, b) { return b.startedAt - a.startedAt; })[0];
    var parts = [];
    if (rv) parts.push('Reviewed ' + C.fmtDateTime(rv.startedAt));
    if (ex) parts.push('Exam ' + ex.result.percentage + '% on ' + C.fmtDate(ex.startedAt));
    return parts.length ? parts.join(' · ') : 'No activity yet';
  }

  function viewDashboard() {
    document.title = 'Dashboard · CyberQ Study Preparation 2026';
    var prog = C.getProgress();
    var total = D.all.length, reviewed = 0, mastered = 0, difficult = 0;
    D.all.forEach(function (r) { var p = prog[r.id]; if (!p) return; if (p.r) reviewed++; if (p.m) mastered++; if (p.d) difficult++; });
    var exams = S.get('exams').filter(function (e) { return e.status === 'completed'; }).sort(function (a, b) { return b.startedAt - a.startedAt; });
    var reviews = S.get('reviews').filter(function (r) { return r.status !== 'active'; }).sort(function (a, b) { return b.startedAt - a.startedAt; });
    var latest = exams[0];
    var an = C.analytics();
    var activeReview = C.getActiveReview(), activeExam = C.getActiveExam();
    var h = '<div class="page">';
    h += '<div class="page-head"><div><p class="eyebrow">Dashboard</p><h1 class="page-title">CyberQ Study Preparation 2026</h1>' +
      '<p class="muted">' + D.ORDER.length + ' independent question sources. Open one source, or select several for a combined practice session.</p></div></div>';

    // notices
    D.errors.forEach(function (e) { h += '<div class="notice notice-error">Data problem: ' + esc(e) + '</div>'; });
    S.warnings.forEach(function (w) { h += '<div class="notice notice-warn">' + esc(w) + '</div>'; });
    if (activeExam) {
      h += '<div class="notice notice-info resume"><div><strong>Examination in progress</strong> — started ' + esc(C.fmtDateTime(activeExam.startedAt)) + ', ' +
        Object.keys(activeExam.answers).length + ' of ' + activeExam.questions.length + ' answered' + (activeExam.timer.pausedAt ? ' (paused)' : '') + '.</div>' +
        '<a class="btn btn-primary btn-sm" href="#/exam">Resume exam</a></div>';
    }
    if (activeReview) {
      var stale = Date.now() - activeReview.lastActiveAt > C.STALE_MS;
      h += '<div class="notice ' + (stale ? 'notice-warn' : 'notice-info') + ' resume"><div><strong>' + (stale ? 'Unfinished review session' : 'Review session in progress') + '</strong> — started ' +
        esc(C.fmtDateTime(activeReview.startedAt)) + '; last activity ' + esc(C.fmtDateTime(activeReview.lastActiveAt)) + '; ' + activeReview.reviewed.length + ' reviewed.</div>' +
        '<div class="btn-row"><a class="btn btn-primary btn-sm" href="#/review">Resume review</a><button type="button" class="btn btn-ghost btn-sm" id="endStaleReview">End session</button></div></div>';
    }

    // Source cards
    h += '<section aria-labelledby="srcHead"><div class="section-head"><h2 id="srcHead" class="section-title">Study sources</h2>' +
      '<a class="btn btn-ghost btn-sm" href="#/sources">Combine sources…</a></div><div class="source-grid">';
    D.ORDER.forEach(function (sid) {
      var s = D.sources[sid];
      var sp = sourceProgress(sid);
      var pr = C.pct(sp.reviewed, sp.total);
      h += '<article class="source-card src-card-' + sid + '">' +
        '<div class="source-card-top"><span class="src-index">0' + s.order + '</span>' + sourceBadge(sid) + '</div>' +
        '<h3 class="source-title">' + esc(s.title) + '</h3>' +
        '<p class="source-desc">' + esc(s.description) + '</p>';
      if (!s.available) {
        h += '<div class="notice notice-error">This source could not be loaded.</div>';
      } else {
        h += '<dl class="source-facts">' +
          '<div><dt>Questions</dt><dd>' + s.count.toLocaleString() + '</dd></div>' +
          '<div><dt>' + (s.unit ? s.unit + 's' : 'Number groups') + '</dt><dd>' + s.numbers.length + '</dd></div>' +
          '<div><dt>Categories</dt><dd>' + s.categoryCount + '</dd></div>' +
          '<div><dt>Exam-eligible</dt><dd>' + s.eligible.toLocaleString() + '</dd></div></dl>' +
          '<div class="progress-line"><span>Reviewed ' + sp.reviewed + ' / ' + sp.total + '</span><span>' + pr + '%</span></div>' + bar(pr) +
          '<p class="source-activity">' + esc(lastActivityFor(sid)) + '</p>';
        if (sid === 'ias_handouts') {
          h += '<div class="term-progress">';
          D.TERMS.forEach(function (t) {
            var ids = D.all.filter(function (r) { return r.source_id === sid && r.term === t; });
            var rv = ids.filter(function (r) { return prog[r.id] && prog[r.id].r; }).length;
            h += '<div class="term-row"><span>' + t + '</span>' + bar(C.pct(rv, ids.length), 'bar-sm') + '<span class="num">' + rv + '/' + ids.length + '</span></div>';
          });
          h += '</div>';
        }
        h += '<div class="btn-row"><a class="btn btn-primary" href="#/select/' + sid + '">Open source</a>' +
          '<button type="button" class="btn btn-ghost" data-quick-exam="' + sid + '">Take exam</button></div>';
      }
      h += '</article>';
    });
    h += '</div></section>';
    h += '<section aria-labelledby="progHead"><h2 id="progHead" class="section-title">Study progress</h2><div class="stats-row">' +
      statTile('Total available questions', total.toLocaleString()) +
      statTile('Questions reviewed', reviewed.toLocaleString(), C.pct(reviewed, total) + '% of all sources') +
      statTile('Mastered', mastered.toLocaleString()) +
      statTile('Marked difficult', difficult.toLocaleString()) +
      statTile('Exam attempts', exams.length.toLocaleString()) +
      statTile('Latest exam', latest ? latest.result.percentage + '%' : '—', latest ? esc(C.fmtDateTime(latest.startedAt)) : 'No completed exams') +
      '</div></section>';


    // Performance by source
    h += '<section class="grid-2"><div class="panel"><h2 class="section-title">Performance by source</h2>';
    if (!an.totalAnswered) h += '<p class="muted">No examination answers recorded yet. Accuracy appears here after you complete an exam.</p>';
    else {
      h += '<table class="data-table"><thead><tr><th>Source</th><th>Answered</th><th>Correct</th><th>Accuracy</th></tr></thead><tbody>';
      D.ORDER.forEach(function (sid) {
        var a = an.bySource[sid];
        h += '<tr><td>' + esc(D.sources[sid].short) + '</td><td>' + (a ? a.answered : 0) + '</td><td>' + (a ? a.correct : 0) + '</td><td>' + (a ? accuracyCell(a) : '—') + '</td></tr>';
      });
      h += '</tbody></table><p class="muted small">Overall: ' + an.totalCorrect + ' correct of ' + an.totalAnswered + ' answered (' + an.accuracy + '%), ' + an.totalUnanswered + ' left unanswered.</p>';
    }
    h += '</div>';

    // Recent activity
    h += '<div class="panel"><h2 class="section-title">Recent activity</h2><ul class="activity-list">';
    var items = exams.slice(0, 4).map(function (e) { return { ts: e.startedAt, html: '<a href="#/exam/result/' + encodeURIComponent(e.id) + '">Exam · ' + e.result.correct + '/' + e.result.total + ' (' + e.result.percentage + '%)</a><span class="muted">' + esc(C.fmtDateTime(e.startedAt)) + '</span>' }; })
      .concat(reviews.slice(0, 4).map(function (r) { return { ts: r.startedAt, html: '<a href="#/history/review/' + encodeURIComponent(r.id) + '">Review · ' + r.summary.reviewed + ' questions · ' + esc(C.humanDuration(r.activeMs)) + '</a><span class="muted">' + esc(C.fmtDateTime(r.startedAt)) + (r.status === 'interrupted' ? ' · interrupted' : '') + '</span>' }; }))
      .sort(function (a, b) { return b.ts - a.ts; }).slice(0, 6);
    if (!items.length) h += '<li class="muted">No review sessions or examinations yet.</li>';
    items.forEach(function (i) { h += '<li>' + i.html + '</li>'; });
    h += '</ul><div class="btn-row"><a class="btn btn-ghost btn-sm" href="#/history/reviews">Review history</a><a class="btn btn-ghost btn-sm" href="#/history/exams">Exam history</a></div></div></section>';
    h += '</div>';
    root.innerHTML = h;

    var endBtn = document.getElementById('endStaleReview');
    if (endBtn) endBtn.onclick = function () {
      var r = C.getActiveReview();
      if (!r) return render();
      var stale = Date.now() - r.lastActiveAt > C.STALE_MS;
      C.finalizeReview(r, stale ? 'interrupted' : 'completed', stale ? 'Not resumed; ended from the dashboard at its last recorded activity.' : 'Ended from the dashboard.');
      toast('Review session saved as ' + (stale ? 'interrupted' : 'completed') + '.', 'info');
      render();
    };
    Array.prototype.forEach.call(root.querySelectorAll('[data-quick-exam]'), function (b) {
      b.onclick = function () {
        var sel = C.defaultSelection([b.getAttribute('data-quick-exam')]);
        C.saveSelection(sel);
        S.set('pending', { snapshot: C.makeSnapshot(sel), origin: 'selection' });
        go('#/exam/setup');
      };
    });
  }

  Object.assign(A, { lastActivityFor: lastActivityFor, sourceProgress: sourceProgress, viewDashboard: viewDashboard });
  Object.assign(V, { 'dashboard': viewDashboard });
})();
