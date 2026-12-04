#!/usr/bin/env node
/**
 * Builds data/cyberq-pdf-data.js from the line dump produced by
 * tools/extract-cyberq-pdf-lines.py.
 *
 *   python3 tools/extract-cyberq-pdf-lines.py "CyberQ Questions (PDF Version).pdf" /tmp/cq_lines.json
 *   node tools/build-cyberq-pdf-data.js /tmp/cq_lines.json data/cyberq-pdf-data.js
 *
 * How the PDF encodes its content (verified by inspecting fonts per text run):
 *   - Category headings are bold lines of the form "NN Category Title" (NN = section number).
 *   - Question stems are regular-weight text (Lato/Calibri/Mangal/Times/Segoe fonts).
 *   - Each question is followed by four option lines; the correct option is set in Lato-Bold.
 *   - The PDF does not number individual questions and provides no explanations.
 *
 * The original PDF is only read, never modified.
 */
'use strict';
const fs = require('fs');
const path = require('path');

const [, , linesPath, outPath] = process.argv;
if (!linesPath || !outPath) {
  console.error('usage: build-cyberq-pdf-data.js <lines.json> <out.js>');
  process.exit(2);
}
const L = JSON.parse(fs.readFileSync(linesPath, 'utf8'));
const isHeading = (l) => l.bold && /^\d{2}\s+[A-Z]/.test(l.t);

// 1. Sequence of physical lines with the vertical gap to the previous line ('P' = first line on page).
const seq = L.map((l, i) => {
  const prev = L[i - 1];
  const gap = prev && prev.p === l.p ? prev.y - l.y : 'P';
  return { ...l, gap, pages: [l.p], bold: !!(l.bold || l.partbold), lastLen: l.t.length };
});

// 2. Merge wrapped continuation lines: tight gap, starts lowercase, previous physical line was long
//    (i.e. it actually wrapped), same weight. URLs and short names (e.g. "lazys3") are never merged.
const m = [];
seq.forEach((l) => {
  const prev = m[m.length - 1];
  if (prev && !isHeading(l) && !isHeading(prev) && l.gap !== 'P' && l.gap <= 24 &&
      /^[a-z(]/.test(l.t) && !/^https?:/.test(l.t) && prev.lastLen >= 60 && prev.bold === l.bold) {
    prev.t += ' ' + l.t;
    prev.lastLen = l.t.length;
    prev.pages = [...new Set([...prev.pages, l.p])];
    prev.partbold = prev.partbold || l.partbold;
    return;
  }
  m.push({ ...l });
});

// 3. Option windows: four consecutive logical lines, exactly one bold, preceded by a large gap
//    (or a page break) and internally tightly spaced (page breaks allowed).
const big = (g) => g === 'P' || g >= 28;
const small = (g) => g === 'P' || g <= 24;
function isOptStart(k) {
  const w = m.slice(k, k + 4);
  if (w.length < 4 || w.some(isHeading)) return false;
  if (!big(w[0].gap)) return false;
  if (!w.slice(1).every((x) => small(x.gap))) return false;
  if (w.filter((x) => x.bold).length !== 1) return false;
  const nx = m[k + 4];
  const spansPage = new Set(w.map((x) => x.p)).size > 1;
  if (nx && !isHeading(nx) && !big(nx.gap) && nx.p === w[3].p && !spansPage) return false;
  return true;
}

const qs = [];
const anomalies = [];
let num = null, cat = null, stem = [];
const headings = [];
for (let i = 0; i < m.length;) {
  const l = m[i];
  if (isHeading(l)) {
    if (stem.length) anomalies.push('Orphan stem text before heading "' + l.t + '": ' + stem.map((s) => s.t).join(' '));
    const mm = l.t.match(/^(\d{2})\s+(.*)$/);
    num = mm[1]; cat = mm[2].trim();
    headings.push({ number: num, category: cat, page: l.p });
    stem = []; i++; continue;
  }
  if (stem.length && isOptStart(i)) {
    const w = m.slice(i, i + 4);
    // Rebuild stem paragraphs: a new paragraph starts after a large gap or a page break.
    const paras = [];
    stem.forEach((s, si) => {
      if (si === 0 || big(s.gap)) paras.push(s.t); else paras[paras.length - 1] += ' ' + s.t;
    });
    qs.push({
      number: num,
      category: cat,
      pages: [...new Set([...stem, ...w].flatMap((x) => x.pages))],
      stem: paras.map((p) => p.replace(/\s+/g, ' ').trim()),
      options: w.map((x) => x.t.replace(/\s+/g, ' ').trim()),
      correct_index: w.findIndex((x) => x.bold),
      flags: w.some((x) => x.partbold)
        ? ['Correct option is bold except for its trailing punctuation; treated as the bold (correct) answer.']
        : []
    });
    stem = []; i += 4; continue;
  }
  stem.push(l); i++;
}
if (stem.length) anomalies.push('Trailing unparsed text: ' + stem.map((s) => s.t).join(' '));

// Sequence numbers: PDF order overall and position within its category.
const perCat = {};
qs.forEach((q, n) => {
  q.pdf_order = n + 1;
  const k = q.number + '|' + q.category;
  perCat[k] = (perCat[k] || 0) + 1;
  q.position_in_category = perCat[k];
});

// Record exact duplicate stems (kept as separate records, relationship noted).
const byStem = {};
qs.forEach((q) => { const k = q.stem.join(' ').toLowerCase(); (byStem[k] = byStem[k] || []).push(q.pdf_order); });
Object.values(byStem).filter((v) => v.length > 1).forEach((orders) => {
  orders.forEach((o) => {
    const q = qs[o - 1];
    q.flags.push('Identical question stem to PDF order #' + orders.filter((x) => x !== o).join(', #') + ' (different answer options; both preserved).');
  });
});

const bold = L.filter((l) => (l.bold || l.partbold) && !isHeading(l)).length;
const out = {
  source_id: 'cyberq_pdf',
  file: 'CyberQ Questions (PDF Version).pdf',
  title: 'CyberQ Questions (PDF Version)',
  total_pages: Math.max(...L.map((l) => l.p)),
  generated_by: 'tools/build-cyberq-pdf-data.js',
  extraction_notes: [
    'Correct answers identified from bold (Lato-Bold) option text in the original PDF.',
    'The PDF does not assign numbers to individual questions; pdf_order is the order of appearance and is not an original question number.',
    'The PDF provides no explanations.',
    'Bold non-heading text lines in PDF: ' + bold + ' (two correct options wrap onto a second line).'
  ],
  headings,
  anomalies,
  questions: qs
};
const banner = '// CyberQ Questions (PDF Version) — extracted question set (SOURCE 02).\n' +
  '// GENERATED by tools/build-cyberq-pdf-data.js from the original PDF. Do not edit by hand.\n';
fs.writeFileSync(outPath, banner + 'window.CYBERQ_PDF_SOURCE = ' + JSON.stringify(out, null, 1) + ';\n');
console.log(`questions=${qs.length} headings=${headings.length} anomalies=${anomalies.length} -> ${path.basename(outPath)}`);
anomalies.forEach((a) => console.log(' !', a));
