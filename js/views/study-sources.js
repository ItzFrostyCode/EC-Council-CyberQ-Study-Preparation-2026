/**
 * CyberQ Study Preparation 2026 — Study Sources, step by step:
 *   #/sources          1 · choose a source
 *   #/sources/modules  2 · pick modules on the left, then review or take an exam on categories
 * The saved selection keeps its shape ({sources, terms, numbers, excluded}).
 */
(function () {
  'use strict';
  var D = window.CQData, S = window.CQStore, C = window.CQ = window.CQ || {};
  var A = window.CQApp = window.CQApp || {}, V = window.CQViews = window.CQViews || {};
  var root = A.root;
  function esc(s) { return C.esc(s); }
  function go(h) { return A.go(h); }
  function each(sel, fn) { Array.prototype.forEach.call(root.querySelectorAll(sel), fn); }
  function on(id, fn) { var el = document.getElementById(id); if (el) el.onclick = fn; }

  var ORDER_HINT = { cyberq_desc: 'Recommended: description, then choose the answer' };

  function current() {
    var sel = C.getSelection();
    if (!sel || sel.custom) { sel = C.defaultSelection([]); C.saveSelection(sel); }
    return sel;
  }
  // Switching sources starts with only the first module of each, so the next screen stays short.
  function useSources(sel, ids) {
    sel.sources = D.ORDER.filter(function (s) { return ids.indexOf(s) !== -1; });
    sel.sources.forEach(function (sid) {
      var has = sel.numbers.some(function (k) { return k.split('::')[0] === sid; });
      if (!has && D.sources[sid].numbers.length) sel.numbers.push(D.sources[sid].numbers[0].key); // Module 1 by default
    });
    C.saveSelection(sel);
  }

  function viewSelectShortcut() {
    var sid = A.route().params[0];
    if (!D.sources[sid]) return go('#/sources');
    useSources(current(), [sid]);
    location.replace('#/sources/modules');
  }

  // ------------------------------------------------------------ step 1
  function viewSources() {
    document.title = 'Study Sources · CyberQ Study Preparation 2026';
    var sel = current();
    var order = ['cyberq_desc'].concat(D.ORDER.filter(function (s) { return s !== 'cyberq_desc'; }));
    var h = '<div class="page prep"><header class="prep-heading"><h1>Study Sources</h1></header><p class="src-step">Step 1 of 2 · Choose a source</p><div class="src-grid">';
    order.forEach(function (sid) {
      var s = D.sources[sid];
      h += '<article class="prep-card src-card"><h2>' + esc(s.title) + '</h2><p>' + s.count.toLocaleString() + ' questions · ' + s.numbers.length + ' ' + (s.unit || 'Module').toLowerCase() + 's' +
        (s.breakdown ? ' · ' + esc(s.breakdown) : '') + '</p>' + (ORDER_HINT[sid] ? '<p class="src-hint">' + ORDER_HINT[sid] + '</p>' : '') +
        '<div class="prep-actions"><button type="button" class="prep-btn" data-open="' + sid + '"' + (s.available ? '' : ' disabled') + '>Open</button></div></article>';
    });
    h += '</div><details class="src-combine"><summary>Combine several sources</summary><div class="src-checks">' + order.map(function (sid) {
      return '<label><input type="checkbox" value="' + sid + '"' + (sel.sources.indexOf(sid) !== -1 ? ' checked' : '') + '> ' + esc(D.sources[sid].title) + '</label>';
    }).join('') + '</div><button type="button" class="prep-btn" id="srcCombine">Continue</button></details></div>';
    root.innerHTML = h;
    each('[data-open]', function (b) { b.onclick = function () { useSources(sel, [b.getAttribute('data-open')]); go('#/sources/modules'); }; });
    on('srcCombine', function () {
      var ids = Array.prototype.map.call(root.querySelectorAll('.src-checks input:checked'), function (x) { return x.value; });
      if (!ids.length) { A.toast('Tick at least one source.', 'warn'); return; }
      useSources(sel, ids); go('#/sources/modules');
    });
  }

  // ------------------------------------------------------------ step 2
  function viewModules() {
    document.title = 'Study Sources · CyberQ Study Preparation 2026';
    var sel = current();
    if (!sel.sources.length) { location.replace('#/sources'); return; }
    var visible = C.visibleNumbers(sel);
    var shown = visible.filter(function (v) { return sel.numbers.indexOf(v.number.key) !== -1; });
    var cats = [];
    shown.forEach(function (v) { v.number.categories.forEach(function (c) { cats.push({ source: v.source, number: v.number, category: c }); }); });
    var checked = cats.filter(function (x) { return sel.excluded.indexOf(x.category.key) === -1; });
    var sc = C.scope(sel);
    var many = sel.sources.length > 1;

    var h = '<div class="page prep"><a class="prep-back" href="#/sources">‹ Change source</a>' +
      '<div class="prep-title"><h1>' + esc(sel.sources.map(function (s) { return D.sources[s].title; }).join(' + ')) + '</h1></div>' +
      '<p class="src-step">Step 2 of 2 · Pick modules, then review or take an exam</p>';

    if (sel.sources.indexOf('ias_handouts') !== -1) {
      h += '<div class="src-terms" role="group" aria-label="Examination terms (IAS handouts)"><span>IAS term:</span>' + D.TERMS.map(function (t) {
        var is = sel.terms.indexOf(t) !== -1;
        return '<button type="button" data-term="' + t + '" aria-pressed="' + is + '">' + t + '</button>';
      }).join('') + '</div>';
    }

    h += '<div class="prep-layout"><aside class="prep-side"><div class="prep-tools"><button type="button" id="modAll">Select all</button><button type="button" id="modNone">Clear all</button></div><div class="prep-modules">';
    visible.forEach(function (v) {
      var is = sel.numbers.indexOf(v.number.key) !== -1;
      h += '<label class="prep-module' + (is ? ' active' : '') + '"><input type="checkbox" data-num="' + esc(v.number.key) + '"' + (is ? ' checked' : '') + '><span>' +
        (many ? esc(v.source.code) + ' · ' : '') + esc(D.numberLabel(v.source.id, v.number.num)) + (v.number.title ? ': ' + esc(v.number.title) : '') +
        '<small>' + v.number.count + ' questions</small></span></label>';
    });
    h += '</div></aside><div class="prep-topics">';

    if (!cats.length) h += '<p class="prep-empty">Select a module to see its categories.</p>';
    else {
      h += '<div class="prep-bulk"><span>' + checked.length + ' of ' + cats.length + ' categories · ' + sc.ids.length + ' questions</span>' +
        '<div class="prep-tools"><button type="button" id="catAll">Select all</button><button type="button" id="catNone"' + (checked.length ? '' : ' disabled') + '>Clear</button></div>' +
        '<div class="prep-bulk-actions"><button type="button" class="prep-btn ghost" id="reviewSelected"' + (sc.ids.length ? '' : ' disabled') + '>Review</button>' +
        '<button type="button" class="prep-btn ghost" id="memorizeSelected"' + (sc.ids.length ? '' : ' disabled') + '>Memorize (timed)</button>' +
        '<button type="button" class="prep-btn" id="examSelected"' + (sc.eligible.length ? '' : ' disabled') + '>Take exam</button></div></div>';
      var last = '';
      cats.forEach(function (x, i) {
        var c = x.category, is = sel.excluded.indexOf(c.key) === -1;
        if (x.number.key !== last) {
          last = x.number.key;
          h += '<h3 class="prep-group">' + (many ? esc(x.source.code) + ' · ' : '') + esc(D.numberLabel(x.source.id, x.number.num)) + (x.number.title ? ': ' + esc(x.number.title) : '') + '</h3>';
        }
        h += '<article class="src-cat' + (is ? ' picked' : '') + '"><label><input type="checkbox" data-cat="' + i + '"' + (is ? ' checked' : '') + '><span><strong>' + esc(c.name) + '</strong>' +
          '<small>' + c.count + ' questions' + (c.eligible < c.count ? ' · ' + c.eligible + ' for exam' : '') + '</small></span></label>' +
          '<div class="src-cat-actions"><button type="button" class="prep-btn ghost" data-review="' + i + '">Review</button>' +
          '<button type="button" class="prep-btn" data-exam="' + i + '"' + (c.eligible ? '' : ' disabled title="No multiple-choice questions here"') + '>Take exam</button></div></article>';
      });
    }
    root.innerHTML = h + '</div></div></div>';

    function update(change) {
      var y = window.scrollY, x = root.querySelector('.prep-modules').scrollTop;
      change(); C.saveSelection(sel); viewModules();
      root.querySelector('.prep-modules').scrollTop = x;
      window.scrollTo(0, y);
    }
    function from(snapshot) { snapshot.returnTo = '#/sources/modules'; return snapshot; }
    // one category on its own, without touching the saved selection
    function only(x) {
      return C.makeSnapshot({ sources: [x.source.id], terms: D.TERMS.slice(), numbers: [x.number.key],
        excluded: x.number.categories.filter(function (c) { return c.key !== x.category.key; }).map(function (c) { return c.key; }) });
    }
    function exam(snapshot) { S.set('pending', { snapshot: snapshot, origin: 'selection' }); go('#/exam/setup'); }

    each('[data-num]', function (box) {
      box.onchange = function () {
        var k = box.getAttribute('data-num');
        update(function () { if (box.checked) C.addUnique(sel.numbers, k); else C.removeVal(sel.numbers, k); });
      };
    });
    each('[data-cat]', function (box) {
      box.onchange = function () {
        var k = cats[+box.getAttribute('data-cat')].category.key;
        update(function () { if (box.checked) C.removeVal(sel.excluded, k); else C.addUnique(sel.excluded, k); });
      };
    });
    each('[data-term]', function (b) {
      b.onclick = function () {
        var t = b.getAttribute('data-term');
        update(function () { if (sel.terms.indexOf(t) === -1) sel.terms.push(t); else C.removeVal(sel.terms, t); });
      };
    });
    on('modAll', function () { update(function () { visible.forEach(function (v) { C.addUnique(sel.numbers, v.number.key); }); }); });
    on('modNone', function () { update(function () { visible.forEach(function (v) { C.removeVal(sel.numbers, v.number.key); }); }); });
    on('catAll', function () { update(function () { cats.forEach(function (x) { C.removeVal(sel.excluded, x.category.key); }); }); });
    on('catNone', function () { update(function () { cats.forEach(function (x) { C.addUnique(sel.excluded, x.category.key); }); }); });
    on('reviewSelected', function () { A.beginReview(from(C.makeSnapshot(sel))); });
    on('memorizeSelected', function () { A.memorize(C.makeSnapshot(sel)); });
    on('examSelected', function () { exam(from(C.makeSnapshot(sel))); });
    each('[data-review]', function (b) { b.onclick = function () { A.beginReview(from(only(cats[+b.getAttribute('data-review')]))); }; });
    each('[data-exam]', function (b) { b.onclick = function () { exam(from(only(cats[+b.getAttribute('data-exam')]))); }; });
  }

  Object.assign(A, { viewSelectShortcut: viewSelectShortcut, viewSources: viewSources });
  Object.assign(V, { 'sources': viewSources, 'sources-modules': function () { viewModules(); A.keepPlace('sources-modules'); }, 'select': viewSelectShortcut });
})();
