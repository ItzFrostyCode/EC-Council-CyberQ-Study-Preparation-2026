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
      .map(function (w) { return /^(https|ftps|ldaps|smtps|imaps)$/.test(w) ? w : /uses$/.test(w) && w.length > 5 ? w.slice(0, -2) : w.length > 3 && /[^su]s$/.test(w) && !/is$/.test(w) ? w.slice(0, -1) : w; });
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

  // data/full-*.js: "Name | one complete paragraph | clue; clue" — replaces the short text where written.
  var full = null;
  function fullEntry(name) {
    if (!full) {
      full = {};
      (window.CONCEPT_FULL || []).join('\n').split('\n').forEach(function (line) {
        var p = line.split(' | ');
        if (p.length === 3) full[nameKey(p[0]) || p[0]] = { info: p[1], clues: p[2].split(/;\s*/) };
      });
    }
    return full[nameKey(name) || name] || null;
  }
  // every question about the same term, from all banks
  var sameName = null;
  // names that mean different things in different topics keep to their own questions
  var HOMONYM = /^(dsss|service|services|security|application|presentation|community|private|secure|variation|detection|layer 2|level 2|public|network|server)$/i;
  function related(c) {
    if (c.type !== 'term' || HOMONYM.test(c.name)) return c.questions;
    if (!sameName) {
      sameName = {};
      var d = build();
      d.order.forEach(function (id) { var x = d.concepts[id]; if (x.type === 'term') sameName[nameKey(x.name)] = (sameName[nameKey(x.name)] || []).concat(x.questions); });
    }
    return sameName[nameKey(c.name)] || c.questions;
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
        return { name: name, families: families(m.categories[name], order, name) };
      });
      return m;
    });
    deck = { modules: list, concepts: concepts, order: order, byQuestion: byQuestion };
    return deck;
  }

  // Terms are grouped by how the questions relate them; other answer types form their own family.
  function families(items, order, category) {
    // known series (kill chain, phases, layers, laws …) come first, in their real order
    var ranked = {}, taken = {};
    items.forEach(function (c) { var r = window.CQSequences.rank(category, c.name); if (r) (ranked[r.series] = ranked[r.series] || []).push({ c: c, r: r }); });
    var studied = Object.keys(ranked).filter(function (k) { return ranked[k].length > 1; })
      .sort(function (a, b) { return ranked[a][0].r.order - ranked[b][0].r.order; })
      .map(function (k) {
        var list = ranked[k].sort(function (a, b) { return a.r.n - b.r.n; }).map(function (o) { taken[o.c.id] = true; return o.c; });
        return { name: k, type: 'series', concepts: list };
      });
    items = items.filter(function (c) { return !taken[c.id]; });
    var out = [], terms = items.filter(function (c) { return c.type === 'term'; });
    // A numbered series (Title, Layer, Level, Tier, M1–M10, 802.11) is one family, counting up.
    var series = {}, inSeries = {};
    items.forEach(function (c) { var k = D.seqKey(c.name); if (k && k.group.charAt(0) !== '#') (series[k.group] = series[k.group] || []).push(c); });
    var numbered = Object.keys(series).filter(function (g) { return series[g].length > 1; }).map(function (g) {
      var list = D.sequence(series[g], function (c) { return c.name; });
      list.forEach(function (c) { inSeries[c.id] = true; });
      var label = function (c) { return c.name.split(/\s*[—(:]/)[0].trim(); };
      return { name: label(list[0]) + ' to ' + label(list[list.length - 1]), type: 'term', concepts: list };
    });
    items = items.filter(function (c) { return !inSeries[c.id]; });
    terms = terms.filter(function (c) { return !inSeries[c.id]; });
    var lead = {};
    terms.forEach(function (c) { lead[c.questions[0].id] = c; });
    C.connectedSegments(Object.keys(lead)).forEach(function (seg) {
      var name = /^Ungrouped/.test(seg.title) ? 'Other terms' : /^(Com|Www|Http)\b/.test(seg.title) ? 'Websites' : seg.title;
      var last = out[out.length - 1];
      var members = seg.ids.map(function (id) { return lead[id]; });
      if (last && last.name === name) last.concepts = last.concepts.concat(members);
      else out.push({ name: name, type: 'term', concepts: members });
    });
    out = numbered.concat(out);
    ['number', 'order', 'statement', 'list'].forEach(function (type) {
      var same = items.filter(function (c) { return c.type === type; });
      if (same.length) out.push({ name: FAMILY_NAME[type], type: type, concepts: same });
    });
    out.sort(function (a, b) { return FAMILY_ORDER[a.type] - FAMILY_ORDER[b.type]; });
    out = studied.concat(out);
    out.forEach(function (f, i) {
      if (f.type === 'number') countUp(f.concepts);
      f.concepts.forEach(function (c, j) { c.family = f.name; c.familyNo = i + 1; c.familyCount = out.length; c.no = j + 1; c.familySize = f.concepts.length; order.push(c.id); });
    });
    return out;
  }

  // Number cards count up, unit by unit.
  function countUp(list) {
    var key = function (c) { return D.seqKey(c.name) || { group: '~', n: 0 }; };
    list.sort(function (a, b) { var x = key(a), y = key(b); return x.group.localeCompare(y.group) || x.n - y.n; });
  }

  function uniq(list, max) {
    var seen = {}, out = [];
    list.forEach(function (t) { var k = String(t).toLowerCase().replace(/[^a-z0-9]+/g, ''); if (k && !seen[k] && out.length < max) { seen[k] = true; out.push(t); } });
    return out;
  }

  // Keywords are real terms only: hand-written keywords, names of other concepts, acronyms, commands and ports.
  var PLAIN = /^(security|network|networks|attack|attacks|attacker|attackers|data|information|system|systems|user|users|device|devices|service|services|server|servers|tool|tools|application|applications|method|technique|type|types|access|file|files|computer|process|control|management|organization|company|internet|web|model|phase|level|layer|standard|protocol|message|time|use|used|code|software|hardware|testing|test|target|victim|it|us|an|is|or|not|and|the|can|may|etc|new|old|one|two|true|false|high|low|medium|key|keys|best|more|other|all|none)$/i;
  // a single ordinary word is a keyword only when it is technical; phrases, names and acronyms always may be
  var TECH = /^(encryption|decryption|hashing|authentication|authorization|firewall|honeypot|malware|ransomware|spyware|adware|keylogger|rootkit|backdoor|trojan|virus|worm|botnet|phishing|vishing|smishing|pharming|whaling|spoofing|sniffing|poisoning|flooding|hijacking|injection|tampering|cryptography|cryptanalysis|steganography|footprinting|reconnaissance|enumeration|exploit|payload|vulnerability|patching|hardening|sandbox|container|virtualization|hypervisor|certificate|signature|salt|token|cookie|cipher|plaintext|ciphertext|cleartext|bluetooth|jamming|rooting|jailbreaking|wardriving|tailgating|piggybacking|eavesdropping|impersonation|brute-force|redundancy|uptime|segmentation|logging|auditing|forensics|obfuscation|fragmentation|amplification|spoofed|scanning|pivoting|exfiltration|persistence|decompiler|disassembler|debugger|emulator|broker|firmware|gateway|proxy|router|switch|hub|registry|kernel|memory|database|metadata|biometrics|mfa|passphrase|rainbow|wordlist|dictionary|handshake|nonce|checksum|digest)s?$/i;
  var ORDINARY = /^(bad practice|good practice|unsafe|safe|how|first|identify|not|public|private|open|closed|weak|strong|secure|value|long|short|reuse|default|response|request|requests|records|record|execute|execution|prevent|protect|protection|detect|detection|countermeasure|countermeasures|guidelines|risk|risks|theft|assets|asset|versions|version|operation|internal|external|launch|login|monitor|monitoring|publish|find|bind|cloud|mobile|report|reporting|scope|design|delivery|verification|association|variation|private key|public key)$/i;
  // never keywords: labels about an option, stray words, placeholder names and one-letter switches
  var NOISE = /^(not question|wrong advice|not recommended|not required|distractor|flawed|vulnerable practice|unsafe design|how|period|periods|related:?|techniques|apps|critical|images|robustness|networking|authority|exploitation|replication|launch|id|os|ip|ap|db|get|post|put|drop|from|where|select|delete|union|table|if|goto|no|ok|am|as|da|au|ds|fs|tx|rx|ec|pc|cs|aa|bb|ff|fe|xyz|abc|mnc|note|cannot|sole|secret|quitting|pdf|csv|mp3|pro|cli|gui|-[a-z])$/i;
  var terms = null;
  function termKey(t) { return String(t).toLowerCase().replace(/[^a-z0-9.\/+-]+/g, ' ').replace(/(^|\s)[.\/-]+(?=\s|$)|[.]+(?=\s|$)/g, ' ').trim(); }
  function dictionary() {
    if (terms) return terms;
    terms = {};
    function add(t, named) {
      var shown = String(t).replace(/\([^)]*\)/g, '').replace(/^["'“]+|["'”.]+$/g, '').trim(), k = termKey(shown);
      if (k.indexOf(' ') === -1 && !(TECH.test(k) || /[A-Z0-9].*[A-Z0-9]|\d/.test(shown) || (named === true && k.length > 4))) return;
      if (k.length > 2 && k.split(' ').length <= 4 && !PLAIN.test(k) && !ORDINARY.test(k) && !/^(a|an|the|to|by|of|in|on|for|with|and|or|no|not|do|use) /.test(k) && !/\?/.test(shown) && !terms[k]) terms[k] = shown;
    }
    (window.CONCEPT_GLOSSARY || []).join('\n').split('\n').forEach(function (line) { var x = line.split(' | '); if (x.length === 3) x[2].split(/;\s*/).forEach(function (t) { add(t); }); });
    Object.keys(window.CONCEPT_CARDS || {}).forEach(function (n) { Object.keys(window.CONCEPT_CARDS[n]).forEach(function (name) { add(name, true); (window.CONCEPT_CARDS[n][name].k || []).forEach(function (t) { add(t); }); }); });
    var d = build();
    d.order.forEach(function (id) { var x = d.concepts[id]; if (x.type === 'term') add(x.name, true); });
    return terms;
  }
  function termsIn(text, name) {
    var dict = dictionary(), words = termKey(text).split(' '), skip = termKey(name), found = [], used = [];
    for (var size = 4; size > 0; size--) {
      for (var i = 0; i + size <= words.length; i++) {
        if (used.slice(i, i + size).some(Boolean)) continue;
        var k = words.slice(i, i + size).join(' ');
        if (dict[k] && k !== skip && skip.indexOf(k) === -1 && (!/^[A-Z0-9\/.-]+$/.test(dict[k]) || String(text).indexOf(dict[k]) !== -1)) { found.push({ at: i, t: dict[k] }); for (var j = i; j < i + size; j++) used[j] = true; }
      }
    }
    var marks = String(text).match(/\b[A-Z][A-Z0-9]{1,7}(?:[-\/][A-Z0-9]+)*\b|(?:^|\s)--?[A-Za-z][\w-]*|\bports? \d{2,5}\b|\b802\.\d+[a-z]*\b|\bCVE-\d{4}-\d+\b/g) || [];
    return found.sort(function (a, b) { return a.at - b.at; }).map(function (x) { return x.t; })
      .concat(marks.map(function (t) { return t.trim(); }).filter(function (t) { return !PLAIN.test(t) && !ORDINARY.test(t) && !/^(NOT|MUST|ANY|ALL|ONLY|FIRST|TRUE|FALSE|AND|THE|OR)$/.test(t) && skip.indexOf(termKey(t)) === -1; }));
  }
  // The sentence that identifies it, whole, without repeating the card's name as a label.
  function firstSentence(text, name) {
    var t = String(text);
    var label = name + ':';
    if (t.toLowerCase().indexOf(label.toLowerCase()) === 0) t = t.slice(label.length).trim();
    return t.split(/(?<=[a-z0-9)"'][.!?])\s+(?=[A-Z])/)[0];
  }
  // Decisive clue from the written clues. A very short one is joined with the next so it really identifies;
  // a lone vague one gives way to the description.
  var VAGUE = /^(benefit|avoid|unsafe|safe|target|root cause|assessment|variety|theft|misplaced|closing|records|evidence|execution|recon|change trigger|no trigger|not allowed|supplier|customer|distractor|analysis|defense practice|strategy factors|hand over|use flaws|managed items|safe deployment|OWASP A\d+)$/i;
  function decide(clues, description, name) {
    var list = clues.filter(function (t) { return !VAGUE.test(t); }), words = function (t) { return t.split(/\s+/).length; };
    if (!list.length || (list.length === 1 && words(list[0]) === 1)) return firstSentence(description, name);
    var out = list[0];
    for (var i = 1; i < list.length && i < 3 && words(out.replace(/ · /g, ' ')) < 3; i++) out += ' · ' + list[i];
    return out;
  }

  // The question bank's own explanation, when there is nothing better: never just the question again.
  function explained(c) {
    var q = c.questions.filter(function (x) { var e = String(x.explanation || '').trim(); return e && e !== D.NO_EXPLANATION && !/\?$/.test(e); })[0];
    return q ? q.explanation.split(' Keywords: ')[0].trim() : '';
  }

  // The text of one card: description, clues, keywords, decisive clue and distinction are always present.
  function card(id) {
    var c = build().concepts[id];
    var own = writtenCard(c);
    var core = c.module.indexOf('EHE') === 0;
    var usable = related(c).filter(function (q) { return !WRONG_ORDER.test(textOf(q)); });
    var plain = usable.filter(function (q) { return !SCENARIO.test(textOf(q)) && !NEGATIVE.test(textOf(q)) && !/described (below|above)|following description/i.test(textOf(q)); });
    var main = plain.filter(function (q) { return c.questions.indexOf(q) !== -1; })[0] || plain[0] || c.questions[0];
    // the written paragraph for a term explains that term, in the school and GitHub modules too
    var named = c.type === 'term' || (core && c.type !== 'list');
    var detail = named ? fullEntry(c.type === 'term' ? c.name : main.answer) : null;
    var entry = named ? lookup(c.type === 'term' ? c.name : main.answer) : null;
    var definition = usable.filter(function (q) { return q.question_type === 'identification' && q.source_id === 'ias_handouts' && q.explanation; })[0];
    var noted = c.questions.filter(function (q) { return q.source_id === 'cyberq_desc' && q.explanation; })[0];

    // One paragraph. A fully written one stands alone; otherwise the short text is completed with the handout's definition.
    var description = detail ? detail.info : own ? own.d : entry ? entry.info : definition ? definition.explanation : noted ? noted.explanation.split(' Keywords: ')[0] : explained(c) || textOf(main);
    if (!detail && definition && description !== definition.explanation) {
      var extra = definition.explanation.replace(/^[^:]{1,80}:\s*/, '');
      if (alike(extra, description) < 0.45) description += ' ' + extra;
    }
    var fixed = (window.CARD_FIXES || []).filter(function (f) { return f[0].toLowerCase() === c.name.toLowerCase() && (!f[1] || f[1].test(c.category)); })[0];
    // a corrected card must not keep the clues and keywords of the entry that was wrong for it
    if (fixed) { description = fixed[2]; detail = own = entry = null; }
    var asked = uniq(plain.map(textOf).filter(function (t) { return t !== description; }), 5);

    var written = (detail ? detail.clues : []).concat(own ? own.c : []);
    var clues = uniq(written.concat(asked), 10);
    if (!clues.length) clues = [textOf(main)];

    var keywords = uniq((own ? own.k : entry ? entry.keywords : []).filter(function (t) { return !/^(bad practice|good practice|unsafe|safe)$/i.test(t); }), 8);
    keywords = keywords.filter(function (t) { return !NOISE.test(t); });
    if (keywords.length < 4) keywords = uniq(keywords.concat(termsIn(description + ' ' + (c.type === 'list' ? '' : textOf(main)), c.name).filter(function (t) { return !NOISE.test(t); })), 8);
    var seen = {};
    keywords = keywords.filter(function (t) { return !NOISE.test(t); });
    keywords = keywords.filter(function (t) { var k = termKey(t).replace(/(es|s)$/, ''); if (seen[k]) return false; seen[k] = true; return true; });

    var compare = [], others = [];
    // the GitHub bank's own wrong choices are unrelated answers, so they are not "similar concepts"
    usable.forEach(function (q) { if (q.source_id === 'cyberq_github') return; (q.choices || []).forEach(function (x) { if (x.id !== q.correct_choice_id && nameKey(x.text) !== nameKey(c.name)) others.push(x.text); }); });
    others = uniq(others, 20);
    if (c.type === 'term') others.some(function (text) {
      var long = core ? fullEntry(text) : null, short = core ? lookup(text) : null;
      var note = long ? long.info.split(/(?<=[a-z0-9)"'][.!?])\s+(?=[A-Z])/)[0] : short ? short.info : ((D.choiceNote(main.source_id, text) || {}).kind === 'about' ? D.choiceNote(main.source_id, text).text : '');
      var better = (window.CARD_FIXES || []).filter(function (f) { return !f[1] && f[0].toLowerCase() === text.toLowerCase(); })[0];
      if (text === '-R') { note = 'nbtstat -R clears the NetBIOS name cache and reloads it from the LMHOSTS file.'; better = null; }
      if (text === '-r') { note = 'nbtstat -r shows how many names were resolved by broadcast and by WINS.'; better = null; }
      if (better) note = better[2].split(/(?<=[a-z0-9)"'][.!?])\s+(?=[A-Z])/)[0];
      if (note && note.length < 260 && !/^(Which|What|Identify|In which|Listed in)\b/.test(note)) compare.push({ name: text, note: note });
      return compare.length === 4;
    });
    var distinction = own ? own.v : '';
    // only real alternatives from the exam's own choices; never a random neighbour
    if (!compare.length && !distinction && others.length) {
      distinction = (c.type === 'statement' || c.type === 'order' ? 'Wrong choices in the exam: ' : 'Do not confuse with: ') + others.slice(0, 5).join(' · ');
    }
    var banks = {};
    related(c).forEach(function (q) { if (q.source_id !== 'cyberq_desc') banks[q.source_id] = true; });
    return {
      sets: Object.keys(banks).length,
      name: c.name, list: c.list, description: description, clues: clues, keywords: keywords,
      decisive: own ? own.x : c.type === 'list' ? 'Memorize the list above.' : detail ? decide(detail.clues, description, c.name) : firstSentence(description, c.name), explained: !!(detail || own || entry), distinction: distinction, compare: compare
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
    // merged questions keep their own explanation; add the written keywords for that answer, if there are any
    else if (q.source_id === 'cyberq_desc' && q.explanation && entry) q.explanation += ' Keywords: ' + entry.keywords.join(' · ');
  });

  C.deck = { build: build, card: card, forQuestions: forQuestions, nameKey: nameKey };
})();
