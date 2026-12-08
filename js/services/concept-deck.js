/**
 * CyberQ Study Preparation 2026 — Concept deck: Module → Category → Concept family → Concept.
 *
 * Built from the question banks at run time; no question is edited. Every question belongs to exactly
 * one concept. Short-term answers with the same name are one concept; numbers, orders, lists and
 * statements stay one concept per question so unrelated facts are never merged.
 * Authored card text (window.CONCEPT_CARDS) overrides the automatic text.
 */
(function () {
  'use strict';
  var D = window.CQData, C = window.CQ = window.CQ || {};

  // CyberQ PDF, CyberQuotient and the Description set share the same module numbering.
  var CORE = ['cyberq_desc', 'cyberquotient', 'cyberq_pdf'];
  var EXTRA = ['ias_handouts', 'cyberq_github'];
  var PREFIX = { ias_handouts: 'IAS', cyberq_github: 'GH' };
  var NEGATIVE = /\bNOT\b|\bnot an?\b|\bEXCEPT\b/;
  var SCENARIO = /scenario|^[A-Z][a-z]+, an? /i;
  var FAMILY_ORDER = { term: 0, number: 1, order: 2, statement: 3, list: 4 };
  var FAMILY_NAME = { number: 'Numbers and ports', order: 'Correct order', statement: 'Practices and statements', list: 'Lists to remember' };

  function textOf(q) { return (q.question_parts || [q.question]).join(' '); }
  function typeOf(q) {
    var a = String(q.answer || '').trim();
    if (q.answer_list) return 'list';
    if (/(->|→)/.test(a)) return 'order';
    if (/^(?:(?:tcp|udp)\s+)?(?:ports?\s+)?[\d][\d\s.,:\/–-]*(?:\s*(?:and|to)\s*\d+)?(?:\s*(?:[kmg]?bps|[kmg]?hz|bits?|bytes?|meters?|%))?$/i.test(a)) return 'number';
    if (NEGATIVE.test(textOf(q)) || a.split(/\s+/).length > 7 || (a.split(/\s+/).length > 2 && /^(using|change|conduct|implement|apply|regularly|set|block|configure|validate|monitor|maintain|keep|follow|create|install|update|store|share|perform|provide|restrict|protect|verify|check)\b/i.test(a)) || /^(to|it|they|because|by|use|disable|enable|allow|avoid|do not|never|always|ensure)\b/i.test(a)) return 'statement';
    return 'term';
  }
  // Different spellings of one concept.
  var ALIAS = { kerberoauthentication: 'kerbero', ntlmauthentication: 'ntlm', keylogging: 'keylogger', securityaccountmanager: 'samdatabase', denialofservice: 'dos' };
  function nameKey(name) {
    var k = String(name).toLowerCase().replace(/\([^)]*\)/g, ' ').split(/[^a-z0-9]+/)
      .filter(Boolean)
      .map(function (w) { return /uses$/.test(w) && w.length > 5 ? w.slice(0, -2) : w.length > 3 && /[^su]s$/.test(w) && !/is$/.test(w) ? w.slice(0, -1) : w; });
    if (k.length > 1 && /^(attack|approach)$/.test(k[k.length - 1])) k.pop(); // "SYN flood" = "SYN flood attack"
    k = k.join('');
    return ALIAS[k] || k;
  }
  var written = null;
  function writtenCard(c) {
    if (!written) {
      written = {};
      Object.keys(window.CONCEPT_CARDS || {}).forEach(function (num) {
        Object.keys(window.CONCEPT_CARDS[num]).forEach(function (name) { written[num + '|' + nameKey(name)] = window.CONCEPT_CARDS[num][name]; });
      });
    }
    return c.type === 'term' && c.module.indexOf('EHE') === 0 ? written[c.moduleNumber + '|' + nameKey(c.name)] : null;
  }

  var WRONG_ORDER = /Which sequence (finds|starts|ranks)/;
  // "1 -> 3 -> 2 -> 4" plus the numbered list in the question → the steps in the right order.
  function stepsOf(q) {
    var answer = String(q.answer), parts = answer.split(/\s*(?:->|→)\s*/);
    if (!/^\d+$/.test(parts[0])) return parts;
    var steps = {}, re = /(\d)\.\s+([\s\S]*?)(?=\s+\d\.\s|\.?\s+(?:What|Identify|Which)\b|$)/g, m, text = textOf(q);
    while ((m = re.exec(text))) steps[m[1]] = m[2].replace(/[.\s]+$/, '');
    return parts.every(function (n) { return steps[n]; }) ? parts.map(function (n) { return steps[n]; }) : null;
  }
  function words(text) {
    var out = {};
    String(text).toLowerCase().split(/[^a-z0-9]+/).forEach(function (w) { w = w.replace(/s$/, ''); if (w.length > 2 && !/^(which|the|following|used|identify|what|for|and)$/.test(w)) out[w] = true; });
    return out;
  }
  function alike(a, b) {
    var x = words(a), y = words(b), n = 0, total = Object.keys(x).length;
    Object.keys(y).forEach(function (w) { if (x[w]) n++; else total++; });
    return total ? n / total : 1;
  }

  // data/glossary-*.js: "Name | explanation | keyword; keyword" per line, for the core modules.
  var glossary = null;
  function lookup(name) {
    if (!glossary) {
      glossary = {};
      (window.CONCEPT_GLOSSARY || []).join('\n').split('\n').forEach(function (line) {
        var p = line.split(' | ');
        if (p.length === 3) glossary[nameKey(p[0]) || p[0]] = { info: p[1], keywords: p[2].split(/;\s*/) };
      });
    }
    return glossary[nameKey(name) || name] || null;
  }

  var deck = null;
  function build() {
    if (deck) return deck;
    var modules = {}, concepts = {}, byQuestion = {}, byKey = {}, termIndex = {};

    function moduleFor(q) {
      var core = CORE.indexOf(q.source_id) !== -1;
      var key = (core ? 'EHE' : PREFIX[q.source_id]) + '-' + q.source_number;
      if (!modules[key]) {
        var num = D.sources[q.source_id].numbers.filter(function (n) { return n.num === q.source_number; })[0];
        modules[key] = {
          key: key, group: core ? 'Ethical Hacking Essentials' : D.sources[q.source_id].title, number: q.source_number,
          label: (core ? 'Module ' : q.source_id === 'ias_handouts' ? 'IAS Handout ' : 'GH Module ') + q.source_number, title: (num && num.title) || '', categories: {}
        };
      }
      return modules[key];
    }
    function add(q) {
      var type = typeOf(q);
      // equivalent term from the school or GitHub banks joins the core concept of the same name
      if (type === 'term' && EXTRA.indexOf(q.source_id) !== -1) {
        var hit = termIndex[nameKey(q.answer)];
        if (hit && nameKey(q.answer).length > 3) { hit.questions.push(q); byQuestion[q.id] = hit.id; return; }
      }
      var m = moduleFor(q);
      var key = m.key + '|' + type + '|' + nameKey(q.answer), c;
      if (type === 'order') {
        var steps = stepsOf(q);
        key = m.key + '|order|' + nameKey((steps || [textOf(q)]).join(' ').replace(/ company/g, '').replace(/NDA documents/i, 'a nondisclosure agreement'));
        c = byKey[key];
      } else if (type === 'term') c = byKey[key];
      else {
        // same answer is not enough: the two questions must also ask about the same thing
        var same = byKey[key] = byKey[key] || [];
        c = same.filter(function (x) { return alike(textOf(x.questions[0]), textOf(q)) >= 0.6; })[0];
      }
      if (!c) {
        var list = type === 'list' ? q.answer_list : type === 'order' ? stepsOf(q) : null;
        var name = type === 'list' ? q.question : type === 'order' && list ? 'Correct order' : q.answer;
        var uniqueKey = type === 'term' || type === 'order' ? key : key + '|' + textOf(q).toLowerCase();
        c = { id: 'c-' + D.hash(uniqueKey), module: m.key, moduleNumber: m.number, category: q.category, type: type, name: name, list: list, questions: [] };
        if (type === 'term' || type === 'order') byKey[key] = c; else byKey[key].push(c);
        concepts[c.id] = c;
        if (type === 'term' && m.key.indexOf('EHE') === 0 && !termIndex[nameKey(q.answer)]) termIndex[nameKey(q.answer)] = c;
        (m.categories[c.category] = m.categories[c.category] || []).push(c);
      }
      c.questions.push(q);
      byQuestion[q.id] = c.id;
    }

    var all = Object.keys(D.byId).map(function (id) { return D.byId[id]; });
    // The Description set goes first: it fixes the module's category names.
    var wrong = [];
    CORE.concat(EXTRA).forEach(function (sid) { all.forEach(function (q) { if (q.source_id !== sid) return; if (WRONG_ORDER.test(textOf(q))) wrong.push(q); else add(q); }); });
    // A "which wrong order" practice item belongs to the card that teaches the right order.
    wrong.forEach(function (q) {
      var right = Object.keys(concepts).map(function (id) { return concepts[id]; }).filter(function (c) { return c.type === 'order' && c.moduleNumber === q.source_number && /password guessing/i.test(textOf(c.questions[0])); })[0];
      if (right) { right.questions.push(q); byQuestion[q.id] = right.id; } else add(q);
    });

    var order = [];
    var list = Object.keys(modules).sort(function (a, b) {
      var g = function (k) { return ['EHE', 'IAS', 'GH'].indexOf(k.split('-')[0]); };
      return g(a) - g(b) || a.localeCompare(b);
    }).map(function (key) {
      var m = modules[key];
      m.categories = Object.keys(m.categories).map(function (name) {
        return { name: name, families: families(m.categories[name], order) };
      });
      return m;
    });
    deck = { modules: list, concepts: concepts, order: order, byQuestion: byQuestion };
    return deck;
  }

  // Terms are grouped by how the questions relate them; other answer types form their own family.
  function families(items, order) {
    var out = [], terms = items.filter(function (c) { return c.type === 'term'; });
    var lead = {};
    terms.forEach(function (c) { lead[c.questions[0].id] = c; });
    C.connectedSegments(Object.keys(lead)).forEach(function (seg) {
      var name = /^Ungrouped/.test(seg.title) ? 'Other terms' : /^(Com|Www|Http)\b/.test(seg.title) ? 'Websites' : seg.title;
      var last = out[out.length - 1];
      var members = seg.ids.map(function (id) { return lead[id]; });
      if (last && last.name === name) last.concepts = last.concepts.concat(members);
      else out.push({ name: name, type: 'term', concepts: members });
    });
    ['number', 'order', 'statement', 'list'].forEach(function (type) {
      var same = items.filter(function (c) { return c.type === type; });
      if (same.length) out.push({ name: FAMILY_NAME[type], type: type, concepts: same });
    });
    out.sort(function (a, b) { return FAMILY_ORDER[a.type] - FAMILY_ORDER[b.type]; });
    out.forEach(function (f, i) {
      f.concepts.forEach(function (c, j) { c.family = f.name; c.familyNo = i + 1; c.familyCount = out.length; c.no = j + 1; c.familySize = f.concepts.length; order.push(c.id); });
    });
    return out;
  }

  function uniq(list, max) {
    var seen = {}, out = [];
    list.forEach(function (t) { var k = String(t).toLowerCase().replace(/[^a-z0-9]+/g, ''); if (k && !seen[k] && out.length < max) { seen[k] = true; out.push(t); } });
    return out;
  }

  var COMMON = /^(which|following|identify|what|that|this|these|those|with|from|used|uses|using|type|types|technique|attack|attacks|attacker|attackers|their|into|when|where|between|about|other|does|have|been|being|will|would|could|should|there|they|them|than|then|also|such|only|called|known|term|terms|helps|allows|involves|performs|describes|described|refers|usually|defines|standard|measured)$/;
  function keywordsFrom(text, name) {
    var skip = String(name).toLowerCase();
    var list = (String(text).match(/[A-Za-z0-9][A-Za-z0-9\/-]{2,}/g) || []).filter(function (w) {
      var low = w.toLowerCase();
      return (w.length > 4 || /^[A-Z0-9]{2,}/.test(w)) && !COMMON.test(low) && skip.indexOf(low) === -1;
    });
    return uniq(list.sort(function (a, b) { return b.length - a.length; }), 4);
  }

  // The text of one card: description, clues, keywords, decisive clue and distinction are always present.
  function card(id) {
    var c = build().concepts[id];
    var own = writtenCard(c);
    var usable = c.questions.filter(function (q) { return !WRONG_ORDER.test(textOf(q)); });
    var plain = usable.filter(function (q) { return !SCENARIO.test(textOf(q)) && !NEGATIVE.test(textOf(q)) && !/described (below|above)|following description/i.test(textOf(q)); });
    var main = plain[0] || usable[0] || c.questions[0];
    var definition = c.questions.filter(function (q) { return q.question_type === 'identification' && q.source_id === 'ias_handouts' && q.explanation; })[0];
    var entry = !own && c.type !== 'list' && c.module.indexOf('EHE') === 0 ? lookup(main.answer) : null;
    var noted = c.questions.filter(function (q) { return q.source_id === 'cyberq_desc' && q.explanation; })[0];
    var description = own ? own.d : entry ? entry.info : definition ? definition.explanation : noted ? noted.explanation.split(' Keywords: ')[0] : textOf(main);
    // how an exam would describe it
    var asked = uniq(plain.map(textOf).filter(function (t) { return t !== description; }), 3);

    var cues = [];
    plain.concat(usable).slice(0, 6).forEach(function (q) { cues = cues.concat(C.cuesFor(q)); });
    cues = uniq(cues, 3);
    var keywords = own ? own.k : entry ? entry.keywords : keywordsFrom(description + ' ' + textOf(main), c.name);
    if (!keywords.length) keywords = [c.category];
    var clues = own ? own.c.concat(asked.slice(0, 2)) : asked.length ? asked : cues.length ? cues : [textOf(main)];

    var distinction = own ? own.v : '';
    var compare = [], others = [];
    if (!own) {
      c.questions.forEach(function (q) { (q.choices || []).forEach(function (x) { if (x.id !== q.correct_choice_id && nameKey(x.text) !== nameKey(c.name)) others.push(x.text); }); });
      others = uniq(others, 12);
      if (c.type === 'term') others.some(function (text) {
        var known = c.module.indexOf('EHE') === 0 ? lookup(text) : null, note = known ? { text: known.info } : D.choiceNote(main.source_id, text);
        if (note && note.text.length < 260) compare.push({ name: text, note: note.text });
        return compare.length === 2;
      });
      if (!compare.length) {
        if (!others.length) {
          var d = build();
          others = d.order.filter(function (x) { var o = d.concepts[x]; return o.id !== c.id && o.module === c.module && o.category === c.category; })
            .map(function (x) { return d.concepts[x].name; });
        }
        distinction = others.length ? 'Do not confuse with: ' + others.slice(0, 3).join(' · ') : 'No similar concept in this category.';
      }
    }
    return {
      name: c.name, list: c.list, description: description, clues: clues, keywords: keywords,
      decisive: own ? own.x : cues[0] || keywords[0], explained: !!(own || entry), distinction: distinction, compare: compare
    };
  }

  // Concepts (in deck order) that any of these questions belong to.
  function forQuestions(ids) {
    var d = build(), wanted = {};
    ids.forEach(function (id) { if (d.byQuestion[id]) wanted[d.byQuestion[id]] = true; });
    return d.order.filter(function (id) { return wanted[id]; });
  }

  // The same explanation and keywords appear in the Reviewer and in exam results.
  Object.keys(D.byId).forEach(function (id) {
    var q = D.byId[id];
    if (CORE.indexOf(q.source_id) === -1 || q.answer_list || WRONG_ORDER.test(textOf(q))) return;
    var entry = lookup(q.answer);
    if (!q.explanation && entry) q.explanation = entry.info + ' Keywords: ' + entry.keywords.join(' · ');
    else if (q.source_id === 'cyberq_desc' && q.explanation) {
      // merged questions keep their own explanation; add keywords to it
      var keys = entry ? entry.keywords : keywordsFrom(q.explanation + ' ' + textOf(q), q.answer);
      if (keys.length) q.explanation += ' Keywords: ' + keys.join(' · ');
    }
  });

  C.deck = { build: build, card: card, forQuestions: forQuestions, nameKey: nameKey };
})();
