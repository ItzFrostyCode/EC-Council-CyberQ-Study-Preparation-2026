# Module 04: Password Cracking Techniques and Countermeasures

## Password Cracking Techniques

**1.** Which of the following protocols employs a key distribution center (KDC) that consists of two logically distinct parts, an authentication server (AS) and a ticket-granting server (TGS), and uses “tickets” to prove a user’s identity?

A. Kerberos authentication  
B. NTLM authentication  
C. Security accounts manager (SAM)  
D. LM authentication

**Answer: A. Kerberos authentication**

**2.** Which of the following protocols was upgraded as a default authentication protocol on Windows OS to provide stronger authentication for client/server applications?

A. Pretty Good Privacy (PGP)  
B. SNMPv3  
C. S/MIME  
D. Kerberos

**Answer: D. Kerberos**

**3.** Which of the following is a default authentication scheme that performs authentication using a challenge/response strategy as it does not rely on any official protocol specification and has no guarantee to work effectively in every situation?

A. S/MIME  
B. PGP  
C. SAM database  
D. NTLM

**Answer: D. NTLM**

**4.** Don, a professional hacker, targeted Bob to steal the credentials of his bank account. Don lured Bob to install malicious software embedded with a keylogger. The keylogger installed on Bob’s machine recorded all of Bob’s keystrokes and transmitted them to Don. Using the keylogger, Don obtained the credentials of Bob’s bank account and performed illegal transactions on his account.
Identify the type of attack Don has performed in the above scenario.

A. Offline attacks  
B. Passive online attacks  
C. Non-electronic attacks  
D. Active online attacks

**Answer: D. Active online attacks**

**5.** Meghan, a professional hacker, was trying to gain unauthorized access to the admin-level system of the target organization. To hack the passwords used by admins, she employed various password cracking techniques such as internal monologue attack, Markov-chain attack, Kerberos password cracking, and LLMNR/NBT-NS poisoning.
Identify the type of password attack performed by Meghan in the above scenario.

A. Non-electronic attack  
B. Active online attack  
C. Dictionary attack  
D. Offline attack

**Answer: B. Active online attack**

**6.** Don, a professional hacker, targeted Johana’s official email to steal sensitive information related to a project. Using a password cracking tool, Don tried all the possible combinations of password characters until it was cracked.
Identify the type of password attack performed by Don in the above scenario.

A. Brute-force attack  
B. Spyware  
C. Wire tapping  
D. Hash injection

**Answer: A. Brute-force attack**

**7.** Which of the following technique is a brute-force attack on encryption where all possible keys are tested in an attempt to recover the plaintext used to produce a particular ciphertext?

A. Cryptanalysis  
B. Keyloggers  
C. Syllable attack  
D. Markov-chain attack

**Answer: A. Cryptanalysis**

**8.** Which of the following malware masks itself as a benign application or software that initially appears to perform a desirable or benign function but steals information from a system?

A. Worm  
B. Keylogger  
C. Trojan  
D. Virus

**Answer: C. Trojan**

**9.** Which of the following attacks is launched either by stealing the ST/TGT from an end-user machine and using it to disguise the attackers as valid users or by stealing the ST/TGT from a compromised AS?

A. Password guessing  
B. Pass-the-hash  
C. Pass-the-ticket  
D. Dictionary attack

**Answer: C. Pass-the-ticket**

**10.** Timberly, a professional hacker, targeted a Windows machine to leverage the Kerberos authentication mechanism to manipulate its services. Timberly compromised the machine of an end-user who was trying to access the target machine’s services and stole their ST/TGT to masquerade as a valid user. Using the stolen TGT, Timberly gained unauthorized access to the network services of the target machine.
Identify the type of attack performed by Timberly in the above scenario.

A. Brute-force attack  
B. Pass-the-hash  
C. Pass-the-ticket  
D. Wire sniffing

**Answer: C. Pass-the-ticket**

**11.** Lucifer, a professional hacker, targeted an organization for certain financial benefits. He employed a technique that sniffs out credentials during transit by capturing Internet packets from the target network. Using this technique, Lucifer gained passwords to rlogin sessions.
Identify the type of attack performed by Lucifer in the above scenario.

A. Hash injection  
B. Wiretapping  
C. Pass-the-ticket  
D. Keyloggers

**Answer: B. Wiretapping**

**12.** Given below are different steps involved in password guessing.
1. Find a valid user
2. Rank passwords from high to low probability
3. Create a list of possible passwords
4. Key in each password until the correct password is discovered
What is the correct sequence of steps involved in password guessing?

A. 1 -> 3 -> 2 -> 4  
B. 2 -> 3 -> 1 -> 4  
C. 2 -> 3 -> 4 -> 1  
D. 1 -> 2 -> 3 -> 4

**Answer: A. 1 -> 3 -> 2 -> 4**

**13.** John, a professional hacker, targeted an employee of an organization to intrude and gain access to the corporate network. He employed a sniffer to capture packets and authentication tokens between the employee and the organization’s server. After extracting relevant information, he transmitted the captured tokens back to the server to gain access as a legitimate user.
Identify the type of attack performed by John in the above scenario.

A. LLMNR/NBT-NS poisoning  
B. Replay attack  
C. Brute-force attack  
D. Rainbow table attack

**Answer: B. Replay attack**

**14.** Identify the type of password attack that does not require any technical knowledge about hacking or system exploitation.

A. Offline attack  
B. Active online attack  
C. Non-electronic attack  
D. Passive online attack

**Answer: C. Non-electronic attack**

**15.** Moses recently purchased an HP laptop to fulfill his business needs, and he did not change the default password of the laptop set by the manufacturer. Clark, a disgruntled employee working with Moses, decided to steal critical business information from his laptop. Clark used an online tool to obtain the default password to access the target laptop successfully.
Identify the online tool employed by Clark to search default passwords.

A. https://www.exploit-db.com  
B. https://www.intelius.com  
C. https://open-sez.me  
D. http://www.hoovers.com

**Answer: C. https://open-sez.me**

**16.** Which authentication protocol uses a Key Distribution Center (KDC) consisting of an Authentication Server (AS) and a Ticket-Granting Server (TGS) to authenticate users through tickets?

A. NTLM  
B. Kerberos  
C. Security Accounts Manager (SAM)  
D. LAN Manager (LM)

**Answer: B. Kerberos**
Origin: supplemental

**17.** Which authentication protocol uses a challenge-response mechanism and is commonly associated with Windows authentication?

A. PGP  
B. S/MIME  
C. NTLM  
D. SNMPv3

**Answer: C. NTLM**
Origin: supplemental

**18.** Which Windows component stores local user account information, including password hashes?

A. SAM database  
B. DNS database  
C. DHCP database  
D. Registry Editor

**Answer: A. SAM database**
Origin: supplemental

**19.** Which password attack systematically tests all possible combinations of characters until the correct password is discovered?

A. Dictionary attack  
B. Brute-force attack  
C. Rainbow table attack  
D. Replay attack

**Answer: B. Brute-force attack**
Origin: supplemental

**20.** An attacker uses a prepared list of commonly used passwords and dictionary words to attempt authentication. Which attack is being performed?

A. Brute-force attack  
B. Dictionary attack  
C. Pass-the-ticket attack  
D. Wiretapping

**Answer: B. Dictionary attack**
Origin: supplemental

**21.** Which password-cracking technique uses predefined rules to modify words in a password dictionary, such as replacing letters with numbers or adding symbols?

A. Rule-based attack  
B. Rainbow table attack  
C. Replay attack  
D. Shoulder surfing

**Answer: A. Rule-based attack**
Origin: supplemental

**22.** An attacker creates a list of possible passwords based on information about a target and tests them against an account. Which technique is being used?

A. Password guessing  
B. MAC flooding  
C. Session hijacking  
D. DNS poisoning

**Answer: A. Password guessing**
Origin: supplemental

**23.** Which password attack attempts to exploit manufacturer-provided credentials that users have failed to change?

A. Rainbow table attack  
B. Default password attack  
C. Replay attack  
D. Pass-the-ticket attack

**Answer: B. Default password attack**
Origin: supplemental

**24.** An attacker installs malicious software that records every keystroke entered by a victim and transmits the captured information. What type of attack is demonstrated?

A. Password guessing  
B. Keylogging  
C. Rainbow table attack  
D. Hash injection

**Answer: B. Keylogging**
Origin: supplemental

**25.** Which password attack involves capturing and reusing an existing password hash instead of recovering the original plaintext password?

A. Pass-the-hash  
B. Pass-the-ticket  
C. Brute-force attack  
D. Dictionary attack

**Answer: A. Pass-the-hash**
Origin: supplemental

**26.** An attacker steals a user's Kerberos Ticket-Granting Ticket (TGT) or Service Ticket (ST) and uses it to impersonate the legitimate user. Which attack is performed?

A. Pass-the-hash  
B. Pass-the-ticket  
C. Rainbow table attack  
D. Password spraying

**Answer: B. Pass-the-ticket**
Origin: supplemental

**27.** Which technique involves capturing authentication information during network communication and reusing the captured information to gain unauthorized access?

A. Replay attack  
B. Brute-force attack  
C. Dictionary attack  
D. Default password attack

**Answer: A. Replay attack**
Origin: supplemental

**28.** Which password attack uses precomputed tables containing password hashes to recover plaintext passwords from stolen hashes?

A. Password guessing  
B. Rainbow table attack  
C. Keylogging  
D. Password spraying

**Answer: B. Rainbow table attack**
Origin: supplemental

**29.** Which type of password attack attempts to crack passwords without continuously interacting with the target authentication system?

A. Active online attack  
B. Passive online attack  
C. Offline attack  
D. Non-electronic attack

**Answer: C. Offline attack**
Origin: supplemental

**30.** An attacker captures network traffic to obtain authentication credentials while they are being transmitted. Which classification best describes this password attack?

A. Passive online attack  
B. Offline attack  
C. Non-electronic attack  
D. Brute-force attack

**Answer: A. Passive online attack**
Origin: supplemental

**31.** Which type of password attack relies on physical observation or manipulation rather than directly exploiting computer systems?

A. Active online attack  
B. Offline attack  
C. Non-electronic attack  
D. Rainbow table attack

**Answer: C. Non-electronic attack**
Origin: supplemental

**32.** Which attack involves poisoning LLMNR or NBT-NS name-resolution requests to capture authentication challenge-response information?

A. LLMNR/NBT-NS poisoning  
B. Pass-the-ticket  
C. Rainbow table attack  
D. Brute-force attack

**Answer: A. LLMNR/NBT-NS poisoning**
Origin: supplemental

**33.** What is the primary purpose of password salting?

A. To make passwords shorter  
B. To add random data to passwords before hashing  
C. To store passwords in plaintext  
D. To eliminate the need for authentication

**Answer: B. To add random data to passwords before hashing**
Origin: supplemental

**34.** Which password characteristic generally increases resistance to brute-force attacks?

A. Using short and predictable words  
B. Using personal information  
C. Using longer, unpredictable passwords  
D. Reusing passwords across accounts

**Answer: C. Using longer, unpredictable passwords**
Origin: supplemental

**35.** Which password attack attempts to gain access by testing one commonly used password against multiple accounts rather than testing many passwords against one account?

A. Password spraying  
B. Rainbow table attack  
C. Pass-the-ticket  
D. Keylogging

**Answer: A. Password spraying**
Origin: supplemental

## Password Cracking Tools

**36.** Identify the password cracking tool that helps attackers to gain unauthorized access to the system or network.

A. THC Hydra  
B. MegaPing  
C. Nmap  
D. Web data extractor

**Answer: A. THC Hydra**

**37.** Malcolm, a professional hacker, is attempting to access an organization’s systems remotely. For this purpose, he used a tool to recover the passwords of the target system and gain unauthorized access to critical files and other system software.
Identify the tool used by Malcolm to crack the passwords of the target system.

A. BeRoot  
B. Dependency Walker  
C. OllyDbg  
D. hashcat

**Answer: D. hashcat**

**38.** Which of the following tools allows you to reset unknown or lost Windows local administrator, domain administrator, and other user account passwords?

A. John the Ripper  
B. FortiNAC  
C. Netcraft  
D. MegaPing

**Answer: A. John the Ripper**

**39.** Which of the following tools allows an attacker to crack passwords of the target system?

A. Zimperium’s zIPS  
B. Snort  
C. Medusa  
D. Suricata

**Answer: C. Medusa**

**40.** Brady, a student, is attending a training course on Python programming. He purchased a computer to practice Python programming at home. One day he switched ON his computer to practice Python but forgot his system password. He used an automated tool to recover forgotten password and gained instant access to his locked computer without reinstalling the operating system.
Identify the tool employed by Brady in the above scenario.

A. THC-Hydra  
B. Suphacap  
C. KFSensor  
D. SPECTER

**Answer: A. THC-Hydra**

**41.** Which password auditing tool is widely used to identify weak passwords through password hash analysis?

A. John the Ripper  
B. Wireshark  
C. Nmap  
D. MegaPing

**Answer: A. John the Ripper**
Origin: supplemental

**42.** Which password-cracking tool is specifically designed to perform password attacks against remote authentication services?

A. THC Hydra  
B. Wireshark  
C. Snort  
D. Netcraft

**Answer: A. THC Hydra**
Origin: supplemental

**43.** Which tool is commonly used for GPU-accelerated password recovery and supports numerous hash algorithms?

A. BetterCAP  
B. hashcat  
C. Nbtstat  
D. Wireshark

**Answer: B. hashcat**
Origin: supplemental

**44.** Which tool is associated with using precomputed rainbow tables to recover password hashes?

A. RainbowCrack  
B. Nmap  
C. hping3  
D. LOIC

**Answer: A. RainbowCrack**
Origin: supplemental

**45.** Which password auditing tool was historically used to assess the strength of Windows passwords?

A. L0phtCrack  
B. Wireshark  
C. BetterCAP  
D. OpenVAS

**Answer: A. L0phtCrack**
Origin: supplemental

**46.** Which password recovery tool uses rainbow tables and is particularly associated with recovering Windows LM and NTLM password hashes?

A. Ophcrack  
B. THC Hydra  
C. Snort  
D. Nmap

**Answer: A. Ophcrack**
Origin: supplemental

**47.** Which tool is primarily associated with password cracking through dictionary and brute-force methods against supported password hashes?

A. hashcat  
B. Netcraft  
C. MegaPing  
D. KFSensor

**Answer: A. hashcat**
Origin: supplemental

**48.** Which tool is used to capture and analyze network packets rather than primarily performing password-hash recovery?

A. John the Ripper  
B. RainbowCrack  
C. Wireshark  
D. L0phtCrack

**Answer: C. Wireshark**
Origin: supplemental

## Password Cracking Countermeasures

**49.** Which of the following practice helps security specialists to protect the network against password cracking attempts?

A. Check any suspicious application that stores passwords in memory  
B. Always use passwords that can be found in a dictionary  
C. Never set the password change policy  
D. Always use personal information to create passwords

**Answer: A. Check any suspicious application that stores passwords in memory**

**50.** Teena, a security professional, has recently joined the company, and she has been trained in various security practices to be followed to protect passwords from being compromised. While implementing the security practices, she notices that a system is susceptible to password cracking attacks.
Identify the practice noticed by Teena that can lead to password cracking attacks.

A. Set the password change policy to 30 days.  
B. Allow the storing of passwords in an unsecured location.  
C. Do not use passwords that can be found in a dictionary.  
D. Do not use cleartext protocols or protocols with weak encryption.

**Answer: B. Allow the storing of passwords in an unsecured location.**

**51.** Which of the following countermeasures should be followed to protect against password cracking?

A. Use the same password at the time of password change  
B. Always use any system’s default passwords  
C. Do not impose any restrictions on the password change policy  
D. Do not use passwords that can be found in a dictionary

**Answer: D. Do not use passwords that can be found in a dictionary**

**52.** Which of the following practice can help security teams defend the application against password cracking attempts?

A. Disable account lockout with a certain number of attempts  
B. Ensure that applications neither store passwords to memory nor write them to disk  
C. Use passwords that can be found in a dictionary  
D. Allow the display of passwords onscreen

**Answer: B. Ensure that applications neither store passwords to memory nor write them to disk**

**53.** Which of the following practices can help administrators protect an organization’s server from password cracking attempts?

A. Use personal information as a password  
B. Ensure that applications store passwords to memory and write them to disk  
C. Use random location for password storage  
D. Enable account lockout following a certain number of invalid attempts

**Answer: D. Enable account lockout following a certain number of invalid attempts**

**54.** Which security practice helps organizations prevent unauthorized access caused by weak passwords?

A. Use predictable passwords  
B. Use strong and unique passwords  
C. Share passwords with coworkers  
D. Use default passwords

**Answer: B. Use strong and unique passwords**
Origin: supplemental

**55.** Which practice helps protect accounts against repeated password-guessing attempts?

A. Disable authentication controls  
B. Enable account lockout or rate limiting  
C. Display passwords onscreen  
D. Allow unlimited login attempts

**Answer: B. Enable account lockout or rate limiting**
Origin: supplemental

**56.** Which security practice protects stored passwords against unauthorized disclosure?

A. Store passwords in plaintext  
B. Store passwords in unsecured files  
C. Use strong password hashing with unique salts  
D. Share password databases publicly

**Answer: C. Use strong password hashing with unique salts**
Origin: supplemental

**57.** Which authentication mechanism requires users to provide an additional verification factor beyond their password?

A. Single sign-on  
B. Multi-factor authentication  
C. Password guessing  
D. Password reuse

**Answer: B. Multi-factor authentication**
Origin: supplemental

**58.** Which practice helps prevent attackers from exploiting manufacturer-provided credentials?

A. Retain default passwords  
B. Change default passwords immediately  
C. Publish administrator credentials  
D. Disable password policies

**Answer: B. Change default passwords immediately**
Origin: supplemental

**59.** Which practice helps protect credentials against interception while they are transmitted over a network?

A. Use cleartext protocols  
B. Use encrypted communication protocols  
C. Disable network encryption  
D. Transmit passwords through unsecured channels

**Answer: B. Use encrypted communication protocols**
Origin: supplemental

**60.** Which security practice helps defend against keyloggers and other malicious applications attempting to capture passwords?

A. Install software from unknown sources  
B. Disable security monitoring  
C. Use updated endpoint protection and inspect suspicious applications  
D. Allow unrestricted application execution

**Answer: C. Use updated endpoint protection and inspect suspicious applications**
Origin: supplemental

**61.** Which practice reduces the risk of credential compromise caused by employees reusing the same password?

A. Use one password for every account  
B. Use unique passwords for different accounts  
C. Share passwords among employees  
D. Use personal information as passwords

**Answer: B. Use unique passwords for different accounts**
Origin: supplemental

**62.** Which security practice helps organizations identify weak or compromised employee passwords?

A. Conduct regular authorized password audits  
B. Disable password monitoring  
C. Store passwords in public documents  
D. Remove authentication requirements

**Answer: A. Conduct regular authorized password audits**
Origin: supplemental

**63.** Which practice helps protect password hashes against rainbow table attacks?

A. Use unsalted hashes  
B. Use unique cryptographic salts with password hashing  
C. Store password hashes in plaintext  
D. Use short passwords

**Answer: B. Use unique cryptographic salts with password hashing**
Origin: supplemental
