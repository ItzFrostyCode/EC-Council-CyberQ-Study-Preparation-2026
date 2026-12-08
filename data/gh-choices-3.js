/* Wrong choices written for the GitHub bank, one line per question: number|choice|choice|choice */
window.GH_CHOICES = (window.GH_CHOICES || '') + String.raw`
458|Private Cloud|Community Cloud|Multi-Tenant Public Cloud
459|Kube-Scheduler API|etcd Client API|Kube-Proxy API
460|Wireshark|Pacu|Nikto
461|Requiring multi-factor authentication for every developer login|Rotating developer access keys every 30 days|Attaching read-only policies to developer groups
462|Denial of Service / Resource Exhaustion|Insecure Interfaces / Weak API Design|Data Loss / Missing Backups
463|kubelet|kube-proxy|CoreDNS
464|Amazon Web Services|Google Cloud Platform|Alibaba Cloud
465|Infrastructure as a Service (IaaS) / Virtual Machines|Container as a Service (CaaS) / Orchestration|Software as a Service (SaaS) / Hosted Apps
466|Amazon CloudWatch Alarms|AWS Config Rules|Amazon GuardDuty
467|Data Encryption in Transit (TLS / HTTPS)|Client-Side Encryption with Customer-Held Keys|Data Masking (Tokenization)
468|Pacu|MicroBurst|S3Scanner
469|Assigning the owner role only to the project administrator|Enabling uniform bucket-level access for one service account|Setting a retention policy on the bucket
470|Cloud Access Security Broker (CASB)|Cloud Workload Protection Platform (CWPP)|Security Information and Event Management (SIEM)
471|Security Group|Internet Gateway|Route Table
472|Pacu|MicroBurst|kube-hunter
473|Public Cloud|Private Cloud|Hybrid Cloud
474|Running containers with the --privileged flag|Mounting the Docker socket as read-only|Using host networking mode (--network host)
476|Static RSA key exchange with a longer 4096-bit server key|Certificate Pinning enforced by the web browser|HTTP Strict Transport Security with preloading
477|Brute-Force Preimage Attack (Exhaustive Search)|Length Extension Attack (Appending Data to a Digest)|Rainbow Table Attack (Precomputed Chains)
479|Snow|OpenPuff Viewer|VeraCrypt
480|Message Confidentiality and Traffic Anonymity|Non-Repudiation through Public-Key Signatures|Service Availability and Replay Prevention
481|Certificate Revocation List (CRL)|Certificate Signing Request (CSR)|Certificate Transparency (CT)
482|Diffie-Hellman (DH)|Digital Signature Algorithm (DSA)|ElGamal
483|Birthday Attack|Chosen-Prefix Collision Attack|Meet-in-the-Middle Attack
484|AES-ECB (Electronic Codebook)|AES-CBC (Cipher Block Chaining)|AES-CTR (Counter Mode)
485|Trusted Platform Module (TPM)|Smart Card Reader|Self-Encrypting Drive (SED)
486|Hashing secret.doc with SHA-256 and storing only the digest|Signing secret.doc with an RSA private key|Encrypting secret.doc with a public key using RSA-OAEP
487|BitLocker|FileVault|GnuPG
489|Cryptography|Digital Watermarking|Obfuscation
490|Registration Database (RD)|Validation Authority (VA)|Key Distribution Center (KDC)
491|Discrete Logarithm Problem (Difficulty of computing exponents in a finite field)|Elliptic Curve Discrete Logarithm Problem (Point multiplication on a curve)|Subset Sum Problem (Difficulty of finding a set that adds to a given total)
492|Birthday Attack; defended against using longer hash digests and salting|Padding Oracle Attack; defended against using authenticated encryption|Brute-Force Attack; defended against using account lockout and long keys
493|56, 112, and 168 bits|64, 128, and 256 bits|128, 256, and 512 bits
494|X.500|PKCS#7|LDAPv3
495|Burp Decoder Pro|Hashcat|GnuPG
496|Ciphertext-Only Attack (COA)|Chosen-Ciphertext Attack (CCA)|Chosen-Key Attack
498|Quantum Key Distribution (QKD) over optical fiber|Homomorphic Encryption|Lightweight Cryptography
499|RSA Digital Signature Algorithm|AES Key Wrap|HMAC Key Derivation
500|Steganography|Digital Signature|File Hashing
501|Direct Prompt Injection|Training Data Poisoning|Model Denial of Service
502|Model Inversion Attack|Membership Inference Attack|Data Poisoning Attack
503|LLM01: Prompt Injection|LLM02: Sensitive Information Disclosure|LLM09: Misinformation
504|Adversarial Evasion Attack at inference time|Model Extraction Attack|Membership Inference Attack
505|Trivy|Nikto|Nuclei Lite
506|Adversarial Robustness Toolbox (ART)|MicroBurst|Semantic Kernel
507|Training Data Poisoning Attack|Model Extraction Attack|Membership Inference Attack
508|Faster model training by distributing data across several GPUs|Encryption of model weights while they are stored on disk|Automatic retraining of the model whenever a user complains
509|Data Augmentation|Federated Averaging|Model Pruning
510|Model Extraction Attack|Data Poisoning Attack|Evasion Attack
511|Garak|PyRIT|NeMo Guardrails
512|Indirect Prompt Injection|Training Data Poisoning|Model Theft
513|Output Token Limits|Automatic Retry Logic|Temperature Reduction
514|Relational Log Database (e.g., MySQL, PostgreSQL)|Key-Value Session Cache (e.g., Redis sessions)|Tokenizer Vocabulary File
515|LLM04: Data and Model Poisoning|LLM08: Vector and Embedding Weaknesses|LLM10: Unbounded Consumption
516|Single-LLM Chain-of-Thought Pattern|Model Ensemble Voting Pattern|Retrieval-Augmented Generation Pattern
517|LLM01: Prompt Injection|LLM06: Excessive Agency|LLM09: Misinformation
518|Model Quantization & Pruning|Output Watermarking|Data Normalization of Labels
520|Checking the number of downloads shown on the model page|Reading the model card description before use|Converting the weights to a smaller precision format
521|LLM09: Overreliance / Misinformation|LLM10: Unbounded Consumption / Model Denial of Service|LLM04: Data Poisoning / Backdoors
522|Direct Prompt Injection combined with Model Denial of Service|Training Data Poisoning combined with Model Theft|Cross-Site Request Forgery combined with Session Fixation
523|Federated Learning|Transfer Learning|Differential Privacy
524|Differential Privacy|Model Quantization|Data Tokenization
526|Eavesdropping|Shoulder surfing|Dumpster diving
527|Maltego Teeth|Hootenanny Scanner|HTTrack
528|Firewall|Intrusion detection system|Encryption
529|POODLE attack|Padding oracle attack|Heartbleed attack
530|Netcraft|Zoominfo|Mention
531|Cross-site scripting|SQL injection|Denial of service
533|<00>|<20>|<1B>
535|VoIP footprinting|VPN footprinting|Website footprinting
536|It is faster than symmetric cryptography for encrypting large amounts of data.|It removes the need for any digital certificate on the server.|It lets both parties communicate without exchanging any key at all.
537|Reverse social engineering|Shoulder surfing|Dumpster diving
538|wget https://site.com | cut -d "http"|grep -a "href" https://site.com | sort -u|curl -I https://site.com | grep "Server"
540|True|Only when the hash is salted|Only when the hash is MD5
541|The CFO can send the file twice and let the accountant compare the sizes|The CFO can compress the document before sending it to the accountant|The CFO can mark the document as read-only in the file properties
542|host -t ns hackeddomain.com|host -t soa hackeddomain.com|host -t mx hackeddomain.com
543|Error-based SQL injection|Boolean-based blind SQL injection|Time-based blind SQL injection
544|Application|Transport|Session
545|Output the results in grepable format to a file|Output the results in truncated normal format to the screen|Run an Xmas scan and ignore filtered ports
546|The switches will shut down all ports and stop forwarding traffic.|The switches will reboot and restore the default configuration.|The switches will route traffic only to the attacker's VLAN.
547|Slowloris|PLCinject|PyLoris
548|DNS rebinding attack|Clickjacking attack|MarioNet attack
549|Zero-day exploit kit|Phishing malware|Logic bomb
551|DHCP spoofing|DoS attack|ARP cache poisoning
552|Session replay attack|Session fixation attack|CRIME attack
553|Desynchronization|Session splicing|Urgency flag
554|select * from Users where UserName = 'attack' ' or 1=1 -- and UserPassword = '123456'|select * from Users where UserName = 'attack or 1=1 -- and UserPassword = '123456'|select * from Users where UserName = 'attack' or 1=1 and UserPassword = '123456'
555|RCPT|CHK|EXPN
556|Use his own public key to encrypt the message.|Use his own private key to encrypt the message.|Use Marie's private key to encrypt the message.
557|3.0-6.9|4.0-6.0|3.9-6.9
558|RPC and he should disable it.|SNMP and he should change it to SNMP v2c.|RADIUS and he should change it to TACACS+.
559|PCI DSS|ITIL|ISO 2002
560|Reconnaissance|Maintaining access|Scanning
561|Retain all unused modules and application extensions.|Run all web server processes with the administrator account.|Allow anonymous write access to the web content folders.
562|SIM card attack|Clickjacking|SMiShing attack
563|POODLE attack|Padding oracle attack|Heartbleed attack
564|DuckDuckGo|AOL|Baidu
565|The -g flag|The -A flag|The -f flag
566|Passive assessment|Host-based assessment|Internal assessment
567|FedRAMP|PCI DSS|HIPAA
568|Rogue DHCP server attack|VLAN hopping|STP attack
569|Blowfish encryption algorithm|RC4 encryption algorithm|IDEA encryption algorithm
570|UDP flood attack|Peer-to-peer attack|Ping-of-death attack
571|nmap -Pn -sT -p 102 --script s7-info < Target IP >|nmap -Pn -sT -p 46824 < Target IP >|nmap -Pn -sT --scan-delay 1s -p 502 < Target IP >
572|Reconnaissance attack|Cryptanalysis attack|Side-channel attack
573|Vulnerability assessment|Covering tracks|Maintaining access
574|Use the built-in Windows Update tool|Check MITRE.org for the latest list of CVE findings|Create a disk image of a clean Windows installation
575|SOAP API|REST API polling|Web shells
576|Skimming|Wardriving|Pretexting
577|.xsession-log|.profile|.bashrc
578|Legitimate applications|Script-based injection|Registry manipulation
579|Verification|Risk assessment|Monitoring
580|Cloud cryptojacking|Man-in-the-cloud (MITC) attack|Cloudborne attack
581|This code is a defacement that only changes how the page looks.|The code redirects the user to another site without reading any data.|The code is a virus that attempts to gather the users' passwords from disk.
582|Union-based and error-based|Out-of-band and boolean-based|Time-based and union-based
583|MQTT|LPWAN|NB-IoT
584|Serverless computing|Demilitarized zone|Container technology
585|Session splicing attack|Phlashing|Desynchronization attack
586|Tier-1: Developer machines|Tier-3: Registries|Tier-4: Orchestrators
587|Case variation|Null byte|Char encoding
588|In-band SQLi|Union-based SQLi|Time-based blind SQLi
589|Evil twin|Chop chop attack|Wardriving
590|The service is SMTP, and you must change it to SMIME.|The service is NTP, and you must change it from UDP to TCP.|The service is LDAP, and you must change it to 3389, which is RDP.
591|Disable TCP SYN cookie protection|Allow the transmission of all types of addressed packets at the ISP level|Allow the usage of functions such as gets and strcpy
592|You can scan the network with Nmap to find open ports on the gateway.|You should check your DNS cache for expired records.|You cannot identify such an attack and must use a VPN to protect yourself.
593|Lacework|Wapiti|NeuVector
594|KDC|CR|CBC
595|nmap -sn -PA < target IP address >|nmap -sn -PP < target IP address >|nmap -sn -PO < target IP address >
596|Brute force|Rainbow table|Known plaintext
597|Performing content enumeration with a brute-force character mask and no wordlist|Skipping SSL certificate verification during the enumeration|Using virtual host mode against the server's IP address
598|False negative|True positive|True negative
599|Alice's private key; Bryan's public key|Bryan's private key; Alice's private key|Alice's public key; Bryan's public key
600|classes.dex|resources.asrc|APK.info
601|NetPass.exe|Outlook scraper|Mail PassView
602|Bluejacking|Bluesmacking|Bluebugging
603|Matt's computer was infected with a keylogger.|Matt's friend's account was used to send him a dictionary attack.|Matt's Wi-Fi network was cloned with an evil twin.
604|Combinator attack|Dictionary attack|Rainbow table attack
605|Diversion theft|Baiting|Quid pro quo
606|Exploration|Investigation|Enumeration
607|Preparation|Eradication|Incident recording and assignment
608|Command and control|Delivery|Installation
610|Saleae Logic Analyzer|N-Stalker Defender Lite|Wireshark
611|autoroute|hashdump|keylogrecorder
612|TCP FIN scan|IDLE/IPID header scan|ACK flag probe scan
613|BalenaEtcher|Fritzing|Radiflow Lite
614|PaaS|IaaS|CaaS
615|Google advanced search|Meta search engines|Video search engines
616|Internal monologue|Dictionary attack|Rainbow table
617|Credentialed assessment|Internal assessment|External assessment
618|Network File System (NFS)|Remote Procedure Call (RPC)|Telnet
619|Wardriving|Wireless sniffing|Piggybacking
620|Port knocking|HTTP tunneling method|ICMP tunneling method
621|WPA|WPA2|WPA3
622|App sandboxing|Jailbreaking|Data obfuscation
623|User impersonation|Insecure transmission of credentials|Password reset mechanism
624|DNSSEC zone walking|DNS zone transfer|DNS cache poisoning
625|Buffer overflow attack|Denial-of-service attack|Rainbow table attack
626|Shadowsocks|CryptCat|PuTTY
627|SMTP|S/MIME|PuTTY
628|IDEA|Blowfish|AES
629|Diversion theft|Spear-phishing site|Insider threat
630|nmap -A --host-timeout 99 -T1|nmap -A -Pn|nmap -sP -p-65535 -T5
631|zANTI|Towelroot|Bluetooth View
632|John the Ripper|Hashcat|THC-Hydra
633|[inurl:]|[info:]|[site:]
634|Reconnaissance|Delivery|Exploitation
635|sF|sT|sS
636|Network-based assessment|Application assessment|Wireless network assessment
637|Website defacement|Session hijacking|Web cache poisoning
638|During a cyberattack, a hacker injects a rootkit into a server.|An attacker gains access to a server through an exploitable vulnerability.|After a system is breached, a hacker creates a backdoor account.
639|Virtualization|Lock-down|Lock-up
640|Zero trust network|Serverless computing|Virtual machine
641|DNS cache flooding|Evil twin attack|DDoS attack
642|Product-based solutions|Tree-based assessment|Service-based solutions
643|WebSite-Watcher|Webroot|WAFW00F
644|ARIN|APNIC|LACNIC
645|Preparation|Persistence|Search and exfiltration
646|ARP spoofing attack|VLAN hopping attack|DNS poisoning attack
647|MAC spoofing attack|Phishing attack|Bluesnarfing attack
648|Blacklist validation|Output encoding|Enforcing least privileges
649|Cloud consumer|Cloud broker|Cloud auditor
650|Wardriving|KRACK attack|Jamming signal attack
651|ike-scan|Zabasearch|EarthExplorer
652|Platform as a service|Software as a service|Functions as a service
653|VPN footprinting|Email footprinting|VoIP footprinting
654|Union SQL injection|Error-based SQL injection|Time-based SQL injection
655|User-mode rootkit|Library-level rootkit|Hypervisor-level rootkit
656|True positives|False negatives|True negatives
657|Timing-based attack|Side-channel attack|Cache-based attack
658|[link:]|[location:]|[allinurl:]
659|search.com|EarthExplorer|Google image search
660|CPU|GPU|UEFI
661|SOAP API|JSON-RPC|XML-RPC
662|Subnet scanning technique.|Permutation scanning technique.|Topological scanning technique.
663|Black hat|Gray hat|Red hat
664|Libpcap|Awinpcap|Winprom
665|False-negative|True-negative|Backdoor
667|Behavioral based|Heuristics based|Honeypot based
669|TCP SYN ping scan|ACK ping scan|UDP ping scan
670|Docker client|Docker registries|Docker objects
671|iOS jailbreaking|Exploiting SS7 vulnerability|Man-in-the-disk attack
672|sS|sX|sF
673|Private|Public|Hybrid
675|Public|Shared|Root
676|IoT Inspector|AT&T IoT Platform|Azure IoT Central
677|WINS.MIB|DHCP.MIB|HOSTMIB.MIB
678|SSO|RADIUS|WPA
679|A user that has no skills|An account that has been suspended by the administrator|A pseudo account that was created for security testing purposes
680|Windows OS|Mac OS|Solaris OS
681|Circuit|Stateful|Packet filtering
682|Traceroute|TCP ping with Netstat|Broadcast ping
683|Mypervisor rootkit|Hardware rootkit|Firmware rootkit
`;
