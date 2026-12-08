// Study glossary for the Concept Reviewer, Modules 01–03. Written for study; not quoted from the sources.
// One line per concept:  Name | explanation | keyword; keyword; keyword; keyword
(window.CONCEPT_GLOSSARY = window.CONCEPT_GLOSSARY || []).push(`
Availability | Information and systems are accessible to authorized users whenever needed. It is protected with redundancy, backups and defenses against denial of service. | accessible when required; uptime; redundancy; CIA triad
Authenticity | The quality of being genuine: data, users and messages really are what they claim to be. It is supported by digital signatures, certificates and biometrics. | genuine; verified origin; digital certificate; not forged
Close-in attack | The attacker gets physically close to the target to observe, gather, alter or disrupt information. Examples are shoulder surfing and picking up discarded documents. | physical proximity; observe; eavesdrop; nearby
Distribution attack | Hardware or software is tampered with at the factory or in transit, before the customer receives it. The flaw or backdoor arrives already installed. | supply chain; tampered before delivery; manufacturer; backdoor
Insider attack | A trusted person with legitimate access misuses it against the organization. It is hard to detect because the access looks normal. | trusted person; authorized access; employee; misuse
Phishing | Fraudulent messages pretend to come from a trusted party to steal credentials or money, or to deliver malware. Links usually lead to fake sites. | fake email; trusted sender; steal credentials; malicious link
Pod slurping | Copying large amounts of data from a computer onto a portable device such as an iPod or USB drive. It needs only brief physical access. | portable storage; USB; data theft; insider
Ransomware | Malware that encrypts files or locks a system and demands payment to restore access. Offline backups are the main recovery defense. | encrypts files; demands payment; locked; cryptocurrency
APT attack | An advanced persistent threat is a stealthy, long-term intrusion by a skilled and well-funded group. It aims to stay inside and steal information over time. | long-term; stealthy; targeted; nation-state
Tailgating | An unauthorized person follows an authorized person through a secured door. The authorized person does not knowingly permit it. | follows through door; physical access; fake badge; without consent
Email-based attack vector | Email used as the path to deliver malicious attachments, links or deception. It is one of the most common entry points. | attachment; malicious link; inbox; delivery path
Bring Your Own Device (BYOD) security | Protecting the organization when employees use personal devices for work. It covers policy, encryption, separation of data and device management. | personal device; work data; MDM; policy
Confidentiality | Information is disclosed only to those authorized to see it. It is protected with encryption and access control. | secrecy; authorized viewers only; encryption; CIA triad
Integrity | Data stays accurate and unchanged except by authorized actions. Hashing and checksums detect tampering. | accuracy; unaltered; hashing; CIA triad
Passive attack | The attacker only observes or captures information without changing it. Sniffing and traffic analysis are examples, and they are hard to detect. | monitor only; no modification; sniffing; hard to detect
Active attack | The attacker interferes with systems or data, for example by modifying, injecting or disrupting. Because it changes things, it is more detectable. | modify; disrupt; inject; detectable
Interception | An unauthorized party gains access to data while it travels or is stored. It mainly harms confidentiality. | capture in transit; eavesdrop; confidentiality; unauthorized access
Modification | An unauthorized party changes data or system settings. It mainly harms integrity. | alter data; tamper; integrity; unauthorized change
Deterrent control | A control that discourages an attacker from trying, such as warning banners and visible cameras. It does not physically stop the action. | discourage; warning sign; visible; psychological
Detective control | A control that identifies and records incidents as or after they happen. Logs, intrusion detection and audits are examples. | identify; log; alert; audit
Security, Functionality, and Usability | The triangle of three goals that pull against each other when designing systems. Raising security usually costs some functionality or ease of use. | triangle; trade-off; balance; design
Human error | Mistakes by people, such as misconfiguration or clicking bad links. It is a leading cause of security incidents. | mistake; carelessness; unintentional; training
Financial gain | An attack motive in which the goal is money, by theft, extortion or selling data. It drives most cybercrime. | profit; money; fraud; motive
Defense in depth | Using several layers of security so that if one fails others still protect. Layers include physical, network, host, application and data. | multiple layers; redundancy; layered security; no single point
Encryption | Converting readable plaintext into unreadable ciphertext using an algorithm and a key. Only a holder of the right key can reverse it. | plaintext to ciphertext; key; confidentiality; algorithm
Symmetric encryption | One shared secret key both encrypts and decrypts. It is fast but the key must be shared securely. | same key; shared secret; fast; AES
Asymmetric encryption | Uses a key pair: a public key and a private key. What one key locks, only the other unlocks. | public key; private key; key pair; RSA
Decryption | Turning ciphertext back into readable plaintext using the correct key. | ciphertext to plaintext; key; reverse; recover
Hashing | A one-way function that turns data into a fixed-length digest. Any change in the data changes the digest, so it checks integrity. | one-way; digest; fixed length; integrity
AES | Advanced Encryption Standard, a symmetric block cipher with 128-bit blocks and 128, 192 or 256-bit keys. It replaced DES. | symmetric; block cipher; 128-bit block; replaced DES
RSA | An asymmetric algorithm based on the difficulty of factoring large numbers. It is used for encryption and digital signatures. | asymmetric; public key; factoring; signatures
SHA-256 | A hashing algorithm of the SHA-2 family that produces a 256-bit digest. It is used to verify integrity. | hash; 256-bit; SHA-2; integrity
Sender's private key | The secret key only the sender holds, used to create a digital signature. It proves who signed. | signing; secret; non-repudiation; sender only
Sender's public key | The openly shared key used by receivers to verify the sender's digital signature. | verify signature; public; receiver; certificate
Digital signature | A value made with the sender's private key and checked with the public key. It gives authenticity, integrity and non-repudiation. | private key signs; public key verifies; non-repudiation; integrity
Sarbanes-Oxley Act | US law protecting investors by requiring accurate and reliable corporate financial reporting. It requires internal controls over financial data. | SOX; financial reporting; investors; public companies
Digital Millennium Copyright Act | US copyright law that bans circumventing technical protections on copyrighted works. It implements WIPO treaties. | DMCA; copyright; anti-circumvention; digital works
Data Protection Act 2018 | The UK law governing how personal data is processed. It complements the GDPR. | UK; personal data; privacy; GDPR
ISO/IEC 27001 | International standard specifying requirements for an information security management system. Organizations can be certified against it. | ISMS; international standard; certification; risk management
PCI DSS | Payment Card Industry Data Security Standard for organizations that handle cardholder data. | payment cards; cardholder data; merchants; compliance
HIPAA | US law protecting health information and setting privacy and security rules for healthcare. | health records; PHI; US; privacy rule
FISMA | US law requiring federal agencies to run information security programs. It relies on NIST guidance. | federal agencies; security program; NIST; US government
GDPR | The European Union regulation protecting personal data and privacy rights. It applies to organizations handling EU residents' data. | EU; personal data; consent; heavy fines
Title III | A numbered part of a law; in Sarbanes-Oxley it covers corporate responsibility for financial reports. | SOX; corporate responsibility; officers; certification
Title IX | A numbered part of a law; in Sarbanes-Oxley it increases penalties for white-collar crime. | SOX; white-collar crime; penalties; enhancement
Data minimization | A data protection principle: collect and keep only the personal data needed for the stated purpose. | only what is necessary; purpose; GDPR principle; limit collection
Australia | A country whose own privacy and cyber laws, such as the Privacy Act 1988, apply to information handled there. | Privacy Act 1988; jurisdiction; national law; APPs
Delivery | The Cyber Kill Chain stage where the weapon is sent to the victim, for example by email, web or USB. | kill chain stage 3; send payload; email; USB
Reconnaissance | Gathering information about a target before attacking. It is the first stage of the kill chain and of hacking. | information gathering; first phase; footprinting; target research
Weaponization | The kill chain stage where the attacker builds a deliverable payload by pairing an exploit with malware. | stage 2; create payload; exploit plus backdoor; before delivery
Tactics, Techniques, and Procedures | TTPs describe how a threat actor behaves: the overall plan, the methods used and the exact steps. Defenders use them to recognize attackers. | TTP; behavior pattern; threat actor; threat intelligence
Procedures | The detailed, step-by-step way an attacker carries out a technique. It is the most specific level of TTP. | step by step; specific sequence; TTP; implementation
Tactics | The high-level strategy or goal an attacker follows during an attack. It is the "why" level of TTP. | strategy; objective; high level; TTP
Techniques | The methods used to achieve a tactic, such as phishing or exploitation. It is the "how" level of TTP. | method; how; tools; TTP
Indicator of Compromise | Forensic evidence that a system may have been breached, such as unusual traffic, hashes or IP addresses. | IoC; evidence of breach; artifacts; detection
Suspicious IP address | A network indicator of compromise: a connection to or from an address linked with malicious activity. | network IoC; unusual connection; block list; traffic
Malicious file hash | A host indicator of compromise: a file whose digest matches known malware. | file IoC; hash match; known malware; signature
State-sponsored hackers | Hackers employed by a government to spy on or attack other nations or organizations. | government; espionage; cyber warfare; well funded
Suicide hacker | An attacker who aims to bring down critical infrastructure for a cause and does not care about being caught or punished. | not afraid of jail; critical infrastructure; cause; no concealment
Hacker teams | Groups of skilled hackers with their own resources who research and develop advanced attacks together. | group; shared skills; research; funded team
Cyber terrorist | An attacker driven by religious or political beliefs who disrupts computer systems to cause fear on a large scale. | fear; political or religious; disruption; large scale
Gray hats | Hackers who work both offensively and defensively, sometimes without permission but without clear malicious intent. | between white and black; no permission; mixed motive; disclose flaws
Industrial spies | Attackers who steal trade secrets from companies, usually for competitors. | corporate espionage; trade secrets; competitor; APT
Script kiddie | An unskilled attacker who runs scripts and tools written by others. | unskilled; ready-made tools; no deep knowledge; for fun
Criminal syndicates | Organized crime groups that run cyber attacks mainly for money. | organized crime; profit; fraud; prolonged attacks
Hacktivist | A hacker who attacks to promote a political or social cause, often by defacing or disabling sites. | political agenda; protest; defacement; social cause
Clearing Tracks | The final hacking phase where the attacker removes evidence, for example by editing or deleting logs. | delete logs; hide evidence; last phase; cover tracks
Scanning | Probing a target for live hosts, open ports, services and weaknesses using information from reconnaissance. | port scan; vulnerability scan; second phase; live hosts
Gaining Access | The hacking phase where a vulnerability is exploited to get into the system. | exploitation; password cracking; third phase; foothold
NIST SP 800-115 | NIST's technical guide to information security testing and assessment. | NIST; testing guide; assessment techniques; US standard
OSSTMM | Open Source Security Testing Methodology Manual, a peer-reviewed methodology with measurable security metrics. | ISECOM; Pete Herzog; metrics; testing methodology
Open Source Security Testing Methodology Manual | The full name of OSSTMM, a methodology for security testing that produces measurable results. | OSSTMM; Pete Herzog; ISECOM; metrics
OWASP | Open Worldwide Application Security Project, a community that publishes web application security guidance such as the Top 10. | web security; Top 10; open community; testing guide
Ethical hackers | Security professionals who attack systems with permission to find and fix weaknesses. | authorized; white hat; defensive purpose; report findings
Ethical hacking | Using hacking tools and techniques with permission to find vulnerabilities and improve security. | permission; vulnerability finding; defense; legal
White hats | Hackers who use their skills only for defensive, authorized purposes. | defensive; authorized; security analyst; legal
Written authorization | Formal permission that defines and legalizes a security test before it starts. | permission; get-out-of-jail letter; legal; before testing
Scope of Work | The document stating what will be tested, how, when and what is excluded. | boundaries; targets; exclusions; engagement
Reporting | Documenting findings, evidence, impact and recommendations for the client. | documentation; findings; remediation; final deliverable
related: | Google search operator that lists sites similar to a given URL. | Google dork; similar sites; footprinting; operator
site: | Google search operator that limits results to one domain or website. | Google dork; one domain; restrict results; footprinting
filetype: | Google search operator that returns only a chosen file type such as pdf or xls. | Google dork; document type; exposed files; operator
MegaPing | A network toolkit with scanners for IP, port, NetBIOS and system information. | IP scanner; port scanner; network utility; Windows
Nmap | A network scanner that discovers hosts, open ports, services and operating systems. | port scanning; host discovery; OS detection; NSE scripts
DomainTools | An online service for researching domains, WHOIS records and ownership history. | WHOIS; domain research; DNS history; footprinting
-r | A command option whose meaning depends on the tool; in many network utilities it controls routing or randomization. | command switch; option; syntax; flag
-c | A command option often used to set a count, such as the number of packets to send. | command switch; packet count; option; flag
Passive reconnaissance | Collecting information without directly interacting with the target, using public sources. | no direct contact; public records; OSINT; undetectable
Active reconnaissance | Collecting information by interacting with the target, such as scanning or calling staff. | direct interaction; scanning; detectable; probe target
nbtstat | A Windows command that shows NetBIOS names and statistics of a computer. | NetBIOS; Windows command; enumeration; name table
Tracerouting | Discovering the routers a packet passes through on the way to a target. | route path; hops; TTL; network map
Social engineered click-jacking | Tricking users into clicking a legitimate-looking element that secretly runs malware or another action. | hidden layer; deceptive click; malware delivery; fake link
Spear-phishing sites | Fake websites that imitate legitimate institutions to steal the logins of targeted people. | mimic institution; targeted; steal login; fake site
Black hat search engine optimization | Manipulating search rankings with deceptive methods so malware pages appear near the top. | keyword stuffing; doorway pages; page swapping; ranking
Malvertising | Spreading malware through online advertisements, including ads on legitimate sites. | malicious ads; ad network; click or drive-by; commercial
Drive-by downloads | Malware installs just by visiting a web page, by exploiting browser or plugin flaws. | just visiting; browser vulnerability; no click; unnoticed
File sharing services | Malware distributed through services used to share or transfer files, such as FTP, P2P and shared folders. | FTP; P2P; shared files; transfer
Spam emails | Unsolicited bulk messages that may carry malicious attachments or links. | bulk mail; unsolicited; attachment; mass distribution
Phishing emails | Deceptive messages that persuade the reader to open an attachment, follow a link or give data. | deceptive email; attachment; link; urgency
Native applications | Fileless technique that abuses tools already in the operating system, such as PowerShell and WMI. | PowerShell; WMI; living off the land; fileless
Registry manipulation | Fileless technique that stores or launches malicious code through Windows Registry entries. | registry keys; persistence; fileless; autorun
Website compromise | Attackers break into a legitimate site so its visitors receive malicious content. | watering hole; trusted site; injected code; visitors
Malicious websites | Sites built or used to deliver malware or steal information from visitors. | harmful site; download; exploit kit; fake page
Packer | Compresses or encrypts a malware file so its code and data become unreadable and harder to detect. | compression; unreadable; evade antivirus; wrapper
Injector | Places malicious code into another running process to execute it and hide it. | process injection; running process; stealth; persistence
Obfuscator | Disguises code so analysts and security tools cannot easily understand it. | disguise code; confuse analysis; evasion; scramble
Dropper | A program that installs other malware files hidden inside it onto the system. | installs payload; carrier; embedded files; covert
Payload | The part of malware that performs the actual harmful action once activated. | damage; delete or modify; main action; trigger
Exploit | Code or commands that take advantage of a specific bug or vulnerability. | vulnerability; breach; code sequence; gain access
Crypter | Software that encrypts malware to avoid detection by antivirus. | encryption; antivirus evasion; hide binary; protect malware
Downloader | A small trojan that fetches and installs further malware from the internet. | fetch from internet; second stage; small file; install more
Emotet | A banking trojan that became a major delivery platform for other malware, spreading mainly by malicious email. | banking trojan; loader; email spread; port 443
Remote Grab | A name listed among malicious tools that capture data from a system remotely. | remote capture; trojan tool; screen or data grab; remote access
Shamoon | Destructive malware that wipes data and the master boot record, known for attacks on energy companies. | wiper; destructive; MBR; energy sector
WannaCry | Ransomware worm of 2017 that spread through the SMB vulnerability on port 445 using EternalBlue. | ransomware; SMB 445; EternalBlue; worm
Hackers paradise | A remote access trojan, often listed with its default port in trojan port tables. | RAT; remote control; trojan; default port
Mspy | Commercial monitoring software that records activity on phones and computers. | spyware; phone monitoring; surveillance; tracking
Point-of-sale trojans | Trojans that target payment terminals to steal credit and debit card data. | POS terminal; card data; memory scraping; retail
Defacement trojans | Trojans that change a website's or application's visible content, such as its HTML. | alter HTML; website content; vandalism; resource editor
Botnet trojans | Trojans that turn computers into bots controlled by an attacker, often over IRC. | zombie; command and control; IRC; DDoS
Rootkit trojans | Trojans that attack the root of the operating system and give hidden administrator-level access. | root access; backdoor; hidden; operating system
Trojan horse | Malware disguised as useful software that performs hidden harmful actions once run. It does not replicate by itself. | disguise; user installs; hidden function; backdoor
Backdoor trojans | Trojans that open a hidden way to reach a system while bypassing normal authentication. | remote access; bypass authentication; hidden entry; persistence
Service protocol trojans | Trojans that abuse network protocols such as VNC, HTTP or ICMP for their communication. | VNC; HTTP; ICMP; protocol abuse
E-Banking trojans | Trojans that steal online banking credentials or alter transactions. | bank login; transaction tampering; form grabbing; financial
IoT trojans | Trojans that target smart devices to control them or add them to botnets. | smart devices; botnet; weak passwords; Mirai-like
Spyware | Software that secretly monitors a user and sends collected information to others. | secret monitoring; data collection; without consent; tracking
Firewall | A device or program that filters network traffic according to security rules. | filter traffic; rules; allow or block; perimeter
Keylogger | Software or hardware that records every keystroke, including passwords. | keystrokes; password capture; recording; hidden
Adware | Software that shows unwanted advertisements and may track browsing. | pop-up ads; unwanted; tracking; bundled
Worm | Self-replicating malware that spreads across networks without user action or a host file. | self-replicating; network spread; no host file; independent
Torrent | A potentially unwanted application delivered through peer-to-peer file-sharing downloads. | P2P; large files; bundled unwanted software; PUA
Execution of the damage routine | The last virus lifecycle stage, where users install antivirus updates and eliminate the threat while the virus performs its damage routine. | final stage; elimination; antivirus update; damage
Launch | The virus lifecycle stage where the virus is activated by the user or system performing an action. | activation; run infected program; stage 3; trigger
Detection | The virus lifecycle stage where the virus is identified as a threat. | identified; antivirus; stage 4; discovery
Replication | The virus lifecycle stage where the virus multiplies within the target and spreads. | copies itself; spread; stage 2; propagation
Armored virus | A virus built to mislead antivirus tools and make analysis and tracing of its real location difficult. | confuse antivirus; false location; anti-analysis; hard to trace
Logic bomb virus | A virus that stays dormant until a condition such as a date or event triggers it. | trigger condition; date or time; dormant; event
Macro virus | A virus written in a macro language such as VBA that infects office documents. | VBA; Word or Excel; document; template
Multipartite viruses | Viruses that infect both the boot sector and executable files at the same time. | boot sector and files; hybrid; two targets; hard to clean
Cavity virus | A virus that writes itself into empty parts of a file so the file size does not change. | space filler; null areas; same file size; stealth
Transient virus | A virus that runs only while its host program runs and ends when the program ends. | direct action; lives with host; not resident; temporary
Camouflage viruses | Companion-style viruses that hide behind the name of a legitimate program so the virus runs in its place. | same filename; COM before EXE; disguise; companion
Companion virus | A virus that creates a file with the same name as a program, usually a .COM beside an .EXE, so it runs first. | same name; COM file; runs first; DOS
Add-on virus | A virus that attaches its code to the start or end of a host file without changing the rest. | appended; prepended; host unchanged; file size grows
Web scripting virus | A virus that runs malicious script in web pages or browsers. | browser; script; web page; XSS-like
Metamorphic virus | A virus that rewrites its own code each time it infects, so no two copies look alike. | rewrites itself; body changes; no fixed signature; evasion
File-extension virus | A virus that tricks users through changed or hidden file extensions. | double extension; hidden extension; BAD.TXT.VBS; deception
Polymorphic virus | A virus that encrypts its body and changes the decryptor each time to alter its signature. | mutating decryptor; encrypted; changing signature; evasion
File virus | A virus that infects executable files and runs when they are opened. | executable; EXE or COM; infects files; runs on open
Cluster viruses | Viruses that change directory entries so the virus runs before the requested program. | directory table; FAT; redirect; all programs
System or boot-sector viruses | Viruses that infect the boot record so they load before the operating system. | MBR; boot record; loads first; startup
Shell virus | A virus that wraps around the host program so the host becomes an internal routine of the virus. | wraps host; shell around program; runs first; subroutine
Terminate and stay resident virus | A virus that remains in memory after execution until the computer is restarted. | TSR; memory resident; hooks interrupts; persists
Intrusive virus | A virus that overwrites part of the host program with its own code. | overwrites host; corrupts program; destructive; inside file
Email-based propagation | Malware spreading through email attachments and links. | attachment; link; inbox; spreading
Removable media propagation | Malware spreading through USB drives and other portable storage. | USB; autorun; portable media; air gap
Rogue applications | Fake or malicious programs that pose as useful software to get users to install them. | fake app; fake antivirus; trick install; unwanted
Rootkit | Software that hides malicious activity and keeps privileged access by altering the operating system. | hides presence; kernel; privileged; stealth
Unexpected system slowdowns and unusual network activity | Common warning signs that a computer may be infected with malware. | indicator; slow performance; strange traffic; infection sign
Antivirus software | Programs that detect, block and remove malicious software using signatures and behavior. | detect; remove; signatures; real-time protection
Regular patch management | Applying updates consistently so known vulnerabilities are closed. | updates; patches; known flaws; maintenance
Data backup | Keeping copies of data so it can be restored after loss or ransomware. | copies; recovery; offline backup; restore
Security awareness training | Teaching users to recognize threats such as phishing and to follow safe practices. | user education; phishing; human layer; habits
Principle of least privilege | Users and programs get only the access they need to do their job. | minimum access; need to know; limit damage; permissions
Buffer overflow | A coding error where input larger than a buffer overwrites memory, which attackers can use to run code. | coding error; memory overwrite; bounds checking; code execution
Misconfiguration | Insecure settings such as unnecessary services, default options or debugging left on. | wrong settings; default; open services; debugging enabled
Unpatched servers | Servers missing security updates, leaving known flaws open. | missing updates; known vulnerability; old software; exploit
Design flaws | Weaknesses in how a system was planned, which affect it regardless of implementation quality. | architecture; logic weakness; by design; universal
Operating system flaws | Vulnerabilities in the operating system itself that attackers can exploit. | OS bug; kernel; patching; system level
Denial of service | An impact where a system or service becomes unavailable to legitimate users. | unavailable; overload; flood; crash
Remote code execution | An attacker runs their own code on a target over a network. | run code remotely; full control; critical; no physical access
Privilege escalation | Gaining higher rights than were granted, such as becoming administrator. | higher rights; root; vertical or horizontal; abuse flaw
Information disclosure | Sensitive information is exposed to someone not authorized to see it. | data leak; exposure; error messages; confidentiality
Zero-day vulnerabilities | Flaws exploited before the vendor knows of them or has released a patch. | no patch yet; unknown to vendor; exploited early; high risk
Design vulnerability | A weakness built into the design, such as weak encryption or poor validation logic. | design stage; protocol weakness; architecture; inherent
Legacy platform vulnerability | Weaknesses from old or unsupported technology that is no longer maintained. | outdated; unsupported; old code; no fixes
TCP protocol vulnerabilities | Inherent weaknesses in TCP and related services that allow attacks such as spoofing and hijacking. | TCP/IP; sequence prediction; HTTP/FTP/ICMP; inherently insecure
IP protocol vulnerabilities | Weaknesses in IP that allow spoofing and fragmentation abuse. | IP spoofing; no source authentication; fragmentation; protocol
Open services | Unnecessary running services and open ports that give attackers a way in. | unneeded service; open port; attack surface; disable
Unnecessary administrative ports that are open | Management ports exposed without need, an example of misconfiguration. | admin port; exposed; misconfiguration; close it
Running outdated software on the system | Using old versions with known flaws, treated as a configuration weakness. | old version; known flaws; update; misconfiguration
Outbound connections to various Internet services | Unrestricted connections leaving a system, which can carry data out or reach attackers. | egress; unfiltered; data exfiltration; misconfiguration
Default password and settings | Vendor-supplied credentials and configuration left unchanged. | factory default; publicly known; unchanged; easy access
Critical | CVSS severity for base scores 9.0 to 10.0; fix immediately. | 9.0-10.0; highest; urgent; CVSS
High | CVSS severity for base scores 7.0 to 8.9. | 7.0-8.9; serious; CVSS; prioritize
Medium | CVSS severity for base scores 4.0 to 6.9. | 4.0-6.9; moderate; CVSS; plan fix
Low | CVSS severity for base scores 0.1 to 3.9. | 0.1-3.9; minor; CVSS; low priority
Temporal metric | CVSS metrics that change over the life of a vulnerability, such as exploit maturity and available fixes. | changes over time; exploit code; remediation level; report confidence
Base metrics | CVSS metrics for the intrinsic qualities of a vulnerability that stay constant over time and environments. | intrinsic; constant; attack vector; impact
Environmental metrics | CVSS metrics adjusted for a particular organization's environment. | user's environment; asset value; modified base; context
Impact metric | The part of CVSS that measures effects on confidentiality, integrity and availability. | CIA impact; consequences; base score; severity
Credentialed assessment | A scan that logs in with valid credentials to inspect systems from inside, finding more OS and application flaws. | authenticated scan; login; deeper; fewer false positives
Non-credentialed assessment | A scan without any login, showing what an outsider can see. | no credentials; external view; quick; limited depth
Network-based assessment | Examines the network for open ports, services and weaknesses of hosts and devices. | network scan; ports; devices; traffic
Host-based assessment | Checks a particular host's configuration, files, accounts and permissions. | configuration check; user directories; file system; single server
Distributed assessment | Assesses assets spread across locations at the same time using coordinated scanning. | distributed assets; client-server; simultaneous; large organization
Application assessment | Tests applications, especially web applications, for flaws in code and configuration. | web app; code; input handling; configuration
Database assessment | Checks databases for weaknesses that expose data or allow injection. | database; data exposure; SQL injection; configuration
Common Vulnerabilities and Exposures | CVE is a public list giving each known vulnerability a unique identifier. | CVE ID; public list; MITRE; naming
Common Weakness Enumeration | CWE is a catalog of types of software and hardware weaknesses. | weakness categories; root cause; MITRE; taxonomy
Common Vulnerability Scoring System (CVSS) | An open framework that rates vulnerability severity from 0.0 to 10.0. | severity score; 0-10; base temporal environmental; FIRST
Vulnerability remediation | Fixing or reducing the identified vulnerabilities, for example by patching or reconfiguring. | fix; patch; mitigate; after assessment
Vulnerability verification | Rescanning and checking that the applied fixes actually worked. | rescan; confirm fix; validation; after remediation
National Vulnerability Database (NVD) | The US government repository of vulnerability data built on CVE, with severity scores. | NIST; US repository; SCAP; compliance automation
OpenVAS | An open-source vulnerability scanner. | open source; scanner; Greenbone; network assessment
CVSS | Common Vulnerability Scoring System, which rates how severe a vulnerability is. | severity score; 0-10; metrics; prioritization
External threats | Threats from outside the organization by people without authorized access. | outsider; no authorized access; internet; remote
Internal threats | Threats from insiders such as employees or former employees who have access. | insider; employee; legitimate access; disgruntled
Unintentional threats | Harm caused by insiders through mistakes or ignorance rather than intent. | accident; lack of awareness; mistake; no malice
Unstructured external threats | Attacks by unskilled outsiders using freely available tools, often without a specific plan. | unskilled; free tools; random targets; curiosity
Natural threats | Events such as fire, flood, earthquake or power failure that damage assets. | disaster; flood; power outage; environmental
`);
