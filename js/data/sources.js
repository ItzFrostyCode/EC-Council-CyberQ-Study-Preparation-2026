/**
 * CyberQ Study Preparation 2026 — Source-aware question access layer.
 *
 * Builds ONE logical, read-only record per original question for each of the
 * independent sources, using adapters. Original datasets are never
 * modified:
 *   - ias_handouts  ← window.IAS_HANDOUTS_SOURCE   (data/ias-handouts-data.js)
 *   - cyberq_pdf    ← window.CYBERQ_PDF_SOURCE     (data/cyberq-pdf-data.js)
 *   - cyberq_github ← window.CYBERQ_QUESTIONS      (questions-data.js, unchanged)
 *                     window.CYBERQ_REFERENCE      (reference-data.js, unchanged)
 *   - cyberquotient ← window.CYBERQUOTIENT_SOURCE  (data/cyberquotient-data.js)
 *
 * Reviewer and Examination modes both read these same records, so the reviewer
 * answer and the exam's correct choice always come from the same field.
 */
(function () {
  'use strict';

  var NO_EXPLANATION = 'The source does not provide additional explanatory detail.';

  // ---------------------------------------------------------------- helpers
  function hash(str) { // FNV-1a 32-bit → 8 hex chars (stable IDs)
    var h = 0x811c9dc5;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return ('0000000' + h.toString(16)).slice(-8);
  }
  function seeded(seedStr) { // deterministic PRNG (mulberry32)
    var a = parseInt(hash(seedStr), 16);
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffle(arr, rnd) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rnd() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function norm(s) { return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); }
  function pad2(n) { return String(n).padStart(2, '0'); }
  function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  // Blank the term (and aliases) out of a definition so the identification
  // question does not reveal its own answer. Only the term is replaced.
  function redact(text, term, aliases) {
    var names = [term];
    var m = term.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
    if (m) { names.push(m[1]); names.push(m[2]); }
    (aliases || []).forEach(function (a) { names.push(a); });
    names = names.filter(function (n) { return n && n.trim().length > 1; })
      .sort(function (a, b) { return b.length - a.length; });
    var out = text;
    names.forEach(function (n) {
      var re = new RegExp('(^|[^\\w-])' + escRe(n) + '(?![\\w]|\\.\\w)', 'gi');
      out = out.replace(re, function (all, pre) { return pre + ' ____ '; });
    });
    return out;
  }

  function choiceObj(qid, text) { return { id: 'c' + hash(qid + '|' + text), text: text }; }

  // Build choices: correct + 3 distractors, stable order seeded by question id.
  function buildChoices(qid, correct, distractors) {
    var list = [correct].concat(distractors).map(function (t) { return choiceObj(qid, t); });
    var correctId = list[0].id;
    return { choices: shuffle(list, seeded(qid + '#order')), correct_choice_id: correctId };
  }

  // ------------------------------------------------------- SOURCE 01 — IAS
  function adaptIAS(src) {
    var docs = {};
    src.documents.forEach(function (d) { docs[d.number] = d; });
    var records = [];
    var defsByGroup = {};
    src.items.forEach(function (it) {
      if (it.k === 'def') (defsByGroup[it.g] = defsByGroup[it.g] || []).push(it);
    });
    var seen = {};
    src.items.forEach(function (it) {
      var doc = docs[it.n];
      var basis = it.n + '|' + it.k + '|' + (it.term || it.q);
      var id = 'ias-' + it.n + '-' + hash(basis);
      if (seen[id]) id += '-' + (++seen[id]); else seen[id] = 1;
      var rec = {
        id: id,
        source_id: 'ias_handouts',
        original_question_id: null,
        original_question_number: null,
        source_document_id: 'IAS-' + it.n,
        source_document_name: doc.file,
        source_number: it.n,
        term: doc.term,
        category: it.c,
        topic: it.t,
        source_page: String(it.p),
        source_reference: doc.file + ' · p. ' + it.p,
        verify_note: it.verify || null,
        source_note: it.note || null,
        original_metadata: { kind: it.k, group: it.g || null }
      };
      if (it.k === 'def') {
        var noun = it.noun || 'term';
        rec.question_type = 'identification';
        rec.question = 'Identify the ' + noun + ' described below.';
        rec.question_quote = redact(it.d, it.term, it.r);
        rec.answer = it.term;
        rec.explanation = it.term + ': ' + it.d;
        rec.explanation_basis = 'Definition quoted from the handout (p. ' + it.p + ').';
        // distractors: other terms from the same group in this source; prefer same topic
        var pool = (defsByGroup[it.g] || []).filter(function (o) { return o !== it && norm(o.term) !== norm(it.term); });
        var rnd = seeded(id + '#d');
        var same = shuffle(pool.filter(function (o) { return o.t === it.t; }), rnd);
        var other = shuffle(pool.filter(function (o) { return o.t !== it.t; }), rnd);
        var pick = same.concat(other).slice(0, 3).map(function (o) { return o.term; });
        if (pick.length === 3) {
          var c = buildChoices(id, it.term, pick);
          rec.choices = c.choices; rec.correct_choice_id = c.correct_choice_id;
          rec.exam_eligible = true;
          rec.choice_provenance = 'Choices are terms defined in the same IAS handout section group (“' + noun + '”).';
        } else {
          rec.exam_eligible = false;
          rec.reviewer_only_reason = 'Fewer than three other source terms of the same kind are available as distractors.';
        }
      } else if (it.k === 'enum') {
        rec.question_type = 'enumeration';
        rec.question = it.q;
        rec.answer_list = it.a.slice();
        rec.answer = it.a.join('; ');
        rec.explanation = 'Listed in the handout under “' + it.t + '” (' + doc.file + ', p. ' + it.p + ').';
        rec.explanation_basis = 'Enumeration taken verbatim from the handout.';
        rec.exam_eligible = false;
        rec.reviewer_only_reason = 'Enumeration answer — kept in Reviewer Mode (cannot be evaluated reliably as a single-choice item).';
      } else {
        rec.question_type = 'concept';
        rec.question = it.q;
        rec.answer = it.a;
        rec.explanation = it.x || '';
        rec.explanation_basis = it.x ? 'Supporting statement from the handout (p. ' + it.p + ').' : '';
        if (it.ch && it.ch.length === 3) {
          var cc = buildChoices(id, it.a, it.ch);
          rec.choices = cc.choices; rec.correct_choice_id = cc.correct_choice_id;
          rec.exam_eligible = true;
          rec.choice_provenance = 'Distractors are terms/values that appear in the IAS handouts.';
        } else {
          rec.exam_eligible = false;
          rec.reviewer_only_reason = 'No set of source-supported distractors was defined for this fact.';
        }
      }
      records.push(rec);
    });
    var numbers = src.documents.map(function (d) {
      return { num: d.number, title: d.title, term: d.term, file: d.file, pages: d.pages };
    });
    return { records: records, numbers: numbers };
  }

  // -------------------------------------------------- SOURCE 02 — CyberQ PDF
  function adaptCyberQPdf(src) {
    var records = src.questions.map(function (q) {
      var id = 'cqpdf-' + String(q.pdf_order).padStart(3, '0');
      var choices = q.options.map(function (t) { return choiceObj(id, t); });
      var pageLabel = q.pages.join('–');
      return {
        id: id,
        source_id: 'cyberq_pdf',
        original_question_id: null,
        original_question_number: null, // the PDF does not number individual questions
        pdf_order: q.pdf_order,
        position_in_category: q.position_in_category,
        source_document_id: 'CYBERQ-PDF',
        source_document_name: src.file,
        source_number: q.number,
        term: null,
        category: q.category,
        topic: q.category,
        question_type: 'multiple_choice',
        question: q.stem[q.stem.length - 1],
        question_parts: q.stem,
        answer: q.options[q.correct_index],
        explanation: '',
        explanation_basis: '',
        choices: choices,
        correct_choice_id: choices[q.correct_index].id,
        original_choice_order: true,
        exam_eligible: true,
        choice_provenance: 'Original A–D options from the CyberQ PDF; the bold option is the correct answer.',
        source_page: pageLabel,
        source_reference: src.file + ' · p. ' + pageLabel + ' · PDF order #' + q.pdf_order,
        verify_note: null,
        source_note: q.flags && q.flags.length ? q.flags.join(' ') : null,
        original_metadata: { pdf_order: q.pdf_order, options: q.options, correct_index: q.correct_index }
      };
    });
    records = records.concat(extendCyberQPdf(src));
    var nums = {};
    src.questions.forEach(function (q) { nums[q.number] = true; });
    var numbers = Object.keys(nums).sort().map(function (n) {
      return { num: n, title: null, term: null };
    });
    return { records: records, numbers: numbers };
  }

  // Study extension of source 02 (data/cyberq-pdf-ext-*.js): a practice question for
  // each choice that is never a correct answer in the PDF. The original option set of
  // the question where it appears supplies the other three choices.
  function extendCyberQPdf(src) {
    var ext = window.CYBERQ_PDF_EXT || {};
    var out = [], seen = {};
    src.questions.forEach(function (q) { seen[norm(q.options[q.correct_index])] = true; });
    Object.keys(ext).sort(function (a, b) { return parseFloat(a) - parseFloat(b) || a.localeCompare(b); }).forEach(function (key) {
      var text = ext[key];
      if (text.charAt(0) === '@') return;
      var p = key.split('.');
      var q = src.questions[p[0] - 1];
      var answer = q && q.options[p[1]];
      if (!answer || seen[norm(answer)]) return;
      var used = {};
      used[norm(answer)] = true;
      var others = q.options.filter(function (o) { var n = norm(o); if (used[n]) return false; used[n] = true; return true; });
      // Fill from the same category when the original option set repeats a choice.
      src.questions.forEach(function (o) {
        if (o.category !== q.category) return;
        o.options.forEach(function (t) { var n = norm(t); if (others.length < 3 && !used[n]) { used[n] = true; others.push(t); } });
      });
      if (others.length < 3) return;
      seen[norm(answer)] = true;
      var id = 'cqpdfx-' + hash(norm(answer));
      var c = buildChoices(id, answer, others.slice(0, 3));
      out.push({
        id: id, source_id: 'cyberq_pdf', extended: true,
        original_question_id: null, original_question_number: null,
        source_document_id: 'CYBERQ-PDF-EXT', source_document_name: 'CyberQ PDF study extension',
        source_number: q.number, term: null, category: q.category, topic: q.category,
        question_type: 'multiple_choice', question: text, answer: answer,
        explanation: '', explanation_basis: '',
        choices: c.choices, correct_choice_id: c.correct_choice_id,
        exam_eligible: true,
        choice_provenance: 'Extended practice question (not in the original PDF); other choices based on PDF order #' + q.pdf_order + '.',
        source_page: null,
        source_reference: 'Study extension · based on a choice in PDF order #' + q.pdf_order,
        verify_note: null,
        source_note: 'Extended practice question written for study; it is not part of the original PDF.',
        original_metadata: { extension_key: key }
      });
    });
    return out;
  }

  // ---------------------------------------------- SOURCE 03 — GitHub bank
  function splitExplanation(text) {
    var t = String(text || '');
    var idx = t.search(/\n#{2,4}\s*[^\n]*Distractor Analysis/i);
    if (idx === -1) return { main: t.trim(), extra: '' };
    return { main: t.slice(0, idx).trim(), extra: t.slice(idx).trim() };
  }
  function answerShape(a) {
    var s = String(a).trim();
    if (/^[$€£]?[\d.,\s%$€£]+$/.test(s)) return 'numeric';
    if (/^(port|ports)\b|^\d+\/(tcp|udp)/i.test(s)) return 'port';
    return 'text';
  }
  // data/gh-choices-*.js: "number|choice|choice|choice"; a pipe inside a command has spaces around it
  function writtenChoices() {
    var map = {};
    String(window.GH_CHOICES || '').split('\n').forEach(function (line) {
      var p = line.trim().split(' | ').join('\u0001').split('|').map(function (t) { return t.split('\u0001').join(' | '); });
      if (p.length === 4) map[p[0]] = p.slice(1);
    });
    return map;
  }
  function adaptGitHub(questions) {
    var written = writtenChoices();
    var byCat = {}, bySub = {};
    questions.forEach(function (q) {
      (byCat[q.category_id] = byCat[q.category_id] || []).push(q);
      (bySub[q.category_id + '|' + q.subcategory] = bySub[q.category_id + '|' + q.subcategory] || []).push(q);
    });
    var MAX_LEN = 110;
    var records = questions.map(function (q) {
      var id = 'gh-' + q.id;
      var ex = splitExplanation(q.explanation);
      var rec = {
        id: id,
        source_id: 'cyberq_github',
        original_question_id: q.id,
        original_question_number: q.id,
        source_document_id: 'questions-data.js',
        source_document_name: 'questions-data.js / questions.json',
        source_number: pad2(q.category_id),
        term: null,
        category: q.subcategory || q.category,
        topic: q.vendor_technology || null,
        question_type: 'identification',
        question: q.question,
        answer: q.answer,
        explanation: ex.main || '',
        explanation_extra: ex.extra || '',
        explanation_basis: 'Existing explanation field of the GitHub dataset.',
        source_page: null,
        source_reference: 'Entry #' + q.id + ' · ' + (q.source || 'source not recorded'),
        verify_note: null,
        source_note: null,
        original_metadata: q // original record object, unmodified
      };
      // MCQ eligibility: short answer + three distinct same-category answers of a similar shape.
      var ans = String(q.answer).trim();
      if (ans.length > MAX_LEN) {
        rec.exam_eligible = false;
        rec.reviewer_only_reason = 'Answer is a long explanation (> ' + MAX_LEN + ' characters); not converted to multiple choice.';
        return rec;
      }
      var own = written[q.id], low = function (t) { return t.toLowerCase(); };
      if (own && own.map(low).concat(low(ans)).filter(function (t, i, all) { return all.indexOf(t) === i; }).length === 4) {
        var w = buildChoices(id, ans, own);
        rec.choices = w.choices; rec.correct_choice_id = w.correct_choice_id;
        rec.exam_eligible = true; rec.written_choices = true;
        rec.choice_provenance = 'Wrong choices written for study; they are not part of the GitHub dataset.';
        return rec;
      }
      var shape = answerShape(ans), na = norm(ans), L = ans.length;
      function ok(o) {
        if (o === q) return false;
        var t = String(o.answer).trim(), nt = norm(t);
        if (!nt || nt === na) return false;
        if (nt.indexOf(na) !== -1 || na.indexOf(nt) !== -1) return false;
        if (t.length > MAX_LEN) return false;
        if (answerShape(t) !== shape) return false;
        var ratio = t.length / Math.max(1, L);
        return ratio >= 0.35 && ratio <= 2.8;
      }
      // Rank same-category answers by similarity so distractors are of the same kind
      // (e.g. "Stage N: …" with "Stage N: …", "… IoC" with "… IoC", "$…" with "$…").
      var prefixRe = /^([A-Za-z]+\s+\d+[a-z]?\s*[:.\-])/;
      var corrPrefix = (ans.match(prefixRe) || [])[1];
      var currency = (ans.match(/^[$€£]/) || [])[0];
      var STOP = { the: 1, and: 1, of: 1, a: 1, an: 1, to: 1, in: 1, for: 1, on: 1, with: 1, or: 1, by: 1, is: 1 };
      var toks = {};
      na.split(' ').forEach(function (w) { if (w.length > 2 && !STOP[w]) toks[w] = 1; });
      var rnd = seeded(id + '#d');
      var cands = (byCat[q.category_id] || []).filter(ok).filter(function (o) {
        if (shape === 'numeric' && currency) return String(o.answer).trim().charAt(0) === currency;
        return true;
      }).map(function (o) {
        var t = String(o.answer).trim();
        var score = 0;
        if (o.subcategory === q.subcategory) score += 1;
        var p = (t.match(prefixRe) || [])[1];
        if (corrPrefix && p && p.split(/\s+/)[0].toLowerCase() === corrPrefix.split(/\s+/)[0].toLowerCase()) score += 4;
        // Avoid near-synonyms that could also be correct: penalise shared acronyms
        // (e.g. "AES" vs "AES-GCM") or two or more shared content words.
        var shared = 0;
        norm(t).split(' ').forEach(function (w) { if (toks[w]) shared++; });
        var sharedAcronym = (ans.match(/\b[A-Z][A-Z0-9]{1,}\b/g) || []).some(function (ac) {
          return new RegExp('\\b' + ac + '\\b').test(t);
        });
        if (!(corrPrefix && p) && (sharedAcronym || shared >= 2)) score -= 6;
        score -= Math.abs(Math.log(t.length / Math.max(1, L)));
        return { o: o, score: score + rnd() * 0.5 };
      }).sort(function (a, b) { return b.score - a.score; }).map(function (x) { return x.o; });
      var picked = [], seenN = {};
      seenN[na] = 1;
      for (var i = 0; i < cands.length && picked.length < 3; i++) {
        var n = norm(cands[i].answer);
        if (seenN[n]) continue;
        seenN[n] = 1; picked.push(String(cands[i].answer).trim());
      }
      if (picked.length === 3) {
        var c = buildChoices(id, ans, picked);
        rec.choices = c.choices; rec.correct_choice_id = c.correct_choice_id;
        rec.exam_eligible = true;
        rec.choice_provenance = 'Distractors are answers to other questions in the same GitHub dataset category.';
      } else {
        rec.exam_eligible = false;
        rec.reviewer_only_reason = 'Fewer than three comparable answers exist in the same category to use as distractors.';
      }
      return rec;
    });
    var nums = {};
    questions.forEach(function (q) { nums[pad2(q.category_id)] = q.category; });
    var numbers = Object.keys(nums).sort().map(function (n) { return { num: n, title: nums[n], term: null }; });
    return { records: records, numbers: numbers };
  }

  // ---------------------------------------- SOURCE 04 — CyberQuotientExamPrep
  var ORIGIN_NOTES = {
    reviewer: 'From the supplied reviewer set. Reconstructed options are for practice and are not claimed to be original CyberQ exam choices.',
    supplemental: 'Supplemental practice question; not represented as an actual CyberQ examination question.',
    additional: 'Additional practice question bank.',
    description: 'Description-style question merged from the four question sets (no scenarios).'
  };
  // Also adapts the Description Reviewer, which uses the same module/question shape.
  function adaptCyberQuotient(src, sourceId, prefix, code) {
    sourceId = sourceId || 'cyberquotient'; prefix = prefix || 'cqx'; code = code || 'CQX';
    var records = [], seen = {};
    src.modules.forEach(function (m) {
      m.questions.forEach(function (q) {
        // ID comes from the content, so renumbering or inserting questions keeps saved progress.
        var id = prefix + '-' + m.number + '-' + hash(q.stem.join('|') + '|' + (q.id_options || q.options).join('|'));
        if (seen[id]) id += '-' + (++seen[id]); else seen[id] = 1;
        var choices = q.options.map(function (t) { return choiceObj(id, t); });
        records.push({
          id: id,
          source_id: sourceId,
          original_question_id: null,
          original_question_number: q.number,
          source_document_id: code + '-' + m.number,
          source_document_name: m.file,
          source_number: m.number,
          term: null,
          category: q.category,
          topic: q.category,
          question_type: 'multiple_choice',
          question: q.stem.join(' '),
          question_parts: q.stem,
          answer: q.options[q.correct_index],
          explanation: q.note || (q.answer_note ? 'Answer as written in the notes: ' + q.answer_note : ''),
          explanation_basis: '',
          choices: choices,
          correct_choice_id: choices[q.correct_index].id,
          original_choice_order: true,
          exam_eligible: true,
          choice_provenance: sourceId === 'cyberquotient' ? 'A–D options as written in the CyberQuotientExamPrep notes.' : 'A–D options from the merged question sets.',
          source_page: null,
          source_reference: 'Module ' + m.number + ' · Question ' + q.number,
          verify_note: null,
          source_note: ORIGIN_NOTES[q.origin],
          original_metadata: { module: m.number, number: q.number, origin: q.origin }
        });
      });
    });
    var numbers = src.modules.map(function (m) { return { num: m.number, title: m.title, term: null }; });
    return { records: records, numbers: numbers };
  }

  // ------------------------------------------------------------- assemble
  var SOURCE_META = {
    ias_handouts: { id: 'ias_handouts', unit: 'Handout', order: 1, title: 'IAS School Handout Exam', short: 'IAS Handouts', code: 'IAS', hasTerms: true,
      description: 'Information Assurance and Security (IT2511) — six school handout PDFs. Questions authored strictly from the handouts with page references.' },
    cyberq_pdf: { id: 'cyberq_pdf', order: 2, title: 'CyberQ Questions PDF', short: 'CyberQ PDF', code: 'PDF', hasTerms: false,
      description: 'Certification exam preparation Q&A. Original questions, options and bold answers extracted from the PDF, plus clearly marked extended practice questions.' },
    cyberq_github: { id: 'cyberq_github', order: 3, title: 'CyberQ GitHub Question Bank', short: 'GitHub Bank', code: 'GH', hasTerms: false,
      description: 'Existing GitHub-derived question bank (questions-data.js / questions.json) with its reference datasets.' },
    cyberquotient: { id: 'cyberquotient', order: 4, title: 'CyberQuotientExamPrep', short: 'CyberQuotient', code: 'CQX', hasTerms: false, unit: 'Module',
      description: 'Ethical Hacking Essentials practice questions collected for exam preparation, organised by module.' },
    cyberq_desc: { id: 'cyberq_desc', order: 5, title: 'Exact Reviewer', short: 'Exact', code: 'DSC', hasTerms: false, unit: 'Module',
      description: 'Read a description, pick the answer. All four question sets merged by topic, without scenario stories.' }
  };
  var TERMS = ['Prelim', 'Midterm', 'Prefinal', 'Final'];

  var errors = [];
  var all = [];
  var sources = {};
  // Questions nobody can answer from what is shown: the description they point to is missing, they ask for
  // several answers where only one can be picked, or they have no subject at all. The data files are not edited.
  function unanswerable(r) {
    var t = (r.question_parts || [r.question]).join(' ').trim();
    if (/\b(choose|select)\s+(two|three|four|2|3|4)\b/i.test(t)) return true;
    if (!r.question_quote && t.length < 130 && /(description|scenario|figure|diagram|exhibit) above\b|\bin the (above )?scenario\b/i.test(t)) return true;
    if (/^which of the following (statements |sentences )?(is|are) (true|false|correct|incorrect)\s*\?/i.test(t)) return true;
    // read one by one: answer key wrong or only a letter, several correct answers, or a garbled table
    return /^cqpdfx-(d0343fbb|34349a7b|ca547af3)$/.test(r.id) || /^gh-(666|414|778|609|668|686|702|722|765|776|801|811|816|822|827|828|836|853|877)$/.test(r.id);
  }
  // Dump leftovers: advertisements pasted into the text, and two stems that lost characters.
  var AD = /\s*The Leader of IT Certification[\s\S]*?\(503 Q&As\)(-\s*\(Exam Topic \d+\))?\s*/g;
  function repair(questions) {
    return (questions || []).map(function (q) {
      var c = Object.assign({}, q);
      ['question', 'answer'].forEach(function (k) { if (typeof c[k] === 'string') c[k] = c[k].replace(AD, ' ').trim(); });
      if (typeof c.explanation === 'string') c.explanation = c.explanation.replace('on port 369', 'on port 389');
      if (c.id === 664) c.question = c.question.replace('what river and', 'what driver and');
      if (c.id === 676) c.answer = c.answer.replace('loTSeeker', 'IoTSeeker');
      if (c.id === 763) c.answer = c.answer.replace('is-d ', 'ls -d ');
      if (c.id === 770) c.answer = "sudo tshark -f 'net 192.168.8.0/24'";
      if (c.id === 814) c.question = c.question.replace('subnet to. 1.4.0/23', 'subnet 10.1.4.0/23').replace('be teased', 'be leased');
      if (c.id === 838) c.question = c.question.replace('uses a database structure instead of SQL’s structure', 'uses a ____ database structure instead of SQL’s ____ structure');
      if (c.id === 238) c.answer = '--flood';
      if (c.id === 491) c.answer = c.answer.replace(/\$n = p[\s\S]*?q\$/, 'n = p × q');
      if (c.id === 542) c.answer = 'host -t a hackeddomain.com';
      if (c.id === 559) c.answer = 'HIPAA/PHI';
      if (c.id === 677) { c.answer = 'LMMIB2.MIB'; c.explanation = 'LMMIB2.MIB (LAN Manager MIB) contains the object types for workstation and server services.'; }
      if (c.id === 806) c.answer = c.answer.replace('0x1 fffffffff', '0x1fffffffff');
      if (c.id === 810) c.answer = c.answer.replace(/filtering devic$/, 'filtering device');
      if (c.id === 691) c.question = c.question.slice(Math.max(0, c.question.indexOf('Why should the security analyst')));
      return c;
    });
  }
  // links and unrendered math marks left over from the sources
  function tidy(text) {
    return String(text).replace(/(^|\s)https?:\/\/\S+/g, ' ')
      .replace(/`/g, '').replace(/\$(\d+\^\{?[\w\/]+\}?)\$/g, '$1').replace(/\^\{([^}]*)\}/g, '^($1)').replace(/\\times/g, '×').replace(/\\cdot/g, '·').replace(/\\\$/g, '\u0001')
      .replace(/\$(?=[A-Za-z\\])([^$\n]{1,80}?)\$/g, '$1').replace(/\u0001/g, '$')
      .replace(/[ \t]{2,}/g, ' ').trim() || String(text);
  }
  var FILLER = /Identified answer key from exam resource bank|Mechanism aligned with syllabus/i;

  function register(meta, adapted, extra) {
    adapted.records = adapted.records.filter(function (r) { return !unanswerable(r); });
    adapted.records.forEach(function (r) {
      // the PDF lists one choice twice
      if (r.id === 'cqpdf-163') {
        var twice = r.choices.filter(function (c) { return c.text === 'Error-based SQL injection'; })[1];
        if (twice) r.choices = r.choices.map(function (c) { return c === twice ? choiceObj(r.id, 'Union SQL injection') : c; });
      }
      // the PDF asks for a "risk" but every choice is a guideline
      if (r.id === 'cqpdf-292') {
        r.question = 'Which guideline should Sam have followed to avoid this?';
        if (r.question_parts) r.question_parts = [r.question_parts[0], r.question];
      }
    });
    adapted.records.forEach(function (r) {
      var answer = String(r.answer || '').toLowerCase();
      var fix = (window.CARD_FIXES || []).filter(function (f) { return f[0].toLowerCase() === answer && (!f[1] || f[1].test(r.category || '')); })[0];
      if (fix) { r.explanation = fix[2]; r.explanation_extra = ''; }
      else if (r.explanation) r.explanation = tidy(r.explanation);
    });
    adapted.records.forEach(function (r) {
      // a placeholder is not an explanation
      var written = r.source_id === 'cyberq_github' && (window.GH_EXPLANATIONS || {})[r.id.replace('gh-', '')];
      if (FILLER.test(r.explanation || '')) { r.explanation = written || ''; r.explanation_extra = ''; r.placeholder_explanation = true; }
      else if (written && (!r.explanation || /^No explanation/i.test(r.explanation))) r.explanation = written;
    });
    var s = Object.assign({}, meta, extra || {});
    s.available = true;
    s.numbers = adapted.numbers.map(function (n) {
      return { key: meta.id + '::' + n.num, num: n.num, title: n.title, term: n.term, file: n.file, pages: n.pages, categories: [], count: 0, eligible: 0 };
    });
    var numIdx = {};
    s.numbers.forEach(function (n) { numIdx[n.num] = n; });
    adapted.records.forEach(function (r) {
      var g = numIdx[r.source_number];
      r.group_key = g.key;
      r.category_key = g.key + '::' + r.category;
      var cat = g.categories.filter(function (c) { return c.key === r.category_key; })[0];
      if (!cat) { cat = { key: r.category_key, name: r.category, count: 0, eligible: 0, ids: [] }; g.categories.push(cat); }
      cat.count++; g.count++;
      if (r.exam_eligible) { cat.eligible++; g.eligible++; }
      cat.ids.push(r.id);
      r.position_in_category_display = cat.ids.length;
      all.push(r);
    });
    s.count = adapted.records.length;
    s.eligible = adapted.records.filter(function (r) { return r.exam_eligible; }).length;
    s.categoryCount = s.numbers.reduce(function (a, n) { return a + n.categories.length; }, 0);
    sources[meta.id] = s;
  }

  try {
    if (!window.IAS_HANDOUTS_SOURCE) throw new Error('data/ias-handouts-data.js did not load');
    register(SOURCE_META.ias_handouts, adaptIAS(window.IAS_HANDOUTS_SOURCE), { documents: window.IAS_HANDOUTS_SOURCE.documents });
  } catch (e) { errors.push('IAS handouts: ' + e.message); sources.ias_handouts = Object.assign({}, SOURCE_META.ias_handouts, { available: false, numbers: [], count: 0, eligible: 0, categoryCount: 0 }); }
  try {
    if (!window.CYBERQ_PDF_SOURCE) throw new Error('data/cyberq-pdf-data.js did not load');
    register(SOURCE_META.cyberq_pdf, adaptCyberQPdf(window.CYBERQ_PDF_SOURCE), { file: window.CYBERQ_PDF_SOURCE.file, pages: window.CYBERQ_PDF_SOURCE.total_pages });
  } catch (e) { errors.push('CyberQ PDF: ' + e.message); sources.cyberq_pdf = Object.assign({}, SOURCE_META.cyberq_pdf, { available: false, numbers: [], count: 0, eligible: 0, categoryCount: 0 }); }
  try {
    if (!Array.isArray(window.CYBERQ_QUESTIONS)) throw new Error('questions-data.js did not load');
    register(SOURCE_META.cyberq_github, adaptGitHub(repair(window.CYBERQ_QUESTIONS)), { reference: window.CYBERQ_REFERENCE || null });
  } catch (e) { errors.push('GitHub bank: ' + e.message); sources.cyberq_github = Object.assign({}, SOURCE_META.cyberq_github, { available: false, numbers: [], count: 0, eligible: 0, categoryCount: 0 }); }

  try {
    if (!window.CYBERQUOTIENT_SOURCE) throw new Error('data/cyberquotient-data.js did not load');
    register(SOURCE_META.cyberquotient, adaptCyberQuotient(window.CYBERQUOTIENT_SOURCE));
  } catch (e) { errors.push('CyberQuotientExamPrep: ' + e.message); sources.cyberquotient = Object.assign({}, SOURCE_META.cyberquotient, { available: false, numbers: [], count: 0, eligible: 0, categoryCount: 0 }); }

  try {
    if (!window.DESCRIPTION_SOURCE) throw new Error('data/description-data.js did not load');
    register(SOURCE_META.cyberq_desc, adaptCyberQuotient(window.DESCRIPTION_SOURCE, 'cyberq_desc', 'dsc', 'DSC'));
  } catch (e) { errors.push('Description Reviewer: ' + e.message); sources.cyberq_desc = Object.assign({}, SOURCE_META.cyberq_desc, { available: false, numbers: [], count: 0, eligible: 0, categoryCount: 0 }); }

  if (sources.cyberq_pdf.available) {
    var extended = all.filter(function (r) { return r.source_id === 'cyberq_pdf' && r.extended; }).length;
    sources.cyberq_pdf.breakdown = (sources.cyberq_pdf.count - extended) + ' original + ' + extended + ' extended';
  }

  var byId = {};
  all.forEach(function (r) {
    if (byId[r.id]) errors.push('Duplicate internal question id ' + r.id);
    byId[r.id] = r;
  });

  // ---------------------------------------------- definitions of wrong choices
  // answered[source][choice text] = the question that choice is the correct answer to.
  var NEGATIVE = /\bNOT\b|\bnot an?\b|vulnerable to/i;
  var answered = {};
  function rank(r) { return (r.extended ? 1e6 : 0) + (NEGATIVE.test(r.question) ? 1e5 : 0) + fullQuestion(r).length; }
  function fullQuestion(r) { return r.question_parts ? r.question_parts.join(' ') : r.question; }
  all.forEach(function (r) {
    if (r.answer_list) return;
    var map = answered[r.source_id] = answered[r.source_id] || {};
    var k = norm(r.answer);
    if (!map[k] || rank(r) < rank(map[k])) map[k] = r;
  });
  var extNotes = {}; // choice text → raw extension value
  (function () {
    var src = window.CYBERQ_PDF_SOURCE, ext = window.CYBERQ_PDF_EXT || {};
    if (!src) return;
    function resolve(v) {
      if (v.charAt(0) !== '@') return v;
      var ref = v.slice(1);
      if (ref.indexOf('.') !== -1) return resolve(ext[ref] || '');
      var q = src.questions[ref - 1];
      return q ? q.stem.join(' ') : '';
    }
    Object.keys(ext).forEach(function (key) {
      var p = key.split('.'), q = src.questions[p[0] - 1];
      if (q && q.options[p[1]]) extNotes[norm(q.options[p[1]])] = resolve(ext[key]);
    });
  })();
  function fromRecord(r) {
    // A handout definition reads better than the "identify the term" question built from it.
    if (r.source_id === 'ias_handouts' && r.question_type === 'identification') return { kind: 'about', text: r.explanation };
    var quote = r.question_quote ? ' “' + r.question_quote + '”' : '';
    return { kind: 'refers', text: fullQuestion(r) + quote };
  }
  function fromExtension(k) {
    var v = extNotes[k];
    if (!v) return null;
    return { kind: 'refers', text: v };
  }
  // Hand-written definitions for choices no question answers (data/choice-definitions.js).
  var written = {};
  Object.keys(window.CHOICE_DEFINITIONS || {}).forEach(function (t) { written[defKey(t)] = window.CHOICE_DEFINITIONS[t]; });
  // norm() drops symbols, which would blur sequences and parameters ("-a", "cache:").
  function defKey(s) { return String(s).toLowerCase().trim(); }
  // Question-only replacements for long scenario descriptions (data/cyberq-pdf-short.js).
  var brief = {};
  Object.keys(window.CYBERQ_PDF_SHORT || {}).forEach(function (t) { brief[defKey(t)] = window.CYBERQ_PDF_SHORT[t]; });
  function choiceNote(sourceId, text) {
    var note = fullNote(sourceId, text), s = brief[defKey(text)];
    return note && s && note.kind === 'refers' && note.text.length > 150 ? { kind: 'refers', text: s } : note;
  }
  // What a choice actually means: {kind: 'refers' | 'about', text}, or null when unknown.
  function fullNote(sourceId, text) {
    var k = norm(text);
    if (sourceId === 'cyberq_pdf') {
      var own = answered.cyberq_pdf && answered.cyberq_pdf[k];
      if (own && !own.extended && !NEGATIVE.test(own.question)) return fromRecord(own);
      return fromExtension(k) || (own ? fromRecord(own) : null);
    }
    if (answered[sourceId] && answered[sourceId][k]) return fromRecord(answered[sourceId][k]);
    if (sourceId !== 'cyberq_github' && written[defKey(text)]) return { kind: 'about', text: written[defKey(text)] };
    // Borrow from another source only for real terms (not bare numbers or very short words).
    if (k.length < 4 || !/[a-z]{3}/.test(k)) return null;
    var other = ['ias_handouts', 'cyberq_pdf', 'cyberquotient', 'cyberq_github', 'cyberq_desc'].filter(function (s) { return answered[s] && answered[s][k]; })[0];
    return other ? fromRecord(answered[other][k]) : fromExtension(k);
  }

  // Ordered list (source order → number → category order → position)
  var ORDER = ['ias_handouts', 'cyberq_pdf', 'cyberq_github', 'cyberquotient', 'cyberq_desc'];

  // A source may name its number groups differently (e.g. "Module").
  function numberLabel(sourceId, num) {
    var s = sources[sourceId];
    return ((s && s.unit) || 'Module') + ' ' + num;
  }

  // Numbered things are always shown counting up: Title I, II, III · Layer 2, 3, 4 · ports · score ranges · 802.11.
  var ROMAN = { i: 1, v: 5, x: 10, l: 50 };
  function seqKey(text) {
    var t = String(text).trim(), m;
    if ((m = t.match(/^(A|LLM)0?(\d+)\s*[:–—-]/))) return { group: m[1].toLowerCase(), n: +m[2] }; // OWASP lists
    if ((m = t.match(/^802\.(\d+)([a-z]*)$/i))) return { group: '802', n: +m[1] * 1e6 + m[2].length * 1e4 + parseInt(m[2].toLowerCase() || '0', 36) };
    if ((m = t.match(/^(title|layer|level|phase|step|tier|class|stage|type)\s+([ivxl]+)\b/i))) {
      var d = m[2].toLowerCase().split('').map(function (c) { return ROMAN[c]; });
      return { group: m[1].toLowerCase(), n: d.reduce(function (a, v, i) { return a + (v < (d[i + 1] || 0) ? -v : v); }, 0) };
    }
    if ((m = t.match(/^(title|layer|level|phase|step|tier|class|stage|type|requirement|port|M)\s*-?\s*(\d+(\.\d+)?)\b/i))) return { group: m[1].toLowerCase(), n: +m[2] };
    // a bare number or range: everything must share the same unit
    if ((m = t.match(/^(\d+(?:,\d{3})*(?:\.\d+)?)(?![.\d])\s*(?:(?:to|–|—|-)\s*\d+(?:\.\d+)?)?\s*(.*)$/i)) && m[2].length <= 12 && !/\d|→|->/.test(m[2])) {
      return { group: '#' + m[2].toLowerCase().replace(/^-/, ''), n: +m[1].replace(/,/g, '') };
    }
    return null;
  }
  // The list counting up, or null when its items are not one numbered series.
  function sequence(list, textOf) {
    var keys = list.map(function (x) { return seqKey(textOf ? textOf(x) : x.text); });
    if (list.length < 2 || !keys.every(function (k) { return k && k.group === keys[0].group; })) return null;
    return list.map(function (x, i) { return { x: x, n: keys[i].n, i: i }; }).sort(function (a, b) { return a.n - b.n || a.i - b.i; }).map(function (o) { return o.x; });
  }
  Object.keys(byId).forEach(function (id) {
    var sorted = byId[id].choices && sequence(byId[id].choices);
    if (sorted) byId[id].choices = sorted;
  });

  window.CQData = {
    seqKey: seqKey,
    sequence: sequence,
    NO_EXPLANATION: NO_EXPLANATION,
    choiceNote: choiceNote,
    TERMS: TERMS,
    ORDER: ORDER,
    sources: sources,
    all: all,
    byId: byId,
    errors: errors,
    numberLabel: numberLabel,
    hash: hash,
    seeded: seeded,
    shuffle: shuffle,
    getNumber: function (key) {
      var sid = key.split('::')[0];
      var s = sources[sid];
      return s ? s.numbers.filter(function (n) { return n.key === key; })[0] || null : null;
    }
  };
})();
