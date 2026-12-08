// Full, direct descriptions and extra recognition clues. Modules 08–09. Written for study.
(window.CONCEPT_FULL = window.CONCEPT_FULL || []).push(`
Bandwidth | How much data a connection can carry per second, measured in bits per second (bps). Higher bandwidth means more data at once. | bits per second
Industrial, scientific, and medical (ISM) band | Radio frequencies anyone may use without a licence, set aside for industrial, scientific and medical equipment. Wi-Fi and Bluetooth use 2.4 GHz from it. | unlicensed frequencies
Frequency-hopping spread spectrum (FHSS) | The signal jumps quickly between many frequencies in a set pseudo-random order, resisting interference and eavesdropping. Bluetooth uses it. | hopping channels
Orthogonal frequency-division multiplexing (OFDM) | Data is split across many narrow overlapping subcarriers that do not interfere, giving high speed. Used by 802.11a, g, n and later. | many subcarriers
SSID | The name of a Wi-Fi network that you see when connecting, up to 32 characters. Hiding it does not make the network secure. | network name
BSSID | The MAC address of the access point, identifying that specific wireless cell. | AP MAC address
MIMO-OFDM | Multiple antennas send several streams at once together with OFDM, raising speed and range. | multiple antennas
FH-CDMA | Frequency hopping combined with code division, letting many users share the band. | hopping plus codes
802.11e | The Wi-Fi amendment for Quality of Service, giving priority to voice and video. | QoS
802.11n | Wi-Fi 4: uses MIMO, works on 2.4 and 5 GHz, up to 600 Mbps. | MIMO standard
802.11d | The amendment that lets Wi-Fi follow each country's radio rules. | regulatory domains
802.11g | 54 Mbps Wi-Fi on 2.4 GHz, compatible with 802.11b. | 54 Mbps, 2.4 GHz
802.11i | The security amendment that introduced WPA2 with AES-CCMP. | security standard
WPA2-Enterprise | WPA2 where each user logs in through a RADIUS server using 802.1X/EAP, with AES encryption. | RADIUS and EAP
WPA3-Personal | WPA3 for homes: uses SAE instead of a simple pre-shared key handshake, resisting offline password guessing. | SAE
WPA3-Enterprise | WPA3 for organizations, with 802.1X and an optional 192-bit security mode. | 192-bit mode
WPA2-Personal | WPA2 with one shared password (PSK) for everyone. | pre-shared key
WPA | The temporary fix after WEP, using TKIP with RC4 and a new key per packet. Now outdated. | TKIP
LEAP | Cisco's old authentication method, easy to crack with dictionary attacks. | Cisco, weak
CCMP | The AES-based protocol that encrypts and checks integrity in WPA2. | AES counter mode
WEP | The first Wi-Fi encryption, broken because its 24-bit IV repeats with RC4. Do not use it. | 24-bit IV, RC4
ZigBee | Low-power, low-speed mesh wireless for sensors and smart devices, based on 802.15.4. | 802.15.4 mesh
Bluetooth | Short-range wireless for connecting nearby devices. | personal area network
WPA3 | The current Wi-Fi security standard with SAE and protected management frames. | newest
WPA2 | The long-used Wi-Fi security standard based on AES-CCMP and the four-way handshake. | AES
Jamming signal attack | Flooding the radio frequency with noise so devices cannot communicate. | radio noise
Ad-Hoc connection attack | Abusing direct device-to-device Wi-Fi to reach a computer without the access point's security. | peer connection
Rogue AP attack | An unauthorized access point plugged into the company network, creating a backdoor. | unapproved AP inside
Honeypot AP attack | A fake access point with a tempting or copied name that people connect to, letting the attacker see their traffic. Evil twin is the copied-name form. | fake hotspot lure
Key reinstallation attack | KRACK: replays part of the WPA2 four-way handshake so a key is installed again and nonces repeat, exposing data. | KRACK
AP MAC spoofing | Copying an access point's MAC address to impersonate it. | cloned AP address
Airdecap-ng | Decrypts captured WEP or WPA files when the key is known. | decrypt captures
Airgraph-ng | Draws a graph of which clients connect to which access points. | visual map
Easside-ng | Communicates through a WEP access point without knowing the key. | no key needed
Airmon-ng | Puts the wireless card into monitor mode so it can capture all frames. | monitor mode
Aireplay-ng | Injects frames, for example deauthentication, to create traffic for cracking. | injection
Wesside-ng | Automatically recovers a WEP key. | automatic WEP crack
Packetforge-ng | Creates encrypted packets to inject. | forge packets
Airtun-ng | Creates a virtual tunnel interface for monitoring or injecting. | tunnel interface
WZCook | Recovers wireless keys stored by old Windows wireless settings. | stored keys
Airdrop-ng | Disconnects chosen wireless clients based on rules. | rule-based deauth
Non-pairable mode | The Bluetooth device refuses pairing requests. | no pairing
Discoverable mode | The Bluetooth device can be found by others. | visible
Non-discoverable mode | The device does not answer searches, so it is hidden. | invisible
Limited discoverable mode | Visible only for a short period. | temporary
KNOB attack | Forces two Bluetooth devices to use a very short key that can be brute forced. | key negotiation
BluePrinting | Collecting details about a Bluetooth device: maker, model, firmware. | device fingerprint
BlueSniff | Finding hidden Bluetooth devices. | discovery
MAC spoofing attack | Changing your MAC address to impersonate another device. | fake MAC
Bluesnarfing | Stealing data such as contacts and messages over Bluetooth. | data theft
Bluejacking | Sending unwanted messages over Bluetooth; nothing is stolen. | spam messages
Bluesmacking | Crashing a device with oversized Bluetooth packets. | Bluetooth DoS
Btlejacking | Taking over or jamming Bluetooth Low Energy connections. | BLE hijack
Limit the strength of the wireless network | Reduce transmit power so the signal does not reach outside. | lower power
Dis-encryption when establishing a Bluetooth connection | Turning encryption off, which exposes data. Keep it on. | unsafe
M10—extraneous functionality | Mobile OWASP risk: hidden test features or backdoors left in the released app. | leftover backdoor
M8—code tampering | Attackers modify the app's code or resources. | altered app
M5—insufficient cryptography | Encryption is weak or used wrongly, so data can be decrypted. | weak crypto
M2—insecure data storage | Sensitive data is saved on the phone without protection. | unprotected storage
Sensitive data storage | Private information kept on a device must be encrypted. | protect stored data
Man-in-the-middle | The attacker sits between two parties, reading or changing their communication. | intercepts both sides
OS data caching | The system keeps copies such as screenshots and keyboard cache that can be recovered. | cached leftovers
Rooting | Getting administrator (root) control of a phone, which removes built-in protections. | root access
Android rooting | Gaining root on Android. | superuser
Insecure authentication | Login checks are weak and can be bypassed. | weak login
Reverse engineering | Taking an app apart to understand its code and secrets. | decompiling
Improper platform usage | Using phone platform features or permissions wrongly. | misused features
Framing | Showing a page inside another page to trick the user. | iframe trick
Simjacker | A special SMS commands software on the SIM card, for example to report location. | SIM SMS exploit
Click-jacking | The user thinks they click one thing but click a hidden one. | invisible overlay
Bluebugging | Taking remote control of a phone over Bluetooth to call, message or read data. | full control
Man-in-the-mobile | Phone malware that reads SMS one-time codes for banking fraud. | steals OTP
SS7 | The old telephone signaling system whose weaknesses allow intercepting calls, SMS and location. | telecom flaw
HaLow | Wi-Fi 802.11ah: long range and low power for IoT. | sub-1 GHz
Agent smith attack | Malware that silently replaces installed apps with infected copies. | swaps apps
SIM card attack | Attacks on the SIM such as swapping or cloning to take over a number. | number takeover
Spyic | Phone monitoring software that can be used as spyware. | phone spy
Hex Editor Neo | A tool to view and edit files as raw bytes. | hex editor
BitLocker | Windows full disk encryption. | Windows disk encryption
Data leakage and endpoint security issues | BYOD risk: company data escapes through weakly protected personal devices. | leak via device
Infrastructure issues | BYOD risk: many device types are hard to support and secure. | support burden
Sharing confidential data on unsecured networks | Sending work data over public Wi-Fi where it can be intercepted. | public Wi-Fi
Improperly disposing of devices | Throwing away or selling devices without wiping data. | no wipe
Lack of awareness | Users do not know the risks or the policy. | no training
Lost or stolen devices | A missing device may expose company data; use lock, encryption and remote wipe. | missing device
Lost devices | Misplaced devices that can expose data. | misplaced
Mixing personal and private data | Work and personal data stored together, making protection and removal difficult. | no separation
Insufficient encryption on personal devices | Personal devices may not encrypt company data properly. | weak encryption
IBM MaaS360 | A mobile device management platform. | MDM
Fiddler | A proxy that records and inspects web traffic. | HTTP debugging
CxSAST | Checkmarx tool that scans source code for flaws. | code scanner
Ability to bypass organization’s network policy rules | Wireless devices may avoid company network controls. | bypasses policy
Support for many different devices | Many models and versions make security management harder. | variety
Stolen devices | Devices taken by thieves; remote wipe and encryption limit harm. | theft
Zimperium’s zIPS | Mobile threat defense that protects iOS and Android against network, device and app attacks. | mobile protection
Lookout Personal | A consumer mobile security app. | phone antivirus
Cain & Abel | An old Windows tool for password recovery and ARP sniffing. | password recovery and sniffing
FTK Imager | A forensic tool that makes exact copies (images) of drives. | forensic imaging
`);
