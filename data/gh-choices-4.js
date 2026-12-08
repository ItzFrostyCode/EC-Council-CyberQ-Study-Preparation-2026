/* Wrong choices written for the GitHub bank, one line per question: number|choice|choice|choice */
window.GH_CHOICES = (window.GH_CHOICES || '') + String.raw`
684|Host-based assessment|Database assessment|External assessment
685|Netstat|Tracert|ARP
687|Agent-based scanner|Proxy scanner|Cluster scanner
688|The attacker forges a reply from the DNS resolver.|The attacker uses TCP to poison the DNS resolver.|The attacker queries a nameserver using the DNS resolver's address.
689|TCP/UDP port scanning|Firewall detection|OS detection
690|Dynamic Port Address Translation|Dynamic Network Address Translation|Overloading Port Address Translation
691|To defend against social engineering attacks|To defend against wireless attacks|To defend against jailbreaking
692|Decoy scanning|Source routing|Packet fragmentation
693|Use of command-line interface|Data staging|Use of DNS tunneling
694|White-hat hacking program|Ethical hacking program|Vulnerability hunting program
695|domain.txt|Document root|index.html
696|The client is configured for the wrong channel|The WAP is not broadcasting its SSID|The client cannot see the SSID of the wireless network
697|Piggybacking|Tailgating|Eavesdropping
698|Delete the wireless network|Remove all passwords|Lock all users
699|nessus|ethereal GUI|Jack the ripper
700|SYN-ACK|RST|FIN
701|msfvenom -p windows/meterpreter/reverse_tcp RHOST=10.10.10.30 LPORT=4444 -f c|msfvenom -p windows/meterpreter/reverse_tcp RHOST=10.10.10.30 LPORT=4444 -f exe > shell.exe|msfvenom -p windows/meterpreter/reverse_tcp LHOST=10.10.10.30 LPORT=4444 -f c
703|SQL injection vulnerability|Cross-site request forgery vulnerability|Web site defacement vulnerability
704|Rootkit|Trojan|Adware
705|SOAPAction spoofing|XML flooding|Soap array attack
706|file:|inurl:|ext_only:
707|Camellia|CAST-128|TEA
708|Spear-phishing|Phishing|Spimming
709|SMiShing|Bypass SSL pinning|Phishing
711|Use Alternate Data Streams to hide the outgoing packets from this server.|Install and use Telnet to encrypt all outgoing traffic from this server.|Use HTTP so that all traffic can be routed through a browser.
712|SQL injection|CSRF|XSS
713|Banking Trojans|Ransomware Trojans|Turtle Trojans
714|DMZ|SMB signing|Switch network
715|Blind hijacking|UDP hijacking|Forbidden attack
716|Infoga|NCollector Studio|WebCopier Pro
717|White hat|Black hat|Red hat
718|Man-in-the-cloud (MITC) attack|Cloud cryptojacking|Cloud hopper attack
719|All uppercase character passwords|Passwords longer than six characters from a dictionary|Lockout accounts under brute force password cracking attempts
720|He needs to add the command ip address just before the IP address|He needs to change the address to 192.168.1.0 with the same mask|The network must be down and the nmap command and IP address are correct
721|PEM|PPP|SET
723|File-extension virus|Macro virus|Boot sector virus
724|Heuristic Analysis|Integrity checking|Scanning
725|MITM attack|Password attack|Birthday attack
726|Ethereal with Winpcap|Airsnort with Airpcap|Wireshark with Winpcap
727|WPA2-Personal|WPA2-Enterprise|WEP
728|WebSploit Framework|Browser Exploitation Framework|SpeedPhish Framework
729|WSDL|WS-Policy|WS-Work Processes
730|PCI DSS|FISMA|HIPAA
731|https://www.alexa.com|https://www.baidu.com|https://www.wolframalpha.com
732|Criminal|International|Common
733|Exclamation mark (!)|Underscore (_)|Tilde (~)
734|Gobbler|DerpNSpoof Lite|Wireshark
735|The nmap syntax is wrong.|The outgoing TCP/IP fingerprinting is blocked by the host firewall.|This is a common behavior for a corrupted nmap application.
736|Frequency/voltage tampering|Optical fault injection|Temperature attack
738|Trojan|Virus|Spyware
739|Flooding the web server with requests to perform a DoS attack|Downloading all the contents of the web page locally for further examination|Using wget to perform a content enumeration of the web server
740|Remote Desktop Protocol (RDP)|Border Gateway Protocol (BGP)|Network File System (NFS)
741|CxSAST|Wireshark|Nikto
742|Presentation tier|Application tier|Data tier
743|Nmap|Wireshark|Maltego
744|CRLF injection|LDAP injection|Server-side template injection
745|Kube-controller-manager|Kube-apiserver|Etcd cluster
746|HIPAA|SOX|FISMA
748|DNS|Whois|Geolocation
749|Exchanges data between web services|Allows for any programming model|Based on XML
750|Tethered jailbreaking|Semi-tethered jailbreaking|Semi-untethered jailbreaking
751|administration.config|idq.dll|httpd.conf
752|FTP|HTTPS|IP
753|Switch then acts as a router and forwards packets by IP address|Switch then stops forwarding all packets until it is reset|Switch then drops frames only from the attacker's port
754|Keyed hashing|Key stretching|Account lockout
755|Metamorphic Virus|Stealth Virus|Armored Virus
756|Fred can send an IP packet with the SYN bit set and the source address of his computer.|Fred can send an IP packet with the RST bit set and the source address of the switch.|Fred cannot do this because switches do not read IP packets.
757|Black-box|White-box|Announced
758|You try every word of a dictionary file until you discover the password|You compare the password hash against a precomputed table of hashes|You try to guess the password using personal information about the user
759|openssl s_client -site www.website.com:443|openssl_client -site www.website.com:443|openssl_client -connect www.website.com:443
760|DHCP Sniffing|MAC Flooding|DNS Zone Transfer
761|Authorization, Authentication and Auditing record|Address prefix record|Address database record
762|Web server misconfiguration|Web cache poisoning attack|Website defacement
763|list server=192.168.10.2 type=all|is-d abccorp.local.axfr|lserver 192.168.10.2 -t all
764|White Hats|Cyber Terrorists|Gray Hats
766|WPA2-Personal|WPA3-Personal|WPA2-Enterprise
767|Time Keeper Daemon|PPP|SNMP
768|Reset the victim's connection|Take over the session immediately by sending data|Stop sniffing and restart the target server
769|0x60|0x80|0x70
770|tshark -r 'net 192.168.8.0/24'|sudo tshark -i 192.168.8.0/24 -w capture|sudo tshark -z 'host 192.168.8.0'
772|Key reinstallation attack|Cross-site request forgery|AP misconfiguration
773|Password reuse|Reverse engineering|Insider threat
774|Block the connection to the suspicious IP Address from the firewall|Migrate the connection to the backup email server|Leave it as it is and contact the incident response team right away
775|A hacker tries to decipher a password by using a system that subsequently crashes the network|A hacker takes over a user's session and reads their confidential data|A hacker uses every character, word, or letter to guess a password
777|Vulnerability Scanning|Security Policy Implementation|Designing Network Security
779|FedRAMP|HIPAA|PCI DSS
781|Containers may fulfill disk space of the host.|A compromised container may cause a CPU starvation of the host.|Containers are attached to the same virtual network.
784|Keylogger|Scanner|Trojan
785|Cross-Site Scripting|Clickjacking|Web form input validation
786|SQL Injection|LDAP Injection|Cross-Site Request Forgery
787|r|P|sP
788|SOA|Biometrics|Single sign on
789|Boot sector virus|Polymorphic virus|Multipart virus
790|Hacking Active Directory|Shoulder-Surfing|Port Scanning
791|The computer is not using a private IP address.|The gateway and the computer are not on the same network.|The computer is using an invalid IP address.
792|113|69|161
793|The lack of a company policy would let employees use the Internet freely.|All of the employees would stop normal work activities.|The IT department would not have enough staff to review the logs.
794|Snort|Nmap|Wireshark
795|The security breach was a false positive.|The attacker altered or erased events from the logs.|Proper chain of custody was not observed while collecting the logs.
796|nslookup -fullrecursive update.antivirus.com|dnsnooping -rt update.antivirus.com|nslookup -recursive update.antivirus.com
797|Spyware|Port Knocking|Subnetting
798|File Permissions|Usernames|Firewall Rulesets
799|hping2 host.domain.com|hping2 --set-ICMP host.domain.com|hping2 -i host.domain.com
800|Application is SSH and 10.240.250.23 is the server and 10.249.253.15 is the client.|Application is FTP and 10.240.250.23 is the client and 10.249.253.15 is the server.|Application is FTP and 10.240.250.23 is the server and 10.249.253.15 is the client.
802|An intruder creates malware to be used as a malicious attachment to an email.|An intruder's malware is triggered when a target opens a malicious email attachment.|An intruder's malware is installed on a target's machine.
803|file|inurl|ext_only
804|Lacework|Wapiti|NeuVector
805|Cross-Site Scripting|SQL injection|Browser hacking
806|btlejack -c any|btlejack -d /dev/ttyACM0 -d /dev/ttyACM2 -s|btlejack -f 0x129f3244 -j
807|.rss|.cms|.html
808|Key escrow|Public key infrastructure|Key reinstallation
809|Zero trust security model|Transport Layer Security (TLS)|Secure Socket Layer (SSL)
810|The firewall itself is blocking ports 21 through 23 and a service is listening on port 23|The lack of response from ports 21 and 22 indicates that those services are not running|The scan on port 23 was able to make a connection to the destination host
812|Desynchronization|Session splicing|Urgency flag
813|Strategic threat intelligence|Tactical threat intelligence|Technical threat intelligence
815|Cannot deal with encrypted network traffic|Produces less false positives|Requires vendor updates for a new threat
818|War chalking|War dialing|War walking
819|When an attacker uses a brute-force attack to crack a web-server password|When an attacker implements a vulnerability scanner to identify weaknesses|When an attacker gathers system-level data, including account details and server names
820|wpscan|wesside-ng|airdecap-ng
821|Brute-force attack|Man-in-the-middle attack|Session hijacking
823|Cross-site scripting|Whois database query|Cross-site request forgery
824|Kerberos|DIAMETER only for mobile LTE|DNS
825|PY|PU|PA
829|"Zero-day" exploits are the weakest link in the security chain|Polymorphic viruses are the weakest link in the security chain|"Open-source" software is the weakest link in the security chain
830|It creates a Buffer Overflow|It provides an undocumented opening in a program|It encrypts files and demands a ransom
831|110|445|464
832|A backdoor placed into a cryptographic algorithm by its creator.|Forcing the targeted keystream through a hardware-accelerated device.|A DoS attack that cuts the cable carrying the encrypted traffic.
833|Hash value|Private key|Digital signature
834|Confidentiality|Integrity|Authentication
835|Confidentiality and availability|Authentication and availability|Integrity and ease of computation
837|Gateway Interface Network Application|GUI Installed Network Application CLASS|Global Internet National Authority
838|Relational, Hierarchical|Strict, Abstract|Simple, Complex
839|Online Attack|Brute Force Attack against every possible character|Dictionary Attack with unmodified words
840|Matt's computer was infected with a keylogger.|Matt's friend's account was used to send him a dictionary attack.|Matt's Wi-Fi network was cloned with an evil twin.
841|White hat|Black hat|Red hat
842|Cloud cryptojacking|Man-in-the-cloud (MITC) attack|Cloudborne attack
843|Pegasus Wings|ZitMo|DroidSheep
844|Brute-force attack|Rainbow table attack|Known-plaintext attack
845|SSL|S/MIME|PuTTY
846|SIM card attack|Man-in-the-disk attack|aLTEr attack
847|sS|sF|sT
848|Active assessment|Credentialed assessment|External assessment
849|Infoga|WebCopier Pro|NCollector Studio
850|Man-in-the-cloud (MITC) attack|Cloud cryptojacking|Cloud hopper attack
851|Key whitening|Key renewal|Key schedule
852|CRLF injection|LDAP injection|Server-side template injection
855|WS-Policy|WS-BPEL|WS-ReliableMessaging
856|ARIN|APNIC|LACNIC
857|Performing content enumeration with a brute-force character mask and no wordlist|Skipping SSL certificate verification during the enumeration|Using virtual host mode against the server's IP address
858|CxSAST|Wireshark|Nikto
859|Weaponization|Exploitation|Installation
861|Frequency/voltage tampering|Optical fault injection|Temperature attack
862|Strategic threat intelligence|Tactical threat intelligence|Operational threat intelligence
863|Code injections|Improper use of CORS|No CSRF validation
864|Memory Corruption|Credential Management|Code Injection
865|Denial-of-service of a web server by SYN flooding|Port scanning of the local host|Brute forcing the password of a local service
866|Reconnaissance attack|HMI-based attack|SMishing attack
867|Kube-controller-manager|Kube-apiserver|Etcd cluster
868|Zero trust security model|Transport Layer Security (TLS)|Public key infrastructure with a single CA
869|Detecting the presence of Fake AP honeypots|Detecting the presence of Sebek-based honeypots|Detecting the presence of VMware honeypots
870|Weak password requirements|Improper authentication logging|Insecure session expiration
871|She can scan the network with Nmap to find open ports on the gateway.|She should check her DNS cache for expired records.|She cannot identify such an attack and can only protect herself with a VPN.
872|btlejack -c any|btlejack -d /dev/ttyACM0 -d /dev/ttyACM2 -s|btlejack -f 0x129f3244 -j
873|Saleae Logic Analyzer|N-Stalker Defender Lite|Wireshark
874|ARP spoofing attack|VLAN hopping attack|DNS poisoning attack
875|SLF4J|Logback|Apache Commons Logging
876|Virtual machine|Serverless computing|Zero trust network
878|Preparation|Eradication|Incident recording and assignment
879|App sandboxing|Jailbreaking|Data obfuscation
880|Vulnerability assessment|Covering tracks|Maintaining access
881|Rootkit|Trojan|Adware
882|Reconnaissance|Delivery|Exploitation
883|Google advanced search|Meta search engines|Video search engines
884|Skimming|Wardriving|Pretexting
885|SMiShing|Bypass SSL pinning|SIM card attack
886|PaaS|SaaS|FaaS
887|John the Ripper|Hashcat|THC-Hydra
889|User-mode rootkit|Library-level rootkit|Hypervisor-level rootkit
890|Omnidirectional antenna|Parabolic grid antenna|Dipole antenna
891|Serverless computing|Demilitarized zone|Container technology
892|PCI DSS|SOX|ISO 2002
893|DHCP spoofing|DoS attack|ARP cache poisoning
894|Frequency-Hopping Spread Spectrum (FHSS)|Direct-Sequence Spread Spectrum (DSSS)|Complementary Code Keying (CCK)
895|Control Frames|Data Frames|Extension Frames
896|Channels 1, 5, and 9|Channels 2, 7, and 12|Channels 3, 8, and 11
897|Service Set Identifier (SSID)|Capability Information Field|Traffic Indication Map (TIM)
899|Use of a 256-bit AES key that is shared across all stations in plaintext.|Reliance on SHA-1 hashing of the passphrase without any salt.|A four-way handshake that allows the nonce to be reinstalled.
900|PEAP-MSCHAPv2 (Protected EAP)|EAP-TTLS (Tunneled TLS)|EAP-FAST (Flexible Authentication via Secure Tunneling)
901|Temporal Key Integrity Protocol (TKIP) using RC4|Galois/Counter Mode Protocol (GCMP-256) using AES|Wired Equivalent Privacy (WEP) using RC4 with CRC-32
902|Rogue DHCP Attack|MAC Flooding Attack|Jamming Attack
903|Fake Authentication Flood Attack (aireplay-ng --fakeauth)|ARP Request Replay Attack (aireplay-ng --arpreplay)|ChopChop Attack (aireplay-ng --chopchop)
904|PMKID Dictionary Attack|Evil Twin Attack|WPS Pixie Dust Attack
905|KRACK Vulnerability|Kr00k Vulnerability|FragAttacks Vulnerability
906|Evil Maid Attack|War Chalking Attack|PMKID Attack
908|Bluejacking|Bluesnarfing|BluePrinting
909|Logical Link Control and Adaptation Protocol (L2CAP)|Host Controller Interface (HCI)|Radio Frequency Communication (RFCOMM)
910|RFID Cloning of a Static UID|NFC Data Corruption Attack|RFID Jamming Attack
911|airodump-ng|aireplay-ng|airbase-ng
912|Intel AX200 internal laptop card|Raspberry Pi Zero onboard Wi-Fi chip|Ubertooth One USB radio
913|IEEE 802.11e (Quality of Service - QoS)|IEEE 802.11r (Fast BSS Transition)|IEEE 802.11k (Radio Resource Measurement)
914|init-service|SurfaceFlinger|System Server
915|Baseband Processor|Neural Engine|Motion Coprocessor
916|classes.dex|resources.arsc|build.gradle
919|Heap overflow in the Safari JavaScript engine|SQL injection flaw in the iMessage database|Weak signature check in the App Store installer
922|Voice Phishing (Vishing)|Email Spear Phishing|QR Code Phishing (Quishing)
923|SS7 Interception|SIM Cloning with a card reader over Bluetooth|IMSI Catching
924|Clickjacking through a malicious website iframe|Intent Sniffing Attack|APK Repackaging Attack
925|FinFisher Desktop Spyware|Agent Smith Adware|Zeus Banking Trojan
926|M3: Insecure Communication|M4: Insecure Authentication|M7: Poor Code Quality
927|jadx (jadx -d out app.apk)|adb (adb pull app.apk)|zipalign (zipalign -v 4 app.apk)
928|apktool (Smali only)|Ghidra Server|Frida
929|HTTP Strict Transport Security|Code Obfuscation|Root Detection
`;
