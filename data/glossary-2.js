// Study glossary for the Concept Reviewer, Modules 04–06. Written for study; not quoted from the sources.
(window.CONCEPT_GLOSSARY = window.CONCEPT_GLOSSARY || []).push(`
Kerberos authentication | A network authentication protocol using tickets issued by a Key Distribution Center made of an Authentication Server and a Ticket-Granting Server. The password is not sent over the network. | KDC; tickets; AS and TGS; Windows domain
LM authentication | The old LAN Manager scheme that stores weak password hashes: uppercase only, split into two 7-character halves. | LAN Manager; legacy; weak hash; 7-character halves
NTLM | A Windows challenge-response authentication method that uses password hashes instead of sending the password. | challenge-response; Windows; hash; no tickets
SAM database | The Security Accounts Manager database that stores local Windows accounts and their password hashes. | local accounts; password hashes; Windows; registry hive
S/MIME | A standard for encrypting and digitally signing email using certificates. | secure email; certificates; signing; encryption
SNMPv3 | The version of SNMP that adds authentication and encryption for network management. | network management; authentication; encryption; secure SNMP
Pretty Good Privacy (PGP) | A program for encrypting and signing email and files using public key cryptography. | email encryption; public key; web of trust; signing
Active online attacks | Password attacks that interact directly with the target system, such as guessing, keyloggers or poisoning. | direct interaction; guessing; keylogger; detectable
Passive online attack | Password attacks that capture credentials from traffic without altering it, such as sniffing and replay. | sniffing; capture only; replay; hard to detect
Non-electronic attack | Getting passwords without technical skill, by shoulder surfing, dumpster diving or social engineering. | no technical knowledge; shoulder surfing; dumpster diving; physical
Offline attack | Cracking copied password hashes on the attacker's own machine. | hash file; own computer; no lockout; rainbow tables
Cryptanalysis | The study and practice of recovering plaintext or keys from encrypted data. | break encryption; ciphertext; key recovery; analysis
Markov-chain attack | Cracking that learns which characters tend to follow others and tries the most likely combinations first. | probability; character sequences; training database; smart brute force
Syllable attack | Combines brute force and dictionary methods by building passwords from syllables. | syllables; non-dictionary words; combination; pronounceable
Trojan | Malware that appears to do something useful while performing hidden harmful actions. | disguise; benign look; steals information; user installs
Virus | Malicious code that attaches itself to files or programs and replicates when they run. | needs host; replicates; user action; infects files
Wiretapping | Listening in on communication lines or traffic to capture credentials and data. | intercept; in transit; sniffing; telnet/rlogin
Pass-the-ticket | Using a stolen Kerberos ticket to authenticate as the real user without the password. | stolen TGT/ST; Kerberos; impersonate; no password
Pass-the-hash | Authenticating with a stolen password hash instead of the password itself. | hash reuse; NTLM; no cracking; lateral movement
LLMNR/NBT-NS poisoning | Answering Windows fallback name lookups with false replies to capture authentication hashes. | name resolution; spoofed answer; NTLMv2; Responder
Brute-force attack | Trying every possible combination of characters until the password or key is found. | all combinations; exhaustive; slow; always succeeds eventually
Dictionary attack | Trying words and common passwords from a prepared list. | word list; common passwords; fast; predefined file
Replay attack | Capturing valid data such as a token and sending it again to gain access or repeat an action. | capture and resend; token; nonce defense; timestamp
Rule-based attack | Applying rules to modify words, such as adding numbers or swapping letters, when something is known about the password. | rules; mutation; partial knowledge; pattern
Rainbow table attack | Looking up a hash in a precomputed table of hashes and passwords. Salting defeats it. | precomputed; hash lookup; time-memory trade-off; salt
Password guessing | Manually trying likely passwords based on knowledge of the target. | educated guess; personal info; ranked list; manual
Default password attack | Logging in with manufacturer-set credentials that were never changed. | factory password; unchanged; public lists; devices
Password spraying | Trying one common password across many accounts to avoid lockout. | one password; many users; avoid lockout; slow and wide
Hash injection | Injecting a stolen hash into a local session and using it to access network resources. | inject hash; session; domain controller; compromised host
http://www.hoovers.com | A business information website used in footprinting to research companies. | company information; footprinting; business directory; OSINT
https://www.intelius.com | A people-search website used to gather personal information. | people search; background; footprinting; OSINT
https://www.exploit-db.com | Exploit Database, a public archive of exploits and vulnerable software. | exploits; proof of concept; public archive; research
https://open-sez.me | An online search resource for default passwords of devices and applications. | default passwords; vendor lookup; devices; online tool
THC Hydra | A fast parallel login cracker that attacks network services such as FTP, SSH and HTTP. | network logins; parallel; online cracking; many protocols
John the Ripper | An open-source password cracker that tests password hashes with dictionary and brute-force modes. | hash cracking; offline; open source; auditing
Ophcrack | A Windows password cracker that uses rainbow tables against LM and NTLM hashes. | rainbow tables; Windows; LM/NTLM; GUI
Web data extractor | A tool that harvests data such as emails and phone numbers from websites. | scraping; emails; footprinting; extraction
RainbowCrack | A tool that cracks hashes by searching rainbow tables. | rainbow tables; precomputed; hash lookup; fast
hashcat | A very fast GPU-based password recovery tool supporting many hash types. | GPU; hash types; fast; attack modes
L0phtCrack | A password auditing and recovery tool known for Windows passwords. | Windows audit; weak passwords; reporting; recovery
Wireshark | A graphical packet analyzer that captures and filters live network traffic. | packet capture; filters; protocol analysis; GUI
OllyDbg | A Windows debugger used to analyze executable files without source code. | debugger; reverse engineering; assembly; malware analysis
BeRoot | A post-exploitation tool that checks for common misconfigurations allowing privilege escalation. | privilege escalation; misconfiguration; post-exploitation; check
Dependency Walker | A tool that lists the DLLs and functions a Windows program depends on. | DLL dependencies; static analysis; imports; Windows
Medusa | A parallel, modular network login brute-forcer. | login brute force; parallel; modular; remote services
Suricata | An open-source intrusion detection and prevention engine. | IDS/IPS; signatures; network monitoring; open source
Snort | A widely used open-source network intrusion detection and prevention system. | IDS; rules; packet inspection; alerts
SPECTER | A honeypot that imitates vulnerable services to attract and observe attackers. | honeypot; decoy; log attackers; deception
KFSensor | A Windows honeypot-based intrusion detection tool. | honeypot; Windows; decoy server; detection
Suphacap | A tool listed for capturing wireless network packets. | packet capture; wireless; sniffing; monitoring
Multi-factor authentication | Requiring two or more different kinds of proof, such as password plus phone code. | second factor; know, have, are; OTP; stolen password not enough
Scarcity | Persuading people by implying something is limited or about to run out, so they act quickly. | limited offer; fear of missing out; act now; urgency
Familiarity | People are more likely to comply with someone they know or like. | liking; recognition; trust; friendliness
Authority | People tend to obey someone who appears to be in charge. | boss; official; obedience; impersonated executive
Greed | Exploiting the desire for money, gifts or rewards. | free gift; prize; reward; too good to be true
Intimidation | Pressuring someone with threats, bullying or fear of consequences. | threat; pressure; fear; urgent demand
Urgency | Creating time pressure so the target acts without checking. | immediately; deadline; no time to verify; pressure
Social proof | People follow what they believe others have already done. | everyone else did it; conformity; peers; consensus
Consensus proof | Persuading by showing that a group agrees or has already complied. | others agree; group behavior; conformity; social proof
Select a target | The social engineering phase where the attacker picks a vulnerable person, often a disgruntled employee. | choose victim; disgruntled; weak link; phase 2
Research the target company | The first social engineering phase: collect information about the organization, staff and operations. | phase 1; dumpster diving; websites; information gathering
Exploit the relationship | The final phase where gained trust is used to extract sensitive information. | phase 4; use trust; extract data; act
Develop a relationship | The phase where the attacker builds trust with the chosen target. | phase 3; build rapport; trust; contact
Spimming | Spam sent through instant messaging platforms. | instant messaging; spam; SPIM; links
Human psychology and behavior | The real target of social engineering: trust, fear, curiosity and helpfulness. | human weakness; manipulation; people; emotions
Shoulder surfing | Watching someone's screen or keyboard to steal information. | looking over; observe typing; PIN; physical
Pharming | Redirecting users from a real site to a fake one by poisoning DNS or altering host settings. | redirect; DNS poisoning; hosts file; fake website
Impersonation | Pretending to be a trusted person such as an employee, technician or executive. | pose as; fake identity; help desk; pretext
Eavesdropping | Secretly listening to conversations or reading messages to gain information. | listen in; private conversation; interception; covert
Dumpster diving | Searching trash for documents or devices with useful information. | trash; discarded papers; shred defense; physical
Whaling | Phishing aimed at high-profile people such as CEOs and CFOs. | executives; high-value target; spear phishing; big fish
Vishing | Phishing by voice call or VoIP. | phone call; voice; VoIP; fake caller
Piggybacking | Entering a secured area with the consent of an authorized person. | with permission; held door; physical access; sympathy
SMiShing | Phishing sent by SMS text message. | SMS; text link; mobile; fake alert
Pop-up windows | Windows that appear suddenly and urge users to log in, call or install something. | browser pop-up; fake warning; prompt; install
Instant chat messenger | Using live chat to pose as someone and collect personal information. | chat; fake profile; real-time; gather info
Chain letters | Messages promising rewards or warning of harm if not forwarded to others. | forward to others; free gifts; superstition; spreading
Hoax letters | Emails warning about threats that do not exist, causing waste and spread. | false warning; fake virus alert; forward; no real threat
Scareware | Fake security warnings that frighten users into installing malware or paying. | fake infection alert; fear; rogue antivirus; pop-up
Hoax | A false alarm or deception, such as a warning about a nonexistent virus. | fake warning; not real; panic; deception
Reverse social engineering | The attacker creates a problem and poses as help so the victim contacts them. | victim calls attacker; fake support; sabotage; advertise help
Application repackaging | Taking a legitimate mobile app, adding malicious code and republishing it. | modified app; third-party store; hidden malware; mobile
Negligent insider | An employee who causes risk through carelessness or by bypassing procedures for convenience. | careless; untrained; bypass rules; unintentional
Compromised insider | An insider account or device taken over by an outside attacker. | hijacked access; stolen credentials; outsider inside; unaware
Malicious insider | An insider who deliberately harms the organization. | intentional; sabotage; data theft; grudge or money
Professional insider | An insider who deliberately looks for weaknesses to sell or exploit them. | seeks vulnerabilities; sell information; skilled; planned
Disgruntled employees | Unhappy staff who may misuse access to take revenge or profit. | grudge; revenge; leak; dissatisfied
Accident-prone employees | Staff whose repeated mistakes lead to data loss or exposure. | mistakes; unintentional; wrong recipient; carelessness
Undertrained staff | Employees who lack security knowledge and so cause incidents. | lack of training; unaware; mistakes; education needed
Third parties | Outside vendors or contractors with access who may introduce risk. | vendor; contractor; external access; supply chain
Synthetic identity theft | Combining real and fake details from different people to create a new identity. | new identity; real SSN; fabricated; mixed data
Financial identity theft | Using someone's identity to get money, credit or goods. | credit cards; loans; bank accounts; money
Tax identity theft | Using someone's identity to file a false tax return or claim a refund. | tax refund; false filing; SSN; revenue agency
Identity cloning and concealment | Assuming another's identity to hide one's own and live or act as them. | hide true identity; impersonate; new life; evade
Netcraft | An anti-phishing toolbar and site-report service that shows information about websites and blocks harmful ones. | anti-phishing; site report; toolbar; block
Unicornscan | A network scanner for information gathering and correlation. | port scanner; asynchronous; network recon; Linux
LUCY | A platform for phishing simulations and security awareness training. | phishing simulation; awareness; campaigns; training
OWASP ZAP | An open-source web application security scanner and intercepting proxy. | web scanner; proxy; open source; testing
Shodan | A search engine for internet-connected devices and services. | IoT search; exposed devices; banners; recon
Regular security awareness training | Recurring lessons that help staff recognize and report social engineering. | education; recurring; recognize phishing; report
Access badges and visitor verification | Physical controls that confirm who may enter. | ID badge; visitor log; escort; physical security
Social-Engineer Toolkit (SET) | An open-source framework for simulating social engineering attacks in authorized tests. | phishing simulation; penetration testing; Kali; framework
Choose a minimum of 5 characters | A weak password rule; five characters is far too short. | too short; weak policy; easy to crack; avoid
Disclose passwords only with colleagues and friends | An unsafe practice: passwords should never be shared. | unsafe; never share; accountability; avoid
NNTP | Network News Transfer Protocol, used to distribute, retrieve and post news articles. | Usenet; news articles; port 119; stream-based
SNMP | Simple Network Management Protocol, used to monitor and manage network devices. | device management; community string; ports 161/162; UDP
Telnet | Remote terminal protocol on port 23 that sends everything in cleartext. | port 23; cleartext; remote login; insecure
POP | Post Office Protocol, which downloads email from a server and sends credentials in cleartext unless secured. | email retrieval; port 110; cleartext; download
IMAP | Internet Message Access Protocol for reading email kept on the server. | email on server; port 143; sync; cleartext without TLS
FTP | File Transfer Protocol, which sends usernames, passwords and files in cleartext. | ports 20/21; cleartext; file transfer; sniffable
SSL | Secure Sockets Layer, the older encryption protocol for connections, replaced by TLS. | encryption; predecessor of TLS; certificates; deprecated
HTTPS | HTTP protected by TLS, encrypting web traffic. | port 443; encrypted web; certificate; TLS
Data link layer | OSI layer 2, which handles frames and MAC addresses; sniffers work here. | layer 2; MAC; frames; switches
Network layer | OSI layer 3, which handles IP addressing and routing. | layer 3; IP; routing; packets
Transport layer | OSI layer 4, providing end-to-end delivery with TCP and UDP. | layer 4; TCP/UDP; ports; segments
Physical layer | OSI layer 1, the cables, signals and hardware that carry bits. | layer 1; cables; signals; bits
Passive sniffing | Capturing traffic without sending anything, possible on hubs and shared media. | no packets sent; hub; collision domain; hard to detect
Active sniffing | Injecting traffic to capture packets on switched networks. | switch; inject packets; ARP spoofing; MAC flooding
MAC flooding | Filling a switch's MAC address table with fake entries so it broadcasts like a hub. | CAM table full; fail-open; fake MACs; macof
MAC duplicating | Copying a legitimate client's MAC address to receive its traffic. | MAC spoofing/cloning; steal frames; switch port; impersonate
DNS poisoning | Inserting false DNS data so names resolve to attacker addresses. | fake records; cache poisoning; redirect; name resolution
ARP poisoning | Sending forged ARP messages so traffic for another IP goes to the attacker. | forged ARP; IP-to-MAC; man in the middle; LAN
Ettercap | A tool for man-in-the-middle attacks on a LAN, including ARP poisoning and sniffing. | MITM; ARP poisoning; sniffer; LAN
Trape | A tool that tracks people online and gathers information for social engineering research. | OSINT; tracking; phishing research; location
Netstat | A command showing active connections, listening ports and statistics. | connections; listening ports; command line; diagnostics
BetterCAP | A framework for network attacks and monitoring, including ARP and DNS spoofing. | MITM framework; ARP spoofing; sniffing; Wi-Fi
hping3 | A command-line packet crafting tool for custom TCP, UDP and ICMP packets. | packet crafting; firewall testing; command line; flooding
DHCP starvation | Flooding a DHCP server with requests until no IP addresses remain. | exhaust address pool; fake MACs; DoS on DHCP; rogue server
ARP spoofing | Sending fake ARP replies that link the attacker's MAC to another device's IP. | fake ARP; MAC-IP binding; intercept; LAN
macof | A tool from the dsniff suite that floods switches with random MAC addresses. | dsniff; MAC flooding; random MACs; CAM table
Ping method | Detecting a sniffer by pinging with the right IP but wrong MAC; only a promiscuous host answers. | sniffer detection; wrong MAC; promiscuous mode; reply
DNS method | Detecting a sniffer by watching for reverse DNS lookups it performs on spoofed traffic. | sniffer detection; reverse lookup; promiscuous; DNS requests
ARP method | Detecting a sniffer by sending a non-broadcast ARP; a promiscuous host caches it and reveals itself. | sniffer detection; non-broadcast ARP; promiscuous; cache
Dynamic ARP Inspection | A switch feature that drops ARP packets with invalid IP-to-MAC bindings. | switch security; DHCP snooping table; stop ARP spoofing; validate
Smurf attack | ICMP echo requests with the victim's spoofed address sent to a broadcast network, so all hosts reply to the victim. | ICMP; broadcast; spoofed source; amplification
Ping of death | Sending an oversized or malformed IP packet that crashes a vulnerable system. | oversized packet; over 65535 bytes; reassembly; crash
Fragmentation attack | Abusing fragmented packets to exhaust reassembly resources. | IP fragments; reassembly; resource exhaustion; evasion
Permanent Denial-of-Service attack | An attack that damages hardware or firmware so it must be repaired or replaced. | phlashing; bricking; bad firmware; permanent
SYN flood attack | Sending many SYN requests without completing the handshake, filling the connection queue. | three-way handshake; half-open; backlog; SYN cookies
UDP flood | Overwhelming a target with large volumes of UDP packets. | UDP; random ports; bandwidth; volumetric
ICMP flood | Overwhelming a target with ICMP echo requests. | ping flood; ICMP; bandwidth; volumetric
Low Orbit Ion Cannon (LOIC) | A stress-testing tool that floods a target with TCP, UDP or HTTP requests. | DoS tool; flood; simple GUI; stress test
High Orbit Ion Cannon (HOIC) | A successor flooding tool that attacks up to 256 URLs with HTTP GET and POST requests. | HTTP flood; 256 targets; booster scripts; DDoS
Arpspoof | A dsniff tool that sends forged ARP replies to redirect traffic. | ARP spoofing; dsniff; redirect; LAN
NetBIOS Enumerator | A tool that enumerates NetBIOS information such as names and users. | enumeration; NetBIOS; Windows network; users
DRDoS attack | Distributed reflection DoS: spoofed requests make intermediary hosts send responses to the victim. | reflection; spoofed source; intermediaries; amplification
Peer-to-peer attack | Exploiting P2P networks to direct many clients at a victim. | P2P; redirect clients; file sharing hubs; flood
Phlashing | Another name for permanent DoS: pushing destructive firmware to a device. | firmware; brick; permanent damage; hardware
DDoS attacks originate from multiple distributed systems | The key difference from DoS: many compromised sources attack at once. | many sources; botnet; harder to block; distributed
Multi-vector attack | A DDoS that combines several techniques at once or in sequence. | volumetric plus protocol plus application; combined; adaptive; complex
Botnet-based attack | An attack launched by many compromised devices controlled together. | zombies; command and control; coordinated; scale
LOIC | Low Orbit Ion Cannon, a tool for flooding a server to test or cause denial of service. | flooding tool; TCP/UDP/HTTP; stress test; DoS
Octoparse | A web scraping tool that extracts data from websites. | web scraping; data extraction; no code; websites
Packet sniffing | Capturing and examining data packets as they travel over a network. | capture packets; promiscuous mode; analysis; eavesdrop
Secure remote administration and connectivity testing | A DoS countermeasure: protect management access and test connectivity safely. | countermeasure; hardened management; testing; control
TCP SYN cookies | A defense that avoids storing state until the handshake completes, resisting SYN floods. | SYN flood defense; no state; sequence number; handshake
Anti-DDoS protection system | A service or appliance that detects and filters attack traffic before it reaches the target. | scrubbing; filtering; mitigation; availability
Network traffic monitoring | Watching traffic for unusual patterns that signal attacks. | baseline; anomaly; logs; early warning
Prevent the return addresses from being overwritten | A countermeasure against buffer overflows that could crash a service. | buffer overflow defense; stack protection; DoS defense; coding
Prevent return addresses from being overwritten | A countermeasure that protects the stack from overflow attacks. | stack protection; canaries; overflow; coding
Blind hijacking | Injecting data into a session by predicting sequence numbers without seeing the replies. | predict sequence numbers; cannot see response; TCP; inject
Session hijacking | Taking over a valid session between two parties to act as one of them. | take over session; session ID; after authentication; impersonate
Session desynchronization | Breaking the sequence number agreement between client and server so the attacker can take over. | sequence numbers; break sync; NSN; TCP
Weak session ID generation | Predictable or short session IDs that attackers can guess. | predictable; sequential; short; guess
Session cookies | Cookies that hold the session identifier of a logged-in user, a prime hijacking target. | browser cookie; session ID; steal; HttpOnly
Session identifier exposure | Leaking a session ID, for example in URLs, logs or referrer headers. | ID in URL; leak; query string; history
Indefinite session timeout | Sessions that never expire, giving attackers unlimited time to reuse them. | no expiry; stays valid; reuse; timeout needed
Insecure handling of session IDs | Poor storage or transmission of session IDs that lets them be stolen. | cleartext; local storage; leaks; theft
Session ID prediction | Guessing a valid session ID from the pattern of how IDs are generated. | pattern analysis; guess; sequence; forge
Monitoring | Watching the traffic to find a session worth hijacking. | observe; find target; sniff; session tracking
Monitor | The hijacking step of observing the flow and sequence numbers of a session. | observe session; sequence numbers; step; before takeover
Command injection | The step where the attacker sends their own data or commands into the hijacked session; in web apps, running OS commands through input. | inject commands; take action; crafted packets; final step
IP spoofing | Forging the source IP address of packets to appear as another host. | fake source IP; impersonate host; trust abuse; hide origin
Manual method | Detecting hijacking by inspecting captured packets yourself, for example for repeated ARP updates. | packet sniffer; filters; human analysis; ARP changes
Automatic method | Detecting hijacking with IDS or IPS tools that raise alerts or block. | IDS/IPS; automated alerts; signatures; real time
Intrusion detection system | Monitors for suspicious activity and raises alerts. | alerts; passive; signatures; anomaly
Intrusion prevention system | Detects and also blocks malicious traffic inline. | inline; block; prevent; signatures
Secure | A cookie attribute that makes the browser send the cookie only over HTTPS. | cookie flag; HTTPS only; no cleartext; protection
HttpOnly | A cookie attribute that hides the cookie from client-side scripts. | cookie flag; no JavaScript access; XSS protection; session
SameSite | A cookie attribute that limits sending cookies with cross-site requests. | cookie flag; cross-site; CSRF defense; Lax/Strict
Regenerate the session identifier | Issue a new session ID after login to stop session fixation. | after authentication; new ID; fixation defense; rotate
Packet capture and traffic analysis | Recording and examining traffic to investigate suspicious sessions. | sniffer; investigate; filters; evidence
Pass authentication cookies over HTTP connections | An unsafe practice because cookies travel unencrypted. | unsafe; cleartext cookie; sniffable; use HTTPS
`);
