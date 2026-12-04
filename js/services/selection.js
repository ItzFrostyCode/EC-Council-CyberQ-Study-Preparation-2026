/**
 * CyberQ Study Preparation 2026 — Study-scope selection: sources, terms, number groups and category exclusions, and frozen scope snapshots.
 */
(function () {
  'use strict';
  var D = window.CQData, S = window.CQStore, C = window.CQ = window.CQ || {}, M = window.CQMusic;
  var A = window.CQApp = window.CQApp || {}, V = window.CQViews = window.CQViews || {};
  var esc = function (s) { return C.esc(s); };
  // Cross-module helpers (resolved at call time, so load order only matters for top-level code)
  function uniq() { return C.uniq.apply(this, arguments); }
  // ------------------------------------------------------------ selection
  function allNumberKeys(sourceIds) {
    var keys = [];
    sourceIds.forEach(function (sid) { (D.sources[sid].numbers || []).forEach(function (n) { keys.push(n.key); }); });
    return keys;
  }
  function defaultSelection(sourceIds) {
    sourceIds = sourceIds.filter(function (s) { return D.sources[s] && D.sources[s].available; });
    return { sources: sourceIds, terms: D.TERMS.slice(), numbers: allNumberKeys(sourceIds), excluded: [] };
  }
  // Drops sources/numbers/terms that no longer exist (e.g. after a dataset change) so old selections never break rendering.
  function getSelection() {
    var sel = S.get('selection');
    if (!sel || sel.custom) return sel;
    var known = {};
    D.ORDER.forEach(function (sid) { if (D.sources[sid] && D.sources[sid].available) (D.sources[sid].numbers || []).forEach(function (n) { known[n.key] = 1; }); });
    sel.sources = (sel.sources || []).filter(function (s) { return D.sources[s] && D.sources[s].available; });
    sel.numbers = (sel.numbers || []).filter(function (k) { return known[k]; });
    sel.terms = (sel.terms || []).filter(function (t) { return D.TERMS.indexOf(t) !== -1; });
    sel.excluded = Array.isArray(sel.excluded) ? sel.excluded : [];
    return sel;
  }
  function saveSelection(sel) { S.set('selection', sel); }

  // Numbers visible for the current sources & term filter
  function visibleNumbers(sel) {
    var out = [];
    D.ORDER.forEach(function (sid) {
      if (sel.sources.indexOf(sid) === -1) return;
      var src = D.sources[sid];
      (src.numbers || []).forEach(function (n) {
        if (src.hasTerms && sel.terms.indexOf(n.term) === -1) return;
        out.push({ source: src, number: n });
      });
    });
    return out;
  }

  // Ordered question ids for a selection (or a custom snapshot of explicit ids)
  function scope(sel) {
    if (!sel) return { ids: [], missing: 0, numbers: [], categories: [] };
    if (sel.custom) {
      var ex = sel.questionIds.filter(function (id) { return D.byId[id]; });
      return finishScope(ex, sel.questionIds.length - ex.length);
    }
    var ids = [];
    visibleNumbers(sel).forEach(function (vn) {
      if (sel.numbers.indexOf(vn.number.key) === -1) return;
      vn.number.categories.forEach(function (c) {
        if (sel.excluded.indexOf(c.key) !== -1) return;
        ids.push.apply(ids, c.ids);
      });
    });
    return finishScope(ids, 0);
  }
  function finishScope(ids, missing) {
    var nums = {}, cats = {}, elig = [], rev = [];
    ids.forEach(function (id) {
      var r = D.byId[id];
      nums[r.group_key] = true; cats[r.category_key] = true;
      (r.exam_eligible ? elig : rev).push(id);
    });
    return { ids: ids, missing: missing, numbers: Object.keys(nums), categories: Object.keys(cats), eligible: elig, reviewerOnly: rev };
  }

  function describeSelection(sel) {
    if (!sel) return { sources: [], terms: [], numbers: [], categories: [] };
    if (sel.custom) return { label: sel.label, sources: uniq(sel.questionIds.map(function (id) { return D.byId[id] ? D.sources[D.byId[id].source_id].short : null; }).filter(Boolean)), terms: [], numbers: [], categories: [] };
    var sc = scope(sel);
    var showTerms = sel.sources.some(function (s) { return D.sources[s] && D.sources[s].hasTerms; });
    return {
      sources: sel.sources.map(function (s) { return D.sources[s].short; }),
      terms: showTerms ? sel.terms.slice() : [],
      numbers: sc.numbers.map(function (k) { var sid = k.split('::')[0]; return D.sources[sid].code + ' ' + k.split('::')[1]; }),
      categories: sc.categories.map(function (k) { var p = k.split('::'); return D.sources[p[0]].code + ' ' + p[1] + ' · ' + p.slice(2).join('::'); })
    };
  }

  // Frozen snapshot used for Review → Exam continuity and history records
  function makeSnapshot(sel) {
    var sc = scope(sel);
    var snap = JSON.parse(JSON.stringify(sel));
    snap.questionIds = sc.ids.slice();
    snap.createdAt = Date.now();
    snap.description = describeSelection(sel);
    return snap;
  }
  function customSnapshot(label, ids) {
    var sel = { custom: true, label: label, questionIds: ids.slice(), sources: uniq(ids.map(function (id) { return D.byId[id] ? D.byId[id].source_id : null; }).filter(Boolean)) };
    return makeSnapshot(sel);
  }

  Object.assign(C, { allNumberKeys: allNumberKeys, customSnapshot: customSnapshot, defaultSelection: defaultSelection, describeSelection: describeSelection, finishScope: finishScope, getSelection: getSelection, makeSnapshot: makeSnapshot, saveSelection: saveSelection, scope: scope, visibleNumbers: visibleNumbers });
})();
