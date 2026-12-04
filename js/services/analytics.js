/**
 * CyberQ Study Preparation 2026 — Performance analytics derived from completed examinations (accuracy by source/term/number/category, weak areas).
 */
(function () {
  'use strict';
  var D = window.CQData, S = window.CQStore, C = window.CQ = window.CQ || {}, M = window.CQMusic;
  var A = window.CQApp = window.CQApp || {}, V = window.CQViews = window.CQViews || {};
  var esc = function (s) { return C.esc(s); };
  // Cross-module helpers (resolved at call time, so load order only matters for top-level code)
  function pct() { return C.pct.apply(this, arguments); }
  function weak() { return A.weak.apply(this, arguments); }
  // ------------------------------------------------------------ analytics
  // Every recorded answer from completed examinations (oldest → newest).
  function answerLog() {
    var log = [];
    S.get('exams').filter(function (e) { return e.status === 'completed'; })
      .sort(function (a, b) { return a.startedAt - b.startedAt; })
      .forEach(function (e) {
        e.questions.forEach(function (q) {
          var a = e.answers[q.id];
          log.push({
            examId: e.id, qid: q.id, ts: a ? a.submittedAt : e.endedAt, answered: !!a, correct: !!(a && a.correct),
            source_id: q.snap.source_id, group_key: q.snap.group_key, category_key: q.snap.category_key,
            category: q.snap.category, term: q.snap.term, topic: q.snap.topic
          });
        });
      });
    return log;
  }
  function aggregate(log, keyFn) {
    var m = {};
    log.forEach(function (l) {
      var k = keyFn(l);
      if (k === null || k === undefined) return;
      var o = m[k] || (m[k] = { key: k, attempts: 0, answered: 0, correct: 0, incorrect: 0, unanswered: 0 });
      o.attempts++;
      if (!l.answered) o.unanswered++; else { o.answered++; if (l.correct) o.correct++; else o.incorrect++; }
    });
    Object.keys(m).forEach(function (k) { m[k].accuracy = m[k].answered ? pct(m[k].correct, m[k].answered) : null; });
    return m;
  }
  var WEAK_MIN_ANSWERED = 5, WEAK_MAX_ACCURACY = 70;
  function analytics() {
    var log = answerLog();
    var latest = {}; // latest outcome per question
    var wrongCount = {};
    log.forEach(function (l) {
      latest[l.qid] = l;
      if (l.answered && !l.correct) wrongCount[l.qid] = (wrongCount[l.qid] || 0) + 1;
    });
    var answered = log.filter(function (l) { return l.answered; });
    var correct = answered.filter(function (l) { return l.correct; }).length;
    var byCategory = aggregate(log, function (l) { return l.category_key; });
    var weak = Object.keys(byCategory).map(function (k) { return byCategory[k]; })
      .filter(function (c) { return c.answered >= WEAK_MIN_ANSWERED && c.accuracy < WEAK_MAX_ACCURACY; })
      .sort(function (a, b) { return a.accuracy - b.accuracy; });
    return {
      log: log,
      totalAnswered: answered.length,
      totalCorrect: correct,
      totalIncorrect: answered.length - correct,
      totalUnanswered: log.length - answered.length,
      accuracy: answered.length ? pct(correct, answered.length) : null,
      bySource: aggregate(log, function (l) { return l.source_id; }),
      byTerm: aggregate(log, function (l) { return l.term; }),
      byNumber: aggregate(log, function (l) { return l.group_key; }),
      byCategory: byCategory,
      byTopic: aggregate(log, function (l) { return l.topic ? l.source_id + '::' + l.topic : null; }),
      weak: weak,
      mistakes: Object.keys(latest).filter(function (id) { return latest[id].answered && !latest[id].correct; }),
      unanswered: Object.keys(latest).filter(function (id) { return !latest[id].answered; }),
      repeated: Object.keys(wrongCount).filter(function (id) { return wrongCount[id] >= 2; }).map(function (id) { return { id: id, times: wrongCount[id] }; }),
      thresholds: { minAnswered: WEAK_MIN_ANSWERED, maxAccuracy: WEAK_MAX_ACCURACY }
    };
  }

  Object.assign(C, { aggregate: aggregate, analytics: analytics, answerLog: answerLog });
})();
