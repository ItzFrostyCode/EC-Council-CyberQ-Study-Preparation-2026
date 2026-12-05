/**
 * CyberQ Study Preparation 2026 — Settings view: music, reviewer and exam defaults, data export and source overview.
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
  // ========================================================== SETTINGS
  function settings() {
    document.title = 'Settings · CyberQ Study Preparation 2026';
    var prefs = S.get('prefs');
    var h = '<div class="page narrow"><div class="page-head"><div><p class="eyebrow">Settings</p><h1 class="page-title">Preferences &amp; data</h1></div></div>';
    h += '<section class="panel"><h2 class="section-title">Background music</h2><div id="musicPanel"></div></section>';
    h += '<section class="panel"><h2 class="section-title">Reviewer</h2><label class="switch"><input type="checkbox" id="stHide"' + (prefs.reviewer.hideAnswers ? ' checked' : '') + '> <span>Hide answers in the reviewer (tap to reveal)</span></label></section>';
    h += '<section class="panel"><h2 class="section-title">Exam defaults</h2><p class="muted small">Used to pre-fill the exam settings screen: ' + prefs.exam.count + ' questions · ' +
      (prefs.exam.mode === 'countdown' ? prefs.exam.minutes + '-minute countdown' : 'elapsed timer') + ' · questions ' + (prefs.exam.randomizeQuestions ? 'randomized' : 'in order') + ' · choices ' + (prefs.exam.randomizeChoices ? 'randomized' : 'fixed') + '. They update whenever you start an exam.</p></section>';
    h += '<section class="panel"><h2 class="section-title">Your data</h2><p class="muted small">Progress, review sessions and exam attempts are stored in this browser only (localStorage), separately from the question datasets.</p>' +
      '<dl class="summary-dl compact"><div><dt>Storage</dt><dd>' + (S.available ? 'Available' : 'Unavailable — data lasts only for this tab') + '</dd></div>' +
      '<div><dt>Used by this app</dt><dd>' + (S.usageBytes() / 1024).toFixed(1) + ' KB</dd></div>' +
      '<div><dt>Review sessions</dt><dd>' + S.get('reviews').length + '</dd></div><div><dt>Exam attempts</dt><dd>' + S.get('exams').length + '</dd></div>' +
      '<div><dt>Time zone</dt><dd>' + esc(C.timeZoneName()) + '</dd></div></dl>' +
      '<div class="btn-row"><button type="button" class="btn btn-ghost" id="stExport">Export my data (JSON)</button></div></section>';
    h += '<section class="panel"><h2 class="section-title">Question sources</h2><div class="table-wrap"><table class="data-table"><thead><tr><th>Source</th><th>Questions</th><th>Exam-eligible</th><th>Numbers</th><th>Categories</th></tr></thead><tbody>' +
      D.ORDER.map(function (sid) { var s = D.sources[sid]; return '<tr><td>' + esc(s.title) + '</td><td>' + s.count + '</td><td>' + s.eligible + '</td><td>' + s.numbers.length + '</td><td>' + s.categoryCount + '</td></tr>'; }).join('') +
      '</tbody></table></div>' + (D.errors.length ? '<div class="notice notice-error">' + D.errors.map(esc).join('<br>') + '</div>' : '') +
      '<p class="muted small">See source-inventory.md and coverage-audit.md in the project folder for extraction details and known source discrepancies.</p></section>';
    root.innerHTML = h + '</div>';
    drawMusic();
    A.onMusicChange = drawMusic;
    byId('stHide').onchange = function () { var p = S.get('prefs'); p.reviewer.hideAnswers = this.checked; S.set('prefs', p); A.toast('Saved.', 'info'); };
    byId('stExport').onclick = function () {
      try {
        var blob = new Blob([JSON.stringify(S.exportAll(), null, 2)], { type: 'application/json' });
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'cyberq-study-data-' + new Date().toISOString().slice(0, 10) + '.json';
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
      } catch (err) { A.toast('Export failed: ' + err.message, 'error'); }
    };
  }
  function drawMusic() {
    var el = byId('musicPanel');
    if (!el) return;
    var st = M.state;
    var label = { off: 'Off', loading: 'Loading…', playing: 'Playing', blocked: 'Blocked by the browser — press Play to start', error: 'Error', unsupported: 'Not supported in this browser' }[st.status];
    el.innerHTML = '<p>Status: <strong class="music-status st-' + st.status + '">' + esc(label) + '</strong></p>' + (st.error ? '<p class="muted small">' + esc(st.error) + '</p>' : '') +
      '<p class="muted small">Track: “Minecraft BG Music.m4a” from the project folder, looped. The speaker button in the header controls it on every screen; your choice is remembered.</p>' +
      '<div class="field-row"><label for="stVol">Volume</label><input type="range" id="stVol" min="0" max="100" step="5" value="' + Math.round(st.volume * 100) + '"><span id="stVolVal" class="num">' + Math.round(st.volume * 100) + '%</span></div>' +
      '<div class="btn-row"><button type="button" class="btn btn-primary" id="stMusic"' + (st.status === 'unsupported' ? ' disabled' : '') + '>' + (st.status === 'playing' || st.status === 'loading' ? 'Pause music' : 'Play music') + '</button>' +
      (st.status === 'error' ? '<button type="button" class="btn btn-ghost" id="stRetry">Retry</button>' : '') + '</div>';
    byId('stVol').oninput = function () { byId('stVolVal').textContent = this.value + '%'; };
    byId('stVol').onchange = function () { M.setVolume(this.value / 100); };
    byId('stMusic').onclick = function () { document.getElementById('musicBtn').click(); };
    var rt = byId('stRetry'); if (rt) rt.onclick = function () { M.retry(); };
  }

  Object.assign(A, { drawMusic: drawMusic, settings: settings });
  Object.assign(V, { 'settings': settings });
})();
