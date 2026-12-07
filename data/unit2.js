/* Unit 2 — Introduction to SAN, IP SAN and CAS (storage networking) */
ISM.units.push({
n:2, short:'SAN, IP SAN, NAS & CAS', color:'var(--u2)',
title:'Storage Networking: SAN, IP SAN, NAS, Object & Unified Storage',
blurb:'Fibre Channel SAN (components, connectivity, architecture), IP SAN with iSCSI, FCIP and FCoE, NAS (components, I/O, implementations, protocols), object-based storage, CAS and unified storage, plus the lab scenarios.',
big:{
 line:'Unit 2 is really one question asked many ways: <b>how does a server reach shared storage over a network?</b> There are only three answers — blocks over a special network (FC SAN), blocks over ordinary IP/Ethernet (IP SAN, FCoE), or files/objects over IP (NAS, object/CAS). Learn the three columns and every topic slots in.',
 groups:[
  {name:'Blocks over Fibre Channel (FC SAN)', idea:'A dedicated, very fast, lossless network. Learn its parts, its 3 ways to connect (point-to-point, loop, fabric), and its protocol stack/addressing.', topics:['san-intro','fc-components','fc-connectivity','fc-architecture']},
  {name:'Blocks over IP / Ethernet', idea:'Same SCSI block commands, carried over TCP/IP (iSCSI), FC tunnelled over IP between sites (FCIP), or FC frames inside Ethernet (FCoE). Cheaper, uses existing network skills.', topics:['ip-san','fcip-fcoe']},
  {name:'Files and objects', idea:'NAS shares whole files by name (NFS/CIFS). Object storage/CAS stores data + metadata under a unique ID, ideal for fixed content. Unified storage puts block, file and object in one box.', topics:['nas','object-cas']},
  {name:'Lab scenarios (T5–T7)', idea:'Apply the above: a college mini-NAS, a SAN in a mixed (heterogeneous) data centre, and configuring/tracing FC and iSCSI.', topics:['case-labs']}
 ],
 overlaps:[
  {ids:['san-intro','fc-architecture'], note:'"FC overview" and "FC architecture" repeat each other. <b>Overview</b> = what FC is and why SAN replaced DAS. <b>Architecture</b> = the FC-0…FC-4 layers, ports, addressing, WWN, frames, zoning.'},
  {ids:['fc-components','ip-san'], note:'May 2026 asked "components of FC in an iSCSI environment". The link is the <b>iSCSI gateway (bridged iSCSI)</b>: iSCSI hosts on Ethernet reach FC storage through a gateway that has both Ethernet and FC ports.'},
  {ids:['ip-san','fcip-fcoe'], note:'Three similar names. <b>iSCSI</b>: SCSI over TCP/IP (host to storage). <b>FCIP</b>: FC frames tunnelled over IP to join two FC SANs far apart. <b>FCoE</b>: FC frames directly in Ethernet frames (no TCP/IP) inside one data centre.'},
  {ids:['nas','fc-components'], note:'<b>Gateway NAS</b> has no disks of its own; it uses storage from an FC SAN. So NAS and SAN are not rivals — they often run together.'},
  {ids:['object-cas','nas'], note:'Unified storage = NAS (file) + SAN (block) + object in one array. CAS is a special kind of object storage for fixed content (content address = hash of the data).'},
  {ids:['nas','case-labs'], note:'NAS vs SAN comparison (Nov 2024) and the college mini-NAS case (May 2026 Part C) both test the same table: access type, protocol, network, cost, use.'}
 ]},
map: D.tree('Unit 2 — Storage networking',[
  {t:'FC SAN',leaves:['SAN & evolution','Components','P2P / FC-AL / FC-SW','FC stack, WWN, zoning']},
  {t:'IP SAN',leaves:['iSCSI native/bridged','iSCSI names, CHAP','FCIP','FCoE']},
  {t:'File & object',leaves:['NAS vs server','NAS I/O, protocols','Object / CAS','Unified storage']},
  {t:'Labs T5–T7',leaves:['College mini-NAS','Heterogeneous SAN','Trace FC & iSCSI']}
]),
topics:[
/* ------------------------------------------------------------------ */
{id:'san-intro', title:'Storage Networking, SAN and its Evolution (FC Overview)',
 sum:'Why DAS was not enough, what a SAN is, Fibre Channel overview and how SANs evolved from FC-AL islands to enterprise fabrics.',
 syl:'Storage networking technologies — SAN, FC SAN',
 imp:'H', why:'Jul 2025 Q22b (overview of FC and its working in SAN), Nov 2024 Q22a (NAS vs SAN) and MCQs on SAN block I/O and FC use.',
 L:{
  simple:'A <b>Storage Area Network (SAN)</b> is a separate, high-speed network that connects many servers to shared storage arrays. Servers see the storage as if it were their own local disk (<b>block-level</b> access). <b>Fibre Channel (FC)</b> is the most common technology used to build it.',
  terms:[['Block I/O','The server reads/writes raw blocks (like "block 9032") and runs its own file system on top.'],['Fibre Channel','A high-speed serial networking technology (up to 16 Gbps+ per link in your notes) built for storage: low latency and lossless.'],['Fabric','A network of FC switches that behaves as one logical switch.'],['Consolidation','Bringing many small storage islands into one shared, centrally managed pool.']],
  analogy:'DAS is like every app storing data in its own private <code>filesDir</code>. A SAN is like a private <b>high-speed internal network of shared drives</b> only the servers use — each server mounts its LUN and treats it as a local disk, just faster and centrally managed.',
  keys:[
   '<b>Why SAN:</b> DAS creates islands of storage, poor utilisation, limited distance and scalability, separate management.',
   '<b>SAN benefits:</b> consolidation and sharing, high performance (block I/O over FC), scalability, centralised management and backup, higher availability (multiple paths), long distances.',
   '<b>FC overview:</b> developed by the ANSI T11 committee; serial, high bandwidth, low latency, can run over copper or optical fibre; carries SCSI commands (FCP).',
   '<b>Evolution of SANs:</b> FC hub + arbitrated loop (small, shared bandwidth) → switched fabric (each node gets full bandwidth) → enterprise SAN with directors, many switches, ISLs, long-distance links → convergence with IP (iSCSI, FCIP, FCoE).',
   '<b>Who sees what:</b> the OS sees a SAN LUN as a local disk and formats it; this is why SAN I/O is called <b>block I/O</b>.',
   '<b>SAN vs NAS in one line:</b> SAN = blocks over a dedicated storage network; NAS = files over the existing LAN.'
  ],
  more:`<table><tr><th></th><th>SAN</th><th>NAS</th></tr>
<tr><td>Access</td><td>Block</td><td>File</td></tr>
<tr><td>Protocol</td><td>FC (FCP), iSCSI, FCoE</td><td>NFS, CIFS/SMB</td></tr>
<tr><td>Network</td><td>Dedicated FC fabric (or IP SAN)</td><td>Existing Ethernet LAN</td></tr>
<tr><td>Host needs</td><td>HBA (FC) or iSCSI initiator</td><td>Normal NIC</td></tr>
<tr><td>File system</td><td>On the host</td><td>On the NAS device</td></tr>
<tr><td>Cost / skills</td><td>Higher cost, FC skills</td><td>Lower cost, easy to deploy</td></tr>
<tr><td>Best for</td><td>Databases, mission-critical, high IOPS</td><td>File sharing, home directories, mid-size firms</td></tr></table>`,
  formula:[],
  mn:'SAN benefits <b>"C-SPACE"</b>: <b>C</b>onsolidation, <b>S</b>calability, <b>P</b>erformance, <b>A</b>vailability, <b>C</b>entral management, <b>E</b>xtended distance.',
  two:'A SAN is a dedicated high-speed network of servers and shared storage devices that provides block-level access. Fibre Channel SAN uses FC switches/directors and HBAs to carry SCSI commands with high bandwidth and low latency, solving DAS problems of islands of storage, poor utilisation and limited scalability.',
  long:[['Limits of DAS','islands, utilisation, distance, management'],['Definition of SAN + diagram','servers → FC fabric → storage arrays'],['Fibre Channel overview','T11 standard, serial, copper/optical, FCP carries SCSI'],['Evolution','FC-AL hub → switched fabric → enterprise SAN → IP convergence'],['Benefits','C-SPACE'],['SAN vs NAS table (if asked)','access, protocol, network, cost, use']],
  mistakes:[['"SAN is a type of storage device"','A SAN is a <b>network</b> (plus its storage), not a box.'],['Swapping SAN and NAS','SAN = block, NAS = file. Reverse the letters: NAS → "Name-based (file) Access".'],['"FC = fibre optic cable only"','FC is a protocol; it can run on copper too.']],
  check:[['I/O requests to disk storage on a SAN are called?','Block I/Os (May 2026, Jul 2025 MCQ).'],['In the SAN model, the OS views storage as?','SCSI disks (May 2025 MCQ).'],['Primary objective of a SAN?','Provide high-speed networked storage to multiple servers (Nov 2024 MCQ).']]
 },
 dg:[{svg:D.graph({w:720,h:260,label:'FC SAN',nodes:[
   {id:'s1',x:90,y:50,shape:'rect',w:120,h:40,label:'Server 1 (HBA)',f:1},{id:'s2',x:90,y:130,shape:'rect',w:120,h:40,label:'Server 2 (HBA)',f:1},{id:'s3',x:90,y:210,shape:'rect',w:120,h:40,label:'Server 3 (HBA)',f:1},
   {id:'f',x:340,y:130,shape:'rect',w:150,h:110,label:'FC fabric (switches / directors)',f:2,bold:true},
   {id:'a',x:600,y:90,shape:'rect',w:150,h:56,label:'Storage array (LUNs)',f:3},{id:'t',x:600,y:190,shape:'rect',w:150,h:46,label:'Tape library',f:6},
   {id:'l',x:340,y:20,shape:'rect',w:200,h:28,label:'Clients on LAN (Ethernet)',f:5}],
  edges:[['s1','f','',{noarrow:true}],['s2','f','',{noarrow:true}],['s3','f','',{noarrow:true}],['f','a','',{noarrow:true}],['f','t','',{noarrow:true}],['l','s1','',{dash:true,noarrow:true}]]}),cap:'FC SAN: servers reach shared storage over a dedicated fabric'}],
 qs:[
  {q:'Extend the overview of Fibre Channel and its working in a SAN.', m:'8 marks', a:`<p>FC overview (T11, serial, high bandwidth, low latency, copper/fibre, FCP carries SCSI) → SAN definition and diagram → components (node ports/HBA, cables & connectors, switches/directors, management software) → connectivity (P2P, FC-AL, FC-SW) → working: host issues SCSI command → HBA wraps it in FC frames (FC-4 maps SCSI to FC) → fabric routes by 24-bit FC address → array port receives, array serves the LUN → response returns. Mention fabric login, name server and zoning.</p>`},
  {q:'Discuss the advantages and disadvantages of NAS versus SAN in a mid-sized enterprise.', m:'8 marks', a:`<p>Comparison table (access, protocol, network, host needs, cost, performance, management). NAS pros: cheap, uses LAN, easy file sharing, simple management; cons: LAN congestion, lower performance for databases, file-level only. SAN pros: performance, block access for DBs, scalability, availability; cons: cost, FC skills, separate network. Recommendation for mid-size: NAS for shared files, IP SAN (iSCSI) for databases, or a unified array giving both.</p>`}
 ]},

/* ------------------------------------------------------------------ */
{id:'fc-components', title:'Components of an FC SAN',
 sum:'Node ports (HBA), cables (multimode vs single-mode fibre) and connectors, interconnect devices (hubs, switches, directors) and SAN management software.',
 syl:'FC SAN components',
 imp:'M', why:'Part of Jul 2025 Q22b and May 2026 Q22b; MCQs on modal dispersion (MMF) and hubs.',
 L:{
  simple:'An FC SAN is built from four kinds of parts: <b>node ports</b> (on servers, arrays, tape libraries), <b>cables and connectors</b> (optical fibre mostly), <b>interconnect devices</b> (hubs, switches, directors) and <b>SAN management software</b>.',
  terms:[['Node','Any end device in an FC SAN: host, storage array, tape library.'],['N_Port','A node port, e.g. the port on a host HBA.'],['Multimode fibre (MMF)','Thicker core, many light rays (modes); cheaper; short distance (up to ~500 m) because of modal dispersion.'],['Single-mode fibre (SMF)','Very thin core, one light ray; long distance (up to ~10 km+); costlier.'],['Modal dispersion','Light rays in MMF take different paths and arrive at different times, blurring the signal over distance.'],['Director','A large, highly available, high-port-count switch with redundant parts.']],
  analogy:'Building a SAN is like setting up a <b>home Wi-Fi mesh for storage</b>: the HBAs are each device\'s network chip (node ports); fibre cables are the links; switches/directors are the routers (a director is the big enterprise router with two of everything); the SAN management software is the router\'s admin app.',
  keys:[
   '<b>Node ports:</b> each node has one or more ports; an HBA in the host gives N_Ports. Each port has a transmit (Tx) and receive (Rx) link.',
   '<b>Cables:</b> copper for short distances; optical fibre for most links. <b>MMF</b> — multiple modes, modal dispersion, short range (cheaper). <b>SMF</b> — single mode, small core (~7–11 µm), long range, costlier.',
   '<b>Connectors:</b> Standard Connector (SC), Lucent Connector (LC — small, common today), Straight Tip (ST — bayonet style, for patch panels).',
   '<b>Interconnect devices:</b> <b>hubs</b> (used in FC-AL, shared bandwidth, obsolete), <b>switches</b> (each port gets dedicated bandwidth, fabric), <b>directors</b> (high port count, redundant fans/power/controllers, higher fault tolerance).',
   '<b>SAN management software:</b> manages HBAs, switches and arrays from one console; does zoning, monitoring, alerts, provisioning.'
  ],
  formula:[],
  mn:'Components <b>"N-C-I-S" = "Nice Cables In Switches"</b>: <b>N</b>ode ports, <b>C</b>ables/connectors, <b>I</b>nterconnects (hub, switch, director), <b>S</b>oftware. Fibre: <b>"Multi = Mess (dispersion), Single = Straight (long)"</b>.',
  two:'FC SAN components are node ports (on HBAs, arrays and tape libraries), cables and connectors (multimode fibre for short distance, single-mode for long distance; SC, LC, ST connectors), interconnect devices (hubs, switches, directors) and SAN management software for zoning, monitoring and provisioning.',
  long:[['Node ports','N_Port on HBA/array/tape; Tx and Rx'],['Cables','MMF vs SMF table, modal dispersion'],['Connectors','SC, LC, ST'],['Interconnect devices','hub vs switch vs director'],['Management software','zoning, monitoring'],['Diagram','host HBA → cable → switch/director → array port']],
  mistakes:[['Modal dispersion in single-mode fibre','It happens in <b>multimode</b> fibre (Nov 2025 MCQ).'],['Hubs in a fabric','Hubs belong to arbitrated loops; fabrics use switches/directors.']],
  check:[['Modal dispersion occurs in?','Multimode fibre.'],['Difference between a switch and a director?','A director has more ports and redundant components (higher availability).'],['Which connector is small and most common today?','LC (Lucent Connector).']]
 },
 dg:[{svg:D.tree('FC SAN components',[{t:'Node ports',leaves:['Host HBA (N_Port)','Array ports','Tape library']},{t:'Cables',leaves:['MMF: short, dispersion','SMF: long, costly','Copper: very short']},{t:'Connectors',leaves:['SC','LC','ST']},{t:'Interconnects',leaves:['Hub (FC-AL)','Switch','Director']},{t:'Mgmt software',leaves:['Zoning','Monitoring','Provisioning']}]),cap:'Components of an FC SAN'}],
 qs:[
  {q:'Relate the components of FC in an iSCSI working environment.', m:'8 marks', a:`<p>In <b>bridged iSCSI</b>, iSCSI hosts (NIC + software initiator, TOE NIC or iSCSI HBA) send iSCSI over Ethernet to an <b>iSCSI gateway</b>. The gateway has Ethernet ports on one side and <b>FC ports</b> on the other; it converts iSCSI PDUs to FC frames and forwards them through <b>FC switches/directors</b> to the <b>FC storage array ports</b>. FC components involved: FC switch/director, FC cables (MMF/SMF) and connectors, array front-end FC ports, FC zoning, SAN management software. The gateway is configured as an iSCSI target for hosts and as an FC initiator towards storage. Draw: iSCSI hosts → IP switch → gateway → FC switch → FC array.</p>`}
 ]},

/* ------------------------------------------------------------------ */
{id:'fc-connectivity', title:'FC Connectivity: Point-to-Point, Arbitrated Loop, Switched Fabric',
 sum:'The three FC interconnection options, how each works, and their pros and cons.',
 syl:'FC SAN connectivity',
 imp:'H', why:'Nov 2025 Q22a (FC-AL vs FC-SW with pros and cons), May 2025 Q22a (FC connectivity for a hospital), 2018 papers (limitations of FC-AL), and an MCQ (FC-AL uses hubs).',
 L:{
  simple:'FC devices can be connected in three ways: <b>point-to-point</b> (two devices, one cable), <b>arbitrated loop (FC-AL)</b> (devices in a ring sharing one loop, often through a hub) and <b>switched fabric (FC-SW)</b> (devices plugged into switches, each pair gets its own path). Modern SANs use switched fabric.',
  terms:[['Arbitration','Taking turns: in FC-AL a device must win control of the loop before sending.'],['ISL (Inter-Switch Link)','A link connecting two FC switches.'],['E_Port / F_Port / FL_Port / G_Port','Switch port types: E = to another switch; F = to a node; FL = to a loop; G = generic, can become E or F.'],['Fabric services','Name server, login server, fabric controller, management server inside switches.']],
  analogy:'<b>Point-to-point</b> = a USB cable between your phone and laptop. <b>Arbitrated loop</b> = a group call where only one person can talk at a time (everyone shares one line, and a dropped person disrupts the call). <b>Switched fabric</b> = WhatsApp: everyone can chat with anyone at the same time, and adding users doesn\'t slow the others.',
  keys:[
   '<b>Point-to-point:</b> two ports directly connected; full bandwidth; simplest; no sharing — e.g. one server to one array (like DAS over FC).',
   '<b>FC-AL:</b> devices in a logical ring via a hub; only one pair talks at a time (shared bandwidth); max <b>126</b> nodes (127 addresses incl. a switch port); adding/removing a node resets the loop (disruption); uses 8-bit addressing; low cost.',
   '<b>FC-SW:</b> nodes connect to switches; dedicated bandwidth per connection; many simultaneous conversations; up to 15 million+ addresses (24-bit); adding a node does not disrupt others; switches share fabric services; scales with ISLs, core-edge or mesh topologies.',
   '<b>Port types:</b> N_Port (node), NL_Port (node in loop), E_Port (ISL), F_Port (switch-to-node), FL_Port (switch-to-loop), G_Port (generic).',
   '<b>Fabric topologies:</b> single switch, full mesh, partial mesh, core-edge (core directors in the middle, edge switches for hosts).'
  ],
  more:`<table><tr><th></th><th>Point-to-point</th><th>FC-AL</th><th>FC-SW</th></tr>
<tr><td>Devices</td><td>2</td><td>Up to 126</td><td>~15.6 million addresses</td></tr>
<tr><td>Bandwidth</td><td>Dedicated</td><td>Shared by all</td><td>Dedicated per connection</td></tr>
<tr><td>Interconnect</td><td>Cable</td><td>Hub (or loop)</td><td>Switches / directors</td></tr>
<tr><td>Add/remove node</td><td>—</td><td>Loop re-initialises (disruptive)</td><td>Non-disruptive</td></tr>
<tr><td>Cost</td><td>Lowest</td><td>Low</td><td>Higher</td></tr>
<tr><td>Scalability</td><td>None</td><td>Poor</td><td>High</td></tr></table>`,
  formula:[{f:'FC-SW address space = 239 domains × 256 areas × 256 ports = 15,663,104',sym:[['Domain ID','one per switch (239 usable)']],ex:'239 × 256 = 61,184; × 256 = <b>15,663,104</b> addressable ports.'}],
  mn:'<b>"Pair, Party-line, Phone-network"</b>: Point-to-point = a pair; Arbitrated loop = a party line (one talks at a time); Switched fabric = the phone network. Loop limit <b>126</b> = "1 loop, 2 hubs, 6 friends".',
  two:'FC offers three connectivity options: point-to-point (two devices directly linked, dedicated bandwidth, no sharing), arbitrated loop (up to 126 devices in a shared ring via hubs; only one transmission at a time and adding a device disrupts the loop) and switched fabric (devices connected through switches, each connection gets dedicated bandwidth, highly scalable and non-disruptive).',
  long:[['Point-to-point','diagram + 2 pros, 2 cons'],['FC-AL','ring/hub diagram, arbitration, 126 limit, pros/cons'],['FC-SW','switch diagram, ISLs, fabric services, port types, pros/cons'],['Comparison table','devices, bandwidth, interconnect, disruption, cost, scalability'],['Recommendation','e.g. hospital: dual switched fabrics (A and B) with multipathing']],
  mistakes:[['FC-AL limit 256','It is 126 nodes (127 addresses).'],['FC-SW is a loop with switches','A fabric is not a loop; switches route frames between any pair.'],['Saying hubs give dedicated bandwidth','Hubs share bandwidth; switches dedicate it.']],
  check:[['FC Arbitrated Loop occurs when ___ are used.','Hubs (Nov 2025 MCQ).'],['Name the switch port used for an ISL.','E_Port.'],['Why is FC-AL disruptive?','Adding or removing a device makes the whole loop re-initialise.']]
 },
 dg:[{svg:D.svg(760,230,`
  ${D.txt(110,18,'Point-to-point',{bold:true,size:13})}${D.box(30,90,90,40,'Server',{fill:1,size:12})}${D.box(130,90,90,40,'Array',{fill:3,size:12})}<line x1="120" y1="110" x2="130" y2="110" stroke="var(--muted)" stroke-width="3"/>
  ${D.txt(370,18,'Arbitrated loop (FC-AL)',{bold:true,size:13})}<circle cx="370" cy="120" r="70" fill="none" stroke="var(--muted)" stroke-width="2" stroke-dasharray="6 4"/>
  ${D.box(330,100,80,40,'FC Hub',{fill:6,size:12,bold:true})}${D.box(270,35,70,30,'Node',{fill:1,size:11})}${D.box(400,35,70,30,'Node',{fill:3,size:11})}${D.box(270,175,70,30,'Node',{fill:1,size:11})}${D.box(400,175,70,30,'Node',{fill:3,size:11})}
  ${D.txt(370,220,'shared bandwidth, max 126 nodes',{size:11,color:'var(--muted)',max:40})}
  ${D.txt(640,18,'Switched fabric (FC-SW)',{bold:true,size:13})}${D.box(590,95,100,46,'FC switch',{fill:2,bold:true,size:12})}
  ${D.box(520,35,70,30,'Host',{fill:1,size:11})}${D.box(690,35,70,30,'Host',{fill:1,size:11})}${D.box(520,180,70,30,'Array',{fill:3,size:11})}${D.box(690,180,70,30,'Tape',{fill:3,size:11})}
  <line x1="555" y1="65" x2="610" y2="95" stroke="var(--muted)" stroke-width="2"/><line x1="725" y1="65" x2="670" y2="95" stroke="var(--muted)" stroke-width="2"/>
  <line x1="555" y1="180" x2="610" y2="141" stroke="var(--muted)" stroke-width="2"/><line x1="725" y1="180" x2="670" y2="141" stroke="var(--muted)" stroke-width="2"/>
  ${D.txt(640,222,'dedicated bandwidth per pair',{size:11,color:'var(--muted)',max:40})}`,'FC connectivity'),cap:'The three FC connectivity options'}],
 qs:[
  {q:'Discuss FC Arbitrated Loop and FC Switched Fabric interconnectivity options of Fibre Channel architecture, highlighting pros and cons.', m:'8 marks', a:`<p>See the <a href="solved.html?u=2">Unit 2 solved page</a> (Nov 2025 Q22a).</p>`},
  {q:'Build the FC connectivity in a SAN architecture for a hospital server storage.', m:'8 marks', a:`<p>Recommend <b>switched fabric</b>, two independent fabrics (A and B) for no single point of failure: each hospital server (PACS, EMR DB, lab system) has two HBAs, one to each fabric; each fabric has an edge switch (or director for core) connected to two array controller ports; zoning isolates each application's host ports with its array ports; LUN masking on the array; multipathing software on hosts for automatic path failover; long-distance SMF link (or FCIP) to the DR site. Draw the dual-fabric diagram; justify against FC-AL (shared bandwidth, disruptive) and P2P (no sharing).</p>`}
 ]},

/* ------------------------------------------------------------------ */
{id:'fc-architecture', title:'FC Architecture: Protocol Stack, Addressing, WWN, Frames, Zoning',
 sum:'FCP and its advantages, FC-0 to FC-4 layers, 24-bit FC address, WWNN/WWPN, FC frame structure, fabric login types and zoning.',
 syl:'FC SAN architecture (configuration and tracing of FC SAN — T7)',
 imp:'M', why:'Jul 2025 MCQ (which layer maps SCSI to FC frames: FC-4), May 2025 MCQs on port/identifier sizes; background for every FC long answer.',
 L:{
  simple:'Fibre Channel is built in <b>five layers</b>, FC-0 (physical cables and light) up to FC-4 (mapping SCSI commands into FC). Every port has a permanent 64-bit <b>World Wide Name</b> (like a MAC address) and gets a 24-bit <b>FC address</b> when it logs in to the fabric. <b>Zoning</b> decides which ports may talk to each other.',
  terms:[['FCP','Fibre Channel Protocol — SCSI commands carried over FC.'],['WWN','World Wide Name — a unique 64-bit ID burned into each node (WWNN) and port (WWPN).'],['FC address (FC_ID)','24-bit address = Domain ID (switch) + Area ID (port group) + Port ID.'],['Zoning','Switch function that groups ports into zones; only members of the same zone can communicate.'],['FLOGI / PLOGI / PRLI','Fabric login, port login, process login — the three login steps.']],
  analogy:'A WWN is like your phone\'s <b>IMEI</b> (never changes); the FC address is like the <b>IP address</b> the Wi-Fi gives you when you join (assigned at login). Zoning is like WhatsApp groups — you only see messages in groups you are in.',
  keys:[
   '<b>FCP advantages:</b> sustained high bandwidth over long distances, supports many devices, low latency, lossless, speeds up to 16 Gbps (16GFC) in your notes (32/64 GFC today).',
   '<b>Protocol stack:</b> <b>FC-4</b> upper-layer protocol mapping (SCSI, IP, FICON → FC; "maps SCSI block I/O to FC frames"); <b>FC-3</b> common services (rarely used); <b>FC-2</b> framing, flow control, classes of service, routing (FC-2 is the "network" layer); <b>FC-1</b> encoding/decoding (8b/10b), link control; <b>FC-0</b> physical interface: cables, connectors, optics, signalling.',
   '<b>Addressing:</b> 24-bit FC_ID = Domain (8 bits) + Area (8 bits) + Port (8 bits); 239 usable domains → 15,663,104 addresses.',
   '<b>WWN:</b> 64-bit, assigned by manufacturer; WWNN identifies the node, WWPN each port. Used for zoning and LUN masking.',
   '<b>FC frame:</b> Start of Frame (SOF) + frame header (24 bytes: source/destination ID, type, sequence info) + data field (0–2112 bytes) + CRC + End of Frame (EOF).',
   '<b>Login types:</b> FLOGI (node logs in to fabric, gets FC_ID), PLOGI (port-to-port session), PRLI (process/ULP parameters).',
   '<b>Zoning:</b> port zoning (hard, by switch port), WWN zoning (soft, by WWPN — survives cable moves), mixed. Benefits: security, limits RSCN traffic, isolates hosts of different OSes.'
  ],
  formula:[{f:'FC_ID = Domain ID (8) + Area ID (8) + Port ID (8) = 24 bits',sym:[],ex:'Max = 239 × 256 × 256 = <b>15,663,104</b> ports. Compare: WWN is 64 bits.'}],
  mn:'Layers bottom-up <b>"Fibre Embraces Frames, Common Upper" (0-1-2-3-4)</b>: FC-0 <b>F</b>ibre/physical, FC-1 <b>E</b>ncoding, FC-2 <b>F</b>raming, FC-3 <b>C</b>ommon services, FC-4 <b>U</b>pper-layer mapping. Frame <b>"S-H-D-C-E" = "She Has Data, Check End"</b>.',
  two:'FC architecture has five layers: FC-0 physical, FC-1 encode/decode, FC-2 framing and flow control, FC-3 common services and FC-4 upper-layer protocol mapping (SCSI to FC). Ports are identified by 64-bit WWNs and get 24-bit FC addresses (domain, area, port) at fabric login. An FC frame has SOF, header, data, CRC and EOF. Zoning controls which ports can communicate.',
  long:[['FCP and its advantages','bandwidth, distance, many devices, lossless'],['Protocol stack','FC-0 to FC-4 table with function of each'],['Addressing and WWN','24-bit FC_ID breakdown; WWNN vs WWPN'],['Frame structure','SOF, header, data, CRC, EOF diagram'],['Login and zoning','FLOGI/PLOGI/PRLI; port vs WWN zoning'],['Tracing (T7)','fabric name server shows logged-in WWPNs; trace a frame from host to LUN']],
  mistakes:[['FC-4 = physical layer','Reverse: FC-0 is physical, FC-4 maps SCSI (Jul 2025 MCQ).'],['WWN changes at login','The WWN is permanent; the FC address is assigned at login.'],['Zoning vs LUN masking','Zoning: on switches, port-to-port. Masking: on arrays, host-to-LUN.']],
  check:[['Which FC layer maps block I/O SCSI commands into FC frames?','FC-4.'],['Size of a WWN?','64 bits.'],['Which zoning survives moving a cable to another switch port?','WWN (soft) zoning.']]
 },
 dg:[{svg:D.layers(['FC-4  Upper-layer protocol mapping (SCSI → FCP, IP, FICON)','FC-3  Common services','FC-2  Framing, flow control, classes of service (routing)','FC-1  Encode / decode (8b/10b), link control','FC-0  Physical: cables, connectors, optics, signalling'],{W:620,lh:42}),cap:'Fibre Channel protocol stack'},
     {svg:D.layers([['SOF','Frame header (24 B)','Data field (0–2112 B)','CRC','EOF']],{W:620,lh:46}),cap:'FC frame structure'}],
 qs:[
  {q:'Explain FC architecture: protocol stack, addressing, WWN and frame structure.', m:'8 marks', a:`<p>Use the five headings in the long-answer plan; draw the stack and the frame; give the 24-bit address breakdown and the 15,663,104 calculation; finish with zoning types.</p>`}
 ]},

/* ------------------------------------------------------------------ */
{id:'ip-san', title:'IP SAN and iSCSI',
 sum:'Why IP SAN; iSCSI components (initiator, target, IP network, gateway); host connectivity options; native vs bridged topologies; protocol stack; iSCSI names; discovery; securing iSCSI with one-way/two-way CHAP.',
 syl:'IP-SAN, IPSAN-iSCSI components',
 imp:'H', why:'May 2026 Q22a (overview of IP in SAN) and Q22b (FC components in iSCSI), Jul 2025 Q22a; 2018 papers (one-way/two-way security, native vs bridged recommendation); Nov 2025 MCQ on iSCSI gateway.',
 L:{
  simple:'An <b>IP SAN</b> carries block storage traffic over ordinary Ethernet/IP networks instead of Fibre Channel. <b>iSCSI</b> does this by wrapping SCSI commands inside TCP/IP packets. A server (the <b>initiator</b>) talks to a storage array (the <b>target</b>) using normal network switches.',
  terms:[['Initiator','The host side that starts SCSI commands (software initiator, TOE NIC, or iSCSI HBA).'],['Target','The storage side that receives commands and holds LUNs.'],['TOE','TCP Offload Engine — a NIC that does TCP processing so the host CPU doesn\'t.'],['iSCSI gateway','A bridge that converts between iSCSI (IP) and FC, so iSCSI hosts can use FC storage.'],['IQN','iSCSI Qualified Name, e.g. <code>iqn.2008-02.com.example:storage.disk1</code>.'],['CHAP','Challenge-Handshake Authentication Protocol — password-based login check without sending the password.']],
  analogy:'iSCSI is like <b>Retrofit sending requests over the normal internet</b> instead of a private leased line: the "payload" is SCSI disk commands, the transport is TCP/IP. CHAP is like an <b>OTP challenge</b>: the server sends a random number, you answer with a hash using a shared secret, so the secret itself never travels.',
  keys:[
   '<b>Why IP SAN:</b> uses existing Ethernet/IP infrastructure and skills, lower cost, long distances over IP, good for small/mid firms and for replication/DR.',
   '<b>iSCSI components:</b> initiators (hosts), targets (arrays or gateways), IP network; an <b>iSCSI gateway</b> for FC–IP communication.',
   '<b>Host connectivity options:</b> standard NIC + software initiator (cheapest, uses host CPU), TOE NIC (TCP offloaded), iSCSI HBA (iSCSI and TCP offloaded, can boot from SAN).',
   '<b>Topologies:</b> <b>native</b> — initiators connect directly to iSCSI targets over IP (no FC); <b>bridged</b> — initiators use iSCSI to a gateway, which talks FC to FC storage. Gateway is configured as an FC initiator to the array.',
   '<b>Protocol stack:</b> SCSI (commands) → iSCSI (session, login, PDU) → TCP (reliable delivery, flow control, retransmission) → IP (addressing, routing) → Ethernet (physical). Maps to OSI layers.',
   '<b>Names:</b> IQN (iqn.date.reversed-domain:name), EUI (eui.0300732A32598D26, 64-bit), NAA (naa.+16/32 hex). <b>Discovery:</b> SendTargets or iSNS (Internet Storage Name Service).',
   '<b>Security — one-way vs two-way CHAP:</b> one-way: target authenticates the initiator. Two-way (mutual): initiator also authenticates the target. Add VLANs/isolated network, IPsec for encryption, LUN masking.'
  ],
  formula:[],
  mn:'Stack top-down <b>"Some Interesting Things In Ethernet"</b> = SCSI, iSCSI, TCP, IP, Ethernet. Host options <b>"NIC-TOE-HBA" = "Nice Toes Hurt"</b> (cheapest → most offloaded). Topologies <b>"Native = No FC; Bridged = Both"</b>.',
  two:'IP SAN transports block storage over TCP/IP networks. In iSCSI, SCSI commands are encapsulated in TCP/IP between initiators (hosts using a software initiator, TOE NIC or iSCSI HBA) and targets. Topologies are native (pure IP to iSCSI storage) or bridged (through an iSCSI gateway to FC storage). Nodes use IQN/EUI names and are secured with one-way or mutual CHAP.',
  long:[['Overview of IP in SAN','why IP SAN, protocols: iSCSI, FCIP (and FCoE)'],['iSCSI components','initiator, target, IP network, gateway'],['Host connectivity','NIC + SW initiator, TOE, iSCSI HBA table'],['Topologies','native vs bridged diagrams'],['Protocol stack + naming + discovery','layer diagram; IQN/EUI; SendTargets, iSNS'],['Security','one-way vs two-way CHAP sequence, VLAN, IPsec']],
  mistakes:[['iSCSI "replaces" SCSI','It carries SCSI; the commands stay SCSI.'],['iSCSI gateway configured with initiator\'s IP','The <b>initiator</b> is configured with the <b>gateway\'s</b> IP; the gateway is an iSCSI target to hosts and an FC initiator to storage (Nov 2025 MCQ asks the false statement).'],['FCoE = iSCSI','FCoE carries FC frames in Ethernet with no TCP/IP.']],
  check:[['Which iSCSI host option offloads both TCP and iSCSI processing?','iSCSI HBA.'],['A university has a good network and no existing storage. Native or bridged iSCSI?','Native — no FC exists, so a gateway adds cost with no benefit.'],['In mutual CHAP, who authenticates whom?','Target authenticates initiator and initiator authenticates target.']]
 },
 dg:[{svg:D.compare({title:'Native iSCSI',items:['Hosts (NIC/TOE/HBA) → IP switch','→ iSCSI storage array ports','No FC anywhere','Cheapest, simplest']},{title:'Bridged iSCSI',items:['Hosts → IP switch → iSCSI gateway','Gateway → FC switch → FC array','Reuses existing FC storage','Gateway = target to hosts, initiator to FC']},{mid:'vs'}),cap:'iSCSI topologies'},
     {svg:D.graph({w:640,h:250,label:'CHAP',nodes:[{id:'i',x:110,y:125,shape:'rect',w:140,h:170,label:'Initiator (host)',f:1,bold:true},{id:'t',x:530,y:125,shape:'rect',w:140,h:170,label:'Target (array)',f:3,bold:true}],
      edges:[['i','t','1. Login request',{bend:-60}],['t','i','2. Challenge (random)',{bend:-20}],['i','t','3. Hash(secret+challenge)',{bend:-20}],['t','i','4. Accept / reject',{bend:-60}]],
      notes:[{x:320,y:240,t:'Two-way CHAP: repeat 2–4 in the other direction',max:60}]}),cap:'One-way CHAP; two-way adds the reverse check'}],
 qs:[
  {q:'Write down the overview of IP in SAN implementation.', m:'8 marks', a:`<p>See the <a href="solved.html?u=2">Unit 2 solved page</a> (May 2026 Q22a).</p>`},
  {q:'Explain in detail one-way and two-way security implementation in IP SAN.', m:'12 marks (2018)', a:`<p>One-way CHAP: target stores initiator's secret; on login it sends a challenge; initiator returns hash(ID + secret + challenge); target compares → access. Two-way: after step 4 the initiator challenges the target with the target's secret, so a fake target can't capture data. Configure: set CHAP name/secret on target per initiator; enable mutual secret on initiator. Add isolated VLAN/physical network, IPsec for encryption in transit, LUN masking, iSNS discovery domains. Draw the 4-step sequence.</p>`}
 ]},

/* ------------------------------------------------------------------ */
{id:'fcip-fcoe', title:'FCIP and FCoE',
 sum:'FCIP tunnels FC over IP between distant SANs; FCoE carries FC frames directly in Ethernet using CNAs, FCoE switches and Converged Enhanced Ethernet.',
 syl:'FCoE (and FCIP as part of IP SAN)',
 imp:'M', why:'Nov 2025 MCQ (FCoE carries FC over Ethernet without separate cabling); the FCoE/FCIP/iSCSI difference is a common short note.',
 L:{
  simple:'<b>FCIP</b> joins two FC SANs that are far apart by tunnelling FC frames inside IP packets (used for disaster-recovery replication). <b>FCoE</b> puts FC frames straight into Ethernet frames inside one data centre, so the same cable carries both LAN and SAN traffic.',
  terms:[['Tunnel','Wrapping one protocol\'s packets inside another\'s so they can cross a network the first can\'t.'],['CNA (Converged Network Adapter)','One card that acts as both NIC and FC HBA for FCoE.'],['CEE / DCB','Converged Enhanced Ethernet / Data Centre Bridging — Ethernet extensions that make it lossless (priority flow control) so FC can run on it.'],['FCoE switch','A switch with an Ethernet bridge and an FC forwarder (FCF) that can talk to both Ethernet and FC.']],
  analogy:'<b>FCIP</b> is like a <b>VPN</b>: two office networks far apart connected through a tunnel over the internet. <b>FCoE</b> is like <b>USB-C</b> carrying both charging and data on one cable — one wire for LAN and SAN.',
  keys:[
   '<b>FCIP:</b> IP-based tunnelling of FC between FC SAN islands over long distances; FCIP gateway/router at each site; FC fabrics merge (or stay isolated with routing); used for remote replication and DR.',
   '<b>FCoE:</b> encapsulates FC frames in Ethernet frames (no TCP/IP); needs lossless Ethernet (CEE/DCB: priority-based flow control, enhanced transmission selection, congestion notification).',
   '<b>FCoE components:</b> CNA in hosts, Ethernet cables (copper twinax or optical), FCoE switch (Ethernet bridge + FCF), connection to existing FC SAN and LAN.',
   '<b>Benefits of FCoE:</b> I/O consolidation — fewer adapters, cables and switch ports; lower power and cooling; keeps FC management model.',
   '<b>Not routable:</b> FCoE works inside a data centre (layer 2); FCIP and iSCSI are routable over IP.'
  ],
  more:`<table><tr><th></th><th>iSCSI</th><th>FCIP</th><th>FCoE</th></tr>
<tr><td>Carries</td><td>SCSI over TCP/IP</td><td>FC frames over TCP/IP</td><td>FC frames over Ethernet</td></tr>
<tr><td>Purpose</td><td>Host ↔ storage over IP</td><td>Connect distant FC SANs</td><td>Converge LAN + SAN in a DC</td></tr>
<tr><td>Uses TCP/IP?</td><td>Yes</td><td>Yes</td><td>No</td></tr>
<tr><td>Routable over WAN?</td><td>Yes</td><td>Yes</td><td>No</td></tr>
<tr><td>Host adapter</td><td>NIC / TOE / iSCSI HBA</td><td>FC HBA (gateway does IP)</td><td>CNA</td></tr></table>`,
  formula:[],
  mn:'<b>"iSCSI = I talk SCSI on IP; FCIP = FC In a Pipe (tunnel); FCoE = FC on Ethernet, no IP"</b>.',
  two:'FCIP is a tunnelling protocol that carries FC frames over IP to connect geographically separated FC SANs, mainly for remote replication. FCoE encapsulates FC frames directly in lossless Ethernet frames, using CNAs and FCoE switches, so LAN and SAN traffic share one converged network inside a data centre.',
  long:[['FCIP','definition, topology diagram (SAN A — FCIP gateway — IP WAN — gateway — SAN B), use in DR'],['FCoE','definition, why lossless Ethernet (CEE) is needed'],['FCoE components','CNA, cables, FCoE switch (FCF)'],['Benefits','fewer cables/adapters, power, management'],['Comparison table','iSCSI vs FCIP vs FCoE']],
  mistakes:[['FCoE over the internet','FCoE is not IP-routable; it stays within a data centre.'],['FCIP connects hosts to storage','FCIP connects SAN to SAN; iSCSI connects hosts to storage.']],
  check:[['Which allows FC traffic directly over Ethernet without separate cabling?','FCoE (Nov 2025 MCQ).'],['What card does a host need for FCoE?','A Converged Network Adapter (CNA).'],['Main use of FCIP?','Remote replication / connecting distant FC SANs for DR.']]
 },
 dg:[{svg:D.graph({w:720,h:200,label:'FCIP',nodes:[{id:'a',x:80,y:80,shape:'rect',w:120,h:56,label:'FC SAN (Site A)',f:2},{id:'g1',x:240,y:80,shape:'rect',w:110,h:50,label:'FCIP gateway',f:6},{id:'w',x:370,y:80,shape:'circle',r:44,label:'IP WAN',f:5},{id:'g2',x:500,y:80,shape:'rect',w:110,h:50,label:'FCIP gateway',f:6},{id:'b',x:650,y:80,shape:'rect',w:120,h:56,label:'FC SAN (Site B, DR)',f:3}],
   edges:[['a','g1','',{noarrow:true}],['g1','w','',{noarrow:true}],['w','g2','',{noarrow:true}],['g2','b','',{noarrow:true}]],notes:[{x:360,y:170,t:'FC frames travel inside IP packets (tunnel) → remote replication',max:80}]}),cap:'FCIP connects distant FC SANs'},
  {svg:D.graph({w:680,h:230,label:'FCoE',nodes:[{id:'h',x:90,y:115,shape:'rect',w:130,h:60,label:'Server with CNA',f:1},{id:'s',x:330,y:115,shape:'rect',w:150,h:80,label:'FCoE switch (Ethernet bridge + FCF)',f:2,bold:true},{id:'l',x:570,y:55,shape:'rect',w:140,h:46,label:'Ethernet LAN',f:5},{id:'f',x:570,y:175,shape:'rect',w:140,h:46,label:'FC SAN / storage',f:3}],
   edges:[['h','s','one 10GbE cable (LAN + FC)'],['s','l'],['s','f']]}),cap:'FCoE converges LAN and SAN on one link'}],
 qs:[
  {q:'Differentiate iSCSI, FCIP and FCoE.', m:'4–8 marks', a:`<p>Use the comparison table (what is carried, purpose, uses TCP/IP?, routable?, adapter) plus a small diagram of each.</p>`}
 ]},

/* ------------------------------------------------------------------ */
{id:'nas', title:'NAS: Components, I/O Operations, Implementations & Protocols',
 sum:'General-purpose server vs NAS device, benefits of NAS, file systems and sharing, NAS head and storage, NAS I/O, unified/gateway/scale-out NAS, NFS and CIFS, factors affecting NAS performance.',
 syl:'NAS — NAS I/O operations — NAS implementations',
 imp:'H', why:'Nov 2025 Q22b (GP server vs NAS + benefits), Nov 2024 Q22a (NAS vs SAN), May 2026 Part C (college mini-NAS), 2018 papers (NAS components, scale-up, file-sharing protocols) + MCQs.',
 L:{
  simple:'<b>NAS</b> is a dedicated file server appliance connected to the normal LAN. Clients ask for <b>files by name</b> using NFS (Unix/Linux) or CIFS/SMB (Windows). It is easier and cheaper than a SAN and is ideal for sharing files among many users.',
  terms:[['NAS head','The "brain" of the NAS: CPU, memory, network ports, an optimised OS and file-sharing protocols.'],['NFS','Network File System — file-sharing protocol for UNIX/Linux (v2, v3 stateless, v4 stateful, v4.1 pNFS).'],['CIFS / SMB','Common Internet File System / Server Message Block — Windows file sharing; stateful.'],['Mount','Attaching a remote or local file system into the folder tree so it can be used.'],['Scale-out','Grow by adding more nodes (head + storage) to a cluster that acts as one system.']],
  analogy:'NAS is like <b>Google Drive for your office LAN</b>: everyone opens files by name, the device handles permissions and folders. A general-purpose server is like a full laptop doing file sharing <i>and</i> email <i>and</i> apps; a NAS is like a dedicated Chromecast — does one job and does it efficiently.',
  keys:[
   '<b>GP server vs NAS device:</b> a general-purpose server runs a full OS for many apps (email, DB, print) and shares files as a side job; a NAS device has a stripped-down, optimised OS built only for file serving (single-purpose), so it is faster, more reliable and simpler to manage.',
   '<b>Benefits of NAS:</b> comprehensive access (many-to-one, one-to-many), improved efficiency (dedicated OS), flexibility (UNIX and Windows clients), centralised storage, simplified management, scalability, high availability (clustering, replication), security (authentication, file locking, ACLs), low cost, ease of deployment.',
   '<b>Components:</b> NAS head (CPU, memory, NICs, optimised OS, NFS/CIFS, network management) + storage (internal disks or external array, via FC/SCSI/SAS).',
   '<b>NAS I/O operation:</b> (1) client sends a file request over TCP/IP; (2) NAS head receives it, converts it to a block request for the storage; (3) storage returns blocks; (4) NAS head converts them back into file data and sends to the client over the network.',
   '<b>Implementations:</b> <b>unified</b> (NAS + SAN in one array: file + block), <b>gateway</b> (NAS head with no own disks; uses external SAN storage, can scale head and storage separately), <b>scale-out</b> (pool many nodes into a cluster with one file system; add nodes to grow capacity and performance).',
   '<b>Protocols:</b> NFS (UNIX; RPC-based; v3 stateless, v4 stateful + security), CIFS/SMB (Windows; stateful, file/record locking, Unicode names, fault tolerance). Both support search, open/read/write/close, change attributes, links.',
   '<b>Factors affecting NAS performance:</b> number of hops, authentication with directory services, retransmissions, over-utilised routers/switches, file/directory lookup and metadata requests, over-utilised NAS devices or clients.'
  ],
  more:`<table><tr><th></th><th>General-purpose server</th><th>NAS device</th></tr>
<tr><td>OS</td><td>Full general OS</td><td>Optimised, single-purpose OS</td></tr>
<tr><td>Jobs</td><td>Apps, email, DB, print + file sharing</td><td>File serving only</td></tr>
<tr><td>Performance for files</td><td>Shared CPU/memory, slower</td><td>Tuned for file I/O</td></tr>
<tr><td>Management</td><td>Complex, patch whole OS</td><td>Simple web/GUI</td></tr>
<tr><td>Reliability</td><td>More software = more failure points</td><td>Fewer components, clustering</td></tr>
<tr><td>Scaling</td><td>Limited</td><td>Gateway / scale-out options</td></tr></table>`,
  formula:[],
  mn:'NAS benefits <b>"A FISH CLEAN"</b>... simpler: <b>"CEF-CSSHS-LE"</b> is hard; use <b>"Cheap, Easy, Central, Scalable, Secure, Shared"</b>. Implementations <b>"U-G-S" = "Unified, Gateway, Scale-out" — "Use Good Storage"</b>. I/O steps <b>"Ask → Convert → Fetch → Return"</b>.',
  two:'NAS is a dedicated, IP-based file-sharing device on the LAN with its own optimised OS. It consists of a NAS head (CPU, memory, NICs, file-sharing protocols NFS/CIFS) and storage. Unlike a general-purpose server it does only file serving, giving better efficiency, simple management and scalability. NAS can be implemented as unified, gateway or scale-out NAS.',
  long:[['Definition','file-level access over IP; NFS/CIFS'],['GP server vs NAS','comparison table'],['Components and I/O operation','NAS head + storage diagram; 4-step I/O flow'],['Implementations','unified, gateway, scale-out with connectivity'],['Benefits','list 8–10 with one line each'],['Performance factors / protocols','as asked']],
  mistakes:[['"NAS needs an HBA on each host"','NAS uses the normal NIC and TCP/IP. HBAs are for SAN (May 2026 MCQ statement iii is false).'],['Gateway NAS has its own disks','No — it uses external SAN storage.'],['NFS v3 is stateful','NFS v3 is stateless; v4 is stateful.']],
  check:[['A NAS solution is most appropriate for which data environment?','Shared access (May 2025 MCQ).'],['Key advantage of NAS over DAS?','Easier file sharing across multiple devices (Nov 2024 MCQ).'],['Which NAS implementation has no storage of its own?','Gateway NAS.']]
 },
 dg:[{svg:D.graph({w:760,h:250,label:'NAS I/O',nodes:[
   {id:'c',x:80,y:125,shape:'rect',w:120,h:60,label:'Clients (NFS / CIFS)',f:1},
   {id:'l',x:230,y:125,shape:'rect',w:100,h:50,label:'IP LAN',f:5},
   {id:'h',x:420,y:125,shape:'rect',w:170,h:130,label:'NAS head: CPU, memory, NICs, optimised OS, NFS/CIFS',f:2,bold:true},
   {id:'s',x:660,y:125,shape:'rect',w:130,h:90,label:'Storage (disks / array)',f:3}],
  edges:[['c','l','1 file request',{ly:-14}],['l','h','',{}],['h','s','2 block I/O',{ly:-14}],['s','h','3 blocks',{bend:40}],['h','c','4 file data back',{bend:70}]]}),cap:'NAS components and I/O operation'},
  {svg:D.tree('NAS implementations',[{t:'Unified',leaves:['NAS + SAN in one box','File + block','One management']},{t:'Gateway',leaves:['NAS head only','Uses FC SAN storage','Scale head & storage separately']},{t:'Scale-out',leaves:['Cluster of nodes','One file system','Add nodes to grow']}]),cap:'Three NAS implementations'}],
 qs:[
  {q:'Discuss how a general-purpose server is different from a NAS device. List and detail the benefits of NAS.', m:'8 marks', a:`<p>See the <a href="solved.html?u=2">Unit 2 solved page</a> (Nov 2025 Q22b).</p>`},
  {q:'Explain the components of NAS and the key benefits offered by NAS.', m:'12 marks (2018)', a:`<p>NAS head (CPU, memory, NICs, optimised OS, NFS/CIFS, management) + storage; I/O operation flow; implementations; benefits list.</p>`},
  {q:'Compare the file-sharing protocols supported by NAS (NFS vs CIFS).', m:'4 marks', a:`<p>NFS: UNIX/Linux, RPC-based, v3 stateless, v4 stateful with Kerberos security, v4.1 pNFS. CIFS/SMB: Windows, stateful, file/record locking, Unicode file names, auto-reconnect (fault tolerance), user-level authentication.</p>`}
 ]},

/* ------------------------------------------------------------------ */
{id:'object-cas', title:'Object-Based Storage, CAS and Unified Storage',
 sum:'Why object storage; objects = data + metadata + ID; OSD architecture and operations; CAS for fixed content (content address, features); unified storage combining block, file and object.',
 syl:'NAS and object-based, and unified storage (CAS)',
 imp:'H', why:'May 2025 Q22b (object-based storage for a college), May 2026 Part C (unified storage for a college NAS), 2018 papers (CAS features, OBS architecture).',
 L:{
  simple:'<b>Object storage</b> keeps data as <b>objects</b>: the data itself, rich <b>metadata</b>, and a unique <b>object ID</b> — in a flat address space (no folders). You fetch an object by its ID. <b>CAS</b> (Content-Addressed Storage) is object storage for data that never changes, where the ID is calculated from the content itself. <b>Unified storage</b> is one array that serves block (SAN), file (NAS) and object together.',
  terms:[['Object ID (OID)','A unique identifier for an object, generated (often by hashing) when it is stored.'],['Flat address space','All objects live at one level, found by ID — no folder tree, so it scales to billions of objects.'],['Fixed content','Data that is not changed after creation: X-rays, scanned records, emails kept for compliance, videos.'],['Content address','An ID computed from the data (hash). If the data changed, the address would change.'],['Single-instance storage','Store identical content only once (same hash → same object).']],
  analogy:'Object storage is like <b>Firebase Cloud Storage or S3</b>: you upload a file and get back a key/URL; you fetch it by key, attach metadata (contentType, owner), and there is no real folder tree. <b>CAS</b> is like a <b>Git commit hash</b>: the ID is computed from the content, so the same content always has the same ID and any change gives a new ID (tamper evident).',
  keys:[
   '<b>Why object storage:</b> unstructured data growth, need for rich metadata, scalability to billions of items, policy-based management, web/cloud access via REST (HTTP).',
   '<b>Object = data + metadata + OID.</b> Metadata: system (size, dates) and user-defined (patient ID, course, retention).',
   '<b>OSD architecture:</b> metadata service (generates OID, maps OID ↔ location) + storage service (stores objects on disks) + nodes connected by a private network; clients reach it over IP (REST/SOAP or an object API).',
   '<b>Store:</b> app sends file → OSD splits into data + metadata → OID created (hash) → object stored, OID returned to app. <b>Retrieve:</b> app sends OID → metadata service finds location → object returned.',
   '<b>Benefits of OBS:</b> security & reliability (integrity checks via hash), platform independence, scalability, easy management (policies), multi-tenancy.',
   '<b>CAS features:</b> content authenticity (hash proves no change), content integrity, location independence, single-instance storage (dedup), retention enforcement (cannot delete before retention date), record-level protection and disposition, technology independence, fast record retrieval, load balancing.',
   '<b>Unified storage:</b> one platform with unified controllers serving block (FC/iSCSI/FCoE), file (NFS/CIFS) and object (REST) to all hosts; one management interface; lower cost and simpler than three separate systems.'
  ],
  more:`<table><tr><th></th><th>Block (SAN)</th><th>File (NAS)</th><th>Object (OBS/CAS)</th></tr>
<tr><td>Unit</td><td>Fixed-size block</td><td>File in folders</td><td>Object (data+metadata+ID)</td></tr>
<tr><td>Addressing</td><td>LUN + LBA</td><td>Path name</td><td>Object ID (flat)</td></tr>
<tr><td>Metadata</td><td>None</td><td>Basic (name, size, dates)</td><td>Rich, custom</td></tr>
<tr><td>Access</td><td>FC / iSCSI</td><td>NFS / CIFS</td><td>REST/HTTP API</td></tr>
<tr><td>Best for</td><td>Databases</td><td>Shared documents</td><td>Archives, media, cloud, fixed content</td></tr></table>`,
  formula:[],
  mn:'Object = <b>"D-M-ID"</b> ("Data, Metadata, ID" — like a parcel: contents, label, tracking number). CAS features <b>"A-I-L-S-R"</b> = "<b>A</b>uthentic, <b>I</b>ntegrity, <b>L</b>ocation-independent, <b>S</b>ingle-instance, <b>R</b>etention" — "<b>A</b>lways <b>I</b> <b>L</b>ock <b>S</b>afe <b>R</b>ecords".',
  two:'Object-based storage stores data as objects, each with the data, metadata and a unique object ID in a flat address space; an OSD has metadata and storage services and is accessed over IP. CAS is object storage for fixed content in which the address is derived from the content (hash), giving authenticity, single-instance storage and retention enforcement. Unified storage combines block, file and object access in one system.',
  long:[['Need for object storage','unstructured growth, metadata, scale'],['Object structure and OSD architecture','diagram: app → metadata service + storage service'],['Store and retrieve process','numbered steps'],['CAS','definition, content address, features list, use (X-rays, email archives)'],['Unified storage','diagram of one array with block, file, object access'],['Comparison/benefits','block vs file vs object table']],
  mistakes:[['"Object storage uses folders"','It uses a flat address space; "folders" in S3 are just name prefixes.'],['CAS for frequently edited files','CAS is for fixed content; changing data changes its address.']],
  check:[['What three parts make an object?','Data, metadata and object ID.'],['Why can CAS prove a record was not altered?','Its address is a hash of the content; any change gives a different hash.'],['What does unified storage combine?','Block, file and object access in one platform.']]
 },
 dg:[{svg:D.graph({w:760,h:250,label:'OSD',nodes:[
   {id:'a',x:80,y:125,shape:'rect',w:120,h:60,label:'Application / client',f:1},
   {id:'n',x:240,y:125,shape:'rect',w:90,h:50,label:'IP (REST)',f:5},
   {id:'m',x:440,y:60,shape:'rect',w:190,h:56,label:'Metadata service: create OID, map OID → location',f:2},
   {id:'s',x:440,y:190,shape:'rect',w:190,h:56,label:'Storage service: store object on disks',f:3},
   {id:'o',x:670,y:125,shape:'rect',w:150,h:80,label:'Object = Data + Metadata + OID',f:6,bold:true}],
  edges:[['a','n','',{noarrow:true}],['n','m'],['n','s'],['m','s','',{dash:true}],['s','o','',{noarrow:true,dash:true}]]}),cap:'Object-based storage device (OSD) architecture'},
  {svg:D.layers([['Block hosts (FC / iSCSI / FCoE)','File clients (NFS / CIFS)','Object apps (REST)'],'Unified controllers (one OS, one management)','Shared storage pool (RAID groups, thin pools)'],{W:640,lh:48}),cap:'Unified storage'}],
 qs:[
  {q:'Develop an object-based storage architecture for a college storage management system.', m:'8 marks', a:`<p>Objects: assignments, lecture videos, scanned certificates, ID photos. Metadata: student roll no, course, semester, retention years, access level. Architecture (draw): college apps/LMS → REST over campus IP network → OSD cluster (metadata nodes + storage nodes) with replication across two buildings. Store/retrieve steps with OID. Policies: lecture videos on cheaper tier after semester; certificates in CAS-style retention (no delete for N years). Benefits: scale to millions of files, search by metadata, integrity via hashes, multi-tenant per department.</p>`},
  {q:'Demonstrate CAS, an object-based storage designed for secure online storage and retrieval of fixed content, with features and configuration.', m:'12 marks (2018)', a:`<p>Definition, content address (hash), store/retrieve flow, features list (authenticity, integrity, location independence, single-instance, retention enforcement, record-level protection, fast retrieval, load balancing), examples (X-rays, email archive, legal records).</p>`}
 ]},

/* ------------------------------------------------------------------ */
{id:'case-labs', title:'Lab Scenarios: College Mini-NAS (T5), Heterogeneous SAN (T6), FC & iSCSI Tracing (T7)',
 sum:'Apply Unit 2 to the syllabus practice tasks: a USRobotics mini-NAS for a college office, a SAN in a mixed-vendor/OS environment, and configuring and tracing FC and iSCSI paths.',
 syl:'T5 USRobotics Mini NAS for a college office; T6 SAN infrastructure in a heterogeneous environment; T7 configuration and tracing of FC SAN and iSCSI SAN',
 imp:'M', why:'May 2026 Part C (college mini-NAS + unified storage), Nov 2024 Q22b (SAN in a heterogeneous environment).',
 L:{
  simple:'These are "apply it" questions. You are given a small real setup and asked to analyse its needs and recommend improvements, using the NAS, SAN and unified-storage ideas from this unit.',
  terms:[['Heterogeneous environment','A data centre with mixed vendors, operating systems (Windows, Linux, UNIX) and storage types.'],['Interoperability','Different devices working together correctly (checked using vendor support matrices).'],['Multipathing','Using two or more paths between host and storage, with automatic failover.'],['Tracing','Following an I/O path end to end (host → HBA/NIC → switch → array port → LUN) to check or troubleshoot it.']],
  analogy:'A mini-NAS in a college office is like a <b>shared Google Drive folder on a single external drive</b>: easy, but if that one box dies, everything is gone. Unified storage is like moving to a proper <b>Workspace setup</b> with redundancy, sharing for apps and documents, and admin controls.',
  keys:[
   '<b>T5 college mini-NAS — needs:</b> shared folders for staff, backup of office PCs, remote access for staff, simple management, low budget.',
   '<b>Its weaknesses:</b> single point of failure (one box/one disk or simple RAID 1), limited capacity and performance, consumer-grade security, remote access exposed to the internet, no block storage for apps (fee DB, ERP).',
   '<b>Improvements with unified storage:</b> one array giving file (NFS/CIFS shares for staff) + block (iSCSI LUN for the fee/ERP database) + object (archived certificates); RAID 6 + hot spare; dual controllers; snapshots and scheduled backup to cloud/off-site; AD-based access control and quotas; VPN for remote access instead of open ports; monitoring and alerts.',
   '<b>T6 SAN in a heterogeneous environment — challenges:</b> different OS multipathing drivers, HBA/firmware/switch/array compatibility, zoning per OS, LUN masking, mixed FC speeds, vendor support, management across tools.',
   '<b>T6 strategies:</b> check vendor interoperability (support) matrices; standardise HBA firmware; separate zones per OS/application (single-initiator zoning); use host-group LUN masking; NPIV for VMs; one SAN management tool (SMI-S standard); plan with dual fabrics; test before production.',
   '<b>T7 configure & trace FC:</b> install HBA → note WWPN → cable to switch → FLOGI (check name server) → create zone (host WWPN + array port) → array: host group + LUN masking → host rescan → multipath check → trace with switch port stats and host logs.',
   '<b>T7 configure & trace iSCSI:</b> configure NIC/VLAN → set initiator IQN → add discovery address (SendTargets/iSNS) → CHAP → login → LUN appears → format/mount → trace with ping/traceroute, iSCSI session list, packet capture of TCP 3260.'
  ],
  formula:[],
  mn:'Case answer shape <b>"N-W-R"</b>: <b>N</b>eeds → <b>W</b>eaknesses → <b>R</b>ecommendations (with diagram). iSCSI port <b>3260</b> ("three-two-six-zero: 3 friends, 2 phones, 6 apps, 0 sleep").',
  two:'For a college office using a mini-NAS for backup and remote access, the needs are shared files, backups and remote access on a low budget; the weaknesses are a single point of failure, limited capacity and weak security. A unified storage system with RAID, dual controllers, snapshots, off-site backup, access control and VPN-based remote access gives file, block and object storage in one manageable platform.',
  long:[['Current setup and needs','describe the mini-NAS and what the office uses it for'],['Analysis','capacity, performance, availability, security, backup gaps'],['Recommendation: unified storage','diagram; file + block + object; RAID 6, snapshots, replication'],['Security and remote access','AD/LDAP, quotas, VPN, encryption'],['Implementation steps / cost','phased plan'],['Conclusion','benefits over the mini-NAS']],
  mistakes:[['Writing generic NAS theory only','Marks need scenario-specific analysis: what the college stores, who uses it, what fails.'],['Ignoring remote access security','The question mentions remote access — address VPN/authentication.']],
  check:[['Default TCP port for iSCSI?','3260.'],['What document confirms HBA/switch/array compatibility?','The vendor interoperability (support) matrix.'],['One reason a mini-NAS is risky for a college office?','It is a single point of failure with limited protection and backup.']]
 },
 dg:[{svg:D.compare({title:'Today: USRobotics mini-NAS',items:['One small box, 1–2 disks','File shares + simple backup','Remote access via open port','Single point of failure','No block storage for apps']},{title:'Recommended: unified storage',items:['Dual controllers, RAID 6 + spare','File (CIFS/NFS) + block (iSCSI) + object','AD access control, quotas','Snapshots + off-site/cloud backup','Remote access only via VPN']},{mid:'→'}),cap:'T5: improving a college office mini-NAS'}],
 qs:[
  {q:'A college office uses a USRobotics Mini NAS for backup and remote access. Analyse its storage needs and recommend improvements using unified storage concepts.', m:'15 marks', a:`<p>See the <a href="solved.html?u=2">Unit 2 solved page</a> (May 2026 Q27).</p>`},
  {q:'Analyse the significance of implementing a SAN infrastructure in a heterogeneous environment. Discuss the challenges and strategies for ensuring compatibility and interoperability.', m:'8 marks', a:`<p>See the <a href="solved.html?u=2">Unit 2 solved page</a> (Nov 2024 Q22b).</p>`}
 ]}
],
flashcards:[
 ['SAN vs NAS access type','SAN = block; NAS = file.'],
 ['SAN I/O is called','Block I/O.'],
 ['FC SAN components','Node ports, cables & connectors, interconnect devices (hub, switch, director), management software.'],
 ['MMF vs SMF','MMF: many modes, modal dispersion, short distance. SMF: one mode, long distance, costlier.'],
 ['FC connectors','SC, LC, ST.'],
 ['Three FC connectivity options','Point-to-point, arbitrated loop (FC-AL), switched fabric (FC-SW).'],
 ['FC-AL limits','Shared bandwidth, max 126 nodes, adding/removing a node disrupts the loop.'],
 ['FC switch port types','N, NL, E (ISL), F, FL, G.'],
 ['FC layer mapping SCSI to FC','FC-4.'],
 ['FC address size and parts','24 bits = domain + area + port.'],
 ['WWN size','64 bits (WWNN for node, WWPN for port).'],
 ['FC frame parts','SOF, header, data, CRC, EOF.'],
 ['Zoning types','Port (hard), WWN (soft), mixed.'],
 ['iSCSI components','Initiator, target, IP network, (gateway for FC).'],
 ['iSCSI host connectivity','NIC + software initiator, TOE NIC, iSCSI HBA.'],
 ['Native vs bridged iSCSI','Native: pure IP to iSCSI storage. Bridged: via gateway to FC storage.'],
 ['iSCSI name formats','IQN, EUI, NAA.'],
 ['One-way vs two-way CHAP','One-way: target checks initiator. Two-way: both check each other.'],
 ['FCIP purpose','Tunnel FC over IP to connect distant FC SANs (DR replication).'],
 ['FCoE needs','CNA, lossless Ethernet (CEE/DCB), FCoE switch.'],
 ['NAS components','NAS head (CPU, memory, NIC, optimised OS, NFS/CIFS) + storage.'],
 ['NAS implementations','Unified, gateway, scale-out.'],
 ['NFS vs CIFS','NFS: UNIX, v3 stateless/v4 stateful. CIFS/SMB: Windows, stateful.'],
 ['Object = ?','Data + metadata + object ID (flat address space).'],
 ['CAS key idea','Address computed from content (hash); fixed content, retention, single-instance.'],
 ['Unified storage','Block + file + object in one platform.']
],
quiz:[
 {p:'N25',no:5,q:'Modal dispersion occurs in',o:['Lucent connector','Straight tip connector','Multimode fibre','Standard connector'],a:2,why:'Many light modes in MMF arrive at different times.'},
 {p:'N25',no:6,q:'Fibre Channel Arbitrated Loop occurs when ___ are used.',o:['Routers','Hubs','Directors','Switches'],a:1,why:'FC-AL is built with hubs (shared loop).'},
 {p:'N25',no:7,q:'Identify the FALSE statement about iSCSI gateways.',o:['Enables communication between iSCSI host and FC storage','Is configured as an FC target','Works as a bridge between FC and IP','iSCSI initiator is configured with the gateway\'s IP address'],a:1,why:'Towards FC storage the gateway acts as an FC <b>initiator</b>, not a target (it is an iSCSI target to the hosts).'},
 {p:'N25',no:8,q:'Which allows Fibre Channel traffic to be transported directly over Ethernet without separate cabling?',o:['iSCSI','FCoE','FCIP','CIFS'],a:1,why:'FCoE puts FC frames in Ethernet frames.'},
 {p:'M26',no:5,q:'Identify the data storage technology used in the data centre.',o:['SAN','DAS','NAS','iSCSI'],a:0,why:'SAN is the shared block storage network of a data centre (May 2025 Q2 asks the same).'},
 {p:'M26',no:6,q:'Which three statements describe differences between SAN and NAS? (i) SAN is more expensive but faster (ii) NAS uses TCP/IP between hosts and NAS server (iii) NAS requires an HBA on the host (iv) SAN uses proprietary protocols between hosts and the fabric',o:['iii, ii, iv','i, ii, iv','ii, iii, iv','i, iii, iv'],a:1,why:'(iii) is false — NAS uses a normal NIC; HBAs are for SAN.'},
 {p:'M26',no:7,q:'I/O requests to disk storage on a SAN are called',o:['File I/Os','SAN I/Os','Block I/Os','Disk I/Os'],a:2,why:'SAN gives block-level access.'},
 {p:'M26',no:8,q:'FC SAN uses ___ for communication.',o:['Wi-Fi','Ethernet','Bluetooth','Fibre Channel'],a:3,why:'By definition.'},
 {p:'M25',no:1,q:'The most basic level of storage is',o:['SAN','DAS','NAS','iSCSI'],a:1,why:'DAS is direct, non-networked storage.'},
 {p:'M25',no:7,q:'A NAS solution is most appropriate for what type of data environment?',o:['Secured access','Shared access','Remote access','Parallel access'],a:1,why:'NAS is built for file sharing.'},
 {p:'M25',no:8,q:'In the SAN storage model, the operating system views storage resources as',o:['SCSI devices','SAN','NAS','FC'],a:0,why:'LUNs appear as local SCSI disks.'},
 {p:'M25',no:10,q:'A SAS port identifier is',o:['8 bit','16 bit','32 bit','64 bit'],a:3,why:'SAS addresses are 64-bit, WWN-style.'},
 {p:'M25',no:17,q:'Length of a (SCSI) Logical Unit Number is',o:['8 bit','16 bit','32 bit','64 bit'],a:3,why:'SAM defines an 8-byte (64-bit) LUN field.'},
 {p:'J25',no:6,q:'SAS inherited the multi-channel concept from',o:['IDE','iSCSI','InfiniBand','Fibre Channel'],a:3,why:'SAS borrowed multi-channel/serial ideas from FC.'},
 {p:'J25',no:8,q:'In the FC stack, which layer maps block I/O SCSI commands into FC frames?',o:['FC-4','FC-3','FC-1','FC-0'],a:0,why:'FC-4 is the upper-layer protocol mapping layer.'},
 {p:'J25',no:13,q:'Network-level virtualisation in a SAN fabric can be implemented with the virtualisation engine running in the',o:['HBA','RAID array','FC switch','FC channel'],a:2,why:'Fabric-based (network) virtualisation lives in the switch/appliance.'},
 {p:'N24',no:5,q:'The primary objective of a SAN is',o:['Connecting PCs to a shared printer','Managing internet connections','Wireless networking','Providing high-speed networked storage to multiple servers'],a:3,why:'Definition of SAN.'},
 {p:'N24',no:6,q:'In FC-SAN setups, the most widely used protocol for data transfer is',o:['FCoE','Fibre Channel','iSCSI','NFS'],a:1,why:'FC SAN = Fibre Channel (FCP).'},
 {p:'N24',no:7,q:'Key advantage of NAS over DAS is',o:['Higher capacity','Lower cost per GB','Easier file sharing across multiple devices','Better compression'],a:2,why:'NAS shares files over the LAN.'},
 {p:'N24',no:8,q:'In which system is centralised storage management NOT possible?',o:['NAS','DAS','FC-SAN','IP-SAN'],a:1,why:'DAS is tied to individual servers.'},
 {q:'Maximum nodes in an FC arbitrated loop?',o:['64','126','239','256'],a:1,why:'127 addresses, 126 nodes.'},
 {q:'Which iSCSI name format starts with a date and a reversed domain?',o:['EUI','NAA','IQN','WWN'],a:2,why:'iqn.yyyy-mm.reversed.domain:name.'},
 {q:'Which NAS implementation uses external SAN storage and has no disks of its own?',o:['Unified NAS','Gateway NAS','Scale-out NAS','Integrated NAS'],a:1,why:'Gateway NAS = head only.'},
 {q:'In CAS, the object address is derived from',o:['The disk LBA','The file path','The content (hash)','The WWN'],a:2,why:'Content address = hash of the content.'}
],
revision:`<h3>Three columns to remember</h3><table><tr><th>FC SAN</th><th>IP SAN</th><th>File / object</th></tr>
<tr><td>Block over FC. Components: node ports, cables (MMF/SMF), SC/LC/ST, hub/switch/director, software. P2P / FC-AL (126, shared, hubs) / FC-SW. FC-0..4 (FC-4 maps SCSI). 24-bit address, 64-bit WWN. SOF-hdr-data-CRC-EOF. Zoning.</td>
<td>iSCSI = SCSI over TCP/IP: initiator, target, IP network, gateway. NIC/TOE/HBA. Native vs bridged. IQN/EUI/NAA. CHAP one-way/two-way. FCIP = SAN-to-SAN tunnel. FCoE = FC in Ethernet with CNA + CEE.</td>
<td>NAS = files over LAN: head + storage; I/O 4 steps; unified/gateway/scale-out; NFS vs CIFS. Object = data + metadata + OID, flat. CAS = hash address, fixed content, retention. Unified = block + file + object.</td></tr></table>`
});
