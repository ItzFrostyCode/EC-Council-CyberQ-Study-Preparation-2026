// Descriptions corrected after reading every card. [card name, category pattern or null, description]
window.CARD_FIXES = [
  ['HTTP', null, 'HTTP is the protocol browsers and web servers use to exchange web pages, on TCP port 80. It sends data in cleartext, so it can be sniffed. HTTPS (port 443) is the encrypted version.'],
  ['DSSS', /Wireless/i, 'Direct-sequence spread spectrum: each data bit is multiplied by a pseudo-random code and spread over a wide band, which resists interference. Used by 802.11b.'],
  ['Services', /Container/i, 'In Kubernetes, a Service gives a stable name and address to a group of pods and spreads traffic across them, even when the pods are replaced.'],
  ['Container (anonymous read access for containers and blobs)', null, 'The Azure Storage public access level named "Container": anyone can list all the blobs in the container and read them without logging in. "Blob" level allows reading but not listing; "Private" allows no anonymous access.'],
  ['Availability (A:H)', null, 'In a CVSS vector, A:H means the impact on availability is High: the attack can take the system or service completely down.'],
  ['Triple Data Encryption Standard', null, 'Triple DES (3DES) runs the DES algorithm three times on each 64-bit block, usually with two or three different keys. It is stronger than DES but slow, and is now deprecated in favor of AES.'],
  ['Advanced Encryption Standard (AES / Rijndael)', /Cryptography/i, 'AES, based on the Rijndael algorithm, is the standard symmetric block cipher. It encrypts 128-bit blocks with 128, 192 or 256-bit keys and replaced DES.'],
  ['TPM', null, 'The Trusted Platform Module is a security chip on the motherboard that creates and stores cryptographic keys and checks that the system was not tampered with at startup. BitLocker can use it.'],
  ['The attacker makes a request to the DNS resolver.', null, 'This is the first step of DNS cache poisoning: the attacker asks the resolver for a name, so the resolver queries the real server. The attacker then sends a forged reply first, and the false address is cached.'],
  ['Checking if the remote host is alive', null, 'A vulnerability scanner first checks which hosts are alive, then finds open ports and services, and only then tests them for known vulnerabilities.'],
  ['4.0-6.9', null, 'In CVSS v3, Medium severity is 4.0 to 6.9. Low is 0.1 to 3.9, High is 7.0 to 8.9 and Critical is 9.0 to 10.0.'],
  ['Output the results in XML format to a file', null, 'The Nmap option -oX saves the scan results to a file in XML format.'],
  ['-r', /Reconnaissance/i, 'nbtstat -r shows how many NetBIOS names were resolved by broadcast and by a WINS server.'],
  ['Password salting', null, 'Salting adds a random value to each password before hashing, so equal passwords give different hashes and precomputed rainbow tables become useless.'],
  ['php.ini', null, 'php.ini is the main configuration file of PHP. Security settings such as expose_php, display_errors and allow_url_include are set there.'],
  ['Using wget to perform banner grabbing on the webserver', null, 'wget -q -S fetches the page quietly and prints the server response headers, which reveal the web server software and version (banner grabbing).'],
  ['A3 – Sensitive data exposure', null, 'OWASP Top 10 (2017) number 3: private data such as passwords or card numbers is not properly protected, for example sent or stored without strong encryption.'],
  ['A6 – Security misconfiguration', null, 'OWASP Top 10 (2017) number 6: insecure settings such as default accounts, unneeded features or detailed error messages.'],
  ['A8 – insecure deserialization', null, 'OWASP Top 10 (2017) number 8: the application rebuilds objects from untrusted data, which can let an attacker run code or raise privileges.'],
  ['A10 – insufficient logging and monitoring', null, 'OWASP Top 10 (2017) number 10: attacks are not logged or noticed, so a breach continues for a long time.'],
  ['Untethered jailbreaking', null, 'An untethered jailbreak stays after the iPhone restarts: the device boots jailbroken on its own, without connecting to a computer again.']
];
