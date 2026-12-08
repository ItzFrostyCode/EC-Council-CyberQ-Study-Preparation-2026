/**
 * CyberQ — the order things are studied in. A series applies inside categories whose name matches `in`.
 * Each step is a pattern for the card name (or the question's answer); the list order is the study order.
 */
(function () {
  'use strict';
  var SERIES = [
    // laws in course order, with everything about one law kept together
    { name: 'Laws and standards', in: /Laws, Regulations|Legislation, Privacy|Legal Frameworks|Professional Ethics/i, steps: [
      /PCI[ -]?DSS|Payment Card/i, /ISO\/IEC/i, /HIPAA|Health Insurance/i, /^SOX\b|Sarbanes/i, /^Title IX$/i,
      /DMCA|Digital Millennium/i, /^Title III$/i, /^FISMA/i, /Computer Fraud/i, /^GDPR$|General Data Protection/i,
      /^Data minimization/i, /Data Protection Act/i, /^Australia/i] },
    { name: 'Cyber Kill Chain', in: /Kill Chain|Malware Taxonomy/i, steps: [
      /^Reconnaissance/i, /^Weaponization/i, /^Delivery/i, /^Exploitation/i, /^Installation/i, /^Command and control/i, /^Actions? on objectives/i] },
    { name: 'Tactics, techniques, procedures', in: /Kill Chain/i, steps: [/^Tactics, Techniques/i, /^Tactics$/i, /^Techniques$/i, /^Procedures$/i] },
    { name: 'Windows authentication, oldest to newest', in: /Password Cracking Techniques/i, steps: [/^LM( authentication)?$/i, /^NTLM/i, /^Kerberos( authentication)?$/i] },
    { name: 'CVSS metric groups', in: /Vulnerability Assessment/i, steps: [/^Base metric/i, /^Temporal metric/i, /^Environmental metric/i] },
    { name: 'Fixing a vulnerability', in: /Vulnerability Assessment/i, steps: [/^(Vulnerability )?remediation$/i, /^Vulnerability verification/i, /^Verification & Rescanning/i] },
    { name: 'Hacking cycle', in: /Hacking Cycle|Reconnaissance and Ethical|Ethical Hacking Concepts/i, steps: [
      /^(Phase 1: )?Reconnaissance$/i, /^(Phase 2: )?Scanning( & Enumeration)?$/i, /^(Phase 3: )?Gaining access$/i, /^(Phase 4: )?Maintaining access$/i, /^(Phase 5: )?Clearing tracks$/i] },
    { name: 'Social engineering phases', in: /Social Engineering Concepts/i, steps: [
      /^Research (on )?the target/i, /^Select (a|the) (target|victim)/i, /^Develop (a|the) relationship/i, /^Exploit the relationship/i] },
    { name: 'Virus lifecycle', in: /Malware/i, steps: [
      /^Design$/i, /^Replication$/i, /^Launch$/i, /^Detection$/i, /^Incorporation$/i, /^Execution of the damage routine$/i] },
    { name: 'OSI layers', in: /Sniffing/i, steps: [
      /^Physical layer/i, /^Data link layer/i, /^Network layer/i, /^Transport layer/i, /^Session layer/i, /^Presentation layer/i, /^Application layer/i] },
    { name: 'IoT architecture layers', in: /IoT Concepts/i, steps: [
      /^Edge technology layer|^Perception Layer/i, /^Access gateway layer/i, /^Internet layer/i, /^Middleware layer/i, /^Application layer/i] },
    { name: 'Web application layers', in: /Web Application Architecture/i, steps: [/^Presentation layer/i, /^Business logic layer/i, /^Database layer/i] },
    { name: 'Web service operations', in: /Web Application Architecture/i, steps: [/^Publish$/i, /^Find$/i, /^Bind$/i] },
    { name: 'Severity, lowest to highest', in: /Vulnerability Assessment/i, steps: [/^Low$/i, /^Medium$/i, /^High$/i, /^Critical$/i] },
    { name: 'Wireless security, oldest to newest', in: /Wireless Encryption|Symmetric Cryptography/i, steps: [
      /^WEP$/i, /^WPA$/i, /^WPA2$/i, /^WPA2-Personal/i, /^WPA2-Enterprise/i, /^WPA3$/i, /^WPA3-Personal/i, /^WPA3-Enterprise/i] },
    { name: 'Cloud service models', in: /Cloud Computing Concepts/i, steps: [
      /^(Infrastructure-as-a-Service \()?IaaS\)?$/i, /^(Platform-as-a-Service \()?PaaS\)?$/i, /^(Software-as-a-Service \()?SaaS\)?$/i] },
    { name: 'Penetration testing phases', in: /Phases of Penetration|Additional Professional Practices/i, steps: [
      /^Pre-engagement/i, /^Defining the scope|^Scope definition/i, /^Pre-attack phase/i, /^Reconnaissance/i, /^Host discovery/i,
      /^Port scanning/i, /^OS fingerprinting/i, /^Service scanning/i, /^Threat modeling/i, /^Vulnerability analysis/i, /^Attack phase/i,
      /^Performing the penetration test/i, /^Exploit(ation|ing identified)/i, /^Privilege assessment/i, /^Lateral movement/i,
      /^Post-exploitation/i, /^Impact analysis/i, /^Post-attack phase/i, /^Document/i, /^Reporting/i, /^Delivering results/i] }
  ];
  // {series, n} for a name studied in this category, or null
  function rank(category, name) {
    var t = String(name || '').trim();
    for (var i = 0; i < SERIES.length; i++) {
      if (!SERIES[i].in.test(category || '')) continue;
      for (var j = 0; j < SERIES[i].steps.length; j++) if (SERIES[i].steps[j].test(t)) return { series: SERIES[i].name, order: i, n: j };
    }
    return null;
  }
  window.CQSequences = { rank: rank, series: SERIES };
})();
