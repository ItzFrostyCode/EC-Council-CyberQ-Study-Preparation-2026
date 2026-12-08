// Study glossary for the Concept Reviewer, Modules 07–09. Written for study; not quoted from the sources.
(window.CONCEPT_GLOSSARY = window.CONCEPT_GLOSSARY || []).push(`
Document root | The web server directory that holds the site's HTML files and other content served to clients. | web content; HTML files; served directory; htdocs
Server root | The top directory of the web server that stores its configuration, logs and executables. | configuration; logs; server files; installation
Directory traversal | Manipulating file paths, often with ../, to reach files outside the intended web folder. | dot dot slash; path manipulation; restricted files; ../
Top-level root directory | The highest directory of a file system, above all others. | root; highest level; file system; parent
Website defacement | Unauthorized change of a website's visible content, often to send a message or damage reputation. | altered homepage; vandalism; hacktivism; reputation
Web cache poisoning attack | Forcing a cache to store a malicious response that is then served to other users. | cached response; shared cache; malicious content; many victims
Web server misconfiguration | Insecure server settings such as default accounts, unneeded services or verbose errors. | default settings; open services; weak permissions; errors
Hybrid attack | Password attack that adds numbers and symbols to dictionary words. | dictionary plus characters; mutation; combined; guesses
Guessing | Trying likely passwords by hand or from personal knowledge. | manual; common choices; personal data; trial
SSH brute-force attack | Repeatedly trying credentials against an SSH service until one works. | port 22; many attempts; remote shell; tunnel
SQL injection | Inserting SQL through application input so the database runs unintended queries. | input in query; database; bypass login; data theft
DNS server hijacking | Compromising a DNS server and changing records to send users to the attacker's server. | altered records; redirect; compromised DNS; fake site
DNS amplification attack | Small spoofed DNS queries produce large replies aimed at the victim. | reflection; spoofed source; large response; DDoS
Virtual hosting | Running several websites or domains on one server. | multiple domains; one server; shared; name-based
Virtual document tree | Storage that lives on a different machine or disk but appears under the web content. | remote storage; mapped directory; another machine; document root
Server-side request forgery | Tricking a server into making requests to internal or other systems for the attacker. | SSRF; server makes request; internal network; URL input
Web server password cracking | Recovering credentials for web server services such as FTP, SSH or admin panels. | credential attack; admin access; brute force; dictionary
ShellPhish | A tool that builds phishing pages imitating popular sites for testing. | phishing pages; templates; social engineering; testing
Web proxy | A server between client and web server that forwards requests and responses. | intermediary; forwards; filtering; caching
Banner grabbing | Reading a service's response headers to learn its software name and version. | fingerprinting; version; headers; recon
CVE database | The public catalog of known vulnerabilities with unique identifiers. | CVE ID; known flaws; lookup; MITRE
Screen and filter incoming traffic requests | A server countermeasure that blocks unwanted requests before they reach services. | filtering; firewall; countermeasure; inspect
Disabling unnecessary services and restricting administrative access | Hardening that shrinks the attack surface. | hardening; least services; admin limits; attack surface
Web Application Firewall | A filter that inspects HTTP traffic to block attacks such as injection and XSS. | WAF; layer 7; HTTP filtering; protect web app
Presentation layer | The part of a web application that displays information and takes user input. | user interface; browser; HTML/CSS; front end
Business logic layer | The layer that applies the application's rules and processes requests. | processing; rules; application server; middle tier
Layer 5 | In the web vulnerability stack, the web server software layer (for example Apache or IIS). | web server; Apache/IIS; vulnerability stack; CVE
Layer 2 | In the web vulnerability stack, the network layer: routers and switches. | network devices; switches; CAM table; stack
Layer 3 | In the web vulnerability stack, the operating system. | operating system; open ports; patches; stack
Layer 7 | In the web vulnerability stack, the custom web applications. | custom applications; business logic flaws; top layer; stack
Database layer | The layer that stores, manages and retrieves application data. | data storage; DBMS; queries; back end
Web server logic layer | The layer that handles HTTP requests, sessions and server-side processing. | request handling; web server; scripts; sessions
Layer 4 | In the web vulnerability stack, the database. | database; data theft; SQL; stack
Layer 1 | In the web vulnerability stack, security controls such as IDS and IPS. | IDS/IPS; protection layer; bottom; stack
Service registry | The directory where web services are published and discovered. | UDDI; publish and find; directory; broker
Service provider | The party that hosts and publishes a web service. | offers service; publish; host; implements
Service requester | The client that finds and consumes a web service. | consumer; find and bind; client; invokes
Service description | The WSDL document that tells how to call a service. | WSDL; interface; operations; endpoint
UDDI | Universal Description, Discovery and Integration, a registry for finding web services. | registry; discovery; publish; directory
WSDL | Web Services Description Language, XML describing a service's operations and endpoints. | XML; describes service; operations; endpoint
REST | An architectural style using HTTP methods on resources, usually with JSON. | GET POST PUT DELETE; resources; stateless; lightweight
JSON | A lightweight text format for exchanging data as name and value pairs. | data format; lightweight; key-value; APIs
WS-Security | A standard adding signatures and encryption to SOAP messages. | SOAP security; signing; encryption; tokens
WS-Policy | A standard for expressing a web service's requirements and capabilities. | policy; requirements; capabilities; SOAP
Find | The web service operation where a requester looks up a service in the registry. | discover; registry lookup; requester; operation
Publish | The operation where a provider registers its service description. | register service; provider; registry; operation
Bind | The operation where the requester connects to and uses the service. | invoke; connect; requester-provider; operation
Service | The software functionality offered over a network through a defined interface. | function; endpoint; web service; interface
SOAP | An XML-based messaging protocol for web services. | XML envelope; messaging; WSDL; protocol
A1 – Injection | OWASP 2017 risk where untrusted data is sent to an interpreter as part of a command or query. | SQL/LDAP/OS injection; interpreter; untrusted data; OWASP A1
Injection Flaws | Weaknesses that let input be run as commands or queries. | untrusted input; interpreter; SQL; command
XML external entity (XXE) | Attack on XML parsers that process external entity references, exposing files or internal systems. | XML parser; external entity; file read; billion laughs
A4 – XML External Entity (XXE) | OWASP 2017 category for unsafe processing of external entities in XML. | OWASP A4; XML; internal files; SSRF
Security Misconfiguration | Insecure defaults, incomplete setup or verbose errors anywhere in the stack. | default accounts; unneeded features; errors; hardening
A6 – Security misconfiguration | OWASP 2017 risk for insecure or default configuration. | OWASP A6; defaults; open cloud storage; verbose errors
A2 – Broken authentication | OWASP 2017 risk where flawed login or session handling lets attackers take identities. | OWASP A2; session ID; passwords; account takeover
Broken Authentication | Weak authentication or session management that allows impersonation. | credential stuffing; session theft; weak login; takeover
Insecure Deserialization | Processing untrusted serialized objects, which can lead to code execution. | serialized objects; tampering; remote code; untrusted data
A8 – insecure deserialization | OWASP 2017 risk for deserializing untrusted data. | OWASP A8; objects; code execution; privilege change
Insufficient Logging and Monitoring | Security events are not recorded or watched, so attacks go unnoticed. | no logs; late detection; alerting; forensics
A10 – insufficient logging and monitoring | OWASP 2017 risk for missing logging and response. | OWASP A10; undetected breach; logs; alerts
A7 – cross-site scripting (XSS) | OWASP 2017 risk where untrusted data in a page runs script in the victim's browser. | OWASP A7; script; browser; escaping
Cross-site scripting (XSS) | Injecting script into web pages viewed by others because output is not properly encoded. | malicious script; victim browser; cookie theft; output encoding
Sensitive Data Exposure | Confidential data is not properly protected in storage or transit. | weak crypto; plaintext; keys; leak
A3 – Sensitive data exposure | OWASP 2017 risk for inadequately protected sensitive data. | OWASP A3; encryption; TLS; keys
Burp Suite | An integrated web application testing platform with proxy, scanner and attack tools. | intercepting proxy; Intruder; Repeater; web testing
Power2Go 13 | Disc burning and backup software, not a security testing tool. | disc burning; media; backup; distractor
Recuva® | A utility for recovering deleted files. | file recovery; undelete; Windows; forensics
FileVault | The full disk encryption feature of macOS. | macOS; disk encryption; XTS-AES; protect data
Sequencer tool | Burp component that tests the randomness of tokens such as session IDs. | randomness; token quality; session IDs; Burp
Repeater tool | Burp component for manually modifying and resending single requests. | manual resend; modify request; compare response; Burp
Intruder tool | Burp component that automates customized attacks against parameters. | automated attacks; payloads; fuzzing; Burp
Intercepting proxy | A proxy that captures and lets you edit traffic between browser and application. | man in the middle; inspect; modify; Burp
Reflected XSS | Script sent in a request is immediately echoed back by the server, usually through a crafted link. | non-persistent; crafted URL; echoed; victim clicks
DOM-based XSS | The flaw is in client-side script that writes untrusted data into the page's DOM. | client-side; DOM; JavaScript; no server echo
Stored XSS | Malicious script is saved on the server and runs for every visitor of the page. | persistent; database; every visitor; comment field
Parameter tampering | Changing values in URLs, forms or cookies to alter application behavior. | modify price; hidden field; URL values; validation
Parameter/form tampering | Manipulating parameters exchanged between client and server. | form fields; query string; cookies; privileges
Improper error handling | Error messages reveal internal details useful to attackers. | stack trace; verbose errors; information leak; debugging
Unvalidated inputs | Input is used without checking, enabling many attacks. | no validation; trust input; injection; overflow
Insufficient transport layer protection | Traffic is not protected with strong, valid TLS. | no TLS; weak ciphers; invalid certificate; sniffing
Broken Access Control | Restrictions on authenticated users are not properly enforced. | authorization; access others' data; admin functions; IDOR
Cross-Site Request Forgery | A logged-in user's browser is tricked into sending an unwanted request. | CSRF; forged request; authenticated session; anti-CSRF token
HTTP Response Splitting | Injecting CR and LF characters into headers to create a second, attacker-controlled response. | CRLF; headers; split response; cache poisoning
Insecure Direct Object Reference | Changing an object identifier to reach another user's data because access is not checked. | IDOR; change ID; authorization missing; records
OWASP Web Security Testing Guide | OWASP's structured methodology for testing web applications. | WSTG; testing methodology; web security; checklist
Black-box testing | Testing without knowledge of internal code or design. | no source code; attacker view; external; behavior
White-box testing | Testing with full knowledge of code and design. | source code; full information; internal; thorough
Static Application Security Testing | Analyzing code without running it. | SAST; source code; early; not executed
Dynamic Application Security Testing | Testing the application while it is running. | DAST; running app; external inputs; runtime
Context-aware output encoding | Encoding data according to where it is placed (HTML, attribute, script) to stop XSS. | escape output; XSS defense; context; safe display
Implementing anti-CSRF tokens | Adding unpredictable tokens to requests so forged ones are rejected. | CSRF defense; unique token; verify; forms
Construct LDAP search filters by concatenating strings | An unsafe practice that allows LDAP injection. | unsafe; concatenation; LDAP injection; avoid
Integrate database server and web server | Placing both on one machine, which widens the impact of a compromise. | unsafe design; separate them; single point; avoid
Out-of-band SQL injection | Results are sent through a different channel such as DNS or email. | different channel; DNS/HTTP; no direct reply; server features
Blind SQL injection | No data or errors are shown, so information is inferred from behavior. | inferential; true/false; delays; no output
In-band SQL injection | The same channel is used to inject and to receive results. | same channel; error-based; UNION; direct results
Error-based SQL injection | Provoking database errors that reveal structure or data. | error messages; schema leak; in-band; verbose
UNION SQL injection | Using UNION SELECT to append the attacker's query results to the original ones. | UNION SELECT; combine results; column count; in-band
Boolean-based blind SQL injection | Sending true or false conditions and watching how the page changes. | true/false; page difference; inference; blind
Time-based blind SQL injection | Making the database delay when a condition is true. | delay; WAITFOR/SLEEP; timing; blind
Blind or inferential SQL injection | The category where answers are deduced rather than displayed. | inference; boolean; time-based; no output
Inferential SQL injection | Another name for blind SQL injection. | blind; deduce; responses; no data shown
Piggybacked query | Appending an extra statement after a semicolon so both run. | stacked query; semicolon; additional statement; DROP
Heavy query | A deliberately expensive query used to create a time delay. | time delay; large joins; blind; no sleep function
Logically incorrect query | Sending broken queries to get errors that reveal database details. | illegal query; error info; type mismatch; recon
End-of-line comment | Using -- or # to ignore the rest of the original query. | comment out; --; bypass password check; truncate query
In-line comments | Using /* */ inside a query to disguise it or bypass filters. | /* */; obfuscate; filter evasion; inside statement
Concatenating untrusted input directly into SQL statements | The coding mistake that makes SQL injection possible. | root cause; string building; dynamic SQL; unsafe
Tautology | An injected condition that is always true, such as 1=1, to bypass checks. | always true; OR 1=1; login bypass; WHERE clause
sqlmap | An open-source tool that automates finding and exploiting SQL injection. | automated; database takeover; open source; detection
DSSS | Damn Small SQLi Scanner, a tiny SQL injection scanner. | SQLi scanner; small; Python; detection
Database-backed web applications | Applications that query a database from user input, the target of SQL injection. | dynamic site; database queries; target; input fields
SQL injection testing | Checking input fields and parameters for injectable queries. | assessment; test inputs; authorized; find flaws
WAITFOR DELAY | SQL Server command that pauses execution, used in time-based injection. | SQL Server; pause; time-based; blind
Foremost | A file carving tool for recovering files in forensics. | file carving; forensics; recovery; headers
Autopsy | A graphical digital forensics platform. | forensics; disk analysis; The Sleuth Kit; GUI
WinHex | A hex editor used for data recovery and forensics. | hex editor; disk editing; forensics; raw data
Parameterized queries | Queries where input is passed separately as parameters and never treated as code. | prepared statements; bind variables; main SQLi defense; data only
Least privilege | Giving accounts only the rights they need, limiting damage. | minimal rights; database account; limit impact; permissions
Input validation | Checking that input matches the expected type, length and format. | allowlist; sanitize; reject bad input; defense
Security code reviews and application security testing | Examining code and testing the app to find flaws before release. | code review; testing; before deployment; find SQLi
Construct dynamic SQL with concatenated input values | An unsafe practice that invites SQL injection. | unsafe; concatenation; dynamic SQL; avoid
Build Transact-SQL statements directly from user input | An unsafe practice in SQL Server that allows injection. | unsafe; T-SQL; user input; avoid
Bandwidth | The amount of data a link can carry per unit of time, measured in bits per second. | bps; data rate; capacity; throughput
Industrial, scientific, and medical (ISM) band | Radio frequencies set aside internationally for unlicensed industrial, scientific and medical use, such as 2.4 GHz. | unlicensed; 2.4 GHz; radio spectrum; Wi-Fi/Bluetooth
Frequency-hopping spread spectrum (FHSS) | Transmitting by rapidly switching the carrier among many frequencies in a pseudo-random order. | hop channels; pseudo-random; resist interference; spread spectrum
Orthogonal frequency-division multiplexing (OFDM) | Splitting a signal over many closely spaced orthogonal subcarriers. | subcarriers; multiplexing; high data rate; 802.11a/g/n
SSID | The human-readable name of a wireless network, up to 32 characters. | network name; 32 characters; broadcast; identifier
BSSID | The MAC address of the access point that forms a wireless cell. | AP MAC address; 48-bit; cell identifier; hardware address
MIMO-OFDM | Using multiple antennas together with OFDM to raise throughput. | multiple antennas; spatial streams; 802.11n; capacity
FH-CDMA | Frequency-hopping code division multiple access, combining hopping with code-based sharing. | frequency hopping; multiple access; codes; spread spectrum
802.11e | Amendment adding quality of service for time-sensitive traffic. | QoS; voice and video; WMM; priority
802.11n | Standard using MIMO for higher speeds in 2.4 and 5 GHz. | MIMO; 600 Mbps; Wi-Fi 4; dual band
802.11d | Amendment for operating in different countries' regulatory domains. | regulatory domain; country; roaming; international
802.11g | 54 Mbps standard in the 2.4 GHz band. | 54 Mbps; 2.4 GHz; OFDM; backward compatible with b
802.11i | The security amendment that defines WPA2 and CCMP. | security; WPA2; AES; RSN
WPA2-Enterprise | WPA2 with central authentication using 802.1X, EAP and a RADIUS server. | RADIUS; EAP; per-user login; AES-CCMP
WPA3-Personal | WPA3 for home use, using SAE to resist offline password guessing. | SAE; dragonfly; password; forward secrecy
WPA3-Enterprise | WPA3 for organizations with 802.1X and stronger cryptography, optionally 192-bit. | 192-bit; GCMP-256; 802.1X; enterprise
WPA2-Personal | WPA2 using a pre-shared key for homes and small offices. | PSK; shared password; AES; home
WPA | The interim replacement for WEP using TKIP with RC4. | TKIP; RC4; 128-bit; per-packet key
LEAP | Cisco's lightweight EAP, vulnerable to dictionary attacks. | Cisco; EAP; weak; password cracking
CCMP | The AES-based encryption protocol used by WPA2. | AES; 128-bit; integrity MIC; WPA2
WEP | The original Wi-Fi encryption, broken because of RC4 with a short 24-bit IV. | RC4; 24-bit IV; insecure; obsolete
ZigBee | A low-power, low-data-rate wireless mesh protocol based on 802.15.4. | 802.15.4; low power; mesh; IoT
Bluetooth | Short-range wireless technology for connecting devices. | short range; pairing; 2.4 GHz; personal area
WPA3 | The current Wi-Fi security standard with SAE and protected management frames. | SAE; stronger; PMF; successor of WPA2
WPA2 | The Wi-Fi security standard using AES-CCMP. | AES; CCMP; 802.11i; four-way handshake
Jamming signal attack | Transmitting noise on the wireless frequency to block communication. | radio noise; denial of service; blocks signal; jammer
Ad-Hoc connection attack | Exploiting device-to-device Wi-Fi connections that bypass access point security. | peer to peer; no AP; USB adapter; weak security
Rogue AP attack | An unauthorized access point connected to the network, giving a backdoor. | unauthorized AP; inside network; backdoor; bypass
Honeypot AP attack | A fake access point with an attractive name that lures users to connect. | evil twin; lure; same SSID; intercept
Key reinstallation attack | KRACK: abusing the WPA2 four-way handshake to make a key be reused. | KRACK; four-way handshake; nonce reuse; WPA2
AP MAC spoofing | Copying an access point's MAC address to impersonate it. | spoof BSSID; impersonate AP; filtering bypass; clone
Airdecap-ng | Aircrack-ng tool that decrypts WEP or WPA capture files. | decrypt capture; known key; pcap; aircrack suite
Airgraph-ng | Tool that draws graphs of relationships between clients and access points. | visualization; clients and APs; graph; aircrack suite
Easside-ng | Tool for communicating through a WEP access point without knowing the key. | WEP; no key needed; aircrack suite; auto
Airmon-ng | Tool that puts a wireless card into monitor mode. | monitor mode; enable interface; aircrack suite; capture
Aireplay-ng | Tool that injects and replays wireless frames, such as deauthentication. | packet injection; deauth; replay; generate traffic
Wesside-ng | Tool that automatically recovers a WEP key. | automatic WEP crack; key recovery; aircrack suite; one command
Packetforge-ng | Tool that creates encrypted packets for injection. | forge packets; injection; keystream; aircrack suite
Airtun-ng | Tool that creates a virtual tunnel interface for wireless monitoring. | virtual interface; tunnel; WIDS; inject
WZCook | Tool that recovers WEP keys stored by Windows wireless configuration. | stored keys; Windows XP; WEP recovery; WZC
Airdrop-ng | Tool for rule-based deauthentication of wireless clients. | deauth rules; kick clients; aircrack suite; targeted
Non-pairable mode | A Bluetooth setting that rejects pairing requests. | reject pairing; security mode; no new bonds; locked
Discoverable mode | A Bluetooth setting where the device is visible to others. | visible; responds to inquiries; searchable; exposed
Non-discoverable mode | The device does not answer discovery inquiries. | hidden; no inquiry response; safer; invisible
Limited discoverable mode | The device is visible only for a short time. | temporary visibility; time limit; pairing window; inquiry
KNOB attack | Key Negotiation of Bluetooth: forcing very short encryption keys that can be brute-forced. | key entropy; 1 byte; downgrade; brute force
BluePrinting | Collecting information about a Bluetooth device such as model and firmware. | fingerprinting; device info; manufacturer; recon
BlueSniff | A tool and technique for discovering hidden Bluetooth devices. | war driving; discovery; proof of concept; sniff
MAC spoofing attack | Changing a hardware address to impersonate another device. | fake MAC; impersonation; bypass filter; clone
Bluesnarfing | Stealing data such as contacts from a device over Bluetooth. | data theft; contacts; unauthorized access; snarf
Bluejacking | Sending unsolicited messages to nearby Bluetooth devices. | unwanted messages; annoyance; no data theft; anonymous
Bluesmacking | A denial of service by sending oversized L2CAP packets to a Bluetooth device. | DoS; ping of death; L2CAP; crash
Btlejacking | Hijacking or jamming Bluetooth Low Energy connections. | BLE; take over; sniff; Micro:Bit
Limit the strength of the wireless network | Reducing transmit power so the signal does not reach beyond the premises. | signal power; coverage; countermeasure; perimeter
Dis-encryption when establishing a Bluetooth connection | Turning encryption off, which exposes the data. | unsafe; keep encryption on; avoid; exposure
M10—extraneous functionality | OWASP Mobile risk: hidden backdoors or test features left in the app. | backdoor; debug code; hidden feature; M10
M8—code tampering | OWASP Mobile risk: modifying app code or resources. | modified binary; repackaging; hooking; M8
M5—insufficient cryptography | OWASP Mobile risk: weak or wrongly used encryption. | weak algorithm; key handling; M5; decrypt
M2—insecure data storage | OWASP Mobile risk: sensitive data stored without protection on the device. | plaintext storage; logs; SQLite; M2
Sensitive data storage | Keeping confidential data on the device, which needs encryption. | local data; encrypt; protect; device
Man-in-the-middle | Intercepting and possibly altering communication between two parties. | intercept; relay; alter; impersonate both
OS data caching | The system caches data such as screenshots or keystrokes that attackers can recover. | cache; leftover data; memory; leak
Rooting | Gaining administrator access on a device to bypass restrictions. | root access; remove limits; Android; security risk
Android rooting | Getting root privileges on Android. | superuser; custom ROM; bypass sandbox; risk
Insecure authentication | Weak verification of users that attackers can bypass. | weak login; no server check; M4; bypass
Reverse engineering | Analyzing a binary to learn its code, algorithms and secrets. | decompile; analyze binary; disassembler; M9
Improper platform usage | Misusing platform features or security controls. | M1; permissions; keychain misuse; guidelines
Framing | Loading a page inside a frame to trick users or abuse trust. | iframe; overlay; click deception; web
Simjacker | An attack using a crafted SMS to command software on the SIM card and track the phone. | SIM; binary SMS; location; S@T browser
Click-jacking | Tricking a user into clicking something different from what they see. | invisible layer; overlay; hijacked click; UI redress
Bluebugging | Taking control of a phone over Bluetooth to make calls or read messages. | remote control; calls and SMS; backdoor; Bluetooth
Man-in-the-mobile | Malware on a phone that intercepts one-time codes and messages. | steal OTP; SMS interception; banking; mobile trojan
SS7 | Signaling System 7, the telephone signaling protocol whose weaknesses allow interception and tracking. | telecom signaling; intercept SMS; location; carrier
HaLow | Wi-Fi 802.11ah for long range and low power IoT. | 802.11ah; sub-1 GHz; long range; IoT
Agent smith attack | Malware that replaces installed apps with malicious versions without the user knowing. | app replacement; ads; third-party store; Android
SIM card attack | Attacks against the SIM, such as cloning or swapping, to control a number. | SIM swap; cloning; number takeover; OTP theft
Spyic | Commercial phone monitoring software. | spyware; tracking; messages; monitoring
Hex Editor Neo | A binary file editor. | hex editing; binary; analysis; patching
BitLocker | Windows full disk encryption. | disk encryption; TPM; Windows; data at rest
Data leakage and endpoint security issues | BYOD risk where company data escapes through unprotected personal devices. | leak; endpoint; personal device; control
Infrastructure issues | BYOD difficulty of supporting many platforms and connections. | compatibility; support; networks; management
Sharing confidential data on unsecured networks | BYOD risk of sending company data over public Wi-Fi. | public Wi-Fi; interception; cleartext; remote work
Improperly disposing of devices | Discarding devices without wiping data. | disposal; wipe; recovery; leftover data
Lack of awareness | Users do not know the risks or policies. | training; user mistakes; policy; education
Lost or stolen devices | Devices holding company data go missing. | theft; remote wipe; encryption; screen lock
Lost devices | Misplaced devices that may expose stored data. | misplaced; remote lock; tracking; wipe
Mixing personal and private data | Keeping work and personal data together, risking exposure and deletion problems. | containerization; separate data; BYOD; privacy
Insufficient encryption on personal devices | Data on personal devices is not properly encrypted. | weak protection; plaintext; encryption; BYOD
IBM MaaS360 | A unified endpoint and mobile device management platform. | MDM; UEM; device policy; remote wipe
Fiddler | A web debugging proxy that captures HTTP traffic. | proxy; HTTP inspection; debugging; traffic
CxSAST | Checkmarx static application security testing for source code. | SAST; code scan; Checkmarx; developers
Ability to bypass organization’s network policy rules | BYOD risk where wireless devices avoid network controls. | bypass policy; wireless; unmanaged; control gap
Support for many different devices | The challenge of securing varied platforms and versions. | diversity; management overhead; compatibility; BYOD
Stolen devices | Devices taken by thieves, risking data exposure. | theft; remote wipe; encryption; reporting
Zimperium’s zIPS | Mobile threat defense for iOS and Android. | mobile IPS; device, network, app attacks; on-device; BYOD
Lookout Personal | A mobile security app against malware and theft. | mobile antivirus; phishing protection; find phone; consumer
Cain & Abel | A Windows password recovery and sniffing tool. | password recovery; ARP poisoning; Windows; sniffer
FTK Imager | A forensic tool for imaging drives and previewing data. | disk image; forensics; preserve evidence; preview
`);
