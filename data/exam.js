/* Exam analysis: papers, pattern, tagged PYQs with model answers, 2018 kept/dropped, predictions */
(function(){
const findT=id=>{for(const u of ISM.units)for(const t of u.topics)if(t.id===id)return t;return null;};
const TD=(id,i)=>()=>{const t=findT(id);return t&&t.dg&&t.dg[i||0]?t.dg[i||0].svg:'';};
const TQ=(id,i)=>{const t=findT(id);return t&&t.qs&&t.qs[i]?t.qs[i].a:'';};
const plan=rows=>'<table><tr><th>Write this</th><th>Points to cover</th></tr>'+rows.map(r=>'<tr><td><b>'+r[0]+'</b></td><td>'+r[1]+'</td></tr>').join('')+'</table>';

const EX=ISM.exam={};
EX.papers=[
 {id:'M26',name:'May 2026 (21CSE359T)',short:'May 26',file:'21CSE359T 20.05.2026 FN.pdf / PYQ - May 2026.pdf',reg:21},
 {id:'N25',name:'Nov 2025 (21CSE359T)',short:'Nov 25',file:'21CSE359T 18.11.2025 AN.pdf / PYQ - Nov 2025.pdf',reg:21},
 {id:'J25',name:'Jul 2025 (21CSE359T)',short:'Jul 25',file:'21CSE359T 15.07.2025 FN.pdf / PYQ - Jul 2025.pdf',reg:21},
 {id:'M25',name:'May 2025 (21CSE359T)',short:'May 25',file:'21CSE359T 20.05.2025 FN.pdf / PYQ - May 2025.pdf',reg:21},
 {id:'N24',name:'Nov 2024 (21CSE359T)',short:'Nov 24',file:'21CSE359T 29.11.2024 FN.pdf',reg:21},
 {id:'o25',name:'Jun 2025 (18CSE360T)',short:'Jun 25 (18)',file:'PYQ - Jun 2025.pdf',reg:18},
 {id:'o24b',name:'Nov 2024 (18CSE360T)',short:'Nov 24 (18)',file:'PYQ - Nov 2024.pdf',reg:18},
 {id:'o24a',name:'Jul 2024 (18CSE360T)',short:'Jul 24 (18)',file:'PYQ - Jul 2024.pdf',reg:18},
 {id:'o23b',name:'Nov 2023 (18CSE360T)',short:'Nov 23 (18)',file:'PYQ - Nov 2023.pdf',reg:18},
 {id:'o23a',name:'Jun 2023 (18CSE360T, same as "PYQ - 2022-2023")',short:'Jun 23 (18)',file:'PYQ - Jun 2023.pdf',reg:18},
 {id:'o22b',name:'Nov 2022 (18CSE360T)',short:'Nov 22 (18)',file:'PYQ - Nov 2022.pdf',reg:18},
 {id:'o22a',name:'May 2022 (18CSE360T)',short:'May 22 (18)',file:'PYQ - May 2022.pdf',reg:18}
];
EX.pattern={
 parts:[
  {part:'A',how:'20 × 1 = 20',choice:'None (answer all)',spread:'4 MCQs per unit, in unit order (Q1–4 Unit 1 … Q17–20 Unit 5)',advice:'25 minutes max. Many are repeated or textbook one-liners (RAID 6, port binding, vendor lock-in, MTBF = reliability). Use the quiz pages.'},
  {part:'B',how:'5 × 8 = 40',choice:'Either (a) or (b) for each question',spread:'Q21 = Unit 1, Q22 = Unit 2, Q23 = Unit 3, Q24 = Unit 4, Q25 = Unit 5',advice:'≈ 18 minutes each. Diagram + 5–7 headed points + one example. Scenario questions (hospital, college, e-commerce, safe home) want the theory mapped onto the scenario.'},
  {part:'C',how:'1 × 15 = 15',choice:'Answer 1 of 2 (Q26 or Q27)',spread:'Any unit; mostly Units 1 and 3 so far',advice:'≈ 35 minutes. Case-study style. Structure: assumptions → architecture diagram → each sub-question as a heading → justification → conclusion.'}
 ],
 time:'3 hours',total:'75 marks',
 bloom:'Questions are tagged at Bloom levels 1–4 (remember → analyse), with many scenario-based "build / relate / analyse" items.',
 cNote:'The hospital X-ray / hospital data-centre case appeared as Part C in Nov 2025, May 2026 and May 2025 (and Nov 2023 in the old syllabus). Backup in a virtual environment for sensitive data appeared in Nov 2024 and Jul 2025. Unit 5 had a Part C only once (Nov 2024 Q27, future of cloud).'
};
EX.syllabus={};
ISM.units.forEach(u=>{EX.syllabus[u.n]=u.topics.map(t=>[t.syl||t.title,t.id]);});

EX.pyq=[
/* ================= MAY 2026 ================= */
{p:'M26',no:'21a',part:'B',unit:1,marks:8,type:'Theory',q:'Define data and list out the categories of data with examples.',topics:['ism-intro'],dg:TD('ism-intro',0),ans:`
<p><b>Data</b> is a collection of raw facts from which conclusions may be drawn (a number, a word, a photo pixel, a sensor reading). <b>Information</b> is data that has been processed and given context so it is useful for decisions. Example: <i>37.8</i> is data; "Patient 112 has a fever of 37.8 °C" is information.</p>
<p><b>Why data has grown:</b> cheaper and denser storage, faster networks and processors, digital devices everywhere (phones, cameras, IoT), and apps such as social media generating content continuously.</p>
<h4>Categories of data</h4>
<table><tr><th>Category</th><th>Meaning</th><th>Examples</th></tr>
<tr><td><b>Structured</b></td><td>Organised in rows and columns with a fixed schema, easily queried by DBMS</td><td>Bank transactions, student marks table, Room/SQLite table in an Android app</td></tr>
<tr><td><b>Unstructured</b></td><td>No fixed row/column format; ≈ 80–90% of all data; hard to query</td><td>Emails, PDFs, images, X-rays, videos, chat messages, call recordings</td></tr>
<tr><td><b>Semi-structured</b> (often added)</td><td>Has tags/keys but no rigid schema</td><td>JSON from a REST API, XML, log files</td></tr></table>
<p><b>Other ways to categorise:</b> by <b>source</b> (business/transactional, personal, machine/sensor, social); by <b>value over time</b> (hot, warm, cold — information life cycle); and <b>Big Data</b> characterised by volume, velocity and variety.</p>
<p><b>Conclusion:</b> since most data is unstructured and growing fast, organisations need storage that scales, protects and makes it accessible — which is the purpose of information storage management.</p>`},
{p:'M26',no:'21b',part:'B',unit:1,marks:8,type:'Theory',q:'Narrate the data storage mechanism with respect to varieties of data.',topics:['ism-intro','evolution'],dg:TD('evolution',0),ans:`
<p>Different varieties of data are stored by different mechanisms, because each has a different access pattern.</p>
<table><tr><th>Variety of data</th><th>Typical storage mechanism</th><th>Why</th></tr>
<tr><td>Structured (OLTP database records)</td><td><b>Block storage</b>: DAS or <b>FC/iSCSI SAN</b> LUNs, often RAID 1+0, with array cache</td><td>Small random I/Os, low latency, high IOPS</td></tr>
<tr><td>Unstructured files (documents, home directories, media)</td><td><b>File storage</b>: <b>NAS</b> over NFS/CIFS</td><td>Sharing across many users and OSes</td></tr>
<tr><td>Fixed content (X-rays, emails, archives, compliance data)</td><td><b>Object storage / CAS</b></td><td>Never changes; needs integrity (content address), retention, huge scale</td></tr>
<tr><td>Cloud/web/mobile content</td><td><b>Cloud object storage</b> (S3, GCS) via REST</td><td>Global access, pay-per-use, elastic</td></tr>
<tr><td>Backup/archival copies</td><td>Disk backup with dedup, tape, cloud archive tiers</td><td>Low cost per GB, long retention</td></tr></table>
<p><b>Evolution behind this:</b> server-centric (DAS, islands of storage) → information-centric (centrally managed shared storage: SAN, NAS) → unified/object and cloud storage. <b>Unified storage</b> serves block, file and object from one system.</p>
<p><b>Media level:</b> SSD for hot data, HDD (SAS/SATA) for warm data, tape/cloud archive for cold data — storage tiering puts each variety on the right medium.</p>`},
{p:'M26',no:'22a',part:'B',unit:2,marks:8,type:'Theory',q:'Write down the overview of IP in SAN implementation.',topics:['ip-san','fcip-fcoe'],dg:TD('ip-san',0),ans:`
<p><b>IP SAN</b> carries block-level storage traffic over standard IP/Ethernet networks instead of a dedicated Fibre Channel fabric. Drivers: existing IP networks and skills, low cost, long-distance reach (DR), and mature IP security/management.</p>
<h4>1. iSCSI</h4>
<ul><li>Encapsulates SCSI commands and data into TCP/IP packets. Stack: SCSI → iSCSI → TCP → IP → Ethernet.</li>
<li><b>Components:</b> iSCSI <b>initiator</b> (host: software initiator on a standard NIC, TOE NIC, or iSCSI HBA), <b>target</b> (storage array port), IP network (switches/routers), optional <b>iSCSI gateway/bridge</b>.</li>
<li><b>Topologies:</b> <b>native</b> — initiators talk directly to an iSCSI-capable array; <b>bridged</b> — an iSCSI gateway translates iSCSI to FC to reach an FC array (gateway acts as FC initiator).</li>
<li><b>Discovery:</b> SendTargets or iSNS. <b>Naming:</b> IQN (iqn.2008-02.com.example:storage.disk1) or EUI. <b>Session:</b> login, authentication (CHAP), full-feature phase.</li></ul>
<h4>2. FCIP</h4><p>Tunnels FC frames inside IP to interconnect distant FC SAN islands (e.g. for remote replication). FCIP gateways at each end; the fabric merges across the tunnel.</p>
<h4>3. iFCP and FCoE (related)</h4><p>iFCP is gateway-to-gateway FC over TCP; FCoE maps FC frames onto lossless (DCB) Ethernet for converged networks inside the data centre.</p>
<p><b>Benefits:</b> lower cost, longer distance, uses existing LAN skills. <b>Concerns:</b> latency/congestion (use dedicated VLANs, jumbo frames), security (CHAP, IPsec, VLAN isolation).</p>`},
{p:'M26',no:'22b',part:'B',unit:2,marks:8,type:'Theory',q:'Relate the components of FC in iSCSI working environment.',topics:['fc-components','ip-san'],dg:TD('fc-components',0),ans:TQ('fc-components',0)+`
<p><b>How to write it:</b> draw a host with an iSCSI initiator → Ethernet switch → <b>iSCSI gateway</b> → FC switch → FC array. Then a two-column table "FC component ↔ iSCSI equivalent": HBA ↔ NIC/TOE/iSCSI HBA; FC switch ↔ Ethernet switch; WWN ↔ IQN/EUI; FC zoning ↔ VLAN + iSNS discovery domains; FC port login ↔ iSCSI session login with CHAP; optical cables ↔ copper/optical Ethernet.</p>`},
{p:'M26',no:'23a',part:'B',unit:3,marks:8,type:'Diagram',q:'Describe the steps in backup and restore operations with diagram.',topics:['backup-ops'],dg:TD('backup-ops',0),ans:`
<p><b>Backup architecture</b> (client–server): <b>backup server</b> (holds the catalog and policies), <b>backup client/agent</b> on each host (reads the data), <b>storage node</b> (writes to the backup device), <b>backup device</b> (tape library, disk, cloud).</p>
<h4>Backup operation — steps</h4>
<ol><li>The backup server starts the job at the scheduled time (from the policy).</li>
<li>The server retrieves backup-related information (client list, data sets, retention) from the backup catalog.</li>
<li>The server instructs the storage node to load the backup media in the backup device.</li>
<li>The server instructs the backup clients to send their metadata to the server and the data to the storage node.</li>
<li>Clients send data to the storage node.</li>
<li>The storage node writes the data to the backup device.</li>
<li>The storage node sends metadata and media information to the server.</li>
<li>The server updates the catalog and records the status (success/failure).</li></ol>
<h4>Restore operation — steps</h4>
<ol><li>The admin/user selects what to restore (and the point in time) through the backup application; the server looks up the catalog.</li>
<li>The server identifies the media holding that backup and instructs the storage node to load it.</li>
<li>Data is read from the backup device and sent to the client (or an alternate client/location).</li>
<li>The client writes the data back; metadata/permissions are restored.</li>
<li>The server logs the restore status; the data is verified and the application restarted.</li></ol>
<p><b>Points to add:</b> restore depends on the backup type (full / incremental restore set / cumulative restore set); RPO decides backup frequency, RTO decides the restore method; test restores regularly.</p>`},
{p:'M26',no:'23b',part:'B',unit:3,marks:8,type:'Compare',q:'Compare and contrast failure analysis and business impact analysis.',topics:['failure-bia'],dg:TD('failure-bia',0),ans:`
<p><b>Failure analysis</b> looks at the <b>infrastructure</b>: where can a single component failure stop the service? <b>Business impact analysis (BIA)</b> looks at the <b>business</b>: what does it cost if a business function stops, and how fast must it come back?</p>
<table><tr><th>Aspect</th><th>Failure analysis</th><th>Business impact analysis</th></tr>
<tr><td>Question asked</td><td>What can fail and how do we eliminate single points of failure?</td><td>Which functions are critical and what is the impact if they stop?</td></tr>
<tr><td>Focus</td><td>Technical: servers, HBAs, switches, paths, arrays, power, site</td><td>Business: processes, revenue, customers, legal duties</td></tr>
<tr><td>Main method</td><td>Single-point-of-failure analysis; redundancy (dual HBAs, multipathing, RAID, clustering, replication)</td><td>Identify critical functions, dependencies, financial/operational impact, set RPO and RTO</td></tr>
<tr><td>Output</td><td>Fault-tolerant design, list of SPOFs and fixes</td><td>Prioritised list of functions, max tolerable downtime, RPO/RTO targets, cost of downtime</td></tr>
<tr><td>BC life-cycle phase</td><td>Design/implement</td><td>Analyse (feeds the design)</td></tr>
<tr><td>Done by</td><td>IT/infrastructure architects</td><td>Business owners + BC team</td></tr></table>
<p><b>Similarities:</b> both are part of BC planning, both aim to reduce downtime, both must be repeated as systems change. <b>How they connect:</b> BIA says <i>which</i> applications need protection and how much (RPO/RTO); failure analysis designs <i>how</i> to protect them. Example: BIA rates online payments as critical (RTO 15 min); failure analysis finds a single FC switch on its path and adds a second switch with multipathing.</p>`},
{p:'M26',no:'24a',part:'B',unit:4,marks:8,type:'Analyse',q:'Analyze various monitoring parameters in secured storage environments and its access control using SSH client.',topics:['monitoring-tools','securing-access'],dg:TD('monitoring-tools',0),ans:`
<h4>Monitoring parameters</h4>
<p>Storage is monitored on <b>hosts, network (SAN/IP) and storage arrays</b> for four parameters:</p>
<ul><li><b>Accessibility</b> — is each component available? Monitor hardware and path status (failed HBA, port, disk, controller). Example: an HBA fails → multipathing must switch paths; alert raised.</li>
<li><b>Capacity</b> — how much is used/free: file-system usage, LUN/pool utilisation, switch ports in use, growth trend. Prevents outages from full disks.</li>
<li><b>Performance</b> — response time, IOPS, throughput, utilisation, cache hit ratio, port bandwidth; finds bottlenecks.</li>
<li><b>Security</b> — unauthorised access/configuration changes, failed logins, zoning/LUN-masking changes, policy violations.</li></ul>
<p>Alerts are classified as <b>information, warning, fatal</b>; reports cover capacity planning, chargeback and performance.</p>
<h4>Access control using an SSH client (lab T11)</h4>
<ol><li>Create the Linux instance (cloud VM / storage management host); allow only port 22 from admin IPs in the firewall/security group.</li>
<li>Generate a key pair: <code>ssh-keygen -t ed25519</code> (or RSA 4096); the private key stays with the admin, the public key goes into <code>~/.ssh/authorized_keys</code> on the server.</li>
<li>Connect: <code>ssh -i key.pem admin@host</code> (PuTTY on Windows with a .ppk key).</li>
<li>Harden: disable password and root login (<code>PasswordAuthentication no</code>, <code>PermitRootLogin no</code>), use sudo/RBAC per admin, MFA if available.</li>
<li>Audit: SSH logins are logged (<code>/var/log/auth.log</code>) and monitored as a <b>security</b> parameter — repeated failures trigger alerts/lockout.</li></ol>
<p><b>Link:</b> SSH provides encrypted, authenticated management access — the control for the <b>management access domain</b>, while monitoring verifies the controls work.</p>`},
{p:'M26',no:'24b',part:'B',unit:4,marks:8,type:'Theory',q:'Discuss in brief about Information Security Framework in Google Cloud networks.',topics:['isf'],dg:TD('isf',0),ans:`
<p>An <b>information security framework</b> defines the goals and controls that protect information. Its goals are <b>Confidentiality, Integrity, Availability</b> and <b>Accountability</b>, achieved through <b>AAA</b> — Authentication, Authorization, Auditing.</p>
<table><tr><th>Goal</th><th>Meaning</th><th>How Google Cloud provides it</th></tr>
<tr><td><b>Confidentiality</b></td><td>Only authorised users read data</td><td>Encryption at rest by default (AES-256) and in transit (TLS); Cloud KMS / customer-managed keys; VPC Service Controls; Private Google Access</td></tr>
<tr><td><b>Integrity</b></td><td>Data not altered without authorisation</td><td>Checksums on Cloud Storage objects, object versioning, retention locks, signed URLs, Binary Authorization for images</td></tr>
<tr><td><b>Availability</b></td><td>Data available when needed</td><td>Multi-zone/multi-region storage, load balancing, Cloud Armor (DDoS), SLAs, backups and snapshots</td></tr>
<tr><td><b>Accountability</b></td><td>Every action traced to a user</td><td>Cloud Audit Logs (admin activity, data access), Access Transparency, Security Command Center</td></tr></table>
<h4>AAA in Google Cloud</h4>
<ul><li><b>Authentication:</b> Google accounts / Cloud Identity, 2-step verification, service-account keys, workload identity.</li>
<li><b>Authorization:</b> <b>IAM</b> roles (least privilege), organisation policies, firewall rules in the <b>VPC</b> (network-level control).</li>
<li><b>Auditing:</b> Cloud Audit Logs + Cloud Logging/Monitoring alerts.</li></ul>
<p><b>Network layer:</b> VPC with subnets, firewall rules, Cloud NAT, Cloud VPN/Interconnect for hybrid links — a logical network perimeter. <b>Conclusion:</b> the framework\'s four goals map directly to Google Cloud controls; the customer must still configure IAM and keys correctly (shared responsibility).</p>`},
{p:'M26',no:'25a',part:'B',unit:5,marks:8,type:'Build',q:'Build a program to deploy suitable cloud applications for a safety home automation mechanism in a logical network perimeter.',topics:['deploy-apps','lnp'],dg:TD('deploy-apps',1),ans:`
<p><b>Goal:</b> sensors (smoke, gas, door, camera) in a home raise alerts; a cloud service stores events and notifies the owner\'s Android app; everything runs inside an isolated <b>logical network perimeter</b>.</p>
<h4>1. Architecture</h4>
<ul><li><b>Home side:</b> sensors → home hub (Raspberry Pi) → MQTT over TLS / site-to-site VPN.</li>
<li><b>Cloud LNP = VPC:</b> public subnet only for the API gateway/load balancer; private subnet for the alert service (container) and database; firewall rules (allow 443 and 8883 from known sources; DB port only from the app subnet); VPN tunnel from the hub.</li>
<li><b>Services:</b> alert service (Kotlin/Ktor in a container), time-series DB for readings, object storage for camera clips, FCM for push notifications, usage monitor/logging.</li></ul>
<h4>2. Program (Kotlin, Ktor)</h4>
<pre>@Serializable data class Alert(val homeId:String, val sensor:String, val value:Double, val ts:Long)

fun main() = embeddedServer(Netty, port = System.getenv("PORT")?.toInt() ?: 8080) {
  install(ContentNegotiation) { json() }
  routing {
    get("/health") { call.respondText("OK") }
    post("/alert") {
      val a = call.receive&lt;Alert&gt;()
      repo.save(a)                                   // DB in private subnet
      if (a.sensor == "smoke" &amp;&amp; a.value &gt; 0.3) push.notify(a.homeId, "Smoke detected!")
      call.respond(HttpStatusCode.Created)
    }
  }
}.start(wait = true)</pre>
<h4>3. Deployment steps</h4>
<ol><li>Package: <code>./gradlew shadowJar</code>; Dockerfile <code>FROM eclipse-temurin:17-jre … CMD java -jar app.jar</code>.</li>
<li>Create the LNP: <code>gcloud compute networks create home-vpc --subnet-mode=custom</code>; subnets <code>public-sn</code> and <code>private-sn</code>; firewall rules; VPN gateway for the home hub.</li>
<li>Deploy: <code>gcloud run deploy home-safety --source . --vpc-connector home-conn --ingress internal-and-cloud-load-balancing</code> (or a VM/Kubernetes in the private subnet).</li>
<li>Secrets (DB password, FCM key) in Secret Manager; service account with least privilege.</li>
<li>HTTPS load balancer + certificate; auto-scaling on request count.</li>
<li>Monitoring: health checks, logs, alert if no heartbeat from a home hub (polling-agent idea).</li></ol>
<p><b>Why this is suitable:</b> isolation of each home\'s data (LNP), encrypted transport (TLS/VPN), elastic scaling for many homes, managed services reduce ops work, and alerts reach the phone in seconds.</p>`},
{p:'M26',no:'25b',part:'B',unit:5,marks:8,type:'Classify',q:'Classify the various cloud deployment models with respect to its remote storage functionality.',topics:['deployment-models','cloud-storage-device'],dg:TD('deployment-models',0),ans:`
<p>NIST classifies clouds into four deployment models. Each gives <b>remote storage</b> (storage reached over a network rather than inside the user\'s machine) in a different way.</p>
<table><tr><th>Model</th><th>Where the storage is / who owns it</th><th>How remote storage is accessed</th><th>Strengths</th><th>Limits</th></tr>
<tr><td><b>Public</b></td><td>Provider\'s data centres, shared by many tenants</td><td>Internet; object storage via REST (S3, GCS), file (EFS/Filestore), block volumes for VMs; pay per GB + requests</td><td>Unlimited scale, no CAPEX, multi-region durability</td><td>Less control, data-residency/privacy concerns, egress cost, WAN latency</td></tr>
<tr><td><b>Private</b> (on-premise or externally hosted)</td><td>Own data centre or dedicated hosted arrays for one organisation</td><td>LAN/WAN via SAN, NAS or private object store (e.g. OpenStack Swift, Ceph)</td><td>Full control, security, compliance, low latency</td><td>CAPEX, limited scale, needs staff</td></tr>
<tr><td><b>Community</b></td><td>Shared by organisations with common needs (e.g. hospitals, govt)</td><td>Shared storage service with common compliance policies</td><td>Costs shared, meets sector regulations</td><td>Costlier than public, governance between members</td></tr>
<tr><td><b>Hybrid</b></td><td>Private + public combined</td><td>Primary data on-premises; backup, archive, tiering or bursting to public storage, often via a <b>cloud storage gateway</b></td><td>Sensitive data kept private, elastic cheap capacity for the rest</td><td>Integration complexity, consistent security across both</td></tr></table>
<p><b>Storage levels in each:</b> all models expose the same cloud storage device levels — files, blocks, datasets and objects — via network, object or database interfaces; what changes is ownership, location, sharing and cost.</p>
<p><b>Example:</b> a hospital keeps patient records on a private cloud SAN, shares research datasets in a community cloud, and archives old images to a public cloud cold tier through a gateway — a hybrid design.</p>`},
{p:'M26',no:26,part:'C',unit:1,marks:15,type:'Case study',q:'A hospital management system application stores patient records and medical imaging data. Discuss the challenges faced by the storage management team in meeting SLA requirements. Suggest a suitable storage architecture with justification.',topics:['case-studies','data-center'],dg:TD('case-studies',0),ans:`
<h4>1. Understanding the workload</h4>
<p>Two kinds of data: <b>patient records</b> (structured, small random I/O in a database, must be fast and always available) and <b>medical images</b> (X-ray, CT, MRI — large unstructured fixed-content objects, read often after creation, never modified, kept for years for legal reasons). SLA examples: 99.99% availability, image retrieval &lt; 3 s, RPO ≈ 0 for records, RTO &lt; 1 h.</p>
<h4>2. Challenges for the storage management team</h4>
<ul><li><b>Availability 24×7</b> — any outage stops treatment; planned maintenance windows are hard to get.</li>
<li><b>Performance</b> — many staff opening large images simultaneously; database response time must stay low.</li>
<li><b>Capacity growth</b> — imaging grows tens of TB per year; capacity planning and procurement lead times.</li>
<li><b>Data protection</b> — backups of very large data within shrinking windows; DR copy for disasters.</li>
<li><b>Security and compliance</b> — patient privacy laws (e.g. HIPAA / India DPDP Act), access control, audit trails, encryption, retention for years.</li>
<li><b>Data integrity</b> — images must not be altered; must prove authenticity.</li>
<li><b>Heterogeneity &amp; management</b> — many vendors\' systems, monitoring across hosts, network and storage, limited staff and budget.</li>
<li><b>Information value changes</b> — recent images are hot; after months they are rarely accessed but must be kept (tiering/ILM).</li></ul>
<h4>3. Suggested architecture</h4>
<ul><li><b>Tier 1 – FC SAN</b> (dual fabrics, multipathing) with an intelligent storage array: SSD/15k disks, <b>RAID 1+0</b> for the patient database, large mirrored write cache → low latency, no single point of failure.</li>
<li><b>Tier 2 – NAS / unified storage</b> for shared documents and the PACS front-end cache; RAID 6 on large disks.</li>
<li><b>Tier 3 – Object storage / CAS</b> for medical images: content address proves integrity, WORM retention meets compliance, scales to petabytes.</li>
<li><b>Data protection:</b> snapshots every hour; nightly backup to deduplicated disk; <b>synchronous replication</b> of the database to a nearby site (RPO 0) and asynchronous replication of images to a remote DR site / cloud archive.</li>
<li><b>Security:</b> zoning + LUN masking, RBAC for admins, encryption at rest and in transit, audit logs.</li>
<li><b>Management:</b> monitoring of accessibility, capacity, performance and security with alerts; ILM policies move images from Tier 1 to object/archive automatically.</li></ul>
<h4>4. Justification</h4>
<p>Matching each data type to the right tier meets the performance SLA at lower cost; redundancy at every level (HBA, switch, controller, RAID, replication) meets availability; CAS/WORM and encryption satisfy integrity and legal requirements; tiering and monitoring handle growth. <b>Conclusion:</b> a tiered SAN + NAS + object architecture with replication best balances SLA, compliance and cost for the hospital.</p>`},
{p:'M26',no:27,part:'C',unit:2,marks:15,type:'Case study',q:'A college office utilises a USRobotics Mini NAS for backup and remote access functionality. Analyze its storage needs and recommend improvements using unified storage concepts.',topics:['case-labs','nas','object-cas'],dg:TD('object-cas',0),ans:`
<h4>1. Current set-up</h4>
<p>A <b>mini NAS</b> (e.g. USRobotics USR8700-type device) is a small box that connects a USB hard disk to the LAN and shares it over SMB/CIFS (and FTP/web for remote access). It gives easy shared folders and simple scheduled backup for a few PCs.</p>
<h4>2. Storage needs of a college office</h4>
<ul><li>Shared files: admissions, fee receipts, timetables, exam papers (file access, many users).</li>
<li>Databases: student information system, accounts (block storage, consistent performance).</li>
<li>Backup of all office PCs and servers; retention for audits.</li>
<li>Remote access for staff working from home — securely.</li>
<li>Growth: scanned certificates, photos and videos increase every year.</li>
<li>Availability during admissions/exams; protection of personal data of students.</li></ul>
<h4>3. Limitations of the mini NAS</h4>
<ul><li>Single disk, no RAID → one disk failure loses everything.</li>
<li>Low performance (small CPU, USB 2.0), few concurrent users.</li>
<li>Only file access — cannot give block LUNs to a database server.</li>
<li>Weak security (basic passwords, old protocols), limited remote access features.</li>
<li>No snapshots/replication; the backup itself is in the same room as the originals.</li></ul>
<h4>4. Recommended improvement — unified storage</h4>
<p><b>Unified storage</b> consolidates <b>block (iSCSI/FC), file (NFS/CIFS) and object (REST)</b> access in one system managed from one interface. Components: storage controller, NAS head(s), iSCSI/FC ports, object interface, shared pool of disks.</p>
<ul><li>Deploy a small unified array (2 controllers, 6–8 disks in <b>RAID 6</b> or RAID 5 + hot spare).</li>
<li><b>File:</b> CIFS shares for office departments with AD permissions/quotas.</li>
<li><b>Block:</b> iSCSI LUN for the student database server.</li>
<li><b>Object:</b> buckets for scanned certificates and archives with retention.</li>
<li><b>Protection:</b> snapshots several times a day; replication or backup to a second site or cloud (3-2-1 rule).</li>
<li><b>Remote access:</b> VPN + HTTPS web portal instead of open FTP; MFA.</li>
<li>Monitoring of capacity and health with email alerts; thin provisioning and dedup to save space.</li></ul>
<h4>5. Benefits</h4><p>One box to manage, better utilisation (shared pool), higher availability (RAID, dual controllers), better security and scalable growth — at a cost a college can afford. <b>Conclusion:</b> moving from a single-disk mini NAS to unified storage with offsite backup meets the office\'s sharing, database, backup and remote-access needs.</p>`},

/* ================= NOV 2025 ================= */
{p:'N25',no:'21a',part:'B',unit:1,marks:8,type:'Analyse',q:'Examine the interaction between physical storage devices (HDDs/SSDs) and logical components (volumes, LUNs and file systems) in a storage infrastructure. Analyze how mismatches can affect system efficiency.',topics:['components'],dg:TD('components',0),ans:TQ('components',0)+`
<h4>Mismatches and their effect (add a table)</h4>
<table><tr><th>Mismatch</th><th>Effect</th><th>Fix</th></tr>
<tr><td>File-system block size ≠ application I/O size or RAID stripe size</td><td>Extra I/Os, write amplification, lower throughput</td><td>Align block/stripe sizes to the workload</td></tr>
<tr><td>Partition/LUN not aligned to SSD page or RAID stripe boundary</td><td>One logical write touches two stripes → double I/O</td><td>Start partitions at aligned offsets (1 MB)</td></tr>
<tr><td>LUN too big for few slow disks (capacity-based sizing)</td><td>Hot spots, high response time</td><td>Size by IOPS, spread across more spindles/SSD tier</td></tr>
<tr><td>Random-I/O database on large SATA RAID 5</td><td>Write penalty 4, slow commits</td><td>RAID 1+0 on SSD/SAS</td></tr>
<tr><td>Over-provisioned thick LUNs</td><td>Wasted capacity, poor utilisation</td><td>Thin provisioning + monitoring</td></tr></table>`},
{p:'N25',no:'21b',part:'B',unit:1,marks:8,type:'Analyse',q:'Critically analyze the importance of cache memory in an intelligent storage system. Demonstrate the READ operation and WRITE operation with cache in an intelligent storage system.',topics:['iss'],dg:TD('iss',0),ans:TQ('iss',0)+`
<h4>Write-up checklist</h4>
<ul><li><b>Importance:</b> disks are mechanical (ms) while cache is memory (µs); cache hides disk latency, absorbs write bursts, and prefetches sequential reads → higher IOPS and lower response time.</li>
<li><b>Read hit</b>: data in cache → sent immediately. <b>Read miss</b>: read from disk → placed in cache → sent; <b>prefetch</b> (fixed or variable) for sequential reads.</li>
<li><b>Write-back</b>: data written to cache, acknowledged at once, destaged later (fast, needs protection). <b>Write-through</b>: written to disk before acknowledgement (safe, slower). <b>Write-aside</b>: large writes bypass cache.</li>
<li><b>Cache management:</b> LRU / MRU, flushing — idle, high-watermark, forced. <b>Protection:</b> cache mirroring, cache vaulting with battery.</li>
<li>Critical analysis: cache is expensive and volatile, so its benefit depends on hit ratio; random workloads with low locality gain little.</li></ul>`},
{p:'N25',no:'22a',part:'B',unit:2,marks:8,type:'Compare',q:'Discuss FC Arbitrated Loop and FC Switched Fabric interconnectivity options of Fibre Channel architecture, highlighting their pros and cons.',topics:['fc-connectivity'],dg:TD('fc-connectivity',0),ans:`
<p>Fibre Channel offers three interconnect options: <b>point-to-point</b>, <b>Arbitrated Loop (FC-AL)</b> and <b>Switched Fabric (FC-SW)</b>.</p>
<h4>FC Arbitrated Loop (FC-AL)</h4>
<ul><li>Devices connected in a logical ring, usually through a <b>hub</b> (physical star, logical loop). Ports are <b>NL_Ports</b>.</li>
<li>Shared bandwidth: a node must <b>arbitrate</b> (send ARB frame) to win control of the loop; only one pair talks at a time.</li>
<li>8-bit addressing → max <b>127 devices</b> (126 nodes + 1 FL_Port to a switch).</li>
<li><b>Pros:</b> cheap (hubs), simple, no switch needed for small set-ups.</li>
<li><b>Cons:</b> shared bandwidth (poor performance as nodes grow); adding/removing a device causes <b>loop initialisation (LIP)</b> that pauses all traffic; one failing device can disrupt the loop; limited scalability; now obsolete.</li></ul>
<h4>FC Switched Fabric (FC-SW)</h4>
<ul><li>Devices connect to one or more <b>FC switches</b> (the fabric); each device gets a dedicated path; switches connected by ISLs (E_Ports). Node ports N_Port connect to switch F_Ports.</li>
<li>24-bit FC address (Domain–Area–Port) → up to <b>15 million</b> devices (239 domains).</li>
<li>Fabric services: name server, login service, fabric controller, management server; zoning.</li>
<li><b>Pros:</b> dedicated bandwidth per connection, scalable, adding devices does not disrupt others, multiple paths for availability, zoning for security.</li>
<li><b>Cons:</b> switches cost more; more complex to design/manage (ISL oversubscription, fan-in/fan-out).</li></ul>
<table><tr><th></th><th>FC-AL</th><th>FC-SW</th></tr><tr><td>Bandwidth</td><td>Shared</td><td>Dedicated</td></tr><tr><td>Max devices</td><td>127</td><td>≈15.6 million</td></tr><tr><td>Device add/remove</td><td>Disrupts loop</td><td>Non-disruptive</td></tr><tr><td>Cost</td><td>Low (hub)</td><td>Higher (switch)</td></tr><tr><td>Use</td><td>Legacy / very small</td><td>All modern SANs</td></tr></table>`},
{p:'N25',no:'22b',part:'B',unit:2,marks:8,type:'Theory',q:'Discuss how a general-purpose server is different from a Network Attached Storage device. List and detail the benefits of NAS.',topics:['nas'],dg:TD('nas',0),ans:`
<p>A <b>general-purpose server</b> runs a full OS (Windows/Linux) and can do many jobs — run applications, databases, email <i>and</i> file sharing. A <b>NAS device</b> is a <b>dedicated, high-performance file server</b> with a specialised, optimised OS whose only job is serving files over the network using NFS and CIFS/SMB.</p>
<table><tr><th>Aspect</th><th>General-purpose server</th><th>NAS device</th></tr>
<tr><td>OS</td><td>Full OS with many services</td><td>Optimised, stripped-down OS for file I/O</td></tr>
<tr><td>Function</td><td>Applications, print, email, file sharing</td><td>File serving only</td></tr>
<tr><td>Performance</td><td>File I/O competes with other workloads</td><td>Tuned for file I/O, large cache</td></tr>
<tr><td>Protocols</td><td>Usually one (CIFS on Windows, NFS on UNIX)</td><td>Both NFS and CIFS (and often FTP/HTTP)</td></tr>
<tr><td>Management</td><td>Complex patching, many components</td><td>Simple web-based management</td></tr>
<tr><td>Scalability</td><td>Limited by the host</td><td>Scale-up or scale-out NAS</td></tr></table>
<h4>NAS components</h4><p>NAS head (CPU + memory), one or more NICs, optimised OS, NFS/CIFS protocol stack, storage protocols (ATA/SCSI/FC) to the disks or array.</p>
<h4>Benefits of NAS</h4>
<ul><li><b>Comprehensive information access</b> — many clients share files across the network.</li>
<li><b>Improved efficiency</b> — dedicated OS gives better file-serving performance than a general server.</li>
<li><b>Improved flexibility</b> — UNIX and Windows clients share the same data.</li>
<li><b>Centralised storage</b> — less duplication on clients, better data protection.</li>
<li><b>Simplified management</b> — one console for all file storage.</li>
<li><b>Scalability</b> — add capacity or nodes (scale-out) without disruption.</li>
<li><b>High availability</b> — clustering/failover of NAS heads, RAID, replication.</li>
<li><b>Security</b> — user authentication, file locking, ACLs.</li>
<li><b>Low cost</b> — uses existing Ethernet/IP infrastructure.</li></ul>`},
{p:'N25',no:'23a',part:'B',unit:3,marks:8,type:'Numerical',q:'A system has three components and requires all three to be operational 24 hours, Monday through Friday. Failure of component 1: Monday 4–7 a.m., Tuesday 5–7 a.m., Wednesday no failure, Thursday 4–8 p.m., Friday 8–11 a.m. Calculate the information availability of the component. Also, what does "four 9s" availability mean?',topics:['bc-ia'],dg:TD('bc-ia',0),ans:`
<p><b>Information availability (IA)</b> = uptime ÷ (uptime + downtime) = MTBF ÷ (MTBF + MTTR).</p>
<ol><li>Total required operating time = 24 h × 5 days = <b>120 h</b>.</li>
<li>Downtime: Mon 4–7 a.m. = 3 h; Tue 5–7 a.m. = 2 h; Wed = 0; Thu 4–8 p.m. = 4 h; Fri 8–11 a.m. = 3 h → total downtime = <b>12 h</b>.</li>
<li>Number of failures = <b>4</b>.</li>
<li>Uptime = 120 − 12 = <b>108 h</b>.</li>
<li>MTBF = total uptime ÷ number of failures = 108 ÷ 4 = <b>27 h</b>.</li>
<li>MTTR = total downtime ÷ number of failures = 12 ÷ 4 = <b>3 h</b>.</li>
<li>IA = MTBF ÷ (MTBF + MTTR) = 27 ÷ 30 = <b>0.90 → 90%</b> (check: 108 ÷ 120 = 0.9 ✓).</li></ol>
<h4>"Four 9s"</h4>
<p>Four 9s means the service is available <b>99.99%</b> of the time. Allowed downtime = (1 − 0.9999) × 8,760 h = 0.876 h ≈ <b>52.56 minutes per year</b> (≈ 1 minute per week). Comparison: 99% = 87.6 h/yr, 99.9% = 8.76 h/yr, 99.999% = 5.26 min/yr. The 90% availability above would allow 876 h of downtime per year — far below four 9s, so component 1 needs redundancy or faster repair.</p>`},
{p:'N25',no:'23b',part:'B',unit:3,marks:8,type:'Theory',q:'Business Impact Analysis includes a set of tasks. List and brief the need for every task. Discuss how these tasks contribute to identifying critical business functions and ensuring organisational resilience during disruptions.',topics:['failure-bia','bc-lifecycle'],dg:TD('failure-bia',0),ans:`
<p><b>BIA</b> identifies which business functions are critical, the impact of their disruption, and how quickly they must recover. It is done in the <b>analyse</b> phase of the BC planning life cycle.</p>
<table><tr><th>BIA task</th><th>Why it is needed</th></tr>
<tr><td>1. Determine the business areas</td><td>Lists every department/function so none is missed.</td></tr>
<tr><td>2. For each area, identify the key business processes critical to its operation</td><td>Separates critical processes (payments, patient care) from non-critical ones.</td></tr>
<tr><td>3. Determine the attributes of each process (applications, databases, hardware, software, people)</td><td>Reveals dependencies — what must be up for the process to work.</td></tr>
<tr><td>4. Interview the process owners</td><td>Owners know real tolerance to outage and data loss.</td></tr>
<tr><td>5. Estimate the costs of failure for each process</td><td>Quantifies impact: lost revenue, productivity, penalties, reputation.</td></tr>
<tr><td>6. Calculate the maximum tolerable outage and define RTO for each process</td><td>Sets how fast each must be restored.</td></tr>
<tr><td>7. Establish the minimum resources required to operate the process</td><td>Defines the minimum recovery configuration (DR site size).</td></tr>
<tr><td>8. Determine recovery strategies and their cost</td><td>Matches protection cost to business impact.</td></tr>
<tr><td>9. Optimise the backup and business recovery strategy (set RPO)</td><td>Chooses backup/replication frequency per process.</td></tr>
<tr><td>10. Analyse current state of BC readiness and gaps</td><td>Shows what must be improved.</td></tr></table>
<h4>How BIA identifies critical functions and builds resilience</h4>
<ul><li>Ranking processes by cost of downtime shows which are <b>critical</b> → highest protection.</li>
<li>Dependency mapping exposes hidden single points of failure (fed to failure analysis).</li>
<li>RPO/RTO values drive technology choice: synchronous replication + clustering for RTO minutes; nightly backup for low-priority systems.</li>
<li>Cost estimates justify the BC budget to management.</li>
<li>Clear priorities let the organisation restore the most important services first during a disruption → <b>resilience</b>.</li></ul>`},
{p:'N25',no:'24a',part:'B',unit:4,marks:8,type:'Theory',q:'What is the risk triad? List the three elements of the risk triad and discuss each of them.',topics:['risk-triad'],dg:TD('risk-triad',0),ans:`
<p><b>Risk triad</b> defines risk in terms of three elements: <b>threats</b> (agents) may exploit <b>vulnerabilities</b> to damage <b>assets</b>. Risk exists only when all three are present; security reduces it with controls.</p>
<h4>1. Assets</h4>
<ul><li>Information and the resources that store/process it: data, hosts, applications, network and storage devices, people, reputation.</li>
<li>Protecting assets means preserving their <b>confidentiality, integrity and availability</b>.</li>
<li>Security methods must protect the asset at a cost proportional to its value; must be easy for authorised users and hard for attackers.</li></ul>
<h4>2. Threats</h4>
<ul><li>Potential attacks that can be carried out on an IT infrastructure.</li>
<li><b>Passive attacks</b> — attempts to gain unauthorised access (eavesdropping) → threaten <b>confidentiality</b>.</li>
<li><b>Active attacks</b> — <b>modification</b> (threatens integrity), <b>denial of service</b> (threatens availability), <b>repudiation</b> (denying an action — threatens accountability).</li>
<li>Threat analysis: identify who/what could attack and how likely it is.</li></ul>
<h4>3. Vulnerabilities</h4>
<ul><li>Weaknesses that let an attacker in: unpatched software, weak passwords, default configs, open ports, untrained staff.</li>
<li><b>Attack surface</b> — all the entry points an attacker could use; <b>attack vector</b> — the path/steps of an attack; <b>work factor</b> — effort needed to exploit.</li>
<li>Managed by reducing the attack surface and raising the work factor.</li></ul>
<h4>Controls</h4>
<p><b>Preventive</b> (stop attacks: firewalls, access control, encryption), <b>detective</b> (find attacks: IDS, audit logs), <b>corrective</b> (recover: backup, patching). Controls can be technical (antivirus, firewalls) or non-technical (policies, training). <b>Defence in depth</b> applies several layers.</p>`},
{p:'N25',no:'24b',part:'B',unit:4,marks:8,type:'Diagram',q:'Discuss the application access domain and detail the controls that can be applied to safeguard the system, with illustration.',topics:['security-domains'],dg:TD('security-domains',0),ans:`
<p>The <b>application access domain</b> covers the access path from users and applications on hosts, across the network, to the stored data. It is one of the three storage security domains (with management access and backup/replication/archive).</p>
<h4>Threats</h4>
<ul><li><b>Spoofing user identity</b> — an attacker logs in as a legitimate user (stolen credentials).</li>
<li><b>Spoofing host identity</b> — a rogue host pretends to be an authorised host (fake WWN/IP) to see LUNs.</li>
<li><b>Elevation of privilege</b> — a user gains more rights than assigned.</li>
<li>Eavesdropping or tampering with data in transit; theft of data at rest from media.</li></ul>
<h4>Controls</h4>
<ul><li><b>Controlling user access:</b> strong authentication (Kerberos, MFA), authorisation with access control lists and <b>RBAC</b>.</li>
<li><b>Controlling host access:</b> host authentication (<b>CHAP</b> for iSCSI, FC-SP / DH-CHAP), <b>zoning</b> on the switch (port or WWN), <b>LUN masking</b> on the array, <b>port binding</b> (limit which WWNs can attach to a port), port lockdown/lockout, VSANs/VLANs.</li>
<li><b>Protecting the storage infrastructure:</b> IPsec / FC-SP for data in transit, secure switch configuration, IDS/IPS, firewalls.</li>
<li><b>Protecting data at rest:</b> encryption on the array or in the host, secure media disposal (shredding/degaussing).</li>
<li><b>Auditing:</b> log every access, review logs.</li></ul>
<p><b>Illustration:</b> users → hosts (ACLs, authentication) → SAN switch (zoning, port binding) → array (LUN masking, encryption); arrows marked with the control applied at each layer.</p>`},
{p:'N25',no:'25a',part:'B',unit:5,marks:8,type:'Scenario',q:'An e-commerce company with sensitive customer data (personal and payment details) wants to migrate to the cloud. It needs high security and privacy compliance, scalability in peak seasons, full control of critical customer data, and third-party services for non-sensitive operations. Which deployment model is best? Justify.',topics:['deployment-models','adoption'],dg:TD('deployment-models',0),ans:`
<p><b>Answer: a Hybrid cloud</b> — a <b>private cloud</b> for sensitive customer and payment data combined with a <b>public cloud</b> for scalable, non-sensitive workloads and third-party services, connected securely.</p>
<h4>Mapping the requirements</h4>
<table><tr><th>Requirement</th><th>How hybrid meets it</th></tr>
<tr><td>Sensitive personal and payment data, privacy regulations (PCI-DSS, DPDP Act/GDPR)</td><td>Kept in the <b>private cloud</b> (on-premise or externally hosted, single tenant) with encryption, strict access control, audit — data residency under the company\'s control.</td></tr>
<tr><td>Full control of critical data by the internal team</td><td>Private cloud gives control of infrastructure, configuration, keys and security policies.</td></tr>
<tr><td>Scalability during peak seasons (sales, festivals)</td><td>Front-end web servers, product catalogue, images, search and recommendation run on the <b>public cloud</b> and auto-scale; <b>cloud bursting</b> sends overflow load to the public cloud.</td></tr>
<tr><td>Third-party services for non-sensitive work</td><td>Public cloud SaaS/PaaS for analytics, email marketing, CDN, chat support.</td></tr>
<tr><td>Cost</td><td>Pay-per-use for peaks instead of buying hardware for the busiest day.</td></tr></table>
<h4>Why not the others</h4>
<ul><li><b>Public only</b> — cheapest and scalable but less control over sensitive data; compliance and lock-in concerns.</li>
<li><b>Private only</b> — full control but must buy capacity for peak season; poor elasticity and higher cost.</li>
<li><b>Community</b> — meant for organisations with shared concerns; not needed here.</li></ul>
<h4>Design notes</h4>
<p>Secure VPN/dedicated interconnect between clouds; tokenise card data so the public tier never sees real card numbers; consistent IAM; logical network perimeters around each tier; monitoring across both. This also matches the textbook guidance that SMBs keep tier-1 (OLTP) applications private and move less critical workloads to the public cloud.</p>`},
{p:'N25',no:'25b',part:'B',unit:5,marks:8,type:'Diagram',q:'Logical network perimeter is one of the key cloud infrastructure mechanisms. With an illustration, discuss how this mechanism is effectively deployed between the cloud provider and cloud service consumer.',topics:['lnp'],dg:TD('lnp',0),ans:`
<p>A <b>logical network perimeter (LNP)</b> is the isolation of a network environment from the rest of a communications network. It establishes a <b>virtual network boundary</b> that encompasses and isolates a group of related cloud IT resources that may be physically distributed.</p>
<h4>Purposes</h4>
<ul><li>Isolate IT resources in a cloud from <b>non-authorised users</b>.</li><li>Isolate them from <b>non-users</b>.</li><li>Isolate them from <b>other cloud consumers</b> (tenants).</li><li><b>Control the bandwidth</b> available to the isolated resources.</li></ul>
<h4>Building blocks</h4>
<ul><li><b>Virtual firewall</b> — actively filters network traffic to and from the isolated network and controls its interactions with the internet.</li>
<li><b>Virtual network</b> — usually a <b>VLAN</b>; isolates the network environment within the data-centre infrastructure.</li></ul>
<h4>Deployment between provider and consumer (illustration)</h4>
<p>Two perimeters are created: <b>LNP-A</b> encloses the consumer\'s on-premise environment (users, local servers) behind its firewall; <b>LNP-B</b> encloses the consumer\'s resources in the provider\'s cloud (virtual servers, cloud storage) inside a virtual network with a virtual firewall. The two perimeters are connected through a <b>VPN</b>, which protects communication with point-to-point encryption of the packets between the endpoints. Other tenants and the internet cannot reach LNP-B except through the allowed firewall rules.</p>
<h4>Steps in practice</h4>
<ol><li>Create a VPC/virtual network with a private address range (VLAN-backed).</li>
<li>Create subnets (public for the load balancer, private for app and DB).</li>
<li>Define virtual firewall/security-group rules (least privilege).</li>
<li>Set up a site-to-site VPN (or dedicated interconnect) to the consumer\'s network.</li>
<li>Apply bandwidth/QoS limits; enable flow logs and monitoring.</li></ol>
<p><b>Benefits:</b> secure multi-tenancy, protection of data in transit, regulatory compliance, controlled bandwidth, and the consumer\'s cloud resources behave like an extension of its own network.</p>`},
{p:'N25',no:26,part:'C',unit:1,marks:15,type:'Case study',q:'A hospital application stores patient X-ray data as large binary objects in an Oracle database on a UNIX server; staff access it over a Gigabit Ethernet backbone; an EMC CLARiiON array provides 6 TB usable. Discuss (i) the core elements of the data centre for the hospital application and their need, (ii) typical challenges the storage management team may face in meeting service-level demands, (iii) possibilities of patient data value changing over time.',topics:['case-studies','data-center'],dg:TD('data-center',0),ans:`
<h4>(i) Core elements of the data centre and their need</h4>
<table><tr><th>Core element</th><th>In this hospital</th><th>Need</th></tr>
<tr><td><b>Application</b></td><td>X-ray/patient records application (PACS front end)</td><td>Provides the logic staff use to store and view X-rays.</td></tr>
<tr><td><b>Database (DBMS)</b></td><td>Oracle database storing X-rays as BLOBs</td><td>Structured, consistent storage and retrieval; transactions; indexes for quick lookup.</td></tr>
<tr><td><b>Host / compute</b></td><td>UNIX server running the application and Oracle</td><td>Runs the software; needs enough CPU/RAM and HBAs/NICs.</td></tr>
<tr><td><b>Network</b></td><td>Gigabit Ethernet backbone (users) + FC/iSCSI path to the array</td><td>Carries requests and large images between staff, server and storage.</td></tr>
<tr><td><b>Storage</b></td><td>EMC CLARiiON array, 6 TB usable (RAID protected, cache)</td><td>Stores data persistently with performance and protection.</td></tr></table>
<p><b>Key requirements</b> each element must meet: availability, security, scalability, performance, data integrity, capacity, manageability.</p>
<h4>(ii) Challenges in meeting service levels</h4>
<ul><li><b>Capacity</b>: X-rays are large (10–50 MB each); 6 TB fills quickly; expansion planning.</li>
<li><b>Performance</b>: BLOBs in a database make reads heavy; many concurrent viewers on 1 GbE; database response time.</li>
<li><b>Availability</b>: 24×7 hospital; server, path or array failure stops diagnosis; maintenance windows.</li>
<li><b>Data protection</b>: backup of a growing multi-TB database within the window; DR copy.</li>
<li><b>Security &amp; compliance</b>: patient privacy, access control, audit, long retention.</li>
<li><b>Manageability</b>: monitoring hosts, network and array; limited staff; growth of unstructured data inside a structured DB.</li></ul>
<h4>(iii) Value of patient data over time</h4>
<ul><li>The <b>value of information changes over its life cycle</b>: a new X-ray is accessed frequently during diagnosis and treatment (high value, needs fast storage).</li>
<li>After the patient is discharged, access drops (weeks–months) → can move to cheaper storage.</li>
<li>It must still be retained for years for legal/medical reasons and may become valuable again on a follow-up visit or for research.</li>
<li>This calls for <b>Information Lifecycle Management (ILM)</b>: classify data, tier it (SSD/FC → SATA → archive/CAS), automate movement by policy, and retain/dispose according to law.</li>
<li>The <b>content</b> of an X-ray must never change (integrity) — only its <b>business value</b> and access frequency change; CAS/WORM storage ensures it is not altered.</li></ul>
<p><b>Conclusion:</b> a well-designed data centre with redundant core elements, tiered storage and ILM lets the hospital meet SLAs economically.</p>`},
{p:'N25',no:27,part:'C',unit:3,marks:15,type:'Numerical + theory',q:'What is backup granularity? Based on granularity, backup is categorised into three levels — what are they? Differentiate incremental backup restoration and cumulative backup restoration for: full backup Monday evening; files added/modified Tuesday, Wednesday and Thursday; data must be restored Friday morning after corruption.',topics:['backup-granularity'],dg:TD('backup-granularity',0),ans:`
<p><b>Backup granularity</b> is the level of detail (how much data) captured by a backup. It depends on business needs and the required RTO/RPO, and it decides how much data is copied each time and how many backups are needed to restore.</p>
<h4>Three levels</h4>
<ul><li><b>Full backup</b> — copies all the data on the production volumes each time. Longest backup time and most storage, but fastest and simplest restore (one copy).</li>
<li><b>Incremental backup</b> — copies only the data that changed since the <b>last backup of any type</b> (full or incremental). Fastest backup and least storage, but slowest restore (needs the full + every incremental).</li>
<li><b>Cumulative (differential) backup</b> — copies the data that changed since the <b>last full backup</b>. Backup grows each day; restore needs only the full + the latest cumulative.</li></ul>
<p>(Also mention <b>synthetic full</b> — a full built from a previous full + incrementals without reading production; and <b>restore set</b>.)</p>
<h4>Scenario</h4>
<table><tr><th>Day</th><th>Incremental strategy</th><th>Cumulative strategy</th></tr>
<tr><td>Mon evening</td><td>Full backup (F)</td><td>Full backup (F)</td></tr>
<tr><td>Tue</td><td>Inc-1: Tue changes</td><td>Cum-1: Tue changes</td></tr>
<tr><td>Wed</td><td>Inc-2: Wed changes only</td><td>Cum-2: Tue + Wed changes</td></tr>
<tr><td>Thu</td><td>Inc-3: Thu changes only</td><td>Cum-3: Tue + Wed + Thu changes</td></tr>
<tr><td><b>Fri restore</b></td><td><b>F → Inc-1 → Inc-2 → Inc-3</b> (4 backup sets, applied in order)</td><td><b>F → Cum-3</b> (2 backup sets)</td></tr></table>
<h4>Difference in restoration</h4>
<table><tr><th>Point</th><th>Incremental restore</th><th>Cumulative restore</th></tr>
<tr><td>Backups needed</td><td>Last full + all incrementals since (here 4)</td><td>Last full + latest cumulative (here 2)</td></tr>
<tr><td>Restore time (RTO)</td><td>Longer — more media, applied in sequence</td><td>Shorter</td></tr>
<tr><td>Risk</td><td>If any one incremental (e.g. Wed) is lost/corrupt, later data cannot be restored correctly</td><td>Only two sets must be good</td></tr>
<tr><td>Backup time/storage during week</td><td>Smallest each day</td><td>Grows daily (Thu copies 3 days of changes)</td></tr></table>
<p><b>Conclusion:</b> incremental suits short backup windows and limited storage; cumulative suits faster, more reliable restores. Both depend on the Monday full backup.</p>`},

/* ================= JUL 2025 ================= */
{p:'J25',no:'21a',part:'B',unit:1,marks:8,type:'Theory',q:'Summarize the data storage mechanism with respect to varieties of data.',topics:['ism-intro','evolution'],ans:'<p>Same question as <a href="#M26-21b">May 2026 Q21b</a> — use that answer (varieties of data → block / file / object / cloud / archive storage, with the evolution from server-centric to information-centric storage).</p>'},
{p:'J25',no:'21b',part:'B',unit:1,marks:8,type:'Theory',q:'Explain the evolution of storage architecture and list the key data-centre elements.',topics:['evolution','data-center'],dg:TD('evolution',0),ans:TQ('evolution',0)+plan([['Server-centric','each server has its own DAS; islands of storage, poor utilisation, downtime to expand'],['Information-centric','storage centrally managed and shared (SAN, NAS); better utilisation, scalability, availability'],['Virtualised and cloud','storage pools, thin provisioning, software-defined and object/cloud storage'],['Key data-centre elements','application, database (DBMS), host/compute, network, storage + requirements: availability, security, scalability, performance, integrity, capacity, manageability']])},
{p:'J25',no:'22a',part:'B',unit:2,marks:8,type:'Theory',q:'Relate the components of FC in iSCSI working.',topics:['fc-components','ip-san'],ans:'<p>Same question as <a href="#M26-22b">May 2026 Q22b</a>.</p>'},
{p:'J25',no:'22b',part:'B',unit:2,marks:8,type:'Theory',q:'Extend the overview of Fibre Channel and its working in SAN.',topics:['san-intro','fc-architecture'],dg:TD('fc-architecture',0),ans:TQ('san-intro',0)+plan([['FC overview','high-speed serial protocol (1–32 Gbps), credit-based flow control, very low latency; carries SCSI block I/O'],['Components','node ports (HBA), cables (optical MMF/SMF, copper), connectors, switches/directors, storage array ports'],['Connectivity','point-to-point, FC-AL, FC-SW'],['FC protocol stack','FC-4 (upper-layer mapping SCSI), FC-2 (framing, flow control), FC-1 (encoding 8b/10b, 64b/66b), FC-0 (physical)'],['Addressing','24-bit FC address (domain, area, port), 64-bit WWN (WWNN/WWPN)'],['Working','fabric login (FLOGI), port login (PLOGI), process login (PRLI); name server lookup; zoning; frames carry SCSI commands/data'],['Benefits','performance, scalability, availability, consolidation']])},
{p:'J25',no:'23a',part:'B',unit:3,marks:8,type:'Theory',q:'Classify the impact of downtime and justify how information availability can be measured.',topics:['bc-ia'],dg:TD('bc-ia',0),ans:TQ('bc-ia',1)+plan([['Causes of unavailability','planned outages (most), unplanned (hardware, software, human error), disasters (&lt;1%)'],['Impact of downtime','loss of productivity, loss of revenue, poor financial performance, damaged reputation; direct and indirect costs'],['Cost formula','cost of downtime/hour = avg productivity loss/hour + avg revenue loss/hour'],['Measuring IA','IA = uptime/(uptime + downtime) = MTBF/(MTBF + MTTR); timeline diagram: time of failure → detection → repair → recovery → restoration'],['Nines','99% = 87.6 h/yr, 99.9% = 8.76 h, 99.99% = 52.56 min, 99.999% = 5.26 min'],['Example','use Nov 2025 Q23a numbers: IA = 90%']])},
{p:'J25',no:'23b',part:'B',unit:3,marks:8,type:'Theory',q:'Explain the advantages of business continuity in the view of backup planning.',topics:['bc-terms','backup-granularity'],ans:TQ('bc-terms',0)},
{p:'J25',no:'24a',part:'B',unit:4,marks:8,type:'Theory',q:'Identify the factors of the risk triad and its elements in perspective of storage security.',topics:['risk-triad'],ans:'<p>Same core as <a href="#N25-24a">Nov 2025 Q24a</a>. Add storage examples: <b>assets</b> = LUNs, backup tapes, array configuration; <b>threats</b> = WWN spoofing, eavesdropping on iSCSI, admin account takeover, ransomware; <b>vulnerabilities</b> = open zoning, default array passwords, unencrypted replication links; <b>controls</b> = zoning + LUN masking, CHAP, RBAC, encryption, audit logs.</p>'},
{p:'J25',no:'24b',part:'B',unit:4,marks:8,type:'Build',q:'Develop the data access control and management in a safe storage security domain.',topics:['securing-access','security-domains','safe-storage'],dg:TD('securing-access',0),ans:`
<p><b>Goal:</b> make sure only the right people and systems reach stored data, with proof of who did what, in every storage security domain.</p>
<h4>1. Identify, authenticate, authorise, account</h4>
<ul><li><b>Identification</b> — unique user IDs and host IDs (WWN, IQN).</li>
<li><b>Authentication</b> — passwords + MFA for users; Kerberos/AD; CHAP or DH-CHAP for hosts; certificates.</li>
<li><b>Authorisation</b> — least privilege via <b>RBAC</b> and ACLs (NTFS/NFS permissions); separation of duties (storage admin ≠ security admin).</li>
<li><b>Accounting/auditing</b> — log every access and change; review regularly.</li></ul>
<h4>2. Controls in each domain</h4>
<table><tr><th>Domain</th><th>Access control &amp; management</th></tr>
<tr><td>Application access</td><td>Host ACLs, zoning (WWN/port), LUN masking, port binding/lockdown, iSCSI CHAP, VLANs, encryption in transit and at rest</td></tr>
<tr><td>Management access</td><td>RBAC for admins, private management network, SSH/HTTPS only, MFA, disable default accounts, audit trail of configuration changes</td></tr>
<tr><td>Backup, replication &amp; archive</td><td>Encrypt backup media and replication links, authenticate DR sites, restrict restore rights, secure tape transport/vaulting, retention locks</td></tr></table>
<h4>3. Safe storage management practices</h4>
<ul><li>Classify data (public, internal, confidential) and apply controls by class.</li>
<li>Key management for encryption (separate from data; rotate keys).</li>
<li>Access reviews each quarter; remove leavers immediately.</li>
<li>Monitoring/alerting on failed logins and unusual access; integrity checks (hashes).</li>
<li>Physical security of data centre and media; secure disposal (degauss/shred).</li>
<li>Cloud: IAM roles, bucket policies, KMS, VPC isolation, access logs.</li></ul>
<p><b>Kerberos example:</b> user gets a TGT from the KDC, requests a service ticket for the NAS, presents it to the NAS → access without sending the password over the network.</p>`},
{p:'J25',no:'25a',part:'B',unit:5,marks:8,type:'Theory',q:'Narrate a note on the cloud usage monitor with its characteristics in cloud storage.',topics:['usage-monitor'],dg:TD('usage-monitor',0),ans:`
<p>The <b>cloud usage monitor</b> is a lightweight and autonomous software program responsible for collecting and processing IT resource usage data. It implements the <b>measured service</b> characteristic and supports pay-per-use billing. Each implementation can forward the collected data to a <b>log database</b> for post-processing and reporting.</p>
<h4>Three agent-based formats</h4>
<ul><li><b>Monitoring agent</b> — an intermediary, event-driven program that exists as a service agent and resides along existing communication paths to transparently monitor and analyse dataflows; used to measure network traffic and message metrics. Flow: consumer request (1) → intercepted, usage collected (2) → forwarded to the service (3a) and logged (3b) → response (4) returned to the consumer without interception (5).</li>
<li><b>Resource agent</b> — a processing module that collects usage data through event-driven interaction with specialised resource software; monitors predefined events such as initiating, suspending, resuming and vertical scaling. Example: detects a VM\'s increased usage, receives the scale-up notification and logs it.</li>
<li><b>Polling agent</b> — a processing module that collects usage data by periodically polling IT resources; monitors status such as uptime and downtime. Example: status "A" for several cycles, then "B" → new status logged.</li></ul>
<h4>Characteristics (in cloud storage)</h4>
<ul><li>Lightweight and autonomous; transparent to consumers.</li>
<li>Event-driven or periodic collection.</li>
<li>Per-consumer, per-resource granularity: GB stored, GB transferred, number of requests, IOPS, uptime.</li>
<li>Centralised log database for billing, SLA reports, capacity planning, auditing.</li>
<li>Triggers alerts and auto-scaling.</li>
<li>Examples: AWS CloudWatch + S3 storage metrics, Google Cloud Monitoring, OpenStack Ceilometer.</li></ul>`},
{p:'J25',no:'25b',part:'B',unit:5,marks:8,type:'Compare',q:'Compare the characteristics of cloud computing in different open-source cloud tools.',topics:['open-source','cloud-basics'],dg:TD('open-source',1),ans:`
<p>The five NIST characteristics are provided by every open-source IaaS platform, but in different ways:</p>
<table><tr><th>Characteristic</th><th>OpenStack</th><th>Eucalyptus</th><th>OpenNebula</th></tr>
<tr><td>On-demand self-service</td><td>Horizon dashboard, CLI, REST APIs</td><td>AWS-compatible APIs/tools (euca2ools, AWS CLI), console</td><td>Sunstone web UI, CLI, XML-RPC/REST</td></tr>
<tr><td>Broad network access</td><td>REST APIs over HTTP(S) from any client</td><td>EC2/S3-style web-service APIs</td><td>Web UI and APIs</td></tr>
<tr><td>Resource pooling (multi-tenancy)</td><td>Nova schedules VMs across hosts (KVM, Xen, VMware, Hyper-V); projects/tenants via Keystone</td><td>Cluster and Node Controllers pool hosts; accounts/IAM</td><td>Hosts and datastores pooled; groups/VDCs for tenants</td></tr>
<tr><td>Rapid elasticity</td><td>Launch from Glance images in seconds; Heat auto-scaling</td><td>Auto Scaling + Elastic Load Balancing (AWS-like)</td><td>OneFlow auto-scaling; cloud bursting to public clouds</td></tr>
<tr><td>Measured service</td><td>Ceilometer/Gnocchi metering, CloudKitty rating</td><td>Usage reporting per account</td><td>Accounting and showback</td></tr>
<tr><td>Storage</td><td>Swift (object), Cinder (block), Manila (file)</td><td>Walrus (S3-like), Storage Controller (EBS-like)</td><td>Image, system and file datastores (Ceph, NFS, LVM)</td></tr>
<tr><td>Networking / LNP</td><td>Neutron: virtual networks, routers, security groups</td><td>Security groups, elastic IPs, VPC mode</td><td>Virtual networks, security groups</td></tr></table>
<p><b>Summary:</b> OpenStack — richest features and scale, but complex; Eucalyptus — best when you want AWS compatibility for hybrid; OpenNebula — simplest to run for small and medium clouds. All are free, open, community-supported and avoid vendor lock-in.</p>`},
{p:'J25',no:26,part:'C',unit:1,marks:15,type:'Case study',q:'Describe the overview of information and its evolution in a Google data-centre heterogeneous environment.',topics:['ism-intro','evolution','data-center'],dg:TD('evolution',0),ans:plan([
 ['1. Information overview','data vs information; structured/unstructured; value of information; virtuous cycle; Big Data (volume, velocity, variety)'],
 ['2. Evolution of storage','server-centric DAS → information-centric SAN/NAS → virtualised pools → cloud/object, software-defined (diagram)'],
 ['3. Heterogeneous environment','many OSes, hypervisors, vendors, media (SSD/HDD/tape), protocols (block, file, object) to be managed as one'],
 ['4. How Google handles it','huge fleets of commodity servers; distributed file systems (GFS → Colossus); Bigtable/Spanner for structured data; object storage (Cloud Storage); replication across zones/regions; software-defined networking; automation instead of manual admin'],
 ['5. Key data-centre elements','application, database, server, network, storage; requirements availability, security, scalability, performance, integrity, capacity, manageability — give a Google example for each'],
 ['6. Challenges','scale, heterogeneity, energy/cooling, failure is normal (design for failure), security and privacy'],
 ['7. Conclusion','information-centric, software-defined, highly available storage is what makes cloud services possible']
])+'<p>Write ~2 pages; draw the evolution diagram and a block diagram of a Google-style data centre (clients → load balancers → app servers → distributed storage across zones).</p>'},
{p:'J25',no:27,part:'C',unit:3,marks:15,type:'Case study',q:'Relate the different backup processes in AWS for a virtual environment that deals with sensitive information.',topics:['backup-virtual','backup-ops'],dg:TD('backup-virtual',0),ans:`
<p><b>Scenario:</b> VMs (EC2 instances or VMware VMs) process sensitive data (health/financial/personal). Backups must be complete, consistent, encrypted, access-controlled and compliant.</p>
<h4>1. Backup approaches in a virtual environment</h4>
<ul><li><b>Agent-based (guest-level)</b> — a backup agent in each VM backs up files/apps like a physical server; fine-grained but loads the host.</li>
<li><b>Image-level (hypervisor/snapshot-based)</b> — snapshot the whole VM disk (VMDK/EBS) and copy it; uses changed block tracking; enables full-VM and file-level restore; minimal guest impact.</li>
<li><b>Application-consistent</b> — quiesce the database (VSS / pre-post scripts) before the snapshot.</li></ul>
<h4>2. AWS backup processes</h4>
<table><tr><th>Process</th><th>AWS service</th><th>Granularity / note</th></tr>
<tr><td>Volume snapshots</td><td><b>Amazon EBS snapshots</b> (incremental, stored in S3)</td><td>First full, then only changed blocks — incremental forever</td></tr>
<tr><td>Whole-instance image</td><td><b>AMI</b> creation</td><td>Rebuild a whole VM quickly (bare-metal-like recovery)</td></tr>
<tr><td>Central policy-based backup</td><td><b>AWS Backup</b> plans (EC2, EBS, RDS, EFS, DynamoDB, VMware on-prem via Backup gateway)</td><td>Schedules, retention, lifecycle to cold storage, cross-region and cross-account copies, Backup Vault Lock (WORM)</td></tr>
<tr><td>Database backup</td><td><b>RDS automated backups</b> + point-in-time recovery; manual snapshots</td><td>RPO of minutes</td></tr>
<tr><td>File/object backup</td><td><b>S3 versioning</b>, Object Lock, replication; Glacier for archive</td><td>Protects against deletion and ransomware</td></tr>
<tr><td>On-prem VMs to AWS</td><td><b>Storage Gateway</b> (volume/tape) or AWS Elastic Disaster Recovery</td><td>Hybrid backup and DR</td></tr></table>
<h4>3. Protecting sensitive information</h4>
<ul><li><b>Encryption:</b> EBS/S3/backup vault encrypted with <b>KMS</b> keys (customer-managed); TLS in transit.</li>
<li><b>Access control:</b> IAM least privilege; separate backup account; only backup operators can restore; MFA delete.</li>
<li><b>Immutability:</b> Vault Lock / Object Lock so ransomware or insiders cannot delete backups.</li>
<li><b>Compliance:</b> retention per law (HIPAA, PCI, DPDP), data residency (region choice), audit with CloudTrail and AWS Backup Audit Manager.</li>
<li><b>Testing:</b> periodic restore tests to meet RTO.</li></ul>
<h4>4. Backup and restore steps</h4>
<ol><li>Define RPO/RTO with BIA → backup plan (e.g. hourly snapshots, daily AMI, 35-day retention, monthly copy to another region).</li>
<li>Tag VMs; AWS Backup assigns them to the plan.</li>
<li>Snapshots taken (application-consistent), encrypted, copied cross-region.</li>
<li>Restore: choose recovery point → restore volume/instance/file → verify integrity → resume service.</li></ol>
<p><b>Conclusion:</b> combining image-level incremental snapshots, policy-based AWS Backup, encryption, IAM and immutable vaults gives fast, compliant protection for sensitive VMs.</p>`},

/* ================= MAY 2025 ================= */
{p:'M25',no:'21a',part:'B',unit:1,marks:8,type:'Theory',q:'Brief the categories of data and information. List out the key requirements of storage systems.',topics:['ism-intro','data-center'],ans:'<p>Categories of data: see <a href="#M26-21a">May 2026 Q21a</a> (structured, unstructured, semi-structured; data vs information; types of information — business/personal, value over time).</p>'+plan([['Key requirements of storage systems / data-centre elements','<b>Availability</b> (accessible when needed), <b>Security</b> (policies, access control), <b>Scalability</b> (grow without disruption), <b>Performance</b> (response time, IOPS), <b>Data integrity</b> (error correction, parity, checksums), <b>Capacity</b> (enough space, efficient use), <b>Manageability</b> (automation, monitoring). Give one example each.']])},
{p:'M25',no:'21b',part:'B',unit:1,marks:8,type:'Theory',q:'Summarize the process of sharing files between host and virtual machine.',topics:['classic-virtual-cloud'],dg:TD('classic-virtual-cloud',0),ans:TQ('classic-virtual-cloud',0)},
{p:'M25',no:'22a',part:'B',unit:2,marks:8,type:'Build',q:'Build the FC connectivity in SAN architecture with respect to a hospital server storage.',topics:['fc-connectivity'],dg:TD('fc-connectivity',0),ans:TQ('fc-connectivity',1)},
{p:'M25',no:'22b',part:'B',unit:2,marks:8,type:'Build',q:'Develop an object-based storage architecture in storage mechanism for a college storage management.',topics:['object-cas'],dg:TD('object-cas',0),ans:TQ('object-cas',0)},
{p:'M25',no:'23a',part:'B',unit:3,marks:8,type:'Diagram',q:'Illustrate the architecture of backup recovery and different backup recovery topologies.',topics:['backup-ops'],dg:TD('backup-ops',0),ans:'<p>Architecture and backup/restore steps: see <a href="#M26-23a">May 2026 Q23a</a>.</p>'+plan([['Direct-attached backup','backup device attached directly to the client/host; simple, but not centrally managed'],['LAN-based backup','clients send data over the LAN to a storage node; easy but loads the LAN'],['SAN-based (LAN-free) backup','backup device on the SAN; data moves over the SAN, only metadata on the LAN; faster, frees LAN'],['Mixed topology','combination of LAN-based and SAN-based for different clients'],['Backup in NAS','server-based, serverless, NDMP 2-way and 3-way']])},
{p:'M25',no:'23b',part:'B',unit:3,marks:8,type:'Scenario',q:'Examine backup granularity and identify the frequency of backup in an e-commerce site.',topics:['backup-granularity'],ans:TQ('backup-granularity',1)},
{p:'M25',no:'24a',part:'B',unit:4,marks:8,type:'Scenario',q:'Explain the storage infrastructure management activities for a college office setting.',topics:['monitoring-tools','data-center'],ans:TQ('data-center',1)+plan([['Monitoring','accessibility, capacity, performance, security of PCs/servers, network, NAS'],['Reporting','capacity trends, chargeback/showback per department, performance reports'],['Storage allocation/provisioning','create shares/LUNs, quotas per department, thin provisioning'],['Availability management','RAID, backups, UPS, spare parts, failover'],['Capacity &amp; performance management','plan growth before admissions season, tune cache, move old files to archive'],['Security management','user accounts, RBAC, ACLs, antivirus, audit logs'],['Reporting/alerts','email alerts to IT staff on thresholds']])},
{p:'M25',no:'24b',part:'B',unit:4,marks:8,type:'Scenario',q:'What are storage security domains? Relate their working in a safe-home application.',topics:['security-domains'],dg:TD('security-domains',0),ans:TQ('security-domains',1)+'<p>For the domain details and controls, see also <a href="solved.html?u=4#N25-24b">Nov 2025 Q24b</a>.</p>'},
{p:'M25',no:'25a',part:'B',unit:5,marks:8,type:'Compare',q:'Compare the cloud service models and list the benefits of cloud computing in Google Cloud.',topics:['service-models','cloud-basics'],dg:TD('service-models',0),ans:`
<h4>Service models compared</h4>
<table><tr><th>Aspect</th><th>IaaS</th><th>PaaS</th><th>SaaS</th></tr>
<tr><td>What is rented</td><td>Compute, storage, network</td><td>Platform: runtime, middleware, DB, tools</td><td>Complete application</td></tr>
<tr><td>Consumer controls</td><td>OS, runtime, apps, data</td><td>Apps and data only</td><td>Only some settings</td></tr>
<tr><td>Provider manages</td><td>Hardware, virtualization</td><td>+ OS, runtime, scaling</td><td>Everything</td></tr>
<tr><td>Flexibility</td><td>Highest</td><td>Medium</td><td>Lowest</td></tr>
<tr><td>Skill needed</td><td>Sysadmin + dev</td><td>Developer</td><td>End user</td></tr>
<tr><td>Google Cloud example</td><td>Compute Engine, Persistent Disk, Cloud Storage</td><td>App Engine, Cloud Run, Firebase</td><td>Google Workspace (Gmail, Drive, Docs)</td></tr>
<tr><td>Other examples</td><td>Amazon EC2</td><td>Microsoft Azure platform</td><td>Salesforce.com, EMC Mozy</td></tr></table>
<h4>Benefits of cloud computing in Google Cloud</h4>
<ul><li><b>Reduced IT cost</b> — pay-per-use, per-second billing, sustained-use and committed-use discounts; no CAPEX.</li>
<li><b>Business agility</b> — VMs or Cloud Run services in minutes; faster time-to-market.</li>
<li><b>Flexible scaling</b> — managed instance groups and Cloud Run auto-scale up/down/out/in.</li>
<li><b>High availability</b> — multiple zones and regions, global load balancing, multi-region Cloud Storage.</li>
<li><b>Security</b> — encryption by default, IAM, Cloud KMS, VPC Service Controls.</li>
<li><b>Global network</b> — Google\'s private backbone, low latency worldwide.</li>
<li><b>Managed data and AI services</b> — BigQuery, Vertex AI, Firebase for mobile apps.</li>
<li><b>Measured service</b> — billing reports and Cloud Monitoring show exact usage.</li></ul>`},
{p:'M25',no:'25b',part:'B',unit:5,marks:8,type:'Compare',q:'Analyze cloud monitoring and compare its functioning with a physical server of a university data management system.',topics:['usage-monitor','monitoring-tools'],dg:TD('usage-monitor',1),ans:`
<p><b>Cloud monitoring</b> collects usage, performance and health data from cloud resources using the <b>cloud usage monitor</b> mechanism — monitoring agents (on the message path), resource agents (on resource events such as start, suspend, resume, scale) and polling agents (periodic status checks) — and stores it in a log database for dashboards, alerts, billing and auto-scaling.</p>
<h4>Comparison for a university data management system</h4>
<table><tr><th>Aspect</th><th>Cloud monitoring</th><th>Physical server monitoring</th></tr>
<tr><td>What is watched</td><td>VM instances, managed DBs, buckets, serverless functions, per tenant/service</td><td>One fixed machine: CPU, RAM, disks, RAID, fans, power, temperature</td></tr>
<tr><td>How data is collected</td><td>Built-in monitoring service + agents; APIs</td><td>Installed agents, SNMP, IPMI/iLO, OS tools</td></tr>
<tr><td>Dynamic resources</td><td>Instances appear/disappear automatically; monitoring follows tags/groups</td><td>Static inventory</td></tr>
<tr><td>Response to high load</td><td>Alert triggers <b>auto-scaling</b> (e.g. during result day)</td><td>Admin must add hardware; downtime risk</td></tr>
<tr><td>Hardware faults</td><td>Provider\'s job; VM live-migrated</td><td>University IT replaces disks/PSUs</td></tr>
<tr><td>Billing / metering</td><td>Usage feeds pay-per-use bill and SLA reports</td><td>No metering; fixed cost</td></tr>
<tr><td>Scope</td><td>Multi-region, centralised dashboards</td><td>Single site</td></tr>
<tr><td>Security monitoring</td><td>Audit logs, IAM activity, flow logs</td><td>Local logs, firewall logs</td></tr>
<tr><td>Examples</td><td>Google Cloud Monitoring, AWS CloudWatch</td><td>Nagios, Zabbix, PRTG</td></tr></table>
<p><b>Parameters common to both</b> (Unit 4): accessibility, capacity, performance and security. <b>Analysis:</b> for exam-result spikes and admission season, cloud monitoring with auto-scaling keeps the university portal responsive while a physical server would need over-provisioning.</p>`},
{p:'M25',no:26,part:'C',unit:1,marks:15,type:'Case study',q:'Illustrate the challenges in storage management faced by a data centre for hospital data storage to meet the service-level demands.',topics:['case-studies','data-center'],ans:'<p>Same case as <a href="#N25-26">Nov 2025 Q26</a> (part ii) and <a href="#M26-26">May 2026 Q26</a>. Write the core elements briefly, then spend most of the answer on the challenges (capacity, performance, availability, protection, security/compliance, integrity, heterogeneity, ILM) and how to meet each.</p>'},
{p:'M25',no:27,part:'C',unit:4,marks:15,type:'Theory',q:'Explain the information security framework for various monitoring parameters in Google Cloud networks.',topics:['isf','monitoring-tools'],dg:TD('isf',0),ans:'<p>Start from <a href="solved.html?u=4#M26-24b">May 2026 Q24b</a> (ISF in Google Cloud) and add monitoring:</p>'+plan([
 ['1. ISF goals','Confidentiality, Integrity, Availability, Accountability; AAA (authentication, authorization, auditing)'],
 ['2. Monitoring parameters','accessibility, capacity, performance, security — on hosts (VMs), network (VPC) and storage (Persistent Disk, Cloud Storage)'],
 ['3. Mapping table','Confidentiality ↔ security monitoring (IAM changes, data-access logs, firewall denials); Integrity ↔ configuration change and object version monitoring; Availability ↔ accessibility + capacity + performance (uptime checks, disk usage, latency SLOs); Accountability ↔ Cloud Audit Logs'],
 ['4. Google Cloud tools','Cloud Monitoring (metrics, uptime checks, alerting), Cloud Logging, Cloud Audit Logs, VPC Flow Logs, Firewall Rules Logging, Security Command Center, Cloud Armor'],
 ['5. Example','university portal: alert at 80% disk, latency &gt; 500 ms, 10 failed admin logins, IAM policy change'],
 ['6. Conclusion','monitoring is how the framework is verified continuously']])},

/* ================= NOV 2024 ================= */
{p:'N24',no:'21a',part:'B',unit:1,marks:8,type:'Scenario',q:'Analyze the role of RAID in enhancing the performance and reliability of a business application for a telecom company. Discuss how different RAID levels can be applied.',topics:['raid'],dg:TD('raid',0),ans:TQ('raid',0)},
{p:'N24',no:'21b',part:'B',unit:1,marks:8,type:'Theory',q:'Discuss the virtuous information cycle and information life cycle with a suitable example.',topics:['ism-intro'],ans:TQ('ism-intro',2)},
{p:'N24',no:'22a',part:'B',unit:2,marks:8,type:'Compare',q:'Discuss the advantages and disadvantages of using NAS versus SAN in a mid-sized enterprise environment.',topics:['nas','san-intro'],ans:TQ('san-intro',1)},
{p:'N24',no:'22b',part:'B',unit:2,marks:8,type:'Analyse',q:'Analyze the significance of implementing a SAN infrastructure in a heterogeneous environment. Discuss the challenges and strategies for ensuring compatibility and interoperability.',topics:['case-labs','san-intro'],dg:TD('san-intro',0),ans:`
<h4>Significance of SAN in a heterogeneous environment</h4>
<ul><li>Consolidates storage for many server types (Windows, Linux, UNIX, VMware) into shared arrays → better utilisation, no islands of DAS.</li>
<li>Block access works for any OS/database; centralised management, backup (LAN-free) and replication.</li>
<li>Higher availability through multipathing and redundant fabrics; scalability by adding switches/arrays.</li></ul>
<h4>Challenges</h4>
<ul><li>Different HBAs, drivers, firmware and multipathing software per OS.</li>
<li>Mixed vendors of switches/arrays; interoperability of FC speeds (8/16/32 Gb) and features.</li>
<li>Different file systems and LUN requirements per OS (block size, alignment).</li>
<li>Mixed protocols — FC, iSCSI, FCoE, NAS — in one data centre.</li>
<li>Security between departments (zoning/masking), complex management and skills.</li></ul>
<h4>Strategies</h4>
<ul><li>Follow vendor <b>interoperability matrices</b>; standardise HBA firmware/driver versions.</li>
<li>Use <b>standards-based</b> fabrics (FC, iSCSI), <b>SMI-S</b> for multi-vendor management.</li>
<li><b>Storage virtualisation</b> (virtualisation appliance or array) to present one pool across vendors.</li>
<li>Gateways/bridges (iSCSI–FC, FCIP) to integrate protocols; unified storage for block + file.</li>
<li>Zoning, LUN masking and VSANs per OS/department.</li>
<li>Test in a lab before production; document configurations; centralised monitoring.</li></ul>`},
{p:'N24',no:'23a',part:'B',unit:3,marks:8,type:'Theory',q:'Examine how the Federal Rules of Evidence affect ESI legal admissibility. Discuss how these guidelines affect the collection, preservation and presentation of digital evidence.',topics:['fre'],dg:TD('fre',0),ans:`
<p>The <b>Federal Rules of Evidence (FRE)</b> decide whether evidence, including electronically stored information (ESI), can be used in a US federal court. The <b>FRCP</b> governs discovery (finding and exchanging ESI); the <b>FRE</b> governs whether it is <b>admissible</b>.</p>
<h4>Key rules for ESI</h4>
<ul><li><b>Relevance (Rules 401–403)</b> — evidence must make a fact more or less probable; can be excluded if unfairly prejudicial or confusing.</li>
<li><b>Authentication (Rule 901)</b> — the party must show the ESI is what it claims to be (testimony, distinctive characteristics, metadata, hash values, system process). <b>Rule 902(13)/(14)</b> — self-authentication of records from an electronic process or copied data verified by a <b>hash</b> with a qualified person\'s certificate.</li>
<li><b>Hearsay (801–807)</b> — out-of-court statements (emails, chats) are hearsay unless an exception applies, e.g. <b>business records (803(6))</b> made in the regular course of business.</li>
<li><b>Best evidence / original (1001–1004)</b> — an accurate printout or copy of electronic data counts as an "original".</li>
<li><b>Rule 502</b> — protects against waiver of attorney–client privilege on inadvertent disclosure (clawback).</li></ul>
<h4>Effect on collection, preservation and presentation</h4>
<table><tr><th>Stage</th><th>What the FRE requires in practice</th></tr>
<tr><td>Collection</td><td>Forensically sound acquisition (write blockers, bit-stream images), capture metadata, hash at collection, documented by qualified personnel.</td></tr>
<tr><td>Preservation</td><td>Legal hold, chain of custody log, secure storage, verify hashes over time — otherwise authenticity can be challenged; avoid spoliation.</td></tr>
<tr><td>Presentation</td><td>Authenticate with witness/hash certificate, show it is a business record, provide readable form (with the application if needed), handle privilege.</td></tr></table>
<p><b>Conclusion:</b> FRE turns good storage practice — integrity, metadata retention, audit trails — into a legal requirement for evidence to count in court.</p>`},
{p:'N24',no:'23b',part:'B',unit:3,marks:8,type:'Theory',q:'Discuss the role of backup granularities in data management strategies, particularly in disaster recovery and business continuity planning.',topics:['backup-granularity'],ans:'<p>Use <a href="#N25-27">Nov 2025 Q27</a> for full/incremental/cumulative and restore sets. Then link to BC/DR:</p>'+plan([['RPO','backup frequency and granularity decide how much data can be lost; finer/more frequent backups → lower RPO'],['RTO','restore set size decides restore time: full or cumulative restores faster than a long chain of incrementals'],['Backup window','incremental fits short windows; synthetic full avoids reading production'],['DR','copies of full + incrementals sent offsite/cloud; weekly full + daily incremental/cumulative typical'],['BCP strategy','tier applications by BIA: critical → snapshots/replication + frequent incrementals; non-critical → weekly full']])},
{p:'N24',no:'24a',part:'B',unit:4,marks:8,type:'Analyse',q:'Analyze how legal and forensically sound acquisition practices ensure the integrity and admissibility of digital evidence.',topics:['forensic-acquisition','ownership-integrity'],dg:TD('forensic-acquisition',0),ans:`
<p><b>Forensically sound acquisition</b> means collecting digital evidence in a way that does not change it, can be repeated and verified, and is fully documented — so a court accepts it.</p>
<h4>Practices</h4>
<ol><li><b>Legal authority</b> — warrant, consent or court order; scope defined (avoid privacy violations that make evidence inadmissible).</li>
<li><b>Preserve volatile data first</b> (order of volatility: RAM, network connections, running processes) when the system is live.</li>
<li><b>Write blockers</b> — hardware/software that prevent any write to the source drive.</li>
<li><b>Bit-stream (forensic) image</b> — sector-by-sector copy including deleted files and slack space (dd, FTK Imager, E01 format).</li>
<li><b>Hashing</b> — compute MD5/SHA-256 of the source and the image; they must match; re-verify at each later step.</li>
<li><b>Chain of custody</b> — record who collected, handled, transferred and stored the evidence, with dates/times and signatures.</li>
<li><b>Work on copies</b> — analysis on a verified copy; the original stays sealed.</li>
<li><b>Documentation</b> — photos, notes, tools and versions used; repeatable procedure; qualified examiner.</li>
<li><b>Secure storage</b> — tamper-evident bags, access-controlled evidence room/encrypted storage.</li></ol>
<h4>How they ensure integrity and admissibility</h4>
<ul><li>Hash match proves the copy is identical (integrity) → supports authentication under FRE 901/902(14).</li>
<li>Write blocking and documented methods prove nothing was altered.</li>
<li>Chain of custody proves no tampering between collection and court.</li>
<li>Legal authority and proportional scope prevent exclusion and spoliation claims.</li>
<li>Repeatability allows the other side\'s expert to verify results.</li></ul>`},
{p:'N24',no:'24b',part:'B',unit:4,marks:8,type:'Theory',q:'Discuss the challenges of securing data in cloud environments, emphasising access control and management.',topics:['securing-access'],dg:TD('securing-access',0),ans:`
<h4>Challenges of securing data in the cloud</h4>
<ul><li><b>Multi-tenancy</b> — shared hardware; isolation failures could expose data to other tenants.</li>
<li><b>Loss of physical control</b> and visibility; data location/residency and legal jurisdiction.</li>
<li><b>Shared responsibility confusion</b> — customers assume the provider secures everything.</li>
<li><b>Misconfiguration</b> — public buckets, open security groups (most common cause of breaches).</li>
<li><b>Identity attacks</b> — stolen credentials/API keys, excessive permissions, insider threats.</li>
<li><b>Data in transit</b> across the internet; APIs as attack surface.</li>
<li><b>Key management</b> — who holds encryption keys.</li>
<li><b>Compliance and auditing</b> across regions; vendor lock-in; data remanence after deletion.</li></ul>
<h4>Access control and management in the cloud</h4>
<ul><li><b>IAM</b> — unique identities, groups and <b>roles</b> with least privilege; no shared root accounts.</li>
<li><b>Strong authentication</b> — MFA, SSO/federation, short-lived tokens instead of long-lived keys; SSH key pairs for instances.</li>
<li><b>Authorization policies</b> — resource policies (bucket policies), attribute-based conditions, organisation policies.</li>
<li><b>Network controls</b> — VPC/logical network perimeter, security groups, private endpoints.</li>
<li><b>Encryption + KMS</b> — at rest and in transit; customer-managed keys; key rotation.</li>
<li><b>Monitoring and auditing</b> — CloudTrail/Audit Logs, alerts on policy changes, periodic access reviews.</li>
<li><b>Data governance</b> — classification, DLP, retention, secure deletion.</li></ul>
<p><b>Conclusion:</b> in the cloud, identity becomes the new perimeter, so disciplined access control and continuous monitoring are the main defence.</p>`},
{p:'N24',no:'25a',part:'B',unit:5,marks:8,type:'Analyse',q:'Analyze the role of cloud storage gateways in bridging on-premises and cloud data storage. Also highlight the advantages and challenges associated with their use.',topics:['gateways'],dg:TD('gateways',0),ans:`
<p>A <b>cloud storage gateway</b> is a hardware appliance or virtual machine installed on-premises that connects local applications to cloud storage. It presents standard local interfaces — <b>file</b> (NFS/SMB), <b>block</b> (iSCSI) or <b>tape</b> (VTL) — and translates them into cloud <b>object storage</b> API calls (REST/HTTPS: S3, Azure Blob, GCS).</p>
<h4>Role in bridging on-premises and cloud</h4>
<ul><li><b>Protocol translation</b> — existing applications keep using files/blocks/tapes without rewriting.</li>
<li><b>Local cache</b> — recently used data kept on local disk for LAN-speed access; writes cached and uploaded asynchronously.</li>
<li><b>Data optimisation</b> — deduplication, compression, WAN optimisation, bandwidth throttling.</li>
<li><b>Security</b> — encryption in transit and at rest, authentication to the cloud.</li>
<li><b>Data management</b> — snapshots, tiering to archive classes, backup and DR integration.</li></ul>
<h4>Types</h4><p><b>File gateway</b> (shares → objects), <b>volume gateway</b> (cached or stored iSCSI volumes with cloud snapshots), <b>tape gateway</b> (virtual tape library for backup software). Examples: AWS Storage Gateway, Azure File Sync, NetApp/Nasuni/CTERA.</p>
<h4>Advantages</h4>
<ul><li>Near-unlimited, pay-as-you-go capacity; reduced CAPEX and data-centre footprint.</li><li>No application changes; familiar protocols.</li><li>Fast access to hot data via cache.</li><li>Simple offsite backup, DR and tape replacement.</li><li>Centralised management; elastic growth; supports hybrid cloud.</li></ul>
<h4>Challenges</h4>
<ul><li>WAN latency/bandwidth — cache misses and initial uploads are slow.</li><li>Security, privacy and compliance of data in the public cloud.</li><li>Vendor lock-in to gateway format/provider.</li><li>Egress costs on large restores.</li><li>Gateway as a single point of failure (need HA); cache sizing; multi-site consistency.</li></ul>`},
{p:'N24',no:'25b',part:'B',unit:5,marks:8,type:'Compare',q:'Compare and contrast the use of open-source cloud tools, i.e. OpenStack, Eucalyptus and OpenNebula, for deploying cloud services and discuss their strengths and limitations.',topics:['open-source'],dg:TD('open-source',0),ans:`
<table><tr><th>Aspect</th><th>OpenStack</th><th>Eucalyptus</th><th>OpenNebula</th></tr>
<tr><td>Origin</td><td>2010, NASA + Rackspace; OpenInfra Foundation</td><td>UC Santa Barbara; later HPE</td><td>2008, research project (Spain); OpenNebula Systems</td></tr>
<tr><td>Model</td><td>Private/public/hybrid IaaS</td><td>Private/hybrid IaaS, AWS-compatible</td><td>Private/hybrid IaaS, data-centre virtualisation</td></tr>
<tr><td>Architecture</td><td>Modular services: Nova (compute), Swift (object), Cinder (block), Neutron (network), Keystone (identity), Glance (images), Horizon (dashboard), Heat, Ceilometer</td><td>Cloud Controller (CLC), Walrus (S3-like storage), Cluster Controller, Storage Controller (EBS-like), Node Controller</td><td>Front-end (oned, scheduler, Sunstone UI), hosts (hypervisors), datastores, virtual networks</td></tr>
<tr><td>APIs</td><td>Own REST APIs (+ some EC2/S3)</td><td>AWS EC2, S3, EBS, IAM APIs</td><td>XML-RPC, own API, partial EC2</td></tr>
<tr><td>Hypervisors</td><td>KVM, Xen, VMware, Hyper-V</td><td>KVM, VMware</td><td>KVM, VMware, LXC/containers</td></tr>
<tr><td>Strengths</td><td>Huge community and vendor support, very scalable, rich features, flexible</td><td>Seamless hybrid with AWS, familiar AWS tools, easy migration</td><td>Simple to install and run, lightweight, low overhead, good for small/medium and edge</td></tr>
<tr><td>Limitations</td><td>Complex deployment and upgrades, steep learning curve, needs skilled team</td><td>Tied to AWS API, smaller community, development largely stopped</td><td>Fewer services and integrations, smaller ecosystem</td></tr>
<tr><td>Best for</td><td>Large enterprises, telcos, public cloud providers</td><td>Organisations standardised on AWS wanting on-prem private cloud</td><td>SMBs, universities, labs needing a simple private cloud</td></tr></table>
<p><b>Common points:</b> all are free/open source, provide self-service portals and APIs, pool resources on hypervisors, support elastic VM provisioning and metering — i.e. the NIST characteristics — and help avoid vendor lock-in with community support (Nov 2024 MCQ: preferred for cost-effectiveness and community support).</p>`},
{p:'N24',no:26,part:'C',unit:3,marks:15,type:'Plan',q:'Create a comprehensive plan for implementing a backup and restore model in a virtual environment, focusing on sensitive information including data encryption, access control, and compliance with regulatory requirements.',topics:['backup-virtual','backup-ops'],dg:TD('backup-virtual',0),ans:'<p>Use the structure of <a href="#J25-27">Jul 2025 Q27</a> and present it as a plan:</p>'+plan([
 ['1. Assess and classify','inventory VMs; classify data (PII, health, financial); BIA → RPO/RTO per VM tier'],
 ['2. Choose backup method','image-level backup through the hypervisor (snapshots + changed block tracking) for whole VMs; agent/app-consistent backup for databases; avoid backup storms by scheduling'],
 ['3. Schedule and granularity','e.g. weekly full + daily incremental, hourly snapshots for tier-1; retention per regulation'],
 ['4. Target and topology','backup to deduplicated disk on-site + copy offsite/cloud (3-2-1 rule); air-gapped/immutable copy'],
 ['5. Encryption','at source, in transit (TLS) and at rest (AES-256); central key management (KMS/HSM); key rotation; separate keys from data'],
 ['6. Access control','RBAC for backup admins vs restore operators; MFA; separate backup network; audit all restores'],
 ['7. Compliance','HIPAA/GDPR/DPDP retention and deletion, data residency, audit trails, legal hold, documented procedures'],
 ['8. Restore model','file-level, VM-level, instant VM recovery from backup storage; restore to isolated network first for sensitive data'],
 ['9. Testing and monitoring','monthly restore tests, alerts on failed jobs, reports for auditors'],
 ['10. Diagram + conclusion','hypervisor hosts → backup proxy → dedup storage → offsite/cloud vault, with encryption and RBAC labels']])},
{p:'N24',no:27,part:'C',unit:5,marks:15,type:'Evaluate',q:'Evaluate the future of cloud computing by analysing current trends in cloud infrastructure mechanisms and services. Discuss how advancements like AI, edge computing and serverless architectures may influence cloud adoption.',topics:['cloud-infra','adoption'],dg:TD('cloud-infra',0),ans:`
<h4>1. Where cloud stands</h4>
<p>Cloud is now the default platform: NIST characteristics (self-service, broad access, pooling, elasticity, measured service) delivered through IaaS/PaaS/SaaS in public, private and hybrid models.</p>
<h4>2. Trends in infrastructure mechanisms</h4>
<table><tr><th>Mechanism</th><th>Trend</th></tr>
<tr><td>Virtual server</td><td>Moving to <b>containers</b> (Kubernetes) and micro-VMs (Firecracker); custom chips (Graviton, TPU) and GPUs</td></tr>
<tr><td>Cloud storage device</td><td>Object storage as the default data lake; tiering to cold/archive; NVMe; S3-compatible APIs everywhere</td></tr>
<tr><td>Logical network perimeter</td><td><b>Zero-trust</b> networking, service mesh, private connectivity; identity as the perimeter</td></tr>
<tr><td>Cloud usage monitor</td><td>Observability (metrics, logs, traces), <b>AIOps</b>, FinOps cost dashboards</td></tr>
<tr><td>Resource replication</td><td>Multi-region active-active, global databases (Spanner)</td></tr>
<tr><td>Ready-made environment</td><td>Low-code, managed PaaS, AI development platforms</td></tr></table>
<h4>3. Impact of new technologies on adoption</h4>
<ul><li><b>AI/ML:</b> training large models needs thousands of GPUs only for weeks → renting is the only practical option, so AI is the biggest new driver of cloud adoption; AI-as-a-Service (APIs for vision, speech, LLMs) lets even small firms and Android apps add AI. AI also automates operations (AIOps, auto-tuning, security detection).</li>
<li><b>Edge computing:</b> processing near users and IoT devices (5G edge zones, CDN compute) cuts latency and bandwidth — solves the "network latency" adoption challenge for real-time apps (AR, autonomous vehicles, factories); creates a continuum cloud ↔ edge ↔ device.</li>
<li><b>Serverless (FaaS, Cloud Run):</b> no servers to manage, scale to zero, pay per request → lowers entry cost and skills barrier; speeds development; risk: more provider-specific (lock-in) and cold starts.</li>
<li><b>Other trends:</b> multi-cloud and hybrid (Anthos, Azure Arc), sovereign clouds for regulation, confidential computing, sustainability (carbon-aware scheduling), quantum services.</li></ul>
<h4>4. Evaluation</h4>
<p><b>Positives:</b> lower barriers, more capability, global reach, faster innovation. <b>Concerns that remain:</b> security and privacy, vendor lock-in, cost control (FinOps), skills shortage, data-residency laws, energy use. <b>Verdict:</b> adoption will keep rising, shifting from "lift-and-shift VMs" to AI-centric, serverless, edge-connected and multi-cloud architectures; organisations that plan with the adoption considerations (deployment fit, TCO/ROI, provider, SLA) will benefit most.</p>`}
];

/* ---------- Part A MCQs (all tagged to topics; full text is in each unit's quiz) ---------- */
const A=(p,list)=>list.forEach(([no,unit,t])=>EX.pyq.push({p,no,part:'A',unit,marks:1,type:'MCQ',q:'MCQ '+no,topics:[t]}));
A('N25',[[1,1,'components'],[2,1,'data-center'],[3,1,'ism-intro'],[4,1,'disk-drive'],[5,2,'fc-components'],[6,2,'fc-connectivity'],[7,2,'ip-san'],[8,2,'fcip-fcoe'],[9,3,'esi-frcp'],[10,3,'bc-ia'],[11,3,'backup-ops'],[12,3,'backup-granularity'],[13,4,'securing-access'],[14,4,'isf'],[15,4,'risk-triad'],[16,4,'security-domains'],[17,5,'cloud-basics'],[18,5,'service-models'],[19,5,'deployment-models'],[20,5,'adoption']]);
A('M26',[[1,1,'ism-intro'],[2,1,'evolution'],[3,1,'data-center'],[4,1,'raid'],[5,2,'san-intro'],[6,2,'nas'],[7,2,'san-intro'],[8,2,'fc-architecture'],[9,3,'path-failover'],[10,3,'bc-terms'],[11,3,'backup-granularity'],[12,3,'bc-terms'],[13,1,'components'],[14,3,'backup-granularity'],[15,3,'bc-terms'],[16,4,'safe-storage'],[17,5,'cloud-basics'],[18,5,'cloud-basics'],[19,5,'cloud-basics'],[20,5,'cloud-basics']]);
A('M25',[[1,2,'san-intro'],[4,3,'backup-ops'],[5,1,'classic-virtual-cloud'],[6,1,'components'],[7,2,'nas'],[8,2,'san-intro'],[9,3,'backup-ops'],[10,2,'fc-architecture'],[11,3,'backup-granularity'],[12,3,'bc-terms'],[13,3,'bc-ia'],[14,1,'components'],[15,5,'deployment-models'],[16,1,'iss'],[17,2,'fc-architecture'],[18,5,'cloud-basics'],[19,5,'deployment-models']]);
A('J25',[[1,1,'components'],[2,1,'components'],[4,4,'safe-storage'],[6,2,'fc-components'],[8,2,'fc-architecture'],[10,3,'bc-terms'],[11,1,'raid'],[12,3,'bc-ia'],[13,2,'san-intro'],[14,1,'components'],[15,1,'components'],[16,1,'components'],[17,5,'cloud-basics'],[18,5,'cloud-basics'],[19,5,'cloud-basics'],[20,5,'cloud-basics']]);
A('N24',[[1,1,'classic-virtual-cloud'],[2,1,'raid'],[3,1,'components'],[4,1,'classic-virtual-cloud'],[5,2,'san-intro'],[6,2,'fc-architecture'],[7,2,'nas'],[8,2,'san-intro'],[9,3,'esi-frcp'],[10,3,'path-failover'],[11,3,'backup-ops'],[12,3,'failure-bia'],[13,4,'monitoring-tools'],[14,4,'monitoring-tools'],[15,4,'monitoring-tools'],[16,4,'ownership-integrity'],[17,5,'lnp'],[18,5,'lnp'],[19,5,'gateways'],[20,5,'open-source']]);

/* ---------- 2018-regulation (18CSE360T) questions ---------- */
EX.old18={
 kept:[
  ['May 2022','Max IOPS numerical: 64 KB I/O, 5 ms seek, 7,200 rpm, 40 MB/s; relation of utilisation and IOPS','disk-drive'],
  ['May 2022','Cache parameters: page size, read vs write allocation, prefetch, write-aside size','iss'],
  ['May 2022','Cloud deployment models and service models; public vs private cloud providers','deployment-models'],
  ['Nov 2022','Disk I/O queue numerical: 80 IO/s, service time 6 ms — utilisation, response time, queue size, time in queue, halved service time','disk-drive'],
  ['Nov 2022','Describe the different cloud storage levels','cloud-storage-device'],
  ['Nov 2022','Cloud challenges and cloud adoption considerations','adoption'],
  ['Jun 2023','Factors that affect disk drive performance; flushing','disk-drive'],
  ['Jun 2023','Compare NAS file-sharing protocols (NFS vs CIFS)','nas'],
  ['Jun 2023','Deduplication at source vs at target','backup-ops'],
  ['Jun 2023','Vulnerable factors in storage security','risk-triad'],
  ['Jun 2023','Enabling technologies of cloud computing; service models and benefits','cloud-basics'],
  ['Jun 2023','Architecture of an ideal object-based storage solution','object-cas'],
  ['Jun 2023','NAS implementation scaling with data growth (scale-up / scale-out)','nas'],
  ['Nov 2023','Virtual vs traditional storage provisioning','iss'],
  ['Nov 2023','Medical college X-ray scenario: core elements of the data centre','case-studies'],
  ['Nov 2023','IaaS / PaaS / SaaS consumers: challenges faced by the provider','service-models'],
  ['Nov 2023','Native vs bridged iSCSI for a university','ip-san'],
  ['Nov 2023','CAS for fixed content','object-cas'],
  ['Nov 2023','SAN vs NAS vs IP SAN for a scalable, highly available company','san-intro'],
  ['Nov 2023','MTBF and MTTR numerical (Tue 5–7 a.m., Thu 4–8 p.m., Fri 8–11 a.m.)','bc-ia'],
  ['Nov 2023','Backup and restore operations with diagram; BC terminology','backup-ops'],
  ['Nov 2023','Performance monitoring with sketch','monitoring-tools'],
  ['Nov 2023','One-way and two-way security (CHAP) in IP SAN','ip-san'],
  ['Nov 2023','Selection of deployment model; deployment and service models with diagrams','deployment-models'],
  ['Jul 2024','Core elements of a data centre in a business process','data-center'],
  ['Jul 2024','Content-addressed storage','object-cas'],
  ['Jul 2024','Limitations of FC Arbitrated Loop','fc-connectivity'],
  ['Jul 2024','Purpose of business continuity and how to ensure it','bc-terms'],
  ['Jul 2024','Monitoring hosts with diagrams','monitoring-tools'],
  ['Jul 2024','Key questions before migrating an application to public cloud; adoption considerations','adoption'],
  ['Jul 2024','Components and benefits of NAS','nas'],
  ['Jul 2024','Single point of failure analysis and enhancements','failure-bia'],
  ['Jul 2024','Create a Linux instance in a private/public cloud','monitoring-tools'],
  ['Jul 2024','Open-source cloud management platforms','open-source'],
  ['Nov 2024 (18)','Benefits of cloud computing; cloud adoption constraints','cloud-basics'],
  ['Jun 2025','Advancements in storage technology','evolution'],
  ['Jun 2025','Role of Fibre Channel in storage networking vs traditional connections','san-intro'],
  ['Jun 2025','Business continuity and why it is critical','bc-terms'],
  ['Jun 2025','Real-world incidents where the risk triad mattered','risk-triad'],
  ['Jun 2025','Key characteristics of cloud computing; deployment models','cloud-basics'],
  ['Jun 2025','Key components of a disk drive and performance factors','disk-drive']
 ],
 dropped:[
  ['Nov 2023, Jul 2024','Create and navigate a virtual storage machine (lab)','2018 lab exercise on a specific simulator; not a 2021 syllabus or tutorial item.'],
  ['Nov 2023','Short note on chargeback report','Chargeback is not named in the 2021 syllabus; covered only as one line under monitoring/reporting.'],
  ['Nov 2023','Steps for Kerberos authentication (as a stand-alone question)','Kerberos is kept inside "Securing the data: access control" but is unlikely as a full question now.'],
  ['Jun 2023','Flushing (as a stand-alone question)','Kept inside the cache lesson; not a separate 2021 item.'],
  ['Jun 2025','Data integration challenges from multiple sources','Data-integration/ETL is not in the 2021 syllabus.'],
  ['Jun 2025','Storage virtualisation in SAN evolution (as a long question)','Block virtualisation was a 2018 unit; mentioned only briefly in the SAN and virtualised-environment lessons.'],
  ['Several 2018 papers','LVM, file-system internals (inode, journaling, concatenation) as long questions','2018 Unit 1 host-level detail; still appears in 21-reg MCQs, so kept in the quiz only.'],
  ['Several 2018 papers','Local/remote replication technologies (SRDF, MirrorView) in depth','2018 Unit 3 replication chapter; the 2021 syllabus has BC, backup and path failover instead.'],
  ['Several 2018 papers','Cloud Cube model, cloud migration "value" options','MCQ-level only; one line in the cloud lesson.']
 ]
};
EX.removedContent=[
 ['Unit 1 slides: detailed LVM, file-system and host-level internals','Not a 2021 syllabus phrase. Kept as background bullets and in the MCQ bank because 21-reg MCQs still ask them.'],
 ['Unit 3 slides: local and remote replication technologies in depth','Replaced by the 2021 items (ESI/FRCP/FRE, BC, BIA, path failover, backup granularity). Replication appears only as a BC/DR option.'],
 ['Unit 4 slides: SAN/NAS/IP-SAN security implementation detail','Condensed into the storage security domains lesson (zoning, LUN masking, port binding, CHAP).'],
 ['Unit 5 slides: Cloud Cube and migration considerations','Kept as one-line notes for MCQs.'],
 ['2021 topics missing from your slides','ESI and FRCP, FRE, stakeholders and ownership, spoliation (Unit 3); applications as UI, hidden/privileged data, ownership and integrity, forensic acquisition, file management, safe storage (Unit 4); cloud storage gateways, deploying cloud apps, open-source cloud tools (Unit 5). These were written from the syllabus textbooks and are marked in each lesson.']
];
EX.corrections=[
 ['Nov 2025 Q19 (SMBs prefer…)','The printed key may differ. The textbook (EMC ISM 2e, cloud adoption) says individuals and start-ups prefer <b>public</b>, SMBs fit <b>hybrid</b> (tier-1 apps private, rest public) and large enterprises prefer private. Write <b>hybrid</b>.'],
 ['Jul 2025 Q19 (point out the wrong statement)','Two options are false: "Amazon built datacentres for its search engine" (it was Google) and "Physical volumes are the logical unit of an LVM system" (logical volumes are). The standard key is the Amazon option.'],
 ['May 2025 Q15','The paper says "Cloud Square Model"; the real name is the <b>Cloud Cube Model</b> (Jericho Forum).'],
 ['Nov 2024 Q18 (controls data access and transmission)','No option is perfect; the logical network perimeter is the mechanism that isolates resources and controls bandwidth, so it is the best answer.'],
 ['Nov 2025 Q26 "EMC Clarion"','The product is spelt EMC CLARiiON (mid-range array, now replaced by Dell Unity).'],
 ['All numericals','Every numerical in the lessons, formula sheet and numericals page was recomputed by a script; values match to the decimals shown.']
];
EX.predicted={
 1:[['B',8,'Explain the core elements of a data centre and the key requirements of storage systems.','Asked in some form in 4 of 5 papers.','data-center'],['B',8,'Explain the read and write operations with cache in an intelligent storage system.','Nov 2025 Q21b; ISS is the main technical item.','iss'],['B',8,'Explain RAID levels with write penalty and recommend levels for a scenario.','Nov 2024 Q21a, many MCQs.','raid'],['C',15,'Hospital/college data-centre case: core elements, challenges, storage architecture.','Part C in Nov 2025, May 2026, May 2025.','case-studies']],
 2:[['B',8,'Relate the components of FC in an iSCSI environment / IP SAN overview.','May 2026 and Jul 2025 — twice.','fc-components'],['B',8,'Compare FC-AL and FC-SW, or build FC connectivity for a hospital.','Nov 2025 Q22a, May 2025 Q22a.','fc-connectivity'],['B',8,'NAS vs general server / NAS vs SAN with benefits.','Nov 2025 Q22b, Nov 2024 Q22a.','nas'],['C',15,'Unified storage / object storage for a college office.','May 2026 Q27, May 2025 Q22b.','object-cas']],
 3:[['B',8,'Backup granularity with restore sets (incremental vs cumulative).','Asked in 4 of 5 papers.','backup-granularity'],['B',8,'BIA tasks / failure analysis vs BIA.','Nov 2025, May 2026.','failure-bia'],['B',8,'IA numerical with MTBF, MTTR and nines.','Nov 2025 Q23a, Jul 2025 Q23a.','bc-ia'],['B',8,'FRE/FRCP and ESI admissibility.','Nov 2024 Q23a; legal topics are new in 2021.','fre'],['C',15,'Backup and restore plan for a virtual environment with sensitive data.','Nov 2024 Q26, Jul 2025 Q27.','backup-virtual']],
 4:[['B',8,'Risk triad and its elements.','Nov 2025 Q24a, Jul 2025 Q24a.','risk-triad'],['B',8,'Storage security domains with controls (application access / safe home).','Nov 2025, May 2025, Jul 2025.','security-domains'],['B',8,'Monitoring parameters + SSH access / ISF in Google Cloud.','May 2026 both options, May 2025 Part C.','monitoring-tools'],['B',8,'Forensically sound acquisition and proving integrity.','Nov 2024 Q24a; not asked since.','forensic-acquisition']],
 5:[['B',8,'Deployment model for a scenario (hybrid) / deployment models and remote storage.','Nov 2025 and May 2026.','deployment-models'],['B',8,'Logical network perimeter between consumer and provider.','Nov 2025, May 2026, Nov 2024 MCQs.','lnp'],['B',8,'Cloud usage monitor agents / cloud vs physical monitoring.','Jul 2025, May 2025.','usage-monitor'],['B',8,'Compare OpenStack, Eucalyptus, OpenNebula.','Nov 2024, Jul 2025.','open-source'],['B',8,'Cloud storage gateways: role, pros and cons.','Nov 2024; the unit is called "Cloud Storage".','gateways']]
};
EX.mustDo=[
 ['Hospital data-centre case (Part C)','case-studies','3 of 5 papers'],
 ['Backup granularity + restore sets','backup-granularity','Nov 25 C, May 25, Nov 24'],
 ['IA numerical (MTBF, MTTR, nines)','bc-ia','Nov 25, Jul 25 + MCQ'],
 ['ISS cache read/write','iss','Nov 25'],
 ['FC components ↔ iSCSI','fc-components','May 26, Jul 25'],
 ['Risk triad','risk-triad','Nov 25, Jul 25'],
 ['Storage security domains','security-domains','Nov 25, May 25, Jul 25'],
 ['Deployment models (hybrid scenario)','deployment-models','Nov 25, May 26'],
 ['Logical network perimeter','lnp','Nov 25, May 26'],
 ['Open-source cloud tools','open-source','Nov 24, Jul 25']
];
})();
