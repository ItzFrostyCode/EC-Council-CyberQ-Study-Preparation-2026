/**
 * CyberQ Study Preparation 2026 — persistence layer (localStorage).
 *
 * - User activity is stored separately from the static question datasets.
 * - Keys are namespaced "cyberq.v2.*"; the existing "cyberq_theme_pref" key
 *   from the original app is left untouched.
 * - Every read is validated. A corrupted value is backed up under
 *   "cyberq.corrupt.<key>.<timestamp>" before that key alone is reset — other
 *   data is never cleared.
 * - Every write reports failure (quota exceeded / storage unavailable) through
 *   CQStore.onError so the UI can warn the user instead of failing silently.
 */
(function () {
  'use strict';

  var PREFIX = 'cyberq.v2.';
  var SCHEMA_KEY = 'cyberq.schema';
  var SCHEMA_VERSION = 2;
  var available = true;
  var memory = {}; // fallback when localStorage is unavailable (session only)
  var errorHandler = function () {};
  var warnings = [];

  try {
    var probe = '__cyberq_probe__';
    window.localStorage.setItem(probe, '1');
    window.localStorage.removeItem(probe);
  } catch (e) {
    available = false;
    warnings.push('Browser storage is unavailable (' + (e && e.name ? e.name : 'error') + '). Progress will only be kept until this tab is closed.');
  }

  function rawGet(k) {
    if (!available) return Object.prototype.hasOwnProperty.call(memory, k) ? memory[k] : null;
    try { return window.localStorage.getItem(k); } catch (e) { return null; }
  }
  function rawSet(k, v) {
    if (!available) { memory[k] = v; return true; }
    try { window.localStorage.setItem(k, v); return true; } catch (e) {
      errorHandler('Could not save your data (' + (e && e.name === 'QuotaExceededError' ? 'storage is full' : (e && e.message) || 'write failed') + '). Your latest changes may not persist after a refresh.');
      return false;
    }
  }

  var DEFAULTS = {
    prefs: function () { return { music: { enabled: false, volume: 0.35 }, reviewer: { hideAnswers: false, showOtherChoices: false, showHints: true, order: 'original' }, exam: { mode: 'countdown', minutes: 30, count: 20, randomizeQuestions: true, randomizeChoices: true } }; },
    selection: function () { return null; },
    progress: function () { return {}; },
    reviews: function () { return []; },
    exams: function () { return []; },
    concepts: function () { return []; },
    conceptPending: function () { return null; },
    active: function () { return { reviewId: null, examId: null }; },
    pending: function () { return null; }
  };
  var VALIDATORS = {
    prefs: function (v) { return v && typeof v === 'object' && !Array.isArray(v); },
    selection: function (v) { return v === null || (typeof v === 'object' && Array.isArray(v.sources)); },
    progress: function (v) { return v && typeof v === 'object' && !Array.isArray(v); },
    reviews: Array.isArray,
    exams: Array.isArray,
    concepts: Array.isArray,
    conceptPending: function (v) { return v === null || typeof v === 'object'; },
    active: function (v) { return v && typeof v === 'object'; },
    pending: function (v) { return v === null || typeof v === 'object'; }
  };

  function get(key) {
    var raw = rawGet(PREFIX + key);
    if (raw === null || raw === undefined) return DEFAULTS[key] ? DEFAULTS[key]() : null;
    try {
      var v = JSON.parse(raw);
      if (VALIDATORS[key] && !VALIDATORS[key](v)) throw new Error('invalid shape');
      if (key === 'prefs') v = mergePrefs(v);
      return v;
    } catch (e) {
      var backup = 'cyberq.corrupt.' + key + '.' + Date.now();
      rawSet(backup, raw);
      rawSet(PREFIX + key, JSON.stringify(DEFAULTS[key] ? DEFAULTS[key]() : null));
      warnings.push('Stored "' + key + '" data was unreadable and has been reset. The original value was backed up as "' + backup + '".');
      return DEFAULTS[key] ? DEFAULTS[key]() : null;
    }
  }
  function set(key, value) { return rawSet(PREFIX + key, JSON.stringify(value)); }

  function mergePrefs(v) {
    var d = DEFAULTS.prefs();
    var out = Object.assign({}, d, v);
    out.music = Object.assign({}, d.music, v.music || {});
    out.reviewer = Object.assign({}, d.reviewer, v.reviewer || {});
    out.exam = Object.assign({}, d.exam, v.exam || {});
    return out;
  }

  // ------------------------------------------------------------ migration
  (function migrate() {
    var current = parseInt(rawGet(SCHEMA_KEY), 10);
    if (current === SCHEMA_VERSION) return;
    // Schema 1 = original application (theme preference only). Nothing to convert;
    // the original "cyberq_theme_pref" key is preserved as-is.
    rawSet(SCHEMA_KEY, String(SCHEMA_VERSION));
  })();

  // Update helpers for collections of sessions (by id)
  function upsert(key, record) {
    var list = get(key);
    var idx = -1;
    for (var i = 0; i < list.length; i++) if (list[i].id === record.id) { idx = i; break; }
    if (idx === -1) list.push(record); else list[idx] = record;
    set(key, list);
    return record;
  }
  function findById(key, id) {
    var list = get(key);
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  function uid(prefix) {
    var rnd = '';
    try {
      var a = new Uint32Array(2); window.crypto.getRandomValues(a);
      rnd = a[0].toString(36) + a[1].toString(36);
    } catch (e) { rnd = Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2); }
    return prefix + '-' + Date.now().toString(36) + '-' + rnd.slice(0, 8);
  }

  function exportAll() {
    var out = { exported_at: new Date().toISOString(), schema: SCHEMA_VERSION };
    Object.keys(DEFAULTS).forEach(function (k) { out[k] = get(k); });
    return out;
  }

  function usageBytes() {
    if (!available) return 0;
    var n = 0;
    try {
      for (var i = 0; i < window.localStorage.length; i++) {
        var k = window.localStorage.key(i);
        if (k && k.indexOf('cyberq') === 0) n += k.length + (window.localStorage.getItem(k) || '').length;
      }
    } catch (e) { /* ignore */ }
    return n * 2;
  }

  window.CQStore = {
    available: available,
    warnings: warnings,
    get: get,
    set: set,
    upsert: upsert,
    findById: findById,
    uid: uid,
    exportAll: exportAll,
    usageBytes: usageBytes,
    onError: function (fn) { errorHandler = fn; },
    rawKey: function (k) { return PREFIX + k; }
  };
})();
