#!/usr/bin/env node
/**
 * Builds data/description-data.js: the "Description Reviewer" source.
 * Merges all four question sets (CyberQ PDF, CyberQuotientExamPrep, IAS handouts, GitHub bank),
 * drops scenario/story questions,
 * and replaces scenario-only concepts with content/description-rewrites.js.
 *
 *   node tools/build-description-data.js     (run after any of those sources changes)
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const ctx = { console };
ctx.window = ctx;
vm.createContext(ctx);
[...fs.readFileSync(path.join(root, 'index.html'), 'utf8').matchAll(/<script src="((?:data\/|questions|js\/data|js\/core\/format)[^"?]*)[^"]*"/g)]
  .map((m) => m[1]).filter((f) => f !== 'data/description-data.js')
  .forEach((f) => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f }));
const D = ctx.CQData;
const rewrites = require('../content/description-rewrites.js');

// ---- what counts as a scenario: a named person, or a little story about someone
const pool = Object.values(D.byId).filter((r) => r.source_id === 'cyberq_pdf' || r.source_id === 'cyberquotient');
const full = (r) => (r.question_parts || [r.question]).join(' '); // scenarios often sit in an earlier paragraph
const names = new Set('John Sam Jack Mark Daniel James Anisha Eyan Joe Bob Benson Kevin Freddy Joy Serin Don Steve Rogers Robert Alice Peter Ruby Noah Zara Joseph Samson Stephen Justin Jude'.split(' '));
pool.forEach((r) => {
  const m = full(r).match(/^([A-Z][a-z]+),\s+(a|an|the)\s/);
  if (m && !/^(In|Identify|Which|During|However|Here|Given)$/.test(m[1])) names.add(m[1]);
});
const NAME = new RegExp('\\b(' + [...names].join('|') + ')\\b');
const ROLE = /\b(a|an)\s+(professional\s+|certified\s+|skilled\s+|disgruntled\s+|malicious\s+|new\s+)*(hacker|attacker|threat actor|employee|student|user|pen ?tester|penetration tester|security (professional|specialist|expert|analyst)|administrator|software developer)\b/i;
const STORY = /^(An?|The)\s+(attacker|hacker|employee|organi[sz]ation|company|penetration tester|tester|security (professional|team|tester|analyst)|administrator|network administrator|user|computer user|webpage|web server|victim|student|developer|manager|firm|business|bank)\b/;
const isScenario = (q) => /scenario/i.test(q) || NAME.test(q) ||
  (STORY.test(q) && !/^(An?|The)\s+\w+( \w+)? (who|that) /.test(q)) ||
  (/\b(he|she|his|her|him)\b/i.test(q) && ROLE.test(q));

// ---- one category name for the same category across both sources
const CATEGORY = {
  'Malware and Its Types': 'Malware and its Types',
  'Malware Components': 'Malware and its Types',
  'Trojans and Port Numbers': 'Malware and its Types',
  'Virus Lifecycle and Virus Types': 'Malware and its Types',
  'Potentially Unwanted Applications and Fileless Malware': 'Malware and its Types',
  'Malware Propagation Techniques and Indicators': 'Malware and its Types',
  'Malware Countermeasures': 'Malware and its Types',
  'Vulnerabilities and Classification': 'Vulnerabilities',
  'Vulnerability Assessment and Management': 'Vulnerability Assessment',
  'DoS and DDoS Attack': 'DoS and DDoS Attacks'
};
const TITLES = {
  '08': 'Wireless Attacks and Countermeasures',
  '09': 'Mobile Attacks and Countermeasures',
  '10': 'IoT and OT Attacks and Countermeasures',
  '11': 'Cloud Computing Threats and Countermeasures'
};
D.sources.cyberquotient.numbers.forEach((n) => { TITLES[n.num] = n.title; });

const STOP = new Set('a an the of to in is are which what following identify type used that this for and or by on with from as it does do technique attack attacks'.split(' '));
const words = (s) => new Set(String(s).toLowerCase().replace(/[^a-z0-9]+/g, ' ').split(' ').map((w) => w.replace(/(?<=\w{3})s$/, '')).filter((w) => w && !STOP.has(w)));
// practice items that ask for a deliberately wrong order teach the wrong thing
const WRONG_ORDER = /Which sequence (finds|starts|ranks)/;
const similar = (a, b) => { let n = 0; a.forEach((w) => { if (b.has(w)) n++; }); return n / (a.size + b.size - n || 1); };
const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const uncovered = [];
const rank = (r) => (r.id.startsWith('cqpdfx-') ? 2 : r.source_id === 'cyberquotient' ? 1 : 0);

const seen = {};
const modules = {};
let scenarios = 0, repeats = 0;
pool.slice().sort((a, b) => rank(a) - rank(b)).forEach((r) => {
  const rewrite = rewrites[r.id];
  if (!rewrite && isScenario(full(r))) { scenarios++; uncovered.push(r); return; }
  if (r.choices.length !== 4 || WRONG_ORDER.test(full(r))) return;
  const parts = rewrite ? [rewrite] : r.question_parts || [r.question];
  const key = r.source_number + '|' + norm(r.answer);
  const w = words(parts.join(' '));
  if ((seen[key] || []).some((o) => similar(o, w) >= 0.7)) { repeats++; return; }
  (seen[key] = seen[key] || []).push(w);
  const category = CATEGORY[r.category] || r.category;
  const mod = modules[r.source_number] = modules[r.source_number] || {};
  (mod[category] = mod[category] || []).push({
    category, stem: parts, options: r.choices.map((c) => c.text),
    correct_index: r.choices.findIndex((c) => c.id === r.correct_choice_id), origin: 'description'
  });
});
// a scenario whose answer has no description question at all would be lost
const lost = new Map();
uncovered.forEach((r) => { const k = r.source_number + '|' + norm(r.answer); if (!seen[k]) lost.set(k, r); });
lost.forEach((r) => console.log('NEEDS DESCRIPTION', r.id, r.source_number, r.answer, '||', full(r).slice(-260)));
// ------------------------------------------------ IAS handouts and GitHub bank
// Their numbering differs, so each question is placed by TOPIC: first by its answer (a concept
// already in Modules 01-12), then by its category. Topics outside the 12 modules go to Module 13.
const T = (number, category) => ({ number, category });
const IAS = {
  '01': (c) => T('08', /Encryption/.test(c) ? 'Wireless Terminology' : /Bluetooth/.test(c) ? 'Bluetooth Attacks' : /Security Tools/.test(c) ? 'Wireless Attack Countermeasures' : 'Wireless Network-Specific Attacks'),
  '02': (c) => T('09', /Anatomy/.test(c) ? 'Mobile Attack Anatomy' : /Guidelines/.test(c) ? 'Mobile Attack Countermeasures' : 'Mobile Platform Attack Vectors and Vulnerabilities'),
  '03': (c) => T('10', /Concepts/.test(c) ? 'IoT Concepts' : /Countermeasures/.test(c) ? 'IoT Attack Countermeasures' : 'IoT Threats and Attacks'),
  '04': (c) => T('10', /Concepts/.test(c) ? 'OT Concepts' : /Countermeasures/.test(c) ? 'OT Attack Countermeasures' : 'OT Threats and Attacks'),
  '05': (c) => T('11', /Threats/.test(c) ? 'Cloud Computing Threats' : /Computing Concepts/.test(c) ? 'Cloud Computing Concepts' : 'Container Technology'),
  '06': (c) => T('12', /Types/.test(c) ? 'Fundamentals of Penetration Testing' : /Guidelines/.test(c) ? 'Guidelines and Recommendations for Penetration Testing' : 'Strategies and Phases of Penetration Testing')
};
const GITHUB = {
  1.1: T('08', 'Wireless Terminology'), 1.2: T('08', 'Wireless Encryption'), 1.3: T('08', 'Wireless Network-Specific Attacks'), 1.4: T('08', 'Bluetooth Attacks'), 1.5: T('08', 'Wireless Attack Countermeasures'),
  2.1: T('09', 'Mobile Platform Attack Vectors and Vulnerabilities'), 2.2: T('09', 'Mobile Platform Attack Vectors and Vulnerabilities'), 2.3: T('09', 'Mobile Attack Anatomy'), 2.4: T('09', 'Mobile Platform Attack Vectors and Vulnerabilities'), 2.5: T('09', 'Mobile Attack Countermeasures'),
  3.1: T('10', 'IoT Concepts'), 3.2: T('10', 'IoT Concepts'), 3.3: T('10', 'IoT Threats and Attacks'), 3.4: T('10', 'IoT Threats and Attacks'), 3.5: T('10', 'IoT Attack Countermeasures'),
  4.1: T('10', 'OT Concepts'), 4.2: T('10', 'OT Concepts'), 4.3: T('10', 'OT Threats and Attacks'), 4.4: T('10', 'OT Threats and Attacks'), 4.5: T('10', 'OT Attack Countermeasures'),
  5.1: T('11', 'Cloud Computing Concepts'), 5.2: T('11', 'Cloud Attack Countermeasures'), 5.3: T('11', 'Cloud Computing Threats'), 5.4: T('11', 'Cloud Computing Threats'), 5.5: T('11', 'Container Technology'), 5.6: T('11', 'Cloud Attack Countermeasures'),
  6.1: T('12', 'Guidelines and Recommendations for Penetration Testing'), 6.2: T('12', 'Fundamentals of Penetration Testing'), 6.3: T('12', 'Strategies and Phases of Penetration Testing'), 6.4: T('12', 'Strategies and Phases of Penetration Testing'), 6.5: T('12', 'Strategies and Phases of Penetration Testing'), 6.6: T('13', 'Active Directory and Identity'), 6.7: T('12', 'Guidelines and Recommendations for Penetration Testing'),
  7.1: T('13', 'Firewalls, IDS, VPN and Honeypots'), 7.2: T('13', 'Firewalls, IDS, VPN and Honeypots'), 7.3: T('13', 'Firewalls, IDS, VPN and Honeypots'), 7.4: T('06', 'Sniffing Techniques'), 7.5: T('06', 'DoS and DDoS Attacks'),
  8.1: T('13', 'Operating Systems and Servers'), 8.2: T('13', 'Operating Systems and Servers'), 8.3: T('13', 'Operating Systems and Servers'), 8.4: T('13', 'Operating Systems and Servers'),
  9.1: T('02', 'Reconnaissance and Ethical Hacking Tools'), 9.2: T('02', 'Reconnaissance and Ethical Hacking Tools'), 9.3: T('02', 'Reconnaissance and Ethical Hacking Tools'), 9.4: T('03', 'Vulnerability Assessment'),
  '10.1': T('07', 'Web Server Attacks'), 10.2: T('07', 'Web Application Threats and Attacks'), 10.3: T('07', 'Web Application Threats and Attacks'), 10.4: T('06', 'Session Hijacking Attacks'), 10.5: T('07', 'SQL Injection Attacks'),
  11.1: T('13', 'Active Directory and Identity'), 11.2: T('13', 'Active Directory and Identity'), 11.3: T('13', 'Active Directory and Identity'), 11.4: T('04', 'Password Cracking Techniques'),
  12.1: T('01', 'Cryptography Concepts'), 12.2: T('01', 'Cryptography Concepts'), 12.3: T('01', 'Cryptography Concepts'), 12.4: T('01', 'Cryptography Concepts'), 12.5: T('01', 'Cryptography Concepts'),
  13.1: T('03', 'Malware and its Types'), 13.2: T('03', 'Malware and its Types'), 13.3: T('03', 'Malware and its Types'), 13.4: T('03', 'Threats and Threat Sources'), 13.5: T('13', 'Incident Response and Forensics'),
  14.1: T('01', 'Information Security Laws, Regulations, and Standards'), 14.2: T('02', 'Ethical Hacking Concepts, Scope, and Limitations'), 14.3: T('13', 'Risk Management'), 14.4: T('13', 'AI Security')
};
// Categories of the GitHub bank that hold unrelated topics: decide these by keywords instead.
const MIXED = /^(12\.1 Symmetric Cryptography|1\.1 Wi-Fi Standards|14\.1 Legal Frameworks and Regulatory|14\.2 Professional Ethics|13\.4 Cyber Threat Intelligence Frameworks|7\.1 Network Perimeter)/;
const KEYWORDS = [
  [/kill chain/i, T('02', 'Cyber Kill Chain, TTPs, and Indicators of Compromise')],
  [/wi-?fi|wireless|802\.1[15]|\bWPA|\bWEP\b|SSID|access point/i, T('08', 'Wireless Terminology')],
  [/bluetooth/i, T('08', 'Bluetooth Attacks')],
  [/prompt injection|\bLLM|machine learning|artificial intelligence|\bAI\b|deepfake/i, T('13', 'AI Security')],
  [/firewall|honeypot|\bIDS\b|\bIPS\b|snort|evasion|tunnel/i, T('13', 'Firewalls, IDS, VPN and Honeypots')],
  [/phishing|social engineer|piggyback|tailgat|dumpster|impersonat|insider|identity theft|pretext/i, T('05', 'Social Engineering Techniques')],
  [/malware|virus|trojan|worm|ransomware|rootkit|backdoor|spyware|botnet/i, T('03', 'Malware and its Types')],
  [/cvss|\bCVE\b|vulnerability (scan|assess)/i, T('03', 'Vulnerability Assessment')],
  [/footprint|reconnaissance|osint|whois|google|dork|nmap|enumerat|harvest/i, T('02', 'Reconnaissance and Ethical Hacking Tools')],
  [/password|hash crack|credential|kerberos/i, T('04', 'Password Cracking Techniques')],
  [/sniff|arp |mac flood|packet/i, T('06', 'Sniffing Techniques')],
  [/denial.of.service|ddos|flood/i, T('06', 'DoS and DDoS Attacks')],
  [/session/i, T('06', 'Session Hijacking Attacks')],
  [/sql/i, T('07', 'SQL Injection Attacks')],
  [/web|xss|cross-site|owasp|http/i, T('07', 'Web Application Threats and Attacks')],
  [/encrypt|cipher|cryptograph|certificate|\bPKI\b/i, T('01', 'Cryptography Concepts')],
  [/\bact\b|regulation|GDPR|HIPAA|PCI|ISO.IEC|compliance|\blaw\b|copyright/i, T('01', 'Information Security Laws, Regulations, and Standards')],
  [/kill chain|indicator of compromise|\bIoC\b|threat intelligence|\bTTP/i, T('02', 'Cyber Kill Chain, TTPs, and Indicators of Compromise')],
  [/hacker|hacking|ethic/i, T('02', 'Hacking Concepts and Hacker Classes')]
];

const STORY_EXTRA = /^(During|While|You |Your |As an? |In an? (organization|company|corporate|recent))|\b(an?|the)\s+([\w-]+\s+){0,2}(attacker|hacker|adversary|analyst|investigator|hunter|auditor|engineer|administrator|tester|developer|team|organi[sz]ation|company|employee|researcher|consultant|responder|student|manager|firm)\b[^?]*\b(discovers?|discovered|observes?|observed|notices?|noticed|wants|needs|is |was |has |executes?|executed|runs|performs?|performed|identifies|identified|intercepts?|receives?|deploys?|deployed|configures?|configured|uses|used|sends?|gains?|captures?|attempts?)/i;
const clean = (s) => String(s || '').replace(/\*\*|`/g, '').replace(/\s+/g, ' ').trim();
function shorten(text) {
  const t = clean(String(text || '').replace(/^#+.*$/gm, ' '));
  if (t.length <= 420) return t;
  const cut = t.slice(0, 420), end = cut.lastIndexOf('. ');
  return end > 120 ? cut.slice(0, end + 1) : cut + '…';
}
const NUMERIC = /^(?:(?:tcp|udp)\s*)?(?:port\s*)?\$?\d[\d.,]*(?:\s*(?:to|-|–)\s*\d[\d.]*)?(?:\s*(?:bits?|%))?$/i;
const SENTENCE = /^(do not|never|always|use|disable|enable|allow|avoid|monitor|implement|ensure|apply|to|it|they|schedule|keep|change|set|configure|conduct|verify|check|store|share|review|perform|maintain|locate|install|create|follow|prevent|submit|test|code|build)\b/i;
const shape = (a) => NUMERIC.test(a) ? 'number' : a.split(' ').length > 7 || (a.split(' ').length > 2 && SENTENCE.test(a)) ? 'statement' : 'term';
// extra banks only: a plain question, with nobody in it
const OPENER = /^(Which|What|Identify|In |How|Why|When|Where|Under|At |On |To |Name|Define|According|The )/;
const plainQuestion = (q) => OPENER.test(q) && q.length <= 340 && !/\b(he|she|his|her|him|your|you)\b/i.test(q) && !isScenario(q) && !STORY_EXTRA.test(q);

// where each answer already lives in Modules 01-12
const home = {};
Object.keys(modules).forEach((number) => Object.keys(modules[number]).forEach((category) => {
  modules[number][category].forEach((q) => { const k = norm(q.options[q.correct_index]); if (shape(q.options[q.correct_index]) === 'term' && !home[k]) home[k] = T(number, category); });
}));
const stems = new Set();
Object.values(modules).forEach((m) => Object.values(m).forEach((list) => list.forEach((q) => stems.add(norm(q.stem.join(' '))))));

const extra = { ias_handouts: 0, cyberq_github: 0, scenario: 0, unusable: 0, repeat: 0 };
const added = [];
Object.values(D.byId).filter((r) => r.source_id === 'ias_handouts' || r.source_id === 'cyberq_github')
  .sort((a, b) => (a.source_id === b.source_id ? 0 : a.source_id === 'ias_handouts' ? -1 : 1))
  .forEach((r) => {
    if (!r.exam_eligible || r.answer_list || !r.choices || r.choices.length !== 4) { extra.unusable++; return; }
    // the dump entries without a real explanation, and "which statement is true" items whose redrawn
    // choices could also be true, are left out: they can only be guessed
    if (r.placeholder_explanation || (r.source_id === 'cyberq_github' && /\b(statements?|sentences?)\b[^?]*\?|\b(is|are) (TRUE|FALSE)\b/.test(full(r)))) { extra.unusable++; return; }
    const answer = clean(r.answer);
    // handout "identify the term" items: the quoted definition is the question
    const stem = r.question_quote ? 'Which term is described here? “' + clean(r.question_quote) + '”' : clean(full(r));
    if (!r.question_quote && !plainQuestion(stem)) { extra.scenario++; return; }
    const topic = stem + ' ' + answer;
    let target = shape(answer) === 'term' ? home[norm(answer)] : null;
    if (!target && r.source_id === 'ias_handouts') target = IAS[r.source_number](r.category);
    if (!target && r.source_id === 'cyberq_github' && /kill chain/i.test(topic)) target = KEYWORDS[0][1];
    if (!target && MIXED.test(r.category)) target = (KEYWORDS.find((k) => k[0].test(topic)) || [0, T('13', 'Mixed Topics')])[1];
    if (!target) {
      const code = (r.category.match(/^(\d+\.\d+)/) || [])[1];
      target = GITHUB[code] || T('13', 'Mixed Topics');
    }
    const key = target.number + '|' + norm(answer), w = words(stem);
    if (stems.has(norm(stem)) || (seen[key] || []).some((o) => similar(o, w) >= 0.7)) { extra.repeat++; return; }
    stems.add(norm(stem));
    (seen[key] = seen[key] || []).push(w);
    const q = {
      category: target.category, stem: [stem], options: r.choices.map((c) => clean(c.text)),
      correct_index: r.choices.findIndex((c) => c.id === r.correct_choice_id), origin: 'description',
      note: shorten(r.explanation)
    };
    const mod = modules[target.number] = modules[target.number] || {};
    (mod[target.category] = mod[target.category] || []).push(q);
    added.push({ q, number: target.number, source: r.source_id, id: r.id });
    extra[r.source_id]++;
  });

// The GitHub bank's wrong choices were drawn from unrelated answers: redraw them from the same topic.
// A question without three sensible alternatives is left out rather than given nonsense ones.
const PORTS = ['21', '22', '23', '25', '53', '80', '110', '123', '143', '161', '389', '443', '445', '636', '3389'];
const CVSS = ['0.1 to 3.9', '4.0 to 6.9', '7.0 to 8.9', '9.0 to 10.0'];
let dropped = 0;
// A question already published keeps its wrong choices: its id comes from them, and saved exams and history use the id.
const renamed = (x) => (x === '-flood' ? '--flood' : x.startsWith('>host-t') ? 'host -t a hackeddomain.com' : x.replace('0x1 fffffffff', '0x1fffffffff').replace(/filtering devic$/, 'filtering device').replace('HIPPA/PHI', 'HIPAA/PHI').replace(/\$n = p[\s\S]*?q\$/, 'n = p × q'));
const published = new Map();
const previous = fs.readFileSync(path.join(root, 'data', 'description-data.js'), 'utf8');
JSON.parse(previous.slice(previous.indexOf('= {') + 2, previous.lastIndexOf(';'))).modules.forEach((m) => m.questions.forEach((q) => {
  const options = q.options.map(renamed);
  published.set(q.stem.join(' ') + '|' + options[q.correct_index], { options, id: q.id_options || q.options });
}));
const bag = (x) => norm(x).split(' ').sort().join(' ');
added.filter((a) => a.source === 'cyberq_github').forEach((a) => {
  const answer = a.q.options[a.q.correct_index], kind = shape(answer), len = answer.length;
  const rnd = D.seeded(a.id), stem = a.q.stem[0];
  const kept = published.get(stem + '|' + answer);
  // written wrong choices replace the published ones; the id keeps coming from the first published set
  if (D.byId[a.id].written_choices) {
    if (kept && kept.id.join('|') !== a.q.options.join('|')) a.q.id_options = kept.id;
    return;
  }
  if (kept && new Set(kept.options.map(bag)).size === kept.options.length) {
    a.q.options = kept.options;
    a.q.correct_index = kept.options.indexOf(answer);
    return;
  }
  const answersIn = (list) => list.map((q) => q.options[q.correct_index]);
  let pool;
  if (kind === 'number' && /cvss/i.test(stem) && /\d\s*(to|-|–)\s*\d/.test(answer)) pool = D.shuffle(CVSS, rnd);
  else if (kind === 'number') {
    const prefix = (answer.match(/^\D*/) || [''])[0];
    pool = /\bport\b/i.test(stem) && /\d+$/.test(answer) ? D.shuffle(PORTS, rnd).map((n) => prefix + n) : [];
  } else {
    pool = D.shuffle(answersIn(modules[a.number][a.q.category]), rnd).concat(
      D.shuffle(answersIn(Object.values(modules[a.number]).flat()), rnd).sort((x, y) => Math.abs(x.length - len) - Math.abs(y.length - len)));
  }
  const digits = (x) => x.replace(/\D/g, '');
  const picked = [], used = [norm(answer)];
  pool.forEach((x) => {
    const k = norm(x);
    const clash = kind === 'number' ? digits(x) === digits(answer) || used.includes(k) : used.some((u) => u === k || u.includes(k) || k.includes(u) || bag(u) === bag(k));
    if (picked.length < 3 && (shape(x) === kind || CVSS.includes(x)) && !clash) { used.push(k); picked.push(x); }
  });
  if (picked.length < 3) {
    const list = modules[a.number][a.q.category];
    list.splice(list.indexOf(a.q), 1);
    if (!list.length) delete modules[a.number][a.q.category];
    dropped++;
    return;
  }
  const options = D.shuffle([answer, ...picked], rnd);
  a.q.options = options;
  a.q.correct_index = options.indexOf(answer);
});
extra.cyberq_github -= dropped;
extra.unusable += dropped;
TITLES['13'] = 'Other Topics (outside Modules 01–12)';
console.log('added from IAS', extra.ias_handouts, '· from GitHub', extra.cyberq_github, '· skipped: scenario', extra.scenario, 'not multiple choice', extra.unusable, 'repeat', extra.repeat);

const missing = Object.keys(rewrites).filter((id) => !D.byId[id]);
if (missing.length) { console.error('Rewrites point to unknown questions: ' + missing.join(', ')); process.exit(1); }

const out = Object.keys(modules).sort().map((number) => ({
  number, title: TITLES[number], file: 'description-data.js',
  questions: Object.values(modules[number]).flat().map((q, i) => Object.assign({ number: i + 1 }, q))
}));
fs.writeFileSync(path.join(root, 'data', 'description-data.js'),
  '/* GENERATED by tools/build-description-data.js — edit the two sources or content/description-rewrites.js instead. */\n' +
  'window.DESCRIPTION_SOURCE = ' + JSON.stringify({ source_id: 'cyberq_desc', modules: out }, null, 1) + ';\n');
out.forEach((m) => console.log(`Module ${m.number}: ${m.questions.length}  ${m.title}`));
console.log(`Total ${out.reduce((a, m) => a + m.questions.length, 0)} · scenarios dropped ${scenarios} · repeats merged ${repeats}`);
