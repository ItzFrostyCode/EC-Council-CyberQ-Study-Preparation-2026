/**
 * CyberQ Study Preparation 2026 — Recognition cues: picks the most distinctive phrases of a question for the Reviewer's hints.
 * Automatic: a word scores higher the fewer questions use it. Phrases are exact substrings of the original wording,
 * never contain the answer's words, and a question with nothing distinctive stays unhighlighted. No data is changed.
 */
(function () {
  'use strict';
  var D = window.CQData, C = window.CQ = window.CQ || {};
  function set(words) { var o = Object.create(null); words.split(' ').forEach(function (w) { o[w] = true; }); return o; }
  // Grammar words and exam boilerplate: never a clue on their own.
  var STOP = set('a an the and or but if then than that this these those there here it its his her their them they he she we you your i ' +
    'is are was were be been being am do does did done has have had having can could will would shall should may might must ' +
    'of in on at by for from to into onto with without within about above below over under between through during after before while when where which who whom whose what why how ' +
    'as so such not no nor only also just very more most less least other another each every any all some both either neither own same ' +
    'one two three first second third following given mentioned scenario identify identified determine choose select name named called known term refers refer describes described ' +
    'technique techniques method methods type types kind form process attack attacks attacker attackers hacker hackers professional person employee user users victim victims ' +
    'organization organisation company system systems information data target targeted network computer device devices tool tools security ' +
    'use uses used using employ employs employed employing perform performs performed performing involve involves involved involving ' +
    'make makes made making allow allows allowed help helps helped provide provides provided order able ensure ensures certain various different specific ' +
    'example case way ways team member members job work works working create creates created creating get gets got gain gains gained obtain obtains obtained ' +
    'out up down off again further once new feature features described below transmitted');
  var JOIN = set('of the and to into with on in for a an by from');
  var WORD = /[A-Za-z0-9](?:[A-Za-z0-9'’\-\/]*[A-Za-z0-9])?/g;
  var freq = null, total = 0, cache = {};

  function textsOf(q) { var t = q.question_parts && q.question_parts.length > 1 ? q.question_parts.slice() : [q.question]; return t.filter(Boolean); }
  function stem(w) { return w.toLowerCase().replace(/['’]s$/, '').replace(/(ing|ed|es|s)$/, ''); }
  function buildFrequency() {
    freq = Object.create(null);
    Object.keys(D.byId).forEach(function (id) {
      var seen = Object.create(null); total++;
      (textsOf(D.byId[id]).join(' ').match(WORD) || []).forEach(function (w) { var k = stem(w); if (!seen[k]) { seen[k] = true; freq[k] = (freq[k] || 0) + 1; } });
    });
  }
  function cuesFor(q) {
    if (cache[q.id]) return cache[q.id];
    var picks = window.CYBERQ_CUES && window.CYBERQ_CUES[q.id];
    if (picks) return (cache[q.id] = picks);
    if (!freq) buildFrequency();
    var answer = Object.create(null);
    ([q.answer].concat(q.answer_list || []).join(' ').match(WORD) || []).forEach(function (w) { if (!STOP[w.toLowerCase()]) answer[stem(w)] = true; });
    var texts = textsOf(q), names = Object.create(null);
    // Scenario characters ("Jack, a professional hacker, ...") are not clues.
    texts.join(' ').replace(/(?:^|[.?!]\s+)([A-Z][a-z]+),\s+(?:a|an|the)\s/g, function (m, n) { names[n] = true; return m; });
    var found = [];
    texts.forEach(function (text) {
      var run = [], m, prevEnd = 0;
      function flush() {
        while (run.length && run[run.length - 1].weight === 0) run.pop();
        var content = run.filter(function (t) { return t.weight > 0; });
        if (content.length) {
          var sum = content.map(function (t) { return t.weight; }).sort(function (a, b) { return b - a; }).slice(0, 4).reduce(function (a, b) { return a + b; }, 0);
          if (content.length > 1 ? sum >= 7.5 : (content[0].weight >= 4.6 && content[0].len >= 5))
            found.push({ text: text.slice(run[0].start, run[run.length - 1].end), score: sum / Math.sqrt(Math.max(2, content.length)) });
        }
        run = [];
      }
      WORD.lastIndex = 0;
      var tokens = [];
      while ((m = WORD.exec(text))) tokens.push({ w: m[0], start: m.index, end: m.index + m[0].length });
      tokens.forEach(function (t) {
        if (/[^\s]/.test(text.slice(prevEnd, t.start))) flush(); // punctuation ends a phrase
        prevEnd = t.end;
        var low = t.w.toLowerCase(), key = stem(t.w);
        if (answer[key] || names[t.w.replace(/['’]s$/, '')]) { flush(); return; }
        if (STOP[low] || /^\d+$/.test(low)) { if (run.length && JOIN[low] && run[run.length - 1].weight > 0) run.push({ start: t.start, end: t.end, weight: 0 }); else flush(); return; }
        var weight = Math.log(total / (1 + (freq[key] || 0)));
        if (weight < 2.2) { flush(); return; } // too common in this question bank
        run.push({ start: t.start, end: t.end, weight: weight, len: low.length });
        if (run.filter(function (x) { return x.weight > 0; }).length >= 5) flush();
      });
      flush();
    });
    var words = (texts.join(' ').match(WORD) || []).length;
    found.sort(function (a, b) { return b.score - a.score; });
    var picked = found.slice(0, words > 45 ? 3 : words > 18 ? 2 : 1).map(function (f) { return f.text; });
    // A port number in the question is always a clue (unless it is what the answer asks for).
    var answerText = [q.answer].concat(q.answer_list || []).join(' '), ports = [];
    texts.forEach(function (text) {
      (text.match(/\b(?:(?:TCP|UDP)\s+)?ports?(?:\s+numbers?)?\s+\d{1,5}(?:(?:\s*,\s*|\s*\/\s*|\s+and\s+|\s+or\s+)\d{1,5})*/gi) || []).forEach(function (m) {
        if (!(m.match(/\d+/g) || []).some(function (n) { return new RegExp('\\b' + n + '\\b').test(answerText); })) ports.push(m);
      });
    });
    picked = picked.filter(function (p) { return !ports.some(function (m) { return p.indexOf(m) !== -1 || m.indexOf(p) !== -1; }); });
    return (cache[q.id] = ports.concat(picked));
  }
  // Wraps the cue phrases inside already rendered question paragraphs; the wording itself is untouched.
  function markCues(container, q) {
    cuesFor(q).forEach(function (phrase) {
      var nodes = container.querySelectorAll('.question-text');
      for (var i = 0; i < nodes.length; i++) {
        for (var n = nodes[i].firstChild; n; n = n.nextSibling) {
          if (n.nodeType !== 3) continue;
          var at = n.nodeValue.indexOf(phrase);
          if (at === -1) continue;
          var hit = n.splitText(at); hit.splitText(phrase.length);
          var el = document.createElement('mark'); el.className = 'cue';
          nodes[i].replaceChild(el, hit); el.appendChild(hit);
          return;
        }
      }
    });
  }
  Object.assign(C, { cuesFor: cuesFor, markCues: markCues });
})();
