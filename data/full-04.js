// Full, direct descriptions and extra recognition clues. Modules 04–05. Written for study.
(window.CONCEPT_FULL = window.CONCEPT_FULL || []).push(`
Kerberos authentication | Kerberos proves identity with tickets instead of sending passwords. A Key Distribution Center, made of an Authentication Server and a Ticket-Granting Server, issues a ticket-granting ticket and then service tickets. It is the default in Windows domains. | KDC with AS and TGS; tickets; default Windows domain protocol
LM authentication | LAN Manager is an old Windows scheme with very weak hashes: it ignores letter case and splits the password into two 7-character halves, so it cracks quickly. It should be disabled. | oldest and weakest Windows hash; 7-character halves
NTLM | NTLM is a Windows challenge-response method: the server sends a random challenge and the client answers using its password hash. It is weaker than Kerberos and open to relay and pass-the-hash. | challenge/response; Windows; no tickets
SAM database | The Security Accounts Manager is the Windows file that stores local accounts and their password hashes. Attackers try to dump it to crack or reuse hashes. | local password hashes; Windows
S/MIME | S/MIME secures email with certificates: it encrypts the message and adds a digital signature. | secure email; certificate based
SNMPv3 | SNMPv3 is the secure version of the network management protocol, adding authentication and encryption that v1 and v2c lack. | encrypted SNMP
Pretty Good Privacy (PGP) | PGP encrypts and signs email and files with public key cryptography, using a web of trust instead of only certificate authorities. | email and file encryption
Active online attacks | Password attacks where the attacker interacts directly with the target: guessing, keyloggers, trojans, hash injection, LLMNR poisoning. They can be noticed in logs or trigger lockout. | direct interaction with the target
Passive online attack | Capturing passwords from network traffic without changing it, using sniffing, man-in-the-middle capture or replay. Hard to detect. | only listens to traffic
Non-electronic attack | Getting passwords without any technical skill: shoulder surfing, dumpster diving, social engineering. | no technical knowledge needed
Offline attack | The attacker first copies the password hashes, then cracks them on their own machine, so lockout does not protect. Dictionary, brute force and rainbow tables are used. | cracks copied hash file
Cryptanalysis | The study of breaking encryption: finding the plaintext or key from ciphertext, by testing keys or finding weaknesses. | breaking ciphers
Markov-chain attack | Builds a probability model of which characters follow others from real passwords, then tries the most likely guesses first. | statistical password model
Syllable attack | Combines dictionary and brute force by joining syllables, to crack made-up pronounceable passwords. | non-dictionary pronounceable words
Trojan | A program that appears useful but secretly performs harmful actions such as stealing information. | looks harmless; steals data
Virus | Code that attaches to files or programs and copies itself when they are run. It needs a host and user action. | needs a host file; user runs it
Wiretapping | Listening to communication lines or traffic to capture data such as telnet or rlogin passwords. | intercepts in transit
Pass-the-ticket | Stealing a Kerberos ticket (TGT or service ticket) and using it to act as that user, without knowing the password. | stolen ticket; Kerberos
Pass-the-hash | Using a stolen password hash directly to log in, without cracking it. Common against NTLM. | hash used as the password
LLMNR/NBT-NS poisoning | When Windows cannot resolve a name by DNS it asks the local network. The attacker answers falsely and captures the victim's authentication hash. | fake reply to name lookup; Responder tool
Brute-force attack | Trying every possible combination until the right one is found. Always works eventually but is very slow for long passwords. | all combinations
Dictionary attack | Trying words from a prepared list of common passwords. Fast, but fails if the password is not in the list. | word list
Replay attack | Capturing valid authentication data and sending it again to gain access. Timestamps and one-time values prevent it. | resends captured token
Rule-based attack | Applies rules to words, such as adding numbers or replacing letters with symbols, when something is known about the password style. | modify words by rules
Password guessing | Trying likely passwords based on what is known about the target, usually by hand: find a user, list passwords, rank them, try. | educated guesses
Default password attack | Using the manufacturer's preset password that was never changed. Lists of defaults are public. | factory credentials
Password spraying | Trying one common password against many accounts, avoiding lockout of any single account. | one password, many users
Hash injection | Injecting a stolen hash into your own logon session, then using it to reach network resources such as a domain controller. | inject hash into session
http://www.hoovers.com | A business information site used to research companies during footprinting. | company research
https://www.intelius.com | A people search service used to collect personal details. | people lookup
https://www.exploit-db.com | Exploit Database: a public collection of exploits and proof-of-concept code. | exploit archive
https://open-sez.me | A search site for default passwords of devices and software. | default password search
THC Hydra | A fast parallel tool that guesses logins on live network services such as SSH, FTP, HTTP and RDP. | online login cracker
John the Ripper | A free password cracker that works on password hashes offline, with dictionary and incremental modes. | offline hash cracker
Ophcrack | A Windows password cracker that uses rainbow tables against LM and NTLM hashes. | rainbow tables; Windows
Web data extractor | A tool that pulls emails, phone numbers and links from websites during footprinting. | harvests web data
RainbowCrack | A tool that cracks hashes by looking them up in precomputed rainbow tables. | precomputed tables
hashcat | A very fast password recovery tool that uses the GPU and supports hundreds of hash types. | GPU cracking
L0phtCrack | A password auditing tool known for testing Windows account passwords. | Windows password audit
Wireshark | The standard graphical packet analyzer for capturing and inspecting network traffic. | packet sniffer GUI
OllyDbg | A Windows debugger for analyzing programs without source code. | debugger; reverse engineering
BeRoot | A tool that checks a compromised system for misconfigurations that allow privilege escalation. | privilege escalation check
Dependency Walker | Shows which DLLs and functions a Windows program uses; helpful in malware analysis. | DLL dependencies
Medusa | A parallel, modular login brute-forcer for network services. | login brute force
Suricata | A free intrusion detection and prevention engine that inspects network traffic with rules. | IDS/IPS
Snort | A widely used free network intrusion detection and prevention system using rules. | IDS rules
SPECTER | A honeypot that pretends to be a vulnerable system to attract and record attackers. | honeypot
KFSensor | A Windows honeypot that acts as a decoy server and logs attacks. | Windows honeypot
Suphacap | Listed in the course tools for capturing wireless packets. Check your courseware for details. | wireless capture
Multi-factor authentication | Requiring two or more different kinds of proof: something you know, have or are. A stolen password alone is then not enough. | password plus code or biometrics
Scarcity | Pushing people to act because something is limited or ending soon. | limited time or quantity
Familiarity | People comply more easily with someone they know or like, so attackers act friendly or pose as someone familiar. | liking and recognition
Authority | People obey those who seem to be in charge, so attackers pose as managers, police or IT. | claims to be boss
Greed | Exploiting the desire for free money, gifts or prizes. | too good to be true
Intimidation | Using threats, pressure or bullying so the victim obeys out of fear of consequences. | pressure and threats
Urgency | Creating time pressure so the victim acts before thinking or checking. | "right now"
Social proof | Convincing someone that others have already done it, so it seems normal and safe. | everyone else did
Consensus proof | Persuading by showing that other people agree or comply. | group agreement
Select a target | The social engineering phase of choosing the person to approach, often a frustrated employee who is easier to manipulate. | picks disgruntled staff
Research the target company | The first social engineering phase: collect information from websites, trash, and observation about the company and staff. | information gathering first
Exploit the relationship | The last phase, where the trust built is used to get sensitive information or access. | uses gained trust
Develop a relationship | The phase of building trust with the chosen target before asking for anything important. | builds rapport
Spimming | Spam sent through instant messaging apps. | IM spam
Human psychology and behavior | This is what social engineering attacks: trust, fear, curiosity and the wish to help. | targets people
Shoulder surfing | Watching someone's screen or keyboard, directly or with a camera, to get passwords or PINs. | looks over shoulder
Pharming | Sending users to a fake website even when they type the correct address, by poisoning DNS or changing the hosts file. | redirect without clicking a link
Impersonation | Pretending to be someone else, such as an employee, technician or executive, to get information or access. | poses as someone
Eavesdropping | Secretly listening to conversations or reading messages. | overhearing
Dumpster diving | Looking through trash for documents, notes or devices with useful information. Shredding prevents it. | searching garbage
Whaling | Phishing aimed at big targets such as CEOs and CFOs, using business-looking messages. | executives targeted
Vishing | Phishing by phone or VoIP call, pretending to be a bank or support. | voice call
Piggybacking | Getting into a secured area because an authorized person knowingly lets you in, for example by holding the door. | with consent
SMiShing | Phishing by SMS text message with a malicious link or number. | text message
Pop-up windows | Sudden windows asking you to log in, call or install something, used to steal data or spread malware. | browser pop-up
Instant chat messenger | Using live chat to pose as someone and collect personal information. | chat-based trick
Chain letters | Messages promising gifts or money if you forward them to a number of people. | forward to receive reward
Hoax letters | Messages warning of threats that do not exist, asking you to spread the warning. | fake virus warning
Scareware | Fake security alerts that frighten you into installing malware or paying for useless software. | "your PC is infected"
Hoax | A false warning or trick presented as real. | not a real threat
Reverse social engineering | The attacker causes a problem and presents themselves as the helper, so the victim calls the attacker. | victim initiates contact
Application repackaging | Taking a real app, adding malicious code and publishing it again, usually in third-party stores. | modified legitimate app
Negligent insider | An insider who causes risk by carelessness or by skipping rules to work faster. | careless, no bad intent
Compromised insider | An insider whose account or device has been taken over by an outsider. | credentials stolen by outsider
Malicious insider | An insider who deliberately steals or damages. | intentional harm
Professional insider | An insider who actively looks for weaknesses to sell or exploit. | planned and skilled
Disgruntled employees | Unhappy employees who misuse access for revenge or profit. | grudge against company
Accident-prone employees | Staff who often cause incidents through mistakes. | accidental errors
Undertrained staff | Employees lacking security knowledge who cause incidents unknowingly. | needs training
Third parties | Vendors and contractors with access who can introduce risk. | outside partners
Synthetic identity theft | Combining real information, such as a social security number, with fake details to make a new person. | new fake identity from real pieces
Financial identity theft | Using someone's identity to get money, loans or credit cards. | financial benefit
Tax identity theft | Filing a tax return in someone else's name to take the refund. | tax refund fraud
Identity cloning and concealment | Using another person's identity to hide your own and live or act as them. | hides real identity
Netcraft | A site-report service and anti-phishing toolbar that shows information about websites and blocks dangerous ones. | anti-phishing toolbar
Unicornscan | A network scanner for information gathering. | port scanner
LUCY | A phishing simulation and awareness training platform. | simulated phishing
OWASP ZAP | A free web application scanner and intercepting proxy from the ZAP project. | web app testing
Shodan | A search engine that finds internet-connected devices and their exposed services. | search engine for devices
Regular security awareness training | Repeated training so employees recognize and report social engineering. | ongoing education
Access badges and visitor verification | Checking identity at entrances so only authorized people get in. | physical access control
Social-Engineer Toolkit (SET) | A free framework for simulating social engineering attacks in authorized tests. | phishing and attack simulation
Choose a minimum of 5 characters | A weak rule: five characters can be cracked almost instantly. Use 12 or more. | bad password policy
Disclose passwords only with colleagues and friends | Wrong practice: passwords should never be shared with anyone. | unsafe sharing
`);
