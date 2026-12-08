// Why each statement, number and sequence answer is correct (Modules 01–12). Written for study; not quoted from the sources.
(window.CONCEPT_GLOSSARY = window.CONCEPT_GLOSSARY || []).push(`
A method or pathway used by an attacker to gain unauthorized access to a system | An attack vector is the route used to reach a target, such as email, USB, the web or wireless. Closing vectors shrinks the attack surface. | attack path; entry point; unauthorized access
The protection of information and information systems against unauthorized access, use, disclosure, disruption, modification, or destruction | Information security guards information and systems against unauthorized access or change. Its core goals are confidentiality, integrity and availability. | protection; CIA triad; unauthorized
3 → 5 → 2 → 6 → 1 → 7 → 4 | Kill chain order: Reconnaissance, Weaponization, Delivery, Exploitation, Installation, Command and Control, Actions on Objectives. | 7 stages; starts with recon; ends with objectives
Identifying attackers based on observed tactics, techniques, and procedures | Behavioral identification recognizes attackers by how they operate, which is harder to change than IP addresses or file hashes. | TTPs; behavior; recognize adversary
1 → 5 → 2 → 3 → 4 | Hacking order: Reconnaissance, Scanning, Gaining Access, Maintaining Access, Clearing Tracks. | 5 phases; recon first; clear tracks last
1 → 5 → 3 → 4 → 2 → 6 | Agree requirements, sign the NDA, form the team and schedule, test, analyze and report, then present findings. | NDA before testing; report then present
To provide a structured approach to conducting security assessments | A methodology gives repeatable steps so nothing important is skipped and results are consistent. | structured; repeatable; consistent
A structured community initiative developed by penetration-testing professionals | PTES was built by a community of penetration testing practitioners, not by a single government or vendor. | community; practitioners; standard
To uncover vulnerabilities and evaluate their potential risks | Ethical hackers find weaknesses and show their risk before criminals do, so they can be fixed. | find vulnerabilities; assess risk; proactive
To protect confidential information disclosed during the engagement | An NDA legally binds the tester to keep client information secret. | confidentiality; legal agreement; client data
Follow the agreed authorization and reporting procedures | Scope limits permission. Report the finding through the agreed channel and do not test it without approval. | stay in scope; report; authorization
61466 | The Telecommando trojan is associated with port 61466. | Telecommando; port 61466; trojan
1001 | Silencer and WebEx trojans are associated with port 1001. | Silencer; WebEx; port 1001
Software designed to perform unauthorized or malicious activities | Malware is any software built to harm, spy or act without permission, including viruses, worms, trojans and ransomware. | malicious software; unauthorized; harmful
5 → 1 → 3 → 6 → 2 → 4 | Virus lifecycle: Design, Replication, Launch, Detection, Incorporation, Execution of the damage routine. | design first; damage routine last; 6 stages
Files become inaccessible and their extensions or contents are changed | Ransomware encrypts files, so they stop opening and often get new extensions with a ransom note. | inaccessible files; changed extensions; ransom note
Isolate the affected system and follow incident response procedures | Isolating the machine stops spread; incident response then contains, removes and recovers. | isolate; contain; incident response
65000 | The Devil trojan is associated with port 65000. | Devil; port 65000; trojan
54321 | The SchoolBus trojan is associated with port 54321. | SchoolBus; port 54321; trojan
4590 | ICQTrojan is associated with port 4590. | ICQTrojan; port 4590; trojan
1011 | The Doly trojan is associated with port 1011. | Doly; port 1011; trojan
1177 | njRAT, a remote access trojan, commonly uses port 1177 by default. | njRAT; port 1177; RAT
1170 | Psyber Stream Server and Voice trojans are associated with port 1170. | Psyber Stream Server; port 1170; Voice
Running only necessary services on a machine | Running only needed services is good hardening, so it is not a misconfiguration. | NOT question; good practice; hardening
To identify, evaluate, and prioritize security weaknesses | Vulnerability assessment finds weaknesses and ranks them by risk so the worst are fixed first. | identify; evaluate; prioritize
To continuously identify, assess, prioritize, remediate, and monitor vulnerabilities | Vulnerability management is a continuous cycle, because new flaws keep appearing. | continuous; remediate; monitor
1 -> 3 -> 2 -> 4 | Password guessing order: find a valid user, list possible passwords, rank them by probability, then try each. | user first; list then rank; try last
To add random data to passwords before hashing | A salt makes identical passwords hash differently and defeats precomputed tables. | random data; before hashing; anti-rainbow table
Using longer, unpredictable passwords | Each extra unpredictable character multiplies the combinations an attacker must try. | length; unpredictable; brute-force resistance
Check any suspicious application that stores passwords in memory | Passwords held in memory can be dumped by malware, so suspicious applications that keep them should be investigated. | memory dumping; suspicious app; check
Allow the storing of passwords in an unsecured location. | Anyone who reaches an unprotected location can copy or crack the passwords. | unsecured storage; theft; bad practice
Do not use passwords that can be found in a dictionary | Dictionary words are the first thing cracking tools try. | avoid dictionary words; countermeasure; strong password
Ensure that applications neither store passwords to memory nor write them to disk | Passwords kept in memory or written to disk can be recovered by attackers. | no storage in memory or disk; secure coding
Using the system’s default passwords | Factory passwords are published, so attackers try them first. | default password; publicly known; bad practice
Enable account lockout following a certain number of invalid attempts | Lockout stops repeated guessing after a set number of failures. | account lockout; invalid attempts; anti-guessing
Use strong and unique passwords | Strong, unique passwords resist guessing and stop one leak from opening other accounts. | strong; unique; no reuse
Enable account lockout or rate limiting | Lockout or rate limiting slows guessing to the point of being impractical. | lockout; rate limit; brute-force defense
Use strong password hashing with unique salts | Slow salted hashing means a stolen database does not reveal passwords directly. | hashing; unique salt; stored passwords
Change default passwords immediately | Changing vendor credentials removes a publicly known way in. | change defaults; immediately; vendor
Use encrypted communication protocols | Encryption makes captured credentials unreadable. | TLS/SSH; in transit; anti-sniffing
Use updated endpoint protection and inspect suspicious applications | Updated endpoint protection can catch keyloggers and other credential stealers. | endpoint protection; keylogger defense; inspect apps
Use unique passwords for different accounts | With a different password per account, one breach stays contained. | unique; no reuse; contain breach
Conduct regular authorized password audits | Authorized audits find weak passwords before attackers do. | password audit; authorized; weak passwords
Use unique cryptographic salts with password hashing | Unique salts force attackers to build a separate table for every hash. | salt; rainbow table defense; hashing
Never set the password change policy | Without a change policy a stolen password may work forever. | bad practice; no expiry; stale password
Always use personal information to create passwords | Personal details are easy to research and guess. | bad practice; personal info; guessable
Always use passwords that can be found in a dictionary | Dictionary passwords fall quickly to dictionary attacks. | bad practice; dictionary words; weak
Set the password change policy to 30 days. | Periodic change limits how long a stolen password remains useful. | 30 days; expiry; policy
Do not use cleartext protocols or protocols with weak encryption. | Cleartext or weak protocols let sniffers read credentials. | avoid cleartext; strong encryption; in transit
Do not impose any restrictions on the password change policy | Without restrictions users can keep or reuse weak passwords. | bad practice; no rules; weak policy
Always use any system’s default passwords | Default passwords are publicly listed. | bad practice; default; publicly known
Use the same password at the time of password change | Reusing the old password defeats the purpose of changing it. | bad practice; reuse; no real change
Disable account lockout with a certain number of attempts | Turning lockout off allows unlimited guessing. | bad practice; unlimited attempts; brute force
Allow the display of passwords onscreen | Visible passwords can be read by shoulder surfers. | bad practice; on screen; shoulder surfing
Use passwords that can be found in a dictionary | Dictionary words are cracked first. | bad practice; dictionary; weak
Using a random string (salt) as a password prefix or suffix before performing encryption | A random salt added before hashing makes precomputed tables useless. | salt; prefix or suffix; countermeasure
Using different passwords at the time of password change | A truly new password cuts off anyone holding the old one. | different password; rotation; countermeasure
Using passwords that are not available in the dictionary | Passwords not found in word lists survive dictionary attacks. | not in dictionary; strong; countermeasure
3 -> 4 -> 1 -> 2 | Social engineering order: research the company, select a target, develop a relationship, exploit it. | research first; exploit last; 4 phases
Manipulating people into revealing confidential information or performing actions | Social engineering attacks people rather than software, using trust, fear or helpfulness. | manipulate people; confidential information; deception
Research the target → Select a target → Develop a relationship → Exploit the relationship | The phases are research the target, select a target, develop a relationship and exploit it. | 4 phases; research first; exploit last
Block user accounts if a user exceeds a certain number of failed attempts | Blocking after repeated failures stops password guessing. | lockout; failed attempts; policy
Avoid using the same password for different accounts | Separate passwords keep one stolen password from opening everything. | no reuse; unique; accounts
Enable two-factor authentication on all online accounts | With two-factor authentication a stolen password alone is not enough. | 2FA; identity theft; online accounts
Verify the request through an independent trusted communication channel | Confirm through a known number or channel, because urgency and authority are classic manipulation. | verify; independent channel; urgent request
Verify website URLs and sender identities before providing information | Checking the URL and sender exposes lookalike domains and spoofed mail. | check URL; verify sender; anti-phishing
Change passwords once a year | A year is a long time for a stolen password to stay valid. | weak policy; yearly; too infrequent
Share a computer account with colleagues | Shared accounts remove accountability and spread the password. | bad practice; shared account; no accountability
Do not change passwords for a long time | A long-unchanged password gives attackers more time. | bad practice; stale password; risk
Always communicate passwords over the phone or through email or SMS | Calls, email and SMS can be intercepted or spoofed. | bad practice; insecure channel; never send passwords
Ensure your name is present on the marketers’ hit lists | Marketing lists spread your details and invite scams. | bad practice; marketing lists; exposure
Use public Wi-Fi for sharing or accessing internet banking | Public Wi-Fi can be monitored or faked. | bad practice; public Wi-Fi; banking
Always give any personal information over the phone | Callers may be impostors, so verify before sharing anything. | bad practice; phone; vishing
Capturing and monitoring data packets transmitted over a network | Sniffing captures packets to read or analyze them, for troubleshooting or for theft. | capture; monitor; packets
Use static IP addresses and ARP tables | Static ARP entries cannot be overwritten by forged ARP replies. | static ARP table; anti-spoofing; countermeasure
Always use FTP for transferring files | FTP sends data in cleartext, so always using it helps sniffers. | NOT question; FTP cleartext; use SFTP
Always use HTTP to protect usernames and passwords | HTTP is unencrypted and does not protect credentials. | NOT question; HTTP cleartext; use HTTPS
Use a hub instead of a switch | A hub copies every frame to all ports, so any host can sniff. | bad practice; hub; broadcast
Retrieve MAC addresses directly from OS instead of the NICs | The OS value can be changed by software, so reading it from the OS lets spoofing slip by; read it from the NIC. | bad practice; MAC spoofing; read from NIC
Always broadcast SSIDs | Broadcasting the SSID tells everyone the network exists. | bad practice; SSID broadcast; exposure
Always encrypt the wireless traffic with a strong encryption protocol such as WPA or WPA2 | WPA or WPA2 keeps captured wireless frames unreadable. | encrypt Wi-Fi; WPA2; countermeasure
Use tools to determine if any NICs are running in promiscuous mode | A NIC in promiscuous mode may be sniffing. | promiscuous mode; detect sniffer; NIC
Use HTTPS instead of HTTP to protect usernames and passwords | HTTPS encrypts web logins. | HTTPS; encryption; credentials
Change default passwords to complex passwords | Complex new passwords remove publicly known defaults. | change defaults; complex; countermeasure
Avoid broadcasting SSIDs (session set identifiers) | Hiding the SSID makes the network less obvious, though it is not strong security. | hidden SSID; no broadcast; obscurity
Make a system or service unavailable to legitimate users | DoS targets availability, so real users cannot get service. | availability; unavailable; overload
Prevent the use of unnecessary functions such as gets and strcpy | gets and strcpy do not check bounds and enable overflows that can crash services. | unsafe functions; buffer overflow; countermeasure
Block all inbound packets originating from the service ports | Dropping inbound packets from commonly reflected service ports cuts reflection traffic. | filter service ports; reflection; countermeasure
Prevent implementation of cognitive radios in the physical layer | Cognitive radios help the physical layer resist jamming, so preventing them leaves a weakness. | cognitive radio; jamming; vulnerable practice
Disable TCP SYN cookie protection | SYN cookies defend against SYN floods, so disabling them is not a defense. | NOT question; SYN cookies; keep enabled
Implement ingress and egress filtering | Filtering blocks packets with spoofed source addresses entering or leaving the network. | ingress/egress; anti-spoofing; reflection
Validate input and use memory-safe programming practices | Checking input size and using safe languages prevents overflows. | input validation; memory safety; secure coding
Disable unused and insecure services | Every service removed is one less thing to attack. | disable services; attack surface; hardening
Enable unused and insecure services | Unneeded services add attack opportunities. | bad practice; unused services; exposure
Configure the firewall to allow external ICMP traffic access | Allowing outside ICMP enables ping floods and reconnaissance. | bad practice; ICMP; firewall
Allow data processed by the attacker from being executed | Executing attacker data is code execution. | bad practice; data execution; DEP
Allow the transmission of fraudulently addressed packets at the ISP level | Spoofed packets enable reflection attacks. | bad practice; spoofed addresses; ISP filtering
Make use of functions such as gets and strcpy | These functions invite buffer overflows. | bad practice; gets; strcpy
Update the kernel to the latest release and disable unused and insecure services | Patched kernels and fewer services close known DoS weaknesses. | patch kernel; disable services; hardening
Block all inbound packets originating from the service ports to block the traffic from reflection servers | Blocking reflector service ports stops reflected floods. | block service ports; reflection servers; filtering
Do not implement cognitive radios in the physical layer | Without cognitive radios the physical layer is easier to jam. | bad practice; cognitive radio; jamming
Allow return addresses to be overwritten | Overwritable return addresses let attackers hijack execution. | bad practice; return address; overflow
Use functions such as gets and strcpy | They write without bounds checks. | bad practice; no bounds checking; unsafe functions
Enable TCP SYN cookie protection | SYN cookies avoid keeping half-open state until the handshake completes. | SYN cookies; SYN flood defense; enable
4 -> 2 -> 1 -> 3 -> 5 | Hijacking order: Sniff, Monitor, Session desynchronization, Session ID prediction, Command injection. | sniff first; inject last; 5 steps
Taking control of an existing authenticated communication session | The attacker takes over a session that is already authenticated, so no password is needed. | take over; authenticated; existing session
Absence of account lockout for invalid session IDs | Without lockout an attacker can keep guessing session IDs. | no lockout; guess IDs; weakness
Use HPKP to allow users to authenticate web servers | HPKP pinned a server's public key so fake certificates were rejected; it is now deprecated in browsers. | key pinning; authenticate server; deprecated
Implement timeout() to destroy sessions when expired | Expiring sessions removes stale ones an attacker could reuse. | timeout; destroy session; expiry
Use strings or long random numbers as session keys | Long random session keys cannot be guessed. | random; long; unpredictable
Enable compression mechanisms of HTTP requests | HTTP compression can leak secrets (CRIME and BREACH), so enabling it is not a defense. | NOT question; compression; leakage
Use long, unpredictable random session identifiers | Random identifiers defeat prediction. | random session ID; long; unpredictable
Implement automatic session expiration and timeout | Expired sessions cannot be replayed. | automatic expiry; timeout; abandoned sessions
Use HTTPS with properly configured TLS | TLS encrypts the session so cookies cannot be sniffed. | HTTPS; TLS; interception
Allow the cross-site scripts known as CSRF from the client side | Allowing CSRF lets other sites act as the user. | bad practice; CSRF; forged requests
Disable browsers to verify website authenticity | Without certificate checks users can be sent to impostor sites. | bad practice; no verification; fake site
Use hubs rather than switches | Hubs expose session traffic to every port. | bad practice; hubs; sniffing
Never protect authentication cookies with SSL | Unprotected cookies can be stolen in transit. | bad practice; cookies; no SSL
Include the session ID in the URL or query string | URLs are logged and shared, leaking the ID. | bad practice; ID in URL; leakage
Use the same usernames and passwords for different accounts | One breach then compromises every account. | bad practice; reuse; credentials
Implement DNS-based authentication of named entities | DANE publishes certificate information in DNSSEC-signed records to verify servers. | DANE; DNSSEC; verify server
Use encrypted protocols available in the OpenSSH suite | OpenSSH provides encrypted replacements such as SSH and SFTP. | OpenSSH; encrypted protocols; replace telnet
Configure appropriate internal and external spoof rules on gateways | Spoof rules drop packets with impossible source addresses. | anti-spoofing; gateway; filtering
To store and deliver web resources in response to client requests | A web server stores resources and returns them when clients request them over HTTP. | serve content; requests; HTTP
80 | HTTP uses TCP port 80. | HTTP; port 80; unencrypted
443 | HTTPS uses TCP port 443. | HTTPS; port 443; TLS
The attacker may gain unauthorized access, modify hosted content, or compromise server resources | A compromised server can be used to enter, deface, steal or launch further attacks. | unauthorized access; modify content; resources
Install IIS server on a domain controller | A domain controller holds all domain accounts, so adding IIS puts them at risk. | NOT question; IIS; domain controller
Limit the server functionality to support only the web technologies to be used | Enabling only the needed web technologies shrinks the attack surface. | limit functionality; hardening; only what is used
Apply unrestricted ACLs and allow remote registry administration | Open permissions and remote registry editing let attackers change the server. | unrestricted ACLs; remote registry; vulnerable
Install IIS on a domain controller | IIS on a domain controller exposes the whole domain if the web server is breached. | NOT recommended; domain controller; separate roles
To reduce the server's attack surface | Fewer services mean fewer ways in. | attack surface; unnecessary services; hardening
Apply appropriate file permissions and access control lists | Permissions decide who may change files. | ACL; file permissions; integrity
To improve isolation and limit the impact of certain compromises | Separation limits traversal and damage to system files. | separate partition; isolation; limit impact
Regularly apply security patches | Patches close publicly known flaws. | patching; updates; known vulnerabilities
To isolate application permissions and reduce unauthorized access | One compromised application cannot reach the others. | separate accounts; isolation; least privilege
Store servers in a physically secured machine room | Physical access can defeat software protections. | machine room; physical security; hardware
Enable appropriate security auditing and monitoring | Logs and audits reveal suspicious actions. | auditing; monitoring; detect
To filter and monitor HTTP traffic to and from a web application | A WAF inspects HTTP traffic and blocks malicious requests. | WAF; HTTP filtering; web application
Validate and normalize paths while restricting file access to approved directories | Normalizing the path and confining it to allowed folders stops ../ escapes. | normalize path; restrict directory; traversal defense
Use strong authentication, rate limiting, and restricted administrative access | Keys or MFA, rate limits and restricted sources make guessing fail. | strong auth; rate limiting; restrict admin
To identify insecure settings and unnecessary exposures | Reviews catch insecure settings and needless exposure. | configuration review; insecure settings; exposure
Do not configure a separate anonymous user account for each application | Sharing one anonymous account lets applications reach each other's data. | bad practice; shared anonymous account; isolation
Never use a dedicated machine as a web server | Sharing the machine with other roles widens the damage of a breach. | bad practice; shared machine; use dedicated server
Install the IIS server on a domain controller | It risks every domain account. | bad practice; IIS; domain controller
Store website files and scripts on a separate partition or drive | Keeping content off the system drive protects operating system files. | separate drive; countermeasure; isolation
Physically protect the web server machine in a secure machine room | A locked room prevents tampering and theft. | physical protection; secure room; hardware
Store website files and scripts on the same drive | A traversal flaw may then reach system files. | bad practice; same drive; no isolation
Allow remote registry administration | Remote registry editing lets attackers reconfigure the server. | bad practice; remote registry; disable
Use the same user account for each application if multiple web applications are hosted. | One compromised app then affects all of them. | bad practice; shared account; isolation
Enable a maximum level of auditing on the web server | Auditing everything can flood logs and slow the server, so choose a sensible level. | maximum auditing; log overload; resources
Do not use security tools provided with web server software | Built-in security tools help harden the server; ignoring them leaves gaps. | bad practice; security tools; hardening
If a database server, such as Microsoft SQL Server, is to be used as a backend database, install it on the same hosting server | A web server breach then reaches the database directly. | bad practice; same host; separate database
Relocate sites and virtual directories to non-system partitions | Non-system partitions keep web content away from OS files. | relocate sites; non-system partition; hardening
Enable a minimum level of auditing on the web server | Basic auditing gives records for detection without overload. | minimum auditing; logs; detection
Use server-side session ID tracking and match connections with timestamps | Server-side tracking with timestamps spots stolen or replayed sessions. | server-side tracking; timestamps; session
An application accessed through a web browser or other web client over a network | A web application runs on a server and is used through a browser or web client. | browser; network; client-server
Using Components with Known Vulnerabilities | Known flaws in old components have public exploits. | outdated components; known flaws; OWASP A9
Use AES encryption for stored data and use TLS with HSTS for incoming traffic | AES protects data at rest; TLS with HSTS protects it in transit. | AES; TLS; HSTS
Make the LDAP filter as specific as possible | A narrow filter returns only what is intended, limiting injection. | specific LDAP filter; limit results; injection
Avoid executing commands such as exec | Not calling shell execution removes the injection point. | avoid exec; command injection; safe APIs
Apply pass phrasing with at least five random words | Several random words give long, memorable and hard-to-guess passphrases. | passphrase; five words; authentication
Run a database service account with minimal rights | Minimal rights limit what injected SQL can do. | minimal rights; service account; SQL injection
Use strong encryption for stored data and TLS for network communications | Encrypt data both when stored and when sent. | encryption at rest; TLS; sensitive data
Properly validate input and safely construct LDAP search filters | Validating and escaping input keeps it from altering the filter. | validate; escape; LDAP filter
Avoid executing operating system commands when possible and use safe library functions | Library functions avoid passing input to a shell. | safe libraries; no shell; command injection
Use strong authentication and secure session management | Strong login plus protected sessions stops account takeover. | strong authentication; session management; MFA
Validate and normalize file paths and restrict file access to authorized directories | Normalization and confinement block ../ sequences. | canonical path; allowed directory; traversal
Validate input and avoid deserializing untrusted data whenever possible | Untrusted objects can run code, so avoid deserializing them or validate strictly. | untrusted data; validate; deserialization
Regularly update dependencies and monitor security advisories | Updating dependencies and watching advisories closes known flaws. | update; advisories; components
Apply proper authorization checks and least-privilege access controls | Check authorization on the server and grant the minimum. | authorization checks; least privilege; server side
To monitor and filter HTTP traffic to protect web applications | A WAF filters HTTP requests to protect the application. | WAF; filter; HTTP
Regularly review and harden application and server configurations | Reviewing and hardening removes defaults and unneeded features. | harden; review; configuration
Enable caching techniques for requests that contain sensitive information | Cached sensitive responses may be served to others. | bad practice; caching; sensitive data
Never encrypt the data in transit using TLS | Data can be read in transit. | bad practice; no TLS; cleartext
Create or use weak cryptographic algorithms | Weak or homemade crypto is easily broken. | bad practice; weak crypto; use standards
Never restrict the amount of data returned to the user | Unlimited results let injection dump the directory. | bad practice; unlimited data; LDAP
Use LDAP for communication over the webserver | Exposing LDAP communication through the web server widens access to the directory. | unsafe; LDAP; web server
Avoid using modular shell disassociation from the kernel | Modular separation limits what an injected command can reach, so rejecting it is wrong. | wrong advice; modular shell; isolation
Avoid using built-in library functions | Built-in functions are safer than shell calls. | wrong advice; library functions; command injection
Avoid using parameterized SQL queries | Parameterized queries are a main defense. | wrong advice; parameterized queries; SQL injection
Submit session data as part of GET and POST | Session data in requests can be tampered with or logged. | unsafe; session data; GET and POST
Never use SSL for authenticated parts of the application | Logged-in traffic would be readable. | bad practice; no SSL; authenticated pages
Do not check weak passwords against a list of the top bad passwords | Common bad passwords would be accepted. | bad practice; weak password check; list
Never use SSL for all authenticated parts of the application | Credentials and sessions can be sniffed. | bad practice; no SSL; authentication
Use dynamic SQL and construct queries with the user input | Input becomes part of the query. | bad practice; dynamic SQL; injection
An attack that inserts malicious SQL statements into application inputs to manipulate database queries | SQL injection puts attacker SQL into inputs so the query does something else. | malicious SQL; input; manipulate query
The attacker must infer information through application responses rather than directly receiving query results | Blind injection yields one inference at a time. | infer; no direct results; slow
Unauthorized access to database information and possible modification or deletion of records | Attackers can read, change or delete records and bypass logins. | data access; modify; delete
In-band uses the same communication channel, while out-of-band uses a separate channel | In-band uses one channel; out-of-band sends results another way. | same channel; separate channel; compare
Design the code such that it traps and handles exceptions appropriately | Handled exceptions do not leak database details. | exception handling; no leakage; secure code
Test the content of string variables and accept only expected values | Accepting only expected values rejects injected text. | allowlist; validate strings; expected values
Avoid constructing dynamic SQL with concatenated input values | Concatenation lets input change the query. | no concatenation; dynamic SQL; defense
Allow entries that contain binary data, escape sequences, and comment characters | These characters help smuggle SQL, so allowing them is unsafe. | binary data; escape sequences; comments
They separate SQL code from user-supplied data | Parameters are always treated as data, never as SQL. | prepared statement; separate code and data; parameterized
Design the code to trap and handle exceptions appropriately | Errors are caught without revealing internals. | trap exceptions; error handling; secure
Test string variables and accept only expected values | Only expected values pass. | test input; expected values; allowlist
Concatenating untrusted user input directly into SQL statements | This is the root cause of injection. | avoid; concatenation; untrusted input
They can reveal database structure and sensitive technical information | Detailed errors map the database for an attacker. | verbose errors; schema leak; hide details
Handle exceptions securely without exposing sensitive database details | Show a generic message and log details privately. | generic error; internal log; secure handling
Apply role-based access control and least-privilege permissions | Roles and minimal permissions limit damage. | RBAC; least privilege; database account
Use an allowlist of permitted identifiers | Identifiers cannot be parameters, so choose them from a fixed list. | allowlist; table names; column names
To reduce the potential impact of compromised application accounts | A compromised account can then do little. | limit impact; permissions; application account
Use encrypted database connections such as TLS | TLS protects database traffic from sniffing. | TLS; database connection; encryption
Monitor database logs and suspicious query activity | Unusual queries in logs reveal attacks. | log monitoring; suspicious queries; detection
Regularly apply security patches and updates | Patches close database flaws. | patch; update; database
Combine parameterized queries, input validation, least privilege, and secure error handling | Several controls cover each other's gaps. | defense in depth; parameters; validation
To ensure untrusted input cannot alter the intended structure or behavior of database queries | The goal is that input can never change what the query does. | query structure; untrusted input; goal
Never use a prepared statement to create a parameterized query | This leaves queries open to injection. | bad practice; no prepared statements; unsafe
Always construct dynamic SQL with concatenated input values | It is the classic injectable pattern. | bad practice; concatenation; dynamic SQL
Never implement multiple layers of validation | One missed check then becomes a breach. | bad practice; single validation; layers
Use quoted/delimited identifiers as they can ease the whitelisting, black-listing, and escaping efforts | Quoted identifiers make names unambiguous and easier to check. | delimited identifiers; allowlisting; escaping
Test the content of string variables and accept all the values | Testing is useless if everything is accepted. | bad practice; accept all; validation
Ensure that the web config files for each application contain sensitive information | Secrets in config files can be exposed. | bad practice; web.config; secrets
Keep untrusted data separate from commands and queries | Separation means data cannot become a command. | separate data; queries; injection defense
Apply least privilege rules to run the applications that access the DBMS | Minimal privileges limit what a hijacked application can do. | least privilege; DBMS; applications
802.15 | IEEE 802.15 covers wireless personal area networks. | 802.15; WPAN; Bluetooth
802.15.4 | 802.15.4 defines low-rate WPANs used by ZigBee. | 802.15.4; low rate; ZigBee
802.12 | 802.12 defines demand priority 100VG-AnyLAN. | 802.12; demand priority; 100 Mbps
Enable MAC address filtering on APs or routers | MAC filtering allows only listed devices, though addresses can be spoofed. | MAC filtering; AP; access list
Never update drivers on all wireless equipment | Old drivers keep flaws that let attackers get past authentication. | bad practice; outdated drivers; bypass
Disable automatic connections to public Wi-Fi networks | Auto-connect can join fake networks and open the device to attack. | disable auto-connect; public Wi-Fi; countermeasure
Keep the device in the discoverable mode | Discoverable devices are easy to find and attack. | NOT question; discoverable mode; keep hidden
Enable remote router login and wireless administration | Remote administration lets outsiders reach the router settings. | unsafe; remote login; disable
Enable SSID broadcasts | The network name is advertised to all. | unsafe; SSID broadcast; visibility
Keep the default ID as it is after WLAN configuration | Default identifiers reveal the vendor and invite attacks. | bad practice; default SSID; change it
Avoid using SSID cloaking | Cloaking hides the name from casual users, so advising against it is wrong here. | SSID cloaking; hide name; wrong advice
Always use network name in passphrases | The name is public, which makes the passphrase easier to guess. | bad practice; SSID in passphrase; guessable
Enable server verification on the client side using 802.1X authentication | Verifying the server stops fake access points collecting logins. | 802.1X; server verification; evil twin
Use a centralized server for authentication | Central authentication controls and logs every user. | central server; RADIUS; authentication
Disable the network when not required | A network that is off cannot be attacked. | disable when unused; reduce exposure; Wi-Fi
Always keep Bluetooth in the enabled state | An always-on radio is always exposed. | bad practice; Bluetooth on; exposure
Keep sequential key combinations as PINs to pair with devices | Sequential PINs are easy to guess. | bad practice; weak PIN; pairing
Do not accept any unknown or unexpected request for pairing | Unexpected requests may be attackers. | reject unknown pairing; countermeasure; Bluetooth
Use a VPN for secure connections between Bluetooth devices | A VPN encrypts traffic between devices. | VPN; encryption; Bluetooth
Apply validation of the security of API calls to the sensitive data | Validated API calls keep sensitive data from leaking through interfaces. | API security; sensitive data; validation
Do not share information within GPS-enabled apps unless necessary | Location data reveals habits, so share it only when needed. | GPS privacy; limit sharing; mobile
Always share the information within GPS-enabled apps | Constant location sharing exposes the user. | bad practice; location; privacy
Store the sensitive data on the client-side device instead of the server | Lost or hacked devices then expose the data. | unsafe; client-side storage; keep on server
Never restrict access to sensitive data based on contextual information | Context rules reduce misuse; never applying them is unsafe. | unsafe; context-based access; sensitive data
Use, wherever possible, persistent identifiers which are not shared with other apps | Identifiers not shared between apps reduce tracking and correlation. | app-specific identifiers; privacy; mobile
Do not install applications from trusted stores | Unofficial sources spread malicious apps. | bad practice; untrusted apps; malware
Do not maintain configuration control and management | Unmanaged devices drift into insecure states. | bad practice; no management; configuration
Enable wireless access such as Wi-Fi and Bluetooth if not in use | Idle radios give attackers a way in. | bad practice; Wi-Fi and Bluetooth on; exposure
Maintain configuration control and management | Managed configuration keeps devices consistently secure. | configuration management; MDM; control
Never connect two separate networks such as Wi-Fi and Bluetooth simultaneously | Bridging two networks can pass an attack from one to the other. | no simultaneous bridging; networks; mobile
Disable wireless access such as Wi-Fi and Bluetooth if not in use | Turning radios off removes the attack path. | disable when unused; Wi-Fi; Bluetooth
Monitor traffic on port 48101 | Mirai-like malware spreads over port 48101, so traffic there signals infection. | port 48101; Mirai; monitor
Disable the UPnP port on routers | UPnP can open ports automatically for attackers. | disable UPnP; router; IoT
Allow all the IP addresses to access the device from the Internet | Open access from any address invites attacks. | bad practice; all IPs; exposure
Locate control system networks and devices behind firewalls | Firewalls separate control systems from the internet. | firewall; control network; isolate
Enable telnet (port 23) | Telnet sends logins in cleartext and is abused by IoT botnets. | unsafe; telnet 23; disable
Enable UPnP port on routers | Malware can open ports through it. | unsafe; UPnP; auto port opening
Enable “guest” and “demo” user accounts | These accounts often have known passwords. | unsafe; guest and demo accounts; disable
Never deploy security as a unified, integrated system | Fragmented security leaves gaps. | bad practice; no integration; gaps
Allow all IP addresses to access the device from the Internet | Anyone can attempt access. | unsafe; all IPs; restrict
Implement end-to-end encryption and use public key infrastructure (PKI) | PKI certificates authenticate devices and encrypt end to end. | end-to-end encryption; PKI; certificates
Disable CAPTCHA and account lockout policy methods | Bots can then guess without limit. | unsafe; no CAPTCHA; no lockout
Avoid maintaining data confidentiality using symmetric key encryption | Data would be readable. | bad practice; no encryption; confidentiality
Never isolate IoT devices on protected networks | A compromised device can reach everything. | bad practice; no isolation; segmentation
Use purpose-built sensors to discover the vulnerabilities in the network | OT sensors find weaknesses without disturbing processes. | purpose-built sensors; discover vulnerabilities; OT
Use the default factory-set passwords | Factory passwords are publicly known. | unsafe; default passwords; OT
Implement incident response and business continuity plans | Plans let operations continue and recover after an incident. | incident response; continuity; OT
Enable unused ports and services to block unauthorized access | Opening unused ports does the opposite of blocking access. | wrong advice; unused ports; exposure
Never maintain an asset register to track the information | You cannot protect assets you do not know about. | bad practice; no inventory; asset register
Enable unused services and functionalities | They enlarge the attack surface. | unsafe; unused services; disable
Disable unused ports and services | Closing unused ports removes entry points. | disable ports; hardening; OT
Ensure ICS vendors add cryptographic signatures to application updates | Signatures prove updates are genuine and unaltered. | signed updates; ICS vendors; integrity
Perform periodic audits of industrial systems | Regular audits find new weaknesses. | periodic audit; industrial systems; review
Avoid using anti-malware tools to scan systems and networks | Malware would go undetected. | bad practice; no anti-malware; OT
Apply a baseline security breach notification process | A baseline breach notification process makes sure the right people are told quickly. | breach notification; baseline; cloud
Verify one’s own cloud in public domain blacklists | A listing shows your cloud addresses are linked with abuse. | check blacklists; public domain; cloud reputation
Check for repeated access attempts to local memory | Repeated memory access patterns are a sign of side-channel probing. | side channel; memory access; detect
Ensure encryption keys are stored within the same cloud service | If keys sit with the data, a stolen sync token exposes both. | unsafe; keys with data; man-in-the-cloud
Review all third-party components used by the company’s websites | Third-party scripts can carry mining code. | third-party components; cryptojacking; review
Do not enforce legal contracts in employee behavior policy | Without enforcement the policy has no weight. | bad practice; legal contracts; policy
Never disclose applicable logs and data to customers | Customers need logs to detect and investigate incidents. | bad practice; hide logs; transparency
Allow user credentials sharing among users, applications, and services | Shared credentials remove accountability and widen breaches. | unsafe; shared credentials; cloud
Do not disclose applicable logs and data to customers | It blocks customers from seeing incidents. | unsafe; withhold logs; transparency
Never update customers with infrastructure information and firewall details | Customers cannot judge their own risk. | bad practice; no updates; transparency
Never implement virtual firewall in the cloud server backend | Traffic between virtual machines goes unfiltered. | unsafe design; no virtual firewall; cloud
Do not implement random encryption and decryption | Predictable processing helps side-channel attackers. | unsafe; no randomization; side channel
Never code the applications and OS components to restrict access to shared resources | Unrestricted shared resources enable cross-VM attacks. | bad practice; shared resources; isolation
Monitor employee activities to detect any significant signs of cloud synchronization token abuses | Unusual sync activity points to stolen tokens. | monitor activity; sync tokens; detect abuse
Implement cloud access security broker (CASB) | A CASB enforces security policy between users and cloud services. | CASB; policy; visibility
Never allow browser extensions to scan and terminate scripts | Such extensions block mining scripts, so forbidding them is unsafe. | unsafe; browser extensions; script blocking
Never implement CoinBlocker URL and blackholing in the firewall | Blocking mining URLs stops cryptojacking, so refusing is unsafe. | unsafe; CoinBlocker; firewall
Always preserve three different copies of the data in the same place | One disaster would destroy every copy; keep one offsite. | flawed; same location; 3-2-1 rule
Hide real risks | Testing reveals risks; hiding them is never a benefit. | NOT question; hide risks; not a benefit
Identify and exploit security weaknesses in an authorized environment to evaluate security effectiveness | The aim is to prove how well defenses hold, with permission. | authorized; exploit; evaluate
Penetration testing attempts to validate whether identified weaknesses can be exploited | Pen testing goes further than listing flaws by proving they can be exploited. | exploitation; validate; difference
A security professional who performs authorized attacks to identify weaknesses | Authorization and a defensive purpose make hacking ethical. | authorized; identify weaknesses; professional
By identifying security weaknesses that could lead to damaging breaches | Fixing weaknesses first avoids public breaches. | prevent breaches; reputation; proactive
By revealing exploitable weaknesses and providing recommendations for remediation | Findings plus recommendations show what to fix. | exploitable weaknesses; remediation; posture
Reduced likelihood of successful exploitation of identified weaknesses after remediation | Once fixed, those weaknesses can no longer be used. | reduced likelihood; after remediation; benefit
It simulates adversarial behavior to evaluate an organization's ability to prevent, detect, and respond to attacks | Red teaming tests prevention, detection and response against a realistic adversary. | adversary simulation; detect; respond
It provides evidence of whether selected security weaknesses can be exploited | It gives evidence for what was tested, not a guarantee about everything. | evidence; selected weaknesses; limitation
To identify emerging weaknesses and evaluate changes in their security posture | Systems and threats change, so past results expire. | regular testing; new weaknesses; posture
Domain names, IP addresses, network information, and publicly available employee information | These details map the target's exposure. | domains; IPs; employee information
It provides information that helps identify potential attack paths and weaknesses | Knowing the target reveals likely attack paths. | recon; attack paths; preparation
To return the environment to its agreed operational state | Cleanup removes accounts, tools and changes left by testing. | restore state; cleanup; artifacts
A new threat to the organization’s infrastructure has been discovered | A newly found threat may expose the infrastructure and needs testing. | new threat; trigger; test
Use partial isolation and replication of target environment | Testing on a copy or isolated part protects production. | isolation; replication; safety
Use indirect testing | Proof without exploitation avoids damage. | indirect testing; evidence; no exploit
Use throttled tools | Throttling limits traffic so services stay up. | throttled tools; rate limit; avoid overload
After implementing the changes to identify newly introduced security weaknesses | Changes can introduce new flaws, so test after them. | after changes; new weaknesses; timing
To identify potential vulnerabilities or security weaknesses introduced by the changes | Updates can add or expose weaknesses. | after updates; retest; new vulnerabilities
A new security vulnerability affecting its infrastructure has been disclosed | A disclosed flaw that affects you warrants testing. | disclosed vulnerability; trigger; verify
Because security threats and vulnerabilities change over time | Threats evolve continuously. | periodic; threats change; ongoing
To minimize disruption to critical business activities | Knowing critical operations helps avoid disrupting them. | business awareness; minimize disruption; planning
Use partial isolation and replication of the target environment | A replica or isolated segment keeps tests away from live systems. | replication; isolation; guideline
To control the rate and intensity of testing activities | Throttling controls how hard the test hits the target. | rate; intensity; control
Perform interruptible testing | Interruptible tests can be stopped at once when trouble appears. | interruptible; stop; control
To reduce the immediate impact of testing activities on production systems | Delaying gives time to react before any impact on production. | delay effect; reduce impact; safety
Use throttled tools and carefully control testing intensity | Limiting intensity prevents accidental denial of service. | throttle; intensity; avoid DoS
To help identify and distinguish testing-related traffic | Known test addresses let defenders recognize the traffic. | reserved addresses; identify test traffic; clarity
To distinguish authorized testing activities from actual security incidents | It avoids treating the test as a real attack, or missing a real one. | coordinate; incident response; distinguish
Follow the agreed stop procedure and notify the responsible contacts | Stop as agreed and tell the contacts immediately. | stop procedure; notify; incident
Schedule tests during agreed maintenance or testing windows | Agreed windows avoid busy business periods. | maintenance window; scheduling; production
Written authorization, defined scope, and controlled testing procedures | Authorization, scope and procedures keep a test safe and legal. | authorization; scope; control
To support system restoration and provide an accurate testing record | The record lets systems be restored and explained. | document changes; restoration; record
To reduce the risk of affecting production systems | Isolation keeps production safe. | isolated environment; protect production; safety
Minimize data exposure and protect any evidence collected | Collect the minimum and protect what you keep. | minimize data; protect evidence; privacy
Written authorization and agreement covering the affected systems | Third parties own those systems, so their written consent is needed. | third party; written agreement; authorization
Notify the authorized contact and obtain approval before expanding the scope | Tell the contact and get approval before touching it. | out of scope; notify; approval
Hardware or software is not updated or reinstalled | With nothing updated or reinstalled there is no change to retest. | no change; no trigger; NOT required
No changes have been made in the organization’s infrastructure | An unchanged infrastructure is not itself a new reason to test. | unchanged; no trigger; NOT required
Never perform interruptible testing | Interruptible testing is a safety practice, so ruling it out is wrong. | wrong advice; interruptible testing; safety
Use direct testing | Probing the target directly can disrupt it. | direct testing; higher risk; disruption
Never use reserved addresses | Reserved addresses are a useful safety measure, so ruling them out is wrong. | wrong advice; reserved addresses; safety
Use reserved addresses | Reserved addresses keep test actions from hitting real systems. | reserved addresses; non-production; safety
Following the agreed scope and protecting client information | Ethics means staying in scope and keeping client information confidential. | scope; confidentiality; ethics
Avoid unnecessary access and protect the information | Do not read more than needed and keep it protected. | minimal access; protect; privacy
Because cybersecurity threats, technologies, and attack techniques evolve | New technology and attacks appear constantly. | continuous learning; evolving threats; skills
Participate in continuous learning, training, and professional development | Training and practice keep skills current. | training; professional development; competence
Relevant technical knowledge and practical security testing experience | Real competence combines knowledge with hands-on testing experience. | technical knowledge; experience; qualification
It helps them understand how security weaknesses behave in real environments | Practice shows how flaws actually behave outside theory. | hands-on; real environments; understanding
To ensure that testing activities are authorized and legally compliant | Knowing the law keeps testing authorized and compliant. | laws; compliance; authorization
To document discovered vulnerabilities, exploitation results, risks, and remediation recommendations | The report records findings, impact and fixes so the client can act. | findings; risks; recommendations
To help the organization correct identified security weaknesses | Recommendations turn findings into fixes. | remediation; fix; guidance
Explain business impact, risk severity, and recommended corrective actions | Management decides using business impact and priority, not raw commands. | business impact; severity; actions
Maintain accurate evidence and documentation | Evidence lets others verify the findings. | evidence; documentation; verification
They provide structured processes and guidance to make security assessments more consistent and systematic | Methodologies and frameworks make testing consistent and complete. | structured process; consistent; systematic
To identify and demonstrate security weaknesses in an authorized manner and help improve the organization's security posture | The goal is to show weaknesses with permission and help fix them. | authorized; demonstrate; improve security
`);
