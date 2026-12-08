// Full, direct descriptions and extra recognition clues. Modules 10–12. Written for study.
(window.CONCEPT_FULL = window.CONCEPT_FULL || []).push(`
Access gateway layer | The IoT layer that connects devices to the network, handles first data processing, routing and protocol translation. | gateway between device and internet
Edge technology layer | The IoT hardware layer: sensors, RFID tags and the devices that collect data. | sensors and RFID
Internet layer | The IoT layer that carries data between devices, gateways and cloud. | transport of data
Middleware layer | The IoT layer that manages devices and data between hardware and applications. | in-between processing
Application layer | The top layer where users receive services, such as a smart home app. | user services
Hubs | Devices that send every signal to all ports. | broadcasts everything
Switches | Devices that forward frames only to the correct port using MAC addresses. | MAC forwarding
Bridges | Devices that join two network segments. | joins segments
Gateways | Devices that connect different networks and translate their protocols, such as IoT devices to the cloud. | protocol translation
DDoS attack | Many sources flood a target so real users cannot use it. | many attackers
SDR-based attack | Using software-defined radio to listen, replay or jam IoT radio signals. | software radio
Perturbation attacks | Disturbing a chip so it makes mistakes that reveal secrets or skip checks. | fault injection
Rolling code attack | Jamming and capturing a key fob code so it can be used later. | car remote
Client impersonation | Pretending to be a legitimate device or client. | fake client
DNS rebinding attack | A domain's DNS answer is changed so a victim's browser reaches internal devices. | browser to internal network
Jamming attack | Radio noise that stops devices communicating. | blocks signals
Fault injection attack | Deliberately causing hardware errors with voltage, clock, light or heat to break security. | induced faults
Sybil attack | One attacker pretends to be many identities to mislead a network, for example fake traffic in vehicle networks. | many fake identities
Forged malicious device | A fake or modified device put in place of a real one. | swapped device
Non-invasive attacks | Attacks that observe without opening the chip, such as power or timing analysis. | no physical damage
Network pivoting | Using one compromised device as a step to reach others. | jump to internal systems
Invasive attack | Opening the chip package to probe or change it. | decapping
Frequency/voltage tampering | Changing the clock speed or supply voltage to cause faults. | glitching
Optical, EMFI, BBI | Fault injection with light, electromagnetic pulses or body bias. | laser or EM pulse
Temperature attack | Heating or cooling a chip beyond limits to cause errors. | extreme temperature
Firmalyzer | A service that analyzes IoT firmware for security problems. | firmware analysis
FortiNAC | Fortinet network access control that finds and controls devices, including IoT. | NAC
IDA Pro | A disassembler and decompiler for reverse engineering. | reversing tool
Level 2 | Purdue model: supervisory control, such as HMIs and SCADA servers. | supervision
Level 1 | Purdue model: basic control by PLCs and RTUs. | controllers
Level 5 | Purdue model: the enterprise network. | corporate IT
Level 3 | Purdue model: site operations such as historians and production management. | plant operations
Level 0 | Purdue model: the physical process with sensors and actuators. | physical equipment
Network perimeter | The boundary between the trusted network and the outside. | edge of network
Critical infrastructure | Systems society depends on, such as power, water and transport. | essential services
Industrial protocols | Protocols for control equipment, such as Modbus and DNP3, often with no authentication. | Modbus, DNP3
Business network | The company's IT network, which should be separated from control systems. | office IT
Zones and conduits | Grouping systems into security zones and controlling the paths between them (IEC 62443). | segmentation
Industrial network | The network that connects controllers and field devices. | OT network
Cloud | Computing resources provided over the internet on demand. | on-demand resources
DCS | Distributed Control System: many controllers across a plant, centrally supervised, for continuous processes. | process plants
PLC | Programmable Logic Controller: a rugged computer that directly controls machines. | machine controller
SCADA | Supervisory Control and Data Acquisition: central monitoring and control of remote equipment. | remote supervision
Spear phishing | Phishing written for a specific person or organization. | targeted email
Side-channel attack | Getting secrets from indirect clues such as timing, power use or shared cache. | indirect leakage
Protocol abuse | Misusing industrial protocols to send harmful commands. | unauthenticated commands
Malware attack | Using malicious software to damage or control systems. | malware
Memory corruption | Memory is written or used wrongly, such as buffer overflow, leading to crashes or code execution. | memory bugs
Code injection | Input is executed as code. | injected code
Credential management | Poor handling of passwords and keys, such as hardcoded credentials. | hardcoded passwords
Lack of authorization | The system does not check whether the user is allowed to do the action. | no permission check
Lack of authentication | The system does not check who is connecting. | no login
Flowmon | A network monitoring and anomaly detection product. | traffic monitoring
ForeScout | A platform that discovers and controls devices on networks. | device visibility
IaaS | Infrastructure as a Service: you rent virtual machines, storage and network, and manage the OS and applications yourself. | virtual machines
PaaS | Platform as a Service: you deploy your code; the provider manages servers and OS. | deploy code only
Function-as-a-service | You upload small functions that run when triggered and pay per run (serverless). | serverless
Identity-as-a-service | Login, single sign-on and MFA provided from the cloud. | cloud identity
Security-as-a-service | Security tools delivered as a cloud subscription. | cloud security services
Hybrid cloud | Private and public clouds used together, moving work between them. | private plus public
Multi cloud | Using more than one cloud provider. | several vendors
Public cloud | Services open to anyone over the internet, owned by the provider and shared. | shared public
Private cloud | Cloud used by only one organization. | single organization
Cloud carrier | The network operator that connects providers and customers. | connectivity
Cloud consumer | The person or organization using the cloud service. | customer
Cloud auditor | An independent party that assesses cloud security and performance. | independent assessment
Community cloud | Cloud shared by organizations with common needs, such as hospitals. | shared by a group
Cloud broker | A middle party that manages, combines or negotiates cloud services. | intermediary
Cloud provider | The company offering the cloud service. | supplier
Tier-4: Orchestrators | Container tier that deploys and manages containers across hosts, such as Kubernetes. | orchestration
Tier-5: Hosts | Container tier where containers actually run. | runtime machines
Tier-2: Testing and accreditation systems | Container tier that checks and signs images. | validate images
Docker Registries | Storage that holds and shares Docker images, such as Docker Hub. | image storage
Tier-3: Registries | Container tier that stores and distributes images. | registry tier
Docker Daemon | The background service (dockerd) that builds and runs containers. | dockerd
Docker Objects | Images, containers, networks and volumes. | managed items
Client CLI | The docker commands you type. | command line
Docker Client | The program that sends your commands to the daemon. | talks to daemon
Server | In Docker Engine, the daemon that does the work. | daemon side
Rest API | The interface the client uses to instruct the daemon. | API
Dockerd | The Docker daemon process. | daemon
Kube-scheduler | Chooses which node each new pod runs on. | places pods
Etcd cluster | The key-value database holding the cluster's state and configuration. | cluster data
Kube-controller-manager | Runs controllers that keep the cluster in the desired state. | controllers
Cloud-controller-manager | Connects Kubernetes to the cloud provider's services. | cloud integration
Kubernetes | Open-source system that deploys, scales and manages containers. | container orchestration
Fortify WebInspect | A tool that scans running web applications. | DAST scanner
Metasploit | A framework for running exploits in authorized testing. | exploit framework
Automatic bin packing | Kubernetes places containers to use node resources efficiently. | efficient placement
Self-healing | Kubernetes restarts or replaces failed containers. | auto restart
Service discovery | Containers find each other by name through the platform. | DNS names
Automated rollouts and rollbacks | Updates are applied gradually and reversed if they fail. | safe deployment
Containers | Isolated running copies of images that share the host kernel. | lightweight isolation
Images | Read-only templates used to start containers. | templates
Networking | How containers communicate. | container connections
Sandbox | A container's isolated network stack. | network isolation
IPAM Drivers | Manage IP address assignment for container networks. | IP management
Network | A group of container endpoints that can communicate. | connected endpoints
Endpoint | The virtual interface joining a container to a network. | connection point
Wrapping attack | Modifying a signed SOAP message while the signature still passes. | XML signature wrapping
Man-in-the-cloud attack | Stealing the sync token of a cloud storage client to access the files. | sync token
Cloud hopper attack | Attacking managed service providers to reach their clients' data. | through the MSP
Cloud cryptojacking | Using stolen cloud resources to mine cryptocurrency. | mining
Cloudborne attack | Planting a backdoor in bare-metal server firmware that remains for the next customer. | firmware persistence
Cross-guest VM breaches | One virtual machine attacks another on the same host. | VM to VM
lazys3 | A script that finds open Amazon S3 buckets by guessing names. | S3 buckets
Aircrack-ng | A Wi-Fi security testing suite. | WEP and WPA cracking
Nimbostratus | A tool for fingerprinting and exploiting Amazon cloud environments. | AWS tool
ICS Exploitation Framework | A framework for testing industrial control systems. | ICS testing
Harden the policies of token expiration | Make cloud tokens expire quickly so stolen ones become useless. | short token life
Penetration testing | An authorized simulated attack that actually exploits weaknesses to show the real impact. | authorized attack
Compliance-oriented penetration testing | Testing done to satisfy a law or standard. | meet requirements
Vulnerability assessment | Finding and rating weaknesses, usually without exploiting them. | identify, not exploit
Vulnerability scanning | Automated checking for known flaws. | scanner
Reveal vulnerabilities | A benefit of penetration testing: weaknesses are discovered. | benefit
Guard the reputation | A benefit: preventing breaches protects trust. | benefit
Reduce client-end attacks | A benefit: client-side weaknesses are found and fixed. | benefit
Red-team-oriented penetration testing approach | A realistic adversary simulation with goals, testing whether defenders detect and respond. | mimics real attacker
Goal-oriented approach | The test aims at specific objectives set by the client. | objectives
Compliance-oriented approach | The test checks conformity with standards. | standards
Red-team-oriented approach | The test behaves like a real adversary. | adversarial
Goal-oriented penetration testing approach | Testing built around agreed goals. | goals
Objective-oriented penetration testing approach | Testing measured by stated objectives. | objectives
Security audit | Checking whether security meets policies, standards and laws. | compliance check
Identifying weaknesses before malicious attackers exploit them | The main benefit of penetration testing. | proactive
Security control validation | Confirming defenses really work. | test controls
Defining the scope | Agreeing what is tested and the limits before starting. | planning
Scope definition | Listing included and excluded systems and methods. | boundaries
Performing activities outside the agreed scope | A violation the tester must never do. | not allowed
Reporting results | Giving findings and fixes to the client. | final report
Delivering results | Presenting and explaining the report. | hand over
Open Web Application Security Project | OWASP, source of web security guidance. | OWASP
Lateral movement assessment | Checking if access to one machine leads to others. | spread inside
Privilege assessment | Checking what level of rights was obtained. | access level
Information Systems Security Assessment Framework | ISSAF, a structured assessment framework. | ISSAF
Gray-box testing | Testing with partial knowledge, like a normal user account. | partial knowledge
NIST | The US standards institute that publishes security guides. | SP 800 series
ISSAF | A framework describing how to plan and run security assessments. | assessment framework
Pre-attack phase | Planning, reconnaissance and scanning before exploiting. | before attack
Attack phase | Exploiting weaknesses to gain access. | exploitation
Documenting phase | Recording what was done and found. | records
Reconnaissance and information gathering | Collecting facts about the target first. | recon
Host discovery | Finding which machines are alive. | ping sweep
Impact analysis | Estimating what damage a successful exploit would cause. | consequences
Port scanning | Finding open ports. | open ports
Service scanning | Identifying services and versions on those ports. | versions
Performing the penetration test | Carrying out the tests within scope. | execution
Post-attack phase | Cleaning up, restoring systems and reporting. | after attack
The testing objectives, available information, and scope | What decides the testing strategy. | strategy factors
Exploiting identified vulnerabilities | The main activity of the attack phase. | use flaws
OS fingerprinting | Identifying the operating system from its responses. | OS detection
Exploitation | Using a weakness to get access or cause impact. | break in
Post-exploitation | Actions after access: check privileges, data and further reach. | after access
Restore systems and remove temporary testing changes | Cleanup returning systems to the agreed state. | cleanup
Documentation | Accurate records of actions and evidence. | evidence
Reporting or post-attack phase | The closing stage where findings are communicated. | closing
National Institute of Standards and Technology | NIST, author of SP 800-115. | NIST
Organizational risks | Testing disrupts business processes or repeatedly triggers incident handling. | business disruption
Technical risks | Testing causes system or network failures. | outage
Legal and privacy risk | Testing accesses data or systems beyond authority. | law and privacy
Legal risks | Breaking laws or contracts during testing. | liability
Indirect testing | Proving a flaw exists without exploiting it. | evidence only
Direct testing | Actually exploiting the flaw. | real exploit
Delay the effect of a test | Arrange that any impact does not happen immediately, giving time to react. | safety guideline
Refrain from vulnerability exploitation | Stop after confirming the flaw. | do not exploit
A new application has been deployed | A reason to test again. | change trigger
Deployment of a new network architecture | A major change that calls for testing. | change trigger
Compliance issues | Testing activity conflicts with regulations or policy. | rules broken
Unexpected system interruptions and operational disruption | The result of poor coordination. | outages
Establish an emergency contact and stop-testing procedure | Agree who to call and when to stop before testing. | safety plan
Creating appropriate backups and recovery plans | Protects data in case testing causes damage. | backup first
No change in the organization’s policy | Not by itself a reason to test again. | no trigger
Pre-engagement interactions | PTES step 1: agree scope, rules and permission. | PTES 1
Threat modeling | PTES step 3: identify valuable assets, threats and likely attack paths. | PTES 3
Vulnerability analysis | PTES step 4: find and validate weaknesses. | PTES 4
Communication skills | Explaining findings clearly to technical and business people. | soft skill
Strong analytical and problem-solving skills | Working out how weaknesses connect. | reasoning
Obtain written authorization from the appropriate authority | The first thing required before testing. | permission first
Identify security weaknesses and report findings responsibly | The tester's core duty. | responsibility
CEH | Certified Ethical Hacker, an EC-Council certification. | certification
Networking, operating systems, and application security | Core knowledge a tester needs. | foundations
Analytical thinking | Breaking down information to find patterns and risk. | analysis
Effective communication | Making results understandable so action is taken. | clear reporting
Reporting testing incidents and unexpected impacts promptly | Accountability when something goes wrong. | tell immediately
Scope, methodology, findings, evidence, impact, and recommendations | What a complete test report contains. | report parts
Executive summary | A short non-technical summary for management. | for management
Technical findings | Detailed vulnerabilities with evidence and fixes. | for technical staff
PTES | Penetration Testing Execution Standard with seven phases from pre-engagement to reporting. | seven phases
Penetration Testing Execution Standard | The full name of PTES. | PTES
`);
(window.CONCEPT_FULL = window.CONCEPT_FULL || []).push(`
Title III | In the Digital Millennium Copyright Act (DMCA), Title III is the Computer Maintenance Competition Assurance Act: the owner of a computer program may copy it while maintaining or repairing the computer. In Sarbanes-Oxley, Title III is a different thing: corporate responsibility. | DMCA; copy for maintenance or repair
Title IX | In the Sarbanes-Oxley Act, Title IX raises the penalties for white-collar crimes, including failing to certify financial reports. | SOX; white-collar crime penalties
Australia | In questions about laws by country, remember Australia's main privacy law is the Privacy Act 1988. | Privacy Act 1988
Rainbow table attack | A rainbow table attack looks up a stolen hash in a huge table of precomputed hashes and their passwords, so cracking is very fast. Adding a unique salt to each password makes the tables useless. | precomputed hash table; defeated by salting
SOX | The Sarbanes-Oxley Act (SOX) is a 2002 US law that protects stakeholders and the public from accounting errors and fraud. Public companies must keep accurate financial records and internal controls, and top executives must personally certify the reports. | accounting errors and fraud; protects investors; US 2002; executives certify reports
Stealth virus | A virus that hides from antivirus software by intercepting the system's requests and showing a clean copy of the infected file, so it stays undetected. | hides from antivirus; intercepts system calls
NSLookup | A command-line tool that queries DNS servers for records. In its interactive mode, ls -d domain asks for a zone transfer, which works only if the server allows it. | DNS query tool; zone transfer
IPSEC | IPsec protects IP traffic at the network layer by authenticating and encrypting packets. It is widely used to build VPN tunnels between two devices or networks. | secure channel; VPN; network layer
Logic tier | The middle tier of an N-tier application. It applies the business rules and moves and processes data between the presentation tier and the data tier. | business logic; middle tier
IPv6 address resolution record | This is what a DNS AAAA record does: it maps a host name to an IPv6 address. An A record does the same for IPv4. | AAAA record; IPv6; A is IPv4
VCloud based | Cloud-based detection: antivirus collects data from many protected computers and analyzes it on the provider's servers instead of on your own device. The question bank spells it "VCloud based". | cloud analysis; data from many systems
A hacker prevents a legitimate user (or group of users) from accessing a service | This is how a denial-of-service attack works: the target is flooded or crashed so real users cannot use the service. Nothing needs to be stolen; availability is what is lost. | denial of service; availability lost
You attempt every single possibility until you exhaust all possible combinations or discover the password | This is a brute-force attack: every combination is tried until one works. It always succeeds eventually but takes very long for long, complex passwords. | brute force; all combinations
However, it is well-suited to securely negotiate keys for use with symmetric cryptography. | Asymmetric cryptography is slow, but it is good for safely agreeing on a secret key. SSL/TLS uses it for the key exchange, then switches to fast symmetric encryption for the data. | SSL/TLS handshake; key exchange then symmetric
`);
