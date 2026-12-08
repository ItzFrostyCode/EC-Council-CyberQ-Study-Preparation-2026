/**
 * CyberQ Study Preparation 2026 — Exam Prep: pick modules (multi-select), then review or take an exam on categories.
 * Uses the Description Reviewer (Modules 01–12) with the normal examination and reviewer.
 * A topic's status comes from the latest finished test of that one topic.
 */
(function () {
  'use strict';
  var D = window.CQData, S = window.CQStore, C = window.CQ;
  var A = window.CQApp, V = window.CQViews;
  var root = A.root;
  function esc(s) { return C.esc(s); }
  function each(sel, fn) { Array.prototype.forEach.call(root.querySelectorAll(sel), fn); }

  // the app header is hidden here, so the page carries its own light / dark switch
  var THEME_BUTTON = '<button type="button" class="prep-theme" data-theme-toggle>Light / Dark</button>';
  var PASS = 70;        // percent needed to pass a topic
  var QUESTIONS = 10;   // questions per single-topic test
  // Small categories join their parent topic: 54 topics, like the course outline.
  var JOIN = {
    '01': { 'Defense Strategies and Security Concepts': 'Information Security Fundamentals', 'Cryptography Concepts': 'Information Security Fundamentals', 'Information Security Laws, Regulations, and Standards': 'Information Security Laws and Regulations' },
    '03': { 'Threats and Threat Sources': 'Malware and its Types' },
    '12': { 'Additional Professional Practices and Risk Management': 'Guidelines and Recommendations for Penetration Testing' }
  };

  var cache = null;
  function modules() {
    if (cache) return cache;
    cache = D.sources.cyberq_desc.numbers.filter(function (n) { return +n.num <= 12; }).map(function (n) {
      var topics = [], byName = {};
      n.categories.forEach(function (c) {
        var name = (JOIN[n.num] && JOIN[n.num][c.name]) || c.name;
        if (!byName[name]) { byName[name] = { key: n.num + '|' + name, num: n.num, name: name, ids: [] }; topics.push(byName[name]); }
        byName[name].ids = byName[name].ids.concat(c.ids);
      });
      return { num: n.num, title: n.title, topics: topics };
    });
    return cache;
  }

  // latest finished attempt per topic
  function results() {
    var out = {};
    S.get('exams').forEach(function (e) {
      var key = e.snapshot && e.snapshot.prepTopic;
      if (!key || e.status !== 'completed' || !e.result) return;
      if (!out[key] || e.endedAt > out[key].at) out[key] = { at: e.endedAt, score: e.result.percentage, id: e.id };
    });
    return out;
  }
  function statusOf(r) { return !r ? 'remaining' : r.score >= PASS ? 'passed' : 'failed'; }
  // ------------------------------------------------------------ selection
  function picked() {
    var p = S.get('prefs').prep || {};
    return { modules: p.modules || ['01'], topics: p.topics || [] };
  }
  function savePicked(sel) { var p = S.get('prefs'); p.prep = sel; S.set('prefs', p); }
  function toggle(list, value) { var i = list.indexOf(value); if (i === -1) list.push(value); else list.splice(i, 1); }

  function snapshotOf(topics) {
    var label = topics.length === 1 ? 'Module ' + topics[0].num + ' · ' + topics[0].name : 'Exam Prep · ' + topics.length + ' categories';
    var snap = C.customSnapshot(label, topics.reduce(function (a, t) { return a.concat(t.ids); }, []));
    snap.returnTo = '#/prep/topics';
    if (topics.length === 1) snap.prepTopic = topics[0].key;
    return snap;
  }
  function takeExam(topics) {
    var snapshot = snapshotOf(topics);
    // one category starts right away; several go to the settings screen to choose how many questions
    if (topics.length > 1 || C.getActiveExam()) { S.set('pending', { snapshot: snapshot, origin: 'selection' }); A.go('#/exam/setup'); return; }
    C.createExam(snapshot, { count: Math.min(QUESTIONS, snapshot.questionIds.length), randomizeQuestions: true, randomizeChoices: true, mode: 'elapsed' }, null);
    A.go('#/exam');
  }
  function review(topics) { A.beginReview(snapshotOf(topics)); }

  // ------------------------------------------------------------ page
  function topicsPage() {
    var list = modules(), done = results(), sel = picked();
    var shownModules = list.filter(function (m) { return sel.modules.indexOf(m.num) !== -1; });
    var shown = shownModules.reduce(function (a, m) { return a.concat(m.topics); }, []);
    var chosen = shown.filter(function (x) { return sel.topics.indexOf(x.key) !== -1; });
    var total = 0, passed = 0;
    list.forEach(function (m) { m.topics.forEach(function (x) { total++; if (statusOf(done[x.key]) === 'passed') passed++; }); });

    var h = '<div class="page prep"><div class="prep-top"><a class="prep-back" href="#/">‹ Back to app</a>' + THEME_BUTTON + '</div>' +
      '<div class="prep-title"><h1>Ethical Hacking Essentials (EHE) v1 Exam Prep</h1><p class="src-step">' + passed + ' of ' + total + ' topics passed</p></div>' +
      '<div class="prep-layout"><aside class="prep-side"><div class="prep-tools"><button type="button" id="modAll">Select all</button><button type="button" id="modNone">Clear all</button></div><div class="prep-modules">';
    list.forEach(function (m) {
      var on = sel.modules.indexOf(m.num) !== -1;
      h += '<label class="prep-module' + (on ? ' active' : '') + '"><input type="checkbox" data-module="' + m.num + '"' + (on ? ' checked' : '') + '><span>Module ' + m.num + ': ' + esc(m.title) + '</span></label>';
    });
    h += '</div></aside><div class="prep-topics">';
    if (!shown.length) h += '<p class="prep-empty">Select a module to see its categories.</p>';
    else {
      h += '<div class="prep-bulk"><span>' + (chosen.length ? chosen.length + ' of ' + shown.length + ' categories selected' : shown.length + ' categories') + '</span>' +
        '<div class="prep-tools"><button type="button" id="catAll">Select all</button><button type="button" id="catNone"' + (chosen.length ? '' : ' disabled') + '>Clear</button></div>' +
        (chosen.length ? '<div class="prep-bulk-actions"><button type="button" class="prep-btn ghost" id="reviewChosen">Review (' + chosen.length + ')</button><button type="button" class="prep-btn" id="examChosen">Take exam (' + chosen.length + ')</button></div>' : '') + '</div>';
      var i = 0;
      shownModules.forEach(function (m) {
        if (shownModules.length > 1) h += '<h3 class="prep-group">Module ' + m.num + ': ' + esc(m.title) + '</h3>';
        m.topics.forEach(function (x) {
          var r = done[x.key], st = statusOf(r), on = sel.topics.indexOf(x.key) !== -1;
          var message = st === 'passed' ? 'You have minimum required knowledge in this topic.' : st === 'failed' ? 'You do not have the minimum required knowledge in this topic yet.' : 'You have not taken this topic yet.';
          h += '<article class="prep-card ' + st + (on ? ' picked' : '') + '"><label class="prep-pick"><input type="checkbox" data-topic="' + i + '"' + (on ? ' checked' : '') + '><h2>' + esc(x.name) + '</h2></label>' +
            '<p>' + message + (r ? ' <small>Last score ' + r.score + '%</small>' : '') + '</p>' +
            '<div class="prep-bar"><span style="width:' + (r ? r.score : 0) + '%"></span></div>' +
            '<div class="prep-actions"><button type="button" class="prep-btn ghost" data-review="' + i + '">Review</button>' +
            '<button type="button" class="prep-btn" data-take="' + i + '">' + (r ? 'Retake' : 'Take exam') + '</button></div></article>';
          i++;
        });
      });
    }
    root.innerHTML = h + '</div></div></div>';

    function update(change) {
      var y = window.scrollY, x = root.querySelector('.prep-modules').scrollTop;
      change();
      savePicked(sel);
      topicsPage();
      root.querySelector('.prep-modules').scrollTop = x;
      window.scrollTo(0, y);
    }
    function on(id, fn) { var el = document.getElementById(id); if (el) el.onclick = fn; }
    each('[data-module]', function (box) { box.onchange = function () { update(function () { toggle(sel.modules, box.getAttribute('data-module')); }); }; });
    on('modAll', function () { update(function () { sel.modules = list.map(function (m) { return m.num; }); }); });
    on('modNone', function () { update(function () { sel.modules = []; sel.topics = []; }); });
    each('[data-topic]', function (box) { box.onchange = function () { update(function () { toggle(sel.topics, shown[+box.getAttribute('data-topic')].key); }); }; });
    on('catAll', function () { update(function () { sel.topics = shown.map(function (x) { return x.key; }); }); });
    on('catNone', function () { update(function () { sel.topics = []; }); });
    on('examChosen', function () { takeExam(chosen); });
    on('reviewChosen', function () { review(chosen); });
    each('[data-take]', function (b) { b.onclick = function () { takeExam([shown[+b.getAttribute('data-take')]]); }; });
    each('[data-review]', function (b) { b.onclick = function () { review([shown[+b.getAttribute('data-review')]]); }; });
  }

  V.prep = function () {
    document.title = 'Exam Prep · CyberQ Study Preparation 2026';
    if (!D.sources.cyberq_desc.available) { root.innerHTML = '<div class="page"><div class="notice notice-warn">The question set did not load.</div></div>'; return; }
    topicsPage();
    A.keepPlace('prep');
  };
})();
