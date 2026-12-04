/**
 * CyberQ Study Preparation 2026 — Formatting and escaping helpers shared by every layer (pure functions, no state).
 */
(function () {
  'use strict';
  var D = window.CQData, S = window.CQStore, C = window.CQ = window.CQ || {}, M = window.CQMusic;
  var A = window.CQApp = window.CQApp || {}, V = window.CQViews = window.CQViews || {};
  // ------------------------------------------------------------ formatting
  function esc(s) {
    return String(s === null || s === undefined ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function pad2(n) { return String(n).padStart(2, '0'); }
  function hms(ms) {
    ms = Math.max(0, Math.floor(ms / 1000));
    return pad2(Math.floor(ms / 3600)) + ':' + pad2(Math.floor((ms % 3600) / 60)) + ':' + pad2(ms % 60);
  }
  function humanDuration(ms) {
    if (ms === null || ms === undefined || isNaN(ms)) return '—';
    var s = Math.round(ms / 1000);
    if (s < 60) return s + ' second' + (s === 1 ? '' : 's');
    var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
    var parts = [];
    if (h) parts.push(h + ' hour' + (h === 1 ? '' : 's'));
    if (m) parts.push(m + ' minute' + (m === 1 ? '' : 's'));
    if (!h && sec) parts.push(sec + ' second' + (sec === 1 ? '' : 's'));
    return parts.join(' and ');
  }
  // Absolute timestamps (ms since epoch) are stored; display uses the device's locale/timezone.
  function fmtDate(ts) { return ts ? new Date(ts).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }) : '—'; }
  function fmtTime(ts) { return ts ? new Date(ts).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' }) : '—'; }
  function fmtDateTime(ts) { return ts ? fmtDate(ts) + ', ' + fmtTime(ts) : '—'; }
  function timeZoneName() {
    try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { return ''; }
  }
  function pct(n, d) { return d ? Math.round((n / d) * 1000) / 10 : 0; }

  // ------------------------------------------------- dataset text cleanup
  // Display-only clean-up of the GitHub bank text (the data file itself is never changed):
  // drops decorative emoji and stray model tokens such as "<ctrl42>", and turns LaTeX money/maths
  // ("$SLE \times ARO = \$400,000$") into plain text.
  var EMOJI_RE = /[\u2600-\u27BF\uFE0F\u200D]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|\uD83E[\uDD00-\uDFFF]/g;
  function cleanText(t) {
    t = String(t === null || t === undefined ? '' : t).replace(EMOJI_RE, '').replace(/<ctrl\d+>/gi, '');
    t = t.split('\n').map(function (ln) { // per line, so a plain "$400,000" on another line keeps its dollar sign
      if (!/\\times|\\ |\\\$/.test(ln)) return ln;
      return ln.replace(/\\\$/g, '\u0000').replace(/\\times/g, '×').replace(/\\ /g, ' ').replace(/\$/g, '').replace(/\u0000/g, '$');
    }).join('\n');
    return t.replace(/[ \t]{2,}/g, ' ');
  }
  // The dataset's refutations say "**Option B is incorrect** because X". Those option letters belong to the
  // original source, not to anything shown here, so only the reason is kept: "X." (first letter capitalised).
  function plainRefutation(t) {
    return t.replace(/\*\*Option [A-Z] is incorrect\*\*\s+because\s+(\S)/g, function (m, c) { return c.toUpperCase(); });
  }
  var OTHER_ANSWERS_HEADING = 'Why the other answers are wrong';

  // Minimal, safe Markdown for the GitHub explanation field (clean, escape, then format).
  function md(text) {
    var lines = esc(plainRefutation(cleanText(text))).split(/\r?\n/);
    var html = '', inList = false;
    function inline(s) {
      return s.replace(/`([^`]+)`/g, '<code>$1</code>')
        .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
        .replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>');
    }
    lines.forEach(function (ln) {
      var t = ln.trim();
      var ul = t.match(/^[-*]\s+(.*)$/), ol = !ul && t.match(/^\d+\.\s+(.*)$/), li = ul || ol, type = ul ? 'ul' : 'ol';
      if (li) {
        if (inList && inList !== type) { html += '</' + inList + '>'; inList = false; }
        if (!inList) { html += '<' + type + '>'; inList = type; }
        html += '<li>' + inline(li[1]) + '</li>'; return;
      }
      if (inList) { html += '</' + inList + '>'; inList = false; }
      if (!t) return;
      if (/^-{3,}$/.test(t)) return;
      var h = t.match(/^#{1,6}\s+(.*)$/);
      if (h) {
        var label = /distractor analysis/i.test(h[1]) ? OTHER_ANSWERS_HEADING : h[1].replace(/:\s*$/, '').trim();
        if (label) html += '<p class="md-h">' + inline(label) + '</p>';
        return;
      }
      html += '<p>' + inline(t.replace(/\s*-{3,}$/, '')) + '</p>';
    });
    if (inList) html += '</' + inList + '>';
    return html;
  }
  // Inline-only formatting (`code`, **bold**) for one-line fields such as a question or an answer.
  function mdInline(text) {
    return esc(cleanText(text)).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  }
  // Splits a GitHub explanation into the explanation itself and the "other answers" notes.
  function splitExplanation(text) {
    var t = String(text || ''), idx = t.search(/\n#{2,4}\s*[^\n]*Distractor Analysis/i);
    return idx === -1 ? { main: t, others: '' } : { main: t.slice(0, idx), others: t.slice(idx) };
  }

  function uniq(a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); }
  Object.assign(C, { esc: esc, fmtDate: fmtDate, fmtDateTime: fmtDateTime, fmtTime: fmtTime, hms: hms, humanDuration: humanDuration, md: md, mdInline: mdInline, cleanText: cleanText, splitExplanation: splitExplanation, OTHER_ANSWERS_HEADING: OTHER_ANSWERS_HEADING, pad2: pad2, pct: pct, timeZoneName: timeZoneName, uniq: uniq });
})();
