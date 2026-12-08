// Full, direct descriptions and extra recognition clues. Modules 06–07. Written for study.
(window.CONCEPT_FULL = window.CONCEPT_FULL || []).push(`
NNTP | Network News Transfer Protocol distributes, retrieves and posts Usenet news articles, normally on port 119, in cleartext. | news articles; port 119
SNMP | Simple Network Management Protocol monitors and manages devices using UDP ports 161 and 162. Versions 1 and 2c send the community string in cleartext. | device management; community string
Telnet | Telnet gives remote command-line access on port 23 and sends everything, including passwords, unencrypted. SSH replaces it. | port 23; cleartext remote login
POP | Post Office Protocol downloads email from the server (port 110). Without TLS the password is readable. | download mail
IMAP | IMAP reads email that stays on the server and syncs across devices (port 143, or 993 with TLS). | mail kept on server
FTP | File Transfer Protocol moves files using ports 20 and 21 and sends logins in cleartext. Use SFTP or FTPS. | file transfer; unencrypted
SSL | SSL is the old protocol for encrypting connections. It is broken and replaced by TLS, though people still say SSL. | predecessor of TLS
HTTPS | HTTP inside TLS: web traffic is encrypted and the server is verified, on port 443. | secure web; port 443
Data link layer | OSI layer 2 moves frames between devices on the same network using MAC addresses. Sniffers capture here. | MAC addresses; frames
Network layer | OSI layer 3 handles IP addresses and routing between networks. | IP and routing
Transport layer | OSI layer 4 delivers data between applications using TCP or UDP and port numbers. | TCP, UDP, ports
Physical layer | OSI layer 1 is the cables, radio signals and hardware that carry bits. | cables and signals
Passive sniffing | Capturing traffic without sending anything. Works where traffic reaches every device, such as hubs or monitor-mode Wi-Fi. | listen only; hub
Active sniffing | Sniffing on switched networks by sending traffic that redirects or floods, such as ARP spoofing or MAC flooding. | injects packets on a switch
MAC flooding | Sending huge numbers of fake MAC addresses until the switch table is full, so it forwards frames to all ports like a hub. | CAM table full; fail open
MAC duplicating | Copying a legitimate device's MAC address so the switch sends its traffic to you too. Also called MAC cloning or spoofing. | uses victim's MAC
DNS poisoning | Putting false answers into DNS so a name leads to the attacker's address. | wrong IP for a real name
ARP poisoning | Sending forged ARP replies so devices link the attacker's MAC to another IP, redirecting traffic through the attacker. | man in the middle on LAN
Ettercap | A tool for man-in-the-middle attacks and sniffing on a LAN, including ARP poisoning. | ARP MITM tool
Trape | A tool for tracking and gathering information about people online. | tracking and OSINT
Netstat | A command that shows current connections, listening ports and network statistics. | active connections
BetterCAP | A modern framework for network monitoring and attacks such as ARP and DNS spoofing. | MITM framework
hping3 | A command-line tool that crafts custom TCP, UDP and ICMP packets, used for firewall testing and flood simulation. | custom packets
DHCP starvation | Flooding the DHCP server with requests from fake MACs until it has no addresses left. A rogue DHCP server may follow. | exhaust IP pool
ARP spoofing | Faking ARP messages to claim another device's IP address. | forged ARP
macof | A dsniff tool that floods a switch with random MAC addresses. | MAC flooding tool
Ping method | Detects a sniffer by pinging its IP with a wrong MAC; only a card in promiscuous mode accepts it and replies. | wrong MAC, correct IP
DNS method | Detects a sniffer because many sniffers do reverse DNS lookups for captured addresses; watch for those queries. | reverse lookup traffic
ARP method | Detects a sniffer by sending a non-broadcast ARP; a promiscuous host stores it and reveals itself when pinged. | non-broadcast ARP
Dynamic ARP Inspection | A switch feature that checks ARP packets against trusted IP-MAC bindings and drops fake ones. | stops ARP spoofing
Smurf attack | Sends ICMP echo requests to a broadcast address with the victim's IP as source, so every host replies to the victim. | broadcast ping; spoofed victim
Ping of death | Sends an oversized or malformed ping that crashes a system when reassembled. Modern systems are patched. | oversized ICMP packet
Fragmentation attack | Sends fragmented packets that waste resources or confuse reassembly. | broken-up packets
Permanent Denial-of-Service attack | Damages the device itself, usually with bad firmware, so it must be replaced or reflashed. Also called phlashing. | bricks hardware
SYN flood attack | Sends many TCP SYN requests and never completes the handshake, filling the server's half-open connection queue. | incomplete three-way handshake
UDP flood | Floods the target with UDP packets, forcing it to process and reply, using up bandwidth. | many UDP packets
ICMP flood | Floods the target with ping requests. | many pings
Low Orbit Ion Cannon (LOIC) | A simple tool that floods a target with TCP, UDP or HTTP requests. | basic flooding tool
High Orbit Ion Cannon (HOIC) | A stronger HTTP flooding tool that can target up to 256 URLs at once. | 256 URLs; HTTP GET and POST
Arpspoof | A dsniff tool that sends fake ARP replies to redirect traffic. | ARP redirect tool
NetBIOS Enumerator | Lists NetBIOS names, users and shares on a network. | Windows enumeration
DRDoS attack | Distributed reflection DoS: spoofed requests go to many innocent servers, which reply to the victim. | reflection from third parties
Peer-to-peer attack | Misuses P2P networks to send many clients against a victim. | P2P clients flood
Phlashing | Another name for permanent DoS: destroying firmware. | firmware destroyed
DDoS attacks originate from multiple distributed systems | What makes DDoS different from DoS: many machines attack together, so blocking one source is not enough. | many sources
Multi-vector attack | A DDoS combining volume, protocol and application attacks together. | several methods at once
Botnet-based attack | Using many infected devices controlled together to attack. | army of bots
LOIC | Low Orbit Ion Cannon, a basic flooding tool. | flood tool
Octoparse | A tool that scrapes data from websites. | web scraper
Packet sniffing | Capturing and reading data packets on a network. | capture traffic
Secure remote administration and connectivity testing | Protecting management access and testing connectivity safely as part of DoS defense. | defense practice
TCP SYN cookies | A SYN flood defense: the server encodes connection data in its reply and keeps nothing until the client answers correctly. | no memory used until handshake completes
Anti-DDoS protection system | Equipment or a service that detects and filters flood traffic before it reaches the server. | traffic scrubbing
Network traffic monitoring | Watching traffic against a normal baseline to notice attacks early. | detect anomalies
Prevent the return addresses from being overwritten | Stops buffer overflows from hijacking a program, using safe code and stack protection. | stack protection
Prevent return addresses from being overwritten | Protects the stack so overflows cannot redirect execution. | overflow defense
Blind hijacking | The attacker injects into a TCP session by guessing sequence numbers while unable to see the replies. | cannot see responses
Session hijacking | Taking over a session that a real user already logged into, usually by stealing or guessing the session ID. | takeover after login
Session desynchronization | Making the client and server disagree on sequence numbers, so the real user is cut off and the attacker continues. | breaks sync
Weak session ID generation | Session IDs that are short, sequential or predictable, so they can be guessed. | predictable IDs
Session cookies | Cookies holding the session ID; whoever has the cookie is treated as the user. | stolen cookie
Session identifier exposure | The session ID leaks, for example in the URL, logs or referrer. | ID visible
Indefinite session timeout | Sessions never expire, so a stolen ID keeps working. | no expiry
Insecure handling of session IDs | Session IDs stored or sent carelessly so they can be stolen. | poor protection
Session ID prediction | Studying how IDs are made and guessing a valid one. | pattern guessing
Monitoring | The hijacking step of watching traffic to pick a session. | observe first
Monitor | The step of watching a session and its sequence numbers. | track the session
Command injection | Making the target run attacker commands: in hijacking, sending data in the stolen session; in web apps, running operating system commands through input. | commands executed
IP spoofing | Sending packets with a fake source IP to pretend to be another host. | fake source address
Manual method | Detecting hijacking by examining captured packets yourself. | analyst reads traffic
Automatic method | Detecting hijacking with IDS or IPS that alert or block automatically. | tools detect
Intrusion detection system | Watches traffic or hosts and raises alerts; it does not block by itself. | alerts only
Intrusion prevention system | Sits in the traffic path and blocks detected attacks. | blocks inline
Secure | The cookie flag that sends the cookie only over HTTPS. | HTTPS only
HttpOnly | The cookie flag that stops JavaScript from reading the cookie, reducing theft by XSS. | hidden from scripts
SameSite | The cookie setting that limits sending cookies on cross-site requests, reducing CSRF. | Strict or Lax
Regenerate the session identifier | Give a new session ID after login so a pre-planted one is useless (stops session fixation). | new ID after login
Packet capture and traffic analysis | Recording traffic and studying it to find hijacking signs. | forensic look at packets
Pass authentication cookies over HTTP connections | Unsafe: the cookie travels in cleartext and can be sniffed. | avoid
Document root | The folder holding the website's public files that the server sends to visitors. | HTML files served
Server root | The folder holding the web server's configuration, logs and programs. | config and logs
Directory traversal | Using ../ in paths to reach files outside the web folder, such as password files. | ../../
Top-level root directory | The highest folder of the file system. | root of everything
Website defacement | Changing a site's pages without permission, usually to show the attacker's message. | altered homepage
Web cache poisoning attack | Tricking a cache into storing a malicious response that other users then receive. | poisoned cached page
Web server misconfiguration | Weak server settings: default accounts, unneeded modules, directory listing, detailed errors. | insecure configuration
Hybrid attack | Dictionary words with added numbers and symbols. | words plus characters
Guessing | Trying likely passwords one by one. | trial by hand
SSH brute-force attack | Repeatedly trying logins on SSH (port 22) until one works. | many SSH attempts
SQL injection | Typing SQL into an input so the database runs it, to read, change or delete data or bypass login. | database commands through input
DNS server hijacking | Taking control of a DNS server and changing records to redirect visitors. | DNS records changed
DNS amplification attack | Small spoofed DNS queries produce big replies sent to the victim, multiplying traffic. | reflection with large answers
Virtual hosting | Many websites on one server, told apart by name, IP or port. | multiple sites, one server
Virtual document tree | Web content stored on another disk or machine but appearing as part of the site. | mapped storage
Server-side request forgery | Making the server send requests for you, often to internal systems you cannot reach. | server fetches attacker's URL
Web server password cracking | Cracking credentials of services on the web server such as FTP, SSH or admin pages. | admin credential attack
ShellPhish | A tool that creates fake login pages for phishing tests. | phishing page kit
Web proxy | A go-between that forwards web requests and responses, used for filtering, caching or inspection. | intermediary
Banner grabbing | Reading the service's reply to learn its software and version. | version fingerprint
CVE database | The public list of known vulnerabilities by ID. | look up flaws
Screen and filter incoming traffic requests | Checking requests and blocking bad ones before they reach the server. | request filtering
Disabling unnecessary services and restricting administrative access | Server hardening that removes extra ways in. | hardening
Web Application Firewall | A firewall for HTTP that blocks attacks such as SQL injection and XSS before they reach the application. | WAF
Presentation layer | The part users see: pages, forms and buttons. | user interface
Business logic layer | The part that applies the rules and processes what users do. | application rules
Layer 5 | In the course's web vulnerability stack: the web server software. | web server
Layer 2 | In the web vulnerability stack: network devices such as routers and switches. | network
Layer 3 | In the web vulnerability stack: the operating system. | operating system
Layer 7 | In the web vulnerability stack: custom web applications. | custom apps
Database layer | Where application data is stored and queried. | data storage
Web server logic layer | Handles incoming web requests, sessions and server scripts. | request handling
Layer 4 | In the web vulnerability stack: the database. | database
Layer 1 | In the web vulnerability stack: security such as IDS and IPS. | security layer
Service registry | The directory where services are published and found. | UDDI directory
Service provider | The side that offers the web service. | publishes
Service requester | The client that finds and uses the service. | consumes
Service description | The WSDL file telling how to use the service. | WSDL
UDDI | The standard registry for publishing and discovering web services. | discovery
WSDL | XML that describes a service: its operations, messages and address. | service description language
REST | A web API style using HTTP methods on resources, usually returning JSON. | GET, POST, PUT, DELETE
JSON | A light text format of names and values used to exchange data. | data format
WS-Security | A standard that adds signing and encryption to SOAP messages. | secure SOAP
WS-Policy | A standard stating a service's requirements, such as security needs. | service policy
Find | Web service operation: the requester searches the registry. | discover
Publish | Web service operation: the provider registers the service. | register
Bind | Web service operation: the requester connects and uses the service. | invoke
Service | A function offered over the network through a defined interface. | offered function
SOAP | An XML messaging protocol for web services. | XML envelope
A1 – Injection | OWASP 2017 number 1: untrusted data sent to an interpreter as a command or query (SQL, OS, LDAP). | interpreter tricked
Injection Flaws | Flaws that let input run as code or query. | input becomes command
XML external entity (XXE) | An XML parser is tricked into loading external entities, exposing files or internal systems. | malicious XML
A4 – XML External Entity (XXE) | OWASP 2017 number 4: unsafe XML processing of external entities. | OWASP A4
Security Misconfiguration | Insecure default or incomplete settings anywhere in the application or server. | defaults and open features
A6 – Security misconfiguration | OWASP 2017 number 6: insecure configuration. | OWASP A6
A2 – Broken authentication | OWASP 2017 number 2: flawed login or session handling lets attackers take accounts. | OWASP A2
Broken Authentication | Weak login or session management allowing impersonation. | account takeover
Insecure Deserialization | Rebuilding objects from untrusted data can let attackers run code or change privileges. | serialized objects
A8 – insecure deserialization | OWASP 2017 number 8. | OWASP A8
Insufficient Logging and Monitoring | Attacks are not recorded or noticed, so breaches last longer. | no alerts
A10 – insufficient logging and monitoring | OWASP 2017 number 10. | OWASP A10
A7 – cross-site scripting (XSS) | OWASP 2017 number 7: injected script runs in other users' browsers. | OWASP A7
Cross-site scripting (XSS) | Attacker script is placed in a web page and runs in the victim's browser, stealing cookies or acting as them. | script in victim's browser
Sensitive Data Exposure | Private data is not protected: no encryption, weak algorithms or exposed keys. | unprotected data
A3 – Sensitive data exposure | OWASP 2017 number 3. | OWASP A3
Burp Suite | The common web testing tool: proxy, scanner, Intruder, Repeater and more. | web testing platform
Power2Go 13 | Disc burning software; not a security testing tool. | distractor
Recuva® | A tool that recovers deleted files. | undelete
FileVault | macOS full disk encryption. | Mac encryption
Sequencer tool | Burp tool that measures how random tokens are. | token randomness
Repeater tool | Burp tool to edit and resend one request by hand. | manual resend
Intruder tool | Burp tool that automates many customized requests against parameters. | automated attacks
Intercepting proxy | Catches requests between browser and server so you can view and change them. | modify traffic
Reflected XSS | The script is in the request (often a link) and the server immediately sends it back; not stored. | crafted link
DOM-based XSS | The page's own JavaScript puts untrusted data into the page, so the flaw is on the client side. | client-side only
Stored XSS | The script is saved on the server and runs for everyone who views the page. | persistent
Parameter tampering | Changing values sent to the server, such as price or user ID. | edit request values
Parameter/form tampering | Altering form fields or URL parameters to change behavior. | hidden fields
Improper error handling | Error messages reveal internal details to users. | stack traces shown
Unvalidated inputs | The application trusts input without checking it. | no checks
Insufficient transport layer protection | Traffic lacks proper TLS: none, weak ciphers or bad certificates. | unprotected in transit
Broken Access Control | Users can do or see things they should not because permissions are not enforced. | access others' data
Cross-Site Request Forgery | A logged-in victim's browser is tricked into sending an unwanted action to the site. | CSRF
HTTP Response Splitting | Injecting line breaks into headers to create a second fake response. | CRLF
Insecure Direct Object Reference | Changing an ID in a request shows another user's record because no permission check exists. | IDOR
OWASP Web Security Testing Guide | OWASP's manual of how to test web applications. | WSTG
Black-box testing | Testing without knowing the code or design. | outsider view
White-box testing | Testing with full access to code and design. | full knowledge
Static Application Security Testing | Checking source code without running it. | SAST
Dynamic Application Security Testing | Testing the running application from outside. | DAST
Context-aware output encoding | Encoding output correctly for HTML, attributes or JavaScript so it cannot run as script. | XSS defense
Implementing anti-CSRF tokens | Adding a secret unpredictable value to forms that forged requests cannot know. | CSRF defense
Construct LDAP search filters by concatenating strings | Unsafe: it allows LDAP injection. | avoid
Integrate database server and web server | Unsafe design: one compromise reaches both. Keep them separate. | avoid
Out-of-band SQL injection | Results come back through another channel, such as DNS or HTTP requests from the database server. | different channel
Blind SQL injection | No data or errors are shown; the attacker learns from true/false behavior or delays. | no visible output
In-band SQL injection | Attack and results use the same channel. | results on the page
Error-based SQL injection | Causes database errors that reveal information. | error messages leak
UNION SQL injection | Uses UNION SELECT to add the attacker's results to the normal ones. | UNION operator
Boolean-based blind SQL injection | Asks true/false questions and watches how the page differs. | true or false
Time-based blind SQL injection | Makes the database wait when the answer is true. | delay
Blind or inferential SQL injection | The group where answers are inferred, not displayed. | boolean and time based
Inferential SQL injection | Another name for blind SQL injection. | inferred
Piggybacked query | Adds a second statement after the first with a semicolon. | stacked statement
Heavy query | A very expensive query used to cause a delay when sleep functions are blocked. | slow joins
Logically incorrect query | Sends wrong queries on purpose to get informative errors. | illegal query
End-of-line comment | Uses -- or # so the rest of the original query is ignored. | comment out the rest
In-line comments | Uses /* */ inside the query to hide words from filters. | filter bypass
Concatenating untrusted input directly into SQL statements | The mistake that causes SQL injection. | root cause
Tautology | Injects a condition that is always true, such as OR 1=1. | always true
sqlmap | Free tool that automatically finds and exploits SQL injection. | automated SQLi
DSSS | Damn Small SQLi Scanner, a tiny SQL injection scanner. | small scanner
Database-backed web applications | Applications that build database queries from input; SQL injection targets them. | target
SQL injection testing | Checking inputs for injectable queries, with permission. | assessment
WAITFOR DELAY | SQL Server statement that pauses, used for time-based injection. | SQL Server delay
Foremost | A tool that recovers files from raw data (file carving). | forensics carving
Autopsy | A graphical digital forensics platform. | disk investigation
WinHex | A hex editor for forensics and recovery. | raw bytes
Parameterized queries | Input is sent separately from the SQL, so it can never become a command. The main defense against SQL injection. | prepared statements
Least privilege | Accounts get only the permissions they need. | minimal rights
Input validation | Accept only input of the expected type, length and format. | allowlist
Security code reviews and application security testing | Reviewing code and testing before release to find flaws. | find before deploy
Construct dynamic SQL with concatenated input values | Unsafe coding that allows injection. | avoid
Build Transact-SQL statements directly from user input | Unsafe in SQL Server: input becomes part of the command. | avoid
`);
