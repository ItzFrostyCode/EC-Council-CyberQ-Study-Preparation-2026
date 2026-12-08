/**
 * CyberQ Study Preparation 2026 — Concept mode: one concept per screen with a memorization timer,
 * automatic pause when the page is left, recovery, and the session history screens.
 */
(function () {
  'use strict';
  var D = window.CQData, S = window.CQStore, C = window.CQ;
  var A = window.CQApp, V = window.CQViews;
  var K = C.concepts;
  var root = A.root, viewTimers = A.viewTimers, viewCleanups = A.viewCleanups;
  function byId(id) { return document.getElementById(id); }
  function esc(s) { return C.esc(s); }
  var durationLabel = function (d) { return d ? d + ' seconds' : 'No timer'; };

  // The study template, used by the timed cards and by the Reviewer.
  function cardSections(k) {
    var section = function (no, title, body) { return '<section class="cm-sec"><h2><span>' + no + '</span> ' + title + '</h2>' + body + '</section>'; };
    var list = function (items) { return '<ul>' + items.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>'; };
    var compare = (k.distinction ? '<p>' + esc(k.distinction) + '</p>' : '') +
      (k.compare.length ? '<ul>' + k.compare.map(function (x) { return '<li><strong>Not ' + esc(x.name) + ':</strong> ' + esc(x.note) + '</li>'; }).join('') + '</ul>' : '');
    var seen = k.sets > 1 ? '<p class="muted small">Asked in ' + k.sets + ' of your 4 question sets — study this first.</p>' : '';
    return seen + section('01', 'Description', '<p>' + esc(k.description) + '</p>') +
      section('02', 'Recognition clues', list(k.clues)) +
      section('03', 'Keywords', '<p class="cm-keys">' + k.keywords.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</p>') +
      section('04', 'Decisive clue', '<p><strong>' + esc(k.decisive) + '</strong></p>') +
      section('05', 'Distinction from similar concepts', compare);
  }

  function deck() { return C.deck.build(); }
  // Entry point used by Study Sources and the Reviewer.
  function memorize(snapshot) {
    var ids = C.deck.forQuestions(snapshot.questionIds);
    if (!ids.length) { A.toast('No questions match this selection.', 'warn'); return; }
    open(A.snapDesc(snapshot), ids, snapshot.returnTo, snapshot);
  }
  function open(label, ids, returnTo, list) {
    S.set('conceptPending', { custom: true, label: label, conceptIds: ids, returnTo: returnTo || null, list: list || null });
    A.go('#/concept');
  }
  function idsOf(category) { return category.families.reduce(function (a, f) { return a.concat(f.concepts.map(function (c) { return c.id; })); }, []); }

  function viewConcept() {
    document.title = 'Concept Reviewer · CyberQ Study Preparation 2026';
    var pending = S.get('conceptPending');
    if (pending && pending.conceptIds) return setup(pending);
    var s = K.recover(K.get());
    if (s && !s.ids.every(function (id) { return deck().concepts[id]; })) { K.close(s, 'abandoned'); s = null; }
    if (!s) return browse();
    if (s.status === 'active') K.suspend(s, 'Screen reloaded');
    recovery(s);
  }

  // Module → Category → Concept families
  function browse() {
    var group = '';
    var h = '<div class="page"><div class="page-head"><div><p class="eyebrow">Complete Concept Reviewer</p><h1 class="page-title">Choose a module and category</h1></div><a class="btn btn-ghost btn-sm" href="#/history/concepts">Concept history</a></div>';
    deck().modules.forEach(function (m, mi) {
      var total = m.categories.reduce(function (a, c) { return a + idsOf(c).length; }, 0);
      if (m.group !== group) { group = m.group; h += '<h2 class="section-title">' + esc(group) + '</h2>'; }
      h += '<details class="panel cm-module"><summary><strong>' + esc(m.label) + '</strong>' + (m.title ? ' · ' + esc(m.title) : '') + ' <span class="muted small">' + total + ' concepts</span></summary>' +
        '<button type="button" class="btn btn-primary btn-sm" data-m="' + mi + '">Study whole module</button><ul class="cm-cats">' +
        m.categories.map(function (c, ci) {
          return '<li><button type="button" class="cm-cat" data-m="' + mi + '" data-c="' + ci + '"><span>' + esc(c.name) + '</span><span class="muted small">' + idsOf(c).length + ' concepts · ' + c.families.length + ' famil' + (c.families.length === 1 ? 'y' : 'ies') + '</span></button></li>';
        }).join('') + '</ul></details>';
    });
    root.innerHTML = h + '</div>';
    Array.prototype.forEach.call(root.querySelectorAll('[data-m]'), function (b) {
      b.onclick = function () {
        var m = deck().modules[+b.getAttribute('data-m')], ci = b.getAttribute('data-c');
        if (ci === null) open(m.label, m.categories.reduce(function (a, c) { return a.concat(idsOf(c)); }, []));
        else open(m.label + ' · ' + m.categories[+ci].name, idsOf(m.categories[+ci]));
      };
    });
  }

  function setup(snapshot) {
    var ids = snapshot.conceptIds.filter(function (id) { return deck().concepts[id]; });
    var pref = S.get('prefs').concept || { autoNext: true };
    var custom = pref.duration && K.DURATIONS.indexOf(pref.duration) === -1; // remembers the custom number only
    var old = K.get();
    // one row of choices; No timer is preselected
    var radio = function (value, label, on) { return '<label class="cm-time"><input type="radio" name="cmDur" value="' + value + '"' + (on ? ' checked' : '') + '><span>' + label + '</span></label>'; };
    root.innerHTML = '<div class="page narrow"><div class="page-head"><div><p class="eyebrow">' + esc(snapshot.label) + '</p><h1 class="page-title">' + ids.length + ' concept' + (ids.length === 1 ? '' : 's') + '</h1></div></div>' +
      (old ? '<div class="notice notice-warn">You have an unfinished concept session. Starting a new one closes it (it stays in history). <button type="button" class="btn btn-sm btn-ghost" id="cmOld">Go back to it</button></div>' : '') +
      '<form class="panel exam-form" id="cmForm" novalidate><fieldset class="field"><legend>Time per concept</legend><div class="cm-times">' +
      radio(0, 'No timer', true) + K.DURATIONS.map(function (d) { return radio(d, d + 's'); }).join('') + radio('custom', 'Custom') + '</div>' +
      '<div class="field-row" id="cmCustomRow" hidden><input type="number" id="cmCustom" min="5" max="600" inputmode="numeric" aria-label="Custom seconds" value="' + (custom ? pref.duration : 60) + '"><span class="muted">seconds (5–600)</span></div></fieldset>' +
      '<div class="field" id="cmAutoRow" hidden><label class="switch"><input type="checkbox" id="cmAuto"' + (pref.autoNext === false ? '' : ' checked') + '> <span>Auto next when the time is up</span></label></div>' +
      '<div class="btn-row"><button type="submit" class="btn btn-primary btn-lg">Start</button><button type="button" class="btn btn-ghost" id="cmCancel">Back</button>' +
      (snapshot.list ? '<button type="button" class="btn btn-ghost" id="cmList">View as list</button>' : '') + '</div></form></div>';
    if (byId('cmList')) byId('cmList').onclick = function () { S.set('conceptPending', null); A.beginReview(snapshot.list); };
    if (old) byId('cmOld').onclick = function () { S.set('conceptPending', null); A.render(); };
    byId('cmCancel').onclick = function () { S.set('conceptPending', null); if (snapshot.returnTo) A.go(snapshot.returnTo); else A.render(); };
    // the number box shows only for Custom, and Auto next only when there is a timer
    Array.prototype.forEach.call(root.querySelectorAll('input[name="cmDur"]'), function (r) {
      r.onchange = function () {
        byId('cmCustomRow').hidden = r.value !== 'custom';
        byId('cmAutoRow').hidden = r.value === '0';
        if (r.value === 'custom') byId('cmCustom').focus();
      };
    });
    byId('cmForm').onsubmit = function (e) {
      e.preventDefault();
      var value = root.querySelector('input[name="cmDur"]:checked').value;
      var duration = value === 'custom' ? Math.round(+byId('cmCustom').value) : +value;
      if (value === 'custom' && !(duration >= 5 && duration <= 600)) { A.toast('Enter 5 to 600 seconds.', 'warn'); return; }
      var autoNext = byId('cmAuto').checked;
      var p = S.get('prefs'); p.concept = { duration: duration, autoNext: autoNext }; S.set('prefs', p);
      S.set('conceptPending', null);
      run(K.start({ custom: true, label: snapshot.label, returnTo: snapshot.returnTo }, ids, duration, Date.now(), autoNext));
    };
  }

  // A session that was exited or interrupted waits for a decision.
  function recovery(s) {
    var interrupted = s.status === 'interrupted', q = deck().concepts[K.currentId(s)];
    var since = interrupted ? s.interruptedFrom : s.segment.since;
    var returned = interrupted ? s.segment.since : Date.now();
    var away = Math.max(0, returned - since);
    root.innerHTML = '<div class="page narrow"><section class="panel"><h1 class="page-title">' + (interrupted ? 'Your previous session was interrupted' : 'Your session is paused') + '</h1>' +
      '<dl class="summary-dl"><div><dt>' + (interrupted ? 'Last saved' : 'Left at') + '</dt><dd>' + esc(C.fmtDateTime(since)) + '</dd></div>' +
      '<div><dt>Returned</dt><dd>' + esc(C.fmtDateTime(returned)) + '</dd></div>' +
      '<div><dt>' + (interrupted ? 'Estimated time away' : 'Time away') + '</dt><dd>' + esc(C.humanDuration(away)) + '</dd></div>' +
      '<div><dt>Concept</dt><dd>' + (s.index + 1) + ' of ' + s.ids.length + ' · ' + esc(q.name) + '</dd></div>' +
      (s.duration ? '<div><dt>Time remaining</dt><dd>' + Math.ceil(s.remainingMs / 1000) + ' seconds</dd></div>' : '') + '</dl>' +
      '<div class="btn-row"><button type="button" class="btn btn-primary" id="cmResume">Resume previous session</button><button type="button" class="btn btn-secondary" id="cmNew">Start new session</button><button type="button" class="btn btn-ghost" id="cmDiscard">Discard session</button></div></section></div>';
    byId('cmResume').onclick = function () { run(K.reopen(s)); };
    byId('cmNew').onclick = function () { var label = s.snapshot.label, ids = s.ids, to = s.snapshot.returnTo; K.close(s, s.status); open(label, ids, to); };
    byId('cmDiscard').onclick = function () { K.close(s, 'abandoned'); A.render(); };
  }

  function run(s) {
    var exitReason = 'Left the screen (browser Back or menu)', asking = false;
    document.body.classList.add('in-concept');
    viewCleanups.push(function () { document.body.classList.remove('in-concept'); });

    // Compact card: two columns on wide screens; long exam wordings stay folded.
    function cardHtml(c, k) {
      var sec = function (title, body) { return '<section class="cm-sec"><h2>' + title + '</h2>' + body + '</section>'; };
      var list = function (items) { return '<ul>' + items.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>'; };
      var short = k.clues.filter(function (t) { return t.length <= 90 && !/\?$/.test(t); }).slice(0, 6);
      var long = k.clues.filter(function (t) { return short.indexOf(t) === -1; });
      if (!short.length) { short = long.slice(0, 2); long = long.slice(2); }
      var distinct = (k.distinction ? '<p>' + esc(k.distinction) + '</p>' : '') +
        (k.compare.length ? '<ul>' + k.compare.slice(0, 3).map(function (x) { return '<li><strong>' + esc(x.name) + ':</strong> ' + esc(x.note) + '</li>'; }).join('') + '</ul>' : '');
      return '<header class="cm-name"><h1 class="cm-term">' + esc(k.name) + '</h1>' + (k.sets > 1 ? '<span class="cm-sets" title="Asked in ' + k.sets + ' of your 4 question sets">' + k.sets + ' of 4 sets</span>' : '') + '</header>' +
        (k.list ? '<ol class="cm-list">' + k.list.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ol>' : '') +
        '<div class="cm-cols"><div>' +
        sec('Description', '<p>' + esc(k.description) + '</p>') +
        sec('Decisive clue', '<p class="cm-decisive">' + esc(k.decisive) + '</p>') +
        sec('Not to be confused with', distinct) +
        '</div><div>' +
        sec('Recognition clues', list(short) + (long.length ? '<details class="cm-more"><summary>How the exam asks it (' + long.length + ')</summary>' + list(long) + '</details>' : '')) +
        sec('Keywords', '<p class="cm-keys">' + k.keywords.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</p>') +
        '</div></div>';
    }
    function draw() {
      var c = deck().concepts[K.currentId(s)], paused = s.segment.state !== 'active';
      var m = deck().modules.filter(function (x) { return x.key === c.module; })[0];
      root.innerHTML = '<div class="page cm"><div class="cm-top"><button type="button" class="cm-link" id="cmBack">‹ Back</button>' +
        '<p class="cm-path"><span>' + esc(m.label + ' · ' + c.category) + '</span><span id="cmPos">Concept ' + (s.index + 1) + ' of ' + s.ids.length + '</span></p>' +
        '<button type="button" class="cm-link" id="cmExit">Exit</button></div>' +
        A.bar(C.pct(s.index + 1, s.ids.length), 'bar-thin') +
        '<article class="panel cm-card">' + cardHtml(c, C.deck.card(c.id)) + '</article>' +
        '<div class="cm-dock"><p class="cm-clock num" id="cmClock" role="timer"></p>' +
        '<div class="cm-actions"><button type="button" class="btn btn-ghost" id="cmPrev"' + (s.index ? '' : ' disabled') + '>‹ Previous</button>' +
        '<button type="button" class="btn btn-secondary" id="cmPause">' + (paused ? 'Resume' : 'Pause') + '</button>' +
        (s.duration ? '<button type="button" class="btn btn-ghost" id="cmRestart">Restart</button>' : '') +
        '<button type="button" class="btn btn-primary" id="cmNext">' + (s.index === s.ids.length - 1 ? 'Finish' : 'Next ›') + '</button></div>' +
        '<p class="muted small cm-stats" id="cmStats"></p></div></div>';
      byId('cmBack').onclick = function () { exitReason = 'Back button'; A.go(s.snapshot.returnTo || '#/sources'); };
      byId('cmExit').onclick = function () { exitReason = 'Exit button'; A.go(s.snapshot.returnTo || '#/sources'); };
      byId('cmPrev').onclick = function () { move('prev'); };
      byId('cmNext').onclick = function () { move('next'); };
      byId('cmPause').onclick = toggle;
      if (byId('cmRestart')) byId('cmRestart').onclick = function () { K.restart(s); draw(); };
      clock();
    }
    function clock() {
      var el = byId('cmClock'); if (!el) return;
      var rem = K.remaining(s, Date.now()), sum = K.summary(s);
      var secs = Math.ceil(rem / 1000);
      el.textContent = (rem === null ? '' : rem <= 0 ? 'Time is up' : C.pad2(Math.floor(secs / 60)) + ':' + C.pad2(secs % 60)) + (s.segment && s.segment.state === 'paused' ? ' · paused' : '');
      byId('cmStats').textContent = 'Active ' + C.hms(sum.totals.active) + ' · Paused ' + C.hms(sum.totals.paused) + ' · Away ' + C.hms(sum.totals.away);
    }
    function toggle() { if (s.segment.state === 'active') K.pause(s); else K.resume(s); draw(); }
    function move(how) {
      if (K.step(s, how)) { draw(); window.scrollTo(0, 0); }
      else A.go('#/history/concept/' + encodeURIComponent(s.id));
    }

    function away(why) { K.leave(s, Date.now(), why); }
    function back() {
      if (asking) return;
      var ms = K.comeBack(s);
      if (ms === null) return;
      draw();
      if (ms < 1000) { if (!s.userPaused) { K.resume(s); draw(); } return; }
      asking = true;
      var q = deck().concepts[K.currentId(s)];
      A.modal({
        title: 'You’re back', dismissible: false,
        html: '<p>You were away from the reviewer for <strong>' + esc(C.humanDuration(ms)) + '</strong>.</p><p>Current concept: <strong>' + esc(q.name) + '</strong></p>' +
          (s.duration ? '<p>Time remaining: <strong>' + Math.ceil(s.remainingMs / 1000) + ' seconds</strong></p>' : ''),
        actions: [
          { label: 'Exit session', fn: function () { asking = false; exitReason = 'Exit after returning'; A.go(s.snapshot.returnTo || '#/sources'); } },
          { label: 'Keep paused', fn: function () { asking = false; s.userPaused = true; K.save(s); } },
          { label: 'Resume review', cls: 'btn-primary', fn: function () { asking = false; K.resume(s); draw(); } }
        ]
      });
    }
    var onVisibility = function () { if (document.visibilityState === 'hidden') away('Page hidden'); else back(); };
    // Switching to another app does not always hide the page, so focus is a second signal.
    var onBlur = function () { setTimeout(function () { if (!document.hasFocus()) away('Window lost focus'); }, 300); };
    var onFocus = function () { if (document.visibilityState === 'visible') back(); };
    var onPageHide = function () { away('Page closed or reloaded'); };
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('blur', onBlur);
    window.addEventListener('focus', onFocus);
    window.addEventListener('pagehide', onPageHide);

    var ticks = 0;
    viewTimers.push(setInterval(function () {
      if (s.status !== 'active' || s.segment.state === 'away') return;
      K.heartbeat(s);
      if (s.segment.state === 'active' && s.duration && K.remaining(s, Date.now()) <= 0) {
        if (s.autoNext) { move('timer'); return; }
        K.expire(s);
      }
      if (++ticks % 20 === 0) K.save(s);
      clock();
    }, 250));
    document.onkeydown = function (e) {
      if (byId('modalRoot').innerHTML || s.status !== 'active') return;
      if (e.key === ' ' && !(e.target.closest && e.target.closest('button'))) { e.preventDefault(); toggle(); }
      if (e.key === 'ArrowRight') move('next');
      if (e.key === 'ArrowLeft') move('prev');
    };
    viewCleanups.push(function () {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('blur', onBlur);
      window.removeEventListener('focus', onFocus);
      window.removeEventListener('pagehide', onPageHide);
      byId('modalRoot').innerHTML = '';
      K.suspend(s, exitReason); // does nothing when the session is already completed
    });
    draw();
  }

  // ----------------------------------------------------------------- history
  var STATUS = { active: 'in progress', completed: 'completed', suspended: 'suspended', interrupted: 'interrupted', abandoned: 'discarded' };

  function conceptHistory() {
    document.title = 'Concept History · CyberQ Study Preparation 2026';
    var list = S.get('concepts').slice().sort(function (a, b) { return b.startedAt - a.startedAt; });
    var h = '<div class="page"><div class="page-head"><div><p class="eyebrow">History</p><h1 class="page-title">Concept sessions</h1><p class="muted">Times are shown in ' + esc(C.timeZoneName()) + '.</p></div><a class="btn btn-ghost btn-sm" href="#/history/reviews">Review sessions</a></div>';
    if (!list.length) h += '<div class="empty-state"><p class="muted">No concept sessions yet.</p><a class="btn btn-primary" href="#/concept">Choose a module</a></div>';
    else h += '<ul class="history-list">' + list.map(function (s) {
      var sum = K.summary(s);
      return '<li class="history-item"><a class="history-link" href="#/history/concept/' + encodeURIComponent(s.id) + '"><div class="history-main"><span class="history-date">' + esc(C.fmtDate(s.startedAt)) + '</span>' +
        '<span class="history-title">' + esc(s.snapshot.label || A.snapDesc(s.snapshot)) + '</span><span class="muted small">' + esc(C.fmtTime(s.startedAt)) + ' · ' + sum.completed + ' of ' + s.ids.length + ' completed · away ' + esc(C.hms(sum.totals.away)) + '</span></div>' +
        '<div class="history-side"><span class="history-big">' + esc(C.hms(sum.totals.active)) + '</span><span class="status-pill st-' + s.status + '">' + STATUS[s.status] + '</span></div></a></li>';
    }).join('') + '</ul>';
    root.innerHTML = h + '</div>';
  }

  function conceptDetail(id) {
    document.title = 'Concept Session · CyberQ Study Preparation 2026';
    var s = S.findById('concepts', id);
    if (!s) { root.innerHTML = '<div class="page"><div class="empty-state"><h1 class="page-title">Session not found</h1><a class="btn btn-primary" href="#/history/concepts">Concept history</a></div></div>'; return; }
    s = K.recover(s);
    var sum = K.summary(s), t = sum.totals;
    var row = function (k, v) { return '<div><dt>' + k + '</dt><dd>' + esc(v) + '</dd></div>'; };
    var open = s.status === 'suspended' || s.status === 'interrupted';
    root.innerHTML = '<div class="page narrow"><div class="page-head"><div><p class="eyebrow">Concept session</p><h1 class="page-title">Session summary</h1></div><a class="btn btn-ghost btn-sm" href="#/history/concepts">All sessions</a></div>' +
      '<section class="panel"><dl class="summary-dl">' +
      row('Session started', C.fmtDateTime(s.startedAt)) + row('Session ended', s.endedAt ? C.fmtDateTime(s.endedAt) : 'Not ended') +
      row('Active / foreground time', C.humanDuration(t.active)) + row('Manual pause time', C.humanDuration(t.paused)) +
      row('Away / background time', C.humanDuration(t.away)) + row('Suspended time', C.humanDuration(t.suspended)) +
      row('Interrupted time' + (s.estimated ? ' (estimated)' : ''), C.humanDuration(t.interrupted)) + row('Total elapsed time', C.humanDuration(sum.elapsed)) +
      row('Concepts viewed', sum.viewed) + row('Concepts completed', sum.completed) + row('Concepts revisited', sum.revisited) + row('Concepts skipped', sum.skipped) +
      row('Timer setting', durationLabel(s.duration) + (s.duration ? (s.autoNext === false ? ' · manual next' : ' · auto next') : '')) + row('Session status', STATUS[s.status]) +
      '</dl><p class="muted small">Active time means this screen was visible, focused and not paused. It cannot tell whether you were concentrating.</p>' +
      (open && K.get() && K.get().id === s.id ? '<div class="btn-row"><a class="btn btn-primary" href="#/concept">Resume this session</a></div>' : '') +
      (s.snapshot.returnTo ? '<div class="btn-row"><a class="btn btn-primary" href="' + esc(s.snapshot.returnTo) + '">Back to modules</a></div>' : '') + '</section>' +
      '<section class="panel"><h2 class="section-title">Activity timeline</h2><ol class="mini-qa">' + s.events.map(function (e) {
        return '<li><span class="num muted small">' + esc(new Date(e.t).toLocaleTimeString()) + '</span> · <strong>' + esc(e.type) + '</strong>' + (e.detail ? ' <span class="muted small">' + esc(e.detail) + '</span>' : '') + '</li>';
      }).join('') + '</ol></section></div>';
  }

  Object.assign(A, { memorize: memorize, cardSections: cardSections });
  Object.assign(V, { concept: viewConcept, 'history-concepts': conceptHistory, 'history-concept': conceptDetail });
})();
