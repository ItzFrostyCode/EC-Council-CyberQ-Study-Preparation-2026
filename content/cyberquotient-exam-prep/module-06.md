# Module 06: Network Level Attacks and Countermeasures

## Packet Sniffing Concepts

**1.** Which of the following protocols distributes, inquiries into, retrieves, and posts news articles using a reliable stream-based transmission of news among the ARPA-Internet community?

A. IMAP  
B. NNTP  
C. SNMP  
D. POP

**Answer: B. NNTP**

**2.** Which of the following protocols is vulnerable to a sniffing attack as passwords and data are sent in clear text?

A. FTP  
B. PGP  
C. SSL  
D. HTTPS

**Answer: A. FTP**

**3.** Which of the following protocols is a TCP/IP-based protocol used to exchange management information between devices connected on a network?

A. SNMP  
B. Telnet  
C. POP  
D. HTTP

**Answer: A. SNMP**

**4.** Which of the following protocols is used to communicate through port 23 and allows an attacker to log in to a network machine remotely via a TCP connection to sniff keystrokes, including usernames and passwords, that are sent in cleartext?

A. Telnet  
B. HTTP  
C. NNTP  
D. POP

**Answer: A. Telnet**

**5.** In which of the following OSI layers do sniffers operate and perform an initial compromise?

A. Network layer  
B. Transport layer  
C. Physical layer  
D. Data link layer

**Answer: D. Data link layer**

**6.** What is packet sniffing?

A. Encrypting network traffic  
B. Capturing and monitoring data packets transmitted over a network  
C. Blocking unauthorized IP addresses  
D. Scanning computer storage devices

**Answer: B. Capturing and monitoring data packets transmitted over a network**
Origin: supplemental

**7.** Which type of sniffing involves capturing network traffic without actively transmitting packets into the network?

A. Active sniffing  
B. Passive sniffing  
C. ARP spoofing  
D. MAC flooding

**Answer: B. Passive sniffing**
Origin: supplemental

**8.** Which type of sniffing involves manipulating network traffic or network devices to capture packets in a switched environment?

A. Passive sniffing  
B. Active sniffing  
C. Offline sniffing  
D. Wireless encryption

**Answer: B. Active sniffing**
Origin: supplemental

**9.** Which protocol transmits data, including usernames and passwords, in cleartext and is therefore vulnerable to packet sniffing?

A. HTTPS  
B. FTP  
C. SFTP  
D. SSH

**Answer: B. FTP**
Origin: supplemental

**10.** Which protocol is commonly associated with exchanging management information between network devices?

A. SNMP  
B. POP3  
C. FTP  
D. SMTP

**Answer: A. SNMP**
Origin: supplemental

**11.** Which protocol is traditionally associated with remote terminal access over TCP port 23 and transmits information without encryption?

A. SSH  
B. Telnet  
C. HTTPS  
D. SFTP

**Answer: B. Telnet**
Origin: supplemental

**12.** Which protocol is used to distribute, retrieve, and post network news articles?

A. IMAP  
B. NNTP  
C. SNMP  
D. POP3

**Answer: B. NNTP**
Origin: supplemental

## Sniffing Techniques

**13.** Smith, a professional hacker, initiated a network sniffing attack on the switched Ethernet environment of a target organization. He employed an automated tool to flood the switch with a fake physical address until the switch translation table became full. When the switch entered fail-open mode, it started acting as a hub by broadcasting packets. Now, Smith could easily accomplish his goal of network sniffing.
Identify the type of attack performed by Smith in the above scenario.

A. DNS poisoning  
B. MAC flooding  
C. ARP poisoning  
D. DHCP starvation

**Answer: B. MAC flooding**

**14.** Clark, a professional hacker, targeted an organization’s network to steal credentials being shared during active sessions. He collected the physical address of the legitimate users connected to the switch port. Then, Clark started spoofing his physical address with the physical address of a legitimate client and received all the traffic destined for that client.
Which of the following attacks has Clark performed in the above scenario?

A. DNS poisoning  
B. MAC duplicating  
C. DHCP starvation attack  
D. ARP spoofing

**Answer: B. MAC duplicating**

**15.** Which of the following GUI tools helps attackers sniff live network traffic from Ethernet and provides filters for customized data display?

A. OWASP ZAP  
B. Wireshark  
C. hping3  
D. LOIC

**Answer: B. Wireshark**

**16.** Which of the following tool helps an attacker perform an ARP poisoning attack?

A. BetterCAP  
B. Nbtstat  
C. High Orbit Ion Cannon  
D. Wireshark

**Answer: A. BetterCAP**

**17.** An attacker floods a network switch with numerous forged MAC addresses until its MAC address table becomes full. Which attack is being performed?

A. ARP poisoning  
B. MAC flooding  
C. DNS poisoning  
D. DHCP starvation

**Answer: B. MAC flooding**
Origin: supplemental

**18.** Which attack involves an attacker spoofing the MAC address of a legitimate network client to receive traffic intended for that client?

A. MAC duplicating  
B. DNS poisoning  
C. DHCP starvation  
D. IP fragmentation

**Answer: A. MAC duplicating**
Origin: supplemental

**19.** Which attack involves sending numerous DHCP requests using different MAC addresses to exhaust the available IP address pool?

A. MAC flooding  
B. DHCP starvation  
C. ARP spoofing  
D. DNS amplification

**Answer: B. DHCP starvation**
Origin: supplemental

**20.** Which attack involves sending forged ARP messages to associate an attacker's MAC address with another device's IP address?

A. DNS poisoning  
B. ARP spoofing  
C. DHCP starvation  
D. SYN flooding

**Answer: B. ARP spoofing**
Origin: supplemental

**21.** Which attack manipulates DNS information to redirect users from legitimate websites to malicious destinations?

A. MAC flooding  
B. DNS poisoning  
C. DHCP starvation  
D. Session desynchronization

**Answer: B. DNS poisoning**
Origin: supplemental

**22.** Which graphical tool is commonly used to capture, filter, and analyze live network traffic?

A. Wireshark  
B. John the Ripper  
C. hashcat  
D. Ophcrack

**Answer: A. Wireshark**
Origin: supplemental

**23.** Which tool is associated with performing ARP spoofing and network traffic interception during authorized security testing?

A. BetterCAP  
B. L0phtCrack  
C. RainbowCrack  
D. Netcraft

**Answer: A. BetterCAP**
Origin: supplemental

**24.** Which tool is associated with flooding a network switch's MAC address table during an authorized MAC flooding assessment?

A. macof  
B. Ophcrack  
C. OpenVAS  
D. Netcraft

**Answer: A. macof**
Origin: supplemental

## Sniffing Countermeasures

**25.** Which of the following countermeasures helps security teams defend against sniffing attacks?

A. Use a hub instead of a switch  
B. Retrieve MAC addresses directly from OS instead of the NICs  
C. Always broadcast SSIDs  
D. Use static IP addresses and ARP tables

**Answer: D. Use static IP addresses and ARP tables**

**26.** Identify the technique that sends non-broadcast ARP to all the nodes in the network, and the node that runs in promiscuous mode broadcasts a ping message on the network with the local IP address but a different MAC address.

A. ARP spoofing  
B. ARP poisoning  
C. Ping method  
D. ARP method

**Answer: D. ARP method**

**27.** Which security practice helps protect sensitive information from being exposed through packet sniffing?

A. Use unencrypted protocols  
B. Use encrypted communication protocols  
C. Disable network authentication  
D. Use hubs instead of switches

**Answer: B. Use encrypted communication protocols**
Origin: supplemental

**28.** Which network security technique can help prevent unauthorized devices from impersonating legitimate devices through ARP manipulation?

A. Dynamic ARP Inspection  
B. Disabling network encryption  
C. Using default passwords  
D. Disabling network monitoring

**Answer: A. Dynamic ARP Inspection**
Origin: supplemental

**29.** Which method involves sending specially crafted ping requests to identify systems operating in promiscuous mode?

A. DNS method  
B. Ping method  
C. ARP method  
D. TCP method

**Answer: B. Ping method**
Origin: supplemental

**30.** Which sniffer detection technique attempts to identify systems by sending DNS requests and observing unexpected responses?

A. DNS method  
B. Ping method  
C. ARP method  
D. MAC flooding method

**Answer: A. DNS method**
Origin: supplemental

**31.** Which sniffer detection technique sends non-broadcast ARP requests and observes responses from systems operating in promiscuous mode?

A. Ping method  
B. DNS method  
C. ARP method  
D. TCP method

**Answer: C. ARP method**
Origin: supplemental

## DoS and DDoS Attacks

**32.** Williams, a professional hacker, was hired by an organization to damage the reputation of their rival company. Williams spoofed a customer’s rival company’s IP address and initiated sending multiple ICMP ECHO request packets to an IP broadcast network. As a result, all the hosts together started sending responses to the customer’s IP address. These responses were sent to the customer machine, diverting significant traffic toward it and crashing it in the process.
Identify the type of attack performed by Williams in the above scenario.

A. SYN flood attack  
B. Fragmentation attack  
C. Smurf attack  
D. Ping of death attack

**Answer: C. Smurf attack**

**33.** Rachel, a network pen tester, was inspecting her organization’s network and web applications and was testing whether they were vulnerable to service disruption. She utilized a tool that could perform network stress testing and perform a DoS attack by flooding the server with TCP packets to interrupt the normal services.
Which of the following tool was utilized by Rachel in the above scenario?

A. Wireshark  
B. Low Orbit Ion Cannon (LOIC)  
C. Octoparse  
D. Nmap

**Answer: B. Low Orbit Ion Cannon (LOIC)**

**34.** James, a certified hacker, was hired to intrude into an organization’s network to perform malicious activities. James targeted an employee’s system and started sending fraudulent and defective firmware updates. Soon after the employee clicked on one of the updates received, the attacker achieved complete control over the victim’s system and gained access to the organization’s network.
Identify the type of attack performed by James in the above scenario.

A. UDP flood attack  
B. ARP spoofing  
C. Ping of death attack  
D. Permanent denial-of-service attack

**Answer: D. Permanent denial-of-service attack**

**35.** Lopez, a professional hacker, targets his opponent’s system and performs spoofing attacks by using multiple intermediary and secondary machines. He exploited the TCP three-way handshake vulnerability and initiated sending requests to the intermediary hosts, reflecting the attack traffic to the target.
Identify the attack technique employed by Lopez in the above scenario.

A. DRDoS attack  
B. MAC flooding  
C. Peer-to-peer attack  
D. Phlashing

**Answer: A. DRDoS attack**

**36.** Joe, an attacker, was hired to target a company’s server and make its services unavailable to valid users. Joe employed a command-line-oriented tool to initiate a DoS attack on the targeted website’s server by crafting custom ICMP echo request packets.
Which of the following command-line tool helped Joe launch the DoS attack?

A. BeRoot  
B. nbtstat  
C. hping3  
D. L0phtCrack

**Answer: C. hping3**

**37.** What is the primary objective of a Denial-of-Service (DoS) attack?

A. Steal user passwords  
B. Make a system or service unavailable to legitimate users  
C. Encrypt confidential files  
D. Modify website content

**Answer: B. Make a system or service unavailable to legitimate users**
Origin: supplemental

**38.** What distinguishes a Distributed Denial-of-Service (DDoS) attack from a traditional DoS attack?

A. DDoS attacks only target databases  
B. DDoS attacks originate from multiple distributed systems  
C. DDoS attacks require physical access  
D. DDoS attacks only use encrypted traffic

**Answer: B. DDoS attacks originate from multiple distributed systems**
Origin: supplemental

**39.** Which attack floods a target with excessive UDP packets to consume network resources?

A. SYN flood  
B. UDP flood  
C. Smurf attack  
D. Ping of death

**Answer: B. UDP flood**
Origin: supplemental

**40.** Which attack floods a target with excessive ICMP Echo Request packets?

A. ICMP flood  
B. SYN flood  
C. DNS poisoning  
D. MAC flooding

**Answer: A. ICMP flood**
Origin: supplemental

**41.** Which attack involves sending malformed or oversized IP packets that may cause vulnerable systems to crash?

A. Smurf attack  
B. Ping of death  
C. SYN flood  
D. DHCP starvation

**Answer: B. Ping of death**
Origin: supplemental

**42.** An attacker sends ICMP Echo Requests to a broadcast address while spoofing the victim's IP address as the source. The responding hosts direct their replies toward the victim. Which attack is demonstrated?

A. SYN flood  
B. Smurf attack  
C. UDP flood  
D. Fragmentation attack

**Answer: B. Smurf attack**
Origin: supplemental

**43.** Which DoS attack exploits the TCP three-way handshake by sending numerous SYN requests without completing the connection establishment process?

A. SYN flood  
B. ICMP flood  
C. Ping of death  
D. MAC flooding

**Answer: A. SYN flood**
Origin: supplemental

**44.** Which attack involves sending fragmented IP packets designed to exhaust resources or exploit weaknesses in packet reassembly?

A. Fragmentation attack  
B. Password spraying  
C. Replay attack  
D. ARP poisoning

**Answer: A. Fragmentation attack**
Origin: supplemental

**45.** Which type of attack combines multiple attack techniques to overwhelm a target's resources?

A. Multi-vector attack  
B. Passive sniffing  
C. Shoulder surfing  
D. Dictionary attack

**Answer: A. Multi-vector attack**
Origin: supplemental

**46.** Which attack involves using compromised intermediary systems to reflect attack traffic toward a victim?

A. DRDoS attack  
B. MAC duplicating  
C. Session hijacking  
D. Password guessing

**Answer: A. DRDoS attack**
Origin: supplemental

**47.** Which type of attack attempts to permanently damage a target device by sending malicious or defective firmware updates?

A. UDP flood  
B. Permanent Denial-of-Service attack  
C. SYN flood  
D. Smurf attack

**Answer: B. Permanent Denial-of-Service attack**
Origin: supplemental

**48.** Which type of attack uses compromised computers or devices that are controlled as a group to launch coordinated attacks?

A. Botnet-based attack  
B. Shoulder surfing  
C. Password spraying  
D. Replay attack

**Answer: A. Botnet-based attack**
Origin: supplemental

**49.** Which tool is a command-line-oriented utility that can generate custom TCP/IP packets for authorized network testing?

A. hping3  
B. Wireshark  
C. Netcraft  
D. Ophcrack

**Answer: A. hping3**
Origin: supplemental

**50.** Which tool is associated with conducting DoS and DDoS stress-testing activities?

A. LOIC  
B. John the Ripper  
C. OpenVAS  
D. BetterCAP

**Answer: A. LOIC**
Origin: supplemental

## DoS and DDoS Attack Countermeasures

**51.** Which of the following countermeasures helps security teams defend against DoS and DDoS attacks on the network and system?

A. Prevent the use of unnecessary functions such as gets and strcpy  
B. Enable unused and insecure services  
C. Disable TCP SYN cookie protection  
D. Configure the firewall to allow external ICMP traffic access

**Answer: A. Prevent the use of unnecessary functions such as gets and strcpy**

**52.** Which of the following countermeasures helps security professionals defend against DoS/DDoS attacks?

A. Secure remote administration and connectivity testing  
B. Make use of functions such as gets and strcpy  
C. Allow data processed by the attacker from being executed  
D. Allow the transmission of fraudulently addressed packets at the ISP level

**Answer: A. Secure remote administration and connectivity testing**

**53.** Zara, a network administrator, implements defensive strategies in her organization to increase network security. She follows a list of security best practices to prevent DoS/DDoS attacks.
Which of the following practices is not a defensive measure against DoS/DDoS attacks?

A. Update the kernel to the latest release and disable unused and insecure services  
B. Disable TCP SYN cookie protection  
C. Block all inbound packets originating from the service ports to block the traffic from reflection servers  
D. Prevent the return addresses from being overwritten

**Answer: B. Disable TCP SYN cookie protection**

**54.** Which of the following best practices should be followed to thwart DoS/DDoS attacks?

A. Block all inbound packets originating from the service ports  
B. Do not implement cognitive radios in the physical layer  
C. Use functions such as gets and strcpy  
D. Allow return addresses to be overwritten

**Answer: A. Block all inbound packets originating from the service ports**

**55.** Which of the following practices can make a network or system vulnerable to DoS/DDoS attacks?

A. Prevent return addresses from being overwritten  
B. Prevent the use of unnecessary functions such as gets and strcpy  
C. Prevent implementation of cognitive radios in the physical layer  
D. Enable TCP SYN cookie protection

**Answer: C. Prevent implementation of cognitive radios in the physical layer**

**56.** Which security mechanism helps protect a server against TCP SYN flood attacks by validating connection requests?

A. TCP SYN cookies  
B. Disabling firewalls  
C. Unrestricted port forwarding  
D. Disabling connection monitoring

**Answer: A. TCP SYN cookies**
Origin: supplemental

**57.** Which practice helps reduce the risk of reflection-based DDoS attacks originating from an organization's network?

A. Allow IP address spoofing  
B. Implement ingress and egress filtering  
C. Disable packet filtering  
D. Enable unrestricted broadcast traffic

**Answer: B. Implement ingress and egress filtering**
Origin: supplemental

**58.** Which security solution is designed to identify and filter malicious traffic associated with DoS and DDoS attacks?

A. Anti-DDoS protection system  
B. Password manager  
C. File compression software  
D. Disk defragmenter

**Answer: A. Anti-DDoS protection system**
Origin: supplemental

**59.** Which programming practice helps reduce vulnerabilities that may result in buffer overflow and potentially cause denial-of-service conditions?

A. Use unsafe functions without validation  
B. Validate input and use memory-safe programming practices  
C. Disable input validation  
D. Allow unrestricted memory access

**Answer: B. Validate input and use memory-safe programming practices**
Origin: supplemental

**60.** Which security measure helps protect systems against unnecessary network-based attack opportunities?

A. Enable every available network service  
B. Disable unused and insecure services  
C. Allow unrestricted incoming connections  
D. Remove firewall configurations

**Answer: B. Disable unused and insecure services**
Origin: supplemental

**61.** Which approach helps identify abnormal traffic patterns that may indicate an ongoing DDoS attack?

A. Network traffic monitoring  
B. Disabling network logs  
C. Removing intrusion detection systems  
D. Allowing all traffic without inspection

**Answer: A. Network traffic monitoring**
Origin: supplemental

## Session Hijacking Attacks

**62.** Jack, a professional hacker, has targeted a website that uses linear algorithms to create shorter session IDs for logged-in users. Jack created a forged valid session ID and logged in to other accounts by studying the sequential pattern.
Which of the following weaknesses has Jack exploited in the above scenario to hijack session IDs?

A. Indefinite session timeout  
B. Weak session ID generation  
C. Absence of account lockout for invalid session IDs  
D. Insecure handling of session IDs

**Answer: B. Weak session ID generation**

**63.** James, a professional hacker, performed a session hijacking attack against a victim connected to the same network. James captured the TCP sequence and acknowledgment numbers of the victim to craft his own packets. He then interrupted the connection between the server and the victim and injected the crafted packets into the server as a legitimate user.
Given below are different steps followed by James when performing session hijacking:
1. Session desynchronization
2. Monitor
3. Session ID prediction
4. Sniff
5. Command injection
Identify the correct sequence of steps involved in session hijacking.

A. 4 -> 2 -> 1 -> 3 -> 5  
B. 4 -> 2 -> 3 -> 5 -> 1  
C. 3 -> 2 -> 1 -> 4 -> 5  
D. 3 -> 5 -> 2 -> 4 -> 1

**Answer: A. 4 -> 2 -> 1 -> 3 -> 5**

**64.** In which of the following techniques does an attacker predict the sequence numbers that a victim host sends to create a connection that appears to originate from the host and then hijacks the communication?

A. IP spoofing  
B. Blind hijacking  
C. UDP flood attack  
D. DNS poisoning

**Answer: B. Blind hijacking**

**65.** In which of the following session hijacking phases does an attacker break the connection to the victim’s machine by knowing the next sequence number (NSN)?

A. Command injection  
B. Monitor  
C. Session ID prediction  
D. Session desynchronization

**Answer: D. Session desynchronization**

**66.** What is session hijacking?

A. Taking control of an existing authenticated communication session  
B. Encrypting network communication  
C. Creating a new database  
D. Blocking DNS requests

**Answer: A. Taking control of an existing authenticated communication session**
Origin: supplemental

**67.** Which session hijacking weakness occurs when session identifiers are generated using predictable patterns?

A. Indefinite session timeout  
B. Weak session ID generation  
C. Secure cookie handling  
D. Strong encryption

**Answer: B. Weak session ID generation**
Origin: supplemental

**68.** Which session hijacking technique involves predicting TCP sequence numbers to inject packets into an existing communication session?

A. Blind hijacking  
B. DNS poisoning  
C. DHCP starvation  
D. MAC flooding

**Answer: A. Blind hijacking**
Origin: supplemental

**69.** Which phase of session hijacking involves observing network communications to identify potential targets and session information?

A. Command injection  
B. Monitoring  
C. Session desynchronization  
D. Session termination

**Answer: B. Monitoring**
Origin: supplemental

**70.** Which phase of session hijacking involves disrupting the synchronization between the legitimate client and server?

A. Session desynchronization  
B. Packet filtering  
C. Authentication  
D. Session termination

**Answer: A. Session desynchronization**
Origin: supplemental

**71.** Which information is commonly targeted by attackers attempting to hijack authenticated web sessions?

A. Session cookies  
B. Monitor resolution  
C. File extensions  
D. Printer settings

**Answer: A. Session cookies**
Origin: supplemental

**72.** Which security weakness occurs when session identifiers are transmitted through URLs or query strings?

A. Session identifier exposure  
B. Strong session encryption  
C. Secure cookie configuration  
D. Multi-factor authentication

**Answer: A. Session identifier exposure**
Origin: supplemental

**73.** Which tool can be used to inspect and test web application sessions during authorized security assessments?

A. OWASP ZAP  
B. Ophcrack  
C. RainbowCrack  
D. L0phtCrack

**Answer: A. OWASP ZAP**
Origin: supplemental

## Session Hijacking Attack Countermeasures

**74.** David, a network administrator, was assigned to analyze the network for signatures of a session hijacking attack on an organization. David captured all the network traffic using packet sniffing tools and used various filters to find any repeated ARP update packets.
Which of the following methods has David employed in the above scenario to detect session hijacking attacks?

A. Intrusion prevention system  
B. Manual method  
C. Automatic method  
D. Intrusion detection system

**Answer: B. Manual method**

**75.** Which of the following countermeasures should be followed to defend against session hijacking?

A. Use HPKP to allow users to authenticate web servers  
B. Disable browsers to verify website authenticity  
C. Allow the cross-site scripts known as CSRF from the client side  
D. Enable compression mechanisms of HTTP requests

**Answer: A. Use HPKP to allow users to authenticate web servers**

**76.** Which of the following guidelines should be followed to eliminate the risk of session hijacking?

A. Use hubs rather than switches  
B. Include the session ID in the URL or query string  
C. Never protect authentication cookies with SSL  
D. Implement timeout() to destroy sessions when expired

**Answer: D. Implement timeout() to destroy sessions when expired**

**77.** Which of the following guidelines should be implemented to protect connections against session hijacking?

A. Pass authentication cookies over HTTP connections  
B. Include the session ID in the URL or query string  
C. Use the same usernames and passwords for different accounts  
D. Use strings or long random numbers as session keys

**Answer: D. Use strings or long random numbers as session keys**

**78.** Which security practice helps reduce the risk of session hijacking by preventing attackers from easily predicting session identifiers?

A. Use sequential session IDs  
B. Use long, unpredictable random session identifiers  
C. Reuse session identifiers  
D. Include session IDs in public URLs

**Answer: B. Use long, unpredictable random session identifiers**
Origin: supplemental

**79.** Which cookie attribute instructs browsers to send a cookie only through secure HTTPS connections?

A. HttpOnly  
B. Secure  
C. SameSite  
D. Domain

**Answer: B. Secure**
Origin: supplemental

**80.** Which cookie attribute helps prevent client-side scripts from accessing session cookies?

A. Secure  
B. HttpOnly  
C. Path  
D. Expires

**Answer: B. HttpOnly**
Origin: supplemental

**81.** Which cookie attribute helps restrict cross-site cookie transmission and reduce certain cross-site request risks?

A. SameSite  
B. Domain  
C. Expires  
D. Max-Age

**Answer: A. SameSite**
Origin: supplemental

**82.** Which practice helps prevent attackers from reusing expired or abandoned authenticated sessions?

A. Use indefinite session durations  
B. Implement automatic session expiration and timeout  
C. Reuse old session identifiers  
D. Disable session termination

**Answer: B. Implement automatic session expiration and timeout**
Origin: supplemental

**83.** Which security practice should be implemented after a user successfully authenticates to prevent session fixation?

A. Keep the original session identifier  
B. Regenerate the session identifier  
C. Include the session identifier in the URL  
D. Disable session management

**Answer: B. Regenerate the session identifier**
Origin: supplemental

**84.** Which method can administrators use to manually investigate suspicious network activity that may indicate session hijacking?

A. Packet capture and traffic analysis  
B. Disk defragmentation  
C. File compression  
D. Password length measurement

**Answer: A. Packet capture and traffic analysis**
Origin: supplemental

**85.** Which practice helps protect an authenticated session from interception over an unsecured network?

A. Transmit authentication cookies over HTTP  
B. Use HTTPS with properly configured TLS  
C. Disable encryption  
D. Share authentication cookies publicly

**Answer: B. Use HTTPS with properly configured TLS**
Origin: supplemental
