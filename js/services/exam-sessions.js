/**
 * CyberQ Study Preparation 2026 — Examination lifecycle: creation, deadline-based timer, answer locking, pause/resume, idempotent submission.
 */
(function () {
  'use strict';
  var D = window.CQData, S = window.CQStore, C = window.CQ = window.CQ || {}, M = window.CQMusic;
  var A = window.CQApp = window.CQApp || {}, V = window.CQViews = window.CQViews || {};
  var esc = function (s) { return C.esc(s); };
  // Cross-module helpers (resolved at call time, so load order only matters for top-level code)
  function exam() { return A.exam.apply(this, arguments); }
  function pct() { return C.pct.apply(this, arguments); }
  function settings() { return A.settings.apply(this, arguments); }
  function timeZoneName() { return C.timeZoneName.apply(this, arguments); }
  // --------------------------------------------------------- examinations
  function getActiveExam() {
    var a = S.get('active');
    if (!a.examId) return null;
    var e = S.findById('exams', a.examId);
    if (!e || e.status !== 'active') { a.examId = null; S.set('active', a); return null; }
    return inSequence(refreshCorrected(dropRemoved(e)));
  }
  // exams started before numbered choices were kept in order
  function inSequence(e) {
    var changed = false;
    e.questions.forEach(function (q) {
      var order = !e.answers[q.id] && q.snap && sequenceIds(q.snap);
      if (order && order.join() !== q.order.join()) { q.order = order; changed = true; }
    });
    if (changed) S.upsert('exams', e);
    return e;
  }
  // An exam in progress keeps its own copy of the questions. Take out the ones that have since been removed from
  // the bank, unless already answered, and stay on the same place in the exam.
  function dropRemoved(e) {
    var gone = function (q) {
      var src = D.sources[q.snap && q.snap.source_id];
      return !D.byId[q.id] && !e.answers[q.id] && !!src && src.available !== false; // a source that failed to load removes nothing
    };
    if (!e.questions.some(gone)) return e;
    var before = e.questions.slice(0, e.current).filter(function (q) { return !gone(q); }).length;
    var kept = e.questions.filter(function (q) { return !gone(q); });
    if (!kept.length) return e;
    var moved = !e.questions[e.current] || gone(e.questions[e.current]);
    e.questions = kept;
    e.current = Math.min(before, kept.length - 1);
    e.cur = { idx: e.current, since: moved || !e.cur ? Date.now() : e.cur.since };
    e.settings.count = kept.length;
    S.upsert('exams', e);
    return e;
  }
  // A question that was corrected after the exam started: unanswered ones take the corrected text and answer key.
  function refreshCorrected(e) {
    var key = function (s) { return JSON.stringify([s.question_parts || s.question, s.choices, s.correct_choice_id]); };
    var changed = false;
    e.questions.forEach(function (q) {
      if (e.answers[q.id] || !D.byId[q.id] || !q.snap) return;
      var now = qSnapshot(q.id);
      if (key(now) === key(q.snap)) return;
      var ids = now.choices.map(function (c) { return c.id; });
      if (q.order.length !== ids.length || !q.order.every(function (id) { return ids.indexOf(id) !== -1; })) q.order = sequenceIds(now) || ids;
      q.snap = now;
      changed = true;
    });
    if (changed) S.upsert('exams', e);
    return e;
  }
  function sequenceIds(snap) {
    var s = D.sequence(snap.choices);
    return s ? s.map(function (c) { return c.id; }) : null;
  }
  function qSnapshot(id) {
    var q = D.byId[id];
    return {
      id: q.id, source_id: q.source_id, source_number: q.source_number, group_key: q.group_key,
      category: q.category, category_key: q.category_key, term: q.term, topic: q.topic,
      original_question_id: q.original_question_id, question: q.question, question_parts: q.question_parts || null,
      question_quote: q.question_quote || null, answer: q.answer, choices: q.choices, correct_choice_id: q.correct_choice_id,
      explanation: q.explanation, explanation_extra: q.explanation_extra || '', source_reference: q.source_reference,
      choice_provenance: q.choice_provenance || ''
    };
  }
  function eligibleIds(snapshot) {
    return snapshot.questionIds.filter(function (id) { return D.byId[id] && D.byId[id].exam_eligible; });
  }
  function createExam(snapshot, settings, retakeOf) {
    var pool = settings.questionIds ? settings.questionIds.slice() : eligibleIds(snapshot);
    var rnd = Math.random;
    var chosen = settings.randomizeQuestions ? D.shuffle(pool, rnd) : pool.slice();
    chosen = chosen.slice(0, Math.max(1, Math.min(settings.count || chosen.length, chosen.length)));
    var questions = chosen.map(function (id) {
      var snap = D.byId[id] ? qSnapshot(id) : (settings.fallbackSnapshots && settings.fallbackSnapshots[id]);
      var order = snap.choices.map(function (c) { return c.id; });
      if (settings.randomizeChoices && !(D.byId[id] && D.byId[id].original_choice_order && settings.keepPdfOrder)) order = D.shuffle(order, rnd);
      return { id: id, snap: snap, order: sequenceIds(snap) || order };
    });
    var now = Date.now();
    var e = {
      id: S.uid('exam'), status: 'active', retakeOf: retakeOf || null,
      snapshot: snapshot, settings: {
        count: questions.length, randomizeQuestions: !!settings.randomizeQuestions, randomizeChoices: !!settings.randomizeChoices,
        mode: settings.mode, limitMs: settings.mode === 'countdown' ? settings.limitMs : null
      },
      questions: questions, answers: {}, qtime: {},
      timer: { startedAt: now, pausedAt: null, pausedMs: 0, pauses: [] },
      current: 0, cur: { idx: 0, since: now }, lastSeenAt: now,
      startedAt: now, endedAt: null, tz: timeZoneName(), warned: {}
    };
    S.upsert('exams', e);
    var a = S.get('active'); a.examId = e.id; S.set('active', a);
    return e;
  }
  function saveExam(e) { S.upsert('exams', e); }
  function examElapsed(e, now) {
    now = now || Date.now();
    var t = e.timer;
    var end = e.endedAt || now;
    return Math.max(0, end - t.startedAt - t.pausedMs - (t.pausedAt && !e.endedAt ? now - t.pausedAt : 0));
  }
  function examRemaining(e, now) {
    if (e.settings.mode !== 'countdown') return null;
    return e.settings.limitMs - examElapsed(e, now);
  }
  function flushQuestionTime(e, now) {
    now = now || Date.now();
    if (!e.cur || e.timer.pausedAt) return;
    var q = e.questions[e.cur.idx];
    if (!q) return;
    var add = Math.max(0, now - e.cur.since);
    e.qtime[q.id] = (e.qtime[q.id] || 0) + add;
    e.cur.since = now;
  }
  function goTo(e, idx) {
    if (idx < 0 || idx >= e.questions.length) return e;
    flushQuestionTime(e);
    e.current = idx;
    e.cur = { idx: idx, since: Date.now() };
    saveExam(e);
    return e;
  }
  // Returns {ok, reason}. The first submitted answer is locked; repeat clicks are ignored.
  function answerQuestion(e, qid, choiceId) {
    if (e.status !== 'active') return { ok: false, reason: 'This examination is no longer active.' };
    if (e.timer.pausedAt) return { ok: false, reason: 'The examination is paused.' };
    if (e.answers[qid]) return { ok: false, reason: 'already-answered' };
    var q = e.questions.filter(function (x) { return x.id === qid; })[0];
    if (!q) return { ok: false, reason: 'Unknown question.' };
    if (q.snap.choices.map(function (c) { return c.id; }).indexOf(choiceId) === -1) return { ok: false, reason: 'Select an answer first.' };
    var now = Date.now();
    flushQuestionTime(e, now);
    e.answers[qid] = { choiceId: choiceId, correct: choiceId === q.snap.correct_choice_id, submittedAt: now, timeMs: e.qtime[qid] || 0 };
    saveExam(e);
    return { ok: true, correct: e.answers[qid].correct };
  }
  function pauseExam(e) {
    if (e.status !== 'active' || e.timer.pausedAt) return e;
    flushQuestionTime(e);
    e.autoPaused = false;
    e.timer.pausedAt = Date.now();
    saveExam(e); return e;
  }
  function resumeExam(e) {
    if (e.status !== 'active' || !e.timer.pausedAt) return e;
    var now = Date.now();
    e.timer.pausedMs += now - e.timer.pausedAt;
    e.timer.pauses.push({ from: e.timer.pausedAt, to: now });
    e.timer.pausedAt = null;
    e.autoPaused = false; e.lastSeenAt = now;
    e.cur = { idx: e.current, since: now };
    saveExam(e); return e;
  }
  // The clock only runs while the exam screen is open. Leaving pauses it automatically; coming back resumes it.
  // A manual pause is left alone.
  var AWAY_MS = 20000; // no heartbeat for this long: the screen was closed without a chance to pause
  function lastSeen(e) {
    if (e.lastSeenAt) return e.lastSeenAt;
    // attempts saved before the heartbeat existed: the last thing the user did
    return Object.keys(e.answers).reduce(function (t, k) { return Math.max(t, e.answers[k].submittedAt || 0); }, Math.max(e.startedAt, (e.cur && e.cur.since) || 0));
  }
  function suspendExam(e, at) {
    if (!e || e.status !== 'active' || e.timer.pausedAt) return e;
    at = Math.min(at || Date.now(), Date.now());
    flushQuestionTime(e, at);
    e.timer.pausedAt = at; e.autoPaused = true;
    saveExam(e); return e;
  }
  function recoverExam(e) { return e && !e.timer.pausedAt && Date.now() - lastSeen(e) > AWAY_MS ? suspendExam(e, lastSeen(e)) : e; }
  function wakeExam(e) { return e && e.autoPaused && e.timer.pausedAt ? resumeExam(e) : e; }
  function touchExam(e) { if (e.status === 'active' && !e.timer.pausedAt) { e.lastSeenAt = Date.now(); saveExam(e); } }
  // Idempotent submission: re-reads the stored attempt so a second trigger
  // (double click, timer + click, another tab) cannot submit twice.
  function submitExam(examId, reason) {
    var e = S.findById('exams', examId);
    if (!e || e.status !== 'active') return e;
    var now = Date.now();
    if (e.autoPaused && e.timer.pausedAt && !reason) now = e.timer.pausedAt; // time away is not exam time
    flushQuestionTime(e, now);
    if (e.timer.pausedAt) { e.timer.pausedMs += now - e.timer.pausedAt; e.timer.pauses.push({ from: e.timer.pausedAt, to: now }); e.timer.pausedAt = null; }
    var endAt = now;
    if (e.settings.mode === 'countdown') {
      // If the deadline passed while the page was closed, the exam ended at the deadline.
      var deadline = e.timer.startedAt + e.timer.pausedMs + e.settings.limitMs;
      if (endAt > deadline) endAt = deadline;
    }
    e.endedAt = endAt;
    e.status = 'completed';
    e.submitReason = reason || 'manual';
    e.result = examResult(e);
    saveExam(e);
    var a = S.get('active'); if (a.examId === e.id) { a.examId = null; S.set('active', a); }
    return e;
  }
  function examResult(e) {
    var correct = 0, incorrect = 0, unanswered = 0;
    e.questions.forEach(function (q) {
      var a = e.answers[q.id];
      if (!a) unanswered++; else if (a.correct) correct++; else incorrect++;
    });
    var total = e.questions.length;
    return {
      total: total, answered: correct + incorrect, correct: correct, incorrect: incorrect, unanswered: unanswered,
      score: correct, percentage: pct(correct, total),
      activeMs: examElapsed(e), wallMs: (e.endedAt || Date.now()) - e.startedAt, pausedMs: e.timer.pausedMs
    };
  }
  function checkAutoSubmit(e) {
    if (!e || e.status !== 'active' || e.settings.mode !== 'countdown' || e.timer.pausedAt) return null;
    if (examRemaining(e) <= 0) return submitExam(e.id, 'time-expired');
    return null;
  }

  Object.assign(C, { recoverExam: recoverExam, suspendExam: suspendExam, wakeExam: wakeExam, touchExam: touchExam, answerQuestion: answerQuestion, checkAutoSubmit: checkAutoSubmit, createExam: createExam, eligibleIds: eligibleIds, examElapsed: examElapsed, examRemaining: examRemaining, examResult: examResult, flushQuestionTime: flushQuestionTime, getActiveExam: getActiveExam, goTo: goTo, pauseExam: pauseExam, qSnapshot: qSnapshot, resumeExam: resumeExam, saveExam: saveExam, submitExam: submitExam });
})();
