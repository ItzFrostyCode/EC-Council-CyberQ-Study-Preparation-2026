/**
 * CyberQ Study Preparation 2026 — hash router.
 * Hash routes keep the app a single static page (no server rewrites needed on Vercel)
 * and keep the one <audio> element alive across every screen.
 * Views register themselves on window.CQViews; the router only maps URLs to them.
 */
(function () {
  'use strict';
  var A = window.CQApp, V = window.CQViews = window.CQViews || {};
  var root = A.root;
  var libraryView = document.getElementById('viewLibrary');
  var current = { name: '', params: [] };
  var TITLE = ' · CyberQ Study Preparation 2026';

  // route name -> nav item highlighted for it
  var NAV_FOR = { dashboard: 'dashboard', sources: 'sources', select: 'sources', review: 'review', 'exam-setup': 'exam', exam: 'exam',
    result: 'history-exams', 'history-reviews': 'history-reviews', 'history-exams': 'history-exams', 'history-review': 'history-reviews',
    weak: 'weak', settings: 'settings', library: 'library',
    concept: 'concept', prep: 'prep', 'sources-modules': 'sources', 'history-concepts': 'history-reviews', 'history-concept': 'history-reviews' };
  // [path pattern, route name] — first match wins; ':x' captures a parameter
  var ROUTES = [['', 'dashboard'], ['sources', 'sources'], ['sources/modules', 'sources-modules'], ['select/:id', 'select'], ['review', 'review'], ['exam/setup', 'exam-setup'],
    ['exam/result/:id', 'result'], ['exam', 'exam'], ['concept', 'concept'], ['prep', 'prep'], ['prep/:num', 'prep'], ['history/concepts', 'history-concepts'], ['history/concept/:id', 'history-concept'], ['history/exams', 'history-exams'], ['history/review/:id', 'history-review'],
    ['history/reviews', 'history-reviews'], ['history', 'history-reviews'], ['weak', 'weak'], ['settings', 'settings'], ['library', 'library']];

  function parseHash() {
    var parts = (location.hash || '#/').replace(/^#\/?/, '').split('/').filter(Boolean).map(function (p) {
      try { return decodeURIComponent(p); } catch (e) { return p; }
    });
    for (var i = 0; i < ROUTES.length; i++) {
      var pat = ROUTES[i][0] ? ROUTES[i][0].split('/') : [];
      if (pat.length !== parts.length) continue;
      var params = [], ok = pat.every(function (seg, j) { if (seg.charAt(0) === ':') { params.push(parts[j]); return true; } return seg === parts[j]; });
      if (ok) return { name: ROUTES[i][1], params: params };
    }
    return { name: 'notfound', params: [] };
  }

  function clearView() {
    A.viewTimers.forEach(clearInterval); A.viewTimers.length = 0;
    A.viewCleanups.forEach(function (fn) { try { fn(); } catch (e) { console.error(e); } }); A.viewCleanups.length = 0;
    document.onkeydown = null;
  }

  function highlightNav(name) {
    var key = NAV_FOR[name] || '';
    Array.prototype.forEach.call(document.querySelectorAll('[data-nav]'), function (a) {
      var on = a.getAttribute('data-nav') === key;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }

  // The original question library (app.js + reference-data.js) builds ~1,200 cards, so it is
  // loaded only the first time the Library is opened instead of on every page load.
  var libraryLoading = null;
  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src; s.onload = resolve; s.onerror = function () { reject(new Error('Could not load ' + src)); };
      document.body.appendChild(s);
    });
  }
  function ensureLibrary() {
    if (!libraryLoading) {
      libraryLoading = (window.CYBERQ_REFERENCE ? Promise.resolve() : loadScript('reference-data.js'))
        .then(function () { return loadScript('app.js'); })
        .catch(function (err) { libraryLoading = null; throw err; });
    }
    return libraryLoading;
  }
  function showLibrary() {
    document.title = 'Question Library' + TITLE;
    libraryView.setAttribute('aria-busy', 'true');
    ensureLibrary().then(function () { libraryView.removeAttribute('aria-busy'); }, function (err) {
      libraryView.removeAttribute('aria-busy');
      A.toast(err.message + '. Check your connection and open the Library again.', 'error');
    });
  }

  function notFound() {
    document.title = 'Not found' + TITLE;
    root.innerHTML = '<div class="page"><div class="empty-state"><h1 class="page-title">Page not found</h1><a class="btn btn-primary" href="#/">Back to Dashboard</a></div></div>';
  }

  function render() {
    clearView();
    current = parseHash();
    A.closeMenu();
    highlightNav(current.name);
    document.body.setAttribute('data-route', current.name);
    var isLib = current.name === 'library';
    libraryView.hidden = !isLib;
    root.hidden = isLib;
    if (!isLib) root.innerHTML = '';
    try {
      if (isLib) showLibrary();
      else (V[current.name] || notFound).apply(null, current.params);
    } catch (err) {
      console.error(err);
      root.hidden = false;
      root.innerHTML = '<div class="page"><div class="notice notice-error"><strong>Something went wrong while rendering this screen.</strong><br>' +
        A.esc(err.message) + '</div><a class="btn btn-primary" href="#/">Back to Dashboard</a></div>';
    }
    window.scrollTo(0, 0);
    A.updateExamChip();
  }
  function go(hash) { if (location.hash === hash) render(); else location.hash = hash; }
  var places = {};
  function keepPlace(key) {
    var y = places[key] || 0;
    A.viewCleanups.push(function () { places[key] = window.scrollY; });
    setTimeout(function () { if (y) window.scrollTo(0, y); }, 0); // after render() has scrolled to the top
  }

  Object.assign(A, { keepPlace: keepPlace, render: render, go: go, route: function () { return current; }, esc: window.CQ.esc });
  window.addEventListener('hashchange', render);
})();
