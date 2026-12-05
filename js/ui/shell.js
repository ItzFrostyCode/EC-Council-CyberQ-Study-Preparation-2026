/**
 * CyberQ Study Preparation 2026 — Persistent application shell: navigation drawer, music button, exam timer chip and global auto-submit watchdog.
 */
(function () {
  'use strict';
  var D = window.CQData, S = window.CQStore, C = window.CQ = window.CQ || {}, M = window.CQMusic;
  var A = window.CQApp = window.CQApp || {}, V = window.CQViews = window.CQViews || {};
  function go(h) { return A.go(h); }
  function render() { return A.render(); }
  var esc = function (s) { return C.esc(s); };
  var root = A.root, viewTimers = A.viewTimers, viewCleanups = A.viewCleanups;
  function each(sel, fn) { Array.prototype.forEach.call(root.querySelectorAll(sel), fn); }
  function byId(id) { return document.getElementById(id); }
  function route() { return A.route(); }
  // Cross-module helpers (resolved at call time, so load order only matters for top-level code)
  function exam() { return A.exam.apply(this, arguments); }
  function result() { return A.result.apply(this, arguments); }
  function settings() { return A.settings.apply(this, arguments); }
  function toast() { return A.toast.apply(this, arguments); }
  var lastInteraction = Date.now();
  function lastInteractionAt() { return lastInteraction; }
  // ============================================================ shell bits
  var menuBtn = document.getElementById('menuBtn'), mobileNav = document.getElementById('mobileNav'), backdrop = document.getElementById('drawerBackdrop');
  function openMenu() { mobileNav.hidden = false; backdrop.hidden = false; document.documentElement.classList.add('nav-open'); menuBtn.setAttribute('aria-expanded', 'true'); var f = mobileNav.querySelector('a'); if (f) f.focus(); }
  function closeMenu() { mobileNav.hidden = true; backdrop.hidden = true; document.documentElement.classList.remove('nav-open'); menuBtn.setAttribute('aria-expanded', 'false'); }
  menuBtn.onclick = function () { if (mobileNav.hidden) openMenu(); else closeMenu(); };
  document.getElementById('menuClose').onclick = closeMenu;
  backdrop.onclick = closeMenu;
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !mobileNav.hidden) { closeMenu(); menuBtn.focus(); } });
  // Drawer is mobile/tablet only: if the window grows to the desktop layout while it is open, close it (releases the scroll lock)
  var desktopMq = window.matchMedia('(min-width: 1024px)');
  var onMq = function (e) { if (e.matches && !mobileNav.hidden) closeMenu(); };
  if (desktopMq.addEventListener) desktopMq.addEventListener('change', onMq); else if (desktopMq.addListener) desktopMq.addListener(onMq);

  // Light / dark mode (header, reviewer toolbar and exam toolbar share this handler)
  document.addEventListener('click', function (e) {
    if (!e.target.closest || !e.target.closest('[data-theme-toggle]')) return;
    var next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    document.querySelector('meta[name="theme-color"]').content = next === 'light' ? '#F8F9FA' : '#0B1118';
    document.querySelector('meta[name="color-scheme"]').content = next;
    try { localStorage.setItem('cyberq_theme_pref', next); } catch (err) {}
  });

  // Music button (persistent, shell-level)
  var ICON_ON = '<svg viewBox="0 0 24 24" width="20" height="20"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  var ICON_OFF = '<svg viewBox="0 0 24 24" width="20" height="20"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16.5 9.5l5 5M21.5 9.5l-5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  var musicBtn = document.getElementById('musicBtn');
  M.onChange(function (st) {
    var playing = st.status === 'playing';
    musicBtn.setAttribute('data-status', st.status);
    musicBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
    document.getElementById('musicIcon').innerHTML = playing || st.status === 'loading' ? ICON_ON : ICON_OFF;
    var label = { off: 'Music off', loading: 'Loading…', playing: 'Music on', blocked: 'Press to play', error: 'Music error', unsupported: 'Unsupported' }[st.status] || 'Music';
    document.getElementById('musicLabel').textContent = label;
    var aria = { off: 'Background music is off. Press to play.', loading: 'Background music is loading.', playing: 'Background music is playing. Press to mute.',
      blocked: 'Background music is enabled but the browser blocked playback. Press to start it.', error: 'Background music failed to load. Press to retry.', unsupported: 'This browser cannot play the background music file.' }[st.status];
    musicBtn.setAttribute('aria-label', aria || 'Background music');
    musicBtn.title = st.error || aria || '';
    if (route().name === 'settings' && window.CQApp.onMusicChange) window.CQApp.onMusicChange();
  });
  musicBtn.onclick = function () {
    var before = M.state.status;
    M.toggle().then(function (ok) {
      var st = M.state;
      if (!ok && (st.status === 'error' || st.status === 'unsupported')) {
        toast(st.error + ' Your music preference has been kept.', 'error', st.status === 'error' ? { label: 'Retry', fn: function () { M.retry(); } } : null);
      } else if (!ok && st.status === 'blocked' && before !== 'blocked') {
        toast(st.error, 'warn');
      }
    });
  };

  // Header exam chip + global auto-submit watchdog (runs on every screen)
  var examChip = document.getElementById('examChip'), examChipTime = document.getElementById('examChipTime');
  function updateExamChip() {
    var e = C.getActiveExam();
    if (!e) { examChip.hidden = true; return; }
    if (route().name !== 'exam') e = C.recoverExam(e);
    var auto = C.checkAutoSubmit(e);
    if (auto) { onAutoSubmitted(auto); return; }
    examChip.hidden = route().name === 'exam';
    var rem = C.examRemaining(e);
    examChipTime.textContent = e.timer.pausedAt ? 'Paused' : C.hms(rem === null ? C.examElapsed(e) : rem);
    examChip.className = 'exam-chip ' + A.timerState(rem);
  }
  function onAutoSubmitted(e) {
    examChip.hidden = true;
    toast('Time is up. Your examination was submitted automatically.', 'warn');
    go('#/exam/result/' + encodeURIComponent(e.id));
  }
  setInterval(updateExamChip, 1000);

  ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(function (ev) {
    window.addEventListener(ev, function () { lastInteraction = Date.now(); }, { passive: true });
  });
  // Cross-tab safety: if another tab submits/starts an exam, re-render.
  window.addEventListener('storage', function (e) {
    if (e.key === S.rawKey('active') || e.key === S.rawKey('exams')) { if (route().name === 'exam' || route().name === 'exam-setup') render(); else updateExamChip(); }
  });

  Object.assign(A, { closeMenu: closeMenu, lastInteractionAt: lastInteractionAt, onAutoSubmitted: onAutoSubmitted, openMenu: openMenu, updateExamChip: updateExamChip });
})();
