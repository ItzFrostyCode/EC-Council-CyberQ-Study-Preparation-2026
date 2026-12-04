/**
 * CyberQ Study Preparation 2026 — Shared UI building blocks: toasts, modal dialog, badges, stat tiles, progress bars and question/answer renderers.
 */
(function () {
  'use strict';
  var D = window.CQData, S = window.CQStore, C = window.CQ = window.CQ || {}, M = window.CQMusic;
  var A = window.CQApp = window.CQApp || {}, V = window.CQViews = window.CQViews || {};
  var esc = function (s) { return C.esc(s); };
  function each(sel, fn) { Array.prototype.forEach.call(root.querySelectorAll(sel), fn); }
  // Cross-module helpers (resolved at call time, so load order only matters for top-level code)
  function esc() { return C.esc.apply(this, arguments); }
  var root = document.getElementById('viewRoot');
  var LETTERS = 'ABCDEFGH';
  var TIMER_WARN_MS = 5 * 60000, TIMER_CRITICAL_MS = 60000;
  // Countdown display state: '' (normal) | 'warn' (<= 5 min) | 'crit' (<= 1 min). Elapsed mode (null) is always normal.
  function timerState(remainingMs) { return remainingMs === null || remainingMs === undefined ? '' : remainingMs <= TIMER_CRITICAL_MS ? 'crit' : remainingMs <= TIMER_WARN_MS ? 'warn' : ''; }
  var viewTimers = [];   // intervals owned by the current view (mutated in place)
  var viewCleanups = []; // listeners owned by the current view (run on navigation)
  // ================================================================ UI kit
  function toast(msg, kind, action) {
    var el = document.createElement('div');
    el.className = 'toast toast-' + (kind || 'info');
    el.innerHTML = '<span class="toast-msg">' + esc(msg) + '</span>' +
      (action ? '<button type="button" class="btn btn-sm btn-ghost">' + esc(action.label) + '</button>' : '') +
      '<button type="button" class="toast-x" aria-label="Dismiss">✕</button>';
    var timer = setTimeout(remove, kind === 'error' ? 9000 : 5000);
    function remove() { clearTimeout(timer); if (el.parentNode) el.parentNode.removeChild(el); }
    el.querySelector('.toast-x').onclick = remove;
    if (action) el.querySelector('.btn').onclick = function () { remove(); action.fn(); };
    document.getElementById('toastRoot').appendChild(el);
  }
  S.onError(function (msg) { toast(msg, 'error'); });

  function modal(opts) {
    var host = document.getElementById('modalRoot');
    var prevFocus = document.activeElement;
    host.innerHTML = '<div class="modal-backdrop"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">' +
      '<h2 class="modal-title" id="modalTitle">' + esc(opts.title) + '</h2>' +
      '<div class="modal-body">' + opts.html + '</div>' +
      '<div class="modal-actions">' + opts.actions.map(function (a, i) {
        return '<button type="button" class="btn ' + (a.cls || 'btn-ghost') + '" data-i="' + i + '">' + esc(a.label) + '</button>';
      }).join('') + '</div></div></div>';
    var btns = host.querySelectorAll('.modal-actions .btn');
    function close() { host.innerHTML = ''; document.removeEventListener('keydown', onKey); if (prevFocus && prevFocus.focus) prevFocus.focus(); }
    function onKey(e) {
      if (e.key === 'Escape' && opts.dismissible !== false) close();
      if (e.key === 'Tab') { // simple focus trap
        var f = host.querySelectorAll('button, [href], input, select, textarea');
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    }
    Array.prototype.forEach.call(btns, function (b) {
      b.onclick = function () { var a = opts.actions[+b.getAttribute('data-i')]; close(); if (a.fn) a.fn(); };
    });
    document.addEventListener('keydown', onKey);
    (btns[btns.length - 1] || host).focus();
    return close;
  }

  function sourceBadge(sid) {
    var s = D.sources[sid];
    return '<span class="src-badge src-' + sid + '" title="' + esc(s.title) + '">' + esc(s.short) + '</span>';
  }
  function statTile(label, value, sub) {
    return '<div class="stat-tile"><div class="stat-value">' + value + '</div><div class="stat-label">' + esc(label) + '</div>' + (sub ? '<div class="stat-sub">' + sub + '</div>' : '') + '</div>';
  }
  function bar(p, cls) { return '<div class="bar ' + (cls || '') + '" role="img" aria-label="' + p + '%"><span style="width:' + Math.min(100, Math.max(0, p)) + '%"></span></div>'; }
  function numberLabel(groupKey) {
    var p = groupKey.split('::');
    return D.numberLabel(p[0], p[1]);
  }
  function catName(categoryKey) { return categoryKey.split('::').slice(2).join('::'); }
  function accuracyCell(a) { return a.answered ? a.accuracy + '%' : '—'; }


  function questionHtml(q) {
    var h = '';
    if (q.question_parts && q.question_parts.length > 1) {
      h += q.question_parts.map(function (p, i) { return '<p class="question-text' + (i < q.question_parts.length - 1 ? ' scenario' : '') + '">' + esc(p) + '</p>'; }).join('');
    } else h += '<p class="question-text">' + esc(q.question) + '</p>';
    if (q.question_quote) h += '<blockquote class="question-quote">“' + esc(q.question_quote) + '”</blockquote>';
    return h;
  }
  function answerHtml(q, withExplanation) {
    var h = '<div class="answer-block"><span class="answer-label">Answer</span>';
    if (q.answer_list) h += '<ol class="answer-list">' + q.answer_list.map(function (a) { return '<li><strong>' + esc(a) + '</strong></li>'; }).join('') + '</ol>';
    else h += '<p class="answer-text"><strong>' + esc(q.answer) + '</strong></p>';
    h += '</div>';
    if (withExplanation) h += explanationHtml(q);
    return h;
  }
  // The dataset's notes on wrong answers (its own original options, which can differ from the choices shown here).
  function otherAnswersHtml(text) {
    var body = C.md(text).replace(/^<p class="md-h">[^<]*<\/p>/, '');
    return body ? '<details class="explain-extra"><summary>' + C.OTHER_ANSWERS_HEADING + '</summary><p class="muted small">Based on the source’s original answer options.</p>' + body + '</details>' : '';
  }
  // Older saved exams still carry the former filler sentence; treat it as empty.
  function explanationText(q) { return q.explanation && q.explanation !== D.NO_EXPLANATION ? q.explanation : ''; }
  function noteBody(note) {
    return esc(note.text);
  }
  // Definition of the wrong choice the user picked.
  function choiceNoteHtml(snap, choiceId, letter) {
    var text = choiceText(snap, choiceId);
    var note = D.choiceNote(snap.source_id, text);
    return note ? '<div class="choice-note">' + (letter ? '<p><strong>' + esc(letter + '. ' + text) + '</strong></p>' : '') + '<p>' + noteBody(note) + '</p></div>' : '';
  }
  function noteList(sourceId, items) {
    var h = items.map(function (it) {
      var note = D.choiceNote(sourceId, it.text);
      return note ? '<li><strong>' + esc((it.letter ? it.letter + '. ' : '') + it.text) + '</strong><br>' + noteBody(note) + '</li>' : '';
    }).join('');
    return h ? '<div class="choice-note"><p class="choice-note-title"><strong>Other options are incorrect?</strong></p><ul class="choice-notes">' + h + '</ul></div>' : '';
  }
  // Exam views: every wrong choice except the picked one, which is defined above it.
  function otherNotesHtml(q, pickedId) {
    var snap = q.snap;
    return noteList(snap.source_id, q.order.filter(function (id) { return id !== snap.correct_choice_id && id !== pickedId; })
      .map(function (id) { return { letter: letterOf(q, id), text: choiceText(snap, id) }; }));
  }
  // Reviewer Mode has no picked choice, so every wrong choice is defined.
  function otherChoicesHtml(q) {
    return noteList(q.source_id, (q.choices || []).filter(function (c) { return c.id !== q.correct_choice_id; }));
  }
  function explanationHtml(q) {
    var text = explanationText(q);
    var others = otherChoicesHtml(q);
    var h = '<details class="explain" open><summary>' + (text || others ? 'Explanation' : 'Details') + '</summary><div class="explain-body">';
    if (text) h += q.source_id === 'cyberq_github' ? C.md(text) : '<p>' + esc(text) + '</p>';
    h += others;
    if (q.explanation_basis) h += '<p class="muted small">' + esc(q.explanation_basis) + '</p>';
    if (q.source_note) h += '<p class="muted small">Source note: ' + esc(q.source_note) + '</p>';
    if (q.verify_note) h += '<p class="notice notice-warn small">' + esc(q.verify_note) + '</p>';
    if (q.explanation_extra) h += otherAnswersHtml(q.explanation_extra);
    h += '</div></details>';
    return h;
  }

  function reviewSummaryHtml(r) {
    var s = r.summary || C.reviewStats(r);
    return '<dl class="summary-dl">' +
      '<div><dt>Review started</dt><dd>' + esc(C.fmtDateTime(r.startedAt)) + '</dd></div>' +
      '<div><dt>Review ended</dt><dd>' + esc(r.endedAt ? C.fmtDateTime(r.endedAt) : 'In progress') + '</dd></div>' +
      '<div><dt>Active study time</dt><dd>' + esc(C.humanDuration(r.activeMs)) + '</dd></div>' +
      '<div><dt>Elapsed (start → end)</dt><dd>' + esc(r.endedAt ? C.humanDuration(r.endedAt - r.startedAt) : '—') + '</dd></div>' +
      '<div><dt>Questions reviewed</dt><dd>' + s.reviewed + ' of ' + s.total + ' <span class="muted small">(' + s.viewed + ' viewed)</span></dd></div>' +
      '<div><dt>Categories reviewed</dt><dd>' + s.categoriesCompleted + ' completed · ' + s.categoriesVisited + ' visited of ' + s.categories + '</dd></div>' +
      '<div><dt>Numbers reviewed</dt><dd>' + s.numbersCompleted + ' completed · ' + s.numbersVisited + ' visited of ' + s.numbers + '</dd></div>' +
      '<div><dt>Mastered / Difficult</dt><dd>' + s.mastered + ' / ' + s.difficult + '</dd></div>' +
      (r.interruptions && r.interruptions.length ? '<div><dt>Interruptions</dt><dd>' + r.interruptions.length + '</dd></div>' : '') +
      '</dl><p class="muted small">Active study time counts only while the reviewer is open, visible and in use (idle periods over 5 minutes are not counted). Time zone: ' + esc(r.tz || C.timeZoneName()) + '.</p>';
  }
  function reviewSummaryModal(r, label, after) {
    modal({ title: 'Review session summary', html: reviewSummaryHtml(r), actions: [{ label: label, cls: 'btn-primary', fn: after }], dismissible: false });
  }

  // expose for part 2
  function byId(id) { return document.getElementById(id); }

  function snapDesc(snap) {
    if (!snap) return '—';
    var d = snap.description || {};
    if (snap.custom) return d.label || snap.label || 'Custom set';
    var parts = [];
    if (d.sources && d.sources.length) parts.push(d.sources.join(' + '));
    if (d.terms && d.terms.length && d.terms.length < D.TERMS.length) parts.push(d.terms.join(', '));
    if (d.numbers) parts.push(d.numbers.length + ' number' + (d.numbers.length === 1 ? '' : 's'));
    if (d.categories) parts.push(d.categories.length + ' categor' + (d.categories.length === 1 ? 'y' : 'ies'));
    return parts.join(' · ') || '—';
  }
  function scopeDetails(snap) {
    var d = (snap && snap.description) || {};
    if (snap && snap.custom) return '<p>' + esc(d.label || snap.label) + '</p>';
    return '<dl class="summary-dl compact">' +
      '<div><dt>Sources</dt><dd>' + esc((d.sources || []).join(', ') || '—') + '</dd></div>' +
      (d.terms && d.terms.length ? '<div><dt>Terms</dt><dd>' + esc(d.terms.join(', ')) + '</dd></div>' : '') +
      '<div><dt>Numbers</dt><dd>' + esc((d.numbers || []).join(', ') || '—') + '</dd></div>' +
      '<div><dt>Categories</dt><dd>' + (d.categories || []).length + ' <details class="inline-details"><summary>show</summary><ul class="plain-list">' +
      (d.categories || []).map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul></details></dd></div></dl>';
  }
  function groupLabel(gk) { var p = gk.split('::'); return (D.sources[p[0]] ? D.sources[p[0]].code : p[0]) + ' ' + p[1]; }
  function catLabel(ck) { var p = ck.split('::'); return (D.sources[p[0]] ? D.sources[p[0]].code : p[0]) + ' ' + p[1] + ' · ' + p.slice(2).join('::'); }
  function badgeFor(snap) {
    return A.sourceBadge(snap.source_id) + '<span class="tag">' + esc(D.numberLabel(snap.source_id, snap.source_number)) + '</span><span class="tag tag-cat" title="' + esc(snap.category) + '">' + esc(snap.category) + '</span>' + (String(snap.id).indexOf('cqpdfx-') === 0 ? '<span class="tag">Extended</span>' : '') + (snap.term ? '<span class="term-chip">' + esc(snap.term) + '</span>' : '');
  }
  function questionHtml(snap) {
    var h = '';
    if (snap.question_parts && snap.question_parts.length > 1) h += snap.question_parts.map(function (p, i, arr) { return '<p class="question-text' + (i < arr.length - 1 ? ' scenario' : '') + '">' + esc(p) + '</p>'; }).join('');
    else h += '<p class="question-text">' + esc(snap.question) + '</p>';
    if (snap.question_quote) h += '<blockquote class="question-quote">“' + esc(snap.question_quote) + '”</blockquote>';
    return h;
  }
  function explanationBlock(snap, open) {
    var text = explanationText(snap);
    var body = !text ? '' : snap.source_id === 'cyberq_github' ? C.md(text) : '<p>' + esc(text) + '</p>';
    var extra = snap.explanation_extra ? otherAnswersHtml(snap.explanation_extra) : '';
    return '<details class="explain"' + (open && text ? ' open' : '') + '><summary>' + (text ? 'Explanation' : 'Details') + '</summary><div class="explain-body">' + body +
      (snap.choice_provenance ? '<p class="muted small">Choices: ' + esc(snap.choice_provenance) + '</p>' : '') +
      '<p class="muted small">' + esc(snap.source_reference || '') + '</p>' + extra + '</div></details>';
  }
  function choiceText(snap, choiceId) {
    for (var i = 0; i < snap.choices.length; i++) if (snap.choices[i].id === choiceId) return snap.choices[i].text;
    return '';
  }
  function letterOf(q, choiceId) { var i = q.order.indexOf(choiceId); return i === -1 ? '?' : LETTERS[i]; }

  Object.assign(A, { LETTERS: LETTERS, timerState: timerState, accuracyCell: accuracyCell, answerHtml: answerHtml, badgeFor: badgeFor, bar: bar, byId: byId, catLabel: catLabel, catName: catName, choiceText: choiceText, choiceNoteHtml: choiceNoteHtml, otherNotesHtml: otherNotesHtml, explanationBlock: explanationBlock, explanationHtml: explanationHtml, groupLabel: groupLabel, letterOf: letterOf, modal: modal, numberLabel: numberLabel, questionHtml: questionHtml, reviewSummaryHtml: reviewSummaryHtml, reviewSummaryModal: reviewSummaryModal, scopeDetails: scopeDetails, snapDesc: snapDesc, sourceBadge: sourceBadge, statTile: statTile, toast: toast, root: root, viewTimers: viewTimers, viewCleanups: viewCleanups });
})();
