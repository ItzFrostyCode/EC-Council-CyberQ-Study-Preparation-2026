/**
 * CyberQ Study Preparation 2026 — Weak Areas view: accuracy analytics with review and practice actions.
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
  function bar() { return A.bar.apply(this, arguments); }
  function catLabel() { return A.catLabel.apply(this, arguments); }
  function esc() { return C.esc.apply(this, arguments); }
  function exam() { return A.exam.apply(this, arguments); }
  function groupLabel() { return A.groupLabel.apply(this, arguments); }
  // ======================================================= WEAK AREAS
  function weak() {
    document.title = 'Weak Areas · CyberQ Study Preparation 2026';
    var an = C.analytics();
    var prog = C.getProgress();
    var difficult = Object.keys(prog).filter(function (id) { return prog[id].d && D.byId[id]; });
    var mistakes = an.mistakes.filter(function (id) { return D.byId[id]; });
    var unanswered = an.unanswered.filter(function (id) { return D.byId[id]; });
    var h = '<div class="page"><div class="page-head"><div><p class="eyebrow">Analytics</p><h1 class="page-title">Weak areas</h1>' +
      '<p class="muted">Built only from your completed examinations. A category is marked weak when you have answered at least ' + an.thresholds.minAnswered +
      ' of its questions and your accuracy is below ' + an.thresholds.maxAccuracy + '%. Smaller samples are listed but not labelled weak.</p></div></div>';
    h += '<section class="action-grid">' +
      actionCard('Review mistakes', mistakes.length, 'Questions whose most recent exam answer was wrong.', 'wkMistakes') +
      actionCard('Review difficult', difficult.length, 'Questions you marked difficult in the Reviewer.', 'wkDifficult') +
      actionCard('Review unanswered', unanswered.length, 'Questions left unanswered in your most recent attempt at them.', 'wkUnanswered') +
      actionCard('Practice weak categories', an.weak.length, 'Exam drawn from every category currently below the threshold.', 'wkPractice') + '</section>';
    if (!an.log.length) {
      h += '<div class="empty-state"><p class="muted">No completed examinations yet. Take an exam to see accuracy by source, number and category.</p><a class="btn btn-primary" href="#/sources">Choose a question set</a></div></div>';
      root.innerHTML = h; bindWeak(); return;
    }
    h += '<section class="stats-row">' + A.statTile('Answered', an.totalAnswered) + A.statTile('Correct', an.totalCorrect) + A.statTile('Incorrect', an.totalIncorrect) +
      A.statTile('Unanswered', an.totalUnanswered) + A.statTile('Accuracy', an.accuracy === null ? '—' : an.accuracy + '%') + A.statTile('Repeated mistakes', an.repeated.length, 'wrong 2+ times') + '</section>';
    h += '<section class="panel"><h2 class="section-title">Weak categories</h2>';
    if (!an.weak.length) h += '<p class="muted">No category currently meets the weak-area threshold.</p>';
    else h += '<ul class="weak-list">' + an.weak.map(function (c) {
      return '<li><div class="weak-name">' + esc(catLabel(c.key)) + '</div>' + A.bar(c.accuracy, 'bar-bad') + '<div class="weak-num">' + c.accuracy + '% <span class="muted small">(' + c.correct + '/' + c.answered + ')</span></div></li>';
    }).join('') + '</ul>';
    h += '</section><section class="grid-2">' +
      aggTable('By source', an.bySource, function (k) { return D.sources[k] ? D.sources[k].short : k; }) +
      aggTable('By term (IAS handouts)', an.byTerm, function (k) { return k; }, D.TERMS) + '</section>' +
      '<section class="grid-2">' + aggTable('By number', an.byNumber, groupLabel) + aggTable('By category', an.byCategory, catLabel, null, true) + '</section>';
    if (an.repeated.length) {
      h += '<section class="panel"><h2 class="section-title">Repeated mistakes</h2><ol class="mini-qa">' + an.repeated.sort(function (a, b) { return b.times - a.times; }).slice(0, 30).map(function (x) {
        var q = D.byId[x.id];
        return q ? '<li><div class="ex-meta">' + A.sourceBadge(q.source_id) + '<span class="tag">' + esc(q.category) + '</span><span class="tag tag-bad">wrong ' + x.times + '×</span></div><p class="question-text">' + esc(q.question) + '</p><p class="answer-text"><strong>' + esc(q.answer) + '</strong></p></li>' : '';
      }).join('') + '</ol></section>';
    }
    root.innerHTML = h + '</div>';
    bindWeak();

    function bindWeak() {
      function rv(label, ids) { if (!ids.length) return A.toast('Nothing to review yet.', 'info'); A.beginReview(C.customSnapshot(label, ids)); }
      byId('wkMistakes').onclick = function () { rv('Mistakes (latest exam answer incorrect)', mistakes); };
      byId('wkDifficult').onclick = function () { rv('Questions marked difficult', difficult); };
      byId('wkUnanswered').onclick = function () { rv('Unanswered exam questions', unanswered); };
      byId('wkPractice').onclick = function () {
        var keys = an.weak.map(function (c) { return c.key; });
        var ids = D.all.filter(function (q) { return keys.indexOf(q.category_key) !== -1; }).map(function (q) { return q.id; });
        if (!ids.length) return A.toast('No weak categories yet.', 'info');
        S.set('pending', { snapshot: C.customSnapshot('Weak categories: ' + keys.map(catLabel).join('; '), ids), origin: 'weak' });
        A.go('#/exam/setup');
      };
    }
  }
  function actionCard(title, n, desc, id) {
    return '<div class="action-card panel"><div class="action-n">' + n + '</div><h3>' + esc(title) + '</h3><p class="muted small">' + esc(desc) + '</p><button type="button" class="btn btn-ghost btn-sm" id="' + id + '"' + (n ? '' : ' disabled') + '>Start</button></div>';
  }
  function aggTable(title, map, labelFn, order, flag) {
    var keys = order ? order.filter(function (k) { return map[k]; }) : Object.keys(map).sort(function (a, b) { return (map[a].accuracy === null ? 101 : map[a].accuracy) - (map[b].accuracy === null ? 101 : map[b].accuracy); });
    var h = '<div class="panel"><h2 class="section-title">' + esc(title) + '</h2>';
    if (!keys.length) return h + '<p class="muted small">No data yet.</p></div>';
    h += '<div class="table-wrap"><table class="data-table"><thead><tr><th>Group</th><th>Answered</th><th>Accuracy</th></tr></thead><tbody>';
    keys.forEach(function (k) {
      var a = map[k];
      var low = a.answered >= 5 && a.accuracy < 70;
      h += '<tr' + (flag && low ? ' class="row-weak"' : '') + '><td>' + esc(labelFn(k)) + '</td><td>' + a.answered + (a.unanswered ? ' <span class="muted small">+' + a.unanswered + ' blank</span>' : '') + '</td><td>' + A.accuracyCell(a) + (a.answered && a.answered < 5 ? ' <span class="muted small">(small sample)</span>' : '') + '</td></tr>';
    });
    return h + '</tbody></table></div></div>';
  }

  Object.assign(A, { actionCard: actionCard, aggTable: aggTable, weak: weak });
  Object.assign(V, { 'weak': weak });
})();
