/**
 * CyberQ Study Preparation 2026 — Per-question study progress (viewed / reviewed / mastered / difficult), stored separately from question data.
 */
(function () {
  'use strict';
  var D = window.CQData, S = window.CQStore, C = window.CQ = window.CQ || {}, M = window.CQMusic;
  var A = window.CQApp = window.CQApp || {}, V = window.CQViews = window.CQViews || {};
  var esc = function (s) { return C.esc(s); };
  // ------------------------------------------------------------ progress
  function getProgress() { return S.get('progress'); }
  function updateProgress(id, fn) {
    var p = getProgress();
    var e = p[id] || { v: 0, r: 0, m: 0, d: 0 };
    fn(e);
    p[id] = e;
    S.set('progress', p);
    return e;
  }

  Object.assign(C, { getProgress: getProgress, updateProgress: updateProgress });
})();
