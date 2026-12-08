// Full, direct descriptions and extra recognition clues. Module 03. Written for study.
(window.CONCEPT_FULL = window.CONCEPT_FULL || []).push(`
Social engineered click-jacking | The attacker places a hidden or disguised layer over a normal-looking link or button, so your click runs the attacker's action, such as installing malware. You think you clicked something else. | click does something hidden; legitimate-looking link or video; runs without consent
Spear-phishing sites | Fake websites made to look like a trusted institution and aimed at specific people, to steal their logins or install malware. | mimics a real institution; targeted victims; steals login
Black hat search engine optimization | Cheating search engines so malicious pages rank high in results. Tricks include keyword stuffing, doorway pages and page swapping. | higher ranking for malware pages; keyword stuffing; doorway pages
Malvertising | Malware delivered through online advertisements, even on trusted sites. Clicking, or sometimes just loading the ad, infects the computer. | malicious ad; ad network; shopping commercial
Drive-by downloads | Malware that downloads and installs just because you visited a web page, by exploiting a browser or plugin flaw. No click or permission is needed. | just visiting a page; browser vulnerability; unnoticed install
File sharing services | Malware spread through file transfer and sharing, such as FTP, peer-to-peer and shared folders, often hidden in files people want. | open FTP port; P2P downloads; shared files
Spam emails | Bulk unwanted emails sent to many people, often carrying malicious attachments or links. | mass email; not targeted; attachment or link
Phishing emails | Emails pretending to be trusted senders that push you to open a file, click a link or give information. | looks official; urgency; link or attachment
Native applications | A fileless technique that abuses programs already in Windows, such as PowerShell and WMI, to run malicious code. Nothing new needs to be installed, so antivirus may miss it. | PowerShell or WMI; pre-installed tools; living off the land
Registry manipulation | A fileless technique that hides or launches code through Windows Registry keys, giving persistence without ordinary files. | registry run keys; persistence; fileless
Website compromise | Attackers break into a real website and add malicious content, so normal visitors get infected. When aimed at a specific group it is a watering hole attack. | legitimate site infected; visitors affected
Malicious websites | Sites created or controlled to deliver malware or steal data from visitors. | harmful page; downloads or exploit kits
Packer | A packer compresses (and often encrypts) a malware file so its code is unreadable and antivirus signatures do not match. It unpacks itself when run. | compresses the file; unreadable format; evades detection
Injector | An injector puts malicious code into another running process so it runs inside a trusted program and is harder to see or remove. | injects into running process; hides execution
Obfuscator | An obfuscator rewrites code to be confusing while keeping its behavior, so analysts and security tools cannot easily understand it. | scrambled code; hard to analyze
Dropper | A dropper is a program that carries other malware inside it and installs it on the system, usually quietly. | carries and installs malware; payload embedded
Payload | The payload is the part of malware that does the damage or the goal: delete files, steal data, open a backdoor. It runs after activation. | performs the harmful action; activated
Exploit | An exploit is code or a series of commands that takes advantage of a specific bug or vulnerability to break in or run code. | uses a vulnerability; commands against a bug
Crypter | A crypter encrypts malware so antivirus cannot recognize it; a small stub decrypts it in memory when run. | encrypts to avoid antivirus; stub
Downloader | A downloader is a small malicious program whose job is to fetch and install more malware from the internet. A dropper carries it inside; a downloader gets it from outside. | downloads other malware; second stage
Emotet | Emotet began as a banking trojan and became a major loader that delivered other malware through malicious emails. It was disrupted in 2021 and later reappeared. | banking trojan and loader; email campaigns; port 443
Remote Grab | Listed in trojan references as a tool that captures information or the screen from a remote system. Check your courseware for the exact detail. | remote capture; trojan list
Shamoon | Shamoon is destructive wiper malware that erases data and the boot record, famous for the 2012 attack on Saudi Aramco. | wiper; destroys MBR; energy companies
WannaCry | WannaCry is 2017 ransomware that spread by itself using the EternalBlue SMB flaw on port 445. Patching MS17-010 prevents it. | ransomware worm; SMB port 445; EternalBlue
Hackers paradise | A remote access trojan found in trojan port tables, used to control a victim computer remotely. | remote access trojan; port list
Mspy | mSpy is commercial monitoring software for phones and computers; used without consent it works as spyware. | phone monitoring; tracks messages and location
Point-of-sale trojans | These trojans infect payment terminals and read card data from memory before it is encrypted. | POS or credit card swipe; retail; memory scraping
Defacement trojans | These change the visible content of websites or applications, for example by editing HTML or program resources. | alters HTML or UI; content changed
Botnet trojans | These make the infected computer a bot controlled by the attacker, historically through IRC, to send spam or launch DDoS. | zombie computers; command and control; IRC
Rootkit trojans | These work at the root level of the operating system, hiding themselves and giving administrator-level access. | root or admin access; hidden backdoor; OS level
Trojan horse | A trojan looks like useful software but secretly does harm once you run it. It does not copy itself; the user installs it. | disguised as legitimate; user installs; no self-replication
Backdoor trojans | These open a hidden entrance so the attacker can control the system without normal login. | bypasses authentication; remote control
Service protocol trojans | These use network protocols such as VNC, HTTP, HTTPS or ICMP to communicate, blending with normal traffic. | VNC, HTTP or ICMP trojan; hides in protocol
E-Banking trojans | These steal online banking logins or change transactions, for example by capturing forms or altering pages. | bank credentials; transaction tampering
IoT trojans | These infect smart devices, usually through weak default passwords, and add them to botnets. | smart devices; default passwords; botnet
Spyware | Spyware secretly watches what you do and sends the information to someone else. | monitors without consent; collects data
Firewall | A firewall filters network traffic using rules, allowing or blocking connections between networks or on a host. | allow or deny rules; perimeter protection
Keylogger | A keylogger records everything typed, including passwords. It can be software or a small physical device. | records keystrokes; password theft
Adware | Adware shows unwanted advertisements and may track browsing, often bundled with free software. | pop-up ads; bundled; tracks habits
Worm | A worm is malware that copies itself and spreads over the network on its own, without needing a host file or user action. | self-replicating; spreads without user; network
Torrent | In the potentially unwanted application list, torrent software makes users download large files through P2P and may install unwanted programs. | P2P sharing; large downloads; bundled programs
Execution of the damage routine | The last virus lifecycle stage in the course material, where users install antivirus updates and remove the threat while the damage routine is the virus's action. | final stage; antivirus updates and elimination
Launch | The stage where the virus is activated, when a user runs the infected program or an event happens. | virus gets activated; stage 3
Detection | The stage where the virus is identified as a threat, usually by antivirus vendors or users. | identified as threat; stage 4
Replication | The stage where the virus makes copies of itself and spreads inside the target before being noticed. | copies itself; stage 2 after design
Armored virus | A virus built to resist analysis and mislead antivirus, for example by showing a false location, so its real code is hard to find. | confuses antivirus; fake location; anti-debugging
Logic bomb virus | A virus that waits and activates only when a condition is met, such as a date, time or event. | trigger on date or event; dormant until then
Macro virus | A virus written in a macro language such as VBA that infects Word or Excel documents and runs when they are opened. | VBA; Office documents; enable macros
Multipartite viruses | Viruses that attack both the boot sector and executable files, so cleaning only one leaves the infection. | boot sector and files at once
Cavity virus | A virus that hides in the empty spaces of a file, so the file size does not change. | same file size; fills null space; space filler
Transient virus | A virus that runs only when its host program runs and stops when the program closes. | life tied to the host; direct action
Camouflage viruses | In this material, viruses that use the same name as a program so they run in its place, like companion viruses. | same filename; COM runs before EXE
Companion virus | A virus that creates a file with the same name as a program (a .COM beside an .EXE) so it runs first without changing the original. | same name; original unchanged; COM before EXE
Add-on virus | A virus that adds its code to the beginning or end of a host file without altering the rest. | attached to start or end; file grows
Web scripting virus | A virus that uses malicious script in web pages to run through the browser. | script in web page; browser based
Metamorphic virus | A virus that completely rewrites its own code with each infection, so no fixed signature exists. | rewrites its body; no encryption needed to change
File-extension virus | A virus that tricks users with changed or hidden extensions, such as BAD.TXT.VBS looking like a text file. | hidden double extension
Polymorphic virus | A virus that encrypts itself and changes its decryption code each time, so its appearance changes while behavior stays. | mutating decryptor; changes signature
File virus | A virus that infects executable files and runs when they are opened. | infects EXE or COM files
Cluster viruses | Viruses that change directory entries so that running any program launches the virus first. | directory table changed; program points to virus
System or boot-sector viruses | Viruses that infect the boot record, so they load before the operating system starts. | boot record or MBR; loads at startup
Shell virus | A virus that forms a shell around the host program; the host becomes a subroutine of the virus. | wraps the program; virus runs first
Terminate and stay resident virus | A virus that stays in memory after running and keeps infecting until the computer is restarted. | stays in RAM; TSR
Intrusive virus | A virus that overwrites part of the host program with its own code, damaging the program. | overwrites program code
Email-based propagation | Malware spreading through email attachments and links. | arrives by email; attachment
Removable media propagation | Malware spreading through USB drives and other portable media, even to computers without internet. | USB drive; autorun
Rogue applications | Fake programs, such as fake antivirus, that trick users into installing them and then harm or charge them. | fake software; lures install
Rootkit | A rootkit hides malicious activity and keeps privileged access by modifying the operating system or kernel. | hides processes and files; kernel level
Unexpected system slowdowns and unusual network activity | These are common signs of infection: the computer slows, crashes or sends traffic you did not start. | symptoms of malware
Antivirus software | Antivirus detects, blocks and removes malware using signatures and behavior analysis. It must be updated. | detect and remove; signature updates
Regular patch management | Installing security updates on a schedule closes known flaws that malware uses. | updates fix vulnerabilities
Data backup | Keeping separate copies of data lets you restore after ransomware or failure. Keep at least one offline. | restore files; offline copy
Security awareness training | Teaching users to spot suspicious emails, links and requests reduces infections caused by people. | user education; phishing
Principle of least privilege | Give each user and program only the access needed for its task, so a compromise does limited damage. | minimum rights; limit damage
Buffer overflow | A buffer overflow happens when a program writes more data into memory than the buffer can hold, overwriting nearby memory. Attackers use it to crash programs or run their code. | coding error; input too long; memory overwritten
Misconfiguration | Misconfiguration is insecure settings: unneeded services, default options, open ports, debugging left on. | wrong or default settings; debugging enabled
Unpatched servers | Servers without security updates keep known vulnerabilities that attackers can exploit. | missing patches; known flaws
Design flaws | Weaknesses in how a system was designed; they exist no matter how carefully it is coded. | flaw in the design; affects all deployments
Operating system flaws | Vulnerabilities in the operating system itself, fixed by vendor patches. | OS bugs; patches
Denial of service | The impact where a system or service becomes unavailable to real users because it is flooded or crashed. | server stops responding; flooded with requests
Remote code execution | The attacker can run their own code on the target from over the network, often leading to full control. | run code remotely; very severe
Privilege escalation | Getting more rights than allowed, such as a normal user becoming administrator. | gains admin or root
Information disclosure | Sensitive information is shown to someone who should not see it, for example through errors or open files. | data exposed; leak
Zero-day vulnerabilities | Flaws that attackers use before the vendor knows or has a patch, so there are zero days to prepare. | no patch yet; unknown to vendor
Design vulnerability | A weakness that comes from the design stage, such as weak protocol or missing checks. | inherent in design
Legacy platform vulnerability | Weaknesses from old, unsupported software or hardware that no longer receives fixes. | outdated platform; end of life
TCP protocol vulnerabilities | Weaknesses built into TCP and services over it, such as sequence prediction and lack of authentication. | TCP/IP inherently insecure; HTTP, FTP, ICMP
IP protocol vulnerabilities | Weaknesses of IP, mainly that the source address is not verified, allowing spoofing and fragment attacks. | IP spoofing; fragmentation
Open services | Services running and reachable without need, giving attackers more ways in. | unnecessary open ports
Unnecessary administrative ports that are open | Management ports exposed without need are a misconfiguration that invites takeover. | open admin port
Running outdated software on the system | Old software has known flaws and counts as a configuration weakness. | old versions
Outbound connections to various Internet services | Unrestricted outgoing connections let malware contact attackers and send data out. | egress not filtered
Default password and settings | Leaving vendor passwords and settings unchanged lets anyone who knows the defaults get in. | factory credentials
Critical | In CVSS v3, Critical is a base score of 9.0 to 10.0. Fix immediately. | 9.0-10.0
High | In CVSS v3, High is a base score of 7.0 to 8.9. | 7.0-8.9
Medium | In CVSS v3, Medium is a base score of 4.0 to 6.9. | 4.0-6.9
Low | In CVSS v3, Low is a base score of 0.1 to 3.9. A score of 0.0 is None. | 0.1-3.9
Temporal metric | CVSS temporal metrics describe things that change over time: exploit availability, available fix and confidence in the report. CVSS v4 calls this group Threat. | changes during the vulnerability's lifetime; exploit maturity
Base metrics | CVSS base metrics describe qualities of the vulnerability that do not change over time or place, such as attack vector and impact. | constant characteristics; used for base score
Environmental metrics | CVSS environmental metrics adjust the score to your own organization: how important the affected asset is and what protections exist. | specific to user's environment
Impact metric | The CVSS impact metrics measure the effect on confidentiality, integrity and availability. | effect on CIA
Credentialed assessment | A scan that logs in with valid accounts, so it sees installed software, patches and settings. It finds more and gives fewer false alarms. | uses username and password; inside view
Non-credentialed assessment | A scan with no login, showing only what an outsider can see. | without credentials; limited results
Network-based assessment | Checks the network: hosts, open ports, services and network devices. | scans network and devices
Host-based assessment | Checks one host deeply: configuration, files, user directories, permissions and patches. | configuration level; specific server
Distributed assessment | Scans assets spread over many locations at once using coordinated scanners. | assets in different places; simultaneous
Application assessment | Tests applications, especially web apps, for coding and configuration flaws. | web application testing
Database assessment | Tests databases for weak settings, permissions and injection risk. | database security check
Common Vulnerabilities and Exposures | CVE is the public list that gives every known vulnerability a unique ID such as CVE-2017-0144. It names them; it does not score them. | CVE ID; public catalog
Common Weakness Enumeration | CWE is a list of types of weaknesses (the root causes), such as CWE-79 for cross-site scripting. | categories of weakness; root cause
Common Vulnerability Scoring System (CVSS) | CVSS is the open standard that scores severity from 0.0 to 10.0 using metric groups. | severity score
Vulnerability remediation | Remediation is fixing the vulnerabilities found, by patching, reconfiguring or adding controls, starting with the riskiest. | apply fixes
Vulnerability verification | Verification is rescanning to confirm the fix worked and nothing new broke. | confirm the fix
National Vulnerability Database (NVD) | NVD is the US government (NIST) database of vulnerabilities built on CVE, adding scores and details, usable for automation and compliance. | NIST repository; adds CVSS to CVE
OpenVAS | OpenVAS is a free, open-source vulnerability scanner, maintained as part of Greenbone. | open-source scanner
CVSS | CVSS rates how severe a vulnerability is, from 0.0 to 10.0, so teams can prioritize. | 0 to 10 score
External threats | Threats from people outside the organization with no authorized access, who attack mainly over networks. | outsiders
Internal threats | Threats from insiders such as employees and former employees who have or had access. | insiders
Unintentional threats | Harm caused by insiders by mistake or lack of awareness, with no bad intention. | accidental
Unstructured external threats | Attacks by unskilled outsiders using free tools, usually without a specific plan. | amateurs with tools
Natural threats | Damage from events such as fire, flood, earthquake, storm or power failure. | disasters
`);
