// Study glossary for the Concept Reviewer, Modules 10–12. Written for study; not quoted from the sources.
(window.CONCEPT_GLOSSARY = window.CONCEPT_GLOSSARY || []).push(`
Access gateway layer | IoT layer that bridges devices and the network, handling message routing and protocol translation. | gateway; routing; first data handling; IoT architecture
Edge technology layer | IoT layer of sensors, RFID tags and devices that collect data. | sensors; devices; data collection; physical
Internet layer | IoT layer that carries data between endpoints over the network. | communication; transmission; device-to-cloud; IoT
Middleware layer | IoT layer that manages data and devices between hardware and applications. | data management; processing; device management; bridge
Application layer | The top IoT layer delivering services to users. | user services; smart home; dashboards; top layer
Hubs | Devices that repeat signals to all ports. | broadcast; layer 1; no filtering; repeater
Switches | Devices that forward frames by MAC address. | layer 2; MAC table; port forwarding; LAN
Bridges | Devices that connect network segments at layer 2. | segments; layer 2; filtering; join LANs
Gateways | Devices that connect different networks and translate protocols, linking IoT devices to the cloud. | protocol translation; entry point; connects networks; IoT
DDoS attack | Many compromised sources flood a target so it cannot serve users. | botnet; flood; unavailable; distributed
SDR-based attack | Using software-defined radio to intercept, replay or jam wireless signals. | software radio; replay; sniff; RF
Perturbation attacks | Disturbing a chip's operation to cause faults, also called fault injection. | induce errors; glitching; hardware; bypass checks
Rolling code attack | Capturing and jamming key fob codes to reuse a valid one later. | key fob; car remote; jam and replay; hopping code
Client impersonation | Pretending to be a legitimate client device to a service. | spoofed device; fake identity; access; IoT
DNS rebinding attack | Changing a domain's DNS answer so a browser reaches internal devices. | browser; internal network; same-origin bypass; DNS TTL
Jamming attack | Overwhelming radio frequencies with noise to block devices. | RF noise; block communication; DoS; wireless
Fault injection attack | Deliberately causing hardware faults to bypass security or leak data. | glitch; power or clock; laser; physical
Sybil attack | One attacker uses many fake identities to gain influence or confuse a network. | multiple identities; fake nodes; VANET; congestion illusion
Forged malicious device | A fake device inserted into the network in place of a real one. | rogue device; replacement; backdoor; physical access
Non-invasive attacks | Attacks that observe behavior without opening the chip, such as timing and power analysis. | no damage; side channel; observe; external
Network pivoting | Using a compromised device to reach other parts of the network. | lateral movement; stepping stone; internal; compromised device
Invasive attack | Physically opening a chip to probe or modify it. | decapsulation; microprobing; destructive; hardware
Frequency/voltage tampering | Altering clock frequency or supply voltage to induce faults. | clock glitch; voltage glitch; fault; hardware
Optical, EMFI, BBI | Fault injection using light, electromagnetic pulses or body bias. | laser; electromagnetic; substrate; fault injection
Temperature attack | Operating a chip outside its temperature range to cause errors. | heat or cold; faults; environment; hardware
Firmalyzer | A platform that analyzes IoT firmware for security problems. | firmware analysis; IoT; vulnerabilities; inventory
FortiNAC | Network access control that discovers and controls devices, including IoT. | NAC; visibility; segmentation; Fortinet
IDA Pro | An interactive disassembler for reverse engineering. | disassembler; decompiler; binary analysis; reversing
Level 2 | Purdue model level for supervisory control, such as HMIs and SCADA servers. | supervisory; HMI; control room; Purdue
Level 1 | Purdue level of basic control with PLCs and RTUs. | PLC; RTU; controllers; Purdue
Level 5 | Purdue level of the enterprise network. | enterprise; business IT; internet-facing; Purdue
Level 3 | Purdue level of site operations such as historians and production control. | site operations; historian; manufacturing; Purdue
Level 0 | Purdue level of the physical process: sensors and actuators. | field devices; sensors; actuators; Purdue
Network perimeter | The boundary between a trusted network and outside networks. | boundary; firewall; edge; trust
Critical infrastructure | Systems essential to society such as power and water, whose failure has serious impact. | power; water; essential services; national
Industrial protocols | Communication protocols used by control equipment, such as Modbus and DNP3. | Modbus; DNP3; PROFINET; often unauthenticated
Business network | The corporate IT network, separate from the control network. | enterprise IT; email; ERP; separate from OT
Zones and conduits | Grouping assets into security zones and controlling the paths between them. | IEC 62443; segmentation; controlled paths; zones
Industrial network | The network connecting control systems and field devices. | OT; control; automation; real time
Cloud | Remote computing resources delivered over a network on demand. | on demand; remote; scalable; internet
DCS | Distributed Control System: controllers spread across a plant working under central supervision. | distributed control; process industry; plant; continuous
PLC | Programmable Logic Controller: a rugged computer that controls machines. | controller; ladder logic; automation; field
SCADA | Supervisory Control and Data Acquisition: central monitoring and control of remote equipment. | supervisory; remote sites; HMI; telemetry
Spear phishing | Phishing tailored to a specific person or organization. | targeted email; personalized; research; attachment
Side-channel attack | Extracting secrets from physical or shared-resource clues such as timing or power. | timing; power; cache; leakage
Protocol abuse | Misusing industrial protocols that lack authentication to send harmful commands. | Modbus; unauthenticated; commands; OT
Malware attack | Using malicious software to damage or control systems. | infection; control; damage; delivery
Memory corruption | A flaw where memory is wrongly accessed or overwritten, such as buffer overflow. | overflow; use-after-free; crash; code execution
Code injection | Untrusted input is executed as code by an application. | inject; interpreter; execution; validation
Credential management | Weak handling of passwords and keys, such as hardcoded ones. | hardcoded; default; storage; rotation
Lack of authorization | The system does not check whether a user may perform an action. | permission check missing; privilege; access control; OT
Lack of authentication | The system does not verify identity before allowing access. | no login; anyone can connect; critical function; OT
Flowmon | A network monitoring and anomaly detection solution. | flow monitoring; anomaly; visibility; OT/IT
ForeScout | A platform for discovering and controlling devices on a network. | device visibility; NAC; agentless; IoT/OT
IaaS | Infrastructure as a Service: rented virtual machines, storage and networking. | virtual machines; infrastructure; you manage OS; AWS EC2
PaaS | Platform as a Service: a managed platform for building and running applications. | development platform; no OS management; deploy code; runtime
Function-as-a-service | Running individual functions on demand without managing servers. | FaaS; serverless; event-driven; pay per run
Identity-as-a-service | Cloud-delivered identity and access management. | IDaaS; SSO; MFA; directory
Security-as-a-service | Security functions delivered from the cloud. | SECaaS; antivirus; SIEM; subscription
Hybrid cloud | A combination of private and public clouds that work together. | mix; private and public; portability; flexibility
Multi cloud | Using services from more than one cloud provider. | several providers; avoid lock-in; redundancy; mix
Public cloud | Cloud services offered over the internet to the general public. | open to public; shared; provider owned; pay as you go
Private cloud | Cloud infrastructure used by a single organization. | single tenant; control; internal; dedicated
Cloud carrier | The intermediary that provides connectivity between providers and consumers. | network transport; connectivity; NIST actor; telecom
Cloud consumer | The person or organization that uses cloud services. | customer; user; subscribes; NIST actor
Cloud auditor | An independent party that assesses cloud services and controls. | independent assessment; compliance; NIST actor; audit
Community cloud | Cloud shared by organizations with common concerns. | shared community; same requirements; healthcare or government; joint
Cloud broker | An intermediary that manages and negotiates services between provider and consumer. | intermediation; aggregation; arbitrage; NIST actor
Cloud provider | The organization that makes cloud services available. | offers services; infrastructure; NIST actor; operates
Tier-4: Orchestrators | The container tier that deploys and manages containers across hosts. | Kubernetes; scheduling; tier 4; management
Tier-5: Hosts | The container tier of the machines that actually run containers. | host OS; runtime; tier 5; execution
Tier-2: Testing and accreditation systems | The container tier where images are validated and signed. | verify image; sign; tier 2; quality
Docker Registries | Stores that hold and distribute Docker images. | Docker Hub; push and pull; images; storage
Tier-3: Registries | The container tier that stores and distributes images. | image repository; tier 3; distribution; versions
Docker Daemon | The background service that builds and runs containers. | dockerd; background; manages objects; API requests
Docker Objects | Things Docker manages: images, containers, networks and volumes. | images; containers; networks; volumes
Client CLI | The command line used to send commands to Docker. | docker command; user interface; CLI; sends requests
Docker Client | The program users interact with, which talks to the daemon. | docker CLI; REST API; client side; commands
Server | In Docker Engine, the daemon process that does the work. | dockerd; server side; long running; engine
Rest API | The interface through which clients tell the Docker daemon what to do. | HTTP API; interface; client to daemon; programmatic
Dockerd | The Docker daemon process. | daemon; manages containers; server; engine
Kube-scheduler | Kubernetes control plane component that assigns pods to nodes. | schedule pods; choose node; resources; control plane
Etcd cluster | The distributed key-value store holding Kubernetes cluster state. | key-value; cluster state; configuration; control plane
Kube-controller-manager | Runs controllers that drive the cluster toward the desired state. | controllers; node and replication; reconcile; control plane
Cloud-controller-manager | Connects Kubernetes with the cloud provider's APIs. | cloud integration; load balancers; nodes; provider
Kubernetes | An open-source platform that automates deploying, scaling and managing containers. | orchestration; pods; scaling; open source
Fortify WebInspect | A dynamic web application security scanner. | DAST; web scanner; OpenText; testing
Metasploit | A framework for developing and running exploits in authorized testing. | exploitation framework; payloads; modules; pen testing
Automatic bin packing | Kubernetes places containers on nodes to use resources efficiently. | resource requests; placement; efficiency; scheduling
Self-healing | Kubernetes restarts or replaces failed containers automatically. | restart; replace; health checks; resilience
Service discovery | Containers find each other through DNS names or addresses provided by the platform. | DNS; load balancing; find services; networking
Automated rollouts and rollbacks | Gradually applying changes and reverting if they fail. | deployment; rollback; zero downtime; desired state
Containers | Isolated running instances of images that share the host kernel. | isolation; lightweight; instance; shared kernel
Images | Read-only templates used to create containers. | template; layers; Dockerfile; immutable
Networking | The part of Docker that connects containers to each other and the outside. | bridge; overlay; drivers; connectivity
Sandbox | In the container network model, the isolated network stack of a container. | CNM; interfaces; routing table; isolation
IPAM Drivers | Docker drivers that manage IP address allocation for networks. | IP address management; subnets; allocation; drivers
Network | In the container network model, a group of endpoints that can communicate. | CNM; connected endpoints; bridge; segment
Endpoint | In the container network model, the interface joining a sandbox to a network. | CNM; virtual interface; connection point; veth
Wrapping attack | Altering a signed SOAP message while keeping the signature valid. | XML signature wrapping; SOAP; TLS bypass; forged request
Man-in-the-cloud attack | Stealing or planting cloud sync tokens to access a victim's cloud files. | sync token; Dropbox-like; no password; files
Cloud hopper attack | Compromising managed service providers to reach their customers. | MSP; supply chain; hop to clients; espionage
Cloud cryptojacking | Secretly using cloud resources to mine cryptocurrency. | mining; stolen compute; high bills; malware
Cloudborne attack | Planting a firmware backdoor on bare-metal cloud servers that survives reassignment. | bare metal; BMC firmware; persistence; reprovisioning
Cross-guest VM breaches | Attacking other virtual machines on the same host. | co-resident VM; shared hardware; isolation failure; side channel
lazys3 | A script that searches for open Amazon S3 buckets by name. | S3 enumeration; buckets; AWS; recon
Aircrack-ng | A suite for auditing Wi-Fi security, including WEP and WPA cracking. | wireless audit; WEP/WPA; capture; cracking
Nimbostratus | A tool for fingerprinting and exploiting Amazon cloud infrastructure. | AWS; fingerprinting; credentials; exploitation
ICS Exploitation Framework | A framework for testing industrial control systems. | ICS/SCADA; exploitation; PLC; testing
Harden the policies of token expiration | A cloud countermeasure that limits how long access tokens stay valid. | short-lived tokens; expiry; countermeasure; reduce misuse
Penetration testing | An authorized simulated attack that exploits weaknesses to show real impact. | authorized; exploit; real-world simulation; evaluate security
Compliance-oriented penetration testing | Testing driven by the requirements of regulations or standards. | regulation; PCI DSS; checklist; compliance
Vulnerability assessment | Identifying and rating weaknesses, usually without exploiting them. | find and rank; no exploitation; scanning; report
Vulnerability scanning | Automated checking of systems for known flaws. | automated; known vulnerabilities; scanner; signatures
Reveal vulnerabilities | A benefit of penetration testing: it uncovers weaknesses. | benefit; discover flaws; visibility; fix
Guard the reputation | A benefit: preventing breaches protects the organization's image. | benefit; trust; avoid breach; image
Reduce client-end attacks | A benefit: testing finds weaknesses that affect client systems. | benefit; endpoints; browsers; prevention
Red-team-oriented penetration testing approach | An adversarial, goal-based test that mimics real attackers against the organization. | adversary simulation; detect and respond; stealth; realistic
Goal-oriented approach | Testing built around specific objectives set by the organization. | defined goals; target outcome; business objective; focused
Compliance-oriented approach | Testing that checks conformity with standards and laws. | requirements; audit; regulation; coverage
Red-team-oriented approach | Testing that behaves like a real adversary. | adversarial; mimic attacker; blue team; realistic
Goal-oriented penetration testing approach | A test centered on achieving agreed goals. | objectives; success criteria; scope; focused
Objective-oriented penetration testing approach | A test measured against stated objectives. | objectives; targeted; outcome; planned
Security audit | A check of whether security controls and practices meet policies and standards. | compliance; policies; evidence; review
Identifying weaknesses before malicious attackers exploit them | The main benefit of penetration testing. | proactive; early discovery; remediation; benefit
Security control validation | Confirming that existing defenses actually work. | verify controls; effectiveness; test defenses; assurance
Defining the scope | Agreeing what will be tested and its limits before work starts. | boundaries; targets; rules; planning
Scope definition | Setting the systems, methods and exclusions of a test. | in scope; out of scope; agreement; planning
Performing activities outside the agreed scope | A violation that a tester must avoid. | unauthorized; legal risk; boundary; never do
Reporting results | Communicating findings and recommendations after testing. | report; findings; client; remediation
Delivering results | Handing over the report and explaining it to the client. | deliverable; presentation; next steps; closure
Open Web Application Security Project | OWASP, the community producing web security guidance. | OWASP; Top 10; web; open
Lateral movement assessment | Checking whether access to one system leads to others. | pivot; internal spread; post-exploitation; reach
Privilege assessment | Determining the level of rights obtained after access. | access level; admin or user; post-exploitation; escalation
Information Systems Security Assessment Framework | ISSAF, a structured framework for security assessments. | ISSAF; OISSG; assessment phases; framework
Gray-box testing | Testing with partial knowledge, such as a normal user account. | partial information; limited credentials; mix; insider view
NIST | The US National Institute of Standards and Technology, which publishes security standards and guides. | US institute; SP 800 series; standards; guidance
ISSAF | Information Systems Security Assessment Framework for planning and conducting tests. | framework; OISSG; methodology; assessment
Pre-attack phase | The first phase: planning, reconnaissance and scanning. | information gathering; recon; scanning; before exploitation
Attack phase | The phase where weaknesses are exploited to gain access. | exploitation; compromise; escalate; execute
Documenting phase | Recording findings and activities. | records; evidence; notes; report preparation
Reconnaissance and information gathering | Collecting facts about the target before attacking. | recon; OSINT; pre-attack; footprinting
Host discovery | Finding which systems are alive on a network. | ping sweep; live hosts; scanning; inventory
Impact analysis | Determining what damage a successful exploit could cause. | consequences; business impact; severity; risk
Port scanning | Finding open ports on a system. | open ports; TCP/UDP; Nmap; services
Service scanning | Identifying services and versions behind open ports. | version detection; banners; applications; ports
Performing the penetration test | Carrying out the testing within scope using gathered information. | execution; testing; network details; within scope
Post-attack phase | The final phase: cleanup, restoration and reporting. | clean up; restore state; remove artifacts; report
The testing objectives, available information, and scope | The factors that decide which testing strategy to use. | strategy choice; goals; knowledge; boundaries
Exploiting identified vulnerabilities | The core activity of the attack phase. | attack phase; use flaws; gain access; proof
OS fingerprinting | Identifying a target's operating system from its responses. | OS detection; TTL; TCP stack; Nmap
Exploitation | Using a vulnerability to gain access or impact. | exploit; access; attack phase; proof of concept
Post-exploitation | What is done after access: assess privileges, data and further reach. | after access; persistence; pivot; value
Restore systems and remove temporary testing changes | Cleanup that returns the environment to its agreed state. | cleanup; artifacts; accounts; restore
Documentation | Keeping accurate records of actions, evidence and findings. | records; evidence; traceability; report
Reporting or post-attack phase | The closing stage where findings are communicated. | final stage; report; cleanup; recommendations
National Institute of Standards and Technology | NIST, author of SP 800-115 on security testing. | NIST; US; standards; SP 800-115
Organizational risks | Risks of disrupting business processes or incident handling during a test. | business disruption; continuity; false alarms; people
Technical risks | Risks that testing causes failures or outages in systems. | crash; downtime; network interruption; damage
Legal and privacy risk | Risk of breaking law or privacy duties, such as accessing data without authority. | personal data; unauthorized access; liability; law
Legal risks | Risk of violating laws or contracts during testing. | liability; authorization; contracts; lawsuit
Indirect testing | Gathering evidence that a flaw exists without exploiting it directly. | evidence only; no exploitation; safer; infer
Direct testing | Actually exploiting a vulnerability to prove its impact. | exploit; proof; higher risk; real effect
Delay the effect of a test | A safety guideline: arrange tests so their effect does not happen immediately. | postpone impact; safety; time to react; guideline
Refrain from vulnerability exploitation | A safety guideline: stop at confirming the flaw. | do not exploit; avoid damage; safety; guideline
A new application has been deployed | A situation that calls for a new penetration test. | trigger; change; new software; retest
Deployment of a new network architecture | A major change that should be followed by testing. | trigger; infrastructure change; retest; new design
Compliance issues | Problems meeting regulations or standards because of testing activities. | regulation; policy breach; standards; penalties
Unexpected system interruptions and operational disruption | What can happen when testing is not coordinated. | outage; poor coordination; business impact; risk
Establish an emergency contact and stop-testing procedure | A precaution so testing can be halted quickly if harm occurs. | emergency contact; stop condition; safety; communication
Creating appropriate backups and recovery plans | A precaution that protects data if testing goes wrong. | backup; recovery; precaution; rollback
No change in the organization’s policy | Not a reason on its own to run a new test. | no trigger; unchanged; distractor; policy
Pre-engagement interactions | PTES phase for agreeing scope, rules, authorization and communication. | PTES 1; contract; scope; rules of engagement
Threat modeling | PTES phase that identifies important assets, threats and likely attack paths. | PTES 3; assets; attackers; priorities
Vulnerability analysis | PTES phase that discovers and validates weaknesses. | PTES 4; find flaws; validate; attack paths
Communication skills | The ability to explain findings clearly to technical and non-technical people. | explain; business language; report; soft skill
Strong analytical and problem-solving skills | The ability to reason through systems and connect weaknesses. | analysis; troubleshooting; tester quality; logic
Obtain written authorization from the appropriate authority | The first requirement before any testing. | permission; signed; legal; before testing
Identify security weaknesses and report findings responsibly | The core professional duty of a tester. | responsibility; ethics; report; confidential
CEH | Certified Ethical Hacker, an EC-Council certification. | EC-Council; certification; ethical hacking; credential
Networking, operating systems, and application security | The core technical knowledge a tester needs. | technical foundation; TCP/IP; Linux/Windows; web
Analytical thinking | Breaking down findings to see relationships and risk. | reasoning; patterns; problem solving; tester skill
Effective communication | Conveying results and risks so people can act. | clarity; stakeholders; report; soft skill
Reporting testing incidents and unexpected impacts promptly | Accountability when something goes wrong during a test. | accountability; notify; incident; honesty
Scope, methodology, findings, evidence, impact, and recommendations | What a complete penetration test report contains. | report contents; sections; proof; remediation
Executive summary | A short, non-technical overview of results for management. | management; high level; business risk; summary
Technical findings | The detailed section describing each vulnerability and how it was proven. | details; evidence; reproduction; fixes
PTES | Penetration Testing Execution Standard, with seven phases from pre-engagement to reporting. | seven phases; standard; methodology; engagement
Penetration Testing Execution Standard | The full name of PTES. | PTES; seven phases; methodology; standard
`);
