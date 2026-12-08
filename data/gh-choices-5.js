/* Wrong choices written for the GitHub bank, one line per question: number|choice|choice|choice */
window.GH_CHOICES = (window.GH_CHOICES || '') + String.raw`
930|Wireshark|Drozer Agent|Burp Collaborator
931|Apktool|JADX|Wireshark
932|MobSF|Apktool|Drozer
933|Mobile Application Sandbox / Containerization|Virtual Private Network (VPN) / Remote Access|Network Access Control (NAC) / Posture Check
934|Network Layer (or Transport Layer)|Middleware Layer (or Processing Layer)|Application Layer (or Business Layer)
935|Constrained Application Protocol (CoAP)|Advanced Message Queuing Protocol (AMQP)|Extensible Messaging and Presence Protocol (XMPP)
936|Single-level wildcard + (plus symbol)|Wildcard * (asterisk symbol)|Wildcard ? (question mark)
937|Secure Shell (SSH)|Transport Layer Security (TLS) over TCP|Internet Key Exchange (IKE)
938|LoRaWAN|Bluetooth Classic|Wi-Fi HaLow
939|Joint Test Action Group (JTAG)|Serial Peripheral Interface (SPI)|Inter-Integrated Circuit (I2C)
940|Universal Asynchronous Receiver-Transmitter (UART)|Serial Peripheral Interface (SPI)|Inter-Integrated Circuit (I2C / SMBus)
941|Bus Pirate|HackRF One|Ubertooth One
942|JTAGulator|Ubertooth One|RTL-SDR
943|strings (strings firmware.bin)|dd (dd if=firmware.bin of=copy.bin)|flashrom (flashrom -r firmware.bin)
944|Lack of Physical Hardening|Insecure Data Transfer and Storage|Lack of Secure Update Mechanism
945|Firmware checksum verification using CRC32 stored beside the image|Password-protected bootloader menu|Firmware compression with a vendor-specific algorithm
946|Electrically Erasable Memory (EEPROM / Reprogrammable Flags)|Watchdog Timers (WDT / Reset Circuits)|Static RAM (SRAM / Volatile Registers)
947|Reaper Botnet|Hajime Botnet|Emotet Botnet
948|Replay-Only Sniffing Attack|BlueBorne Attack|Sybil Attack
949|Mirai / Satori Malware|Stuxnet / Duqu Malware|Reaper / IoTroop Malware
950|Maltego|Netcraft|Wayback Machine
951|Aircrack-ng|Ubertooth|GNU Radio Companion
952|A single flat network shared by IoT devices and servers for easier monitoring|Port forwarding from the Internet to each IoT device for remote support|Enabling UPnP so IoT devices can open firewall ports automatically
953|Level 0: Physical Process|Level 1: Basic Control|Level 4: Business Planning and Logistics
954|Human-Machine Interface (HMI)|Data Historian|Manufacturing Execution System (MES)
956|Basic Process Control System (BPCS) / Regulatory Control|Distributed Control System (DCS) / Process Automation|Data Historian / Operations Logging
957|Rockwell Automation|Schneider Electric|Mitsubishi Electric
958|Siemens|Schneider Electric|Mitsubishi Electric
959|Siemens|Honeywell|Emerson
961|Function Code 01 (Read Coils)|Function Code 03 (Read Holding Registers)|Function Code 06 (Write Single Register)
962|Modbus TCP|IEC 60870-5-104|PROFINET
963|Modbus TCP|EtherNet/IP (CIP)|PROFINET DCP
964|OPC Data Access (OPC DA / DCOM)|Modbus Secure|MTConnect
965|Modbus RTU|LonWorks over TCP port 1628|KNXnet/IP
966|Duqu|Flame|BlackEnergy
967|BlackEnergy|Stuxnet|Havex
968|Stuxnet|BlackEnergy|Havex
969|Next-Generation Firewall with deny rules|Bidirectional VPN Gateway|Managed Switch with port mirroring
970|Enterprise Zone (Level 4)|Cell / Area Zone (Level 1)|Safety Zone (Level 0)
972|ISO/IEC 27001|NIST SP 800-53|IEC 61508
973|The Cloud Service Provider|The Cloud Carrier|The Cloud Auditor
975|Public Cloud|Private Cloud|Community Cloud
977|Azure Policy|Azure Network Security Groups (NSG)|Azure Key Vault Access Keys
978|User Account|Google Group|Billing Account
979|Golden Ticket Attack|Pass-the-Cookie Attack|SAML XML Wrapping Attack
980|S3 Versioning|S3 Server Access Logging|S3 Object Lock
981|Public read by default (anyone on the Internet can list the objects).|Readable by any authenticated AWS account by default.|Writable by all IAM users of every account by default.
982|Blob (anonymous read access for blobs only)|Private (no anonymous access)|Shared Access Signature (time-limited token)
983|127.0.0.1|192.168.0.1|10.0.0.254
985|X-Forwarded-For: 127.0.0.1|Authorization: Basic admin|Content-Type: application/imds
986|The container loses its network connectivity to other containers.|The container can no longer write to its own filesystem.|The host disables Docker image signature verification only.
987|Namespaces|Seccomp Profiles|AppArmor
988|TCP Port 10250|TCP Port 2379|TCP Port 8080
989|Redis|Consul|CoreDNS
990|ResourceQuota|Ingress|ServiceAccount
991|Prowler|Scout Suite|MicroBurst
992|Pacu|Trivy|MicroBurst
993|Pacu|S3Scanner|kube-hunter
994|Amazon CloudWatch Metrics|AWS Config|Amazon Inspector
995|Non-Disclosure Agreement (NDA) / Confidentiality Document|Statement of Work (SoW) / Pricing Document|Service Level Agreement (SLA) / Uptime Document
996|Electronic Communications Privacy Act (ECPA / 18 U.S.C. § 2510)|Digital Millennium Copyright Act (DMCA / 17 U.S.C. § 1201)|Federal Information Security Management Act (FISMA / 44 U.S.C. § 3541)
997|Rules of Engagement (RoE)|Service Level Agreement (SLA)|Memorandum of Understanding (MOU)
998|NIST SP 800-53|NIST SP 800-37|NIST SP 800-61
999|White-Box Testing (Crystal Testing)|Gray-Box Testing (Partial Knowledge)|Announced Testing (Cooperative)
1000|Penetration Testing Execution Standard (PTES)|Information Systems Security Assessment Framework (ISSAF)|OWASP Web Security Testing Guide (WSTG)
1001|1) Scanning, 2) Reconnaissance, 3) Gaining Access, 4) Clearing Tracks, 5) Maintaining Access|1) Reconnaissance, 2) Gaining Access, 3) Scanning, 4) Maintaining Access, 5) Clearing Tracks|1) Reconnaissance, 2) Scanning, 3) Maintaining Access, 4) Gaining Access, 5) Clearing Tracks
1002|Passive Reconnaissance / Footprinting Phase|Exploitation / Gaining Access Phase|Post-Exploitation / Maintaining Access Phase
1005|DLL Search Order Hijacking Vulnerability|Weak Service Binary Permissions|AlwaysInstallElevated Misconfiguration
1006|Privilege Escalation|Port Knocking|Banner Grabbing
1007|ssh -L 1080:localhost:80 user@pivot_host|ssh -R 1080:localhost:22 user@pivot_host|ssh -X -p 1080 user@pivot_host
1008|Netcat|Nikto|Responder
1009|Chisel|SOCKS4a with Netcat|Metasploit autoroute only
1011|AS-REP Roasting|Golden Ticket|Pass-the-Hash
1012|Kerberoasting|Silver Ticket|DCShadow
1013|DCShadow Attack (Mimikatz lsadump::dcshadow)|Golden Ticket Attack (Mimikatz kerberos::golden)|Skeleton Key Attack (Mimikatz misc::skeleton)
1015|Nessus (using credentialed domain scans)|Responder (capturing LLMNR traffic)|PingCastle command-line report only
1016|Technical Findings Section|Appendix of Tool Output|Remediation Test Plan
1018|Packet Filtering Firewall / Stateless Router ACL|Circuit-Level Gateway / SOCKS Server|Network Address Translation Firewall / PAT
1020|Rule Options (msg, content, sid)|Protocol Field (tcp, udp, icmp)|Direction Operator (->, <>)
1022|Idle Scanning (nmap -sI zombie_ip target_ip)|Fragmentation Scanning (nmap -f target_ip)|Source Port Scanning (nmap -g 53 target_ip)
1024|Digital Watermark / Steganogram|Rootkit / Backdoor|Digital Certificate / Signature
1027|Managed Mode|Loopback Mode|Full-Duplex Mode
1028|ARP Spoofing (using tools like arpspoof)|DHCP Starvation (using tools like yersinia)|VLAN Hopping (using tools like frogger)
1030|Port Security|BPDU Guard|IP Source Guard
1031|Rogue DHCP Server Attack|ARP Poisoning Attack|DNS Spoofing Attack
1032|UDP Flood Attack|Ping of Death Attack|Teardrop Attack
1033|TCP Window Scaling|Nagle's Algorithm|ICMP Rate Limiting
1034|Smurf Attack|HTTP GET Flood Attack|Teardrop Attack
1035|Permanent Denial of Service Attack|Session Splicing Attack|Peer-to-Peer Attack
1036|Fraggle Attack|Ping of Death Attack|Land Attack
1037|Active Directory Database (NTDS.dit)|SYSTEM Registry Hive|Windows Credential Vault
1038|Service Control Manager (SCM)|Client/Server Runtime Subsystem (CSRSS)|Windows Logon Application (Winlogon)
1039|File Compression Attributes|Hard Links|Volume Shadow Copies
1040|Data Execution Prevention (DEP)|Control Flow Guard (CFG)|User Account Control (UAC)
1041|SetGID (SGID) Bit (Octal 2000 / rwxr-sr-x)|Sticky Bit (Octal 1000 / rwxrwxrwt)|Immutable Flag (chattr +i)
1042|Linux Namespaces|Control Groups (cgroups)|Pluggable Authentication Modules (PAM)
1043|/etc/passwd (configured using vipw)|/etc/shadow (configured using passwd)|/etc/group (configured using groupadd)
1044|iptables (netfilter)|Discretionary file permissions (chmod)|Pluggable Authentication Modules (PAM)
1045|National Institute of Standards and Technology (NIST)|Open Web Application Security Project (OWASP)|SANS Technology Institute
1046|It increases the processing power available to the antivirus engine only.|It removes the need to install security patches on the server.|It encrypts all traffic that passes through the remaining ports.
1047|Windows Defender Firewall (WDF)|Distributed File System (DFS)|Windows Deployment Services (WDS)
1049|Event ID 4625 (Failed Logon)|Event ID 4634 (Logoff)|Event ID 4720 (User Account Created)
1050|Event ID 4624 (Successful Logon)|Event ID 4672 (Special Privileges Assigned)|Event ID 4740 (Account Locked Out)
1051|Event ID 4688 (A new process has been created)|Event ID 4698 (A scheduled task was created)|Event ID 1102 (The audit log was cleared)
1052|wevtutil (wevtutil sl Security)|gpresult (gpresult /r)|secedit (secedit /export)
1053|/var/log/syslog (or /var/log/messages)|/var/log/kern.log (or /var/log/dmesg)|/var/log/wtmp (or /var/log/btmp)
1054|Simple Network Management Protocol (SNMP)|NetFlow Protocol|Simple Mail Transfer Protocol (SMTP)
1056|related: combined with cache:|link: combined with info:|intitle: combined with stocks:
1057|Reverse DNS Lookup (PTR query over UDP port 53)|Recursive Query (A record query over UDP port 53)|Mail Exchanger Lookup (MX query over UDP port 53)
1058|Nikto|Wireshark|Hashcat
1059|Shodan|Recon-ng|Wireshark
1060|TCP Connect Scan (nmap -sT)|TCP ACK Scan (nmap -sA)|TCP FIN Scan (nmap -sF)
1061|TCP SYN Stealth Scan (nmap -sS)|TCP Window Scan (nmap -sW)|TCP NULL Scan (nmap -sN)
1062|NULL Scan (nmap -sN)|FIN Scan (nmap -sF)|TCP Maimon Scan (nmap -sM)
1063|TCP SYN Scan (nmap -sS)|TCP Connect Scan (nmap -sT)|UDP Scan (nmap -sU)
1064|Decoy Scan (nmap -D decoy_ip target_ip)|FTP Bounce Scan (nmap -b ftp_host target_ip)|Spoofed Source Scan (nmap -S spoof_ip target_ip)
1065|netcat (nc -vz target_ip 80)|tcpdump (tcpdump -i eth0 port 80)|traceroute (traceroute -p 80 target_ip)
1067|admin (with root commonly used for read-write)|secret (with manager commonly used for read-write)|default (with guest commonly used for read-write)
1068|noAuthNoPriv (No Authentication, No Privacy)|authNoPriv (Authentication without Privacy)|Community-Based (Cleartext Community String)
1069|snmpwalk (or snmp-check)|nbtstat (or nbtscan)|smtp-user-enum
1070|EXPN (Expand)|HELO (Hello)|DATA (Message Body)
1071|Common Weakness Enumeration (CWE)|Common Vulnerability Scoring System (CVSS)|Common Platform Enumeration (CPE)
1072|7.0 to 8.9|4.0 to 6.9|0.1 to 3.9
1073|Base Metric Group, Impact Metric Group, and Exploit Metric Group|Static Metric Group, Dynamic Metric Group, and Network Metric Group|Threat Metric Group, Asset Metric Group, and Control Metric Group
1074|Nikto|OpenVAS|Qualys
1075|Nexpose (InsightVM)|Qualys Vulnerability Management|Retina Network Security Scanner
1076|WPScan (wpscan --url http://target.com)|Dirb (dirb http://target.com)|sqlmap (sqlmap -u http://target.com)
1077|Cross-Site Scripting / Script Injection Attack|Server-Side Request Forgery / Internal Pivot Attack|HTTP Response Splitting / CRLF Attack
1078|X-Content-Type-Options: nosniff|Strict-Transport-Security: max-age=31536000|Access-Control-Allow-Origin: *
1079|Directory Browsing / Index Listing|Server Load Balancing / Failover|Verbose Error Handling / Debug Mode
1080|Log4Shell JNDI Remote Code Execution (CVE-2021-44228)|Shellshock Bash Environment Injection (CVE-2014-6271)|Heartbleed OpenSSL Memory Disclosure (CVE-2014-0160)
1081|A03:2021 - Injection|A02:2021 - Cryptographic Failures|A05:2021 - Security Misconfiguration
1082|Cross-Site Request Forgery (CSRF / Sea-Surf)|Open Redirect (Unvalidated Forwards)|XML External Entity (XXE / OWASP A05:2021)
1083|Cross-Site Request Forgery (CSRF)|SQL Injection (SQLi)|Broken Authentication (Session Fixation)
1084|Injection (OWASP A03:2021 - SQL and Command Injection)|Security Logging and Monitoring Failures (OWASP A09:2021)|Identification and Authentication Failures (OWASP A07:2021)
1085|Reflected XSS (Non-Persistent XSS)|DOM-based XSS (Client-Side XSS)|Blind Reflected XSS (URL-Only XSS)
1087|Secure Flag|SameSite Flag|Domain Attribute
1088|Cross-Site Scripting (XSS / Script Injection)|Clickjacking (UI Redressing)|Server-Side Request Forgery (SSRF)
1089|HttpOnly Attribute (HttpOnly)|Secure Attribute (Secure)|Path Attribute (Path=/)
1090|Session Sidejacking|Session Replay|Cross-Site Request Forgery
1091|Increasing the length of the session timeout for authenticated users.|Placing the session identifier in the URL instead of a cookie.|Reusing the pre-login session token after the user authenticates.
1092|Burp Repeater|Burp Intruder|Burp Decoder
1093|Error-based Blind SQL Injection|Time-based Blind SQL Injection|Out-of-Band SQL Injection
1095|Time-based Blind SQL Injection|Error-based SQL Injection|UNION-based SQL Injection
1096|Boolean-based Blind SQL Injection (e.g., AND 1=1 or AND 1=2)|Error-based SQL Injection (e.g., extractvalue())|UNION-based SQL Injection (e.g., UNION SELECT NULL)
1097|Nikto (nikto -h http://target)|WPScan (wpscan --url http://target)|Hydra (hydra -l admin -P list.txt target)
1098|Client-Side JavaScript Validation|Blacklisting SQL Keywords|Hiding Database Error Messages
1100|OAuth 2.0 Authorization Code Grant|Lightweight Directory Access Protocol (LDAP)|Remote Authentication Dial-In User Service (RADIUS)
1101|SAML 2.0 Assertion Framework|Kerberos Version 5 (RFC 4120)|LDAP Version 3 (RFC 4511)
1102|Security Assertion Markup Language (SAML)|System for Cross-domain Identity Management (SCIM)|Lightweight Directory Access Protocol (LDAP)
1103|TOTP (Time-Based One-Time Password)|RADIUS Challenge-Response|SAML Web Browser SSO
1104|The Global Catalog server (running LDAP queries on TCP port 3268)|The DNS Server (resolving service records on TCP/UDP port 53)|The Certificate Authority (issuing certificates on TCP port 443)
1105|Service Ticket (ST)|Session Cookie (SC)|Privilege Attribute Certificate (PAC) only
1106|Security Identifier (SID)|User Principal Name (UPN)|Distinguished Name (DN)
1107|Kerberos (Version 5)|LDAP Simple Bind|MS-CHAPv2 over RADIUS
1108|Mandatory Access Control (MAC)|Role-Based Access Control (RBAC)|Attribute-Based Access Control (ABAC)
1109|Discretionary Access Control (DAC)|Role-Based Access Control (RBAC)|Rule-Based Access Control (RuBAC)
1110|Discretionary Access Control (DAC)|Mandatory Access Control (MAC)|Attribute-Based Access Control (ABAC)
1111|Role-Based Access Control (RBAC)|Discretionary Access Control (DAC)|Mandatory Access Control (MAC)
1112|Single Sign-On (SSO)|Identity Federation (FIM)|Password Policy Enforcement (GPO)
1113|Dictionary Attack|Hybrid Attack|Password Spraying Attack
1114|Cryptographic Nonce Reuse|Base64 Encoding|Initialization Vector Truncation
1115|John the Ripper (CPU-only build)|Ophcrack|THC-Hydra
1116|Cain & Abel|Ophcrack|THC-Hydra
1117|Credential Stuffing Attack|Brute-Force Attack|Rainbow Table Attack
1118|MD5, SHA-1, and CRC32|SHA-256, SHA-384, and SHA-512|HMAC, CMAC, and GMAC
1119|Triple Data Encryption Standard (3DES)|Blowfish|Data Encryption Standard (DES)
1121|Electronic Codebook (ECB)|Cipher Block Chaining (CBC)|Output Feedback (OFB)
1122|ChaCha20|AES-CTR|A5/1
1123|The difficulty of solving the discrete logarithm problem on an elliptic curve.|The difficulty of finding two inputs that produce the same hash value.|The difficulty of reversing a substitution and permutation network.
1124|Diffie-Hellman over a Prime Field|Digital Signature Algorithm (DSA)|ElGamal Encryption
1125|RSA Digital Signature (RSA-PSS)|Hash-based Message Authentication Code (HMAC)|Advanced Encryption Standard Key Wrap (AES-KW)
1126|Non-Repudiation|Key Escrow|Collision Resistance
1128|The Pigeonhole Preimage / Exhaustive Search|The Monty Hall Problem / Guessing Attack|The Meet-in-the-Middle / Known-Plaintext Attack
1129|Digital Signature (RSA / DSA)|Salted Password Hash (bcrypt / scrypt)|Cyclic Redundancy Check (CRC32 / Adler)
1131|ITU-T X.500 Standard (RFC 4510)|PKCS #12 Standard (RFC 7292)|PGP Message Format (RFC 4880)
1133|Validation Authority (VA)|Certificate Repository (CR)|Key Escrow Agent (KEA)
1135|Birthday Attack (e.g., Sweet32)|Meet-in-the-Middle Attack (e.g., on 2DES)|Downgrade Attack (e.g., FREAK, Logjam)
1137|Secure Sockets Layer (SSL / TLS)|Remote Desktop Protocol (RDP)|IP Security (IPsec / ESP)
1138|PEM (Privacy Enhanced Mail transport)|SPF (Sender Policy Framework)|DKIM (DomainKeys Identified Mail)
1140|Banking Trojan|Downloader Trojan|Defacement Trojan
1141|User-Mode Rootkit|Library-Level Rootkit|Bootloader-Level Rootkit
1142|Scareware (fake antivirus pop-ups)|Spyware (keyloggers and screen capture)|Wiper Malware (destroys data with no ransom)
1143|Macro Virus|Boot Sector Virus|Cavity Virus
1144|Bring Your Own Vulnerable Driver (BYOVD)|Drive-by Download|Supply Chain Attack
1145|DLL Injection (Remote Thread Creation)|Reflective Loading (In-Memory Module)|Process Doppelgänging (NTFS Transaction Abuse)
1146|Metamorphic Malware|Stealth Malware|Armored Malware
1148|Export Address Table (EAT)|Section Table|Relocation Table
1149|Process Explorer (ProcExp)|Autoruns|TCPView
1150|IDA Free|OllyDbg|radare2
1152|Lockheed Martin Cyber Kill Chain|Common Weakness Enumeration (CWE)|Diamond Model of Intrusion Analysis
1154|Script Kiddies|Hacktivist Collective|Organized Spam Networks
1157|Incident Report Form|Non-Disclosure Agreement|Rules of Engagement Document
1158|Autopsy|Wireshark|FTK Imager
1159|Health Insurance Portability and Accountability Act (HIPAA)|Sarbanes-Oxley Act (SOX)|Payment Card Industry Data Security Standard (PCI DSS)
1160|Gramm-Leach-Bliley Act (GLBA)|Federal Information Security Management Act (FISMA)|Sarbanes-Oxley Act (SOX)
1161|ISO/IEC 27001 Information Security Standard|General Data Protection Regulation (GDPR)|Control Objectives for Information Technology (COBIT)
1162|Gramm-Leach-Bliley Act (GLBA / Financial Modernization)|Federal Information Security Management Act (FISMA)|Digital Millennium Copyright Act (DMCA)
1165|Maximizing the number of exploited systems to show the value of the test|Public disclosure of findings before the client has applied fixes|Testing outside the agreed scope whenever a flaw looks interesting
1166|1) Select, 2) Categorize, 3) Assess, 4) Implement, 5) Monitor, 6) Authorize.|1) Categorize, 2) Implement, 3) Select, 4) Authorize, 5) Assess, 6) Monitor.|1) Categorize, 2) Select, 3) Assess, 4) Implement, 5) Monitor, 6) Authorize.
1167|DREAD Framework|PASTA Framework|OCTAVE Framework
1168|Annualized Rate of Occurrence (ARO) × Asset Value (AV) = Single Loss Expectancy (SLE)|Annualized Loss Expectancy (ALE) × Exposure Factor (EF) = Single Loss Expectancy (SLE)|Asset Value (AV) ÷ Annualized Rate of Occurrence (ARO) = Single Loss Expectancy (SLE)
1169|Risk Avoidance (Risk Elimination)|Risk Mitigation (Risk Reduction)|Risk Acceptance (Risk Retention)
1170|ISO/IEC 27002|ISO 22301|ISO/IEC 15408
1171|Training Data Poisoning Attack (Backdoor Insertion)|Model Denial of Service (Unbounded Consumption)|Model Theft (Model Extraction)
1172|Direct Prompt Injection (User Jailbreak)|Insecure Output Handling (OWASP LLM02)|Training Data Poisoning (OWASP LLM03)
1173|Model Evasion / Adversarial Examples (Inference Time)|Model Theft / Model Extraction (OWASP LLM10)|Prompt Injection / Jailbreaking (OWASP LLM01)
1174|Model Extraction / Surrogate Model Attack|Data Poisoning / Backdoor Attack|Adversarial Evasion / Perturbation Attack
`;
