/* Wrong choices written for the GitHub bank, one line per question: number|choice|choice|choice */
window.GH_CHOICES = (window.GH_CHOICES || '') + String.raw`
2|Atomic IoC|Behavioral IoC|Network IoC
3|Phase 4: Maintaining Access|Phase 3: Gaining Access|Phase 1: Reconnaissance
4|Stage 3: Delivery|Stage 4: Exploitation|Stage 1: Reconnaissance
5|Integrity|Availability|Non-Repudiation
6|Active Attack|Insider Attack|Distribution Attack
7|Health Insurance Portability and Accountability Act (HIPAA)|Sarbanes-Oxley Act (SOX)|Digital Millennium Copyright Act (DMCA)
8|Confidentiality|Availability|Authentication
9|White Hat Hacker|Black Hat Hacker|Script Kiddie
10|Network Security Layer|Application Security Layer|Data Security Layer
11|Close-In Attack|Insider Attack|Passive Attack
12|Stage 5: Installation|Stage 7: Actions on Objectives|Stage 3: Delivery
13|DPA (Data Protection Act 2018)|HIPAA (Health Insurance Portability and Accountability Act)|FISMA (Federal Information Security Management Act)
15|Computed IoC|Behavioral IoC|Composite IoC
16|ISO/IEC 27002|ISO/IEC 27005|ISO 22301
17|Phase 1: Reconnaissance|Phase 3: Gaining Access|Phase 4: Maintaining Access
18|Script Kiddie|State-Sponsored Actor|Hacktivist
19|Confidentiality (AES-256 Encryption)|Integrity (SHA-256 Hashing)|Non-Repudiation (Digital Signatures)
20|Cyber Kill Chain Methodology|MITRE ATT&CK Framework|STRIDE Threat Model
21|Distribution / Supply Chain Attack|Passive Eavesdropping Attack|Remote Phishing Attack
22|Packet Sniffer / Protocol Analyzer|Port Scanner / Banner Grabber|Log Wiper / Timestamp Modifier
23|HIPAA|SOX|GLBA
24|Lockheed Martin Cyber Kill Chain|Diamond Model of Intrusion Analysis|NIST Cybersecurity Framework
25|Black Hat Hacker|Grey Hat Hacker|Suicide Hacker
26|Running an Nmap SYN scan against every public IP address of the institution|Performing a DNS zone transfer with dig against the institution's name server|Running Nikto and a directory brute force against the institution's web servers
27|Banner Grabbing; reading service version strings returned by the web server|DNS Zone Transfer; requesting all records from the authoritative name server|SQL Injection; sending crafted queries through the website search box
28|DNS Cache Poisoning; remediate by enabling DNSSEC validation on resolvers|DNS Amplification; remediate by rate limiting UDP responses on port 53|DNS Tunneling; remediate by inspecting the length of TXT record queries
30|ARIN (American Registry for Internet Numbers)|APNIC (Asia-Pacific Network Information Centre)|LACNIC (Latin America and Caribbean Network Information Centre)
31|The top-most Received: header line added by the recipient's own mail server|The From: header line shown to the user in the mail client|The Return-Path: header line chosen freely by the sender
32|DNP3 protocol used by electric utility substations|BACnet protocol used in building automation systems|MQTT protocol used by IoT message brokers
33|Netcraft Site Report|Shodan Search Engine|Google Alerts
34|DomainKeys Identified Mail (DKIM); publishes the key used to verify message signatures|DMARC; states what receivers must do with mail that fails authentication|MX record; names the mail servers that receive mail for the domain
35|Nikto|Maltego|Wireshark
36|DNSSEC Zone Signing|Split-Horizon DNS|SSL/TLS Certificate Pinning
37|Microsoft Windows Server OS|Cisco IOS Router|Solaris on legacy hardware with TTL 255
38|DNS Footprinting / Zone Enumeration|Network Footprinting / Traceroute Analysis|Email Footprinting / Header Analysis
39|Round-Robin DNS Load Balancing Architecture|DNS Forwarding with Recursive Resolvers|Anycast DNS Architecture
40|Wireshark|Shodan|Nessus
41|Apache web server password files containing hashed user accounts|Windows registry backup files containing SAM password hashes|Oracle database connection files containing service names
42|RIPE NCC (Reseaux IP Europeens)|APNIC (Asia-Pacific Network Information Centre)|AFRINIC (African Network Information Centre)
43|All IPv4 addresses assigned to the web servers of the domain|The list of mail exchangers and their priority values|A complete copy of every record in the DNS zone
44|Scans the website for SQL injection and cross-site scripting flaws|Mirrors the whole website for offline browsing|Enumerates subdomains by querying certificate transparency logs
45|inurl:|intitle:|related:
46|Slow response times of the company's public web servers|Expired SSL/TLS certificates on public subdomains|Open TCP ports on the company's perimeter firewall
47|DNS Cache Poisoning|Domain Hijacking|Session Fixation
48|A Record|CNAME Record|SOA Record
50|inurl:|intitle:|filetype:
51|TCP Xmas Scan (-sX); a closed port will return a TCP SYN/ACK packet|TCP Null Scan (-sN); an open port will return a TCP RST packet|TCP Connect Scan (-sT); a closed port will send no response
52|TCP Connect Scan (Full-Open Scan, -sT)|TCP ACK Scan (Firewall Mapping, -sA)|TCP FIN Scan (Inverse Scan, -sF)
53|nmap -S spoofed_ip target_ip|nmap -sI zombie_ip target_ip|nmap --spoof-mac 0 target_ip
54|Performs a fast scan of only the 100 most common ports|Forces a full TCP three-way handshake on every port|Disables DNS resolution to speed up the scan
55|UDP datagram directed to port 80|ICMP Echo Request directed to the host|TCP ACK packet directed to port 80
56|FTP Bounce Scan (-b)|TCP Window Scan (-sW)|SCTP INIT Scan (-sY)
57|UDP requires a three-way handshake for every probed port|Nmap encrypts every UDP probe before sending it|Open UDP ports always answer with a TCP RST after a long timeout
58|TCP SYN/ACK packet|No response at all|ICMP Echo Reply
59|nmap -p 53 target_ip|nmap -sU -p- target_ip|nmap --data-length 53 target_ip
60|Linux OS|Cisco IOS|FreeBSD OS
61|Nmap|Angry IP Scanner|Hping3
62|URG (Urgent)|ACK (Acknowledge)|SYN (Synchronize)
63|Only open ports respond with a TCP SYN/ACK packet|Closed ports stay silent while open ports send RST|Every filtered port responds with a TCP RST packet
64|Virtual Private Network|Web Application Firewall|Network Access Control
65|-sV (Version Scan)|-O (OS Detection)|-sC (Default Script Scan)
66|Skips port scanning and only lists live hosts|Skips reverse DNS resolution of the target|Skips service version detection on open ports
67|hping3 -2 192.168.1.x|hping3 -S 192.168.1.x|hping3 -8 192.168.1.x
68|TCP SYN/ACK packet|No response at all|TCP FIN/ACK packet
69|-T2|-T0|-T1
70|--decoy|-S|--source-port
71|ACK|FIN|PSH
72|ACK Firewall Mapping Scan|UDP Port Sweep|ICMP Ping Sweep
73|-sS|-sn|-sU
74|RST|SYN|URG
75|--mtu|--ttl|--badsum
76|Messenger Service for the logged-on user|Domain Master Browser|Workstation Service only, with sharing disabled
77|Kerberoasting; allowed by service accounts that have weak passwords|SMB Relay Attack; allowed by disabled SMB signing|Pass-the-Ticket; allowed by cached Kerberos tickets in LSASS memory
78|List of installed software packages|List of open TCP listening ports|List of network interface IP addresses
79|Built-in Guest Account (RID 501)|Kerberos krbtgt Account (RID 502)|First user-created account (RID 1000)
80|Sends a test email to the user's mailbox|Lists every member of a mailing list|Resets the password of the mailbox
81|private|admin|secret
82|LmCompatibilityLevel|NoLMHash|EnableLUA
83|LinPEAS|Responder|Gobuster
84|SNMP v1|SNMP v2c|SNMP v2u
85|regedit.exe|eventvwr.exe|nbtstat.exe
86|SASL GSSAPI Kerberos authentication|Extended search filter syntax|Encrypted StartTLS connection
87|PowerSploit|Responder|Mimikatz
88|TCP 389|TCP 3268|TCP 993
89|Domain Name System (DNS)|Simple Network Management Protocol (SNMP)|Lightweight Directory Access Protocol (LDAP)
91|smbclient -U administrator //192.168.1.10/C$|nbtstat -A 192.168.1.10|net view /domain
92|<00>|<20>|<03>
93|VRFY|RCPT TO|HELO
94|snmpwalk|enum4linux|nbtscan
96|TCP 139|TCP 135|TCP 137
97|nbtstat|ldapsearch|nslookup
98|Enable SMB signing on all domain controllers|Allow anonymous LDAP binds for auditing only|Move LDAP to a random high port number
99|1.3.6.1.2.1.1.5|1.3.6.1.4.1.77.1.2.25|1.3.6.1.2.1.2.2
100|SMTP Mailing List Expansion via EXPN probing|SMTP Open Relay testing via MAIL FROM spoofing|POP3 Credential Brute Forcing via USER probing
101|Exploitation requires physical access to the device (AV:P) and high privileges (PR:H)|Exploitation requires a local account (AV:L) and a victim to click a link (UI:R)|Only confidentiality is affected, with low impact (C:L/I:N/A:N)
103|False Negative|True Positive|True Negative
104|CVE (Common Vulnerabilities and Exposures)|CWE (Common Weakness Enumeration)|Exploit-DB (Exploit Database)
105|Vulnerability Acceptance|System Decommissioning|Penetration Testing
106|Attack Vector (AV)|Attack Complexity (AC)|Privileges Required (PR)
107|Nessus|Qualys|Nexpose
108|Brute forces passwords on every open service|Exploits every detected vulnerability to gain a shell|Only updates the local Nmap script database
109|NIST|CISA|OWASP Foundation
110|4.0 – 6.9|9.0 – 10.0|0.1 – 3.9
111|NVD (National Vulnerability Database)|CWE Top 25 (Common Weakness Enumeration)|CAPEC (Common Attack Pattern Enumeration)
112|Wireless access points and their encryption|Windows Active Directory domain objects|Industrial control system field devices
113|False Positive (Reported issue that does not exist)|True Positive (Reported real vulnerability)|True Negative (No issue reported and none exists)
114|Privileges Required (PR)|Attack Complexity (AC)|Scope (S)
115|Identification & Asset Discovery|Risk Prioritization|Remediation
116|Base Metric Group|Environmental Metric Group|Impact Metric Group
117|OpenVAS|Qualys VMDR|Nexpose
118|Credentialed Vulnerability Scanner|Agent-Based Vulnerability Scanner|Active Network Vulnerability Scanner
119|PR:H|UI:N|AC:L
120|Shodan|NVD|VirusTotal
121|Confidentiality (C:H)|Integrity (I:H)|Scope (S:C)
122|Risk Avoidance|Risk Transference|Risk Mitigation
123|Tenable Nessus|Greenbone OpenVAS|Qualys VMDR
125|The scanner was given valid administrator credentials|The target host blocked every probe with a firewall|The vulnerability database was updated too often
126|ESP (Extended Stack Pointer)|EBP (Extended Base Pointer)|EAX (Extended Accumulator Register)
127|Hashcat|John the Ripper|Responder
129|Steganography|DLL Hijacking|Process Hollowing
130|DEP (Data Execution Prevention)|Stack Canaries|Control Flow Guard (CFG)
131|Heap Spray|Return-to-libc|Stack Canary
132|User-Mode Rootkit|Bootkit|Hypervisor-Level Rootkit
133|Steganography|Log Wiping|Process Hiding
134|auditpol|eventquery|taskkill
135|ASLR (Address Space Layout Randomization)|SEHOP (Structured Exception Handler Overwrite Protection)|UAC (User Account Control)
136|Dictionary Attack|Brute-Force Attack|Rule-Based Attack
137|NT AUTHORITY\NETWORK SERVICE|BUILTIN\Users|NT AUTHORITY\LOCAL SERVICE
138|Windows Defender SmartScreen|BitLocker Drive Encryption|User Account Control
139|John the Ripper|Ophcrack|THC-Hydra
140|SGID (Set Group ID) Bit|Sticky Bit|Immutable Attribute
141|Cryptography|Obfuscation|File Carving
142|EIP|EBP|EAX
143|Mimikatz|BloodHound|Lynis
144|LM Hash|SHA-256 Crypt Hash|bcrypt Hash
145|DLL Injection through CreateRemoteThread|Process Hollowing|Unquoted Service Path
146|Nmap Scripting Engine|Wireshark Framework|Aircrack-ng Suite
147|Phase 1: Gaining Access|Phase 2: Escalating Privileges|Phase 4: Clearing Logs
148|Brute-Force Attack|Mask Attack|Rainbow Table Attack
149|Ring 0|Ring 3|Ring -2
150|clearev|hashdump|getsystem
151|NotPetya|Mirai|Emotet
152|Polymorphic Virus|Stealth Virus|Cavity Virus
153|IDA Pro|OllyDbg|x64dbg
154|Binder|Dropper|Injector
155|Process Explorer|Autoruns|TCPView
156|Propagation Phase|Triggering Phase|Execution Phase
157|Snort Rules|Sigma Rules|STIX Objects
158|PE (0x4550)|ELF (0x7F454C46)|PK (0x504B)
159|Crypter|Packer|Exploit Kit
160|Process Monitor|Wireshark|Dependency Walker
161|Signature-Based Scanning|Integrity Checking|File Hash Blacklisting
162|.data|.rdata|.rsrc
163|Rootkit|Spyware|Logic Bomb
164|The decompiled C source code of the program|The list of processes the malware spawns at runtime|The network packets sent by the malware during execution
165|Themida|PEiD|VMProtect
166|Boot Sector Virus|Cluster Virus|Web Scripting Virus
167|Spyware|Rootkit|Adware
168|Binder|Downloader|Obfuscator
169|Unable to detect any malware that is already in its database|Requires the malware to be executed in a sandbox first|Generates a very high number of false positives on known good files
170|Metamorphic Virus|Cavity Virus|Multipartite Virus
171|.text|.data|.reloc
172|Honeypot Network|Demilitarized Zone|Staging Server
173|Dynamic Analysis|Memory Forensics|Behavior Monitoring
174|Worm|Rootkit|Logic Bomb
175|Packer|Binder|Obfuscated Dropper
176|The switch shuts down every port until an administrator resets it|The switch drops all frames for unknown MAC addresses|The switch starts routing frames at Layer 3 using the ARP table
177|Spoofed DHCP offer assigning the attacker as the default gateway|ICMP Redirect telling the victim to use a new route|DNS reply mapping the gateway name to the attacker's IP address
178|Port Security|DHCP Snooping|IP Source Guard
179|ARP Spoofing Attack|Rogue DHCP Server Attack|MAC Flooding Attack
180|tcpdump -i eth0 'host 10.0.0.5 or arp'|tcpdump -i eth0 'net 10.0.0.5 and arp'|tcpdump -i eth0 'src 10.0.0.5 not ip'
181|Monitor Mode|Managed Mode|Access Mode
182|http.response.code == 200|tcp.port == "POST"|http.request.uri contains "GET"
183|DAI (Dynamic ARP Inspection)|VTP (VLAN Trunking Protocol)|STP (Spanning Tree Protocol)
184|DHCP Starvation Attack|DNS Spoofing Attack|ARP Poisoning Attack
186|SPAN Port|Network Bridge|Load Balancer
187|Aircrack-ng|Responder|Hping3
189|ARP Spoofing / Poisoning|DHCP Spoofing|IP Spoofing
191|Ettercap|Cain & Abel|Responder
192|IEEE 802.1X|IEEE 802.1Q|IEEE 802.11i
193|Conversation Statistics|Apply as Filter|Export Objects
194|Hubs keep a MAC address table that attackers can overflow|Hubs operate at Layer 3 and trust forged routes|Hubs forward frames only to the destination port without encryption
195|MAC Flooding|VLAN Hopping|STP Root Takeover
196|Promiscuous Mode|Monitor Mode|TCP SYN Cookies
197|SFTP|HTTPS|SSH
198|Dumpcap-only GUI (Wireshark)|editcap|mergecap
199|Dynamic ARP Inspection|Port Security|BPDU Guard
200|RARP (Reverse Address Resolution Protocol)|DNS (Domain Name System)|ICMP (Internet Control Message Protocol)
201|Social Proof and Consensus|Reciprocity and Liking|Curiosity and Greed
202|Shoulder Surfing|Impersonation by Phone|Dumpster Diving
203|Spear Phishing Attack|Drive-by Phishing Email|Pharming Attack
204|DKIM (DomainKeys Identified Mail)|DMARC (Domain-based Message Authentication)|MX (Mail Exchanger)
205|Gophish Mail Library|Maltego|Burp Suite
206|Pretexting|Quid Pro Quo|Tailgating
207|Careless Insider|Compromised Insider|Third-Party Intruder
208|SPF|DKIM|MX
209|Hardware security keys using FIDO2 / WebAuthn|Certificate-based passkeys bound to the website origin|Server-side HSTS preloading
210|SMS One-Time Passwords|TOTP Authenticator Codes|Push Notification Approval
211|Vishing|Spimming|Whaling
212|DNS Cache Poisoning|Pharming|Clickjacking
213|Shoulder Surfing|Eavesdropping|Piggybacking
214|Quid Pro Quo|Pretexting|Tailgating
215|SPF (Sender Policy Framework)|S/MIME Gateway Certificate|STARTTLS
216|Smishing|Spimming|Pharming
217|Installing a more expensive network firewall|Encrypting every hard drive in the organization|Running weekly vulnerability scans of servers
218|Eavesdropping|Piggybacking|Dumpster Diving
219|Vishing|Smishing|Clone Phishing
220|Spear Phishing|Typosquatting|Clickjacking
221|Baiting|Quid Pro Quo|Tailgating
222|Malicious Insider|Professional Insider|Compromised Insider
223|Turnstile Camera|Proximity Badge Reader|Cable Lock
224|Authority|Social Proof|Familiarity
`;
