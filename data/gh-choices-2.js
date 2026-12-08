/* Wrong choices written for the GitHub bank, one line per question: number|choice|choice|choice */
window.GH_CHOICES = (window.GH_CHOICES || '') + String.raw`
225|King Phisher Cloud|Maltego|BeEF
226|UDP Flooding Attack|Smurf Attack|Ping of Death Attack
227|Fraggle Attack|Land Attack|Teardrop Attack
228|LOIC|hping3|Smurf
229|DNS Amplification Attack|SSDP Amplification Attack|Memcached Amplification Attack
230|SYN Backlog Logging|TCP Window Scaling|Rate Limiting
231|Permanent DoS (Phlashing)|Reflected Amplification Attack|Peer-to-Peer Attack
232|Smurf Attack|Land Attack|SYN Flood
233|Smurf Attack|Teardrop Attack|Fraggle Attack
234|Land Attack|Ping Flood|Smurf Attack
235|Volumetric (Layer 3) DDoS|Protocol (Layer 4) DDoS|Physical (Layer 1) DDoS
236|Network Intrusion Detection System (NIDS)|Virtual Private Network (VPN) Gateway|Network Address Translation (NAT) Router
237|netstat|tcpdump|nslookup
238|--fast|--faster|--rand-source
239|SYN Flood|ICMP Flood|HTTP Flood
240|Packets per Second (Mpps)|Requests per Second (RPS)|Connections per Second (CPS)
241|Bits per Second (Gbps)|Requests per Second (RPS)|Transactions per Day
242|DNS over TCP requires a handshake that multiplies each query|DNSSEC removes record signatures from large responses|DNS resolvers never cache TXT records
243|Honeypot Infrastructure|Load Balancer Cluster|Content Delivery Network
244|Slowloris|LOIC|Smurf
245|Port Mirroring|Network Address Translation|Load Balancing
246|Dynamic ARP Inspection (DAI)|Port Security|Network Address Translation (NAT)
247|Bits per Second (bps)|Packets per Second (pps)|Frames per Second (fps)
248|Volumetric Flood Attack|Amplification Attack|Buffer Overflow Attack
249|HOIC (High Orbit Ion Cannon)|Slowloris|Hping3
250|To steal confidential data from the targeted system without being noticed|To gain administrator privileges on the targeted system|To alter records in the targeted database
251|Network-Level Session Hijacking (TCP Sequence Prediction)|Session Fixation (Pre-Set Identifier)|Session Donation (Attacker's Own ID)
252|UDP Session Hijacking|Application-Level Cookie Replay|Session Fixation
253|Session Sniffing|Session Donation by Token Theft|Cross-Site Request Forgery
254|Secure|SameSite|Domain
255|HttpOnly|SameSite|Path
256|Session Fixation|SSL Renegotiation Flood|DNS Rebinding
257|CSP (Content Security Policy)|X-Frame-Options|CORS (Cross-Origin Resource Sharing)
258|Nmap|Nikto|Hashcat
259|Cross-Site Request Forgery (CSRF)|SQL Injection|Directory Traversal
261|Client-Side Cookie Hiding|Password Complexity Enforcement|Account Lockout Policy
262|tcpdump|netstat|traceroute
263|HttpOnly|Secure|Max-Age=0
264|Golden Ticket Forgery|Kerberoasting|Dictionary Attack
265|Wappalyzer|uBlock Origin|FoxyProxy
266|SYN Flood|RST Injection|Smurf Storm
267|Keeping the same session ID before and after the user logs in|Placing the session ID in the URL so it can be audited|Increasing the idle timeout of authenticated sessions
268|Nikto|Gobuster|Hashcat
269|Layer 3 (Network Layer)|Layer 4 (Transport Layer)|Layer 7 (Application Layer)
270|Password Expiry Policy|Account Lockout Threshold|Persistent Session Cookies
271|URL parameters are always encrypted twice and slow down the server|Browsers cannot send URL parameters over HTTPS|URL parameters are deleted before the server can validate them
272|Base64 Encoding|MD5 Hashing|Network Address Translation
273|Sequential Counter Generator|Timestamp-Based Identifier|MD5 of the Username
274|UDP encrypts its payload, so the server skips all checks|UDP uses a four-way handshake that is easy to replay|UDP sequence numbers always start at zero
275|To make a web server unavailable to every user|To crack the password hashes stored in the database|To scan a network for open ports
276|Session Splicing at the application layer|Polymorphic Shellcode|DNS Tunneling Attack
277|Packet Filtering (Stateless) Firewall|Application Proxy Firewall|Circuit-Level Gateway
278|Jump Server|Web Application Firewall|Demilitarized Zone
279|Idle Scan (-sI)|Fragment Scan (-f)|FTP Bounce Scan (-b)
280|Packet Flooding|Decoy Scanning|Source Routing
281|High-Interaction Honeypot|Medium-Interaction Research Honeynet|Pure Production Honeypot
282|Lists the exact service versions running on open ports|Identifies the operating system of the target host|Confirms which ports are open and accepting connections
283|Packet Fragmentation|Source Port Manipulation|Decoy IP Spoofing
284|Network Address Translation (NAT) & PAT|Stateless Port Filtering & ACLs|VLAN Tagging & Trunking
285|Wireshark / tcpdump|Nmap / Zenmap|Nikto / Nessus
286|HTTP Tunneling|ICMP Tunneling|DNS Tunneling
287|Port Knocking Sequences|Digital Certificates|Salted Password Hashes
288|Evasion Attack|Fragmentation Overlap Attack|Session Splicing Attack
289|Insertion Attack|False Positive Generation|Denial-of-Service Attack
290|ICMP Tunneling Exfiltration|HTTP Header Exfiltration|SSH Local Port Forwarding
291|Case Variation|Comment Injection|Parameter Pollution
292|Implicit Deny|Rule Redundancy Cleanup|Port Forwarding Loop
293|DNS Tunneling|HTTP Tunneling|SSH Tunneling
294|Null Scan|FIN Scan|Maimon Scan
295|Xmas Scan (-sX)|FIN Scan (-sF)|ACK Scan (-sA)
296|Reverse Proxy Server|Packet Filtering Router|NAT Gateway
297|Session Splicing|Packet Fragmentation|Source Address Spoofing
298|Low-Interaction Honeypot / Port Listener|Signature-Based Antivirus Engine|Stateful Inspection Firewall
299|Digital Certificate Fingerprint|IP Reputation Blocklist|SHA-256 File Hash
301|Heartbleed (OpenSSL Memory Leak)|Log4Shell (Log4j JNDI RCE)|POODLE (SSL 3.0 Downgrade)
302|Cross-Site Request Forgery against logged-in users|DNS Zone Transfer of internal hostnames|SQL Injection into the backend database
303|Local File Upload / Web Shell|Server-Side Request Forgery|Open Redirect
304|ServerSignature On|ServerTokens Full|Options -Indexes
305|display_errors = Off|allow_url_fopen = Off|session.use_cookies = Off
306|HTTP Request Smuggling (CL.TE)|Cross-Site Request Forgery|Session Fixation via URL
307|Nikto|Netcat|Dirb
308|WPScan|Wireshark|SQLmap
309|inetinfo.exe|lsass.exe|svchost.exe
310|GET / HEAD|POST / PUT|OPTIONS / CONNECT
311|Every user account stored on the Windows domain|The SQL injection points in all login forms|The SSL/TLS cipher suites supported by the server
312|httpd.conf|web.config|robots.txt
313|.htaccess|httpd.conf|php.ini
314|HTTP Response Splitting|Cross-Site Request Forgery|Web Cache Deception
315|GET /admin FTP/1.0|CONNECT / SMTP/1.1|HELO / HTTP/1.1
316|Nikto|Davtest|SQLmap
317|Default files slow down TLS negotiation with every client|Default files prevent the web server from writing access logs|Default files consume the pool of available session IDs
318|Principle of Defense in Depth|Principle of Separation of Duties|Principle of Open Design
319|Directory Traversal in the upload path|Server-Side Includes injection in the image header|IIS short filename disclosure
320|Enabling Directory Browsing (Options +Indexes in Apache)|Enabling ServerSignature in Apache|Setting a custom robots.txt file
321|Nikto|WPScan|Gobuster
322|X-Content-Type-Options: nosniff|Strict-Transport-Security: max-age|X-XSS-Protection: 1; mode=block
323|SQL Injection|Session Hijacking|Directory Traversal
324|Shellshock CGI Environment Overflow|Unicode Directory Traversal|HTTP.sys Range Header Overflow
326|Reflected Cross-Site Scripting (XSS)|DOM-Based Cross-Site Scripting (XSS)|Cross-Site Request Forgery (CSRF)
327|Server-Side Request Forgery (SSRF)|Reflected Cross-Site Scripting (XSS)|Clickjacking
328|Cross-Site Request Forgery (CSRF)|Remote File Inclusion (RFI)|XML External Entity (XXE)
329|Cross-Site Request Forgery (CSRF) / Session Riding|SQL Injection / Tautology|Security Misconfiguration / Directory Listing
330|Remote File Inclusion (RFI) via HTTP|Server-Side Request Forgery (SSRF)|Command Injection via PHP exec
331|Cross-Origin Resource Sharing (CORS)|HTTP Strict Transport Security (HSTS)|X-Content-Type-Options
332|JWT Secret Brute-Force Attack|JWT Token Replay Attack|JWT Key ID Path Traversal
333|SameSite Cookie Omission|CAPTCHA on the Login Page|HTTP Basic Authentication
334|Reflected XSS|Stored XSS|Blind XSS
335|Nikto|Nmap|Metasploit
336|display_errors|file_uploads|register_globals
337|Nikto|SQLmap|Nuclei
338|Server-Side Input Length Limiting|Parameterized Query Binding|Transport Layer Encryption
339|GraphQL Introspection Information Disclosure|GraphQL Injection into the SQL Backend|GraphQL Cross-Site Request Forgery
340|Nmap|Hashcat|Wireshark
341|SQL Injection|LDAP Injection|XML Injection
342|Security Logging Failure (OWASP A09)|Broken Access Control (OWASP A01)|Cryptographic Failure (OWASP A02)
343|A05: Security Misconfiguration|A08: Software and Data Integrity Failures|A04: Insecure Design
344|OWASP ZAP|OWASP Juice Shop|OWASP Amass
345|Session Fixation / Cookie Injection|Cross-Site Request Forgery|Open Redirect
346|Content Security Policy (CSP)|Same-Origin Policy Disabling via JSONP|HTTP Strict Transport Security (HSTS)
347|Cross-Site Scripting (XSS)|XPath Injection|Server-Side Includes Injection
348|Session Hijacking / Cookie Theft|Cross-Site Request Forgery|SQL Injection / Stacked Query
349|Encrypting the XML document with AES before parsing it|Increasing the maximum size of XML documents accepted|Filtering the word "passwd" from the HTTP response
351|Authentication Bypass via Cross-Site Scripting|Authentication Bypass via Session Fixation|Authentication Bypass via Brute Force
352|Time-Based Blind SQL Injection|Boolean-Based Blind SQL Injection|Out-of-Band SQL Injection
353|Error-Based SQL Injection|Union-Based SQL Injection|Boolean-Based Blind SQL Injection
354|Client-Side Input Validation|Stored Procedures with Dynamic SQL|Database Encryption at Rest
355|Time-Based Blind SQL Injection|Error-Based SQL Injection|Union-Based SQL Injection
357|GROUP SIZE|HAVING COUNT|LIMIT OFFSET
358|mysql.user|sys.version|information_schema.processlist
359|Replaces keywords with their hexadecimal ASCII values|Encodes the whole payload in Base64|Randomizes the letter case of SQL keywords
360|First-Order Reflected SQL Injection|Time-Based Blind SQL Injection|Stored Cross-Site Scripting
362|Union-Based SQL Injection|Time-Based Blind SQL Injection|Stacked Query Injection
363|xp_dirtree|sp_help|xp_regread
364|EXEC master..xp_cmdshell 'ver'|SELECT LOAD_FILE('/etc/passwd')|SELECT SLEEP(10) FROM master
365|JOIN|INTERSECT|GROUP BY
368|Increases how destructive the payloads are, including OR-based updates|Increases the number of concurrent threads only|Increases the verbosity of the console output only
369|v$database_users|sys.version_info|@@version
370|Database Transparent Data Encryption (Encryption at Rest)|Database Replication to a Standby Server|Database Connection Pooling with a Shared DBA Account
371|The web server rejects any HTTP request with an odd number of columns|The database sorts both result sets by the column count before merging|The column count determines the encryption key of the result set
372|Nmap|BBQSQL|Nikto
373|Havij|SQLninja|jSQL
376|Rogue DHCP Attack|MAC Flooding Attack|Jamming Attack
377|To permanently disable the access point's radio|To crack the WPS PIN stored on the access point|To change the encryption of the network from WPA2 to WEP
379|IEEE 802.11e|IEEE 802.11i|IEEE 802.11n
380|WPA3 SAE Dragonfly handshake flaw|WEP initialization vector reuse|Captive portal password form
381|Bluejacking|Bluesmacking|BluePrinting
382|Bluesnarfing|Bluebugging|Bluesmacking
383|WPA2-Personal with Pre-Shared Key|WPA2-Enterprise with PEAP-MSCHAPv2|WPA3-Personal with SAE
384|Temporal Key Integrity Protocol (TKIP) / Per-Packet Mixing|Wi-Fi Protected Setup (WPS) PIN Exchange|Opportunistic Wireless Encryption (OWE) / Open Handshake
385|airodump-ng wlan0|iwlist wlan0 scan|ifconfig wlan0 up
386|Alfa AWUS036NHA|HackRF Wi-Fi Dongle Lite|Wi-Fi Pineapple Nano
387|.csv file|.kismet.netxml file|.ivs file
388|KRACK Vulnerabilities|BlueBorne Vulnerabilities|Kr00k Vulnerability
389|Evil Twin Honeypot Switch|Misconfigured Station|Wireless Bridge Client
390|Aireplay-ng|Reaver|Airgeddon
391|2.4 GHz Band|5 GHz Band|900 MHz Band
392|RC4|3DES|Blowfish
393|Kismet|Wireshark|Reaver
394|PMKID Dictionary Attack|WPS Pixie Dust Attack|Evil Twin Attack
396|MAC Address Filtering|SSID Broadcast Hiding|WPS Push Button
397|Passive packet viewing without any attack capability|Planning access point placement from floor maps|Blocking rogue access points as an inline WIPS
398|Probe Request Frame|Association Request Frame|Deauthentication Frame
399|War Driving|Evil Twin Attack|MAC Spoofing
401|M3: Insecure Authentication / Authorization|M5: Insecure Communication|M4: Insufficient Input/Output Validation
402|Static Analysis of decompiled Smali code without running the app|Network-level ARP poisoning of the device's default gateway|Repackaging the APK and publishing it to a third-party store
403|classes.dex|resources.arsc|build.gradle
404|Application Processor TrustZone Browser|Baseband Processor|Motion Coprocessor
405|SIM Cloning|Jailbreaking|Tapjacking
406|SELinux Permissive Mode|Verified Boot|Full-Disk Encryption
407|Wireshark|Drozer Lite|Apktool
408|HTTP Strict Transport Security Header|Certificate Transparency Logging|Self-Signed Certificate Acceptance
409|Code Signing|APK Alignment (zipalign)|Resource Shrinking
410|Android Asset Packaging Tool (AAPT)|Fastboot|Logcat Viewer
411|NSUserDefaults|Property List (plist) Files|Core Data SQLite Cache
412|MobSF|Apktool|Drozer
413|iBoot|iOS Kernel|SpringBoard
415|Mobile Application Store (MAS)|Virtual Private Network (VPN)|Network Intrusion Detection System (NIDS)
416|Java Virtual Machine (JVM)|Common Language Runtime (CLR)|Native Development Kit (NDK)
417|.apk|.app.zip|.xap
418|COPE (Corporate Owned, Personally Enabled)|CYOD (Choose Your Own Device)|COBO (Corporate Owned, Business Only)
419|SQL Injection in a Content Provider|Insecure Network Communication|Tapjacking Overlay
420|Software Key Caching in SharedPreferences|Base64 Key Encoding|APK Signature Scheme
421|Apktool|Frida|ADB
422|Insecure Network Communication|Insufficient Transport Layer Protection|Reverse Engineering
423|Android Keystore API|Biometric Prompt API|Network Security Configuration
424|Wireshark / tcpdump|Apktool / Zipalign|Nmap / Zenmap
426|Joint Test Action Group (JTAG)|Serial Peripheral Interface (SPI)|Inter-Integrated Circuit (I2C)
428|Weak WPA2 passphrase on the plant's wireless network|SQL injection in the Modbus historian database|Expired TLS certificate on the PLC web page
429|Level 0 (Physical Process)|Level 1 (Basic Control)|Level 4 (Business Logistics)
431|Bus Pirate|HackRF One|Ubertooth One
432|MQTT (Message Queuing Telemetry Transport)|HTTP/2|AMQP (Advanced Message Queuing Protocol)
433|Stateful Next-Generation Firewall|Managed Layer 3 Switch|VPN Concentrator
434|Censorly Maps|Netcraft|Maltego
435|Secure Boot Flags|Watchdog Timers|Flash Write-Protect Jumpers
436|LoRaWAN|Wi-Fi HaLow|NFC
437|Human-Machine Interface (HMI)|Data Historian|Manufacturing Execution System (MES)
438|Universal Asynchronous Receiver-Transmitter (UART)|Inter-Integrated Circuit (I2C)|Joint Test Action Group (JTAG)
439|Firmware checksum verification using CRC32 stored beside the image|Firmware compression with a vendor-specific algorithm|Hiding the firmware download URL from customers
440|PROFIBUS|BACnet|CAN bus
441|Serial Peripheral Interface (SPI)|Universal Asynchronous Receiver-Transmitter (UART)|Joint Test Action Group (JTAG)
443|Shodan|Wireshark|Ubertooth One
444|Secure Shell (SSH)|Transport Layer Security (TLS) over TCP|Wired Equivalent Privacy (WEP)
445|MQTT Publisher|MQTT Subscriber|MQTT Topic
446|MQTT broker topics, subscribers, and retained messages|BACnet object lists of the HVAC controllers|Web administration passwords of the HMI panels
447|Modbus RTU|DNP3|CAN bus
449|UART (Universal Asynchronous Receiver-Transmitter)|SPI (Serial Peripheral Interface)|I2C (Inter-Integrated Circuit)
451|Blocking outbound DNS queries from the EC2 instance|Rotating the IAM role's name every 90 days|Enabling server access logging on the S3 buckets
452|Physical Data Center Security and Environmental Controls|Hypervisor Patching and Virtual Network Hardware|Operating System and Runtime Patching
454|Infrastructure as a Service (IaaS)|Software as a Service (SaaS)|Function as a Service (FaaS)
455|Kubernetes Pod Eviction|Container Image Poisoning|Cloud Account Hijacking
456|Prowler|CloudSploit Web|Trivy
457|Pacu|Trivy|kube-hunter
`;
