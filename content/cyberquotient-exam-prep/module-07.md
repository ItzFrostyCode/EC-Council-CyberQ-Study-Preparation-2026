# Module 07: Web Application Attacks and Countermeasures

## Web Application Threats and Attacks

**1.** Which of the following application security risks occurs when untrusted data is sent to an interpreter as part of a command or query, according to the OWASP?

A. A1 – Injection  
B. A6 – Security misconfiguration  
C. A3 – Sensitive data exposure  
D. A4 – XML External Entity (XXE)

**Answer: A. A1 – Injection**

**2.** Identify the application security threat that occurs whenever an application includes untrusted data in a new web page without proper validation or escaping or whenever it updates an existing web page with user-supplied data.

A. A2 – broken authentication  
B. A8 – insecure deserialization  
C. A10 – insufficient logging and monitoring  
D. A7 – cross-site scripting (XSS)

**Answer: D. A7 – cross-site scripting (XSS)**

**3.** Bob, a user, has been accessing “www.certifiedhacker.com” using his registered account. Don, an attacker, on the other hand, targeted Bob’s system browser, used a sniffer to sniff the cookie that contains Bob’s current session ID. Using the session ID, Don impersonated Bob and accessed Bob’s already logged-in page.
Identify the application security risk demonstrated in the above scenario.

A. A2 – Broken authentication  
B. A7 – Cross-site scripting (XSS)  
C. A8 – Insecure deserialization  
D. A1 – Injection

**Answer: A. A2 – Broken authentication**

**4.** Nicholas, a software developer, develops an application. Before launching it, he asks Anna, a pen tester, to review it and find out whether there were any security loopholes in the application. Anna performed penetration testing and found out that the application included untrusted data on the web page. There was no proper validation or escaping, and it was susceptible to several attacks if not patched.
Which of the following application security risks was identified by Anna in the above scenario?

A. XML external entity (XXE)  
B. Insufficient monitoring  
C. Sensitive data exposure  
D. Cross-site scripting (XSS)

**Answer: D. Cross-site scripting (XSS)**

**5.** Roger, a security professional, monitored the web application to determine any susceptibilities and protect it from unauthorized access. He noticed that developers used weak cryptographic encryption methods and stored the cryptographic keys at insecure locations.
Identify the type of application security risk noticed by Roger in the above scenario.

A. Command injection  
B. Sensitive data exposure  
C. Broken authentication  
D. XML external entity (XXE)

**Answer: B. Sensitive data exposure**

**6.** Alex, a disgruntled employee in an organization, was digging deep into his company’s web application to find any security vulnerabilities. He found that restrictions for authenticated users were not enforced properly. Alex exploited this flaw to access unauthorized functionalities such as accessing other users’ accounts and viewing their sensitive data.
Identify the web application security risk exploited by Alex in the above scenario.

A. Sensitive data exposure  
B. Broken access control  
C. Broken authentication  
D. XML external entity (XXE)

**Answer: B. Broken access control**

**7.** Which of the following security risks can disclose internal files using the file URI handler, internal SMB file shares on unpatched Windows servers, internal port scanning, remote code execution, and DoS service attacks such as the billion laughs attack?

A. Broken authentication  
B. Command injection  
C. Cross-site scripting (XSS)  
D. XML external entity (XXE)

**Answer: D. XML external entity (XXE)**

**8.** While performing web application testing, Ruben, a software developer, found out that the web application failed to protect sensitive traffic flowing in the network. Additionally, the web application supported weak algorithms and used expired or invalid certificates, making it susceptible to various attacks that revealed user data.
Identify the security misconfiguration detected by Ruben in the above scenario.

A. Improper error handling  
B. Unvalidated inputs  
C. Parameter/form tampering  
D. Insufficient transport layer protection

**Answer: D. Insufficient transport layer protection**

**9.** Which of the following tool supports the entire web application testing process, from initial mapping and analysis of an application’s attack surface to finding and exploiting security vulnerabilities?

A. FileVault  
B. Recuva®  
C. Burp Suite  
D. Power2Go 13

**Answer: C. Burp Suite**

**10.** Which of the following Burp Suite built-in tools is used to perform customized attacks and find and exploit unusual vulnerabilities in the target web application?

A. Application-aware spider  
B. Web application scanner  
C. Intruder tool  
D. Intercepting proxy

**Answer: C. Intruder tool**

**11.** Which OWASP Top 10 – 2017 category involves inserting untrusted data into an interpreter as part of a command or query?

A. Broken Authentication  
B. Injection Flaws  
C. Sensitive Data Exposure  
D. Security Misconfiguration

**Answer: B. Injection Flaws**
Origin: supplemental

**12.** Which vulnerability occurs when an attacker exploits weaknesses in authentication mechanisms to gain unauthorized access to another user's account?

A. Broken Authentication  
B. XML External Entity  
C. Security Misconfiguration  
D. Insufficient Logging

**Answer: A. Broken Authentication**
Origin: supplemental

**13.** Which OWASP category involves exposing confidential information because an application does not adequately protect sensitive data?

A. Broken Access Control  
B. Sensitive Data Exposure  
C. Insecure Deserialization  
D. Cross-Site Scripting

**Answer: B. Sensitive Data Exposure**
Origin: supplemental

**14.** Which vulnerability occurs when an application processes external XML entities without properly restricting access to external resources?

A. SQL Injection  
B. Cross-Site Scripting  
C. XML External Entity  
D. Directory Traversal

**Answer: C. XML External Entity**
Origin: supplemental

**15.** Which vulnerability occurs when an application does not properly enforce restrictions on what authenticated users are authorized to access?

A. Broken Access Control  
B. Sensitive Data Exposure  
C. Insecure Deserialization  
D. Injection Flaws

**Answer: A. Broken Access Control**
Origin: supplemental

**16.** An administrator leaves unnecessary services enabled, uses default credentials, and fails to configure security settings on a web server. Which vulnerability does this represent?

A. Broken Authentication  
B. Security Misconfiguration  
C. XML External Entity  
D. Cross-Site Scripting

**Answer: B. Security Misconfiguration**
Origin: supplemental

**17.** An attacker injects malicious JavaScript into a vulnerable website. When another visitor views the affected page, the script executes in the visitor's browser. Which attack is this?

A. SQL Injection  
B. Cross-Site Scripting  
C. Directory Traversal  
D. Server-Side Request Forgery

**Answer: B. Cross-Site Scripting**
Origin: supplemental

**18.** Which vulnerability occurs when an application processes serialized data from an untrusted source without proper validation?

A. Insecure Deserialization  
B. Broken Authentication  
C. Security Misconfiguration  
D. Sensitive Data Exposure

**Answer: A. Insecure Deserialization**
Origin: supplemental

**19.** An organization continues using outdated third-party software containing publicly known security vulnerabilities. Which OWASP risk does this represent?

A. Broken Access Control  
B. Using Components with Known Vulnerabilities  
C. Insufficient Logging and Monitoring  
D. XML External Entity

**Answer: B. Using Components with Known Vulnerabilities**
Origin: supplemental

**20.** Which vulnerability occurs when an application does not adequately record or monitor security-related events, making attacks difficult to detect?

A. Injection Flaws  
B. Broken Authentication  
C. Insufficient Logging and Monitoring  
D. Insecure Deserialization

**Answer: C. Insufficient Logging and Monitoring**
Origin: supplemental

**21.** An attacker injects malicious JavaScript into a website's database. The script executes whenever visitors access the affected page. Which XSS attack is this?

A. Stored XSS  
B. Reflected XSS  
C. DOM-based XSS  
D. Blind SQL Injection

**Answer: A. Stored XSS**
Origin: supplemental

**22.** An attacker sends a specially crafted URL containing malicious script code to a victim. When the victim opens the link, the vulnerable website returns the injected script in its response. Which attack is this?

A. Stored XSS  
B. Reflected XSS  
C. DOM-based XSS  
D. SQL Injection

**Answer: B. Reflected XSS**
Origin: supplemental

**23.** Which type of XSS occurs when client-side JavaScript modifies the Document Object Model using attacker-controlled input?

A. Stored XSS  
B. Reflected XSS  
C. DOM-based XSS  
D. Blind XSS exclusively

**Answer: C. DOM-based XSS**
Origin: supplemental

**24.** Which type of XSS is also commonly known as persistent XSS?

A. Reflected XSS  
B. Stored XSS  
C. DOM-based XSS  
D. Non-persistent XSS

**Answer: B. Stored XSS**
Origin: supplemental

**25.** An attacker modifies an HTTP request parameter to change the price of a product before submitting an order. Which attack is being performed?

A. Parameter tampering  
B. DNS hijacking  
C. Banner grabbing  
D. Password spraying

**Answer: A. Parameter tampering**
Origin: supplemental

**26.** An attacker manipulates cookies or form values to bypass application validation or alter application behavior. Which attack technique is this?

A. Packet sniffing  
B. Parameter tampering  
C. DNS amplification  
D. SSH brute force

**Answer: B. Parameter tampering**
Origin: supplemental

**27.** An attacker tricks an authenticated user into unknowingly submitting a request to a website where the user is already logged in. Which attack is being performed?

A. Cross-Site Request Forgery  
B. SQL Injection  
C. Directory Traversal  
D. Web Cache Poisoning

**Answer: A. Cross-Site Request Forgery**
Origin: supplemental

**28.** Which attack occurs when an application uses user-controlled input to make unauthorized requests to internal network resources?

A. Server-Side Request Forgery  
B. Cross-Site Scripting  
C. Password Guessing  
D. Website Defacement

**Answer: A. Server-Side Request Forgery**
Origin: supplemental

**29.** Which attack involves injecting malicious content into HTTP response headers by exploiting improper handling of carriage return and line feed characters?

A. SQL Injection  
B. HTTP Response Splitting  
C. Directory Traversal  
D. DNS Amplification

**Answer: B. HTTP Response Splitting**
Origin: supplemental

**30.** Which attack can result when malicious HTTP responses are stored and distributed by an intermediary caching system?

A. Web Cache Poisoning  
B. SSH Brute Force  
C. Dictionary Attack  
D. Database Enumeration

**Answer: A. Web Cache Poisoning**
Origin: supplemental

**31.** An attacker exploits an application that trusts a user's input when constructing a file path, allowing access to restricted files. Which vulnerability is involved?

A. Directory Traversal  
B. Broken Authentication  
C. Cross-Site Request Forgery  
D. SQL Tautology

**Answer: A. Directory Traversal**
Origin: supplemental

**32.** An attacker submits malicious input to an application that executes operating system commands using that input. Which attack is being performed?

A. Command Injection  
B. DNS Hijacking  
C. Session Fixation  
D. Website Defacement

**Answer: A. Command Injection**
Origin: supplemental

**33.** Which attack involves manipulating a web application to disclose sensitive information through improperly handled error messages?

A. Information disclosure  
B. DNS amplification  
C. Password spraying  
D. Packet fragmentation

**Answer: A. Information disclosure**
Origin: supplemental

**34.** An attacker exploits an application's weak authorization checks to access another user's private records by changing an object identifier in a request. What vulnerability is this commonly associated with?

A. Insecure Direct Object Reference  
B. DNS hijacking  
C. HTTP response splitting  
D. Website defacement

**Answer: A. Insecure Direct Object Reference**
Origin: supplemental

**35.** Which attack involves exploiting a weakness in the application's handling of user-controlled input to execute unintended database commands?

A. SQL Injection  
B. DNS Amplification  
C. SSH Brute Force  
D. Web Cache Poisoning

**Answer: A. SQL Injection**
Origin: supplemental

## Web Server Attacks

**36.** Which component of a web server stores the main HTML files and other resources associated with a website that are delivered to clients?

A. Web proxy  
B. Document root  
C. DNS resolver  
D. Service registry

**Answer: B. Document root**
Origin: supplemental

**37.** Which component acts as an intermediary between a web client and a web server, forwarding requests and responses?

A. Web proxy  
B. Document root  
C. Database engine  
D. Virtual document tree

**Answer: A. Web proxy**
Origin: supplemental

**38.** Which technology allows multiple websites with different domain names to operate on a single physical web server?

A. Port forwarding  
B. Virtual hosting  
C. Directory traversal  
D. Packet switching

**Answer: B. Virtual hosting**
Origin: supplemental

**39.** What is the primary function of a web server?

A. To translate domain names into IP addresses exclusively  
B. To store and deliver web resources in response to client requests  
C. To encrypt every file stored on a computer  
D. To manage wireless network connections

**Answer: B. To store and deliver web resources in response to client requests**
Origin: supplemental

**40.** Which protocol is commonly used by web browsers to request and receive web pages from web servers?

A. FTP  
B. SMTP  
C. HTTP  
D. SNMP

**Answer: C. HTTP**
Origin: supplemental

**41.** Which protocol provides encrypted communication between a web browser and a web server?

A. HTTP  
B. HTTPS  
C. FTP  
D. Telnet

**Answer: B. HTTPS**
Origin: supplemental

**42.** Which standard port is commonly associated with HTTP traffic?

A. 21  
B. 22  
C. 80  
D. 443

**Answer: C. 80**
Origin: supplemental

**43.** Which standard port is commonly associated with HTTPS traffic?

A. 25  
B. 53  
C. 80  
D. 443

**Answer: D. 443**
Origin: supplemental

**44.** An attacker compromises a company's website and replaces its original homepage with unauthorized content to damage the organization's reputation. What attack is this?

A. Directory traversal  
B. Website defacement  
C. DNS amplification  
D. SQL injection

**Answer: B. Website defacement**
Origin: supplemental

**45.** Which attack involves manipulating file path references to access files outside the intended web directory?

A. Website defacement  
B. Directory traversal  
C. Web cache poisoning  
D. DNS hijacking

**Answer: B. Directory traversal**
Origin: supplemental

**46.** An attacker manipulates a URL parameter containing file paths to attempt to access restricted system files. Which vulnerability is being exploited?

A. Cross-site scripting  
B. Directory traversal  
C. Broken authentication  
D. Session fixation

**Answer: B. Directory traversal**
Origin: supplemental

**47.** Which attack involves compromising or manipulating DNS records so that users are redirected to an attacker's server instead of the legitimate website?

A. DNS server hijacking  
B. HTTP response splitting  
C. SSH brute force  
D. SQL injection

**Answer: A. DNS server hijacking**
Origin: supplemental

**48.** Which attack attempts to overwhelm a target using large volumes of DNS responses generated through abused DNS infrastructure?

A. Directory traversal  
B. DNS amplification attack  
C. Website defacement  
D. Password spraying

**Answer: B. DNS amplification attack**
Origin: supplemental

**49.** An attacker exploits improper handling of HTTP response headers by injecting carriage return and line feed characters into a server response. What attack is this?

A. HTTP response splitting  
B. SQL injection  
C. DNS hijacking  
D. Directory traversal

**Answer: A. HTTP response splitting**
Origin: supplemental

**50.** An attacker manipulates a web server's response so that a shared caching server stores and distributes malicious content to other visitors. Which attack is being performed?

A. SSH brute-force attack  
B. Web cache poisoning  
C. Dictionary attack  
D. Database enumeration

**Answer: B. Web cache poisoning**
Origin: supplemental

**51.** Which attack involves repeatedly attempting different password combinations against an SSH service until valid credentials are discovered?

A. SQL injection  
B. SSH brute-force attack  
C. Website defacement  
D. DNS amplification

**Answer: B. SSH brute-force attack**
Origin: supplemental

**52.** An attacker uses a predefined list of commonly used passwords to attempt access to an FTP account. Which technique is being used?

A. Dictionary attack  
B. Directory traversal  
C. Parameter tampering  
D. Session hijacking

**Answer: A. Dictionary attack**
Origin: supplemental

**53.** An attacker combines dictionary words with numbers and special characters to generate password guesses. Which technique is this?

A. Brute-force attack  
B. Hybrid attack  
C. DNS poisoning  
D. Banner grabbing

**Answer: B. Hybrid attack**
Origin: supplemental

**54.** Which attack occurs when an attacker exploits a web application that allows user-controlled input to trigger requests to internal or external servers?

A. Server-side request forgery  
B. Cross-site scripting  
C. Website defacement  
D. Password spraying

**Answer: A. Server-side request forgery**
Origin: supplemental

**55.** A web server exposes unnecessary services, uses default credentials, and has improperly configured access permissions. What security issue does this represent?

A. Web server misconfiguration  
B. SQL tautology  
C. DNS amplification  
D. Session fixation

**Answer: A. Web server misconfiguration**
Origin: supplemental

**56.** Which technique involves examining service responses to identify the software name and version running on a web server?

A. Packet fragmentation  
B. Banner grabbing  
C. Session fixation  
D. Data encryption

**Answer: B. Banner grabbing**
Origin: supplemental

**57.** Which database provides publicly documented identifiers for known security vulnerabilities?

A. UDDI  
B. CVE database  
C. DNS database  
D. WSDL registry

**Answer: B. CVE database**
Origin: supplemental

**58.** Which tool is commonly used to discover open ports and identify services running on a target server?

A. Nmap  
B. Autopsy  
C. WinHex  
D. Foremost

**Answer: A. Nmap**
Origin: supplemental

**59.** Which tool is designed to automate password-guessing attempts against network authentication services such as FTP and SSH?

A. Wireshark  
B. THC Hydra  
C. Nmap  
D. Burp Suite

**Answer: B. THC Hydra**
Origin: supplemental

**60.** Which of the following best describes the impact of a successful web server compromise?

A. Only the browser's visual appearance can be affected  
B. The attacker may gain unauthorized access, modify hosted content, or compromise server resources  
C. The server automatically becomes immune to future attacks  
D. Only DNS records can be affected

**Answer: B. The attacker may gain unauthorized access, modify hosted content, or compromise server resources**
Origin: supplemental

## Web Server Attack Countermeasures

**61.** Which practice helps administrators reduce the risk of unauthorized access to a web server?

A. Allow unrestricted incoming traffic  
B. Screen and filter incoming traffic requests  
C. Disable all access restrictions  
D. Expose unnecessary services

**Answer: B. Screen and filter incoming traffic requests**
Origin: supplemental

**62.** Which of the following is NOT a recommended practice for securing an IIS web server?

A. Regularly install security patches  
B. Physically protect the server  
C. Install IIS on a domain controller  
D. Configure appropriate access permissions

**Answer: C. Install IIS on a domain controller**
Origin: supplemental

**63.** Why should administrators avoid installing unnecessary services on a web server?

A. To increase the number of available attack vectors  
B. To reduce the server's attack surface  
C. To disable web applications  
D. To prevent legitimate HTTP requests

**Answer: B. To reduce the server's attack surface**
Origin: supplemental

**64.** Which security practice helps prevent unauthorized modifications to website files?

A. Grant write permissions to all users  
B. Apply appropriate file permissions and access control lists  
C. Disable access controls  
D. Store website files in unrestricted directories

**Answer: B. Apply appropriate file permissions and access control lists**
Origin: supplemental

**65.** Why should website files and scripts be stored on a separate partition or drive when appropriate?

A. To eliminate the need for backups  
B. To improve isolation and limit the impact of certain compromises  
C. To disable file system permissions  
D. To expose system files to web users

**Answer: B. To improve isolation and limit the impact of certain compromises**
Origin: supplemental

**66.** Which practice helps prevent attackers from exploiting publicly known web server vulnerabilities?

A. Disable all security updates  
B. Regularly apply security patches  
C. Use outdated server software  
D. Ignore CVE disclosures

**Answer: B. Regularly apply security patches**
Origin: supplemental

**67.** What is the purpose of configuring separate accounts for different web applications?

A. To provide every application with administrator privileges  
B. To isolate application permissions and reduce unauthorized access  
C. To eliminate authentication requirements  
D. To allow applications to access all system files

**Answer: B. To isolate application permissions and reduce unauthorized access**
Origin: supplemental

**68.** Which physical security measure is recommended for protecting web server hardware?

A. Place servers in publicly accessible locations  
B. Store servers in a physically secured machine room  
C. Allow unrestricted access to server equipment  
D. Disable physical access monitoring

**Answer: B. Store servers in a physically secured machine room**
Origin: supplemental

**69.** Which security practice helps administrators identify suspicious activities performed on a web server?

A. Disable auditing  
B. Enable appropriate security auditing and monitoring  
C. Remove all server logs  
D. Allow anonymous administrative access

**Answer: B. Enable appropriate security auditing and monitoring**
Origin: supplemental

**70.** Which of the following is an example of a secure server configuration?

A. Using default administrator credentials  
B. Enabling unnecessary network services  
C. Disabling unnecessary services and restricting administrative access  
D. Granting all users unrestricted access

**Answer: C. Disabling unnecessary services and restricting administrative access**
Origin: supplemental

**71.** Which security control can help protect a web server by inspecting and filtering incoming HTTP requests?

A. Web Application Firewall  
B. Disk defragmenter  
C. File compression utility  
D. DHCP server

**Answer: A. Web Application Firewall**
Origin: supplemental

**72.** What is the primary purpose of a Web Application Firewall?

A. To replace the operating system  
B. To filter and monitor HTTP traffic to and from a web application  
C. To manage database backups exclusively  
D. To assign IP addresses to network devices

**Answer: B. To filter and monitor HTTP traffic to and from a web application**
Origin: supplemental

**73.** Which approach helps mitigate directory traversal attacks?

A. Allow unrestricted user-controlled file paths  
B. Validate and normalize paths while restricting file access to approved directories  
C. Disable file permissions  
D. Store sensitive files in publicly accessible folders

**Answer: B. Validate and normalize paths while restricting file access to approved directories**
Origin: supplemental

**74.** Which measure helps reduce the risk of SSH brute-force attacks?

A. Allow unlimited authentication attempts  
B. Use strong authentication, rate limiting, and restricted administrative access  
C. Use default passwords  
D. Disable authentication logging

**Answer: B. Use strong authentication, rate limiting, and restricted administrative access**
Origin: supplemental

**75.** Why should web server administrators regularly review server configuration files?

A. To identify insecure settings and unnecessary exposures  
B. To increase the number of vulnerabilities  
C. To remove all security policies  
D. To permit unrestricted access to server resources

**Answer: A. To identify insecure settings and unnecessary exposures**
Origin: supplemental

## Web Application Architecture and Vulnerability Stack

**76.** Which layer of a web application architecture is responsible for displaying information and providing the user interface?

A. Database layer  
B. Presentation layer  
C. Business logic layer  
D. Network infrastructure layer

**Answer: B. Presentation layer**
Origin: supplemental

**77.** Which layer contains the application's processing rules, business functions, and application logic?

A. Presentation layer  
B. Database layer  
C. Business logic layer  
D. Physical layer

**Answer: C. Business logic layer**
Origin: supplemental

**78.** Which layer is responsible for storing, managing, and retrieving application data?

A. Presentation layer  
B. Database layer  
C. Client layer  
D. User interface layer

**Answer: B. Database layer**
Origin: supplemental

**79.** A user opens an online shopping website, selects a product, and submits an order. Which architectural layer typically processes the order and applies business rules?

A. Presentation layer  
B. Business logic layer  
C. Database layer  
D. DNS layer

**Answer: B. Business logic layer**
Origin: supplemental

**80.** Which of the following best describes a web application?

A. A software application that operates exclusively without a network  
B. An application accessed through a web browser or other web client over a network  
C. A hardware device that forwards network packets  
D. A database that stores only static documents

**Answer: B. An application accessed through a web browser or other web client over a network**
Origin: supplemental

**81.** Which component in a web services architecture provides services and makes them available to other applications?

A. Service requester  
B. Service provider  
C. Service registry  
D. Web browser

**Answer: B. Service provider**
Origin: supplemental

**82.** Which component searches for available web services in a service registry?

A. Service requester  
B. Service provider  
C. Database administrator  
D. DNS resolver

**Answer: A. Service requester**
Origin: supplemental

**83.** Which component acts as a directory where web services are registered and discovered?

A. WSDL  
B. UDDI  
C. HTTP  
D. SOAP

**Answer: B. UDDI**
Origin: supplemental

**84.** Which XML-based language describes the operations, messages, and endpoints of a web service?

A. HTML  
B. WSDL  
C. CSS  
D. JSON

**Answer: B. WSDL**
Origin: supplemental

**85.** Which web service operation involves registering a service description in a service registry?

A. Find  
B. Bind  
C. Publish  
D. Execute

**Answer: C. Publish**
Origin: supplemental

**86.** Which web service operation allows a requester to locate a particular service in a registry?

A. Publish  
B. Find  
C. Bind  
D. Execute

**Answer: B. Find**
Origin: supplemental

**87.** Which web service operation allows a requester to connect to and use a discovered service?

A. Publish  
B. Find  
C. Bind  
D. Register

**Answer: C. Bind**
Origin: supplemental

**88.** Which protocol is commonly associated with XML-based messaging in web services?

A. SOAP  
B. FTP  
C. SSH  
D. ARP

**Answer: A. SOAP**
Origin: supplemental

**89.** Which web service architectural style commonly uses HTTP methods such as GET, POST, PUT, and DELETE to interact with resources?

A. SOAP exclusively  
B. REST  
C. UDDI  
D. WSDL

**Answer: B. REST**
Origin: supplemental

**90.** Which data-interchange format is commonly used by RESTful web services because of its lightweight structure?

A. JSON  
B. EXE  
C. DLL  
D. ISO

**Answer: A. JSON**
Origin: supplemental

**91.** Bob searches the CVE database for known vulnerabilities in a target web server's software version. He exploits a vulnerability to gain access to the server and manipulate services. Which vulnerability stack layer was exploited?

A. Layer 4  
B. Layer 5  
C. Layer 3  
D. Layer 2

**Answer: B. Layer 5**
Origin: supplemental

**92.** Attackers flood network switches with numerous requests, exhausting the CAM table and potentially causing the switch to behave like a hub. Which vulnerability stack layer is targeted?

A. Layer 5  
B. Layer 3  
C. Layer 2  
D. Layer 4

**Answer: C. Layer 2**
Origin: supplemental

**93.** Attackers scan an operating system to discover open ports and vulnerabilities before deploying malware to compromise the machine. Which vulnerability stack layer is involved?

A. Layer 3  
B. Layer 5  
C. Layer 2  
D. Layer 1

**Answer: A. Layer 3**
Origin: supplemental

**94.** An attacker exploits a vulnerability in a website's database to gain unauthorized access to sensitive user information. Which vulnerability stack layer is targeted?

A. Layer 5  
B. Layer 4  
C. Layer 3  
D. Layer 2

**Answer: B. Layer 4**
Origin: supplemental

**95.** Which vulnerability stack layer is associated with network infrastructure components such as routers and switches?

A. Layer 2  
B. Layer 3  
C. Layer 4  
D. Layer 5

**Answer: A. Layer 2**
Origin: supplemental

## Web Application Attack Countermeasures

**96.** Which countermeasure helps prevent sensitive information from being exposed during storage and transmission?

A. Use strong encryption for stored data and TLS for network communications  
B. Disable encryption on authenticated pages  
C. Store sensitive data in publicly accessible directories  
D. Use weak cryptographic algorithms

**Answer: A. Use strong encryption for stored data and TLS for network communications**
Origin: supplemental

**97.** Which countermeasure helps defend web applications against LDAP injection?

A. Construct LDAP filters by concatenating untrusted strings  
B. Properly validate input and safely construct LDAP search filters  
C. Allow unrestricted LDAP queries  
D. Disable LDAP access controls

**Answer: B. Properly validate input and safely construct LDAP search filters**
Origin: supplemental

**98.** Which practice helps defend against command injection attacks?

A. Execute operating system commands directly using untrusted input  
B. Avoid executing operating system commands when possible and use safe library functions  
C. Disable input validation  
D. Allow unrestricted shell access

**Answer: B. Avoid executing operating system commands when possible and use safe library functions**
Origin: supplemental

**99.** Which countermeasure helps protect web applications against broken authentication?

A. Ignore weak passwords  
B. Use strong authentication and secure session management  
C. Disable HTTPS on login pages  
D. Allow unlimited login attempts

**Answer: B. Use strong authentication and secure session management**
Origin: supplemental

**100.** Which security technique helps prevent Cross-Site Scripting attacks by ensuring untrusted data is displayed safely in a browser?

A. Context-aware output encoding  
B. Disabling database backups  
C. Allowing unrestricted HTML input  
D. Removing authentication controls

**Answer: A. Context-aware output encoding**
Origin: supplemental

**101.** Which security mechanism helps prevent Cross-Site Request Forgery attacks?

A. Disabling password expiration  
B. Implementing anti-CSRF tokens  
C. Allowing every cross-origin request  
D. Storing passwords in cookies

**Answer: B. Implementing anti-CSRF tokens**
Origin: supplemental

**102.** Which countermeasure is most appropriate for preventing directory traversal vulnerabilities?

A. Allow unrestricted file path input  
B. Validate and normalize file paths and restrict file access to authorized directories  
C. Disable all server-side logging  
D. Store sensitive files in public directories

**Answer: B. Validate and normalize file paths and restrict file access to authorized directories**
Origin: supplemental

**103.** Which security measure helps protect applications against insecure deserialization?

A. Deserialize all incoming objects without validation  
B. Accept serialized objects from any external source  
C. Validate input and avoid deserializing untrusted data whenever possible  
D. Disable authentication

**Answer: C. Validate input and avoid deserializing untrusted data whenever possible**
Origin: supplemental

**104.** Which countermeasure helps reduce the risk of using components with known vulnerabilities?

A. Continue using outdated libraries  
B. Regularly update dependencies and monitor security advisories  
C. Disable software updates  
D. Ignore vulnerability reports

**Answer: B. Regularly update dependencies and monitor security advisories**
Origin: supplemental

**105.** Which security practice helps prevent unauthorized access to sensitive application functions?

A. Apply proper authorization checks and least-privilege access controls  
B. Allow all authenticated users to access administrator functions  
C. Rely exclusively on hidden interface elements  
D. Disable server-side authorization

**Answer: A. Apply proper authorization checks and least-privilege access controls**
Origin: supplemental

**106.** Which tool allows security testers to intercept, inspect, and modify HTTP requests and responses during web application testing?

A. Burp Suite  
B. Autopsy  
C. WinHex  
D. Foremost

**Answer: A. Burp Suite**
Origin: supplemental

**107.** Which tool is commonly used to intercept and analyze web traffic between a browser and a web application?

A. Burp Suite  
B. Diskpart  
C. Defraggler  
D. FileZilla

**Answer: A. Burp Suite**
Origin: supplemental

**108.** Which open-source tool is designed to identify security vulnerabilities in web applications through automated scanning?

A. OWASP ZAP  
B. Microsoft Paint  
C. WinRAR  
D. Notepad

**Answer: A. OWASP ZAP**
Origin: supplemental

**109.** Which testing approach involves examining an application without access to its internal source code or implementation details?

A. White-box testing  
B. Black-box testing  
C. Static code analysis  
D. Source-code review

**Answer: B. Black-box testing**
Origin: supplemental

**110.** Which testing approach involves examining application source code and internal implementation details to identify security vulnerabilities?

A. Black-box testing  
B. White-box testing  
C. External network scanning only  
D. Passive DNS monitoring

**Answer: B. White-box testing**
Origin: supplemental

**111.** Which security testing method examines application code without executing the application?

A. Dynamic Application Security Testing  
B. Static Application Security Testing  
C. Network penetration testing  
D. Load testing

**Answer: B. Static Application Security Testing**
Origin: supplemental

**112.** Which security testing method evaluates an application while it is running?

A. Static Application Security Testing  
B. Dynamic Application Security Testing  
C. Manual source-code inspection only  
D. Configuration backup testing

**Answer: B. Dynamic Application Security Testing**
Origin: supplemental

**113.** Which OWASP resource provides a structured methodology for testing the security of web applications and web services?

A. OWASP Web Security Testing Guide  
B. OWASP Password Recovery Guide  
C. OWASP Network Routing Manual  
D. OWASP DNS Configuration Guide

**Answer: A. OWASP Web Security Testing Guide**
Origin: supplemental

**114.** What is the primary purpose of a Web Application Firewall?

A. To replace the web server  
B. To monitor and filter HTTP traffic to protect web applications  
C. To assign IP addresses  
D. To manage database backups

**Answer: B. To monitor and filter HTTP traffic to protect web applications**
Origin: supplemental

**115.** Which practice helps protect an application against security misconfiguration?

A. Use default credentials  
B. Regularly review and harden application and server configurations  
C. Enable unnecessary services  
D. Disable security monitoring

**Answer: B. Regularly review and harden application and server configurations**
Origin: supplemental

## SQL Injection Attacks

**116.** What is SQL injection?

A. A technique used to encrypt database records  
B. An attack that inserts malicious SQL statements into application inputs to manipulate database queries  
C. A method used to compress database files  
D. A technique used to improve database performance

**Answer: B. An attack that inserts malicious SQL statements into application inputs to manipulate database queries**
Origin: supplemental

**117.** Which application weakness commonly makes SQL injection possible?

A. Proper use of parameterized queries  
B. Concatenating untrusted input directly into SQL statements  
C. Enforcing least-privilege database permissions  
D. Applying input validation

**Answer: B. Concatenating untrusted input directly into SQL statements**
Origin: supplemental

**118.** Which SQL injection category uses the same communication channel to perform the attack and retrieve its results?

A. In-band SQL injection  
B. Blind SQL injection  
C. Out-of-band SQL injection  
D. Time-based SQL injection

**Answer: A. In-band SQL injection**
Origin: supplemental

**119.** Which SQL injection technique is used when an attacker cannot directly retrieve database information through conventional in-band techniques and must infer information from application behavior?

A. Error-based SQL injection  
B. Blind SQL injection  
C. UNION SQL injection  
D. Piggybacked query

**Answer: B. Blind SQL injection**
Origin: supplemental

**120.** Which SQL injection technique uses a separate communication channel to perform the attack and retrieve information from the database?

A. In-band SQL injection  
B. Out-of-band SQL injection  
C. Boolean-based SQL injection  
D. Error-based SQL injection

**Answer: B. Out-of-band SQL injection**
Origin: supplemental

**121.** Which SQL injection technique forces a database to return error messages that may disclose information about its structure?

A. Blind SQL injection  
B. Error-based SQL injection  
C. Out-of-band SQL injection  
D. Time-based SQL injection

**Answer: B. Error-based SQL injection**
Origin: supplemental

**122.** Which SQL injection technique uses the UNION operator to combine the results of an injected query with the results of the original query?

A. Error-based SQL injection  
B. UNION SQL injection  
C. Blind SQL injection  
D. Piggybacked query

**Answer: B. UNION SQL injection**
Origin: supplemental

**123.** Which SQL injection technique uses a condition that always evaluates to true to manipulate the logic of an SQL query?

A. Tautology  
B. Piggybacked query  
C. Out-of-band SQL injection  
D. Time-based SQL injection

**Answer: A. Tautology**
Origin: supplemental

**124.** An attacker injects an SQL statement containing a condition such as '1'='1' to manipulate a login query. Which technique is being used?

A. Error-based SQL injection  
B. Tautology  
C. UNION SQL injection  
D. Heavy query

**Answer: B. Tautology**
Origin: supplemental

**125.** Which technique involves adding another SQL statement to the original query, potentially causing multiple statements to execute?

A. Piggybacked query  
B. Blind SQL injection  
C. Error-based SQL injection  
D. Boolean-based injection

**Answer: A. Piggybacked query**
Origin: supplemental

**126.** Which SQL injection technique uses comment operators to cause the database to ignore the remaining portion of an original SQL statement?

A. Tautology  
B. End-of-line comment  
C. Heavy query  
D. Out-of-band SQL injection

**Answer: B. End-of-line comment**
Origin: supplemental

**127.** An attacker injects SQL comments within a query to manipulate how the database interprets the statement. Which technique is being used?

A. In-line comments  
B. Time-based SQL injection  
C. Boolean-based SQL injection  
D. Out-of-band SQL injection

**Answer: A. In-line comments**
Origin: supplemental

**128.** Which SQL injection technique relies on true or false responses to infer information from a database?

A. Boolean-based blind SQL injection  
B. Error-based SQL injection  
C. UNION SQL injection  
D. Piggybacked query

**Answer: A. Boolean-based blind SQL injection**
Origin: supplemental

**129.** An attacker submits a query that causes a web application to respond more slowly when a particular database condition is true. Which technique is being used?

A. Error-based SQL injection  
B. Time-based blind SQL injection  
C. UNION SQL injection  
D. Tautology

**Answer: B. Time-based blind SQL injection**
Origin: supplemental

**130.** Which SQL injection category includes Boolean-based and time-based techniques?

A. In-band SQL injection  
B. Blind or inferential SQL injection  
C. Out-of-band SQL injection  
D. Error-based SQL injection

**Answer: B. Blind or inferential SQL injection**
Origin: supplemental

**131.** Which SQL injection technique can use computationally expensive database operations to create delays that reveal information?

A. Heavy query  
B. UNION SQL injection  
C. Tautology  
D. Error-based SQL injection

**Answer: A. Heavy query**
Origin: supplemental

**132.** Why is blind SQL injection generally more time-consuming than conventional in-band SQL injection?

A. It always requires physical access to the database  
B. The attacker must infer information through application responses rather than directly receiving query results  
C. It cannot interact with database queries  
D. It automatically encrypts the database

**Answer: B. The attacker must infer information through application responses rather than directly receiving query results**
Origin: supplemental

**133.** Which specialized tool automates the detection and exploitation of SQL injection vulnerabilities in database-backed applications?

A. sqlmap  
B. Nmap  
C. Autopsy  
D. John the Ripper

**Answer: A. sqlmap**
Origin: supplemental

**134.** Which tool can intercept and modify HTTP requests to manually test web application parameters for SQL injection vulnerabilities?

A. Burp Suite  
B. Autopsy  
C. WinHex  
D. Foremost

**Answer: A. Burp Suite**
Origin: supplemental

**135.** Which open-source tool is specifically designed to detect SQL injection vulnerabilities and is known as Damn Small SQLi Scanner?

A. DSSS  
B. Nmap  
C. Wireshark  
D. THC Hydra

**Answer: A. DSSS**
Origin: supplemental

**136.** Which of the following is a common target of SQL injection attacks?

A. Database-backed web applications  
B. Computer monitors  
C. Keyboard drivers  
D. Wireless access points exclusively

**Answer: A. Database-backed web applications**
Origin: supplemental

**137.** Which of the following best describes the potential impact of a successful SQL injection attack?

A. Unauthorized access to database information and possible modification or deletion of records  
B. Automatic repair of database tables  
C. Increased encryption strength  
D. Improved database performance

**Answer: A. Unauthorized access to database information and possible modification or deletion of records**
Origin: supplemental

**138.** An attacker identifies a web application that uses a database and begins testing input fields for improperly constructed SQL queries. What type of assessment is being performed?

A. SQL injection testing  
B. Wireless encryption testing  
C. Physical security auditing  
D. DNS zone transfer testing

**Answer: A. SQL injection testing**
Origin: supplemental

**139.** Which type of SQL injection can use database email functionality or file-related database functions to retrieve information through a separate channel?

A. Error-based SQL injection  
B. Out-of-band SQL injection  
C. Tautology  
D. UNION SQL injection

**Answer: B. Out-of-band SQL injection**
Origin: supplemental

**140.** Which statement correctly distinguishes in-band SQL injection from out-of-band SQL injection?

A. In-band uses the same communication channel, while out-of-band uses a separate channel  
B. In-band requires no database connection  
C. Out-of-band always returns database results directly in the webpage  
D. Both techniques require the attacker to have physical database access

**Answer: A. In-band uses the same communication channel, while out-of-band uses a separate channel**
Origin: supplemental

## SQL Injection Attack Countermeasures

**141.** Which coding practice is considered one of the most effective defenses against SQL injection?

A. String concatenation  
B. Parameterized queries  
C. Dynamic SQL using untrusted input  
D. Disabling database logging

**Answer: B. Parameterized queries**
Origin: supplemental

**142.** Why should developers use prepared statements with parameterized queries?

A. They allow user input to execute as SQL commands  
B. They separate SQL code from user-supplied data  
C. They automatically grant administrator privileges  
D. They disable database authentication

**Answer: B. They separate SQL code from user-supplied data**
Origin: supplemental

**143.** Which countermeasure helps prevent applications from becoming vulnerable to SQL injection attacks?

A. Design the code to trap and handle exceptions appropriately  
B. Construct dynamic SQL using concatenated input values  
C. Never use prepared statements  
D. Allow unrestricted database queries

**Answer: A. Design the code to trap and handle exceptions appropriately**
Origin: supplemental

**144.** Which practice helps developers secure applications against SQL injection attacks?

A. Accept all input without validation  
B. Test string variables and accept only expected values  
C. Construct queries directly from untrusted input  
D. Disable all database restrictions

**Answer: B. Test string variables and accept only expected values**
Origin: supplemental

**145.** Which practice should developers avoid when constructing SQL statements?

A. Using prepared statements  
B. Using parameterized queries  
C. Concatenating untrusted user input directly into SQL statements  
D. Applying input validation

**Answer: C. Concatenating untrusted user input directly into SQL statements**
Origin: supplemental

**146.** Which security principle should be applied to database service accounts to minimize the potential damage caused by SQL injection?

A. Maximum privilege  
B. Shared administrative access  
C. Least privilege  
D. Anonymous access

**Answer: C. Least privilege**
Origin: supplemental

**147.** Why should detailed database error messages not be displayed directly to ordinary application users?

A. They can reveal database structure and sensitive technical information  
B. They automatically encrypt database records  
C. They prevent all SQL queries from executing  
D. They eliminate the need for authentication

**Answer: A. They can reveal database structure and sensitive technical information**
Origin: supplemental

**148.** Which practice is recommended when handling database exceptions in a web application?

A. Display complete database credentials in error messages  
B. Suppress all security logging  
C. Handle exceptions securely without exposing sensitive database details  
D. Allow database errors to reveal internal SQL queries

**Answer: C. Handle exceptions securely without exposing sensitive database details**
Origin: supplemental

**149.** Which approach provides an additional layer of protection against SQL injection by restricting what a database account can access or modify?

A. Grant full database administrator permissions  
B. Apply role-based access control and least-privilege permissions  
C. Disable database authentication  
D. Allow unrestricted access to every database table

**Answer: B. Apply role-based access control and least-privilege permissions**
Origin: supplemental

**150.** Which practice helps ensure that user input follows the expected format and allowed values before it is processed?

A. Input validation  
B. Data compression  
C. Packet fragmentation  
D. DNS resolution

**Answer: A. Input validation**
Origin: supplemental

**151.** Which technique helps prevent malicious input from being interpreted as part of an SQL command?

A. Parameterized queries  
B. Dynamic string concatenation  
C. Disabling database authentication  
D. Granting unrestricted database permissions

**Answer: A. Parameterized queries**
Origin: supplemental

**152.** Which of the following is a recommended defense when SQL identifiers, such as table names or column names, must be selected dynamically?

A. Accept arbitrary user-supplied identifiers  
B. Use an allowlist of permitted identifiers  
C. Disable database access controls  
D. Concatenate every supplied value directly into the query

**Answer: B. Use an allowlist of permitted identifiers**
Origin: supplemental

**153.** What is the purpose of applying database permissions based on the application's actual requirements?

A. To provide unrestricted access to all database records  
B. To reduce the potential impact of compromised application accounts  
C. To eliminate the need for prepared statements  
D. To allow anonymous database connections

**Answer: B. To reduce the potential impact of compromised application accounts**
Origin: supplemental

**154.** Which security practice helps developers identify SQL injection vulnerabilities before an application is deployed?

A. Security code reviews and application security testing  
B. Disabling all testing tools  
C. Removing database access restrictions  
D. Using outdated database software

**Answer: A. Security code reviews and application security testing**
Origin: supplemental

**155.** Which tool can be used to intercept and inspect database-related web application requests during security testing?

A. Burp Suite  
B. Autopsy  
C. Foremost  
D. WinHex

**Answer: A. Burp Suite**
Origin: supplemental

**156.** Which measure helps protect database communication from unauthorized interception while data is transmitted over a network?

A. Use encrypted database connections such as TLS  
B. Disable transport encryption  
C. Use publicly accessible database ports without restrictions  
D. Store database credentials in URL parameters

**Answer: A. Use encrypted database connections such as TLS**
Origin: supplemental

**157.** Which practice helps administrators detect suspicious database activities that could indicate an SQL injection attack?

A. Disable database auditing  
B. Monitor database logs and suspicious query activity  
C. Delete all database logs  
D. Allow unrestricted query execution

**Answer: B. Monitor database logs and suspicious query activity**
Origin: supplemental

**158.** Which countermeasure helps prevent attackers from exploiting database vulnerabilities caused by outdated software?

A. Disable database updates  
B. Regularly apply security patches and updates  
C. Use unsupported database versions  
D. Ignore published vulnerability information

**Answer: B. Regularly apply security patches and updates**
Origin: supplemental

**159.** Which security approach provides multiple layers of protection against SQL injection?

A. Rely exclusively on input validation  
B. Combine parameterized queries, input validation, least privilege, and secure error handling  
C. Disable database authentication  
D. Allow all SQL commands from user inputs

**Answer: B. Combine parameterized queries, input validation, least privilege, and secure error handling**
Origin: supplemental

**160.** What is the primary objective of SQL injection countermeasures?

A. To allow users to execute unrestricted database queries  
B. To ensure untrusted input cannot alter the intended structure or behavior of database queries  
C. To eliminate the need for database permissions  
D. To expose database errors to application users

**Answer: B. To ensure untrusted input cannot alter the intended structure or behavior of database queries**
Origin: supplemental
