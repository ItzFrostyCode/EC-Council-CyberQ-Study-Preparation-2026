/**
 * CyberQ Study Preparation 2026 — Reviewer session lifecycle: start, active-time accounting, finalize (completed / interrupted) and statistics.
 */
(function () {
  'use strict';
  var D = window.CQData, S = window.CQStore, C = window.CQ = window.CQ || {}, M = window.CQMusic;
  var A = window.CQApp = window.CQApp || {}, V = window.CQViews = window.CQViews || {};
  var esc = function (s) { return C.esc(s); };
  // Cross-module helpers (resolved at call time, so load order only matters for top-level code)
  function timeZoneName() { return C.timeZoneName.apply(this, arguments); }
  function uniq() { return C.uniq.apply(this, arguments); }
  // ------------------------------------------------------- review sessions
  var IDLE_LIMIT_MS = 5 * 60 * 1000;   // no input for 5 min → stop counting active time
  var STALE_MS = 30 * 60 * 1000;       // session untouched for 30 min → considered interrupted on return

  function getActiveReview() {
    var a = S.get('active');
    if (!a.reviewId) return null;
    var r = S.findById('reviews', a.reviewId);
    if (!r || r.status !== 'active') { a.reviewId = null; S.set('active', a); return null; }
    return r;
  }
  function startReview(snapshot) {
    var now = Date.now();
    var r = {
      id: S.uid('review'), status: 'active', snapshot: snapshot,
      startedAt: now, lastActiveAt: now, endedAt: null, activeMs: 0,
      viewed: [], reviewed: [], mastered: [], difficult: [], position: 0,
      interruptions: [], tz: timeZoneName()
    };
    S.upsert('reviews', r);
    var a = S.get('active'); a.reviewId = r.id; S.set('active', a);
    return r;
  }
  function saveReview(r) { S.upsert('reviews', r); }
  function addUnique(arr, v) { if (arr.indexOf(v) === -1) arr.push(v); }
  function removeVal(arr, v) { var i = arr.indexOf(v); if (i !== -1) arr.splice(i, 1); }

  function reviewStats(r) {
    var ids = r.snapshot.questionIds.filter(function (id) { return D.byId[id] || (r.questionSnapshots && r.questionSnapshots[id]); });
    var cats = {}, nums = {};
    ids.forEach(function (id) {
      var q = D.byId[id] || r.questionSnapshots[id];
      (cats[q.category_key] = cats[q.category_key] || []).push(id);
      (nums[q.group_key] = nums[q.group_key] || []).push(id);
    });
    function visited(map, list) { return Object.keys(map).filter(function (k) { return map[k].some(function (id) { return list.indexOf(id) !== -1; }); }).length; }
    function completed(map) { return Object.keys(map).filter(function (k) { return map[k].every(function (id) { return r.reviewed.indexOf(id) !== -1; }); }).length; }
    return {
      total: ids.length,
      viewed: r.viewed.length,
      reviewed: r.reviewed.length,
      notReviewed: ids.length - r.reviewed.length,
      categories: Object.keys(cats).length,
      categoriesVisited: visited(cats, r.viewed),
      categoriesCompleted: completed(cats),
      numbers: Object.keys(nums).length,
      numbersVisited: visited(nums, r.viewed),
      numbersCompleted: completed(nums),
      mastered: r.mastered.length,
      difficult: r.difficult.length
    };
  }
  function finalizeReview(r, status, note) {
    if (!r || r.status !== 'active') return r;
    var now = Date.now();
    r.status = status || 'completed';
    // An interrupted session ends at its last recorded activity, not "now".
    r.endedAt = r.status === 'interrupted' ? (r.lastActiveAt || now) : now;
    r.endNote = note || null;
    r.summary = reviewStats(r);
    // Minimal question snapshot so history survives dataset changes.
    r.questionSnapshots = {};
    uniq(r.viewed.concat(r.reviewed, r.mastered, r.difficult)).forEach(function (id) {
      var q = D.byId[id];
      if (q) r.questionSnapshots[id] = { id: id, source_id: q.source_id, question: q.question, answer: q.answer, category: q.category, category_key: q.category_key, group_key: q.group_key, source_number: q.source_number, source_reference: q.source_reference };
    });
    saveReview(r);
    var a = S.get('active'); if (a.reviewId === r.id) { a.reviewId = null; S.set('active', a); }
    return r;
  }

  // Continue a session that was ended: same place, marks and accumulated study time.
  function reopenReview(r) {
    var current = getActiveReview();
    if (current && current.id !== r.id) finalizeReview(current, 'completed', 'Ended when an earlier session was continued.');
    r.status = 'active'; r.endedAt = null; r.endNote = null; delete r.summary; r.lastActiveAt = Date.now();
    saveReview(r);
    var a = S.get('active'); a.reviewId = r.id; S.set('active', a);
    return r;
  }

  Object.assign(C, { reopenReview: reopenReview, addUnique: addUnique, finalizeReview: finalizeReview, getActiveReview: getActiveReview, removeVal: removeVal, reviewStats: reviewStats, saveReview: saveReview, startReview: startReview, IDLE_LIMIT_MS: IDLE_LIMIT_MS, STALE_MS: STALE_MS });
})();
