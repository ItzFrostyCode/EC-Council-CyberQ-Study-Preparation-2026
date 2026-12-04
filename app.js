/**
 * EC-Council CyberQ Study Preparation 2026 - Master Application Engine
 * Sourced from 19 Verified GitHub Repositories (1,176 Master Questions)
 * Features:
 *  - Inkless UI/UX minimal design architecture
 *  - Clickable Category Tabs with live question counts
 *  - Vendor/Technology dropdown filter
 *  - Real-time Instant Search
 *  - Seamless Light / Dark Mode Toggle
 *  - Passive Reading Progress Bar
 */

(function () {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. STATE & CONSTANTS
  // --------------------------------------------------------------------------
  let allQuestions = [];
  let referenceData = {};
  let currentCategory = 'all'; // 'all', 1..14, or 'ref-tables', 'ref-glossary', 'ref-inventory', 'ref-qc'
  let currentVendor = 'all';
  let searchQuery = '';

  const CATEGORY_DEFINITIONS = [
    { id: 1, title: 'Wireless Networking and Security', part: 'I', desc: '802.11 standards, WPA2/WPA3-SAE, 802.1X/EAP, Evil Twin, deauth, PMKID, Bluetooth, BLE, RFID, NFC, and wireless auditing toolkits.' },
    { id: 2, title: 'Mobile Platforms and Application Security', part: 'I', desc: 'Android vs. iOS architecture, sandboxing, Magisk systemless rooting vs. jailbreaking, MobSF, Frida, JADX, and MDM controls.' },
    { id: 3, title: 'Internet of Things (IoT) Security', part: 'I', desc: 'IoT protocols (MQTT, CoAP, Zigbee, Z-Wave), UART/JTAG/SPI/I2C hardware interfaces, Binwalk firmware extraction, and Mirai botnet analysis.' },
    { id: 4, title: 'Operational Technology (OT), ICS, and SCADA Security', part: 'I', desc: 'Purdue Model (Levels 0–5), PLCs, RTUs, DCS, HMIs, Modbus TCP (port 502), DNP3, Siemens S7, and Level 3.5 IDMZ segmentation.' },
    { id: 5, title: 'Cloud Computing Threats and Countermeasures', part: 'I', desc: 'IaaS/PaaS/SaaS Shared Responsibility, AWS/Azure/GCP IAM misconfigurations, S3 bucket exposures, SSRF / IMDSv2 token mandates, and container security.' },
    { id: 6, title: 'Penetration Testing Fundamentals', part: 'I', desc: 'Rules of Engagement (RoE), CFAA, OSSTMM, NIST SP 800-115, PTES, CPENT multi-tier network pivoting (Chisel, Ligolo-ng), and Active Directory attack graphs.' },
    { id: 7, title: 'Network Security and Infrastructure', part: 'II', desc: 'Stateful vs. NGFW firewalls, evasion (IP fragmentation, decoys), IDS/IPS, VPNs (IPsec, WireGuard), ARP spoofing, and DoS/DDoS mitigation.' },
    { id: 8, title: 'Operating Systems and Server Technologies', part: 'II', desc: 'Windows SAM, LSASS, NTDS.dit, Linux SUID/capabilities, Mimikatz credential extraction, system hardening, and Windows Event IDs 4624/4625/4688/7045.' },
    { id: 9, title: 'Reconnaissance, Scanning, and Vulnerability Assessment', part: 'II', desc: 'OSINT, WHOIS, DNS reconnaissance, Nmap scan flags (-sS, -sT, -sN, -sF, -sX), port enumeration, and CVSS v3.1 vector calculations.' },
    { id: 10, title: 'Web Servers, Web Applications, and Databases', part: 'II', desc: 'Web server hardening (Apache, Nginx, IIS), OWASP Top 10, Reflected/Stored/DOM XSS, CSRF tokens, session hijacking, and SQL injection (In-band, Inferential, Out-of-band).' },
    { id: 11, title: 'Identity, Authentication, and Access Management', part: 'II', desc: 'MFA factors, Active Directory Kerberos protocol internals (AS-REQ, AS-REP, TGS-REQ, TGS-REP), Pass-the-Hash, and DAC vs. MAC vs. RBAC vs. ABAC.' },
    { id: 12, title: 'Cryptography and Public Key Infrastructure', part: 'II', desc: 'Symmetric ciphers (AES-GCM, AES-CBC), asymmetric (RSA, ECC), hashing (SHA-2/3), PKI (X.509, CRL, OCSP stapling), and TLS 1.2 vs. TLS 1.3.' },
    { id: 13, title: 'Malware, Threat Intelligence, and Incident Response', part: 'II', desc: 'Malware taxonomy (trojans, ransomware, rootkits), living-off-the-land (LOLBins), PE header analysis, Lockheed Martin Kill Chain, MITRE ATT&CK, and NIST IR lifecycle.' },
    { id: 14, title: 'Governance, Risk, Ethics, and Emerging Security Topics', part: 'II', desc: 'Privacy laws (GDPR, HIPAA, PCI DSS), EC-Council Code of Ethics, NIST SP 800-30 risk management, STRIDE threat modeling, and Artificial Intelligence security threats.' }
  ];

  // --------------------------------------------------------------------------
  // 2. DOM ELEMENTS
  // --------------------------------------------------------------------------
  const htmlRoot = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const themeText = document.getElementById('themeText');
  const progressFill = document.getElementById('progressFill');
  const searchInput = document.getElementById('searchInput');
  const clearSearchBtn = document.getElementById('clearSearchBtn');
  const vendorSelect = document.getElementById('vendorSelect');
  const categoryPillsList = document.getElementById('categoryPillsList');
  const questionsFeed = document.getElementById('questionsFeed');
  const referenceSection = document.getElementById('referenceSection');
  const categoryHero = document.getElementById('categoryHero');
  const catEyebrow = document.getElementById('catEyebrow');
  const catTitle = document.getElementById('catTitle');
  const catDesc = document.getElementById('catDesc');
  const renderedCount = document.getElementById('renderedCount');
  const totalQuestionsStat = document.getElementById('totalQuestionsStat');
  const currentViewIndicator = document.getElementById('currentViewIndicator');

  // --------------------------------------------------------------------------
  // 3. THEME TOGGLE LOGIC
  // --------------------------------------------------------------------------
  const THEME_STORAGE_KEY = 'cyberq_theme_pref';

  function initTheme() {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    const theme = (saved === 'light' || saved === 'dark') ? saved : 'dark';
    applyTheme(theme);
  }

  function applyTheme(theme) {
    htmlRoot.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="color-scheme"]');
    if (metaTheme) metaTheme.setAttribute('content', theme);
    if (themeText) themeText.textContent = theme === 'dark' ? 'Light Mode' : 'Dark Mode';
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', theme === 'light' ? 'true' : 'false');
      themeToggle.setAttribute('title', `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`);
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      const current = htmlRoot.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch (e) {}
    });
  }

  // --------------------------------------------------------------------------
  // 4. READING PROGRESS TRACKER (PASSIVE SCROLL)
  // --------------------------------------------------------------------------
  function updateProgress() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    if (scrollHeight > 0 && progressFill) {
      const pct = Math.min(100, Math.max(0, Math.round((scrollTop / scrollHeight) * 100)));
      progressFill.style.width = pct + '%';
    }
  }
  window.addEventListener('scroll', updateProgress, { passive: true });

  // --------------------------------------------------------------------------
  // 5. DATA INITIALIZATION & POPULATION
  // --------------------------------------------------------------------------
  async function loadData() {
    // 1. Load Questions
    if (window.CYBERQ_QUESTIONS && Array.isArray(window.CYBERQ_QUESTIONS)) {
      allQuestions = window.CYBERQ_QUESTIONS;
    } else {
      try {
        const res = await fetch('./questions.json');
        allQuestions = await res.json();
      } catch (err) {
        console.error('Failed to load questions.json', err);
      }
    }

    // 2. Load References
    if (window.CYBERQ_REFERENCE && typeof window.CYBERQ_REFERENCE === 'object') {
      referenceData = window.CYBERQ_REFERENCE;
    } else {
      try {
        const res = await fetch('./reference_data.json');
        referenceData = await res.json();
      } catch (err) {
        console.error('Failed to load reference_data.json', err);
      }
    }

    if (totalQuestionsStat) {
      totalQuestionsStat.textContent = `${allQuestions.length.toLocaleString()} Questions`;
    }

    buildVendorDropdown();
    buildCategoryPills();
    renderFilteredView();
  }

  // Populate Vendor Dropdown
  function buildVendorDropdown() {
    if (!vendorSelect) return;
    const vendorMap = {};
    allQuestions.forEach(q => {
      const v = q.vendor_technology || 'Vendor-neutral';
      vendorMap[v] = (vendorMap[v] || 0) + 1;
    });

    const sortedVendors = Object.entries(vendorMap).sort((a, b) => b[1] - a[1]);

    vendorSelect.innerHTML = '<option value="all">All Vendors / Technologies</option>';
    sortedVendors.forEach(([vendor, count]) => {
      const opt = document.createElement('option');
      opt.value = vendor;
      opt.textContent = `${vendor} (${count})`;
      vendorSelect.appendChild(opt);
    });

    vendorSelect.addEventListener('change', function () {
      currentVendor = this.value;
      renderFilteredView();
    });
  }

  // Populate Category Pills with Live Counts
  function buildCategoryPills() {
    if (!categoryPillsList) return;
    categoryPillsList.innerHTML = '';

    // Calculate count per category
    const countMap = {};
    allQuestions.forEach(q => {
      countMap[q.category_id] = (countMap[q.category_id] || 0) + 1;
    });

    // 1. "All Questions" Pill
    const allBtn = createPillBtn('all', 'All Questions', allQuestions.length, currentCategory === 'all');
    categoryPillsList.appendChild(allBtn);

    // 2. 14 Categories Pills
    CATEGORY_DEFINITIONS.forEach(cat => {
      const count = countMap[cat.id] || 0;
      const label = `${String(cat.id).padStart(2, '0')}. ${cat.title.split(' ')[0]}`;
      const btn = createPillBtn(String(cat.id), label, count, currentCategory === String(cat.id), cat.title);
      categoryPillsList.appendChild(btn);
    });

    // 3. Reference Pills
    const refMatricesBtn = createPillBtn('ref-tables', 'Comparison Tables', 6, currentCategory === 'ref-tables');
    const refGlossaryBtn = createPillBtn('ref-glossary', 'Glossary', 80, currentCategory === 'ref-glossary');
    const refInventoryBtn = createPillBtn('ref-inventory', 'Repositories', 19, currentCategory === 'ref-inventory');
    const refQcBtn = createPillBtn('ref-qc', 'Contradictions', 6, currentCategory === 'ref-qc');

    categoryPillsList.appendChild(refMatricesBtn);
    categoryPillsList.appendChild(refGlossaryBtn);
    categoryPillsList.appendChild(refInventoryBtn);
    categoryPillsList.appendChild(refQcBtn);
  }

  function createPillBtn(catId, label, count, isActive, tooltip = '') {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `cat-pill-btn ${isActive ? 'active' : ''}`;
    btn.setAttribute('data-cat-id', catId);
    if (tooltip) btn.setAttribute('title', tooltip);

    btn.innerHTML = `<span>${escapeHtml(label)}</span> <span class="cat-pill-count">(${count})</span>`;

    btn.addEventListener('click', function () {
      selectCategory(catId);
    });

    return btn;
  }

  function selectCategory(catId) {
    currentCategory = catId;
    
    // Update active class on pills
    const allPills = categoryPillsList.querySelectorAll('.cat-pill-btn');
    allPills.forEach(p => {
      p.classList.toggle('active', p.getAttribute('data-cat-id') === String(catId));
    });

    renderFilteredView();

    // Scroll to top of main view smoothly
    if (categoryHero) {
      const topOffset = categoryHero.offsetTop - 120;
      window.scrollTo({ top: Math.max(0, topOffset), behavior: 'smooth' });
    }
  }

  // --------------------------------------------------------------------------
  // 6. RENDER FILTERED VIEW (Inkless Architecture)
  // --------------------------------------------------------------------------
  function renderFilteredView() {
    // Check if reference section selected
    if (currentCategory.startsWith('ref-')) {
      if (questionsFeed) questionsFeed.style.display = 'none';
      if (referenceSection) referenceSection.style.display = 'block';
      renderReferenceView(currentCategory);
      return;
    }

    if (questionsFeed) questionsFeed.style.display = 'block';
    if (referenceSection) referenceSection.style.display = 'none';

    // Filter questions
    const qTerm = searchQuery.toLowerCase().trim();
    let filtered = allQuestions;

    // Filter by Category
    if (currentCategory !== 'all') {
      const cid = parseInt(currentCategory, 10);
      filtered = filtered.filter(q => q.category_id === cid);
    }

    // Filter by Vendor
    if (currentVendor !== 'all') {
      filtered = filtered.filter(q => q.vendor_technology === currentVendor);
    }

    // Filter by Search Query
    if (qTerm) {
      filtered = filtered.filter(q => {
        return (
          q.question.toLowerCase().includes(qTerm) ||
          q.answer.toLowerCase().includes(qTerm) ||
          q.explanation.toLowerCase().includes(qTerm) ||
          (q.vendor_technology && q.vendor_technology.toLowerCase().includes(qTerm)) ||
          (q.subcategory && q.subcategory.toLowerCase().includes(qTerm)) ||
          (q.source && q.source.toLowerCase().includes(qTerm))
        );
      });
    }

    // Update Hero Banner
    updateHeroBanner(filtered.length);

    // Render Question Cards
    renderQuestionCards(filtered);
  }

  function updateHeroBanner(count) {
    if (renderedCount) renderedCount.textContent = count.toLocaleString();

    if (currentCategory === 'all') {
      if (catEyebrow) catEyebrow.textContent = 'ALL REPOSITORIES QUESTION BANK';
      if (catTitle) catTitle.textContent = currentVendor !== 'all' ? `Questions Filtered by Vendor: ${currentVendor}` : 'Complete EC-Council CyberQ Study Reviewer';
      if (catDesc) catDesc.textContent = '1,176 verified study entries extracted across all 19 inspected repositories. Minimalist inkless format with direct Questions, definitive Answers, and technical Explanations.';
      if (currentViewIndicator) currentViewIndicator.textContent = currentVendor !== 'all' ? `Vendor: ${currentVendor}` : 'All Categories';
    } else {
      const cid = parseInt(currentCategory, 10);
      const catDef = CATEGORY_DEFINITIONS.find(c => c.id === cid);
      if (catDef) {
        if (catEyebrow) catEyebrow.textContent = `CATEGORY ${String(catDef.id).padStart(2, '0')} · PART ${catDef.part}`;
        if (catTitle) catTitle.textContent = `${String(catDef.id).padStart(2, '0')}. ${catDef.title}`;
        if (catDesc) catDesc.textContent = catDef.desc;
        if (currentViewIndicator) currentViewIndicator.textContent = `Cat ${String(catDef.id).padStart(2, '0')}: ${catDef.title.split(' ')[0]}`;
      }
    }
  }

  function renderQuestionCards(questions) {
    if (!questionsFeed) return;

    if (questions.length === 0) {
      questionsFeed.innerHTML = `
        <div class="empty-results">
          <h3>No matching questions found</h3>
          <p>No questions matched your active filter or search query. Try clearing the search bar or changing the vendor selection.</p>
        </div>
      `;
      return;
    }

    // Group by subcategory if inside a specific category
    const isSingleCat = currentCategory !== 'all';
    let html = '';
    let lastSubcat = null;

    questions.forEach((q, idx) => {
      // Subcategory divider header
      if (isSingleCat && q.subcategory && q.subcategory !== lastSubcat) {
        lastSubcat = q.subcategory;
        html += `
          <div class="subcat-header-block">
            <h3 class="subcat-title">${escapeHtml(lastSubcat)}</h3>
          </div>
        `;
      }

      // Exam-style card. Dataset text is cleaned for display only (no emoji, Markdown rendered,
      // "Option B is incorrect" notes shown as plain reasons) by the shared formatter in js/core/format.js.
      const fmt = window.CQ || {};
      const inlineText = (t) => (fmt.mdInline ? fmt.mdInline(t) : escapeHtml(t));
      const parts = fmt.splitExplanation ? fmt.splitExplanation(q.explanation) : { main: q.explanation, others: '' };
      const mainHtml = fmt.md ? fmt.md(parts.main) : `<p>${escapeHtml(parts.main)}</p>`;
      const othersHtml = parts.others && fmt.md ? fmt.md(parts.others).replace(/^<p class="md-h">[^<]*<\/p>/, '') : '';
      html += `
        <article class="study-card" id="q-${q.id}">
          <div class="card-top-row">
            <span class="entry-index">Question ${q.id}</span>
            <span class="entry-category-chip">${escapeHtml(q.subcategory || q.category || '')}</span>
          </div>

          <div class="question-block">
            <h2 class="q-body">${inlineText(q.question)}</h2>
          </div>

          <div class="answer-callout">
            <div class="a-label-strip">Answer</div>
            <div class="a-body">${inlineText(q.answer)}</div>
          </div>

          <div class="explanation-block">
            <div class="exp-label">Explanation</div>
            <div class="exp-body">${mainHtml}</div>
          </div>
          ${othersHtml ? `
          <div class="explanation-block explanation-others">
            <div class="exp-label">${fmt.OTHER_ANSWERS_HEADING || 'Why the other answers are wrong'}</div>
            <div class="exp-body">${othersHtml}</div>
          </div>` : ''}

          <footer class="card-bottom-strip">
            <div class="meta-chip">
              <span class="meta-chip-k">Vendor</span>
              <span class="meta-chip-v">${escapeHtml(q.vendor_technology || 'Vendor-neutral')}</span>
            </div>
            <div class="meta-chip">
              <span class="meta-chip-k">Source</span>
              <span class="meta-chip-v">${escapeHtml(q.source || 'Verified Source')}</span>
            </div>
            <div class="meta-chip">
              <span class="meta-chip-k">Status</span>
              <span class="meta-chip-v">${escapeHtml(q.version_status || 'Current')}</span>
            </div>
          </footer>
        </article>
      `;
    });

    questionsFeed.innerHTML = html;
  }

  // --------------------------------------------------------------------------
  // 7. RENDER REFERENCE VIEWS (TABLES, GLOSSARY, INVENTORY, QC)
  // --------------------------------------------------------------------------
  function renderReferenceView(refKey) {
    if (!referenceSection) return;

    if (refKey === 'ref-tables') {
      if (catEyebrow) catEyebrow.textContent = 'REFERENCE APPENDIX';
      if (catTitle) catTitle.textContent = 'Cross-Vendor & Technology Comparison Matrices';
      if (catDesc) catDesc.textContent = '6 high-yield comparative reference matrices covering Wi-Fi Standards, Mobile Architecture, IoT Protocols, Industrial OT Protocols, Cloud Shared Responsibility, and PenTest Methodologies.';
      if (currentViewIndicator) currentViewIndicator.textContent = 'Comparison Matrices';

      const tables = referenceData.tables || {};
      const titles = {
        wireless: 'Wi-Fi Security Standards Comparison (WEP vs. WPA vs. WPA2 vs. WPA3)',
        mobile: 'Mobile Security Architectural Comparison (Google Android vs. Apple iOS)',
        iot: 'Internet of Things (IoT) Communication Protocols Matrix',
        ot: 'Operational Technology (OT) & Industrial Protocols Matrix',
        cloud: 'Cloud Security Shared Responsibility Matrix (IaaS vs. PaaS vs. SaaS)',
        pentest: 'Penetration Testing Methodologies Comparison (OSSTMM, NIST, PTES, CPENT)'
      };

      let html = '';
      for (const [key, tdata] of Object.entries(tables)) {
        html += `
          <div class="ref-table-block">
            <h3 class="ref-table-title">${escapeHtml(titles[key] || key.toUpperCase())}</h3>
            <div class="inkless-table-wrapper">
              <table class="inkless-table">
                <thead>
                  <tr>${tdata.headers.map(h => `<th>${escapeHtml(h)}</th>`).join('')}</tr>
                </thead>
                <tbody>
                  ${tdata.rows.map(r => `<tr>${r.map(c => `<td>${escapeHtml(c)}</td>`).join('')}</tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>
        `;
      }
      referenceSection.innerHTML = html;

    } else if (refKey === 'ref-glossary') {
      if (catEyebrow) catEyebrow.textContent = 'REFERENCE APPENDIX';
      if (catTitle) catTitle.textContent = 'Alphabetical Cybersecurity Glossary';
      if (catDesc) catDesc.textContent = '80 vital cybersecurity acronyms, tools, and technical protocol definitions cross-referenced to CyberQ exam syllabus requirements.';
      if (currentViewIndicator) currentViewIndicator.textContent = 'Glossary (80)';

      const glossary = referenceData.glossary || [];
      let html = '<div class="glossary-flow-grid">';
      glossary.forEach(item => {
        html += `
          <div class="glossary-card">
            <h4 class="glossary-term">${escapeHtml(item.term)}</h4>
            <p class="glossary-def">${escapeHtml(item.def)}</p>
          </div>
        `;
      });
      html += '</div>';
      referenceSection.innerHTML = html;

    } else if (refKey === 'ref-inventory') {
      if (catEyebrow) catEyebrow.textContent = 'SOURCE AUDIT';
      if (catTitle) catTitle.textContent = '19 Inspected Source Repositories Inventory';
      if (catDesc) catDesc.textContent = 'Complete audit inventory of the 19 public GitHub repositories inspected, extracted, and synthesized into this study platform.';
      if (currentViewIndicator) currentViewIndicator.textContent = 'Repositories (19)';

      const inv = referenceData.inventory || [];
      let html = `
        <div class="inkless-table-wrapper">
          <table class="inkless-table">
            <thead>
              <tr><th>#</th><th>Repository</th><th>Scope</th><th>License</th><th>Updated</th><th>Status & Extraction</th></tr>
            </thead>
            <tbody>
              ${inv.map(r => `
                <tr>
                  <td><strong>${String(r.num).padStart(2, '0')}</strong></td>
                  <td><code>${escapeHtml(r.repo)}</code></td>
                  <td>${escapeHtml(r.version)}</td>
                  <td><span class="vendor-badge">${escapeHtml(r.license)}</span></td>
                  <td>${escapeHtml(r.updated)}</td>
                  <td>${escapeHtml(r.type)}<br><small style="color:var(--ans-accent);">✓ ${escapeHtml(r.status)}</small></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
      referenceSection.innerHTML = html;

    } else if (refKey === 'ref-qc') {
      if (catEyebrow) catEyebrow.textContent = 'TECHNICAL VERIFICATION';
      if (catTitle) catTitle.textContent = 'Quality Control & Contradiction Resolution';
      if (catDesc) catDesc.textContent = 'Investigation and editorial reconciliation of contradictory claims, deprecated tools, and version variance across public exam resources.';
      if (currentViewIndicator) currentViewIndicator.textContent = 'Contradictions (6)';

      const qc = referenceData.qc_notes || [];
      let html = '<div class="glossary-flow-grid">';
      qc.forEach(item => {
        html += `
          <div class="glossary-card" style="border-left: 3px solid var(--accent-amber);">
            <div style="font-family:var(--font-mono);font-size:0.75rem;color:var(--accent-amber);text-transform:uppercase;margin-bottom:0.35rem;">Investigated Issue</div>
            <h4 class="glossary-term" style="color:var(--text-primary);">${escapeHtml(item.issue)}</h4>
            <p class="glossary-def">${escapeHtml(item.description)}</p>
          </div>
        `;
      });
      html += '</div>';
      referenceSection.innerHTML = html;
    }
  }

  // --------------------------------------------------------------------------
  // 8. SEARCH & UTILITY HANDLERS
  // --------------------------------------------------------------------------
  let searchDebounceTimer = null;
  if (searchInput) {
    searchInput.addEventListener('input', function () {
      const val = this.value;
      searchQuery = val;
      if (clearSearchBtn) clearSearchBtn.style.display = val ? 'inline-block' : 'none';

      clearTimeout(searchDebounceTimer);
      searchDebounceTimer = setTimeout(() => {
        renderFilteredView();
      }, 180);
    });
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener('click', function () {
      if (searchInput) searchInput.value = '';
      searchQuery = '';
      this.style.display = 'none';
      renderFilteredView();
      if (searchInput) searchInput.focus();
    });
  }

  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // --------------------------------------------------------------------------
  // 9. BOOTSTRAP
  // --------------------------------------------------------------------------
  initTheme();
  loadData();

})();
