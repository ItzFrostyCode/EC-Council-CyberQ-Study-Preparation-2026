/**
 * CyberQ Study Preparation 2026 — Study Sources view: source, term, number-group and category selection with live summary.
 */
(function () {
  'use strict';
  var D = window.CQData, S = window.CQStore, C = window.CQ = window.CQ || {}, M = window.CQMusic;
  var A = window.CQApp = window.CQApp || {}, V = window.CQViews = window.CQViews || {};
  function go(h) { return A.go(h); }
  var esc = function (s) { return C.esc(s); };
  var root = A.root, viewTimers = A.viewTimers, viewCleanups = A.viewCleanups;
  function each(sel, fn) { Array.prototype.forEach.call(root.querySelectorAll(sel), fn); }
  function byId(id) { return document.getElementById(id); }
  function route() { return A.route(); }
  // Cross-module helpers (resolved at call time, so load order only matters for top-level code)
  function beginReview() { return A.beginReview.apply(this, arguments); }
  function esc() { return C.esc.apply(this, arguments); }
  function exam() { return A.exam.apply(this, arguments); }
  function sourceBadge() { return A.sourceBadge.apply(this, arguments); }
  // ===================================================== SOURCE SELECTION
  function viewSelectShortcut() {
    var sid = route().params[0];
    if (!D.sources[sid]) return go('#/sources');
    C.saveSelection(C.defaultSelection([sid]));
    location.replace('#/sources');
  }

  function viewSources() {
    document.title = 'Study Sources · CyberQ Study Preparation 2026';
    var sel = C.getSelection();
    if (!sel || sel.custom) { sel = C.defaultSelection([]); C.saveSelection(sel); }
    drawSelection(sel);
  }

  function drawSelection(sel) {
    var sc = C.scope(sel);
    var vis = C.visibleNumbers(sel);
    var showTerms = sel.sources.indexOf('ias_handouts') !== -1;
    var h = '<div class="page"><div class="page-head"><div><p class="eyebrow">Study Sources</p><h1 class="page-title">Select what to study</h1>' +
      '<p class="muted">Sources stay independent. Choose one, or explicitly select several for a combined session — every question keeps its own source, module and category.</p></div></div>';
    h += '<div class="select-layout"><div class="select-main">';

    // 1. Sources
    h += '<section class="panel"><div class="section-head"><h2 class="section-title">1 · Sources</h2></div><div class="choice-grid">';
    D.ORDER.forEach(function (sid) {
      var s = D.sources[sid], on = sel.sources.indexOf(sid) !== -1;
      h += '<button type="button" class="choice-card' + (on ? ' selected' : '') + '" data-source="' + sid + '" aria-pressed="' + on + '"' + (s.available ? '' : ' disabled') + '>' +
        '<span class="check" aria-hidden="true"></span><span class="choice-title">' + esc(s.title) + '</span>' +
        '<span class="choice-meta">' + s.count.toLocaleString() + ' questions' + (s.breakdown ? ' (' + s.breakdown + ')' : '') + ' · ' + s.numbers.length + ' ' + (s.unit || 'Module').toLowerCase() + 's · ' + s.categoryCount + ' categories</span></button>';
    });
    h += '</div></section>';

    if (!sel.sources.length) {
      h += '<div class="notice notice-info">Select at least one source to see its modules and categories.</div>';
    } else {
      // 2. Terms (only sources with verified term information)
      if (showTerms) {
        h += '<section class="panel"><div class="section-head"><h2 class="section-title">2 · Examination terms <span class="muted small">(IAS handouts only)</span></h2>' +
          '<div class="btn-row"><button type="button" class="btn btn-ghost btn-sm" id="termsAll">Select all</button><button type="button" class="btn btn-ghost btn-sm" id="termsNone">Clear</button></div></div><div class="chip-row">';
        D.TERMS.forEach(function (t) {
          var on = sel.terms.indexOf(t) !== -1;
          var docs = D.sources.ias_handouts.numbers.filter(function (n) { return n.term === t; }).map(function (n) { return n.num; }).join(', ');
          h += '<button type="button" class="chip' + (on ? ' selected' : '') + '" data-term="' + t + '" aria-pressed="' + on + '">' + t + ' <span class="chip-sub">Handout ' + docs + '</span></button>';
        });
        h += '</div><p class="muted small">Term mapping is user-supplied; the handout PDFs carry no term label. Terms are not applied to the CyberQ PDF or GitHub bank.</p></section>';
      }

      // 3. Numbers
      h += '<section class="panel"><div class="section-head"><h2 class="section-title">' + (showTerms ? '3' : '2') + ' · Modules</h2>' +
        '<div class="btn-row"><button type="button" class="btn btn-ghost btn-sm" id="numsAll">Select all</button><button type="button" class="btn btn-ghost btn-sm" id="numsNone">Clear</button></div></div>';
      var bySrc = {};
      vis.forEach(function (v) { (bySrc[v.source.id] = bySrc[v.source.id] || []).push(v.number); });
      if (!vis.length) h += '<p class="muted">No modules match the selected terms.</p>';
      D.ORDER.forEach(function (sid) {
        if (!bySrc[sid]) return;
        h += '<div class="num-group"><div class="num-group-head">' + sourceBadge(sid) + '</div><div class="num-grid">';
        bySrc[sid].forEach(function (n) {
          var on = sel.numbers.indexOf(n.key) !== -1;
          var sub = n.title ? n.title : n.categories.map(function (c) { return c.name; }).slice(0, 2).join(', ') + (n.categories.length > 2 ? ' +' + (n.categories.length - 2) : '');
          h += '<button type="button" class="num-card' + (on ? ' selected' : '') + '" data-num="' + esc(n.key) + '" aria-pressed="' + on + '">' +
            '<span class="num-big">' + esc(n.num) + '</span><span class="num-text"><span class="num-title">' + esc(sub) + '</span>' +
            '<span class="num-meta">' + n.count + ' Q · ' + n.categories.length + ' categor' + (n.categories.length === 1 ? 'y' : 'ies') + (n.term ? ' · ' + n.term : '') + '</span></span></button>';
        });
        h += '</div></div>';
      });
      h += '</section>';

      // 4. Categories
      var selNums = vis.filter(function (v) { return sel.numbers.indexOf(v.number.key) !== -1; });
      h += '<section class="panel"><div class="section-head"><h2 class="section-title">' + (showTerms ? '4' : '3') + ' · Categories</h2>' +
        '<div class="btn-row"><button type="button" class="btn btn-ghost btn-sm" id="catsAll">Select all</button><button type="button" class="btn btn-ghost btn-sm" id="catsNone">Clear</button></div></div>';
      if (!selNums.length) h += '<p class="muted">Select a module to see its categories. All categories of a selected module are included by default.</p>';
      selNums.forEach(function (v) {
        h += '<fieldset class="cat-fieldset"><legend>' + sourceBadge(v.source.id) + ' <strong>' + esc(D.numberLabel(v.source.id, v.number.num)) + '</strong>' + (v.number.title ? ' · ' + esc(v.number.title) : '') + '</legend><div class="cat-list">';
        v.number.categories.forEach(function (c) {
          var on = sel.excluded.indexOf(c.key) === -1;
          h += '<label class="cat-item' + (on ? ' selected' : '') + '"><input type="checkbox" data-cat="' + esc(c.key) + '"' + (on ? ' checked' : '') + '>' +
            '<span class="cat-name">' + esc(c.name) + '</span><span class="cat-count">' + c.count + (c.eligible < c.count ? ' <span class="muted">(' + c.eligible + ' exam)</span>' : '') + '</span></label>';
        });
        h += '</div></fieldset>';
      });
      h += '</section>';
    }
    h += '</div>';

    // Summary
    var desc = C.describeSelection(sel);
    h += '<aside class="select-summary panel" aria-label="Selection summary"><h2 class="section-title">Selection summary</h2><dl class="summary-dl">' +
      '<div><dt>Sources</dt><dd>' + (desc.sources.length ? esc(desc.sources.join(', ')) : '—') + '</dd></div>' +
      (showTerms ? '<div><dt>Terms</dt><dd>' + (sel.terms.length ? esc(sel.terms.join(', ')) : 'None') + '</dd></div>' : '') +
      '<div><dt>Modules</dt><dd>' + sc.numbers.length + (sc.numbers.length ? ' <span class="muted small">(' + esc(desc.numbers.join(', ')) + ')</span>' : '') + '</dd></div>' +
      '<div><dt>Categories</dt><dd>' + sc.categories.length + '</dd></div>' +
      '<div class="sum-total"><dt>Total questions</dt><dd>' + sc.ids.length + '</dd></div>' +
      '<div><dt>Exam-eligible</dt><dd>' + sc.eligible.length + '</dd></div>' +
      '<div><dt>Reviewer-only</dt><dd>' + sc.reviewerOnly.length + '</dd></div></dl>' +
      '<div class="summary-actions"><button type="button" class="btn btn-primary btn-block" id="reviewSelected"' + (sc.ids.length ? '' : ' disabled') + '>Review selected</button>' +
      '<button type="button" class="btn btn-secondary btn-block" id="memorizeSelected"' + (sc.ids.length ? '' : ' disabled') + '>Memorize (timed)</button>' +
      '<button type="button" class="btn btn-secondary btn-block" id="examSelected"' + (sc.eligible.length ? '' : ' disabled') + '>Take exam</button></div>' +
      (!sc.ids.length ? '<p class="muted small">Nothing is selected yet.</p>' : (!sc.eligible.length ? '<p class="muted small">No exam-eligible questions in this selection.</p>' : '')) +
      '</aside></div></div>';
    root.innerHTML = h;

    function update(fn) { fn(sel); C.saveSelection(sel); var y = window.scrollY; drawSelection(sel); window.scrollTo(0, y); }
    Array.prototype.forEach.call(root.querySelectorAll('[data-source]'), function (b) {
      b.onclick = function () {
        var sid = b.getAttribute('data-source');
        update(function (s) {
          var i = s.sources.indexOf(sid);
          if (i === -1) { s.sources.push(sid); D.sources[sid].numbers.forEach(function (n) { C.addUnique(s.numbers, n.key); }); }
          else { s.sources.splice(i, 1); s.numbers = s.numbers.filter(function (k) { return k.split('::')[0] !== sid; }); }
          s.sources.sort(function (a, b2) { return D.ORDER.indexOf(a) - D.ORDER.indexOf(b2); });
        });
      };
    });
    Array.prototype.forEach.call(root.querySelectorAll('[data-term]'), function (b) {
      b.onclick = function () { var t = b.getAttribute('data-term'); update(function (s) { var i = s.terms.indexOf(t); if (i === -1) s.terms.push(t); else s.terms.splice(i, 1); s.terms.sort(function (a, b2) { return D.TERMS.indexOf(a) - D.TERMS.indexOf(b2); }); }); };
    });
    Array.prototype.forEach.call(root.querySelectorAll('[data-num]'), function (b) {
      b.onclick = function () { var k = b.getAttribute('data-num'); update(function (s) { var i = s.numbers.indexOf(k); if (i === -1) s.numbers.push(k); else s.numbers.splice(i, 1); }); };
    });
    Array.prototype.forEach.call(root.querySelectorAll('[data-cat]'), function (cb) {
      cb.onchange = function () { var k = cb.getAttribute('data-cat'); update(function (s) { if (cb.checked) C.removeVal(s.excluded, k); else C.addUnique(s.excluded, k); }); };
    });
    function on(id, fn) { var el = document.getElementById(id); if (el) el.onclick = fn; }
    on('termsAll', function () { update(function (s) { s.terms = D.TERMS.slice(); }); });
    on('termsNone', function () { update(function (s) { s.terms = []; }); });
    on('numsAll', function () { update(function (s) { vis.forEach(function (v) { C.addUnique(s.numbers, v.number.key); }); }); });
    on('numsNone', function () { update(function (s) { var keys = vis.map(function (v) { return v.number.key; }); s.numbers = s.numbers.filter(function (k) { return keys.indexOf(k) === -1; }); }); });
    on('catsAll', function () { update(function (s) { var keys = []; vis.forEach(function (v) { if (s.numbers.indexOf(v.number.key) !== -1) v.number.categories.forEach(function (c) { keys.push(c.key); }); }); s.excluded = s.excluded.filter(function (k) { return keys.indexOf(k) === -1; }); }); });
    on('catsNone', function () { update(function (s) { vis.forEach(function (v) { if (s.numbers.indexOf(v.number.key) !== -1) v.number.categories.forEach(function (c) { C.addUnique(s.excluded, c.key); }); }); }); });
    on('reviewSelected', function () { beginReview(C.makeSnapshot(sel)); });
    on('memorizeSelected', function () { A.memorize(C.makeSnapshot(sel)); });
    on('examSelected', function () { S.set('pending', { snapshot: C.makeSnapshot(sel), origin: 'selection' }); go('#/exam/setup'); });
  }

  Object.assign(A, { drawSelection: drawSelection, viewSelectShortcut: viewSelectShortcut, viewSources: viewSources });
  Object.assign(V, { 'sources': viewSources, 'select': viewSelectShortcut });
})();
