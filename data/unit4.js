/* Unit 4 — Storage Security, Recovery and Acquisition */
const GAP4='<p class="saved"><b>Note:</b> this 2021 syllabus topic is not in your unit slides (they are the older 18CSE360T deck). Written from the syllabus textbook (Matthews, <i>Electronically Stored Information</i>).</p>';
ISM.units.push({
n:4, short:'Security & acquisition', color:'var(--u4)',
title:'Storage Security, Recovery and Acquisition',
blurb:'Handling data as legal evidence (applications as the user interface, hidden and privileged data, proving integrity, forensic acquisition), securing and organising data, safe storage, the information security framework, risk triad, storage security domains, and monitoring/managing a secure storage environment.',
big:{
 line:'Unit 4 has 12 syllabus phrases but only three ideas: <b>find and collect data so a court trusts it</b>, <b>protect data from attackers</b>, and <b>run storage safely day to day</b>. Security questions in your papers come almost entirely from the second idea (framework → risk triad → domains).',
 groups:[
  {name:'Data as evidence: find it, collect it, prove it', idea:'Data is only readable through its application; some of it is hidden, privileged or hard to reach; you must collect it without changing it (forensic acquisition) and prove who owns it and that it is intact (hashes, chain of custody).', topics:['app-ui','hidden-data','privileged-data','ownership-integrity','forensic-acquisition']},
  {name:'Protecting data: the security model', idea:'Goals first (framework: CIA + accountability via AAA), then what threatens them (risk triad: assets, threats, vulnerabilities), then where to put controls (three security domains). Access control is the control used in every domain.', topics:['isf','risk-triad','security-domains','securing-access']},
  {name:'Running storage safely', idea:'Organise files so they can be found and governed, store media safely for the long term, and monitor/manage the environment (parameters, allocation, cloud instance access with SSH, RSA and VMware tools).', topics:['org-file-mgmt','safe-storage','monitoring-tools']}
 ],
 overlaps:[
  {ids:['isf','risk-triad','security-domains'], note:'These three are asked separately but are one chain. <b>Framework</b> = what we protect for (Confidentiality, Integrity, Availability, Accountability). <b>Risk triad</b> = why we need protection (assets × threats × vulnerabilities). <b>Domains</b> = where we apply controls (application access, management access, backup/replication/archive).'},
  {ids:['securing-access','security-domains'], note:'Access control (authentication, authorisation, RBAC, zoning, LUN masking) is the main control inside <b>each</b> domain. Write it once in detail, then point to it.'},
  {ids:['ownership-integrity','forensic-acquisition'], note:'Both use <b>hashing and chain of custody</b>. Acquisition is the <i>collection</i> step; proving integrity is what you <i>show</i> later in court.'},
  {ids:['hidden-data','privileged-data'], note:'Hidden data is about <b>where data is</b> (metadata, deleted space, embedded comments); privileged/sensitive data is about <b>who may see it</b> (lawyer–client, personal data). A hidden comment can also be privileged.'},
  {ids:['safe-storage','org-file-mgmt'], note:'Organisation = finding and governing files; safe storage = keeping the media and copies safe over time. Both overlap with Unit 3 backup and archive.'},
  {ids:['monitoring-tools','isf'], note:'"ISF in Google Cloud" and "ISF for monitoring parameters" (May 2025 C, May 2026 B) mix the framework with monitoring: map C, I, A, Accountability to monitoring of security, capacity, performance and accessibility.'}
 ]},
map: D.tree('Unit 4 — Security, recovery, acquisition',[
  {t:'Evidence',leaves:['Apps as interface','Hidden data','Privileged / sensitive','Ownership & integrity','Forensic acquisition']},
  {t:'Security model',leaves:['ISF: CIA + A, AAA','Risk triad','3 security domains','Access control']},
  {t:'Operations',leaves:['File organisation','Safe storage','Monitoring & mgmt','SSH, RSA, VMware']}
]),
topics:[
/* ------------------------------------------------------------------ */
{id:'app-ui', title:'Applications as a Vital User Interface',
 sum:'Why stored data is only meaningful through the application that created it: native formats, database views, metadata display, legacy applications and producing data in a usable form.',
 syl:'Applications as a Vital User Interface',
 imp:'L', why:'Not asked yet; background for the legal/forensic topics. Short-note level.',
 L:{
  simple:'Most stored data is not readable on its own — a database file, a CAD file or an app\'s private data needs the <b>application</b> that created it to turn bytes into something a human understands. So when data must be reviewed, preserved or produced in court, you often need the application too, not just the files.',
  terms:[['Native format','The file format the creating application uses (.docx, .pst, .dwg).'],['Structured data in databases','Records only make sense through the app\'s screens or reports that join tables together.'],['Legacy application','An old program no longer supported; its data may become unreadable if it is retired.']],
  analogy:'A Room database file (<code>app.db</code>) pulled off a phone is just tables of IDs. The <b>app\'s screens</b> are what turn "user_id 42, item_id 7" into "Avik ordered a pizza". If the app is uninstalled and its schema lost, the data is almost meaningless.',
  keys:[
   '<b>The application is the interface</b> through which users create, see and change data; it decides what is shown and what stays hidden (metadata, history).',
   '<b>Databases:</b> what a user sees is a view or report built from many tables; producing "the data" may mean exporting reports or providing the database plus the application.',
   '<b>Native vs converted:</b> converting to PDF/TIFF loses formulas, metadata and history; native production keeps them but needs the app to view.',
   '<b>Legacy systems:</b> retiring an application without a plan can make its data inaccessible (and possibly spoliation if a legal hold applies). Keep a viewer, an emulator, or migrate data to a readable format.',
   '<b>Storage implication:</b> retention plans must cover the data <i>and</i> the means to read it (software licences, schemas, documentation).'
  ],
  more:GAP4, formula:[],
  mn:'<b>"No app, no meaning"</b> — data + app = information.',
  two:'Applications are the vital user interface to stored data: they turn raw bytes into meaningful information and control what users see. Database records, native files and metadata often cannot be interpreted without the creating application, so preservation and production of ESI must consider the application, native format and legacy systems, not just the files.',
  long:[['Why apps matter','bytes → information'],['Databases and reports','views, joins'],['Native vs converted formats','what is lost'],['Legacy applications','risk, solutions'],['Storage implications','retain app + schema + data']],
  mistakes:[['"Copying the files is enough"','Without the application or schema, data may be unreadable.']],
  check:[['Why might a court need the application, not just the files?','To view the data meaningfully (database views, native formats, metadata).'],['Risk of retiring a legacy app?','Its data becomes unreadable; possible spoliation under a hold.']]
 },
 dg:[{svg:D.flow(['Raw bytes on disk','Application (schema, logic, screens)','Meaningful information for users / court'],{cols:3,bw:200,bh:62}),cap:'Applications turn stored bytes into information'}],
 qs:[{q:'Write a note on applications as a vital user interface to stored information.', m:'4–8 marks', a:'<p>Use the five long-answer headings.</p>'}]},

/* ------------------------------------------------------------------ */
{id:'hidden-data', title:'Hidden or Restricted-Access Data',
 sum:'Data users don\'t normally see: metadata, embedded data, deleted and residual data, temporary files, encrypted data and access-restricted systems.',
 syl:'Hidden or Restricted Access Data',
 imp:'L', why:'Not asked yet; supports forensic acquisition answers.',
 L:{
  simple:'A lot of stored data is invisible in normal use: <b>metadata</b> (author, dates), <b>embedded</b> content (track changes, hidden rows, comments), <b>deleted</b> files still on the disk, temporary and cache files, and data locked behind passwords, encryption or restricted systems. It can matter a lot in investigations.',
  terms:[['Slack space','Unused space at the end of a disk cluster that may hold leftovers of old files.'],['Unallocated space','Disk area marked free; deleted files often remain there until overwritten.'],['Embedded data','Content inside a file that is not shown by default: comments, track changes, hidden sheets, formulas.'],['System metadata','Data the file system keeps: created/modified/accessed times, size, owner.']],
  analogy:'Deleting a photo on Android first moves it to "Recently deleted" (still there 30 days) — and even after that the flash cells may still hold it until overwritten. A photo\'s <b>EXIF metadata</b> (GPS location, phone model) is hidden data most people never look at.',
  keys:[
   '<b>Metadata:</b> system metadata (file system dates, size, path) and application metadata (author, revisions, EXIF GPS).',
   '<b>Embedded data:</b> track changes, comments, hidden rows/columns/sheets, speaker notes, formulas, linked files.',
   '<b>Deleted and residual data:</b> deleted files in unallocated space, slack space, file fragments, old versions, shadow copies, recycle bins.',
   '<b>Temporary and system data:</b> temp files, swap/page file, browser cache, logs, thumbnails.',
   '<b>Restricted access:</b> encrypted or password-protected files, data in access-controlled systems or another person\'s account, data held by third parties or in other countries.',
   '<b>Handling:</b> collect forensically (bit-stream image captures deleted and slack data), preserve metadata, document passwords/keys legally obtained, and review hidden content before producing documents (to avoid leaking privileged comments).'
  ],
  more:GAP4, formula:[],
  mn:'Hidden data <b>"M-E-D-T-R"</b> = "<b>M</b>y <b>E</b>x <b>D</b>eleted <b>T</b>hose <b>R</b>ecords" — <b>M</b>etadata, <b>E</b>mbedded, <b>D</b>eleted/residual, <b>T</b>emp/system, <b>R</b>estricted.',
  two:'Hidden or restricted-access data is information not visible in normal use: system and application metadata, embedded content (comments, track changes, hidden cells), deleted and residual data in unallocated or slack space, temporary/system files, and data protected by encryption, passwords or restricted systems. It must be preserved and handled forensically because it can be decisive evidence.',
  long:[['Definition','why hidden data matters'],['Types','metadata, embedded, deleted/residual, temp/system, restricted'],['Where it lives','slack, unallocated space, swap, caches'],['How to handle','forensic imaging, preserve metadata, privilege review'],['Example','a contract file whose track-changes reveal an earlier price']],
  mistakes:[['"Deleted means gone"','Deleted data often remains until overwritten.'],['Producing documents without checking hidden comments','May leak privileged or sensitive content.']],
  check:[['Where do deleted files usually remain?','In unallocated space (and fragments in slack space) until overwritten.'],['Give two examples of embedded data.','Track changes, comments, hidden sheets, formulas.']]
 },
 dg:[{svg:D.hub('Hidden / restricted data',['Metadata (system, app)','Embedded (comments, track changes)','Deleted / unallocated','Slack space','Temp, swap, cache','Encrypted / password','Restricted systems, 3rd parties']),cap:'Where hidden data lives'}],
 qs:[{q:'What is hidden or restricted-access data? Give its types and how it should be handled.', m:'8 marks', a:'<p>Use the long-answer headings with the hub diagram.</p>'}]},

/* ------------------------------------------------------------------ */
{id:'privileged-data', title:'Privileged, Sensitive and Inaccessible Data Management',
 sum:'Attorney–client privilege and work product, privilege logs and clawback; sensitive data (PII, health, trade secrets) and how to protect it; inaccessible data (backup tapes, legacy systems) and cost-shifting.',
 syl:'Privileged, Sensitive, and Inaccessible Data Management',
 imp:'L', why:'Not asked yet as a long question; linked to FRCP 26(b)(2)(B) and FRE 502.',
 L:{
  simple:'Three special kinds of data need extra care. <b>Privileged</b> data (talks with lawyers) may be withheld from the other side. <b>Sensitive</b> data (personal, health, financial, trade secrets) must be protected even when shared. <b>Inaccessible</b> data (old backup tapes, retired systems) may be too costly to search, so courts weigh cost against value.',
  terms:[['Attorney–client privilege','Confidential communications between a client and lawyer for legal advice are protected from disclosure.'],['Work product','Material prepared by or for lawyers in anticipation of litigation.'],['Privilege log','A list of withheld documents with reasons, given to the other side.'],['Clawback','Agreement/rule allowing return of privileged material produced by mistake (FRCP 26(b)(5)(B), FRE 502).'],['PII / PHI','Personally Identifiable Information / Protected Health Information.']],
  analogy:'Like an Android app\'s <b>permissions</b>: contacts and location are sensitive — you only share them with a clear reason and protection. Privileged data is like a private chat with your lawyer that the other side never gets to read.',
  keys:[
   '<b>Privileged data:</b> identify with keyword/review; withhold and list in a privilege log; protect with clawback/quick-peek agreements; FRE 502 limits waiver for inadvertent disclosure if reasonable steps were taken.',
   '<b>Sensitive data:</b> PII, PHI, financial records, trade secrets, employee records; protect with access control, encryption, redaction, protective orders, data minimisation; comply with privacy laws (HIPAA, GDPR, India\'s DPDP Act).',
   '<b>Inaccessible data:</b> backup tapes, legacy/obsolete formats, fragmented or deleted data, disaster-recovery copies; FRCP 26(b)(2)(B) — need not be produced unless the court orders it for good cause; court may shift cost to the requesting party (Zubulake factors: specificity, availability elsewhere, total cost vs amount in controversy, resources, importance).',
   '<b>Storage-management role:</b> classify data, tag sensitive/privileged sources, keep data maps of backups and legacy systems, and avoid keeping data "just in case" (it becomes discoverable).'
  ],
  more:GAP4, formula:[],
  mn:'<b>"P-S-I" = "Protect, Shield, Inspect-the-cost"</b>: <b>P</b>rivileged → withhold + log; <b>S</b>ensitive → shield (encrypt, redact); <b>I</b>naccessible → weigh cost vs value.',
  two:'Privileged data (attorney–client communications and work product) can be withheld but must be logged, with clawback protection for mistaken disclosure. Sensitive data (PII, health, financial, trade secrets) must be protected by access control, encryption, redaction and protective orders. Inaccessible data such as backup tapes or legacy systems need not be produced unless ordered, and courts may shift the cost of retrieving it.',
  long:[['Privileged data','privilege, work product, log, clawback, FRE 502'],['Sensitive data','types, controls, laws'],['Inaccessible data','examples, Rule 26(b)(2)(B), cost-shifting factors'],['Management practices','classification, data maps, retention'],['Conclusion','balance disclosure duty with protection']],
  mistakes:[['"Privileged data can just be deleted"','It must be preserved and logged, not destroyed.'],['"Inaccessible = never produced"','Courts can still order it for good cause, often with cost-shifting.']],
  check:[['What document lists withheld privileged items?','A privilege log.'],['Example of not-reasonably-accessible ESI?','Old backup tapes or data on a retired legacy system.']]
 },
 dg:[{svg:D.tree('Special data categories',[{t:'Privileged',leaves:['Lawyer–client talk','Work product','Withhold + log','Clawback (502)']},{t:'Sensitive',leaves:['PII, PHI','Trade secrets','Encrypt, redact','Protective order']},{t:'Inaccessible',leaves:['Backup tapes','Legacy systems','26(b)(2)(B)','Cost-shifting']}]),cap:'Privileged, sensitive and inaccessible data'}],
 qs:[{q:'Explain privileged, sensitive and inaccessible data management.', m:'8 marks', a:'<p>Use the tree diagram and five headings.</p>'}]},

/* ------------------------------------------------------------------ */
{id:'ownership-integrity', title:'Proving Ownership and Integrity',
 sum:'How to show who created/owns data and that it has not been changed: hash values, digital signatures, timestamps, metadata, audit trails, WORM storage and chain of custody.',
 syl:'Proving Ownership and Integrity',
 imp:'M', why:'Nov 2024 MCQ (critical aspect of proving ownership and integrity = cryptographic hash functions); used inside the forensic acquisition answer.',
 L:{
  simple:'<b>Integrity</b> means the data is exactly as it was — not altered. <b>Ownership</b> means we can show who created or holds it. The main tool is a <b>cryptographic hash</b>: a short fingerprint of the data. If even one bit changes, the hash changes. Digital signatures, audit logs and chain-of-custody records complete the proof.',
  terms:[['Cryptographic hash','A one-way function (SHA-256, older MD5/SHA-1) mapping data to a fixed-size fingerprint.'],['Digital signature','The hash of a document encrypted with the signer\'s private key; anyone with the public key can verify who signed it and that it is unchanged.'],['Audit trail','A log of who accessed or changed data and when.'],['WORM','Write Once Read Many storage — data cannot be modified after writing.'],['Chain of custody','Documented history of who handled evidence, when, why and how.']],
  analogy:'Android <b>APK signing</b>: the app is hashed and signed with your private key. The Play Store and phones verify the signature — proving the update comes from <i>you</i> (ownership) and was not tampered with (integrity).',
  keys:[
   '<b>Hash values:</b> compute at collection and again later; equal hashes prove the copy is identical. Prefer SHA-256 (MD5/SHA-1 have known collisions).',
   '<b>Digital signatures and PKI:</b> prove origin (ownership/authorship) and integrity; certificates tie public keys to identities.',
   '<b>Trusted timestamps:</b> prove the data existed at a certain time.',
   '<b>Metadata and audit trails:</b> author, creation/modification dates, access logs, version history; protect logs from tampering.',
   '<b>WORM / CAS storage:</b> retention-locked storage prevents modification (content address = hash).',
   '<b>Chain of custody:</b> each transfer of evidence recorded (who, when, where, why, hash at each step).',
   '<b>Ownership evidence:</b> account/system records, employment and contract terms, licence records, access control lists.'
  ],
  more:GAP4,
  formula:[{f:'Integrity check: Hash(original) = Hash(copy) ⇒ identical',sym:[['Hash','SHA-256 gives a 256-bit (64-hex-character) value']],ex:'Image hashed at acquisition: <code>9f2c…a1</code>. Re-hashed before trial: <code>9f2c…a1</code> → unchanged. If one byte were edited the new hash would look completely different (avalanche effect).'}],
  mn:'<b>"Hash, Sign, Stamp, Log, Lock, Chain"</b> — six ways to prove ownership and integrity.',
  two:'Ownership and integrity of stored data are proved using cryptographic hash values (equal hashes show data is unchanged), digital signatures (prove origin and integrity), trusted timestamps, metadata and audit trails, WORM/CAS storage that prevents modification, and a documented chain of custody.',
  long:[['Definitions','ownership vs integrity'],['Hashing','how it works, algorithms, verification'],['Signatures, timestamps','PKI basics'],['Logs, metadata, WORM','supporting evidence'],['Chain of custody','form fields']],
  mistakes:[['"Encryption proves integrity"','Encryption hides content; hashing/signatures prove integrity.'],['Using MD5 alone for new work','MD5 has collisions; use SHA-256.']],
  check:[['Critical aspect of proving data ownership and integrity?','Utilising cryptographic hash functions (Nov 2024 MCQ).'],['What does a digital signature prove?','Who signed (origin) and that the data is unchanged.']]
 },
 dg:[{svg:D.flow(['Original data','SHA-256 → hash H1 (recorded)','Copy stored / transferred (chain of custody)','Re-hash copy → H2','H1 = H2 ⇒ integrity proved'],{cols:5,bw:130,bh:66,size:12}),cap:'Proving integrity with hashes'}],
 qs:[{q:'How can ownership and integrity of stored data be proved?', m:'8 marks', a:'<p>Hashes (with worked check), digital signatures, timestamps, metadata and audit trails, WORM/CAS, chain of custody.</p>'}]},

/* ------------------------------------------------------------------ */
{id:'forensic-acquisition', title:'Legal and Forensically Sound Acquisition',
 sum:'Collecting digital evidence so it stays admissible: legal authority, write blockers, bit-stream imaging, hash verification, documentation and chain of custody, live vs dead acquisition, cloud acquisition.',
 syl:'Legal and Forensically Sound Acquisition',
 imp:'M', why:'Nov 2024 Q24a (how forensically sound acquisition ensures integrity and admissibility).',
 L:{
  simple:'<b>Acquisition</b> is copying data from a device for investigation. <b>Forensically sound</b> means the copy is complete and exact, the original is not changed, and every step is documented — so a court will trust it. <b>Legal</b> means you had the right to take it (warrant, consent, policy).',
  terms:[['Write blocker','Hardware/software that lets you read a drive but blocks any write to it.'],['Bit-stream (forensic) image','A sector-by-sector copy of a whole drive, including deleted and slack space (E01, dd formats).'],['Live acquisition','Capturing data from a running system (RAM, open sessions, cloud) — needed when power-off would lose data.'],['Dead acquisition','Imaging a powered-off drive.']],
  analogy:'Like taking a <b>full emulator snapshot plus a SHA-256 of the image</b> before debugging a production bug, and only debugging on a copy — the original state is preserved and you can prove your copy matches it.',
  keys:[
   '<b>Legal basis:</b> warrant, subpoena/court order, consent, or company policy; respect privacy and jurisdiction; stay within scope.',
   '<b>Identify and preserve:</b> identify sources (PCs, servers, phones, cloud, backups); isolate devices; photograph the scene; apply legal hold.',
   '<b>Acquire without altering:</b> use a write blocker; make a bit-stream image with validated tools (FTK Imager, dd, EnCase); for running systems capture volatile data first (order of volatility: RAM → network → disk).',
   '<b>Verify:</b> hash the source and the image (SHA-256/MD5); they must match; record both.',
   '<b>Document:</b> chain-of-custody form, notes of every action, tools and versions, dates/times, who handled it; seal and label evidence.',
   '<b>Analyse copies only:</b> make working copies; the master image is stored securely.',
   '<b>Why it ensures admissibility:</b> meets FRE authentication (901/902(14) hash-certified copies), shows no alteration, is repeatable by the other side\'s expert, and defeats spoliation claims.',
   '<b>Cloud/remote acquisition:</b> use provider APIs/export tools, preserve logs, hash exports, document the provider\'s process.'
  ],
  more:GAP4, formula:[],
  mn:'<b>"L-I-W-I-H-D"</b> → "<b>L</b>aw, <b>I</b>dentify, <b>W</b>rite-block, <b>I</b>mage, <b>H</b>ash, <b>D</b>ocument" — "<b>L</b>et <b>I</b>nvestigators <b>W</b>ork <b>I</b>n <b>H</b>onest <b>D</b>etail".',
  two:'Legal and forensically sound acquisition collects digital evidence with proper legal authority and without altering the original: devices are identified and preserved, write blockers are used, a bit-stream image is made with validated tools, source and image are hashed and matched, and every step is documented in a chain of custody. This keeps the evidence authentic, repeatable and admissible.',
  long:[['Definition','legal + forensically sound'],['Steps','legal authority → identify/preserve → write-block → image → hash/verify → document → analyse copies — flow diagram'],['Live vs dead acquisition','order of volatility'],['How it ensures integrity and admissibility','FRE 901/902, repeatability, chain of custody, avoids spoliation'],['Cloud/mobile challenges','APIs, encryption, jurisdiction']],
  mistakes:[['Booting the suspect machine to "look around"','This changes timestamps and data; always image first via write blocker.'],['Copying files with Explorer','A normal copy misses deleted/slack data and alters metadata; use a bit-stream image.']],
  check:[['Why use a write blocker?','To read the drive without any change to it.'],['What proves the image equals the original?','Matching hash values.'],['What is captured first in live acquisition?','The most volatile data, e.g. RAM.']]
 },
 dg:[{svg:D.flow(['Legal authority (warrant / consent)','Identify & isolate sources','Write blocker','Bit-stream image (E01 / dd)','Hash source + image, match','Chain of custody + notes','Analyse working copy only'],{cols:4,bw:150,bh:62,size:12}),cap:'Forensically sound acquisition'}],
 qs:[{q:'Analyse how legal and forensically sound acquisition practices ensure the integrity and admissibility of digital evidence.', m:'8 marks', a:'<p>See the <a href="solved.html?u=4">Unit 4 solved page</a> (Nov 2024 Q24a).</p>'}]},

/* ------------------------------------------------------------------ */
{id:'isf', title:'Information Security Framework',
 sum:'Goals of storage security: confidentiality, integrity, availability and accountability; implemented through authentication, authorisation and auditing (AAA).',
 syl:'Information Security Framework',
 imp:'H', why:'May 2026 Q24b (ISF in Google Cloud networks), May 2025 Part C Q27 (ISF for monitoring parameters in Google Cloud), Nov 2025 MCQ (scalability is not an ISF goal).',
 L:{
  simple:'Storage security starts with a <b>framework</b> — a set of goals. The four goals are: <b>Confidentiality</b> (only the right people can read data), <b>Integrity</b> (data is not changed wrongly), <b>Availability</b> (data is there when needed) and <b>Accountability</b> (every action can be traced to who did it). They are achieved with <b>AAA</b>: Authentication, Authorisation, Auditing.',
  terms:[['Confidentiality','Keeping information secret from unauthorised users (encryption, access control).'],['Integrity','Preventing unauthorised modification (hashes, checksums, access rules).'],['Availability','Authorised users get reliable, timely access (redundancy, DoS protection).'],['Accountability','Recording who did what so actions can be traced (logs, auditing).'],['AAA','Authentication (who are you), Authorisation (what can you do), Auditing (what did you do).']],
  analogy:'Your banking app: <b>confidentiality</b> = nobody else sees your balance; <b>integrity</b> = nobody can change the amount you sent; <b>availability</b> = the app works at 2 a.m. when you need it; <b>accountability</b> = every transaction has a log with your login. Fingerprint login = authentication; "can\'t transfer above ₹1 lakh" = authorisation; transaction history = auditing.',
  keys:[
   '<b>Storage security</b> = applying security principles to storage networking (storage + network). Focus: secured access to information.',
   '<b>Four goals (framework):</b> confidentiality, integrity, availability, accountability.',
   '<b>Achieved through AAA:</b> <b>authentication</b> (prove identity: passwords, Kerberos, CHAP, certificates, MFA), <b>authorisation</b> (grant rights: ACLs, RBAC, LUN masking, zoning), <b>auditing</b> (log and review activity to detect and prove events).',
   '<b>Controls by goal:</b> C → encryption at rest/in transit, access control; I → hashes, checksums, RAID/parity, WORM; A → redundancy, backup, replication, DoS protection; Accountability → logs, audit trails, SIEM.',
   '<b>Applied to a cloud network (e.g. Google Cloud):</b> IAM roles (authorisation), Google accounts/MFA/service accounts (authentication), Cloud Audit Logs (auditing), default encryption + Cloud KMS (confidentiality), VPC firewalls and private networks, multi-zone storage (availability), object versioning/retention (integrity).',
   '<b>Monitoring link:</b> security monitoring (failed logins, policy changes), capacity, performance and accessibility monitoring support the A and Accountability goals.'
  ],
  formula:[],
  mn:'Goals <b>"CIA + A"</b> (the spy agency plus Accountability). Methods <b>"AAA" = "Who are you? What can you do? What did you do?"</b>.',
  two:'The information security framework defines the goals of storage security: confidentiality, integrity, availability and accountability. These are achieved through authentication (verifying identity), authorisation (granting the right privileges) and auditing (recording and reviewing actions), supported by controls such as encryption, access control, redundancy and logging.',
  long:[['Storage security definition','principles applied to storage + network'],['Four goals','C, I, A, Accountability with a control each'],['AAA','authentication, authorisation, auditing with examples'],['Diagram','framework pyramid/hub'],['Apply to the scenario','e.g. Google Cloud: IAM, MFA, Audit Logs, KMS, VPC, multi-zone'],['Conclusion','layered defence']],
  mistakes:[['Listing scalability as a security goal','Not a goal of the ISF (Nov 2025 MCQ).'],['Confusing authentication and authorisation','Authentication = who you are; authorisation = what you may do.']],
  check:[['Which is NOT an ISF goal: confidentiality, accountability, scalability, integrity?','Scalability.'],['Which A in AAA keeps logs of activity?','Auditing.'],['A data modification attack threatens which goal?','Integrity (Nov 2025 MCQ).']]
 },
 dg:[{svg:D.layers([['Confidentiality','Integrity','Availability','Accountability'],['Encryption, access control','Hashes, checksums, WORM','Redundancy, backup, DoS defence','Logs, audit trails'],'Implemented through AAA: Authentication · Authorisation · Auditing'],{W:660,lh:46}),cap:'Information security framework'}],
 qs:[
  {q:'Discuss in brief the Information Security Framework in Google Cloud networks.', m:'8 marks', a:'<p>See the <a href="solved.html?u=4">Unit 4 solved page</a> (May 2026 Q24b).</p>'},
  {q:'Explain the Information Security Framework for various monitoring parameters in Google Cloud networks.', m:'15 marks', a:'<p>See the <a href="solved.html?u=4">Unit 4 solved page</a> (May 2025 Q27).</p>'}
 ]},

/* ------------------------------------------------------------------ */
{id:'risk-triad', title:'Risk Triad: Assets, Threats and Vulnerabilities',
 sum:'Risk comes from assets, threats and vulnerabilities; passive vs active attacks; attack surface, attack vector and work factor; preventive, detective and corrective controls.',
 syl:'Risk Triad',
 imp:'H', why:'Asked twice as a full 8-marker: Nov 2025 Q24a and Jul 2025 Q24a. Also Jun 2025 (2018) on real incidents.',
 L:{
  simple:'Security risk exists when three things meet: something valuable (<b>asset</b>), someone or something that can harm it (<b>threat</b>), and a weakness they can use (<b>vulnerability</b>). This is the <b>risk triad</b>. Security work is about protecting assets by reducing vulnerabilities and blocking threats with controls.',
  terms:[['Asset','Anything valuable to the organisation: information, hardware, software, network, people, reputation.'],['Threat','A potential attack or event that can harm an asset (attacker, malware, insider, disaster).'],['Vulnerability','A weakness that a threat can exploit (unpatched software, open port, weak password).'],['Attack surface','All the points through which an attacker could get in.'],['Attack vector','The path/steps an attacker uses to carry out an attack.'],['Work factor','The time and effort needed to exploit a vulnerability.']],
  analogy:'Your app\'s <b>Firebase database</b> (asset) left with "read: true, write: true" rules (vulnerability) is found by a bot scanning for open databases (threat). All three together = a data breach. Fixing the rules removes the vulnerability; the asset and threat still exist, but the risk drops.',
  keys:[
   '<b>Risk = f(assets, threats, vulnerabilities).</b> Risk management: identify assets → assess threats → find vulnerabilities → apply controls → monitor.',
   '<b>Assets:</b> information (most important), plus infrastructure — hosts, network, storage — and their configuration. Protecting assets must cost less than the asset\'s value and make attacks hard and costly.',
   '<b>Threats — passive vs active:</b> <b>passive</b> = unauthorised read/eavesdrop (attacks confidentiality); <b>active</b> = modification (integrity), denial of service (availability), repudiation (accountability — denying an action happened).',
   '<b>Vulnerabilities — three factors:</b> <b>attack surface</b> (open ports, interfaces, services), <b>attack vector</b> (route of attack), <b>work factor</b> (effort needed). Reduce surface, close vectors, raise work factor.',
   '<b>Controls:</b> <b>preventive</b> (stop attacks: access control, encryption), <b>detective</b> (find attacks: IDS, audit logs, monitoring), <b>corrective</b> (limit damage and recover: backups, patching, incident response). Controls can be technical, administrative or physical.',
   '<b>Defence in depth:</b> several layers of controls so one failure doesn\'t expose the asset.'
  ],
  more:`<table><tr><th>Triad element</th><th>Storage example</th><th>Control</th></tr>
<tr><td>Asset</td><td>Patient records on a SAN</td><td>Classify, value, back up</td></tr>
<tr><td>Threat</td><td>Ransomware via admin laptop; insider</td><td>Detective monitoring, MFA</td></tr>
<tr><td>Vulnerability</td><td>Default switch password, flat network, unpatched NAS</td><td>Patch, change defaults, segment, zoning</td></tr></table>`,
  formula:[{f:'Risk ≈ Threat likelihood × Vulnerability × Asset value (impact)',sym:[],ex:'If any one factor is zero (no valuable asset, no threat, or no weakness), the risk is negligible — which is why removing vulnerabilities is so effective.'}],
  mn:'<b>"A-T-V" = "A Thief Visits"</b>: <b>A</b>sset (what he wants), <b>T</b>hreat (the thief), <b>V</b>ulnerability (the open window). Vulnerability factors <b>"S-V-W" = "Surface, Vector, Work factor"</b>. Controls <b>"P-D-C" = "Prevent, Detect, Correct"</b>.',
  two:'The risk triad describes security risk as the combination of assets (valuable information and infrastructure), threats (potential attacks — passive like eavesdropping, active like modification, denial of service and repudiation) and vulnerabilities (weaknesses measured by attack surface, attack vector and work factor). Risk is reduced with preventive, detective and corrective controls.',
  long:[['Definition','risk = assets + threats + vulnerabilities; triangle diagram'],['Assets','what and why; cost of protection < value'],['Threats','passive vs active with CIA goal attacked'],['Vulnerabilities','attack surface, vector, work factor'],['Controls','preventive, detective, corrective + defence in depth'],['Example/incident','e.g. ransomware or a misconfigured cloud bucket']],
  mistakes:[['Mixing threat and vulnerability','Threat = the attacker/event; vulnerability = the weakness it uses.'],['Only listing the three words','Each element needs explanation and a storage example.']],
  check:[['Name the three elements of the risk triad.','Assets, threats, vulnerabilities.'],['Which attack threatens accountability?','Repudiation.'],['What is work factor?','The effort/time needed to exploit a vulnerability.']]
 },
 dg:[{svg:D.svg(560,280,`
  <polygon points="280,30 500,240 60,240" fill="var(--dg-a1)" stroke="var(--dg-stroke)" stroke-width="2"/>
  ${D.txt(280,165,'RISK',{bold:true,size:22,color:'var(--bad)'})}
  ${D.box(205,8,150,40,'Assets',{fill:3,bold:true})}${D.box(10,225,150,44,'Threats (passive / active)',{fill:4,bold:true,size:12})}${D.box(400,225,150,44,'Vulnerabilities (surface, vector, work factor)',{fill:2,bold:true,size:11.5})}
  ${D.txt(280,205,'Controls: Prevent · Detect · Correct',{size:12,color:'var(--muted)',max:40})}`,'risk triad'),cap:'The risk triad'}],
 qs:[
  {q:'What is the risk triad? List its three elements and discuss each.', m:'8 marks', a:'<p>See the <a href="solved.html?u=4">Unit 4 solved page</a> (Nov 2025 Q24a).</p>'},
  {q:'Identify the factors of the risk triad and its elements in the perspective of storage security.', m:'8 marks', a:'<p>Same answer as above, with storage examples in each element (array, SAN switch, management console, backup tapes) and controls mapped to storage (zoning, LUN masking, encryption, monitoring).</p>'}
 ]},

/* ------------------------------------------------------------------ */
{id:'security-domains', title:'Storage Security Domains and Their Controls',
 sum:'The three access paths to storage — application access, management access, backup/replication/archive — their threats and controls; SAN security mechanisms (zoning, LUN masking, port binding, lockdown, VSANs).',
 syl:'Storage Security Domains',
 imp:'H', why:'Nov 2025 Q24b (application access domain with controls), May 2025 Q24b (security domains in a safe-home app), Jul 2025 Q24b (safe storage security domain); Nov 2025 MCQs (RBAC, port binding).',
 L:{
  simple:'To protect storage, first list every way someone can reach it. There are three <b>security domains</b>: <b>application access</b> (users/apps reading and writing data through hosts), <b>management access</b> (administrators configuring arrays and switches), and <b>backup, replication and archive (BURA)</b> (copies of data travelling to other places). Each has its own threats and controls.',
  terms:[['Spoofing','Pretending to be another user or host to gain access.'],['Elevation of privilege','Gaining more rights than you were given.'],['LUN masking','Array setting that lets only listed hosts see a LUN.'],['Port binding','Limits which devices (by WWN) can attach to a particular switch port.'],['Port lockdown / lockout','Restrict a port to a type (e.g. only F_Port) / disable a port after repeated failed logins.'],['VSAN','Virtual SAN — logically separate fabrics on the same physical switches.']],
  analogy:'An apartment building: <b>application access</b> = residents using their keys at the front door; <b>management access</b> = the building manager\'s master key and control room; <b>BURA</b> = copies of residents\' documents kept in a bank vault across town and the van that carries them. Each needs different locks.',
  keys:[
   '<b>Application access domain:</b> hosts and apps accessing data over the SAN/NAS. Threats: spoofing user or host identity, elevation of privilege, unauthorised reads/modification on the network or media. <b>Controls:</b> strong authentication (user and host: Kerberos, CHAP, certificates); authorisation — host-level ACLs, network-level <b>zoning</b>, storage-level <b>LUN masking</b>; encryption of data in transit (IPsec, FC-SP) and at rest; data integrity checks; IDS and logging.',
   '<b>Management access domain:</b> admins and management tools reaching arrays, switches and hosts. Threats: spoofing an administrator, elevation of privilege, eavesdropping on management traffic. <b>Controls:</b> role-based access control (RBAC) with least privilege; separate private management network/VLAN; secure protocols (SSH, HTTPS/SSL instead of Telnet/HTTP); MFA; disabling unused services; audit logging of every change.',
   '<b>Backup, replication and archive domain:</b> copies leaving the primary site. Threats: spoofing the DR site identity, tampering with data in transit, theft/loss of backup media, unauthorised restore. <b>Controls:</b> encrypt backup media and replication links; mutual authentication of sites; secure transport and storage of tapes; access control on backup servers; integrity checks.',
   '<b>SAN security mechanisms:</b> LUN masking, zoning (port/WWN), port binding, port lockdown, port lockout, persistent port disable, switch-wide and fabric-wide access control lists, VSANs/logical partitioning, FC-SP.',
   '<b>NAS security:</b> file permissions/ACLs (NTFS ACLs, UNIX permissions), Kerberos/directory services, firewalls.',
   '<b>IP SAN security:</b> CHAP (one-way/two-way), iSNS discovery domains, IPsec, VLANs.'
  ],
  formula:[],
  mn:'Domains <b>"A-M-B" = "Apps, Managers, Backups"</b> (like an <b>AMB</b>ulance: users in front, driver in control, spare kit in the back). Application controls by layer <b>"Host ACL – Network Zoning – Storage Masking"</b> = "<b>H-N-S</b>" ("Hold Nothing Secret").',
  two:'Storage security is organised into three domains by access path: the application access domain (users/hosts accessing data — protected by authentication, ACLs, zoning, LUN masking and encryption), the management access domain (administrators — protected by RBAC, a private management network, secure protocols and audit logs) and the backup, replication and archive domain (copies of data — protected by encryption, site authentication and secure media handling).',
  long:[['Why domains','list all access paths to the storage'],['Diagram','hosts → SAN → array; admin console; DR site/tape — three coloured domains'],['Application access domain','threats + controls by layer (host, network, storage)'],['Management access domain','threats + controls'],['BURA domain','threats + controls'],['SAN security mechanisms','zoning, masking, port binding/lockdown/lockout, VSAN']],
  mistakes:[['Only describing one domain when asked "security domains"','Describe all three, then go deep on the one the question names.'],['Saying LUN masking is done on the switch','LUN masking is on the array; zoning is on the switch.']],
  check:[['RBAC stands for?','Role-Based Access Control (Nov 2025 MCQ).'],['"Limited devices that can attach to a particular switch port" is?','Port binding (Nov 2025 MCQ).'],['Which domain covers an admin logging in to an array?','Management access domain.']]
 },
 dg:[{svg:D.graph({w:780,h:280,label:'security domains',nodes:[
   {id:'u',x:80,y:70,shape:'rect',w:120,h:46,label:'Users / apps',f:1},
   {id:'h',x:250,y:70,shape:'rect',w:110,h:46,label:'Hosts (ACLs)',f:1},
   {id:'s',x:420,y:70,shape:'rect',w:120,h:46,label:'SAN (zoning)',f:5},
   {id:'a',x:600,y:140,shape:'rect',w:140,h:70,label:'Storage array (LUN masking, encryption)',f:3,bold:true},
   {id:'m',x:330,y:215,shape:'rect',w:170,h:50,label:'Admin console (RBAC, SSH, private mgmt LAN)',f:4},
   {id:'b',x:600,y:250,shape:'rect',w:150,h:40,label:'Backup / DR site / tapes',f:6}],
  edges:[['u','h'],['h','s'],['s','a'],['m','a','',{dash:true}],['a','b','encrypted copy']],
  notes:[{x:250,y:20,t:'① Application access domain',bold:true,color:'var(--u1)',max:40},{x:180,y:250,t:'② Management access domain',bold:true,color:'var(--u4)',max:30},{x:690,y:20,t:'③ Backup / replication / archive domain',bold:true,color:'var(--u3)',max:30}]}),cap:'The three storage security domains'}],
 qs:[
  {q:'Discuss the application access domain and detail the controls that can be applied to safeguard the system, with illustration.', m:'8 marks', a:'<p>See the <a href="solved.html?u=4">Unit 4 solved page</a> (Nov 2025 Q24b).</p>'},
  {q:'What are storage security domains? Relate their working in a safe-home application.', m:'8 marks', a:'<p>Three domains + controls; map to a smart-home app: <b>application access</b> — the mobile app and cameras accessing stored videos (user login with MFA, device certificates, per-user permissions, TLS, encryption at rest); <b>management access</b> — the vendor\'s admin portal and firmware updates (RBAC, separate admin network, audit logs, signed firmware); <b>BURA</b> — cloud backup of recordings (encrypted, access-controlled, integrity-checked, retention policy).</p>'}
 ]},

/* ------------------------------------------------------------------ */
{id:'securing-access', title:'Securing the Data: Access Control and Management',
 sum:'Identification, authentication (passwords, MFA, Kerberos, CHAP), authorisation (ACLs, RBAC, least privilege), accounting; encryption and key management; securing data in cloud environments.',
 syl:'Securing the Data — Access Control and Management',
 imp:'H', why:'Nov 2024 Q24b (securing data in cloud: access control and management), Jul 2025 Q24b (data access control and management in a safe storage domain), Jun 2025 (2018) access control when allocating storage; Kerberos steps asked in 2018 papers.',
 L:{
  simple:'<b>Access control</b> makes sure only the right people and systems can reach data, and only in the allowed way. It runs in four steps: <b>identify</b> (who claims to be who), <b>authenticate</b> (prove it), <b>authorise</b> (decide what they may do) and <b>account/audit</b> (record what they did). Encryption protects the data even if access control fails.',
  terms:[['MFA','Multi-Factor Authentication — two or more of: something you know, have, are.'],['ACL','Access Control List — list of who may do what on a resource.'],['RBAC','Role-Based Access Control — permissions given to roles, users get roles.'],['Least privilege','Give only the minimum rights needed for the job.'],['Kerberos','A ticket-based network authentication protocol using a trusted Key Distribution Centre (KDC).'],['KMS','Key Management Service — stores and controls encryption keys.']],
  analogy:'Android permissions are access control: the app <b>identifies</b> itself by package name, the OS <b>authenticates</b> it by signature, the user <b>authorises</b> "camera only while using the app" (least privilege), and Android\'s privacy dashboard <b>audits</b> when it used the camera.',
  keys:[
   '<b>Identification & authentication:</b> user IDs; passwords + MFA; certificates; Kerberos (single sign-on in Windows/NFSv4); CHAP for iSCSI; host authentication by WWN/IQN.',
   '<b>Kerberos steps:</b> (1) client requests a ticket-granting ticket (TGT) from the KDC\'s authentication server; (2) AS returns TGT encrypted with the user\'s key; (3) client sends TGT to the ticket-granting service asking for a service ticket; (4) TGS returns the service ticket; (5) client presents it to the file/storage server; (6) server verifies and grants access (optionally mutual authentication).',
   '<b>Authorisation:</b> ACLs (file/share permissions), RBAC (storage admin, backup operator, auditor), attribute-based rules, least privilege, separation of duties; storage-level: zoning, LUN masking, NAS export rules.',
   '<b>Accounting/auditing:</b> log every access and change; review regularly; alert on anomalies.',
   '<b>Encryption:</b> in transit (TLS, IPsec, SSH) and at rest (self-encrypting drives, array/host encryption); key management with rotation and separation from data; secure deletion (crypto-shredding).',
   '<b>Securing data in the cloud — challenges:</b> shared responsibility (provider secures the cloud, you secure your data and access), multi-tenancy, misconfigured buckets, stolen credentials/API keys, insider risk at the provider, data location/jurisdiction, limited visibility.',
   '<b>Cloud controls:</b> IAM roles with least privilege, MFA, short-lived credentials, bucket policies and block-public-access, encryption with customer-managed keys (KMS), private endpoints/VPC, logging (CloudTrail/Cloud Audit Logs), DLP, regular access reviews.'
  ],
  formula:[],
  mn:'<b>"I-A-A-A" = "I Am Allowed? Audited!"</b> — <b>I</b>dentify, <b>A</b>uthenticate, <b>A</b>uthorise, <b>A</b>ccount. Kerberos = "<b>T</b>icket to get <b>T</b>ickets" (TGT → service ticket).',
  two:'Data access control and management ensures only authorised users and systems access data in permitted ways, through identification, authentication (passwords, MFA, Kerberos, CHAP), authorisation (ACLs, RBAC, least privilege, zoning, LUN masking) and accounting/auditing, supported by encryption in transit and at rest with proper key management. In the cloud this is done with IAM, MFA, KMS encryption, private networks and audit logs under the shared-responsibility model.',
  long:[['Definition and goals','why access control'],['Four steps','identify, authenticate, authorise, account — diagram'],['Mechanisms','MFA, Kerberos steps, CHAP, ACL, RBAC, zoning, LUN masking'],['Encryption and key management','in transit, at rest, KMS'],['Cloud challenges and controls','shared responsibility, misconfiguration, IAM, KMS, logging'],['Management','reviews, joiner/mover/leaver process']],
  mistakes:[['"Encryption replaces access control"','They work together; encryption limits damage if access control fails.'],['Forgetting shared responsibility in cloud answers','The customer still owns access configuration and data protection.']],
  check:[['What does least privilege mean?','Give only the minimum rights needed.'],['What does a Kerberos KDC issue first?','A ticket-granting ticket (TGT).'],['Generating a private key when creating a cloud Linux instance allows?','Secure access to the instance via SSH (Nov 2024 MCQ).']]
 },
 dg:[{svg:D.flow(['Identify (user ID, WWN, IQN)','Authenticate (password + MFA, Kerberos, CHAP)','Authorise (RBAC, ACL, zoning, LUN masking)','Account / audit (logs, alerts)'],{cols:4,bw:160,bh:72}),cap:'Access control steps'},
     {svg:D.graph({w:700,h:220,label:'kerberos',nodes:[{id:'c',x:90,y:110,shape:'rect',w:120,h:60,label:'Client',f:1,bold:true},{id:'k',x:360,y:50,shape:'rect',w:200,h:56,label:'KDC: Auth Server + Ticket-Granting Server',f:4},{id:'s',x:610,y:160,shape:'rect',w:140,h:56,label:'File / storage server',f:3}],
      edges:[['c','k','1 request TGT',{bend:-30}],['k','c','2 TGT',{bend:-10}],['c','k','3 TGT → ask service ticket',{bend:40}],['k','c','4 service ticket',{bend:70}],['c','s','5 present ticket'],['s','c','6 access granted',{bend:40}]]}),cap:'Kerberos authentication steps'}],
 qs:[
  {q:'Discuss the challenges of securing data in cloud environments, emphasising access control and management.', m:'8 marks', a:'<p>See the <a href="solved.html?u=4">Unit 4 solved page</a> (Nov 2024 Q24b).</p>'},
  {q:'Develop the data access control and management in a safe storage security domain.', m:'8 marks', a:'<p>See the <a href="solved.html?u=4">Unit 4 solved page</a> (Jul 2025 Q24b).</p>'}
 ]},

/* ------------------------------------------------------------------ */
{id:'org-file-mgmt', title:'Organisation and File Management Techniques',
 sum:'Folder taxonomies, naming conventions, metadata and tagging, version control, classification, retention schedules, indexing/search, deduplication and tiering.',
 syl:'Organization and File Management Techniques',
 imp:'L', why:'Not asked yet; supports governance and safe-storage answers.',
 L:{
  simple:'If files are dumped anywhere with random names, no one can find them, keep them for the right time, or delete them safely. <b>File management techniques</b> give structure: agreed folder layouts, naming rules, tags, versions, retention periods, and search indexes.',
  terms:[['Taxonomy','An agreed hierarchy of categories (e.g. Department → Year → Project).'],['Retention schedule','A policy saying how long each type of record is kept and when it is destroyed.'],['Records management','Managing official records through their life, including legal holds and disposal.'],['Version control','Keeping track of changes and earlier versions of a file.']],
  analogy:'An Android project\'s <b>package structure</b> (feature/data/domain/ui), naming conventions (<code>LoginViewModel.kt</code>), Git for versions and tags for releases — the same discipline applied to company files.',
  keys:[
   '<b>Structure:</b> a consistent folder taxonomy by department/function, year, project, record type.',
   '<b>Naming conventions:</b> date in ISO form (2026-12-07), project code, document type, version (v02) — no "final_final2".',
   '<b>Metadata and tagging:</b> owner, classification (public/internal/confidential), retention class, legal-hold flag.',
   '<b>Version control and check-in/check-out</b> in document management systems.',
   '<b>Classification and retention schedules:</b> keep what law/business needs, dispose of the rest on schedule (reduces cost and legal exposure), suspend disposal under legal hold.',
   '<b>Indexing and search:</b> full-text and metadata indexes for quick retrieval (e-discovery).',
   '<b>Efficiency techniques:</b> deduplication, compression, quotas, tiering/ILM (move old files to cheaper storage), archiving.'
  ],
  more:GAP4, formula:[],
  mn:'<b>"F-N-T-V-R-I" = "Folders, Names, Tags, Versions, Retention, Index"</b> — "<b>F</b>ind <b>N</b>ice <b>T</b>hings <b>V</b>ery <b>R</b>apidly <b>I</b>ndeed".',
  two:'Organisation and file management techniques make stored information findable and governable: a consistent folder taxonomy, naming conventions, metadata tagging and classification, version control, retention schedules with legal-hold support, indexing for search, and efficiency measures such as deduplication, quotas and tiering.',
  long:[['Need','findability, cost, compliance'],['Techniques','taxonomy, naming, tags, versions, retention, indexing'],['Efficiency','dedup, quotas, ILM tiering, archive'],['Governance','policy, owners, legal hold'],['Example','a college office file plan']],
  mistakes:[['"Keep everything forever to be safe"','Over-retention raises cost and legal discovery exposure.']],
  check:[['What sets how long each record type is kept?','The retention schedule.'],['Why use ISO dates in file names?','They sort correctly and are unambiguous.']]
 },
 dg:[{svg:D.tree('File plan example (college office)',[{t:'Admissions',leaves:['2026','2027']},{t:'Exams',leaves:['Question papers','Results']},{t:'Finance',leaves:['Fees','Invoices']},{t:'Rules',leaves:['Naming: 2026-12-07_EXM_Results_v02','Tags: owner, class, retention']}]),cap:'Folder taxonomy + naming + tags'}],
 qs:[{q:'Explain organisation and file management techniques for stored information.', m:'8 marks', a:'<p>Use the long-answer headings and the file-plan diagram.</p>'}]},

/* ------------------------------------------------------------------ */
{id:'safe-storage', title:'Safe Storage Issues and Considerations',
 sum:'Physical and environmental risks, media life and bit rot, technology obsolescence, off-site copies and the 3-2-1 rule, encryption and key risk, migration, secure disposal.',
 syl:'Safe Storage Issues and Considerations',
 imp:'M', why:'Jul 2025 Q24b ("safe storage security domain"); background for archive and backup-of-sensitive-data Part C questions.',
 L:{
  simple:'Keeping data "safe" is not only about hackers. Media wear out, formats become unreadable, buildings flood, keys get lost, and old disks get thrown away with data on them. <b>Safe storage</b> plans for all of this over the whole life of the data.',
  terms:[['Bit rot','Slow, silent corruption of stored data over time.'],['Media refresh / migration','Copying data to new media or formats before the old ones fail or become obsolete.'],['Degaussing','Erasing magnetic media with a strong magnetic field.'],['Crypto-shredding','Destroying the encryption key so encrypted data becomes unreadable.']],
  analogy:'Old <b>APK backups on a CD</b> from 2012: the disc may have degraded, your laptop has no CD drive, and the APK may not run on new Android versions — three safe-storage failures (media, hardware, format) at once.',
  keys:[
   '<b>Physical/environmental:</b> fire, flood, temperature, humidity, dust, power; controls — climate control, fire suppression, raised floors, UPS, physical access control, CCTV.',
   '<b>Media life:</b> tape, disk, flash and optical degrade; scrub/verify with checksums; refresh media on schedule.',
   '<b>Technology obsolescence:</b> drives, interfaces, file formats and applications disappear; migrate to current formats; keep viewers.',
   '<b>Redundancy and location:</b> 3-2-1 rule; off-site/cloud copy far from the primary site; immutable copies against ransomware.',
   '<b>Security of stored copies:</b> encryption at rest, key management (lost keys = lost data), access control, chain of custody for media in transport.',
   '<b>Integrity:</b> periodic hash verification, RAID scrubbing, WORM for records.',
   '<b>Retention and disposal:</b> follow retention schedules and legal holds; dispose securely (overwrite, degauss, shred, crypto-erase) with certificates of destruction.'
  ],
  more:GAP4, formula:[],
  mn:'<b>"P-M-O-R-S-I-D"</b> → "<b>P</b>lease <b>M</b>ake <b>O</b>ne <b>R</b>eliable <b>S</b>afe <b>I</b>nformation <b>D</b>epot": <b>P</b>hysical, <b>M</b>edia life, <b>O</b>bsolescence, <b>R</b>edundancy (3-2-1), <b>S</b>ecurity/keys, <b>I</b>ntegrity checks, <b>D</b>isposal.',
  two:'Safe storage considers physical and environmental risks, media degradation, technology and format obsolescence, redundancy and off-site copies (3-2-1), encryption and key management, periodic integrity verification, and secure retention and disposal, so that stored data stays available, intact and confidential over its whole life.',
  long:[['Why safe storage','long-term risks beyond hacking'],['Issues','physical, media, obsolescence, redundancy, security, integrity, disposal'],['Controls for each','table'],['Data access control in this domain','who can read/restore/delete copies — RBAC, MFA, audit'],['Conclusion','plan for the full life cycle']],
  mistakes:[['Ignoring key management','Encrypted backups with lost keys are unrecoverable.'],['Throwing away old disks','Data remains; use certified secure disposal.']],
  check:[['What is the 3-2-1 rule?','3 copies, 2 media types, 1 off-site.'],['Name two secure disposal methods.','Degaussing, physical shredding, overwriting, crypto-shredding.']]
 },
 dg:[{svg:D.hub('Safe storage',['Physical & environment','Media life / bit rot','Obsolescence → migrate','3-2-1 copies, off-site','Encryption + key mgmt','Integrity checks','Retention & secure disposal']),cap:'Safe storage issues'}],
 qs:[{q:'Discuss the issues and considerations for safe storage of information.', m:'8 marks', a:'<p>Use the hub diagram and an issue → control table.</p>'}]},

/* ------------------------------------------------------------------ */
{id:'monitoring-tools', title:'Monitoring & Managing Secure Storage (Parameters, Allocation, SSH, RSA & VMware)',
 sum:'What is monitored (accessibility, capacity, performance, security) on hosts, network and storage; storage infrastructure management activities and allocating storage to a new server; creating a cloud Linux instance and accessing it with SSH; RSA and VMware security products.',
 syl:'T10: Analyse various monitoring parameters in a secured storage environment; T11: Create a Linux instance in public cloud, generate a private key, access using SSH; T12: RSA and VMware security products',
 imp:'H', why:'May 2026 Q24a (monitoring parameters + access control with SSH), May 2025 Q24a (management activities), Jun 2025/Jul 2024 (2018) monitoring and Linux instance; Nov 2024 MCQs on SSH key, RSA, VMware.',
 L:{
  simple:'You can\'t protect or tune what you don\'t watch. <b>Monitoring</b> checks four things — is storage <b>accessible</b>, is there enough <b>capacity</b>, is <b>performance</b> OK, and is it <b>secure</b>? — across hosts, the network and the arrays. Management activities then act on what monitoring shows. The labs add practical tools: a cloud Linux VM reached securely with <b>SSH keys</b>, and RSA/VMware security products.',
  terms:[['Accessibility','Whether components are up and reachable (status, failures, path failures).'],['Capacity monitoring','Tracking used vs free space, growth trends, thresholds.'],['Performance monitoring','Response time, IOPS, throughput, utilisation, queue depth, cache hit ratio.'],['Security monitoring','Failed logins, unauthorised configuration changes, zoning/LUN-masking changes.'],['SSH','Secure Shell — encrypted remote login; key-based login uses a private key you keep and a public key on the server.'],['Chargeback','Reporting storage use per department so costs can be billed back.']],
  analogy:'<b>Android Studio\'s Profiler + Firebase Performance + Crashlytics</b>: CPU/memory (performance), disk/storage usage (capacity), crash-free rate (accessibility), and Play Console security alerts (security). Same four parameters, for your app instead of a SAN.',
  keys:[
   '<b>Components monitored:</b> hosts (CPU, memory, HBA, file systems, multipath status), network (switch ports, ISLs, errors, bandwidth), storage (array ports, controllers, cache, disks, RAID groups, LUNs).',
   '<b>Four monitoring parameters:</b> accessibility, capacity, performance, security — with alerts at thresholds (information, warning, fatal).',
   '<b>Storage infrastructure management activities:</b> availability management (redundancy, failover), capacity management (allocation, forecasting, thin-pool watch), performance management (tuning, load balancing), security management (access control, zoning/masking, audits), reporting (capacity, performance, configuration, chargeback).',
   '<b>Allocating storage to a new server (step by step):</b> array — create/choose RAID set or pool, create LUN, LUN masking to the host; switch — zone host HBA WWPN with array port; host — rescan, multipath, create volume group/logical volume, file system, mount; update monitoring and documentation.',
   '<b>T11 — Linux instance in a public cloud + SSH:</b> choose image (e.g. Ubuntu) and instance type → network/VPC and security group allowing TCP 22 only from your IP → create/download key pair (private key .pem) → launch → <code>chmod 400 key.pem</code> → <code>ssh -i key.pem ubuntu@&lt;public-ip&gt;</code>; disable password login, keep the key secret, rotate keys, log sessions.',
   '<b>T12 — RSA security products:</b> RSA SecurID (two-factor authentication tokens), RSA encryption/key management, RSA NetWitness / enVision (security monitoring, log analysis), RSA Archer (governance, risk, compliance). <b>VMware security:</b> vSphere VM encryption and secure boot, NSX micro-segmentation and distributed firewall, vSphere role-based access, Carbon Black workload protection — protecting and managing virtual machines.',
   '<b>Monitoring in the cloud:</b> Cloud Monitoring/CloudWatch metrics, audit logs, alerting policies, dashboards.'
  ],
  more:`<table><tr><th>Parameter</th><th>Examples of what is watched</th><th>Typical alert</th></tr>
<tr><td>Accessibility</td><td>Component up/down, path failures, port status</td><td>HBA path down → failover happened</td></tr>
<tr><td>Capacity</td><td>Used/free space, thin-pool usage, growth rate</td><td>File system 90% full</td></tr>
<tr><td>Performance</td><td>Response time, IOPS, MB/s, utilisation, cache hit %</td><td>LUN response time &gt; 20 ms</td></tr>
<tr><td>Security</td><td>Failed logins, config/zoning changes, unauthorised access</td><td>5 failed admin logins in 1 min</td></tr></table>`,
  formula:[{f:'Days until full ≈ free capacity ÷ average daily growth',sym:[],ex:'2 TB free, growing 40 GB/day → 2,000 ÷ 40 = <b>50 days</b>; alert and plan expansion before 80–90% used.'}],
  mn:'Parameters <b>"A-C-P-S" = "All Cats Purr Softly"</b> — <b>A</b>ccessibility, <b>C</b>apacity, <b>P</b>erformance, <b>S</b>ecurity. Components <b>"H-N-S" = Hosts, Network, Storage</b>. SSH lab <b>"Image → Port 22 → Key → chmod 400 → ssh -i"</b>.',
  two:'Monitoring a secured storage environment tracks four parameters — accessibility, capacity, performance and security — on hosts, network and storage, raising alerts at thresholds. Management activities (availability, capacity, performance, security management and reporting) act on these results. Remote administration should use SSH with key-based authentication; RSA (e.g. SecurID, monitoring) and VMware (VM encryption, NSX micro-segmentation) products add authentication and VM protection.',
  long:[['Why monitor','protect, tune, plan'],['Components monitored','hosts, network, storage'],['Four parameters','table with examples and alerts'],['Management activities / storage allocation','availability, capacity, performance, security, reporting; allocation steps'],['Secure access with SSH','cloud instance steps, key pair, port 22 rules'],['Security products','RSA and VMware examples']],
  mistakes:[['Listing only performance','There are four parameters: accessibility, capacity, performance, security.'],['Opening SSH port 22 to 0.0.0.0/0','Restrict to known IPs; use keys not passwords.']],
  check:[['Name the four monitoring parameters.','Accessibility, capacity, performance, security.'],['Use of VMware security products?','Virtual machine protection and management (Nov 2024 MCQ).'],['RSA as a security product is widely used for?','Encrypting/decrypting sensitive information and strong authentication (Nov 2024 MCQ answer: encrypting and decrypting).']]
 },
 dg:[{svg:D.layers([['Accessibility','Capacity','Performance','Security'],['Hosts','Network (switches, ISLs)','Storage (ports, cache, LUNs)'],'Alerts → management: availability · capacity · performance · security · reporting (chargeback)'],{W:660,lh:46}),cap:'Monitoring parameters × components → management'},
     {svg:D.flow(['Choose image + instance type','Security group: TCP 22 from my IP only','Create key pair (.pem)','Launch instance','chmod 400 key.pem','ssh -i key.pem user@public-ip'],{cols:3,bw:190,bh:56}),cap:'T11: Linux instance in a public cloud with SSH access'}],
 qs:[
  {q:'Analyse various monitoring parameters in secured storage environments and its access control using an SSH client.', m:'8 marks', a:'<p>See the <a href="solved.html?u=4">Unit 4 solved page</a> (May 2026 Q24a).</p>'},
  {q:'Explain the storage infrastructure management activities for a college office setting.', m:'8 marks', a:'<p>See Unit 1 data-centre topic and the <a href="solved.html?u=4">Unit 4 solved page</a> (May 2025 Q24a).</p>'}
 ]}
],
flashcards:[
 ['Why are applications a "vital user interface"?','Data is only meaningful through the app that created it (views, native formats, metadata).'],
 ['Types of hidden data','Metadata, embedded data, deleted/residual (unallocated, slack), temp/system, restricted/encrypted.'],
 ['Privilege log','List of withheld privileged documents with reasons.'],
 ['Not reasonably accessible ESI','Backup tapes, legacy systems — Rule 26(b)(2)(B), cost-shifting.'],
 ['Proving integrity','Matching cryptographic hashes (SHA-256), signatures, audit trails, WORM, chain of custody.'],
 ['Forensic acquisition steps','Legal authority → identify → write blocker → bit-stream image → hash/verify → document chain of custody → analyse copy.'],
 ['ISF goals','Confidentiality, integrity, availability, accountability.'],
 ['AAA','Authentication, authorisation, auditing.'],
 ['Risk triad','Assets, threats, vulnerabilities.'],
 ['Passive vs active attacks','Passive: eavesdrop (confidentiality). Active: modify, DoS, repudiation.'],
 ['Vulnerability factors','Attack surface, attack vector, work factor.'],
 ['Control types','Preventive, detective, corrective.'],
 ['3 storage security domains','Application access, management access, backup/replication/archive.'],
 ['Application access controls by layer','Host ACLs, network zoning, storage LUN masking (+ encryption).'],
 ['Management access controls','RBAC, private mgmt network, SSH/HTTPS, MFA, audit logs.'],
 ['Port binding','Limits which devices can attach to a switch port.'],
 ['RBAC','Role-Based Access Control.'],
 ['Kerberos order','TGT from AS → service ticket from TGS → present to server.'],
 ['Cloud access-control controls','IAM least privilege, MFA, KMS encryption, private networks, audit logs.'],
 ['Safe storage issues','Physical, media life, obsolescence, 3-2-1, keys, integrity checks, disposal.'],
 ['Monitoring parameters','Accessibility, capacity, performance, security.'],
 ['Storage allocation to a new server','RAID/pool → LUN → masking → zoning → host rescan → VG/LV → FS → mount.'],
 ['SSH to cloud VM','Key pair, port 22 from my IP, chmod 400, ssh -i key.pem user@ip.'],
 ['RSA SecurID','Two-factor authentication tokens.'],
 ['VMware NSX','Micro-segmentation / distributed firewall for VMs.']
],
quiz:[
 {p:'N25',no:13,q:'In a secured storage environment, RBAC is deployed to assign necessary privileges. RBAC refers to',o:['Rule based access control','Role based access control','Role based authentication control','Rule based authentication control'],a:1,why:'Permissions are attached to roles.'},
 {p:'N25',no:14,q:'Which is NOT a goal of the information security framework?',o:['Confidentiality','Accountability','Scalability','Integrity'],a:2,why:'Goals are CIA + accountability.'},
 {p:'N25',no:15,q:'A data modification attack poses a threat to',o:['Data storage','Data scalability','Data confidentiality','Data integrity'],a:3,why:'Modification = unauthorised change = integrity.'},
 {p:'N25',no:16,q:'"Limited devices that can attach to a particular switch port" refers to',o:['Port lockout','Port binding','Port lockdown','Port persistent'],a:1,why:'Port binding ties allowed WWNs to a port; lockdown restricts port type, lockout disables after failed logins.'},
 {p:'M26',no:16,q:'There are endless rules and regulations in this area of storage technology.',o:['Data protection','Data storage management','Database management','Metadata management'],a:0,why:'Data protection is heavily regulated (privacy, retention).'},
 {p:'J25',no:4,q:'This ensures adherence to government regulations on the integrity, accessibility and retention of important data.',o:['HIPAA','Data encryption','Data compliance','SOX'],a:2,why:'Compliance is the general practice; HIPAA/SOX are specific laws.'},
 {p:'N24',no:13,q:'While creating a Linux instance in a public cloud, generating a private key allows',o:['Encryption of the root directory','Automatic scaling','Secure access to the instance via SSH','Management of backups'],a:2,why:'Key-pair authentication for SSH.'},
 {p:'N24',no:14,q:'What is the use of VMware security products?',o:['Creating Linux instances','Virtual machine protection and management','Generating encryption keys','Monitoring network traffic in data centres'],a:1,why:'They protect and manage VMs (encryption, segmentation).'},
 {p:'N24',no:15,q:'RSA, as a security product, is widely used for',o:['Managing bandwidth','Creating VMs','Managing cloud storage','Encrypting and decrypting sensitive information'],a:3,why:'RSA = public-key cryptography (and RSA SecurID authentication).'},
 {p:'N24',no:16,q:'Critical aspect of proving data ownership and integrity?',o:['Cryptographic hash functions','Backing up to multiple locations','Symmetric encryption','Using cloud storage'],a:0,why:'Matching hashes prove data is unchanged.'},
 {q:'Which domain covers replication of data to a DR site?',o:['Application access','Management access','Backup, replication and archive','Physical access'],a:2,why:'BURA domain.'},
 {q:'An open, unused switch port is part of the',o:['Asset','Attack surface','Work factor','Threat'],a:1,why:'Every reachable interface adds to the attack surface.'},
 {q:'Repudiation attacks mainly threaten',o:['Confidentiality','Integrity','Availability','Accountability'],a:3,why:'Denying an action happened defeats accountability.'},
 {q:'LUN masking is configured on the',o:['Host HBA','FC switch','Storage array','Backup server'],a:2,why:'Zoning is on the switch; masking is on the array.'},
 {q:'Which device lets an investigator read a drive without changing it?',o:['Write blocker','Hub','Degausser','NIC'],a:0,why:'Write blockers prevent any write to evidence.'},
 {q:'Which is a detective control?',o:['Encryption','Intrusion detection system','Backup','Firewall rule'],a:1,why:'IDS detects attacks; encryption/firewall prevent; backup corrects.'},
 {q:'Which monitoring parameter tracks failed admin logins?',o:['Accessibility','Capacity','Performance','Security'],a:3,why:'Security monitoring.'}
],
revision:`<h3>Must-remember</h3><ul>
<li><b>Evidence chain:</b> app = interface · hidden data (metadata, embedded, deleted, temp, restricted) · privileged/sensitive/inaccessible · integrity by hash + chain of custody · forensic: authority → write blocker → image → hash → document.</li>
<li><b>ISF:</b> C, I, A + Accountability via AAA.</li>
<li><b>Risk triad:</b> assets · threats (passive/active) · vulnerabilities (surface, vector, work factor) · controls P/D/C.</li>
<li><b>Domains:</b> application (ACL, zoning, masking, encryption) · management (RBAC, private LAN, SSH, audit) · BURA (encrypt media/links, authenticate sites).</li>
<li><b>Access control:</b> identify, authenticate, authorise, account; Kerberos TGT; cloud IAM + KMS + MFA + logs.</li>
<li><b>Monitoring:</b> accessibility, capacity, performance, security on hosts, network, storage; allocation steps; SSH key lab; RSA SecurID; VMware NSX/encryption.</li></ul>`
});
