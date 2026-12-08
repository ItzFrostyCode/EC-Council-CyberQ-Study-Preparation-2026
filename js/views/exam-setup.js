/**
 * CyberQ Study Preparation 2026 — Exam settings view: question count, randomization and timer mode for a frozen question scope.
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
  function scopeDetails() { return A.scopeDetails.apply(this, arguments); }
  function settings() { return A.settings.apply(this, arguments); }
  function weak() { return A.weak.apply(this, arguments); }
  // ========================================================= EXAM SETUP
  function examSetup() {
    document.title = 'Exam Setup · CyberQ Study Preparation 2026';
    var act = C.getActiveExam();
    var p = S.get('pending');
    var h = '<div class="page narrow"><div class="page-head"><div><p class="eyebrow">Examination</p><h1 class="page-title">Exam settings</h1></div></div>';
    if (act) {
      h += '<div class="notice notice-warn xs-active"><span><strong>Unfinished exam</strong> · ' + Object.keys(act.answers).length + ' of ' + act.questions.length + ' answered</span>' +
        '<div class="btn-row"><a class="btn btn-primary btn-sm" href="#/exam">Resume</a><button type="button" class="btn btn-danger btn-sm" id="submitCurrent">Submit it</button></div></div>';
    }
    if (!p || !p.snapshot) {
      h += '<div class="empty-state"><p class="muted">No question set is selected for an examination yet.</p><a class="btn btn-primary" href="#/sources">Choose sources and categories</a></div></div>';
      root.innerHTML = h;
      bindSubmitCurrent();
      return;
    }
    var fallback = p.fallbackSnapshots || {};
    var pool = p.questionIds
      ? p.questionIds.filter(function (id) { return (D.byId[id] && D.byId[id].exam_eligible) || fallback[id]; })
      : C.eligibleIds(p.snapshot);
    var reviewerOnly = p.questionIds ? p.questionIds.length - pool.length : p.snapshot.questionIds.length - pool.length;
    var prefs = S.get('prefs').exam;
    var defCount = p.retakeOf ? pool.length : Math.min(prefs.count || 20, pool.length);
    var origin = { selection: 'Study Sources selection', review: 'the review session you just finished', retake: 'a retake of a previous attempt', weak: 'Weak Areas', mistakes: 'your previous mistakes' }[p.origin] || 'your selection';

    var excluded = reviewerOnly > 0 ? ' · ' + reviewerOnly + ' not multiple choice' : '';
    var retake = p.retakeOf ? ' · retake' : '';
    var summary = '<p class="xs-set">' + esc(A.snapDesc(p.snapshot)) + '<br><strong>' + pool.length + ' questions</strong>' + excluded + retake + '</p>';
    if (!pool.length) h += summary;

    if (!pool.length) {
      h += '<div class="notice notice-warn">None of the selected questions can be used as a fair multiple-choice item (there are no defensible distractors from the same source). They remain available in the Reviewer.</div>' +
        '<div class="btn-row"><button type="button" class="btn btn-primary" id="reviewInstead">Review these questions</button><a class="btn btn-ghost" href="#/sources">Change selection</a></div></div>';
      root.innerHTML = h;
      bindSubmitCurrent();
      byId('reviewInstead').onclick = function () { A.beginReview(p.snapshot); };
      return;
    }

    h += '<form class="panel exam-form" id="examForm" novalidate>' + summary +
      '<div class="field"><label for="exCount">Questions</label>' +
      '<div class="field-row"><input type="number" id="exCount" min="1" max="' + pool.length + '" value="' + defCount + '" inputmode="numeric" required>' +
      [10, 20, 50].filter(function (n) { return n < pool.length; }).map(function (n) { return '<button type="button" class="btn btn-ghost btn-sm" data-count="' + n + '">' + n + '</button>'; }).join('') +
      '<button type="button" class="btn btn-ghost btn-sm" data-count="' + pool.length + '">All</button></div><p class="field-error" id="countErr" hidden></p></div>' +
      '<div class="xs-row"><label class="switch"><input type="checkbox" id="exRandQ"' + (prefs.randomizeQuestions ? ' checked' : '') + '> <span>Shuffle questions</span></label>' +
      '<label class="switch"><input type="checkbox" id="exRandC"' + (prefs.randomizeChoices ? ' checked' : '') + '> <span>Shuffle choices</span></label></div>' +
      '<fieldset class="field"><legend>Timer</legend><div class="xs-row">' +
      '<label class="radio"><input type="radio" name="exMode" value="elapsed"' + (prefs.mode === 'elapsed' ? ' checked' : '') + '> <span>No limit</span></label>' +
      '<label class="radio"><input type="radio" name="exMode" value="countdown"' + (prefs.mode !== 'elapsed' ? ' checked' : '') + '> <span>Countdown</span></label>' +
      '<span class="xs-min"><input type="number" id="exMinutes" min="1" max="600" aria-label="Time limit in minutes" value="' + (prefs.minutes || 30) + '" inputmode="numeric"> min</span></div>' +
      '<p class="field-error" id="minErr" hidden></p></fieldset>' +
      '<div class="btn-row xs-buttons"><a class="btn btn-ghost" href="' + esc(p.snapshot.returnTo || '#/sources') + '">Back</a><button type="submit" class="btn btn-primary" id="startExam"' + (act ? ' disabled' : '') + '>Start exam</button></div></form></div>';
    root.innerHTML = h;
    bindSubmitCurrent();

    var countEl = byId('exCount'), minEl = byId('exMinutes');
    function markCount() { // highlight the preset that matches the typed number
      each('[data-count]', function (b) { var on = b.getAttribute('data-count') === String(countEl.value); b.classList.toggle('selected', on); b.setAttribute('aria-pressed', on); });
    }
    each('[data-count]', function (b) { b.onclick = function () { countEl.value = b.getAttribute('data-count'); countEl.dispatchEvent(new Event('input', { bubbles: true })); markCount(); }; });
    countEl.addEventListener('input', markCount);
    markCount();
    function syncMode() { minEl.disabled = root.querySelector('input[name="exMode"]:checked').value !== 'countdown'; }
    each('input[name="exMode"]', function (r) { r.onchange = syncMode; });
    syncMode();
    byId('examForm').onsubmit = function (ev) {
      ev.preventDefault();
      if (C.getActiveExam()) { A.toast('Another examination is already active.', 'warn'); A.render(); return; }
      var n = parseInt(countEl.value, 10);
      var mode = root.querySelector('input[name="exMode"]:checked').value;
      var mins = parseInt(minEl.value, 10);
      var ok = true;
      byId('countErr').hidden = true; byId('minErr').hidden = true;
      if (!(n >= 1 && n <= pool.length)) { byId('countErr').textContent = 'Enter a number from 1 to ' + pool.length + '.'; byId('countErr').hidden = false; ok = false; }
      if (mode === 'countdown' && !(mins >= 1 && mins <= 600)) { byId('minErr').textContent = 'Enter a time limit from 1 to 600 minutes.'; byId('minErr').hidden = false; ok = false; }
      if (!ok) return;
      var settings = { count: n, randomizeQuestions: byId('exRandQ').checked, randomizeChoices: byId('exRandC').checked, mode: mode, limitMs: mins * 60000 };
      var pr = S.get('prefs');
      pr.exam = { mode: mode, minutes: mins || pr.exam.minutes, count: p.retakeOf ? pr.exam.count : n, randomizeQuestions: settings.randomizeQuestions, randomizeChoices: settings.randomizeChoices };
      S.set('prefs', pr);
      if (p.questionIds) { settings.questionIds = pool; settings.fallbackSnapshots = fallback; }
      C.createExam(p.snapshot, settings, p.retakeOf || null);
      S.set('pending', null);
      A.go('#/exam');
    };
  }
  function bindSubmitCurrent() {
    var b = byId('submitCurrent');
    if (b) b.onclick = function () { confirmSubmit(C.getActiveExam(), function () { A.render(); }); };
  }
  function confirmSubmit(e, after) {
    if (!e) { after(); return; }
    var un = e.questions.length - Object.keys(e.answers).length;
    A.modal({
      title: 'Submit examination?',
      html: '<p>You have answered <strong>' + Object.keys(e.answers).length + '</strong> of ' + e.questions.length + ' questions.</p>' +
        (un ? '<p class="notice notice-warn">' + un + ' question' + (un === 1 ? ' is' : 's are') + ' unanswered and will be scored as unanswered.</p>' : '') +
        '<p>Once submitted, answers cannot be changed.</p>',
      actions: [{ label: 'Keep working' }, { label: 'Submit exam', cls: 'btn-danger', fn: function () { var done = C.submitExam(e.id, 'manual'); after(done); } }]
    });
  }

  Object.assign(A, { bindSubmitCurrent: bindSubmitCurrent, confirmSubmit: confirmSubmit, examSetup: examSetup });
  Object.assign(V, { 'exam-setup': examSetup });
})();
