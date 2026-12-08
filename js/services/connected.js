/**
 * CyberQ Study Preparation 2026 — Review ordering: original, connected (concept groups) and random.
 * Connected Review only reorders. It builds a supplemental index from the verified answers and never edits a question.
 * Evidence, strongest first:
 *   same-answer    — questions whose answer names the same concept (high confidence)
 *   shared-term    — different answers that share a distinctive term, e.g. "… injection" (medium)
 *   source-options — answers the source itself lists as alternatives of one another (medium)
 * Anything without such evidence stays in an "Ungrouped" section in original order.
 */
(function () {
  'use strict';
  var D = window.CQData, C = window.CQ = window.CQ || {};
  var MAX_FAMILY = 60, CHUNK = 25, RANDOM_CHUNK = 20;
  function set(s) { var o = Object.create(null); s.split(' ').forEach(function (w) { o[w] = true; }); return o; }
  // Words too general to prove that two answers belong together.
  var WEAK = set('a an the of and or to in on for with by from is are as at that this it its be not no yes all none both using use used based ' +
    'attack security network data system technique method tool type information control level phase model service process management ' +
    'server user computer device application software hardware code file access web standard general specific first second third new ' +
    'side point remote wired industrial layer-based other one two three can will which who when how what their they them than into over under only more most each any key time number name');

  function singular(w) { if (/^(?:[kmg]bps|https|dns|tls|iis)$/.test(w)) return w; if (/(?:us|ss)es$/.test(w) && w.length > 5) return w.slice(0, -2); return w.length > 3 && /ies$/.test(w) ? w.slice(0, -3) + 'y' : w.length > 3 && /[^su]s$/.test(w) && !/is$/.test(w) ? w.slice(0, -1) : w; }
  function words(text) { return (String(text).toLowerCase().match(/[a-z0-9]+(?:-[a-z0-9]+)*/g) || []).map(singular); }
  function shortName(text) { var t = String(text || '').replace(/\s*\([^)]*\)\s*/g, ' ').replace(/[.;:]+$/, '').trim(); return t && t.split(/\s+/).length <= 6 ? t : ''; }
  // The concept a question is about: its short answer, or the subject of "What is X?" when the answer is a description.
  function conceptName(q) {
    if (q.answer_list) return '';
    var name = shortName(q.answer);
    if (name) return name;
    var m = String(q.question).match(/^(?:what (?:is|are)|define)\s+(?:an?\s+|the\s+)?(.+?)\s*\??$/i);
    return m ? shortName(m[1]) : '';
  }
  function isPort(q, name) { return /^(?:(?:tcp|udp)\s*)?(?:port\s*)?\d{1,5}(?:\s*(?:\/|,|and)\s*\d{1,5})*$/i.test(name) && /\bports?\b/i.test(q.question + ' ' + q.answer); }
  // The shared term, written the way the answers write it (IEEE, Docker, injection …).
  function title(w, names) {
    for (var i = 0; i < names.length; i++) {
      var m = names[i].match(/[A-Za-z0-9]+(?:-[A-Za-z0-9]+)*/g) || [];
      for (var j = 0; j < m.length; j++) if (singular(m[j].toLowerCase()) === w) { var t = /^[A-Z0-9-]{2,}s?$/.test(m[j]) ? m[j].replace(/([A-Z0-9])s$/, '$1') : singular(m[j].toLowerCase()); return t.charAt(0).toUpperCase() + t.slice(1); }
    }
    return w.charAt(0).toUpperCase() + w.slice(1);
  }

  function build(ids) {
    var items = ids.map(function (id, i) {
      var q = D.byId[id], name = conceptName(q), port = name && isPort(q, name);
      var w = port ? [] : words(name);
      return { id: id, i: i, q: q, name: name, port: port, key: port ? 'port:' + words(name).join(' ') : w.join(' '), words: w };
    });
    // Distinct concepts per term: a term links answers only when a handful of different concepts share it.
    var concepts = Object.create(null);
    items.forEach(function (it) { if (it.key && !concepts[it.key]) concepts[it.key] = it; });
    var termCount = Object.create(null);
    Object.keys(concepts).forEach(function (k) {
      var seen = Object.create(null);
      concepts[k].words.forEach(function (w) { if (!seen[w]) { seen[w] = true; termCount[w] = (termCount[w] || 0) + 1; } });
    });
    function usable(w) { return !WEAK[w] && w.length > 2 && !/^\d+$/.test(w) && termCount[w] >= 2 && termCount[w] <= MAX_FAMILY; }
    var familyOf = Object.create(null); // concept key -> family id
    Object.keys(concepts).forEach(function (k) {
      var it = concepts[k];
      if (it.port) { familyOf[k] = 'ports'; return; }
      var head = it.words[it.words.length - 1];
      if (head && usable(head)) { familyOf[k] = 't:' + head; return; }
      var other = it.words.filter(usable).sort(function (a, b) { return termCount[a] - termCount[b]; })[0];
      if (other) familyOf[k] = 't:' + other;
    });
    // Alternatives written in the source's own A–D options (not generated distractors).
    var links = Object.create(null);
    function link(a, b) { if (a !== b) { (links[a] = links[a] || Object.create(null))[b] = (links[a][b] || 0) + 1; } }
    items.forEach(function (it) {
      var original = (it.q.source_id === 'cyberq_pdf' && it.id.indexOf('cqpdfx-') !== 0) || it.q.source_id === 'cyberquotient' || it.q.source_id === 'cyberq_desc';
      if (!original || !it.key || !it.q.choices) return;
      it.q.choices.forEach(function (c) {
        if (c.id === it.q.correct_choice_id) return;
        var other = words(shortName(c.text)).join(' ');
        if (other && concepts[other]) { link(it.key, other); link(other, it.key); }
      });
    });
    var viaOptions = Object.create(null);
    function strongest(k, filter) { return Object.keys(links[k] || {}).filter(filter).sort(function (a, b) { return links[k][b] - links[k][a]; })[0]; }
    // Concepts with no shared term: alternatives of one another form a small group, named by its own answers.
    var size = Object.create(null);
    Object.keys(concepts).forEach(function (k) {
      if (familyOf[k]) return;
      var to = strongest(k, function (o) { return !familyOf[o] || (familyOf[o].charAt(0) === 'o' && size[familyOf[o]] < 6); });
      if (!to) return;
      var f = familyOf[to] || 'o:' + to;
      if (!familyOf[to]) { familyOf[to] = f; viaOptions[to] = k; size[f] = 1; }
      familyOf[k] = f; viaOptions[k] = to; size[f]++;
    });

    var families = Object.create(null), loose = [];
    items.forEach(function (it) {
      var f = it.key ? familyOf[it.key] || 'c:' + it.key : '';
      if (!f) loose.push(it); else (families[f] = families[f] || []).push(it);
    });
    var list = [];
    Object.keys(families).forEach(function (f) {
      var members = families[f];
      if (members.length < 2) { loose.push(members[0]); return; }
      var order = [], by = Object.create(null);
      members.forEach(function (it) { if (!by[it.key]) { by[it.key] = []; order.push(it.key); } by[it.key].push(it); });
      var names = order.map(function (k) { return concepts[k].name; });
      var label;
      if (f === 'ports') label = 'Ports and port numbers';
      else if (order.length === 1) label = names[0];
      else if (f.charAt(0) === 't') label = title(f.slice(2), names) + ' concepts';
      else label = names.slice(0, 3).join(' · ') + (names.length > 3 ? ' …' : '');
      var sorted = [];
      order.forEach(function (k) {
        by[k].forEach(function (it) {
          var type = by[k].length > 1 ? 'same-answer' : f === 'ports' || (f.charAt(0) === 't' && it.words.indexOf(f.slice(2)) !== -1) ? 'shared-term' : 'source-options';
          it.meta = {
            source_question_id: it.id, concept_id: k, concept_name: it.name, concept_family: label,
            relationship_type: type, grouping_confidence: type === 'same-answer' ? 'high' : 'medium',
            grouping_evidence: type === 'same-answer' ? 'Same answer concept' : type === 'shared-term' ? (f === 'ports' ? 'Answers are port numbers' : 'Answers share the term “' + f.slice(2) + '”') : 'Listed as alternatives in the source’s own options' + (viaOptions[k] ? ' (with ' + concepts[viaOptions[k]].name + ')' : ''),
            related_concepts: order.filter(function (o) { return o !== k; }).map(function (o) { return concepts[o].name; })
          };
          sorted.push(it);
        });
      });
      var why = order.length === 1 ? 'Same answer' : f === 'ports' ? 'Port numbers' : f.charAt(0) === 't' ? 'Related answers' : 'Alternatives in the source’s options';
      list.push({ label: label, why: why, items: sorted, keys: order, first: Math.min.apply(null, members.map(function (m) { return m.i; })) });
    });
    // Next family: the one the source's options connect most to the current one, else the next in source order.
    list.sort(function (a, b) { return a.first - b.first; });
    var ordered = [], rest = list.slice();
    while (rest.length) {
      var cur = ordered[ordered.length - 1], best = 0, score = 0;
      if (cur) rest.forEach(function (g, i) {
        var s = 0;
        cur.keys.forEach(function (a) { g.keys.forEach(function (b) { if (links[a] && links[a][b]) s += links[a][b]; }); });
        if (s > score) { score = s; best = i; }
      });
      ordered.push(rest.splice(best, 1)[0]);
    }
    var segs = ordered.map(function (g, n) {
      return { title: g.label, sub: 'Concept group ' + (n + 1) + ' of ' + ordered.length + ' · ' + g.why, heading: null, ids: g.items.map(function (it) { return it.id; }), meta: g.items.map(function (it) { return it.meta; }) };
    });
    loose.sort(function (a, b) { return a.i - b.i; });
    for (var s = 0, parts = Math.ceil(loose.length / CHUNK); s < loose.length; s += CHUNK) {
      segs.push({ title: 'Ungrouped questions' + (parts > 1 ? ' (' + (s / CHUNK + 1) + ' of ' + parts + ')' : ''), sub: 'No reliable relationship found · original order', heading: s === 0 ? 'Ungrouped' : null, ids: loose.slice(s, s + CHUNK).map(function (it) { return it.id; }) });
    }
    if (segs.length) segs[0].heading = segs[0].heading || 'Concept groups';
    return segs;
  }

  function shuffled(ids, seed) {
    var a = ids.slice(), x = seed >>> 0 || 1;
    for (var i = a.length - 1; i > 0; i--) { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; var j = x % (i + 1), t = a[i]; a[i] = a[j]; a[j] = t; }
    var segs = [];
    for (var s = 0; s < a.length; s += RANDOM_CHUNK) {
      var part = a.slice(s, s + RANDOM_CHUNK);
      segs.push({ title: 'Random questions ' + (s + 1) + '–' + (s + part.length), sub: 'Random order · set ' + (segs.length + 1) + ' of ' + Math.ceil(a.length / RANDOM_CHUNK), heading: segs.length ? null : 'Random sets', ids: part });
    }
    return segs;
  }
  Object.assign(C, { connectedSegments: build, randomSegments: shuffled });
})();
