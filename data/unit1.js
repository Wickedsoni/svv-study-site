/* Unit 1 — Introduction to Information Storage and Management */
ISM.units.push({
n:1, short:'Storage basics', color:'var(--u1)',
title:'Introduction to Information Storage and Management',
blurb:'Data vs information, how storage architecture evolved, the data centre and its core elements, classic vs virtualised vs cloud storage, host/connectivity/storage components, disk drives, RAID and intelligent storage systems.',
big:{
 line:'Unit 1 answers three questions: <b>what</b> are we storing and why does it matter, <b>where</b> does it live (the data centre), and <b>how</b> is the storage box built inside. Almost every Part B question in Unit 1 is one of these three.',
 groups:[
  {name:'What we store and why', idea:'Data becomes information when processed. Its volume keeps growing, so storage moved from "disk inside each server" to shared, networked, then virtual and cloud storage.', topics:['ism-intro','evolution']},
  {name:'Where it lives: the data centre', idea:'Five core elements (application, DBMS, host, network, storage) must meet seven requirements (availability, security, scalability, performance, integrity, capacity, manageability). The hospital case tests exactly this.', topics:['data-center','classic-virtual-cloud','case-studies']},
  {name:'How storage is built inside', idea:'A request travels host → connectivity → storage. The storage end is disks, grouped by RAID, inside an intelligent array with a cache.', topics:['components','disk-drive','raid','iss']}
 ],
 overlaps:[
  {ids:['evolution','classic-virtual-cloud'], note:'Both walk from DAS to networked to virtual to cloud. <b>Evolution</b> is the history (server-centric → information-centric, DAS → SAN/NAS → CAS/unified). <b>Classic/virtual/cloud</b> compares the three environments that exist today. If asked "evolution", tell the timeline; if asked "evaluate architectures", make the comparison table.'},
  {ids:['data-center','components'], note:'The data-centre <b>core elements</b> are the 5 big blocks of the whole data centre. <b>Physical/logical components</b> zoom into one path inside it: host (CPU, memory, HBA) + connectivity (bus, port, cable, protocol) + storage (disk), plus software (OS, LVM, file system). Same parts, different zoom level.'},
  {ids:['raid','iss'], note:'RAID is <b>one function inside</b> the intelligent storage system (it lives in the back end/controller). Questions on ISS want front end + cache + back end + disks; questions on RAID want levels, striping/mirroring/parity and penalties.'},
  {ids:['disk-drive','iss'], note:'Disk performance (seek, latency, transfer) is the problem; the ISS cache is the fix. A cache "hit" avoids the mechanical delay completely.'},
  {ids:['classic-virtual-cloud','ism-intro'], note:'Cloud appears again as all of Unit 5. In Unit 1 you only need: what it is, why it matters for storage, and how it differs from classic and virtualised storage.'},
  {ids:['case-studies','data-center'], note:'The hospital Part C (asked 4 times) is the data-centre topic applied: list the 5 core elements for that hospital, then the storage team\'s challenges against the 7 requirements.'}
 ]},
map: D.tree('Unit 1 — Information Storage & Management',[
  {t:'What & why',leaves:['Data vs information','Types of data','Info life cycle','Evolution DAS→cloud']},
  {t:'Data centre',leaves:['5 core elements','7 requirements','Managing storage','Classic/virtual/cloud']},
  {t:'Inside storage',leaves:['Host + connectivity','Disk drive','RAID','Intelligent array']},
  {t:'Practice (T1, T2)',leaves:['Hospital case','Acme Telecom RAID']}
]),
topics:[
/* ------------------------------------------------------------------ */
{id:'ism-intro', title:'Data, Information, Storage & ISM',
 sum:'What data and information are, types of data, why storage matters, the information life cycle and the key challenges of managing information.',
 syl:'Introduction to Information Storage Management',
 imp:'H', why:'Asked 3 times: May 2025 Q21a, May 2026 Q21a and Q21b (categories of data, data storage mechanism for varieties of data), plus Jul 2025 Q21a and Nov 2024 Q21b (information life cycle).',
 L:{
  simple:'<b>Data</b> is raw facts (numbers, text, images). <b>Information</b> is data that has been processed so it means something and helps a decision. <b>Storage</b> is where data is kept so it can be used again. <b>Information Storage Management (ISM)</b> is the job of storing, protecting, sharing and managing that data through its whole life, cheaply and safely.',
  terms:[['Structured data','Data in rows and columns with a fixed format (a database table). Easy to search.'],['Unstructured data','Data without a fixed row/column shape: emails, photos, videos, PDFs. About 80–90% of all data.'],['Semi-structured data','Has some tags but no fixed table (JSON, XML).'],['Metadata','"Data about data": file name, size, owner, date.'],['Information Lifecycle Management (ILM)','Managing data from creation to deletion so that its storage cost matches its current value.']],
  analogy:'Think of the <b>Gallery app</b> on your phone. Each photo file is <i>data</i>. When Google Photos groups them into "Trip to Goa, March" with faces and places, that is <i>information</i> — processed data you can act on. The phone storage, the SD card and Google\'s cloud are the <i>storage</i>. Deciding to move 3-year-old photos to the cloud and keep recent ones on the phone is <i>ILM</i>.',
  keys:[
   '<b>Data → information → knowledge:</b> raw facts are processed (sorted, summarised, analysed) to give information; businesses use it to decide.',
   '<b>Types of data:</b> structured (databases, spreadsheets) and unstructured (email, images, video, documents). Unstructured is the larger and faster-growing share.',
   '<b>Categories by origin (common exam list):</b> personal (photos, mail), business (orders, invoices), scientific/medical (X-rays, sensor data), multimedia, and machine/log data.',
   '<b>Why data keeps growing:</b> more digital devices, cheaper storage, more apps that create data (IoT, social media), and laws that require keeping records.',
   '<b>Storage options by medium:</b> magnetic disk (HDD), solid-state (SSD — fastest, costliest per GB), magnetic tape (cheapest, used for archive), optical disc.',
   '<b>Virtuous cycle of information:</b> more data → better information → better decisions/services → more users → even more data.',
   '<b>Information life cycle:</b> create → protect (backup/replicate) → access/use → migrate (to cheaper tier) → archive → dispose. Value of data falls over time, so storage cost should fall too.',
   '<b>Key challenges in managing information:</b> exploding volume, many data types, 24×7 availability demand, security and privacy rules, and keeping cost down as data ages.'
  ],
  more:`<table><tr><th>Varieties of data</th><th>Example</th><th>Best storage mechanism</th></tr>
<tr><td>Structured</td><td>Bank transactions in Oracle/MySQL</td><td>Block storage (SAN or DAS) — fast, random I/O</td></tr>
<tr><td>Unstructured files</td><td>Office documents, project files</td><td>File storage (NAS) — shared over the network</td></tr>
<tr><td>Fixed content / rich media</td><td>X-rays, videos, scanned records</td><td>Object storage / CAS — kept unchanged, found by ID</td></tr>
<tr><td>Old, rarely used</td><td>7-year-old invoices</td><td>Tape or cloud archive — cheapest per GB</td></tr></table>`,
  formula:[],
  mn:'<b>"D-I-S-M"</b> — <b>D</b>ata (raw) → <b>I</b>nformation (processed) → <b>S</b>tored → <b>M</b>anaged. Life cycle: <b>"Create, Protect, Use, Move, Archive, Delete" = "CP-UMAD"</b> ("see-pee you mad").',
  two:'Data is a collection of raw facts; information is data processed into a meaningful form that supports decisions. Data may be structured (rows and columns, e.g. a database) or unstructured (email, images, video). ISM is the management of storage infrastructure so that data is stored, protected, available and cost-effective through its life cycle.',
  long:[['Define data, information, storage','one line each with an example'],['Types/categories of data','structured vs unstructured table; list personal, business, medical, multimedia, machine data'],['Diagram','data → processing → information → decisions (virtuous cycle) OR the life-cycle circle'],['Storage mechanism for each variety','table: structured → block/SAN, files → NAS, fixed content → object/CAS, archive → tape/cloud'],['Key challenges','growth, variety, availability, security, cost'],['Conclusion','why ISM matters to a business (e.g. hospital, bank)']],
  mistakes:[['Using "data" and "information" as synonyms','The exam asks the difference. Data = raw; information = processed and meaningful.'],['Saying unstructured data is "useless"','It is just harder to search. It is the biggest share of business data.'],['Listing only HDD as storage','Also mention SSD, tape, optical and cloud, with cost/speed trade-off.']],
  check:[['Is a CSV of sales numbers data or information?','Data (raw facts). A chart showing "sales fell 20% in March" is information.'],['Which storage suits X-ray images that never change?','Object-based / content-addressed storage (fixed content), or archive tier as they age.'],['Name the stages of the information life cycle.','Create, protect, access/use, migrate, archive, dispose.']]
 },
 dg:[{svg:D.cycle(['Create','Protect (backup)','Access & use','Migrate to cheaper tier','Archive','Dispose'],{center:'Information life cycle'}),cap:'Information life cycle: value falls with time, so storage cost should fall too'},
     {svg:D.flow(['Raw data (facts)','Process (sort, analyse)','Information','Decisions & better services','More users → more data'],{cols:5,bw:140,bh:66,loop:true}),cap:'Virtuous cycle of information'}],
 qs:[
  {q:'Define data and list the categories of data with examples.', m:'8 marks', a:`<p><b>Data</b> = raw facts; <b>information</b> = processed data with meaning. Categories: <b>structured</b> (bank DB rows), <b>unstructured</b> (emails, PDFs, photos), <b>semi-structured</b> (JSON/XML). By origin: personal, business, medical/scientific (X-rays), multimedia (video), machine/log (sensor, app logs). Add the storage-mechanism table and the virtuous-cycle diagram for full marks.</p>`},
  {q:'Narrate the data storage mechanism with respect to varieties of data.', m:'8 marks', a:`<p>Match each variety to a mechanism: structured → block storage (DAS/SAN) for fast random I/O; shared files → NAS (file-level, NFS/CIFS); fixed content → object storage/CAS (data + metadata + unique ID); cold data → tape/cloud archive. Explain block vs file vs object access in one line each, draw the table, and note ILM moves data down the tiers as it ages.</p>`},
  {q:'Discuss the virtuous information cycle and the information life cycle with an example.', m:'8 marks', a:`<p>Virtuous cycle: data → information → better decisions/services → more users → more data (e.g. a food-delivery app: more orders → better recommendations → more orders). Life cycle: create → protect → use → migrate → archive → dispose (e.g. a patient record: very active during treatment, archived after discharge, deleted after the legal retention period). Draw both cycles.</p>`}
 ]},

/* ------------------------------------------------------------------ */
{id:'evolution', title:'Evolution of Storage Architecture',
 sum:'From server-centric (DAS) to information-centric storage: SAN, NAS, IP SAN, CAS/object, unified and cloud.',
 syl:'Evolution of Storage Architecture',
 imp:'H', why:'Jul 2025 Q21b (evolution + data-centre elements), Jul 2025 Q26 Part C (evolution in a heterogeneous data centre), and an MCQ in May 2026 ("began with DAS").',
 L:{
  simple:'At first each server had its own disks inside it (<b>server-centric</b>). That wasted space and made sharing hard. So storage moved out of the server into shared boxes on a network (<b>information-centric</b>): first SAN, then NAS, IP SAN, object/CAS, unified storage and finally cloud storage.',
  terms:[['DAS (Direct-Attached Storage)','Disks connected directly to one server (inside it or by a cable). Not shared over a network.'],['SAN (Storage Area Network)','A dedicated high-speed network (usually Fibre Channel) that gives servers block-level access to shared storage.'],['NAS (Network-Attached Storage)','A file server appliance on the normal LAN that shares files using NFS/CIFS.'],['Block vs file access','Block = the server sees raw "disk blocks" and puts its own file system on them; file = the server asks for a file by name.'],['Islands of storage','Each server owns its storage, so free space on one server cannot help another.']],
  analogy:'Early Android phones stored everything on the phone itself (DAS). Then came the SD card shared between apps, then a family NAS at home, then Google Drive where every device sees the same files (cloud). Each step made the data <b>less tied to one device</b>.',
  keys:[
   '<b>Server-centric (DAS) problems:</b> islands of storage, poor utilisation, no sharing, each server managed separately, downtime to add disks, limited scalability.',
   '<b>Information-centric idea:</b> storage is pooled and managed centrally; servers connect to it over a network; capacity can be given to any server on demand.',
   '<b>Timeline:</b> DAS → SAN (Fibre Channel, block) → NAS (file sharing over IP) → IP SAN (iSCSI, block over Ethernet) / FCoE → CAS & object storage (fixed content) → unified storage (block + file + object in one box) → virtualised and cloud storage.',
   '<b>Driving forces:</b> data growth, need for 24×7 availability, centralised management, lower cost per GB, consolidation.',
   '<b>Benefits gained:</b> high utilisation, central backup, scalability, better availability, lower total cost of ownership (TCO).'
  ],
  more:`<table><tr><th>Stage</th><th>Access</th><th>Network</th><th>Typical use</th></tr>
<tr><td>DAS</td><td>Block</td><td>None (SCSI/SAS/SATA cable)</td><td>Single server, small office</td></tr>
<tr><td>FC SAN</td><td>Block</td><td>Fibre Channel</td><td>Databases, mission-critical apps</td></tr>
<tr><td>NAS</td><td>File</td><td>Ethernet (TCP/IP)</td><td>Shared files, home directories</td></tr>
<tr><td>IP SAN (iSCSI, FCIP)</td><td>Block</td><td>Ethernet (TCP/IP)</td><td>Low-cost SAN, remote replication</td></tr>
<tr><td>CAS / object</td><td>Object (ID)</td><td>IP</td><td>Fixed content, archives, web-scale data</td></tr>
<tr><td>Unified</td><td>Block + file + object</td><td>FC + IP</td><td>Mixed workloads in one box</td></tr>
<tr><td>Cloud</td><td>Any, as a service</td><td>Internet</td><td>Pay-per-use, elastic</td></tr></table>`,
  formula:[],
  mn:'<b>"Don\'t Sell New Iphones, Call Uncle Cloud"</b> — <b>D</b>AS → <b>S</b>AN → <b>N</b>AS → <b>I</b>P SAN → <b>C</b>AS/object → <b>U</b>nified → <b>Cloud</b>.',
  two:'Storage evolved from server-centric DAS, where each server owned its disks (islands of storage), to information-centric architectures where pooled storage is shared over a network: FC SAN (block), NAS (file), IP SAN (block over IP), CAS/object, unified storage and cloud storage. This improved utilisation, sharing, scalability and central management.',
  long:[['Server-centric architecture','diagram of servers each with own disks; list its limits'],['Information-centric architecture','diagram of servers → network → shared storage array; benefits'],['Timeline table','DAS, SAN, NAS, IP SAN, CAS/object, unified, cloud — access type and use'],['Driving forces','growth, availability, consolidation, cost'],['Conclusion','storage is now a shared, virtualised service']],
  mistakes:[['Putting NAS before SAN in the timeline','Commercial networked storage began with FC SAN (block); NAS (file) followed. Both are "networked storage", so either order is accepted if you explain, but DAS is always first.'],['Saying DAS is obsolete','DAS is still used (laptops, single servers); it is just not shared.'],['Mixing block and file','SAN/IP SAN/DAS give blocks; NAS gives files; object storage gives objects by ID.']],
  check:[['What is an "island of storage"?','Storage owned by one server that no other server can use, even when it has free space.'],['Which architecture gives file-level access over Ethernet?','NAS.'],['Evolution of storage architecture began with?','DAS (server-centric storage).']]
 },
 dg:[{svg:D.compare({title:'Server-centric (DAS)',items:['Each server has its own disks','Islands of storage, poor utilisation','No sharing; managed one by one','Adding disks needs downtime']},{title:'Information-centric',items:['Servers share a pooled storage array','Storage network (SAN / NAS / IP)','Central management and backup','Capacity given on demand, scalable']},{mid:'→'}),cap:'From server-centric to information-centric storage'},
     {svg:D.flow(['DAS','FC SAN (block)','NAS (file)','IP SAN / FCoE','CAS & object','Unified','Cloud'],{cols:7,bw:110,bh:56,size:12}),cap:'Timeline of storage architecture'}],
 qs:[
  {q:'Explain the evolution of storage architecture and list the key data-centre elements.', m:'8 marks', a:`<p>Server-centric DAS → information-centric networked storage (draw both). Timeline: DAS, FC SAN, NAS, IP SAN, CAS/object, unified, cloud (table). Key data-centre elements: <b>application, DBMS, host/compute, network, storage</b> (one line each). End with the 7 requirements: availability, security, scalability, performance, data integrity, capacity, manageability.</p>`}
 ]},

/* ------------------------------------------------------------------ */
{id:'data-center', title:'Data Centre Infrastructure: Core Elements & Requirements',
 sum:'The 5 core elements of a data centre, the 7 key requirements, and the activities of managing storage infrastructure.',
 syl:'Data Centre Infrastructure; key data center elements',
 imp:'H', why:'Core of the hospital Part C (Nov 2023, May 2025, Nov 2025, May 2026), Jul 2025 Q21b, May 2025 Q24a (management activities) and 2 MCQs.',
 L:{
  simple:'A <b>data centre</b> is a building or room that holds the computers, storage, network gear, power backup and cooling an organisation needs to run its applications. Five <b>core elements</b> work together for every request, and they must meet seven <b>requirements</b> (like always available and secure).',
  terms:[['Host / compute','The server that runs the application (CPU, memory, OS).'],['DBMS','Database Management System — software that stores and fetches structured data (Oracle, MySQL).'],['SLA (Service-Level Agreement)','A promise to users, e.g. "X-ray opens in under 2 seconds, 99.9% of the time".'],['Provisioning','Giving storage capacity to a server or application.'],['TCO','Total Cost of Ownership — buying plus running cost over the system\'s life.']],
  analogy:'Ordering food on <b>Zomato</b>: the app you tap is the <b>application</b>; the restaurant menu database is the <b>DBMS</b>; Zomato\'s servers are the <b>hosts</b>; the internet and Zomato\'s internal network are the <b>network</b>; and the disks holding orders and menus are <b>storage</b>. If any one of the five fails, your order fails.',
  keys:[
   '<b>Five core elements:</b> (1) <b>Application</b> — the program users work with; (2) <b>DBMS</b> — organises data in tables; (3) <b>Host/server</b> — runs app and DBMS; (4) <b>Network</b> — connects clients to servers and servers to storage; (5) <b>Storage</b> — keeps data persistently (disk arrays, tape).',
   '<b>Order-processing example (from your notes):</b> client enters order → application sends request to DBMS → DBMS uses the server OS to read/write → OS sends I/O over the network to the storage array → storage writes to physical disks → confirmation comes back.',
   '<b>Seven key requirements:</b> availability, security, scalability, performance, data integrity, capacity, manageability.',
   '<b>Other data-centre parts:</b> power backup (UPS, generators), cooling, fire suppression, physical security.',
   '<b>Managing storage infrastructure — three activities:</b> <b>monitoring</b> (health, capacity, performance, security), <b>reporting</b> (capacity use, chargeback, performance trends), <b>provisioning</b> (allocating storage). Management covers people, the facility and the technology.'
  ],
  more:`<table><tr><th>Requirement</th><th>Meaning</th><th>Hospital example</th></tr>
<tr><td>Availability</td><td>Data reachable when needed</td><td>Doctors can open X-rays 24×7</td></tr>
<tr><td>Security</td><td>Only authorised access</td><td>Patient privacy laws</td></tr>
<tr><td>Scalability</td><td>Grow without disruption</td><td>More scans each year</td></tr>
<tr><td>Performance</td><td>Fast response</td><td>X-ray loads in seconds</td></tr>
<tr><td>Data integrity</td><td>Data is correct, unchanged</td><td>Scan never corrupted (parity, checksums)</td></tr>
<tr><td>Capacity</td><td>Enough space, used well</td><td>6 TB array not running out</td></tr>
<tr><td>Manageability</td><td>Easy to run, automated</td><td>Small IT team can manage it</td></tr></table>`,
  formula:[],
  mn:'Core elements <b>"A DB Has No Storage"</b> — <b>A</b>pplication, <b>DB</b>MS, <b>H</b>ost, <b>N</b>etwork, <b>S</b>torage. Requirements <b>"A SSP-DCM"</b>: "<b>A S</b>afe <b>S</b>peedy <b>P</b>hone <b>D</b>oesn\'t <b>C</b>rash <b>M</b>uch" — <b>A</b>vailability, <b>S</b>ecurity, <b>S</b>calability, <b>P</b>erformance, <b>D</b>ata integrity, <b>C</b>apacity, <b>M</b>anageability.',
  two:'The five core elements of a data centre are the application, DBMS, host (server), network and storage. They must meet seven requirements: availability, security, scalability, performance, data integrity, capacity and manageability. Storage infrastructure is managed through monitoring, reporting and provisioning.',
  long:[['Definition of a data centre','facility with compute, storage, network, power, cooling'],['Five core elements','one line each + the order-processing flow diagram'],['Seven requirements','table with an example per requirement'],['Managing storage infrastructure','monitoring, reporting, provisioning; people–facility–technology'],['Apply to the scenario','if a case is given (hospital, college), fill each element with the case\'s real parts']],
  mistakes:[['Listing "printer, keyboard" as core elements','MCQ trap. Core element = storage array, server, network, DBMS, application.'],['Forgetting DBMS','Many students list 4. The textbook list is 5.'],['Confusing integrity with security','Integrity = data not altered/corrupted; security = only the right people get access.']],
  check:[['Which core element provides the logic for computing operations?','The server (host) — Nov 2025 MCQ.'],['Name the seven data-centre requirements.','Availability, security, scalability, performance, data integrity, capacity, manageability.'],['What are the three storage management activities?','Monitoring, reporting and provisioning.']]
 },
 dg:[{svg:D.graph({w:760,h:230,label:'order processing',nodes:[
   {id:'c',x:70,y:115,shape:'rect',w:110,h:50,label:'Client (order entry)',f:1},
   {id:'a',x:210,y:115,shape:'rect',w:110,h:50,label:'Application',f:2},
   {id:'d',x:350,y:115,shape:'rect',w:110,h:50,label:'DBMS',f:3},
   {id:'h',x:490,y:115,shape:'rect',w:110,h:50,label:'Host / server OS',f:4},
   {id:'n',x:620,y:60,shape:'rect',w:110,h:44,label:'Network (LAN/SAN)',f:5},
   {id:'s',x:690,y:170,shape:'rect',w:120,h:54,label:'Storage array → disks',f:6}],
  edges:[['c','a'],['a','d'],['d','h'],['h','n'],['n','s']],
  notes:[{x:380,y:210,t:'Every request passes through all five core elements — one failure stops the order',max:90}]}),cap:'Core elements of a data centre in an order-processing system'},
  {svg:D.hub('Data-centre requirements',['Availability','Security','Scalability','Performance','Data integrity','Capacity','Manageability']),cap:'Seven key requirements'}],
 qs:[
  {q:'With an example illustrate the functionalities of the core elements of a data centre in a business process.', m:'8 marks', a:`<p>Use the order-processing example: client → application → DBMS → host OS → network → storage array → disks, and back. Define each element in one line, draw the flow, then list the 7 requirements with one example each.</p>`},
  {q:'Explain the storage infrastructure management activities for a college office setting.', m:'8 marks', a:`<p><b>Monitoring</b> (is the file server up? disks near full? slow?), <b>reporting</b> (monthly capacity used by each department, backup success report, chargeback to departments), <b>provisioning</b> (create a share for the new admissions team, extend the exam-cell volume). Add: storage allocation to a new server (create RAID set → LUN → mask/zone → host discovers, formats, mounts), security management (user accounts, access rights) and a short table of monitored parameters: accessibility, capacity, performance, security.</p>`}
 ]},

/* ------------------------------------------------------------------ */
{id:'classic-virtual-cloud', title:'Storage in Classic, Virtualised and Cloud Environments',
 sum:'How storage architecture differs in a classic (physical) data centre, a virtualised one and the cloud; types of virtualisation.',
 syl:'Evaluate storage architectures and key data center elements in classic, virtualized and cloud environments',
 imp:'M', why:'May 2025 Q21b (sharing files between host and VM), Nov 2024 MCQs on virtualised storage, and background for the Part C "heterogeneous data centre" question.',
 L:{
  simple:'In a <b>classic</b> data centre each application runs on its own physical server with its own storage. In a <b>virtualised</b> one, software (a hypervisor) splits one physical server into many virtual machines (VMs) and pools disks into virtual volumes. In the <b>cloud</b>, all of this is offered as a service over the internet that you rent by use.',
  terms:[['Virtualisation','Using software to make one physical resource look like many (or many look like one).'],['Hypervisor','Software that creates and runs virtual machines (VMware ESXi, Hyper-V, KVM).'],['Virtual machine (VM)','A software computer with its own OS that runs on a hypervisor.'],['Storage virtualisation','Pooling many physical disks/arrays so they look like one logical storage resource.'],['Thin provisioning','Giving a VM/host a large logical size but using physical space only when data is written.']],
  analogy:'An <b>Android emulator</b> in Android Studio is a virtual machine: one laptop runs several "phones". Each emulator thinks it has its own storage, but it is really a file on your laptop disk. That is compute + storage virtualisation. Running your tests on <b>Firebase Test Lab</b> instead — real devices you rent per minute — is the cloud model.',
  keys:[
   '<b>Classic:</b> one app per physical server; DAS or SAN storage; low utilisation (often 10–20%); scaling needs new hardware.',
   '<b>Virtualised:</b> hypervisor runs many VMs per server; VM disks are files (e.g. VMDK) on shared storage (SAN/NAS datastore); enables VM migration, high utilisation, thin provisioning, snapshots.',
   '<b>Cloud:</b> pooled, virtualised resources offered on demand, self-service, elastic, pay-per-use (details in Unit 5).',
   '<b>Types of virtualisation (from notes):</b> hardware, operating-system, server, storage virtualisation (plus network and application/desktop virtualisation).',
   '<b>Sharing files between host and VM:</b> shared folders in the hypervisor, a network share (NFS/SMB) mounted inside the VM, a shared virtual disk, or copy/paste/drag via guest tools.',
   '<b>Key elements change:</b> compute becomes VMs, network becomes virtual switches/VLANs, storage becomes datastores and virtual volumes — but the 5 core elements and 7 requirements still apply.'
  ],
  more:`<table><tr><th></th><th>Classic</th><th>Virtualised</th><th>Cloud</th></tr>
<tr><td>Compute</td><td>Physical server per app</td><td>Many VMs per server</td><td>VMs/containers rented on demand</td></tr>
<tr><td>Storage</td><td>DAS or LUN per server</td><td>Shared datastore, virtual disks</td><td>Storage as a service (block/file/object)</td></tr>
<tr><td>Utilisation</td><td>Low</td><td>High</td><td>High (provider pools for many tenants)</td></tr>
<tr><td>Scaling</td><td>Buy hardware (weeks)</td><td>Create VM (minutes)</td><td>Self-service, elastic (seconds)</td></tr>
<tr><td>Cost model</td><td>CapEx</td><td>CapEx, better use</td><td>OpEx, pay per use</td></tr></table>`,
  formula:[],
  mn:'<b>"Phone → Emulator → Test Lab"</b>: Classic = one real phone per app; Virtualised = many emulators on one laptop; Cloud = rent devices by the minute. Virtualisation types: <b>"HOSS"</b> — <b>H</b>ardware, <b>O</b>S, <b>S</b>erver, <b>S</b>torage.',
  two:'In a classic environment each application runs on a dedicated physical server with its own storage, giving low utilisation. Virtualisation uses a hypervisor to run many VMs on one server and pools storage into shared datastores and virtual volumes. Cloud delivers these pooled, virtualised resources as on-demand, self-service, pay-per-use services over a network.',
  long:[['Define each environment','classic, virtualised, cloud'],['Comparison table','compute, storage, utilisation, scaling, cost'],['Virtualisation types','hardware, OS, server, storage (+ network)'],['Storage in a virtualised environment','datastores, virtual disks, thin provisioning, VM migration'],['Diagram','three-column layers diagram']],
  mistakes:[['Saying virtualisation = cloud','Virtualisation is a technology; cloud is a service model that uses it (plus self-service, metering, elasticity).'],['Forgetting storage virtualisation','The question is about storage; mention virtual disks, datastores, pooling and thin provisioning.']],
  check:[['Primary goal of storage architecture in a virtualised environment?','Reduce hardware dependency (Nov 2024 MCQ).'],['Key advantage of virtualised storage in cloud?','Improved scalability and resource allocation (Nov 2024 MCQ).'],['Name two ways to share files between a host and a VM.','Hypervisor shared folders; mounting an NFS/SMB network share in the VM.']]
 },
 dg:[{svg:D.layers([['Classic','Virtualised','Cloud'],['App on its own server','Many VMs on a hypervisor','Self-service portal, pay per use'],['DAS / LUN per server','Shared datastore + virtual disks','Pooled storage as a service'],['Low utilisation, slow scaling','High utilisation, VM migration','Elastic, multi-tenant']],{W:660,lh:46}),cap:'Storage in classic, virtualised and cloud environments'}],
 qs:[
  {q:'Summarise the process of sharing files between a host and a virtual machine.', m:'8 marks', a:`<p>Methods: (1) hypervisor <b>shared folders</b> (VirtualBox/VMware guest tools map a host folder into the VM); (2) <b>network share</b> — host exports an SMB/NFS share, VM mounts it over the virtual network; (3) <b>shared virtual disk</b> attached to both; (4) drag-and-drop/clipboard via guest tools; (5) cloud/NAS share both reach. Steps for (1): install guest additions → define shared folder (path, name, read-only/auto-mount) → mount inside guest → set permissions. Mention security (read-only where possible) and performance (network share is slower than local virtual disk).</p>`}
 ]},

/* ------------------------------------------------------------------ */
{id:'components', title:'Physical & Logical Components of a Storage Infrastructure',
 sum:'Host (CPU, memory, I/O), connectivity (bus, port, cable, protocols), storage, and the logical layer: OS, device driver, LVM, file system; mapping user files to disk.',
 syl:'Physical and logical components of a storage infrastructure including storage subsystems',
 imp:'H', why:'Nov 2025 Q21a (physical vs logical components and mismatches), several MCQs on LVM, LUN, inode, physical volumes (May 2025, Jul 2025, Nov 2025).',
 L:{
  simple:'Storing a file involves <b>physical</b> parts you can touch (the server\'s CPU and memory, the HBA card, cables, ports, disks) and <b>logical</b> parts that are software (the operating system, device drivers, the volume manager and the file system). The logical layer turns "save report.pdf" into "write blocks 5000–5100 on disk 3".',
  terms:[['HBA (Host Bus Adapter)','A card in the server that connects it to storage (like a network card, but for storage).'],['Bus','The path that carries data inside a computer (e.g. PCIe).'],['Protocol','The agreed language for talking to storage: IDE/ATA, SCSI, SATA, SAS, Fibre Channel, iSCSI.'],['LVM (Logical Volume Manager)','Software that groups physical disks into volume groups and cuts them into flexible logical volumes.'],['LUN (Logical Unit Number)','The ID of a logical disk that a storage array presents to a host.'],['File system','Software structure that organises files and folders on a volume (NTFS, ext4). Uses inodes/metadata.'],['Inode','A record holding a file\'s metadata and where its blocks are. Every file has a unique inode.']],
  analogy:'In an Android app, you call <code>File("report.pdf").writeBytes(...)</code>. That is the <b>file system</b> view. Underneath, the kernel driver turns it into block writes on the phone\'s flash chip (the <b>physical</b> part). <b>LVM</b> is like Android\'s storage manager combining internal storage and an "adopted" SD card into one space you can resize.',
  keys:[
   '<b>Host physical components:</b> CPU, memory (RAM, cache), I/O devices (keyboard, NIC, HBA). Host logical components: applications, OS, device drivers, LVM, file system.',
   '<b>Connectivity — physical:</b> <b>bus</b> (system, PCI/PCIe), <b>port</b> (where a cable plugs in), <b>cable</b> (copper or optical fibre). Bus width and clock decide speed. Data moves serially (one bit at a time) or in parallel.',
   '<b>Connectivity — logical (protocols):</b> PCI/PCIe (inside host), IDE/ATA and SATA (cheap, desktop), SCSI and SAS (servers, high reliability), Fibre Channel (SAN), iSCSI/FCoE (over Ethernet).',
   '<b>Storage:</b> disks (HDD/SSD), arrays of disks, tape, optical — the storage subsystem may be an intelligent array with its own controller and cache.',
   '<b>LVM terms:</b> physical volume (a disk or partition) → volume group (pool of PVs) → logical volume (what the file system sits on). Lets you resize, stripe, mirror and concatenate without knowing hardware details.',
   '<b>Mapping user files to disk:</b> file → file-system blocks → LVM logical extents → physical extents on PVs → disk sectors (LBA).',
   '<b>Mismatches hurt efficiency:</b> e.g. file-system block size ≠ array stripe size (extra I/Os), misaligned partitions, too many small LUNs (management overhead), wrong RAID for the workload, file system larger than the LUN using thin provisioning (sudden out-of-space).'
  ],
  formula:[],
  mn:'Physical connectivity <b>"BPC" = "Bus, Port, Cable"</b> ("Big Phone Charger"). Logical stack top-down <b>"All Old Drivers Love Files"</b> — <b>A</b>pplication, <b>O</b>S, <b>D</b>evice driver, <b>L</b>VM, <b>F</b>ile system (then physical disk).',
  two:'Physical components of a storage infrastructure are the host (CPU, memory, I/O devices like the HBA), connectivity (bus, port, cable) and storage devices. Logical components are software: applications, operating system, device drivers, logical volume manager and file system. Protocols such as SCSI, SAS, SATA, FC and iSCSI define how host and storage communicate.',
  long:[['Physical components','host: CPU, memory, I/O; connectivity: bus, port, cable; storage devices'],['Logical components','OS, device driver, LVM (PV→VG→LV), file system (inode, metadata)'],['Protocols','table: PCIe, ATA/SATA, SCSI/SAS, FC, iSCSI'],['Mapping user files to disk','flow diagram file → FS blocks → LV extents → PV extents → disk sectors'],['Mismatches and their effect','block/stripe size, misalignment, LUN sprawl, wrong RAID, thin-provisioning surprises'],['Conclusion','efficiency needs both layers tuned together']],
  mistakes:[['Calling the file system "hardware"','It is logical (software) even though it lives on disk.'],['Mixing up PV and LV','Physical volumes are disks/partitions used to build logical volumes (Jul 2025 MCQ).'],['Thinking LVM needs device IDs','LVM writes its own metadata on the disks, so it can rebuild volumes even if device IDs change (May 2025 MCQ).']],
  check:[['What creates and controls host-level logical storage?','The Logical Volume Manager (Nov 2025 MCQ).'],['What is concatenation in LVM?','Filling one physical volume completely before writing to the next in a logical volume (Jul 2025 MCQ).'],['Every file or directory has a unique…?','Inode (Jul 2025 MCQ).']]
 },
 dg:[{svg:D.layers(['Application (e.g. hospital PACS app)','Operating system + file system (NTFS / ext4, inodes)','Logical Volume Manager: LV ← VG ← PVs','Device driver + HBA (protocol: SCSI / FC / iSCSI)','Connectivity: bus → port → cable','Storage: array → RAID group → physical disks'],{W:620,lh:44}),cap:'Logical (top) to physical (bottom) components of the I/O path'},
     {svg:D.flow(['User file','File-system blocks','Logical extents (LV)','Physical extents (PV)','Disk sectors (LBA)'],{cols:5,bw:125,bh:60}),cap:'Mapping user files to disk storage'}],
 qs:[
  {q:'Examine the interaction between physical storage devices (HDDs/SSDs) and logical components (volumes, LUNs, file systems) in a storage infrastructure. Analyse how mismatches can affect system efficiency.', m:'8 marks', a:`<p><b>Physical:</b> disks (HDD: mechanical, slower; SSD: flash, fast random I/O) inside an array, grouped into RAID sets. <b>Logical:</b> the array carves RAID sets into <b>LUNs</b>; the host sees each LUN as a disk; the <b>LVM</b> groups LUNs (PVs) into volume groups and logical volumes; the <b>file system</b> organises files in blocks on the LV. Draw the layer stack.</p><p><b>Mismatches:</b> (1) FS block size vs RAID stripe size — small random writes on RAID 5 cause read-modify-write penalty; (2) misaligned partitions — one I/O spans two stripes, doubling disk work; (3) putting a write-heavy DB LUN on slow SATA/RAID 6 — latency; (4) thin LUN over-commit — sudden out-of-space; (5) too many tiny LUNs — admin overhead and wasted capacity; (6) SSD wasted on cold data. Fix: match block/stripe sizes, align partitions, tier data, monitor capacity.</p>`},
  {q:'Elaborate the process of mapping user files to disk storage.', m:'4–8 marks', a:`<p>Files are created by users/apps → the file system maps each file to <b>file-system blocks</b> (via inode/metadata) → blocks map to <b>logical extents</b> of the logical volume → the LVM maps logical extents to <b>physical extents</b> on physical volumes → the OS/driver sends block I/O to the disk, which maps to <b>sectors</b> by logical block address (LBA). Draw the 5-box flow.</p>`}
 ]},

/* ------------------------------------------------------------------ */
{id:'disk-drive', title:'Disk Drive Components & Performance',
 sum:'Platter, spindle, read/write head, actuator, controller; tracks, sectors, cylinders, zoned bit recording, LBA; service time = seek + rotational latency + transfer; IOPS.',
 syl:'Physical components of a storage infrastructure (storage subsystems — disk drives)',
 imp:'M', why:'Never a long question in the 2021 papers, but a favourite of the 2018 papers (IOPS numerical, May 2022; disk components, Jun 2025/Jun 2023) and it explains why caches and RAID exist.',
 L:{
  simple:'A hard disk stores data magnetically on spinning <b>platters</b>. A <b>head</b> on an arm moves to the right <b>track</b> (seek), waits for the right <b>sector</b> to spin under it (rotational latency) and then reads or writes (transfer). Adding those three times gives the <b>service time</b> of one I/O.',
  terms:[['Platter','A flat round disk coated with magnetic material; data is on both surfaces.'],['Spindle','The motor shaft that spins all platters together at a fixed RPM (e.g. 7,200, 15,000).'],['Track / sector / cylinder','Track = a ring on a platter; sector = smallest addressable part of a track (usually 512 bytes or 4 KB); cylinder = the same track on every platter.'],['Seek time','Time to move the head to the correct track.'],['Rotational latency','Time waiting for the sector to rotate under the head; on average half a rotation.'],['IOPS','Input/Output operations Per Second.']],
  analogy:'Like a <b>vinyl record player</b> with the needle on an arm: moving the needle to the right song = seek; waiting for the song\'s start to come round = rotational latency; playing it = transfer. An SSD is like a music app — it jumps to any song instantly (no moving parts).',
  keys:[
   '<b>Components:</b> platter, spindle, read/write head (flies a few nanometres above the platter; touching it = <i>head crash</i>), actuator arm assembly, drive controller board (firmware, buffer).',
   '<b>Physical structure:</b> tracks, sectors, cylinders. <b>Zoned bit recording (ZBR):</b> outer tracks are longer, so they get more sectors; tracks are grouped into zones (zone 0 = outermost, fastest).',
   '<b>Logical Block Addressing (LBA):</b> the OS sees a simple list of numbered blocks; the controller translates LBA to cylinder/head/sector.',
   '<b>Service time</b> Ts = seek time + rotational latency + transfer time.',
   '<b>Seek types:</b> full stroke (innermost to outermost), average (1/3 of full stroke), track-to-track.',
   '<b>Utilisation law:</b> as a disk gets busier, response time rises sharply: R = Ts / (1 − U). Keep disks under ~70% busy.',
   '<b>Rule:</b> number of disks needed = the larger of (capacity needed ÷ disk size) and (IOPS needed ÷ IOPS per disk).'
  ],
  formula:[
   {f:'Ts = Seek time + Rotational latency + Transfer time',sym:[['Ts','service time for one I/O'],['Rotational latency','½ × (60 ÷ RPM) seconds'],['Transfer time','I/O size ÷ transfer rate']],ex:'Seek 5 ms, 7,200 RPM, 64 KB I/O, 40 MB/s. Latency = 0.5 × 60 000/7 200 = <b>4.17 ms</b>. Transfer = 64 KB ÷ 40 MB/s = 64 ÷ 40 960 s = <b>1.56 ms</b>. Ts = 5 + 4.17 + 1.56 = <b>10.73 ms</b>.'},
   {f:'Max IOPS = 1 ÷ Ts ; practical IOPS ≈ 0.7 × (1 ÷ Ts)',sym:[['0.7','keep disk ≤70% utilised so response time stays low']],ex:'1 ÷ 0.01073 s = <b>93.2 IOPS</b> maximum; at 70% utilisation ≈ <b>65 IOPS</b>.'},
   {f:'Response time R = Ts ÷ (1 − U)',sym:[['U','utilisation (0 to 1)']],ex:'Ts = 10.73 ms, U = 0.7 → R = 10.73 ÷ 0.3 = <b>35.8 ms</b>. At U = 0.96, R = 268 ms — why busy disks feel slow.'}],
  mn:'Disk parts <b>"People Spin Heads And Controllers"</b> — <b>P</b>latter, <b>S</b>pindle, <b>H</b>ead, <b>A</b>ctuator, <b>C</b>ontroller. Service time <b>"SRT"</b> = <b>S</b>eek + <b>R</b>otate + <b>T</b>ransfer ("Seek, Rotate, Take").',
  two:'A disk drive consists of platters, spindle, read/write heads, actuator arm assembly and a controller board. Data is laid out in tracks, sectors and cylinders and addressed by LBA. Disk service time = seek time + rotational latency + data transfer time; IOPS = 1/service time, and response time grows as utilisation rises (R = Ts/(1−U)).',
  long:[['Components','labelled drive diagram, one line per part'],['Physical structure','track, sector, cylinder, ZBR, LBA'],['Performance factors','seek (full, average, track-to-track), rotational latency, transfer rate'],['Formulas + numerical','Ts, IOPS, R = Ts/(1−U)'],['Conclusion','why caches, RAID striping and SSDs are used']],
  mistakes:[['Using full rotation for latency','Average rotational latency is <b>half</b> a rotation.'],['Mixing MB and Mb','Transfer rates are usually MB/s (bytes). Check the question.'],['Forgetting ms conversion','60 ÷ RPM gives seconds per rotation; multiply by 1000 for ms.']],
  check:[['Average rotational latency of a 15,000 RPM disk?','0.5 × 60 000/15 000 = 2 ms.'],['What is a head crash?','The head touches the platter surface, damaging the magnetic coating and data.'],['Why are outer tracks faster under ZBR?','They hold more sectors, so more data passes under the head per rotation.']]
 },
 dg:[{svg:D.svg(640,250,`
  <ellipse cx="170" cy="130" rx="140" ry="52" fill="var(--dg-a2)" stroke="var(--dg-stroke)" stroke-width="1.5"/>
  <ellipse cx="170" cy="130" rx="95" ry="35" fill="none" stroke="var(--dg-stroke)" stroke-dasharray="4 3"/>
  <ellipse cx="170" cy="130" rx="55" ry="20" fill="none" stroke="var(--dg-stroke)" stroke-dasharray="4 3"/>
  <circle cx="170" cy="130" r="8" fill="var(--dg-a6)" stroke="var(--dg-stroke)"/>
  <line x1="300" y1="60" x2="210" y2="118" stroke="var(--accent)" stroke-width="5" stroke-linecap="round"/>
  <circle cx="300" cy="60" r="10" fill="var(--dg-a4)" stroke="var(--dg-stroke)"/>
  <polygon points="203,114 216,118 207,126" fill="var(--bad)"/>
  ${D.txt(170,205,'Platter (tracks = rings)',{size:12,max:30})}${D.txt(170,148,'Spindle',{size:11})}
  ${D.txt(330,40,'Actuator arm',{size:12})}${D.txt(232,100,'R/W head',{size:11,color:'var(--bad)'})}
  ${D.box(390,30,230,40,'Seek: move head to track',{fill:1,size:12})}${D.box(390,80,230,40,'Rotational latency: wait ½ turn',{fill:2,size:12})}
  ${D.box(390,130,230,40,'Transfer: read/write the data',{fill:3,size:12})}${D.box(390,185,230,44,'Ts = seek + latency + transfer',{fill:'var(--accent-soft)',bold:true,size:12.5})}`,'disk drive'),cap:'Disk drive parts and the three parts of service time'}],
 qs:[
  {q:'The average I/O size of an application is 64 KB. Disk: average seek 5 ms, 7,200 rpm, transfer rate 40 MB/s. Find the maximum IOPS and explain the relation between utilisation and IOPS.', m:'10 marks (2018 paper)', a:`<p>Latency = 0.5 × 60/7200 s = 4.17 ms; transfer = 64 KB ÷ 40 MB/s = 1.56 ms; Ts = 5 + 4.17 + 1.56 = <b>10.73 ms</b>. Max IOPS = 1/Ts = <b>93.2</b>. As utilisation rises, queueing grows: R = Ts/(1−U). At 70% utilisation the disk should be planned for ≈ <b>65 IOPS</b> (R ≈ 35.8 ms); pushing to 96% makes R ≈ 268 ms. So plan disks for ~70% utilisation, and add disks (striping) for more IOPS.</p>`},
  {q:'Explain the key components of a disk drive and the factors that affect disk drive performance.', m:'8–12 marks', a:`<p>Parts: platter, spindle, R/W head, actuator arm, controller (draw). Structure: tracks, sectors, cylinders, ZBR, LBA. Performance: seek time (full stroke, average, track-to-track), rotational latency (½ rotation, depends on RPM), data transfer rate (internal and external), controller/buffer, utilisation (R = Ts/(1−U)). Add the worked Ts example.</p>`}
 ]},

/* ------------------------------------------------------------------ */
{id:'raid', title:'RAID: Implementation, Techniques and Levels',
 sum:'Why RAID; hardware vs software RAID; striping, mirroring, parity; RAID 0, 1, 1+0, 3, 5, 6; capacity, write penalty, hot spare.',
 syl:'RAID (and T2: Design RAID — real-life scenario business application for Acme Telecom)',
 imp:'H', why:'Nov 2024 Q21a (RAID for a telecom business app) + syllabus practice T2 + 4 MCQs (RAID 0 = striping; highest protection RAID 6; RAID in business = redundancy).',
 L:{
  simple:'<b>RAID</b> (Redundant Array of Independent Disks) combines several disks so they act as one. It can make storage <b>faster</b> (spread data across disks = striping), <b>safer</b> (keep a copy = mirroring, or keep maths to rebuild = parity), or both.',
  terms:[['Striping','Splitting data into chunks (strips) and writing them across several disks in parallel.'],['Mirroring','Writing the same data to two disks.'],['Parity','An extra block computed with XOR from the data blocks; if one disk fails its data can be recalculated.'],['Hot spare','An idle disk that automatically replaces a failed one and gets rebuilt.'],['Write penalty','Extra disk I/Os the RAID level needs for one host write.'],['Degraded mode','The array keeps working after a disk failure, but slower and less protected until rebuilt.']],
  analogy:'Your team\'s Android project: <b>striping</b> = splitting a big feature across 4 developers so it finishes 4× faster (but if one leaves, the feature breaks). <b>Mirroring</b> = two developers keep identical copies of the code (Git clone) — safe but double effort. <b>Parity</b> = keeping a checksum so a lost file can be rebuilt from the others.',
  keys:[
   '<b>Implementation:</b> <b>software RAID</b> (host OS does it — cheap, uses host CPU) vs <b>hardware RAID</b> (a RAID controller card or the array controller — faster, OS-independent).',
   '<b>RAID 0</b> — striping, no protection. Fastest, 100% capacity; one disk fails → all data lost. Min 2 disks.',
   '<b>RAID 1</b> — mirroring. 50% capacity, survives one disk failure, write penalty 2. Min 2 disks.',
   '<b>RAID 1+0 (10)</b> — mirror pairs, then stripe across pairs. Fast and safe; best for write-heavy OLTP databases. Min 4 disks, 50% capacity.',
   '<b>RAID 3</b> — byte-level striping with a <i>dedicated</i> parity disk; good for large sequential I/O (video streaming).',
   '<b>RAID 5</b> — block striping with <i>distributed</i> parity. (n−1)/n capacity, survives 1 failure, write penalty 4. Good for read-heavy, general apps. Min 3 disks.',
   '<b>RAID 6</b> — two distributed parities (P and Q). Survives <b>2</b> failures, write penalty 6, (n−2)/n capacity. Best protection of the common levels. Min 4 disks.',
   '<b>Hot spare</b> and rebuild: after a failure the hot spare is filled using mirror/parity; during rebuild performance drops.'
  ],
  more:`<table><tr><th>Level</th><th>Min disks</th><th>Usable</th><th>Survives</th><th>Write penalty</th><th>Read</th><th>Write</th><th>Use</th></tr>
<tr><td>0</td><td>2</td><td>100%</td><td>0</td><td>1</td><td>Very good</td><td>Very good</td><td>Temp/scratch, video editing cache</td></tr>
<tr><td>1</td><td>2</td><td>50%</td><td>1</td><td>2</td><td>Good</td><td>Good</td><td>OS disks, logs</td></tr>
<tr><td>1+0</td><td>4</td><td>50%</td><td>1 per pair</td><td>2</td><td>Very good</td><td>Very good</td><td>OLTP databases, billing</td></tr>
<tr><td>3</td><td>3</td><td>(n−1)/n</td><td>1</td><td>4</td><td>Good (sequential)</td><td>Fair</td><td>Streaming, backup</td></tr>
<tr><td>5</td><td>3</td><td>(n−1)/n</td><td>1</td><td>4</td><td>Good</td><td>Fair</td><td>File/web servers, email</td></tr>
<tr><td>6</td><td>4</td><td>(n−2)/n</td><td>2</td><td>6</td><td>Good</td><td>Poor</td><td>Large-disk archives, critical data</td></tr></table>`,
  formula:[
   {f:'Usable capacity: RAID0 = n·C · RAID1/10 = n·C/2 · RAID5 = (n−1)·C · RAID6 = (n−2)·C',sym:[['n','number of disks'],['C','capacity of one disk']],ex:'6 × 1 TB disks: RAID 0 = 6 TB; RAID 1+0 = 3 TB; RAID 5 = 5 TB (83%); RAID 6 = 4 TB (67%).'},
   {f:'Disk load (IOPS) = Reads + (Write penalty × Writes)',sym:[['Penalty','RAID 0 = 1, RAID 1/10 = 2, RAID 5 = 4, RAID 6 = 6']],ex:'App needs 5,200 IOPS, 60% read. Reads = 3,120, writes = 2,080. RAID 5: 3,120 + 4 × 2,080 = <b>11,440 IOPS</b>. RAID 1+0: 3,120 + 2 × 2,080 = <b>7,280 IOPS</b>. With 180 IOPS per disk: RAID 5 needs ⌈11,440/180⌉ = <b>64 disks</b>, RAID 1+0 needs ⌈7,280/180⌉ = 41 → <b>42</b> (even).'},
   {f:'Parity: P = D1 ⊕ D2 ⊕ D3 ; lost D2 = P ⊕ D1 ⊕ D3',sym:[['⊕','XOR (1 if bits differ)']],ex:'D1=1010, D2=0110, D3=1100 → P = 1010⊕0110 = 1100, ⊕1100 = <b>0000</b>. If D2 is lost: 0000 ⊕ 1010 ⊕ 1100 = <b>0110</b> ✓.'}],
  mn:'<b>"0 = Zero safety, 1 = One copy, 5 = Five-finger parity spread, 6 = Six hands catch two drops"</b>. Write penalty <b>"1-2-4-6"</b> for RAID 0-1-5-6 ("one, two, buckle my shoe… 4, 6").',
  two:'RAID combines multiple disks into one logical unit to improve performance and/or protection using striping, mirroring and parity. Common levels: RAID 0 (striping, no protection), RAID 1 (mirroring), RAID 1+0 (striped mirrors), RAID 5 (striping with distributed parity, survives one failure) and RAID 6 (dual parity, survives two failures).',
  long:[['Why RAID','disk failures, performance limits of one disk'],['Implementation','software vs hardware RAID; RAID array components (controller, RAID group, logical arrays)'],['Techniques','striping, mirroring, parity with one diagram each'],['Levels','RAID 0, 1, 1+0, 3, 5, 6 — diagram of RAID 5 + comparison table'],['Write penalty / capacity numerical','one worked example'],['Recommendation for the scenario','e.g. telecom: RAID 1+0 for billing DB, RAID 5 for CRM files, RAID 6 for archive, hot spares']],
  mistakes:[['Saying RAID is a backup','RAID protects against disk failure, not deletion, corruption or site disaster. You still need backup.'],['RAID 5 with a dedicated parity disk','That is RAID 3/4. RAID 5 <b>distributes</b> parity.'],['RAID 0 "redundant"','RAID 0 has no redundancy; the "R" in RAID is not true for level 0.'],['Mirroring = 1+0','RAID 1 alone is just a mirror; 1+0 adds striping across mirrors.']],
  check:[['Which RAID gives the highest protection: 0, 1, 5 or 6?','RAID 6 (survives two disk failures) — Jul 2025 MCQ.'],['RAID 0 provides?','Striping (May 2026 MCQ).'],['Usable space of RAID 5 with 5 × 2 TB?','(5−1) × 2 = 8 TB.']]
 },
 dg:[{svg:D.raid([{label:'Disk 1',blocks:['A1','A4','A7','P4']},{label:'Disk 2',blocks:['A2','A5','P3','A10']},{label:'Disk 3',blocks:['A3','P2','A8','A11']},{label:'Disk 4',blocks:['P1','A6','A9','A12']}],{title:'RAID 5 — striping with distributed parity',note:'Parity (P) rotates across disks; any one disk can fail and be rebuilt by XOR'}),cap:'RAID 5 layout'},
     {svg:D.raid([{label:'Disk 1',blocks:['A1','A3','A5']},{label:'Disk 2',blocks:['A1 (m)','A3 (m)','A5 (m)']},{label:'Disk 3',blocks:['A2','A4','A6']},{label:'Disk 4',blocks:['A2 (m)','A4 (m)','A6 (m)']}],{title:'RAID 1+0 — mirror pairs, striped',note:'Stripe A1, A2… across pairs; each pair is a mirror'}),cap:'RAID 1+0'},
     {svg:D.raid([{label:'Disk 1',blocks:['A1','A3','A5']},{label:'Disk 2',blocks:['A2','A4','A6']}],{title:'RAID 0 — striping only',note:'Fast, but one failure loses everything'}),cap:'RAID 0'}],
 qs:[
  {q:'Analyse the role of RAID in enhancing the performance and reliability of a business application for a telecom company. Discuss how different RAID levels can be applied to balance its needs.', m:'8 marks', a:`<p><b>Role:</b> striping spreads I/O over many disks (performance); mirroring/parity survive disk failures (reliability); hot spares cut exposure time. <b>Acme Telecom mapping:</b> call-detail/billing database (heavy random writes, must not go down) → <b>RAID 1+0</b>; customer CRM and web content (read-heavy) → <b>RAID 5</b>; long-term call records and archives on large disks → <b>RAID 6</b> (two-failure protection during long rebuilds); temporary analytics scratch space → RAID 0; OS boot disks → RAID 1. Add a table with level, capacity, write penalty, use; include one write-penalty calculation, and close with: RAID is not backup — add replication and backup.</p>`},
  {q:'Explain RAID levels 0, 1, 5 and 6 with neat diagrams and compare them.', m:'8–12 marks', a:`<p>Draw each layout (strips, mirrors, P, P+Q), give min disks, capacity, failures tolerated, write penalty, best use (comparison table above).</p>`}
 ]},

/* ------------------------------------------------------------------ */
{id:'iss', title:'Intelligent Storage Systems & Storage Provisioning',
 sum:'Front end, cache, back end and physical disks; read/write with cache (hits, misses, write-back, write-through); cache management and protection; LUNs, MetaLUNs, LUN masking; traditional vs virtual (thin) provisioning; high-end vs midrange arrays.',
 syl:'RAID and intelligent storage systems — Intelligent Storage Array',
 imp:'H', why:'Nov 2025 Q21b (cache READ/WRITE operations), and 2018 papers (cache parameters, flushing, virtual vs traditional provisioning); 3 MCQs (buffer cache, LUN length, storage provisioning).',
 L:{
  simple:'An <b>intelligent storage system</b> is a storage array with its own "brain": a controller with an operating system, a large <b>cache</b> (fast memory) and RAID. It receives I/O from hosts at the <b>front end</b>, serves it from <b>cache</b> if possible, and talks to the disks through the <b>back end</b>.',
  terms:[['Cache','Fast semiconductor memory (RAM) in the array that holds recently used data and pending writes.'],['Read hit / miss','Hit = requested data is already in cache (fast). Miss = must read from disk.'],['Write-back cache','Write is confirmed as soon as it is in cache; written to disk later. Fast, needs cache protection.'],['Write-through cache','Write goes to disk first, then confirmed. Safer, slower.'],['Flushing','Writing "dirty" (changed) cache pages to disk.'],['LUN masking','Array-side rule saying which host may see which LUN.'],['Thin (virtual) provisioning','Host sees a big LUN, but physical space is taken from a shared pool only when data is written.']],
  analogy:'Android\'s <b>Glide/Coil image cache</b>: the first time an image loads it comes from the network (read miss, slow); next time it comes from memory cache (read hit, instant). A Room DB with <b>write-ahead logging</b> confirms your insert quickly and writes to the main file later — like write-back cache.',
  keys:[
   '<b>Four components:</b> front end (ports + front-end controllers, command queuing), cache, back end (back-end ports + controllers, RAID, error detection), physical disks.',
   '<b>Read with cache:</b> host request → if in cache = <b>read hit</b> (sent immediately) → else <b>read miss</b>: back end reads disk, places data in cache, then sends to host. <b>Prefetch/read-ahead</b> loads the next blocks for sequential reads.',
   '<b>Write with cache:</b> <b>write-back</b> — data placed in cache, acknowledgement sent at once, de-staged to disk later; <b>write-through</b> — written to disk, then acknowledged. Large writes may bypass cache (<b>write-aside</b>).',
   '<b>Cache structure:</b> data store divided into pages; tag RAM tracks where each page belongs on disk and whether it is dirty.',
   '<b>Cache management:</b> LRU (evict least recently used) and MRU (evict most recently used). <b>Flushing</b> governed by watermarks: idle flushing (between low and high watermark), high-watermark flushing, forced flushing (cache full).',
   '<b>Cache protection:</b> cache mirroring (each write kept in two cache boards) and cache vaulting (batteries keep power while dirty data is dumped to vault disks on power failure).',
   '<b>Provisioning:</b> RAID set → LUNs (traditional/thick) or thin LUNs from a storage pool; <b>MetaLUN</b> joins LUNs to grow a LUN; <b>LUN masking</b> controls host access.',
   '<b>Array classes:</b> high-end (active-active, huge cache, many ports, mainframes) vs midrange (active-passive controllers, smaller cache, lower cost).'
  ],
  more:`<table><tr><th></th><th>Traditional (thick) provisioning</th><th>Virtual (thin) provisioning</th></tr>
<tr><td>Space given</td><td>Full size reserved at creation</td><td>Taken from a shared pool as data is written</td></tr>
<tr><td>Utilisation</td><td>Low (allocated but unused space)</td><td>High</td></tr>
<tr><td>Expansion</td><td>MetaLUN / manual</td><td>Add disks to the pool; easy</td></tr>
<tr><td>Risk</td><td>Wasted space</td><td>Over-subscription: pool can run out — needs monitoring</td></tr>
<tr><td>Performance</td><td>Predictable</td><td>Data spread over many pool disks (good), small overhead</td></tr></table>`,
  formula:[{f:'Cache hit ratio = read hits ÷ total reads × 100',sym:[],ex:'8,500 of 10,000 reads served from cache → 85% hit ratio. Higher hit ratio → lower average response time.'}],
  mn:'Components <b>"Front-Cache-Back-Disk" = "FCBD" = "Fast Cars Brake Down"</b>. Write modes: <b>"Back = Brave (ack early), Through = Timid (disk first)"</b>. Flushing <b>"I-H-F" = "Idle, High, Forced"</b> ("I Hate Flushing").',
  two:'An intelligent storage system is a feature-rich RAID array with a front end, cache, back end and physical disks. Cache speeds reads (read hits, prefetch) and writes (write-back acknowledges once data is in cache; write-through after it reaches disk). Cache is managed by LRU/MRU and watermark-based flushing, and protected by mirroring and vaulting.',
  long:[['Definition','array with OS, cache, RAID, multiple controllers'],['Components','front end, cache, back end, disks — draw block diagram'],['Read operation','read hit vs read miss — flow diagram; prefetch'],['Write operation','write-back vs write-through; write-aside'],['Cache management & protection','LRU/MRU, flushing watermarks, mirroring, vaulting'],['Why cache matters','hides disk seek/latency; hit ratio; critical analysis: dirty data risk, cost']],
  mistakes:[['Write-back = data lost on power cut','Not in an ISS: cache vaulting and mirroring protect dirty pages.'],['LUN masking vs zoning','Masking is done on the array (which host sees which LUN); zoning is done on the FC switch (which ports can talk).'],['Thin provisioning = free space','It only delays physical allocation; the pool must still be monitored.']],
  check:[['What happens on a read miss?','Back end fetches data from disk into cache, then it is sent to the host.'],['Which flushing happens when cache is completely full?','Forced flushing.'],['Process of assigning storage to optimise a SAN?','Storage provisioning (May 2025 MCQ).']]
 },
 dg:[{svg:D.graph({w:780,h:250,label:'intelligent storage system',nodes:[
   {id:'h',x:70,y:125,shape:'rect',w:100,h:60,label:'Host(s)',f:1},
   {id:'fe',x:230,y:125,shape:'rect',w:120,h:110,label:'Front end: ports + controllers, queuing',f:2},
   {id:'c',x:400,y:125,shape:'rect',w:130,h:110,label:'Cache (data store + tag RAM)',f:6,bold:true},
   {id:'be',x:570,y:125,shape:'rect',w:120,h:110,label:'Back end: controllers, RAID, ports',f:3},
   {id:'d',x:715,y:125,shape:'rect',w:90,h:130,label:'Physical disks',f:4}],
  edges:[['h','fe'],['fe','c'],['c','be'],['be','d']],
  notes:[{x:400,y:20,t:'Intelligent storage system',bold:true,size:14},{x:400,y:228,t:'Read hit: served from cache · Read miss: disk → cache → host',max:80}]}),cap:'Components of an intelligent storage system'},
  {svg:D.compare({title:'Write-back cache',items:['1. Host writes to cache','2. Ack sent immediately','3. De-staged to disk later','Fast; needs mirroring + vaulting']},{title:'Write-through cache',items:['1. Host writes to cache','2. Data written to disk','3. Ack sent after disk write','Slower; data always safe on disk']},{mid:'vs'}),cap:'Write operations with cache'}],
 qs:[
  {q:'Critically analyse the importance of cache memory in an intelligent storage system. Demonstrate the READ and WRITE operations with cache.', m:'8 marks', a:`<p><b>Importance:</b> a disk I/O takes ~5–10 ms (mechanical); cache answers in microseconds, so cache hides seek and rotational latency, absorbs write bursts, and enables prefetch for sequential reads. <b>Read:</b> (diagram) request → cache lookup via tag RAM → hit: return data; miss: back end reads disk → data placed in cache → sent to host; prefetch fixed/variable for sequential patterns. <b>Write:</b> write-back (ack after cache, de-stage later) vs write-through (ack after disk); write-aside for large writes. <b>Critical points:</b> dirty data at risk on power loss → cache mirroring + vaulting; cache is expensive and finite → LRU/MRU, watermark flushing (idle, high-watermark, forced); random small reads over huge data sets get low hit ratios, so cache doesn't fix everything.</p>`},
  {q:'Differentiate virtual and traditional storage provisioning.', m:'4–8 marks', a:`<p>Use the comparison table: allocation time, utilisation, expansion, over-subscription risk, performance. Diagram: RAID set → thick LUNs vs storage pool → thin LUNs.</p>`}
 ]},

/* ------------------------------------------------------------------ */
{id:'case-studies', title:'Case Practice: Hospital Data Centre (T1) & Acme Telecom RAID (T2)',
 sum:'The repeated Part C: a hospital app storing X-ray data — core data-centre elements, storage team challenges against SLAs, how data value changes, and a recommended architecture. Plus the Acme Telecom RAID design.',
 syl:'T1: hospital application storing patient records with core elements of the data center; challenges in meeting service-level demands. T2: Design RAID — Acme Telecom',
 imp:'H', why:'Part C in Nov 2023, May 2025, Nov 2025 and May 2026 — the single most repeated long question in your papers.',
 L:{
  simple:'This is the <b>data-centre topic applied to a hospital</b>. The scenario: an app stores patient X-rays as large objects (BLOBs) in an Oracle database on a UNIX server; staff reach it over Gigabit Ethernet; an EMC CLARiiON array gives 6 TB usable. You must map each core element, list the storage team\'s challenges, and say how the data\'s value changes over time.',
  terms:[['BLOB','Binary Large OBject — a big binary item (an image) stored inside a database.'],['PACS','Picture Archiving and Communication System — hospital imaging software.'],['SLA','Service-Level Agreement, e.g. "any X-ray opens within 3 seconds, 24×7".'],['Tiering','Placing data on fast or cheap storage depending on how often it is used.']],
  analogy:'Like a <b>busy chat app (WhatsApp)</b>: new photos are opened constantly (keep on fast storage); a year later almost nobody opens them (move to cheap storage), but they must never be lost and only the right people may see them.',
  keys:[
   '<b>Core elements for the hospital:</b> Application = X-ray/PACS app; DBMS = Oracle (stores X-rays as BLOBs); Host = UNIX server; Network = Gigabit Ethernet LAN (clients → server) + server-to-array link (FC/SAS); Storage = EMC CLARiiON array, 6 TB usable, RAID protected.',
   '<b>Need of each element</b>: without any one, a doctor cannot see the X-ray — so each must be redundant (clustered server, dual network paths, RAID + dual controllers).',
   '<b>Challenges for the storage team</b> (map to the 7 requirements): availability 24×7 (emergency room never closes); performance (large images, many users at shift change); capacity growth (imaging volume grows yearly; 6 TB fills); scalability without downtime; security & privacy (patient confidentiality laws); data integrity (a corrupted scan is a clinical risk); backup windows for large BLOB databases; manageability with a small IT team; cost.',
   '<b>Data value over time:</b> very high during diagnosis and treatment (accessed often), drops after discharge, rises again on readmission, follow-up, research or legal cases, and must be retained for the legal period → ILM/tiering: fast tier → cheaper tier → archive.',
   '<b>Suggested architecture:</b> two clustered servers, FC SAN or iSCSI with multipathing, array with RAID 1+0 for the Oracle data and logs, RAID 5/6 for older images, thin provisioning + capacity monitoring, nightly backup + replication to a DR site, archive old images to object/CAS storage, role-based access and encryption.',
   '<b>Acme Telecom (T2):</b> billing/CDR database → RAID 1+0; CRM and web content → RAID 5; archived call records → RAID 6; hot spares; justify with write penalty and capacity.'
  ],
  formula:[],
  mn:'Hospital answer = <b>"5-7-3"</b>: <b>5</b> core elements, <b>7</b> requirements as challenges, <b>3</b> phases of data value (hot → cold → hot again on demand).',
  two:'In the hospital scenario the core elements are the X-ray application, the Oracle DBMS storing images as BLOBs, the UNIX host, the Gigabit Ethernet network and the 6 TB storage array. The storage team must meet 24×7 availability, performance, capacity growth, security/privacy, integrity, backup and manageability demands, while patient data value changes over time and should be tiered and archived.',
  long:[['Scenario summary','one paragraph restating the facts'],['(i) Core elements and their need','table: element → hospital component → why needed'],['Diagram','client PCs → GigE → UNIX server + Oracle → array (6 TB)'],['(ii) Challenges for meeting SLAs','7 requirements as headings with a hospital example each'],['(iii) Change in data value','graph-like description: high → low → spikes; ILM/tiering'],['Recommended architecture','redundancy, RAID, backup/DR, archive, security'],['Conclusion','link back to SLAs']],
  mistakes:[['Only listing the 5 elements without the scenario\'s parts','Marks come from mapping: "DBMS = Oracle", "host = UNIX server", etc.'],['Ignoring part (iii)','The question asks how data value changes — always include ILM.'],['Forgetting security/privacy','Patient data is regulated; mention access control and encryption.']],
  check:[['In the scenario, which element stores the X-ray as a BLOB?','The DBMS (Oracle database).'],['Why is RAID 1+0 suggested for the Oracle data?','Heavy random read/write with low latency needs and one-disk-per-pair fault tolerance; lowest write penalty with protection.'],['Give one reason old X-rays become valuable again.','Readmission, follow-up comparison, research, or a legal case.']]
 },
 dg:[{svg:D.graph({w:780,h:260,label:'hospital data centre',nodes:[
   {id:'d',x:80,y:70,shape:'rect',w:120,h:50,label:'Doctors / staff PCs',f:1},
   {id:'r',x:80,y:190,shape:'rect',w:120,h:50,label:'Radiology (X-ray machine)',f:1},
   {id:'n',x:250,y:130,shape:'rect',w:110,h:60,label:'Gigabit Ethernet LAN',f:5},
   {id:'s',x:420,y:130,shape:'rect',w:140,h:80,label:'UNIX server: X-ray app + Oracle DB (BLOBs)',f:2,bold:true},
   {id:'a',x:640,y:130,shape:'rect',w:150,h:90,label:'EMC CLARiiON array, 6 TB usable, RAID + cache',f:3,bold:true},
   {id:'b',x:640,y:235,shape:'rect',w:150,h:36,label:'Backup / DR / archive',f:6}],
  edges:[['d','n'],['r','n'],['n','s'],['s','a','FC / SAS'],['a','b','',{dash:true}]]}),cap:'Hospital scenario: the five core elements'},
  {svg:D.flow(['Diagnosis & treatment: value HIGH (fast tier)','After discharge: value LOW (cheaper tier)','Readmission / research / legal: value spikes','Retention period ends: archive or delete'],{cols:4,bw:160,bh:76}),cap:'How patient data value changes over time (ILM)'}],
 qs:[
  {q:'A hospital uses an application that stores patient X-ray data as large binary objects in an Oracle database on a UNIX server; staff access it over a Gigabit Ethernet backbone; an EMC CLARiiON array provides 6 TB usable. Discuss: (i) core elements of the data centre and their need; (ii) typical challenges the storage team may face in meeting service-level demands; (iii) possibilities of patient data value changing over time.', m:'15 marks', a:`<p>See the full model answer on the <a href="solved.html?u=1">Unit 1 solved page</a> (Nov 2025 Q26).</p>`}
 ]}
],
flashcards:[
 ['Data vs information?','Data = raw facts; information = processed, meaningful data that supports decisions.'],
 ['Structured vs unstructured data?','Structured: rows/columns (DB). Unstructured: email, images, video, documents (no fixed format).'],
 ['Information life cycle stages','Create → protect → use → migrate → archive → dispose.'],
 ['Evolution of storage begins with…','DAS (server-centric).'],
 ['Islands of storage','Each server owns its storage; free space can\'t be shared.'],
 ['5 core elements of a data centre','Application, DBMS, host/server, network, storage.'],
 ['7 data-centre requirements','Availability, security, scalability, performance, data integrity, capacity, manageability.'],
 ['3 storage management activities','Monitoring, reporting, provisioning.'],
 ['Physical connectivity components','Bus, port, cable.'],
 ['LVM hierarchy','Physical volumes → volume group → logical volumes.'],
 ['Concatenation (LVM)','Fill one PV completely before writing to the next.'],
 ['Disk service time','Seek time + rotational latency + transfer time.'],
 ['Average rotational latency','½ × 60/RPM seconds (e.g. 4.17 ms at 7,200 RPM).'],
 ['Response time vs utilisation','R = Ts / (1 − U).'],
 ['RAID 0 / 1 / 5 / 6 in one line','0 striping; 1 mirroring; 5 distributed parity (1 failure); 6 dual parity (2 failures).'],
 ['RAID write penalties','RAID 0:1, RAID 1/10:2, RAID 5:4, RAID 6:6.'],
 ['ISS components','Front end, cache, back end, physical disks.'],
 ['Write-back vs write-through','Back: ack after cache. Through: ack after disk.'],
 ['Cache protection','Cache mirroring and cache vaulting.'],
 ['Flushing types','Idle, high-watermark, forced.'],
 ['LUN masking','Array-level control of which host can see which LUN.'],
 ['Thin provisioning','Physical space allocated from a pool only when data is written.'],
 ['Hospital case: DBMS?','Oracle storing X-rays as BLOBs on a UNIX server.']
],
quiz:[
 {p:'N25',no:1,q:'_____ is responsible for creating and controlling host-level logical storage.',o:['Storage array','Logical unit number','Meta LUN','Logical Volume Manager'],a:3,why:'The LVM runs on the host and builds logical volumes from physical volumes.'},
 {p:'N25',no:2,q:'The core element of a data centre that provides the logic for computing operations is the',o:['Storage','Server','Network','Application'],a:1,why:'The server (host/compute) runs the OS and applications that do the computing.'},
 {p:'N25',no:3,q:'Organisations process _____ to derive the _____ required for their day-to-day operations.',o:['Information and storage','Data and memory','Raw facts and data','Data and information'],a:3,why:'Data is processed to give information.'},
 {p:'N25',no:4,q:'Which is generally the most expensive storage device per GB?',o:['Magnetic tape','Hard disk drive','Optical disk','Solid state drive'],a:3,why:'SSD (flash) costs the most per GB; tape is the cheapest.'},
 {p:'M26',no:1,q:'Information Storage Management primarily deals with',o:['CPU scheduling','Managing data storage infrastructure','Compiler design','Network routing'],a:1,why:'ISM = managing the storage infrastructure and the information on it.'},
 {p:'M26',no:2,q:'The evolution of storage architecture began with',o:['DAS','SAN','NAS','Cloud storage'],a:0,why:'Server-centric DAS came first.'},
 {p:'M26',no:3,q:'A key component of a data centre is',o:['Printer','Scanner','Keyboard','Storage array'],a:3,why:'Storage is one of the five core elements.'},
 {p:'M26',no:4,q:'RAID 0 provides the functionality of',o:['Mirroring','Parity','Striping','Backup'],a:2,why:'RAID 0 = striping without redundancy.'},
 {p:'M26',no:13,q:'"Logical Volume Manager" helps in',o:['Virtualising storage','Direct access to the underlying storage','Both storage virtualisation and efficient disk-space management','Managing disk space without knowing hardware details'],a:2,why:'LVM both virtualises (abstracts) disks and manages space flexibly. (Same question Jul 2025 Q3 with options reordered.)'},
 {p:'J25',no:1,q:'Simply stated, these are large boxes that hold lots of hard disks',o:['Host','Tape library','Disk array','Switch'],a:2,why:'A disk array (storage array) is an enclosure of many disks with controllers.'},
 {p:'J25',no:2,q:'For long-term storage (archival) of data, which device is generally used?',o:['Tape cartridges','CD-ROM','Floppy disk','Hard disk'],a:0,why:'Tape is cheapest per GB and durable for archive.'},
 {p:'J25',no:11,q:'Which mechanism provides the highest level of data protection?',o:['RAID 0','RAID 1','RAID 6','RAID 5'],a:2,why:'RAID 6 survives two simultaneous disk failures.'},
 {p:'J25',no:14,q:'Physical volumes are',o:['Space on physical storage representing a logical volume','Disks or disk partitions used to construct logical volumes','A bunch of disks made into a logical volume','The logical unit of an LVM system'],a:1,why:'PVs are disks/partitions; they are pooled into VGs and cut into LVs.'},
 {p:'J25',no:15,q:'Concatenation is the technique of',o:['Adding PVs to make a volume group','Writing blocks alternately across disks','Filling a physical volume completely before writing to the next one in a logical volume','Increasing volume size by adding disks'],a:2,why:'Alternate writing is striping; concatenation fills one PV then the next.'},
 {p:'J25',no:16,q:'Every file or directory has a unique',o:['Inode','Directory','Pathname','Inode & pathname'],a:0,why:'The inode number uniquely identifies a file within a file system.'},
 {p:'M25',no:5,q:'Decoupling the host and real targets in a data centre is useful because it',o:['Allows dynamic configuration of targets without the host knowing about it','Allows dynamic configuration of hosts without targets knowing','Allows static configuration of targets with host knowledge','Allows static configuration of hosts with target knowledge'],a:0,why:'Virtualisation layers let admins move/resize targets transparently to hosts.'},
 {p:'M25',no:6,q:'Assigning storage, usually server disk space, to optimise the performance of a SAN is called',o:['Storage provisioning','Data mining','Storage assignment','Data warehousing'],a:0,why:'Provisioning = allocating capacity to hosts.'},
 {p:'M25',no:13,q:'LVM is independent of device IDs because',o:['LVM uses its own device naming','LVM stores volume-management information on the disks that helps it reconstruct volumes','LVM is an abstraction layer and needs no IDs','Device IDs are used only by drivers'],a:1,why:'LVM metadata on each PV lets it rebuild volumes even if device names change.'},
 {p:'M25',no:14,q:'Journaling in a file system is preferred for',o:['Faster file-system recovery','Faster write operation','Storing logs','Storing metadata'],a:0,why:'The journal lets the FS replay/rollback after a crash instead of a full check.'},
 {p:'M25',no:16,q:'Buffer cache helps to',o:['Store data','Update location','Allocate memory','Improve read/write performance'],a:3,why:'Caching in memory avoids slow disk accesses.'},
 {p:'N24',no:1,q:'In a virtualised environment, storage architecture\'s primary goal is to',o:['Limit access to storage resources','Simplify office networking','Increase the cost of data management','Reduce hardware dependency'],a:3,why:'Virtualisation abstracts the physical hardware.'},
 {p:'N24',no:2,q:'The primary advantage of implementing RAID in a business setting is to',o:['Decrease overall storage capacity','Enhance data redundancy and fault tolerance','Simplify application development','Increase the number of servers'],a:1,why:'RAID protects against disk failure (and can improve performance).'},
 {p:'N24',no:3,q:'The storage infrastructure\'s logical and physical elements consist of',o:['Workstations and printers','Internet routers and modems','Storage subsystems, RAID and intelligent storage systems','SDKs and APIs'],a:2,why:'Straight from the syllabus wording.'},
 {p:'N24',no:4,q:'In a cloud environment, a key advantage of virtualised storage is',o:['Improved scalability and resource allocation','Reduced network latency','Faster tape retrieval','Higher physical security'],a:0,why:'Pooled virtual storage can be allocated and grown on demand.'},
 {q:'Average rotational latency of a 10,000 RPM disk is',o:['6 ms','3 ms','10 ms','1.5 ms'],a:1,why:'0.5 × 60 000/10 000 = 3 ms.'},
 {q:'Which RAID level uses a dedicated parity disk?',o:['RAID 1','RAID 3','RAID 5','RAID 6'],a:1,why:'RAID 3 (and 4) keep parity on one disk; RAID 5/6 distribute it.'},
 {q:'Write penalty of RAID 5 is',o:['1','2','4','6'],a:2,why:'Read old data + read old parity + write new data + write new parity = 4 I/Os.'},
 {q:'Which cache write policy acknowledges the host before data reaches disk?',o:['Write-through','Write-back','Write-aside','Read-ahead'],a:1,why:'Write-back acknowledges once data is safely in (mirrored) cache.'}
],
revision:`<h3>Must-remember lists</h3><ul>
<li><b>5 core elements:</b> Application, DBMS, Host, Network, Storage. <b>7 requirements:</b> Availability, Security, Scalability, Performance, Data integrity, Capacity, Manageability.</li>
<li><b>Evolution:</b> DAS → FC SAN → NAS → IP SAN/FCoE → CAS/object → unified → cloud.</li>
<li><b>Disk:</b> Ts = seek + ½ rotation + transfer · IOPS = 1/Ts · R = Ts/(1−U).</li>
<li><b>RAID:</b> 0 stripe · 1 mirror · 1+0 striped mirrors · 3 dedicated parity · 5 distributed parity · 6 dual parity. Penalty 1/2/4/6.</li>
<li><b>ISS:</b> front end → cache → back end → disks; read hit/miss; write-back vs write-through; LRU/MRU; idle/high-watermark/forced flushing; cache mirroring + vaulting.</li>
<li><b>Hospital Part C:</b> 5 elements mapped · 7 requirements as challenges · data value over time (ILM).</li></ul>`
});
