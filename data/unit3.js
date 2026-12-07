/* Unit 3 — Electronically Stored Information, Business Continuity, Backup */
const NOTES_GAP='<p class="saved"><b>Note:</b> this topic is in the 2021 syllabus but not in your unit slides (they are from the older 18CSE360T course). It is written from the syllabus textbook (Matthews, <i>Electronically Stored Information</i>).</p>';
ISM.units.push({
n:3, short:'ESI, BC & backup', color:'var(--u3)',
title:'Electronically Stored Information, Business Continuity & Backup',
blurb:'The legal side of stored data (ESI, Federal Rules of Civil Procedure and Evidence, stakeholders, ownership and control) and the technical side of keeping a business running: information availability, BC terms and life cycle, failure analysis, BIA, path failover and backup/restore.',
big:{
 line:'Unit 3 looks like two unrelated halves, but one idea joins them: <b>data must be there when it is needed</b> — needed by a <b>court</b> (ESI: preserve it, don\'t destroy it, prove it is genuine) or needed by the <b>business</b> (BC: keep it available, recover it fast). Backup is the tool both halves rely on.',
 groups:[
  {name:'Stored data in the courtroom (ESI)', idea:'Digital records are evidence. The Federal Rules of Civil Procedure say how they must be preserved and handed over (discovery); the Rules of Evidence say when a court will accept them. Many people (stakeholders) share responsibility, and who owns/controls data decides who must produce it.', topics:['esi-frcp','fre','stakeholders']},
  {name:'Keeping the business running (BC)', idea:'Measure availability (MTBF, MTTR, nines), speak the BC language (RPO, RTO, DR), plan in a 5-stage life cycle, find what can break (failure analysis, SPOF) and what it costs (BIA), and remove single paths (automatic path failover).', topics:['bc-ia','bc-terms','bc-lifecycle','failure-bia','path-failover']},
  {name:'Backup and recovery', idea:'Choose how much to copy (granularity: full, incremental, cumulative), how the copy flows (architecture, topologies, targets), and how to protect VMs and archives.', topics:['backup-granularity','backup-ops','backup-virtual']}
 ],
 overlaps:[
  {ids:['bc-terms','backup-granularity'], note:'<b>RPO drives backup frequency</b>: an RPO of 6 hours means you must back up (or replicate) at least every 6 hours. <b>RTO drives restore method</b>: incremental restores need more sets (slower) than cumulative.'},
  {ids:['failure-bia','bc-lifecycle'], note:'Failure analysis and BIA are both done in the <b>"Analyse"</b> stage of the BC life cycle. Failure analysis asks <i>what can break</i> (technical, SPOFs); BIA asks <i>what does it cost the business</i> (money, time, RTO/RPO per process). May 2026 asked you to compare them.'},
  {ids:['path-failover','failure-bia'], note:'Automatic path failover is the <b>fix</b> for one SPOF found by failure analysis (a single HBA/cable/switch path).'},
  {ids:['bc-ia','bc-terms'], note:'"BC", "DR" and "backup" overlap: <b>backup</b> is a copy; <b>DR</b> is restoring IT after a disaster (uses backups/replicas); <b>BC</b> is the whole business plan that includes DR, people and processes.'},
  {ids:['esi-frcp','backup-ops'], note:'Legal holds stop routine backup-tape rotation and deletion; destroying data under a hold is <b>spoliation</b>. Your backup policy is part of your legal exposure.'},
  {ids:['esi-frcp','fre'], note:'FRCP = getting the data <b>out</b> (preserve, discover, produce). FRE = getting it <b>accepted</b> in court (relevant, authentic, original, not hearsay).'},
  {ids:['backup-virtual','backup-ops'], note:'Virtual-machine backup uses the same architecture (client, server, storage node) but adds image-level/proxy backup and snapshots. Unit 4 "safe storage" also overlaps with archive here.'}
 ]},
map: D.tree('Unit 3 — ESI, BC and backup',[
  {t:'ESI & the law',leaves:['FRCP + changes','Spoliation','FRE','Stakeholders, ownership, control']},
  {t:'Availability',leaves:['Causes & cost of downtime','MTBF, MTTR, IA','Nines']},
  {t:'BC planning',leaves:['RPO, RTO, DR','5-stage life cycle','Failure analysis, BIA','Path failover']},
  {t:'Backup',leaves:['Full / incr / cumulative','Architecture & topologies','NAS, VM backup, archive']}
]),
topics:[
/* ------------------------------------------------------------------ */
{id:'esi-frcp', title:'ESI and the Federal Rules of Civil Procedure (and their changes)',
 sum:'What electronically stored information is, e-discovery, the FRCP rules that cover ESI, the 2006 and 2015 changes, legal hold and spoliation.',
 syl:'Electronically Stored Information and the Federal Rules of Civil Procedure — Changes to the Federal Rules of Civil Procedure',
 imp:'M', why:'Nov 2024 Q23a (with FRE), MCQs: ESI definition (Nov 2025), spoliation (Nov 2024). Syllabus practice T7 (social media and spoliation cases).',
 L:{
  simple:'<b>ESI</b> is any information created or stored in digital form — emails, documents, databases, chats, logs, metadata. In a US lawsuit each side must share relevant evidence with the other (<b>discovery</b>). The <b>Federal Rules of Civil Procedure (FRCP)</b> set how this works, and since <b>2006</b> they explicitly include ESI. So companies must be able to find, preserve and hand over their stored data.',
  terms:[['E-discovery','The discovery (exchange of evidence) of electronically stored information in a lawsuit.'],['Legal hold (litigation hold)','An instruction to stop deleting or changing any data that might be relevant once a lawsuit is expected.'],['Spoliation','Destroying, altering or failing to preserve evidence that should have been kept. Courts can punish it.'],['Meet and confer','A meeting of both sides early in the case to agree how ESI will be preserved and produced (Rule 26(f)).'],['Native format','The file\'s original format (e.g. .xlsx with formulas and metadata), not a printout.']],
  analogy:'Like <b>Play Console crash reports</b>: if a user sued over a crash, the court could ask for those logs. If you had set them to auto-delete after the complaint arrived, that is spoliation. A legal hold is like switching off "auto-delete after 90 days" for everything related to the dispute.',
  keys:[
   '<b>ESI covers:</b> email, office files, databases, web pages, chats, voicemail, logs, backups, and <b>metadata</b> (who/when/where). It is huge, easily changed, often duplicated, and may need special software to read.',
   '<b>Duty to preserve</b> starts when litigation is <i>reasonably anticipated</i> — not only when the case is filed.',
   '<b>Key FRCP rules for ESI (2006 amendments):</b> Rule 16(b) — scheduling order can cover ESI; Rule 26(a) — initial disclosures must describe ESI; Rule 26(b)(2)(B) — ESI that is "not reasonably accessible because of undue burden or cost" (e.g. old backup tapes) need not be produced unless the court orders it; Rule 26(b)(5)(B) — "clawback" of privileged material produced by mistake; Rule 26(f) — meet and confer must discuss ESI; Rule 33(d) — answer interrogatories using business records incl. ESI; Rule 34 — ESI can be requested, and the form of production (native, PDF) can be specified; Rule 37(e) (was 37(f)) — "safe harbour": no sanctions for ESI lost by routine, good-faith operation of a system; Rule 45 — subpoenas cover ESI.',
   '<b>2015 changes:</b> proportionality moved into Rule 26(b)(1) (discovery must be proportional to the needs of the case); new Rule 37(e): if ESI is lost because <i>reasonable steps</i> were not taken — court may order measures to cure prejudice; if lost <i>with intent to deprive</i> — adverse-inference instruction, dismissal or default judgment.',
   '<b>Spoliation consequences:</b> fines, adverse inference ("assume the destroyed data was against you"), case dismissal, damaged reputation. Social media cases: deleting Facebook posts/photos after a lawsuit has been sanctioned as spoliation.',
   '<b>What storage teams must do:</b> know where data lives (data map), apply legal holds that also suspend tape rotation/auto-delete, keep metadata intact, and be able to search and export in usable formats.'
  ],
  more:NOTES_GAP+`<table><tr><th>Rule</th><th>What it says about ESI</th></tr>
<tr><td>16(b)</td><td>Scheduling order may include ESI disclosure/discovery terms</td></tr>
<tr><td>26(a)(1)</td><td>Initial disclosures include a description of ESI you may use</td></tr>
<tr><td>26(b)(1) (2015)</td><td>Discovery must be relevant and <b>proportional</b></td></tr>
<tr><td>26(b)(2)(B)</td><td>"Not reasonably accessible" ESI — burden/cost limit</td></tr>
<tr><td>26(b)(5)(B)</td><td>Clawback of privileged material produced by mistake</td></tr>
<tr><td>26(f)</td><td>Meet and confer about ESI preservation and form</td></tr>
<tr><td>33(d), 34</td><td>Interrogatories via records; requests for ESI, form of production</td></tr>
<tr><td>37(e)</td><td>Safe harbour (2006); 2015: measures for lost ESI, harsh sanctions only for intent</td></tr>
<tr><td>45</td><td>Subpoenas to non-parties can request ESI</td></tr></table>`,
  formula:[],
  mn:'FRCP ESI rules <b>"16-26-33-34-37-45"</b> → "<b>S</b>chedule, <b>D</b>isclose, <b>Q</b>uestion, <b>R</b>equest, <b>P</b>unish, <b>S</b>ubpoena" ("Some Dogs Quietly Retrieve Paper Slippers"). Spoliation = "<b>spoil</b> the evidence".',
  two:'Electronically stored information is any information created, stored or used in digital form, including email, documents, databases and metadata. The Federal Rules of Civil Procedure, amended in 2006 and 2015, make ESI discoverable: parties must discuss it early (Rule 26(f)), produce it in a usable form (Rule 34), may withhold not-reasonably-accessible data (26(b)(2)(B)), and face sanctions under Rule 37(e) for failing to preserve it (spoliation).',
  long:[['Define ESI and e-discovery','examples + why ESI is different (volume, metadata, volatility)'],['FRCP rules on ESI','table of 16, 26, 33, 34, 37, 45'],['Changes (2006, 2015)','ESI added; safe harbour; proportionality; new 37(e)'],['Preservation and spoliation','legal hold, sanctions, a social media example'],['Impact on storage management','data maps, holds suspend deletion, keep metadata, search/export']],
  mistakes:[['"ESI means only email"','It includes any digital data and its metadata.'],['"Duty starts when the case is filed"','It starts when litigation is reasonably anticipated.'],['Calling all deletion spoliation','Routine, good-faith deletion before a duty to preserve exists is allowed (safe harbour).']],
  check:[['Best definition of ESI in legal proceedings?','Digital data such as emails, documents, databases and metadata stored on electronic devices (Nov 2025 MCQ).'],['What is spoliation?','Intentional destruction or alteration of evidence (Nov 2024 MCQ).'],['Which rule requires the parties to meet and confer about ESI?','Rule 26(f).']]
 },
 dg:[{svg:D.flow(['Dispute expected → duty to preserve','Legal hold (stop deletion, tape rotation)','Meet & confer (Rule 26(f))','Collect & process ESI (keep metadata)','Review (relevance, privilege)','Produce in agreed form (Rule 34)'],{cols:3,bw:200,bh:62}),cap:'ESI through civil discovery'}],
 qs:[{q:'Explain ESI and the Federal Rules of Civil Procedure. What changed for ESI?', m:'8 marks', a:'<p>Follow the long-answer headings: definition, rule table, 2006/2015 changes, spoliation, storage impact.</p>'}]},

/* ------------------------------------------------------------------ */
{id:'fre', title:'Federal Rules of Evidence for ESI',
 sum:'How a court decides whether digital evidence is admissible: relevance, authentication, best-evidence (original), hearsay and business records, privilege (Rule 502).',
 syl:'Federal Rules of Evidence',
 imp:'M', why:'Nov 2024 Q23a (FRE and ESI admissibility: collection, preservation, presentation).',
 L:{
  simple:'Getting ESI out of a company is one step; getting a court to <b>accept</b> it is another. The <b>Federal Rules of Evidence (FRE)</b> ask four questions of any digital record: Is it <b>relevant</b>? Is it <b>authentic</b> (really what you say it is)? Is this the <b>original</b> or an accurate copy? Is it <b>hearsay</b>, and if so does an exception (like business records) apply?',
  terms:[['Admissible','Allowed to be used as evidence in court.'],['Authentication','Showing that evidence is what it claims to be (Rule 901).'],['Hearsay','An out-of-court statement used to prove the truth of what it says; usually not allowed unless an exception applies.'],['Hash value','A digital fingerprint (MD5/SHA-256) of a file; if one bit changes, the hash changes.'],['Chain of custody','A record of who handled the evidence, when, and what they did.']],
  analogy:'Like <b>APK signing</b>: Android only installs an update if its signature matches — proof it is authentic and untampered. Courts want the same proof for an email or log file: a hash, metadata and a chain of custody.',
  keys:[
   '<b>Relevance — Rules 401–403:</b> evidence must make a fact more or less probable; can be excluded if unfairly prejudicial or confusing.',
   '<b>Authentication — Rule 901:</b> testimony of a witness with knowledge, distinctive characteristics (metadata, content), or evidence that a process/system produces an accurate result (901(b)(9)). <b>Rules 902(13) and 902(14)</b> (2017): records generated by an electronic process, and data copied from a device and verified by <b>hash</b>, can be self-authenticating with a qualified person\'s certificate.',
   '<b>Best evidence — Rules 1001–1008:</b> to prove the content of a writing, the original is needed; for ESI, an accurate printout or copy counts as an "original"; duplicates are usually fine.',
   '<b>Hearsay — Rules 801–803:</b> emails and documents can be hearsay; the <b>business records exception (803(6))</b> admits records made in the regular course of business, at the time, by someone with knowledge. Machine-generated logs often aren\'t hearsay at all (no human "statement").',
   '<b>Privilege — Rule 502 (2008):</b> limits waiver when privileged material is disclosed by mistake if reasonable steps were taken; supports clawback agreements.',
   '<b>Effect on collection/preservation/presentation:</b> collect forensically (hash at collection), preserve metadata and chain of custody, keep logs of the systems that created data, present with a witness or 902 certificate; avoid altering timestamps when copying.'
  ],
  more:NOTES_GAP,
  formula:[],
  mn:'FRE test <b>"R-A-B-H-P" = "Real Android Builds Have Proof"</b>: <b>R</b>elevant (401), <b>A</b>uthentic (901/902), <b>B</b>est evidence/original (1001), <b>H</b>earsay exception (803(6)), <b>P</b>rivilege (502).',
  two:'The Federal Rules of Evidence decide whether ESI is admissible. It must be relevant (Rules 401–403), authenticated (Rule 901, or self-authenticated with a hash-based certificate under 902(13)/(14)), satisfy the best-evidence rule (1001–1008, where accurate printouts count as originals), and either not be hearsay or fit an exception such as business records (803(6)). Rule 502 limits waiver of privilege for mistaken disclosures.',
  long:[['Purpose of FRE for ESI','admissibility vs discoverability'],['Relevance','401–403'],['Authentication','901, 902(13)/(14), hash values, metadata'],['Best evidence and hearsay','1001–1008, 801–803(6) business records'],['Privilege','502 clawback'],['Effect on collection, preservation, presentation','forensic copy + hash, chain of custody, keep metadata, expert testimony']],
  mistakes:[['Confusing FRCP and FRE','FRCP = procedure (discovery/production); FRE = admissibility in court.'],['Saying printouts are never originals','Rule 1001 treats an accurate printout of ESI as an original.']],
  check:[['Which rule covers authentication?','Rule 901 (and self-authentication in 902).'],['Which hearsay exception commonly admits company emails/records?','Business records, Rule 803(6).'],['Why is a hash value useful in court?','It proves the copy is identical to the original (unaltered).']]
 },
 dg:[{svg:D.flow(['Relevant? (401–403)','Authentic? (901, 902 hash)','Original / accurate copy? (1001–1008)','Hearsay? exception? (803(6))','Privileged? (502)','Admissible ✓'],{cols:6,bw:118,bh:70,size:12}),cap:'Admissibility checks for ESI'}],
 qs:[{q:'Examine how the Federal Rules of Evidence affect ESI\'s legal admissibility. Discuss how these guidelines affect the collection, preserving and presenting of digital evidence.', m:'8 marks', a:'<p>See the <a href="solved.html?u=3">Unit 3 solved page</a> (Nov 2024 Q23a).</p>'}]},

/* ------------------------------------------------------------------ */
{id:'stakeholders', title:'Stakeholders, Ownership of Data and Data Control Considerations',
 sum:'The long list of people involved in managing ESI, who owns company data (employees, BYOD, cloud), and what "possession, custody or control" means for storage.',
 syl:'The (Long) List of Stakeholders — Ownership of Data — Data Control Considerations',
 imp:'L', why:'Not asked yet in Part B/C. Good short-note material and a likely future question as an unasked syllabus item.',
 L:{
  simple:'Managing stored information is not just IT\'s job. Lawyers, records managers, compliance, business managers, HR, executives, vendors and even employees all have a say. <b>Ownership</b> asks "whose data is this?"; <b>control</b> asks "who can actually reach and hand it over?" — and the law cares about control.',
  terms:[['Stakeholder','Anyone who affects or is affected by how data is kept.'],['Data custodian','The person/team who holds and looks after a set of data (e.g. the sales manager for the sales mailbox).'],['Possession, custody or control','The legal test (FRCP Rule 34) for whether you must produce data — if you have the legal right or practical ability to get it, you control it.'],['BYOD','Bring Your Own Device — employees use personal phones/laptops for work.']],
  analogy:'In your app, <b>user data in Firebase</b>: the user thinks it is "theirs", your company is the controller under privacy law, Google stores it (processor), and your backend team can export it. All four are stakeholders, and in a lawsuit your company must produce it because it <i>controls</i> it — even though it sits on Google\'s servers.',
  keys:[
   '<b>The long list of stakeholders:</b> legal counsel (in-house and outside), IT/storage administrators, records and information managers, compliance/risk officers, business-unit managers and data custodians, executives and the board, HR, finance/audit, information security, employees, outside vendors (cloud, backup, e-discovery providers), regulators, courts and opposing parties.',
   '<b>Why it matters:</b> each holds part of the knowledge (where data is, why it is kept, what the law requires); without coordination, holds are missed and data is destroyed or over-kept.',
   '<b>Ownership of data:</b> data created by employees in the course of work generally belongs to the employer; grey areas: personal devices (BYOD), personal email/cloud accounts used for work, data held by contractors or cloud providers, jointly created data, customer data (privacy rights).',
   '<b>Data control considerations:</b> know where data is (data map), who has access, who can retrieve it; contracts with cloud/outsourcers must guarantee access and export for legal needs; retention schedules and legal holds; geographic location (cross-border laws); format/legacy systems needed to read it; access controls and audit trails.',
   '<b>Practical outcome:</b> an information governance team (legal + IT + records + business) with a written policy, data map, retention schedule and hold procedure.'
  ],
  more:NOTES_GAP,
  formula:[],
  mn:'Stakeholders <b>"LIRC-BEHAVE"</b>: <b>L</b>egal, <b>I</b>T, <b>R</b>ecords, <b>C</b>ompliance, <b>B</b>usiness units, <b>E</b>xecutives, <b>H</b>R, <b>A</b>udit/finance, <b>V</b>endors, <b>E</b>mployees. Control = "<b>can you get it?</b>", not "<b>is it on your disk?</b>".',
  two:'ESI management involves many stakeholders — legal counsel, IT, records managers, compliance, business units and custodians, executives, HR, auditors, vendors and employees. Data created in the course of business generally belongs to the organisation, but BYOD, cloud and third-party storage complicate ownership. For legal purposes what matters is possession, custody or control: if the organisation can obtain the data, it must preserve and produce it.',
  long:[['Who the stakeholders are','list with each one\'s role'],['Why coordination is needed','missed holds, over-retention'],['Ownership of data','employer, BYOD, cloud, contractors, customers'],['Data control considerations','location, access, contracts, retention, legal hold, format'],['Governance answer','team, policy, data map, retention schedule']],
  mistakes:[['"IT alone owns all data"','IT holds it; the business and legal teams decide retention and use.'],['"Data on a vendor\'s cloud is not our responsibility"','If you control it, you must preserve and produce it.']],
  check:[['What legal test decides whether you must produce data?','Possession, custody or control.'],['Name four stakeholders in ESI management.','Legal counsel, IT, records management, compliance (also business units, executives, HR, vendors, employees).'],['Why is BYOD a problem for data ownership?','Work data sits on personal devices the company may not fully control.']]
 },
 dg:[{svg:D.hub('Stored information',['Legal counsel','IT / storage admins','Records managers','Compliance / risk','Business units & custodians','Executives','HR','Audit / finance','Vendors (cloud, backup)','Employees']),cap:'The (long) list of stakeholders'}],
 qs:[{q:'Discuss the stakeholders, ownership of data and data control considerations in managing ESI.', m:'8 marks', a:'<p>Use the five long-answer headings with the hub diagram.</p>'}]},

/* ------------------------------------------------------------------ */
{id:'bc-ia', title:'Business Continuity & Information Availability (MTBF, MTTR, Nines)',
 sum:'What BC is, information availability, causes and consequences of downtime, cost of downtime, and measuring availability with MTBF, MTTR and "nines".',
 syl:'Business Continuity (BC) Terminology (information availability)',
 imp:'H', why:'Nov 2025 Q23a (availability numerical + four 9s), Jul 2025 Q23a (impact of downtime, measuring IA), Jul 2025 Q23b, Nov 2023 numerical (MTBF/MTTR), MCQs (downtime results, MTBF measures reliability, yearly downtime).',
 L:{
  simple:'<b>Business continuity (BC)</b> is everything a company does to keep working (or recover quickly) when something goes wrong. <b>Information availability (IA)</b> is how much of the time the IT system can deliver data when users need it. We measure it with <b>MTBF</b> (how long it runs between failures) and <b>MTTR</b> (how long a repair takes).',
  terms:[['Downtime','Time the system or data is not available.'],['Planned outage','Scheduled downtime (upgrades, maintenance) — causes most unavailability.'],['MTBF','Mean Time Between Failures: average uptime between two failures. Measures <b>reliability</b>.'],['MTTR','Mean Time To Repair: average time to fix a failure and restore service.'],['Five nines','99.999% available ≈ 5.26 minutes of downtime a year.']],
  analogy:'Your app\'s <b>Firebase Crashlytics "crash-free users"</b> number is an availability figure. MTBF is like "average sessions between crashes"; MTTR is "how long until the hotfix is live on Play Store". A fast hotfix pipeline (low MTTR) raises availability as much as fewer crashes (high MTBF).',
  keys:[
   '<b>BC definition:</b> an integrated, enterprise-wide process (inside and outside IT) to mitigate the impact of planned and unplanned downtime. Proactive measures (BIA, risk assessment, technology) + reactive measures (DR, restart).',
   '<b>IA has three parts:</b> accessibility (reachable when needed), reliability (works correctly), timeliness (available at the required time window).',
   '<b>Causes of unavailability:</b> planned outages (installations, upgrades, backups, refresh) — the biggest share; unplanned outages (hardware/software failures, human error, database corruption); disasters (natural or man-made) — less than 1%.',
   '<b>Consequences of downtime:</b> loss of productivity, loss of revenue, poor financial performance, damaged reputation; also compensation, penalties, regulatory fines.',
   '<b>Measuring IA:</b> IA = uptime ÷ (uptime + downtime) = MTBF ÷ (MTBF + MTTR).',
   '<b>MTTR includes:</b> detect the fault, mobilise the team, diagnose, get spare parts, repair, test, restore data.',
   '<b>Nines:</b> 99% = 87.6 h/yr; 99.9% = 8.76 h; 99.99% = 52.56 min; 99.999% = 5.26 min.'
  ],
  formula:[
   {f:'IA = system uptime ÷ (system uptime + system downtime) = MTBF ÷ (MTBF + MTTR)',sym:[['MTBF','total uptime ÷ number of failures'],['MTTR','total downtime ÷ number of failures']],ex:'Nov 2025 Q23a: 24 h × Mon–Fri = 120 h. Failures: Mon 4–7 a.m. (3 h), Tue 5–7 a.m. (2 h), Thu 4–8 p.m. (4 h), Fri 8–11 a.m. (3 h). Downtime = 12 h, uptime = 108 h, failures = 4. MTBF = 108/4 = <b>27 h</b>; MTTR = 12/4 = <b>3 h</b>; IA = 27/30 = <b>0.90 = 90%</b>.'},
   {f:'Downtime per year = (1 − A) × 8,760 h',sym:[['A','availability as a fraction'],['8,760','hours in a year (365 × 24)']],ex:'Four 9s: (1 − 0.9999) × 8,760 = 0.876 h = <b>52.56 minutes per year</b> (≈ 1 minute a week).'},
   {f:'Yearly downtime ≈ (8,760 ÷ MTBF) × MTTR',sym:[],ex:'Jul 2025 MCQ: MTBF 100,000 h, MTTR 30 min → 8,760/100,000 = 0.0876 failures/yr × 30 min = <b>2.6 minutes</b>.'},
   {f:'Cost of downtime per hour = avg productivity loss/hour + avg revenue loss/hour',sym:[['Productivity loss/h','total salary + benefits per week ÷ working hours per week'],['Revenue loss/h','total revenue per week ÷ hours open per week']],ex:'Salaries ₹40 lakh/week over 40 h = ₹1 lakh/h; revenue ₹1.68 crore/week over 168 h = ₹1 lakh/h → downtime costs ≈ <b>₹2 lakh per hour</b>.'}],
  mn:'<b>"Bigger Fewer Repairs Faster"</b>: raise MTBF (fewer failures), cut MTTR (faster repair). Nines ladder <b>"87 – 8.7 – 52 – 5"</b> (hours, hours, minutes, minutes).',
  two:'Business continuity is an enterprise-wide process to mitigate the impact of planned and unplanned downtime. Information availability is the ability of IT to deliver information when required, measured as IA = uptime/(uptime + downtime) = MTBF/(MTBF + MTTR), where MTBF is the mean time between failures and MTTR the mean time to repair. "Four nines" (99.99%) means about 52.56 minutes of downtime per year.',
  long:[['BC and IA definitions','accessibility, reliability, timeliness'],['Causes of unavailability','planned, unplanned, disaster — pie-chart idea'],['Impact/consequences of downtime','productivity, revenue, financial, reputation + cost formula'],['Measuring IA','MTBF, MTTR, timeline diagram, formula'],['Worked numerical','show uptime, downtime, MTBF, MTTR, IA'],['Nines table','99% to 99.999%']],
  mistakes:[['Using total hours ÷ failures for MTBF','MTBF uses <b>uptime</b> only (total − downtime).'],['Counting "no failure" days as failures','Only actual outages count.'],['Thinking disasters cause most downtime','Planned outages cause the most; disasters < 1%.']],
  check:[['MTBF measures which quality?','Reliability (May 2025 MCQ).'],['Downtime results in…?','Loss of productivity, loss of revenue and poor financial performance — all three (Nov 2025 MCQ).'],['A system is up 95 h out of 100 with 5 failures. MTTR?','Downtime 5 h ÷ 5 = 1 h.']]
 },
 dg:[{svg:D.svg(720,170,`
  ${D.box(20,60,150,40,'Uptime (running)',{fill:3,size:12})}${D.box(170,60,60,40,'Down',{fill:'var(--bad-soft)',size:12})}${D.box(230,60,170,40,'Uptime (running)',{fill:3,size:12})}${D.box(400,60,60,40,'Down',{fill:'var(--bad-soft)',size:12})}${D.box(460,60,150,40,'Uptime',{fill:3,size:12})}
  ${D.txt(170,32,'failure 1',{size:11,color:'var(--bad)'})}${D.txt(400,32,'failure 2',{size:11,color:'var(--bad)'})}
  <line x1="170" y1="118" x2="400" y2="118" stroke="var(--accent)" stroke-width="2"/>${D.txt(285,135,'Time Between Failures (→ MTBF)',{size:12,color:'var(--accent)',bold:true,max:40})}
  <line x1="400" y1="118" x2="460" y2="118" stroke="var(--bad)" stroke-width="3"/>${D.txt(470,152,'Time To Repair (→ MTTR)',{size:12,color:'var(--bad)',bold:true,max:30})}
  ${D.txt(660,80,'IA = MTBF ÷ (MTBF + MTTR)',{size:12.5,bold:true,max:16})}`,'MTBF MTTR'),cap:'Uptime, downtime, MTBF and MTTR on a timeline'},
  {svg:D.layers([['Availability','Downtime / year','Downtime / week'],['99%','87.6 hours','1.68 hours'],['99.9%','8.76 hours','10.1 minutes'],['99.99%','52.56 minutes','1.01 minutes'],['99.999%','5.26 minutes','6 seconds']],{W:560,lh:38}),cap:'The "nines" table'}],
 qs:[
  {q:'A system has three components and requires all three to be operational 24 hours, Monday to Friday. Component 1 fails: Mon 4–7 a.m., Tue 5–7 a.m., Wed no failure, Thu 4–8 p.m., Fri 8–11 a.m. Calculate its information availability. What does "four 9s" mean?', m:'8 marks', a:'<p>See the <a href="solved.html?u=3">Unit 3 solved page</a> (Nov 2025 Q23a) and <a href="numericals.html">Numericals</a>.</p>'},
  {q:'Classify the impact of downtime and justify how information availability can be measured.', m:'8 marks', a:'<p>Impact: productivity, revenue, financial performance, reputation (+ penalties); cost-of-downtime formula. Measurement: IA = uptime/(uptime+downtime) = MTBF/(MTBF+MTTR); explain MTBF and MTTR with the timeline; nines table; one worked example.</p>'}
 ]},

/* ------------------------------------------------------------------ */
{id:'bc-terms', title:'BC Terminology: DR, RPO, RTO, Sites and Clusters',
 sum:'Disaster recovery, disaster restart, recovery point objective, recovery time objective, data vault, hot/cold site, server clustering, and how RPO/RTO choose the technology.',
 syl:'Business Continuity (BC) Terminology',
 imp:'M', why:'Jul 2025 Q23b (BC in the view of backup planning), Nov 2023 Q30b(ii) (BC terminology), MCQs: RPO & RTO decide backup strategy; best DR site; DR is part of BC.',
 L:{
  simple:'Two numbers drive every BC decision. <b>RPO</b> (Recovery Point Objective): how much data, measured in time, can we afford to lose? <b>RTO</b> (Recovery Time Objective): how long can we afford to be down? Small RPO and RTO need expensive tech (replication, clusters); large ones can use cheap tape backups.',
  terms:[['Disaster recovery (DR)','Restoring systems, data and infrastructure after a disaster to a known point of consistency.'],['Disaster restart','Restarting business operations from mirrored, consistent copies of data and applications.'],['RPO','Point in time to which data must be recovered — the maximum acceptable data loss.'],['RTO','Time within which systems must be back after an outage — the maximum acceptable downtime.'],['Hot site','A ready-to-run standby site with equipment running.'],['Cold site','A space with power/cooling but no ready equipment; takes long to activate.'],['Data vault','A remote site where data is continuously copied (e.g. to tape/disk) for protection.']],
  analogy:'In <b>Google Docs</b>, autosave every few seconds = near-zero RPO (you lose almost nothing). How fast you can open the doc again after your laptop dies = RTO. A Word file saved only once a day has an RPO of up to 24 hours.',
  keys:[
   '<b>RPO examples:</b> 24 h → daily backup to tape (off-site); 1 h → log shipping or hourly snapshots; near zero → synchronous replication. RPO decides <b>backup/replication frequency</b>.',
   '<b>RTO examples:</b> 72 h → tape at an off-site location; 12 h → tapes at a hot site; a few hours → data vault at a hot site; seconds/minutes → clustered production servers with bidirectional mirroring.',
   '<b>Sites:</b> hot site (running, fast), warm site (some equipment), cold site (just space; slow, cheap); DR site should be geographically distant (different region/country) to survive regional disasters.',
   '<b>Server clustering:</b> active–passive (standby takes over) or active–active (load shared); heartbeat detects failure.',
   '<b>BC vs DR vs backup:</b> backup = a copy; DR = technical recovery after disaster; BC = the full plan (people, processes, technology) to keep the business running.',
   '<b>Why common terms matter:</b> executives, IT, staff and partners must share one vocabulary so roles, targets and responsibilities are clear during an incident.'
  ],
  formula:[{f:'Maximum data loss ≈ RPO ; backup interval ≤ RPO',sym:[],ex:'RPO = 6 h → schedule backups/snapshots at least every 6 h. A failure just before the next backup loses up to 6 h of data.'}],
  mn:'<b>RPO = "Point" = how far Back you go (data loss). RTO = "Time" = how long until you\'re Open again (downtime).</b> "Point back, Time forward."',
  two:'RPO (Recovery Point Objective) is the point in time to which data must be recovered after an outage — the maximum tolerable data loss — and sets backup/replication frequency. RTO (Recovery Time Objective) is the time within which systems must be restored — the maximum tolerable downtime — and sets the recovery technology (tape, hot site, clustering). Disaster recovery restores IT to a consistent point; BC is the wider plan to keep the business running.',
  long:[['BC, DR, disaster restart definitions','one line each'],['RPO','definition, timeline diagram, examples (24 h, 1 h, zero)'],['RTO','definition, examples (72 h, 12 h, hours, seconds)'],['Sites and clusters','hot/warm/cold, data vault, active–passive/active–active'],['BC in view of backup planning','RPO → frequency, RTO → restore speed and media, off-site copies']],
  mistakes:[['Swapping RPO and RTO','RPO = data (looks back), RTO = time to recover (looks forward).'],['DR site in the same campus','Best DR site is in a different region/country (May 2026, Jul 2025 MCQ).']],
  check:[['Which two values decide a backup strategy?','Both RPO and RTO (May 2025 MCQ).'],['Disaster recovery is part of…?','BC (May 2026 MCQ).'],['Which needs near-zero RPO: synchronous replication or nightly tape?','Synchronous replication.']]
 },
 dg:[{svg:D.svg(700,170,`
  <line x1="40" y1="80" x2="660" y2="80" stroke="var(--muted)" stroke-width="2"/>
  <circle cx="200" cy="80" r="7" fill="var(--ok)"/>${D.txt(200,50,'Last good copy',{size:12,bold:true})}
  <circle cx="380" cy="80" r="9" fill="var(--bad)"/>${D.txt(380,50,'Disaster',{size:12,bold:true,color:'var(--bad)'})}
  <circle cx="580" cy="80" r="7" fill="var(--ok)"/>${D.txt(580,50,'Service back',{size:12,bold:true})}
  <rect x="200" y="100" width="180" height="30" fill="var(--dg-a4)" stroke="var(--dg-stroke)"/>${D.txt(290,115,'RPO (data lost)',{size:12,bold:true})}
  <rect x="380" y="100" width="200" height="30" fill="var(--dg-a1)" stroke="var(--dg-stroke)"/>${D.txt(480,115,'RTO (downtime)',{size:12,bold:true})}
  ${D.txt(290,152,'← look back',{size:11,color:'var(--muted)'})}${D.txt(480,152,'look forward →',{size:11,color:'var(--muted)'})}`,'RPO RTO'),cap:'RPO looks back from the disaster; RTO looks forward'}],
 qs:[{q:'Explain the advantages of business continuity in the view of backup planning.', m:'8 marks', a:'<p>BC sets RPO/RTO per application (from BIA) → backup frequency and granularity follow RPO; restore media and method follow RTO; off-site/DR copies protect against site loss; testing in the BC life cycle verifies restores. Advantages: minimal data loss, predictable recovery, compliance, prioritised recovery of critical apps, lower cost by matching protection to value. Add the RPO/RTO timeline.</p>'}]},

/* ------------------------------------------------------------------ */
{id:'bc-lifecycle', title:'BC Planning Life Cycle',
 sum:'The five stages: establish objectives, analyse, design and develop, implement, and train/test/assess/maintain.',
 syl:'BC Planning life cycle',
 imp:'M', why:'Core BC theory; feeds the BIA and failure-analysis questions (asked 2×). Never asked alone yet — a strong prediction.',
 L:{
  simple:'BC planning is not a one-time document; it is a loop of five stages: set goals, analyse risks and impact, design solutions, put them in place, then train people, test and keep the plan up to date.',
  terms:[['BC policy','The organisation\'s written rules and goals for continuity.'],['Contingency solution','A fallback way of working when the normal system is down.'],['DR drill','A practice run of the recovery plan.']],
  analogy:'Like an app\'s <b>release cycle</b>: define requirements → analyse → design → implement → test and maintain — then repeat every release. A BC plan that is never tested is like code that never ran in CI.',
  keys:[
   '<b>1. Establish objectives:</b> determine BC requirements, estimate scope and budget, select a BC team (internal + external experts), create BC policies.',
   '<b>2. Analyse:</b> collect information on data profiles, business processes, infrastructure dependencies and frequency of use; identify critical needs and assign recovery priorities; create a risk analysis; do a <b>Business Impact Analysis</b>; create a cost–benefit analysis for solutions; evaluate options.',
   '<b>3. Design and develop:</b> define team structure and roles; design data protection strategies and infrastructure; develop contingency solutions, emergency response procedures, and detailed recovery and restart procedures.',
   '<b>4. Implement:</b> implement risk-management and mitigation procedures (backup, replication, resource management); prepare the DR sites; implement redundancy to remove single points of failure.',
   '<b>5. Train, test, assess and maintain:</b> train employees; train recovery teams; test the plan regularly (drills); assess performance and limitations; update the plan for changes in the data centre and business.'
  ],
  formula:[],
  mn:'<b>"Every Ant Digs In Tunnels"</b> — <b>E</b>stablish objectives, <b>A</b>nalyse, <b>D</b>esign & develop, <b>I</b>mplement, <b>T</b>rain/test/assess/maintain. It is a <b>cycle</b> — draw it as a circle.',
  two:'The BC planning life cycle has five stages: establishing objectives (requirements, team, policy), analysing (data and process profiles, risk analysis, BIA, cost–benefit), designing and developing (strategies, contingency, emergency and recovery procedures), implementing (backup, replication, redundancy, DR site) and training, testing, assessing and maintaining the plan. It repeats as the business changes.',
  long:[['Why a life cycle','plans go stale; continuous improvement'],['Diagram','5-stage circle'],['Each stage','3–4 activities per stage'],['Link to BIA/failure analysis','both happen in Analyse'],['Conclusion','test regularly']],
  mistakes:[['Drawing it as a straight line','It is a cycle.'],['Putting BIA in "Implement"','BIA belongs to "Analyse".']],
  check:[['In which stage is a BIA done?','Analysing.'],['Name two activities of the last stage.','Train staff and recovery teams; test, assess and update the plan.'],['First stage?','Establishing objectives.']]
 },
 dg:[{svg:D.cycle(['Establish objectives','Analyse (risk, BIA)','Design & develop','Implement','Train, test, assess, maintain'],{center:'BC planning life cycle'}),cap:'The five-stage BC planning life cycle'}],
 qs:[{q:'Explain the BC planning life cycle with a neat diagram.', m:'8 marks', a:'<p>Draw the 5-stage cycle and list 3–4 activities under each stage (key points above).</p>'}]},

/* ------------------------------------------------------------------ */
{id:'failure-bia', title:'Failure Analysis (SPOF, Fault Tolerance) & Business Impact Analysis',
 sum:'Single points of failure, fault-tolerant design and the tasks of a business impact analysis — and how the two differ.',
 syl:'Failure Analysis, Business Impact Analysis',
 imp:'H', why:'Nov 2025 Q23b (BIA tasks), May 2026 Q23b (compare failure analysis and BIA), Jul 2024 (SPOF analysis), Nov 2024 MCQ (failure analysis).',
 L:{
  simple:'<b>Failure analysis</b> looks at the IT setup and finds every part whose failure would stop the service (a <b>single point of failure</b>, SPOF), then adds redundancy. <b>Business impact analysis (BIA)</b> looks at the business and asks: if this process stops, how much does it cost per hour, how fast must it be back (RTO), and how much data can we lose (RPO)?',
  terms:[['SPOF','Single Point Of Failure — one component whose failure makes the whole system unavailable.'],['Fault tolerance','The ability to keep working when a component fails, through redundancy.'],['NIC teaming','Grouping two network cards so if one fails the other carries the traffic.'],['Maximum tolerable outage','The longest time a business process can be down before damage is unacceptable.']],
  analogy:'Failure analysis = finding that your app has <b>one backend server and one database</b> (SPOFs) and adding a second region. BIA = the product manager asking "if checkout is down for an hour, we lose ₹5 lakh; if the \'about us\' page is down, we lose nothing" — so checkout gets the expensive protection.',
  keys:[
   '<b>SPOFs in a typical setup:</b> single server, single HBA/NIC, single cable, single switch, single array controller/port, single array, single site.',
   '<b>Fault-tolerant fixes:</b> clustered servers; redundant HBAs with multipathing; NIC teaming; dual switches/fabrics; RAID + hot spares; dual array controllers and power supplies; remote replication to a second site; VMs with HA/live migration.',
   '<b>BIA tasks (EMC):</b> (1) determine the business areas; (2) for each area identify key business processes critical to operation; (3) determine the attributes of each process: applications, databases, hardware and software it needs; (4) estimate the cost of failure for each process; (5) calculate the maximum tolerable outage and define RTO/RPO for each process; (6) establish the minimum resources required to operate; (7) determine recovery strategies and their cost; (8) optimise the BC strategy against business priorities.',
   '<b>How BIA builds resilience:</b> ranks processes by impact so money goes to the most critical ones, gives recovery order, sets measurable targets, and exposes dependencies (a "minor" system that a critical process needs).',
   '<b>Failure analysis vs BIA:</b> technical vs business; components vs processes; output = redundancy design vs RTO/RPO, priorities and budget.'
  ],
  more:`<table><tr><th></th><th>Failure analysis</th><th>Business impact analysis</th></tr>
<tr><td>Looks at</td><td>IT components and paths</td><td>Business processes</td></tr>
<tr><td>Question</td><td>What can fail and stop service?</td><td>What does an outage cost?</td></tr>
<tr><td>Method</td><td>Map the I/O path, find SPOFs</td><td>Interviews, cost/hour, dependencies</td></tr>
<tr><td>Output</td><td>Redundant, fault-tolerant design</td><td>RTO/RPO, priorities, BC budget</td></tr>
<tr><td>Done by</td><td>IT/infrastructure team</td><td>Business + IT + management</td></tr></table>`,
  formula:[],
  mn:'BIA tasks <b>"Areas → Processes → Attributes → Cost → Outage(RTO) → Minimum resources → Strategies → Optimise"</b> = "<b>A P A C O M S O</b>" → "<b>A</b> <b>P</b>izza <b>A</b>pp <b>C</b>an\'t <b>O</b>pen? <b>M</b>ake <b>S</b>ervers <b>O</b>nline!"',
  two:'Failure analysis identifies single points of failure in the IT infrastructure (server, HBA, cable, switch, array, site) and removes them with redundancy such as clustering, multipathing, RAID and replication. Business impact analysis identifies critical business processes, their supporting systems, the cost of their downtime and their maximum tolerable outage, to set RTO/RPO and prioritise BC investment.',
  long:[['Failure analysis','SPOF definition, diagram of a path with SPOFs'],['Fault-tolerant design','diagram with redundant components + list'],['BIA definition and tasks','8 tasks with "need" for each'],['How BIA gives resilience','priorities, recovery order, targets, dependencies'],['Comparison table','failure analysis vs BIA']],
  mistakes:[['Treating BIA as technical','BIA is business-focused: processes, money, RTO/RPO.'],['Forgetting the site as a SPOF','A whole data centre is a SPOF without a DR site.']],
  check:[['How is failure analysed in BC?','By identifying and addressing weaknesses (SPOFs) in systems to prevent future failures (Nov 2024 MCQ).'],['Output of a BIA?','RTO/RPO per process, priorities, cost of downtime, recovery strategy.'],['Fix for a single HBA SPOF?','Second HBA + multipathing software (automatic path failover).']]
 },
 dg:[{svg:D.compare({title:'With single points of failure',items:['1 server','1 HBA, 1 cable','1 switch','1 array port / controller','1 site']},{title:'Fault-tolerant',items:['Clustered servers (heartbeat)','2 HBAs + multipathing','2 switches / fabrics','Dual controllers, RAID + hot spare','Replication to a DR site']},{mid:'→'}),cap:'Removing single points of failure'},
     {svg:D.flow(['Business areas','Key processes','Process attributes (apps, DBs, HW)','Cost of failure','Max outage → RTO/RPO','Minimum resources','Recovery strategies & cost','Optimise BC strategy'],{cols:4,bw:150,bh:62}),cap:'BIA tasks'}],
 qs:[
  {q:'Business Impact Analysis includes a set of tasks — list and brief the need for every task. Discuss how these tasks help identify critical business functions and ensure resilience.', m:'8 marks', a:'<p>See the <a href="solved.html?u=3">Unit 3 solved page</a> (Nov 2025 Q23b).</p>'},
  {q:'Compare and contrast failure analysis and business impact analysis.', m:'8 marks', a:'<p>See the <a href="solved.html?u=3">Unit 3 solved page</a> (May 2026 Q23b).</p>'}
 ]},

/* ------------------------------------------------------------------ */
{id:'path-failover', title:'Automatic Path Failover (Multipathing)',
 sum:'How multipathing software detects a failed path between host and storage and moves I/O to a surviving path, plus load balancing.',
 syl:'Automatic Path fail over',
 imp:'M', why:'MCQs in Nov 2024 (purpose of automatic path failover) and May 2026 (multipathing improves availability). Short-note candidate.',
 L:{
  simple:'A server usually reaches its storage through one path (HBA → cable → switch → array port). If any piece breaks, I/O stops. With <b>multipathing</b>, the server has two or more paths; special software watches them and, when one fails, <b>automatically</b> sends I/O down another path — users don\'t notice.',
  terms:[['Path','One complete route from host HBA through the network to an array port and LUN.'],['Multipathing software','Host software (e.g. EMC PowerPath, Linux DM-Multipath, Windows MPIO) that manages several paths to the same LUN.'],['Failback','Returning I/O to the repaired path.'],['Active–active / active–passive','Both paths carry I/O / one path waits as standby.']],
  analogy:'Like your phone switching from <b>Wi-Fi to mobile data</b> automatically when Wi-Fi drops — your download continues. Android\'s connectivity manager is the "multipathing software".',
  keys:[
   '<b>Needs:</b> at least two HBAs/NICs, redundant switches/fabrics, two array ports/controllers, and multipathing software.',
   '<b>How failover works:</b> software detects I/O errors/timeouts on a path → marks it dead → re-sends pending I/O on a surviving path → periodically tests the dead path → fails back when repaired.',
   '<b>Load balancing:</b> in active–active mode the software spreads I/O across paths (round-robin, least-queue), improving performance.',
   '<b>Benefit:</b> removes the host-to-storage path as a single point of failure; higher availability; non-disruptive maintenance (take one switch down for upgrade).',
   '<b>In virtual environments:</b> the hypervisor provides multipathing for datastores; VMs inherit it.'
  ],
  formula:[],
  mn:'<b>"Detect → Divert → Retry → Return"</b> (D-D-R-R): detect failure, divert I/O, retry the dead path, return (failback).',
  two:'Automatic path failover is a multipathing function in which host software (e.g. PowerPath, MPIO) manages multiple physical paths between a host and a storage LUN. When a path component (HBA, cable, switch, array port) fails, I/O is automatically redirected to a surviving path without disrupting applications; paths can also be load-balanced.',
  long:[['Problem','single path = SPOF'],['Components needed','dual HBAs, fabrics, array ports, software'],['Failover process','steps + diagram'],['Load balancing and failback','modes'],['Benefits','availability, maintenance, performance']],
  mistakes:[['"Failover needs an admin to switch paths"','It is automatic, done by software.'],['Multipathing improves CPU speed','It improves availability (May 2026 MCQ).']],
  check:[['Purpose of automatic path failover?','Maintain continuous data access by switching to a backup path on failure (Nov 2024 MCQ).'],['Name one multipathing product.','EMC PowerPath (or MPIO, DM-Multipath).'],['What is failback?','Moving I/O back to the repaired path.']]
 },
 dg:[{svg:D.graph({w:720,h:240,label:'multipath',nodes:[
   {id:'h',x:80,y:120,shape:'rect',w:120,h:120,label:'Host + multipathing software',f:1,bold:true},
   {id:'a1',x:230,y:70,shape:'rect',w:70,h:36,label:'HBA 1',f:2},{id:'a2',x:230,y:170,shape:'rect',w:70,h:36,label:'HBA 2',f:2},
   {id:'s1',x:400,y:70,shape:'rect',w:100,h:40,label:'Switch A ✗',f:'var(--bad-soft)'},{id:'s2',x:400,y:170,shape:'rect',w:100,h:40,label:'Switch B',f:5},
   {id:'p',x:620,y:120,shape:'rect',w:140,h:110,label:'Array: port A, port B → LUN',f:3}],
  edges:[['a1','s1','',{dash:true}],['s1','p','',{dash:true}],['a2','s2','I/O moved here'],['s2','p']],
  notes:[{x:360,y:225,t:'Path A fails → software reroutes I/O to path B automatically',max:70}]}),cap:'Automatic path failover'}],
 qs:[{q:'Write a short note on automatic path failover.', m:'4 marks', a:'<p>Definition, requirements, failover steps, load balancing, benefit (removes path SPOF) + diagram.</p>'}]},

/* ------------------------------------------------------------------ */
{id:'backup-granularity', title:'Backup Purpose, Granularity and Restore',
 sum:'Why we back up (DR, operational restore, archive), full / incremental / cumulative (differential) backups, synthetic full, restore sets, and backup frequency.',
 syl:'Backup granularities',
 imp:'H', why:'Nov 2025 Part C Q27 (granularity + incremental vs cumulative restore), Nov 2024 Q23b, May 2025 Q23b (granularity + frequency for e-commerce); MCQs on incremental and BMR, space-efficient backup, granularity meaning.',
 L:{
  simple:'<b>Backup</b> is an extra copy of data kept so it can be restored if the original is lost or corrupted. <b>Granularity</b> means how much data each backup copies: <b>full</b> (everything), <b>incremental</b> (only what changed since the <i>last backup of any type</i>) or <b>cumulative/differential</b> (everything changed since the <i>last full</i>).',
  terms:[['Full backup','Copies all selected data every time. Slow backup, fastest restore.'],['Incremental','Copies data changed since the last backup (full or incremental). Fastest, smallest backup; slowest restore (needs the full + every incremental).'],['Cumulative (differential)','Copies data changed since the last full. Grows daily; restore needs only the full + the latest cumulative.'],['Synthetic full','A full backup built on the backup server from a previous full + incrementals, without reading the production system.'],['Backup window','The time slot allowed for backups without disturbing users.']],
  analogy:'Your Android project in <b>Git</b>: a <b>full</b> backup is zipping the whole repo daily. <b>Incremental</b> is like each day\'s commit diff (to rebuild Friday you replay Monday + every day). <b>Cumulative</b> is like a single diff against Monday\'s snapshot each day (to rebuild Friday you need Monday + Friday\'s diff only).',
  keys:[
   '<b>Purposes of backup:</b> disaster recovery (restore after site/system loss, meets RPO/RTO), operational recovery (restore a deleted file or corrupted DB), archival (long-term retention for compliance).',
   '<b>Three granularity levels:</b> full, incremental, cumulative (differential). Plus synthetic (constructed) full.',
   '<b>Trade-off:</b> backup speed/space: incremental best → cumulative → full. Restore speed: full best → cumulative → incremental.',
   '<b>Restore with incrementals:</b> last full + <b>every</b> incremental after it, in order.',
   '<b>Restore with cumulative:</b> last full + <b>only the latest</b> cumulative.',
   '<b>Backup frequency</b> is set by RPO and data change rate: e.g. e-commerce site — weekly full on Sunday night, daily cumulative/incremental at low-traffic hours, transaction logs every 15 minutes (or continuous replication), monthly copy to archive.',
   '<b>Other methods:</b> hot (online) vs cold (offline) backup; <b>bare-metal recovery (BMR)</b> — restores OS, apps and data onto a new empty machine; consistency of open files (snapshots, DB backup agents).'
  ],
  more:`<table><tr><th></th><th>Full</th><th>Incremental</th><th>Cumulative (differential)</th></tr>
<tr><td>Copies</td><td>All data</td><td>Changes since last backup (any type)</td><td>Changes since last full</td></tr>
<tr><td>Backup time / space</td><td>Most</td><td>Least</td><td>Grows each day</td></tr>
<tr><td>Restore needs</td><td>1 set</td><td>Full + all incrementals</td><td>Full + latest cumulative</td></tr>
<tr><td>Restore speed</td><td>Fastest</td><td>Slowest</td><td>Medium</td></tr></table>`,
  formula:[{f:'Restore sets: Incremental = 1 full + n incrementals ; Cumulative = 1 full + 1 cumulative',sym:[['n','incremental backups taken since the last full']],ex:'Nov 2025 Q27: full on Monday evening; changes Tue, Wed, Thu; corruption Friday morning. Incremental: restore Mon full + Tue + Wed + Thu = <b>4 sets</b>. Cumulative: restore Mon full + Thu cumulative = <b>2 sets</b>.'}],
  mn:'<b>"Incremental = Instalments"</b> (pay every instalment to get it all back). <b>"Cumulative = Catch-up"</b> (one catch-up file has everything since the full). Granularity <b>"F-I-C" = "Full, Incremental, Cumulative"</b>.',
  two:'Backup granularity is the level of data captured by each backup. A full backup copies all data; an incremental backup copies data changed since the last backup of any type; a cumulative (differential) backup copies data changed since the last full backup. Incremental backups are fastest and smallest but restoring needs the full plus every incremental; cumulative restore needs only the full plus the latest cumulative.',
  long:[['Backup and its purposes','DR, operational, archival'],['Granularity levels','full, incremental, cumulative — diagram of the week'],['Comparison table','copies, time, space, restore'],['Restore scenario','work out the sets for the given days'],['Frequency/strategy','based on RPO, change rate, backup window (e.g. e-commerce)'],['Conclusion','choose by RPO/RTO']],
  mistakes:[['Mixing incremental and differential','Incremental = since last backup; cumulative/differential = since last full.'],['Restoring only the last incremental','You need the full and every incremental since it.'],['"Cumulative is faster to back up than incremental"','Cumulative grows each day; incremental is smaller.']],
  check:[['Which backup is most space-efficient?','Incremental (May 2025 MCQ).'],['Which backup is faster than full but slower to restore?','Incremental (Nov 2025 MCQ).'],['BMR stands for?','Bare Metal Recovery (Nov 2025 MCQ).']]
 },
 dg:[{svg:D.svg(720,210,`
  ${D.txt(60,20,'Day',{bold:true,size:12})}${['Mon','Tue','Wed','Thu','Fri'].map((d,i)=>D.txt(150+i*120,20,d,{bold:true,size:12})).join('')}
  ${D.txt(60,70,'Incremental',{bold:true,size:12})}${D.box(105,50,90,40,'Full',{fill:3,size:12,bold:true})}${D.box(225,50,90,40,'Tue changes',{fill:2,size:11})}${D.box(345,50,90,40,'Wed changes',{fill:2,size:11})}${D.box(465,50,90,40,'Thu changes',{fill:2,size:11})}${D.box(585,50,90,40,'Restore: 4 sets',{fill:'var(--bad-soft)',size:11,bold:true})}
  ${D.txt(60,140,'Cumulative',{bold:true,size:12})}${D.box(105,120,90,40,'Full',{fill:3,size:12,bold:true})}${D.box(225,120,90,40,'Tue',{fill:4,size:11})}${D.box(345,120,90,40,'Tue+Wed',{fill:4,size:11})}${D.box(465,120,90,40,'Tue+Wed+Thu',{fill:4,size:11})}${D.box(585,120,90,40,'Restore: 2 sets',{fill:'var(--ok-soft)',size:11,bold:true})}
  ${D.txt(380,190,'Fri morning corruption: incremental needs Mon+Tue+Wed+Thu; cumulative needs Mon+Thu',{size:11.5,color:'var(--muted)',max:110})}`,'backup granularity'),cap:'Incremental vs cumulative over a week'}],
 qs:[
  {q:'What is backup granularity? Explain its three levels. Differentiate incremental and cumulative restoration for: Monday evening full backup; files added/modified Tue, Wed, Thu; Friday morning restore after corruption.', m:'15 marks', a:'<p>See the <a href="solved.html?u=3">Unit 3 solved page</a> (Nov 2025 Q27).</p>'},
  {q:'Examine backup granularity and identify the frequency of backup in an e-commerce site.', m:'8 marks', a:'<p>Granularity levels + table; e-commerce: orders/payments DB needs RPO of minutes → continuous log shipping/replication + daily incremental + weekly full (Sunday 2–5 a.m. low traffic); catalog/images change less → weekly full + daily incremental; logs → daily; monthly copy to archive/off-site; test restores monthly. Justify with RPO/RTO and backup window.</p>'}
 ]},

/* ------------------------------------------------------------------ */
{id:'backup-ops', title:'Backup Architecture, Operations, Topologies and Targets',
 sum:'Backup client, server, storage node and device; step-by-step backup and restore operations; direct-attached, LAN-based, SAN-based and mixed topologies; backup in NAS (NDMP); tape, disk and virtual tape targets; deduplication.',
 syl:'Backup (methods, architecture, operations) — part of BC and backup',
 imp:'H', why:'May 2026 Q23a (backup & restore steps with diagram), May 2025 Q23a (architecture + topologies), Jul 2024/Nov 2023 (backup & restore steps); MCQ on dedup.',
 L:{
  simple:'A backup system has a <b>backup server</b> (the boss with the schedule and catalogue), <b>backup clients</b> (agents on the machines being protected), a <b>storage node</b> (writes to the backup device) and the <b>backup device</b> (tape library, disk, virtual tape). Data can flow over the LAN, over the SAN, or directly.',
  terms:[['Backup catalogue','The backup server\'s database of what was backed up, when, and on which media.'],['Storage node','The machine that controls the backup device and writes data to it.'],['VTL (Virtual Tape Library)','Disk storage that pretends to be a tape library so old backup software works, but faster.'],['NDMP','Network Data Management Protocol — lets a NAS back up directly to tape/disk without sending data through a server.'],['Deduplication','Storing only one copy of repeated data chunks to save space and bandwidth.']],
  analogy:'Like <b>Google Photos backup</b>: the app on your phone is the <b>client</b>; Google\'s service that schedules and remembers what\'s uploaded is the <b>server + catalogue</b>; the data centre machines writing to disks are the <b>storage node</b>; the disks are the <b>backup device</b>. Not uploading a photo that is already there is <b>deduplication</b>.',
  keys:[
   '<b>Backup operation (7 steps):</b> (1) backup server starts the scheduled backup; (2) server gets backup-related info (what, where) from the catalogue; (3) server tells the storage node to load backup media; (4) server tells the clients to send their data; (5) clients send data to the storage node; (6) storage node writes data to the backup device and sends metadata/media info to the server; (7) server updates the catalogue and records status.',
   '<b>Restore operation:</b> (1) restore is started from the client or server; (2) server scans the catalogue to find which media hold the data; (3) server tells the storage node to load the media; (4) storage node reads the data and sends it to the client; (5) client writes the data; (6) server updates the catalogue/logs the restore.',
   '<b>Topologies:</b> <b>direct-attached</b> (device attached to the client; no LAN traffic); <b>LAN-based</b> (clients send data over the LAN to the storage node — uses LAN bandwidth); <b>SAN-based / LAN-free</b> (data goes over the SAN to a shared device; only metadata on LAN); <b>mixed</b>.',
   '<b>Backup in NAS:</b> server-based (data read through an application server — slow), serverless (backup host mounts the share), <b>NDMP 2-way</b> (NAS head sends directly to an attached device), <b>NDMP 3-way</b> (NAS head sends over the network to another NAS\'s device).',
   '<b>Targets:</b> tape (cheap, portable, sequential, slow restore, wear); disk (fast backup and restore, random access, costlier); VTL (disk emulating tape, no mechanical delays).',
   '<b>Deduplication:</b> file-level or sub-file (chunk) level; <b>source-based</b> (at the client; saves network) or <b>target-based</b> (at the backup device; no client load); inline or post-process.'
  ],
  formula:[{f:'Deduplication ratio = data before dedup ÷ data stored after dedup',sym:[],ex:'10 TB of backups stored as 1 TB → ratio <b>10:1</b> (90% saving).'}],
  mn:'Architecture <b>"C-S-N-D" = "Clients Send, Node Dumps"</b>: <b>C</b>lient, <b>S</b>erver (+ catalogue), storage <b>N</b>ode, <b>D</b>evice. Topologies <b>"D-L-S-M" = "Don\'t Lose Saved Memes"</b>: Direct, LAN, SAN, Mixed.',
  two:'A backup system consists of backup clients, a backup server that holds the schedule and catalogue, storage nodes and backup devices. In a backup, the server reads the catalogue, has the storage node load media, and instructs clients to send data, which the storage node writes before the catalogue is updated; restore reverses this using the catalogue to locate media. Topologies are direct-attached, LAN-based, SAN-based and mixed.',
  long:[['Architecture','client, server/catalogue, storage node, device — diagram'],['Backup operation','7 numbered steps on the diagram'],['Restore operation','6 steps'],['Topologies','direct, LAN, SAN, mixed — small diagram each + pros/cons'],['Targets and dedup','tape vs disk vs VTL table; source vs target dedup']],
  mistakes:[['Client writes directly to tape in LAN-based backup','In LAN-based backup, data goes from client over the LAN to the storage node, which writes to the device.'],['Forgetting the catalogue','The restore cannot find data without the catalogue — always draw it.']],
  check:[['Which component tracks what was backed up and where?','The backup server\'s catalogue.'],['Which topology keeps backup data off the LAN?','SAN-based (LAN-free).'],['What reduces storage by removing redundant data?','Data deduplication (May 2025 MCQ).']]
 },
 dg:[{svg:D.graph({w:760,h:270,label:'backup architecture',nodes:[
   {id:'s',x:380,y:40,shape:'rect',w:200,h:50,label:'Backup server + catalogue',f:4,bold:true},
   {id:'c1',x:90,y:150,shape:'rect',w:120,h:44,label:'Backup client 1',f:1},{id:'c2',x:90,y:225,shape:'rect',w:120,h:44,label:'Backup client 2',f:1},
   {id:'n',x:400,y:190,shape:'rect',w:140,h:56,label:'Storage node',f:2,bold:true},
   {id:'d',x:650,y:190,shape:'rect',w:150,h:60,label:'Backup device (tape / disk / VTL)',f:3}],
  edges:[['s','c1','4 send data',{bend:30}],['s','n','3 load media'],['c1','n','5 data'],['c2','n','5 data'],['n','d','6 write'],['n','s','6 metadata → 7 catalogue',{bend:60}]],
  notes:[{x:640,y:40,t:'1 start · 2 read catalogue',max:30}]}),cap:'Backup architecture and the 7-step backup operation'},
  {svg:D.tree('Backup topologies',[{t:'Direct-attached',leaves:['Device on client','No LAN load','Not shared']},{t:'LAN-based',leaves:['Client → LAN → node','Uses LAN bandwidth','Cheap']},{t:'SAN-based',leaves:['LAN-free data path','Shared device on SAN','Fast']},{t:'Mixed',leaves:['LAN for small clients','SAN for big servers']}]),cap:'Backup topologies'}],
 qs:[
  {q:'Describe the steps in backup and restore operations with a diagram.', m:'8 marks', a:'<p>See the <a href="solved.html?u=3">Unit 3 solved page</a> (May 2026 Q23a).</p>'},
  {q:'Illustrate the architecture of backup and recovery and the different backup topologies.', m:'8 marks', a:'<p>Architecture diagram + roles; then direct-attached, LAN-based, SAN-based, mixed — each with a small diagram, data path and one pro/con.</p>'},
  {q:'Explain the importance of backup in NAS environments.', m:'12 marks (2018)', a:'<p>NAS holds shared business files → backup needed for deletion, corruption, ransomware, DR. Methods: server-based, serverless, NDMP 2-way, NDMP 3-way (diagrams), snapshots, replication; pros/cons table.</p>'}
 ]},

/* ------------------------------------------------------------------ */
{id:'backup-virtual', title:'Backup in Virtual Environments, Archived Data and Sensitive Information',
 sum:'Guest-level vs image-level (proxy) backup of VMs, snapshots and changed-block tracking, restore options, backup of archived data, and protecting sensitive data (encryption, access control, compliance).',
 syl:'T8: Use backup techniques for archived data; T9: Implement appropriate backup and restore model in virtual environments for sensitive information',
 imp:'H', why:'Part C twice: Nov 2024 Q26 (backup/restore plan for a virtual environment with sensitive data) and Jul 2025 Q27 (backup processes in AWS for a virtual environment with sensitive data).',
 L:{
  simple:'Virtual machines are just files on shared storage, so we can back them up in two ways: <b>inside</b> each VM like a normal computer (guest-level), or from <b>outside</b> by taking a snapshot of the whole VM image (image-level). For sensitive data we add <b>encryption, strict access control and compliance rules</b>. Archived data needs long-term, tamper-proof, cheap storage.',
  terms:[['Guest-level backup','A backup agent runs inside each VM.'],['Image-level backup','The hypervisor snapshots the VM and a backup proxy copies the whole virtual disk.'],['Snapshot','A point-in-time image of a VM or volume.'],['Changed Block Tracking (CBT)','The hypervisor remembers which blocks changed, so incremental image backups copy only those.'],['Immutable backup','A backup copy that cannot be changed or deleted until its retention ends (protects against ransomware).']],
  analogy:'Like an <b>Android emulator snapshot</b> in Android Studio: you can save the whole emulator state in one click (image-level) instead of backing up each app\'s data inside it (guest-level). Restoring the snapshot brings the entire "phone" back instantly.',
  keys:[
   '<b>Guest-level:</b> agent in every VM; file-level restore easy; but heavy CPU/IO load on the host when many VMs back up together; many agents to manage.',
   '<b>Image-level (proxy-based):</b> hypervisor takes a snapshot → backup proxy reads the virtual disk (over SAN/network) → writes to backup storage → snapshot removed; uses CBT for incrementals; no agent per VM; can restore the full VM, a single disk, or single files.',
   '<b>Restore options:</b> full VM restore, instant recovery (run VM directly from backup storage), file-level restore, restore to a different host/cloud.',
   '<b>Sensitive information:</b> encrypt data in transit (TLS) and at rest (AES-256, keys in a KMS); role-based access control and MFA for backup consoles; separation of duties; audit logs; immutable/air-gapped copies; data masking for test restores; retention per law (HIPAA, GDPR, India DPDP Act); regular restore testing; 3-2-1 rule (3 copies, 2 media, 1 off-site).',
   '<b>Cloud (e.g. AWS) version:</b> EBS snapshots / AWS Backup plans for EC2 and RDS; S3 with versioning and Object Lock (immutable); cross-region copy for DR; KMS encryption; IAM least privilege; lifecycle to S3 Glacier for archives; CloudTrail auditing.',
   '<b>Archived data (T8):</b> archive = move inactive, fixed data to cheaper long-term storage (CAS/object, tape, cloud archive) with retention policies; backup the archive too (or replicate it), verify integrity with hashes, plan media/format migration, keep an index for search.'
  ],
  more:`<table><tr><th></th><th>Backup</th><th>Archive</th></tr>
<tr><td>Purpose</td><td>Recover from loss/corruption</td><td>Long-term retention, compliance, free primary space</td></tr>
<tr><td>Data</td><td>Active, changing copies</td><td>Inactive, fixed (original moved)</td></tr>
<tr><td>Retention</td><td>Days–months (rotating)</td><td>Years–decades</td></tr>
<tr><td>Media</td><td>Disk, VTL, tape</td><td>CAS/object, tape, cloud archive (Glacier)</td></tr>
<tr><td>Search</td><td>By backup date/job</td><td>By content/metadata</td></tr></table>`,
  formula:[],
  mn:'Sensitive-data backup <b>"E-A-R-T-H"</b>: <b>E</b>ncrypt, <b>A</b>ccess control (RBAC/MFA), <b>R</b>etention & compliance, <b>T</b>est restores, <b>H</b>ide a copy off-site/immutable. VM backup <b>"Snap → Proxy → Copy → Release"</b>.',
  two:'VMs can be backed up at guest level (an agent inside each VM) or image level, where the hypervisor snapshots the VM and a backup proxy copies the virtual disks, using changed-block tracking for incrementals and allowing full-VM or file-level restore. For sensitive data the backup plan adds encryption in transit and at rest, role-based access, immutable off-site copies, audit trails, compliance-based retention and regular restore tests.',
  long:[['Challenges of VM backup','shared resources, many VMs, consistency'],['Guest-level vs image-level','diagram + comparison'],['Backup and restore workflow','snapshot → proxy → storage → catalogue; restore options'],['Protecting sensitive information','encryption, access control, compliance, immutability, 3-2-1'],['Cloud/AWS mapping or archive plan','as asked'],['Testing and monitoring','restore drills, alerts, reports']],
  mistakes:[['Calling a snapshot a backup','A snapshot on the same storage is lost with that storage; copy it elsewhere.'],['Forgetting key management','Encryption is only as safe as where the keys are kept (KMS, separate from backups).']],
  check:[['What lets image-level incrementals copy only changed blocks?','Changed Block Tracking (CBT).'],['Critical aspect of backing up archived data?','Ensuring the data remains accessible and recoverable over time (Nov 2024 MCQ).'],['State the 3-2-1 rule.','3 copies of data, on 2 different media, 1 copy off-site.']]
 },
 dg:[{svg:D.flow(['Hypervisor snapshots VM','Backup proxy reads virtual disk (CBT)','Encrypt (AES-256, KMS keys)','Write to backup storage (dedup)','Replicate off-site / immutable copy','Update catalogue, release snapshot'],{cols:3,bw:200,bh:60}),cap:'Image-level backup of a VM holding sensitive data'}],
 qs:[
  {q:'Create a comprehensive plan for implementing a backup and restore model in a virtual environment, focusing on sensitive information including encryption, access control and regulatory compliance.', m:'15 marks', a:'<p>See the <a href="solved.html?u=3">Unit 3 solved page</a> (Nov 2024 Q26).</p>'},
  {q:'Relate the different backup processes in AWS for a virtual environment that deals with sensitive information.', m:'15 marks', a:'<p>See the <a href="solved.html?u=3">Unit 3 solved page</a> (Jul 2025 Q27).</p>'}
 ]}
],
flashcards:[
 ['ESI','Electronically stored information: email, documents, databases, chats, logs, metadata.'],
 ['Spoliation','Destroying, altering or failing to preserve evidence.'],
 ['FRCP rule for meet and confer','Rule 26(f).'],
 ['Rule 37(e)','Safe harbour (2006) / measures and sanctions for lost ESI (2015).'],
 ['Not reasonably accessible ESI','Rule 26(b)(2)(B) — undue burden or cost (e.g. old backup tapes).'],
 ['FRE admissibility checks','Relevant (401), authentic (901/902), original (1001), hearsay exception (803(6)), privilege (502).'],
 ['Legal test to produce data','Possession, custody or control.'],
 ['BC definition','Enterprise-wide process to mitigate impact of planned and unplanned downtime.'],
 ['IA formula','MTBF ÷ (MTBF + MTTR) = uptime ÷ (uptime + downtime).'],
 ['MTBF / MTTR','Uptime ÷ failures / downtime ÷ failures.'],
 ['Four nines downtime per year','52.56 minutes.'],
 ['Consequences of downtime','Lost productivity, lost revenue, poor financial performance, damaged reputation.'],
 ['RPO','Max tolerable data loss (point in time to recover to) → backup frequency.'],
 ['RTO','Max tolerable downtime → recovery technology.'],
 ['BC life cycle','Establish objectives → Analyse → Design & develop → Implement → Train, test, assess, maintain.'],
 ['SPOF','Single component whose failure stops the service.'],
 ['BIA output','Critical processes, cost of downtime, RTO/RPO, priorities, recovery strategy.'],
 ['Automatic path failover','Multipathing software reroutes I/O to a surviving path.'],
 ['Backup granularity levels','Full, incremental, cumulative (differential).'],
 ['Incremental restore','Last full + every incremental since.'],
 ['Cumulative restore','Last full + latest cumulative.'],
 ['BMR','Bare Metal Recovery.'],
 ['Backup architecture','Client, server (catalogue), storage node, backup device.'],
 ['Backup topologies','Direct-attached, LAN-based, SAN-based, mixed.'],
 ['NDMP','Lets NAS back up directly to a device (2-way / 3-way).'],
 ['VM backup types','Guest-level (agent) and image-level (proxy + snapshot + CBT).'],
 ['3-2-1 rule','3 copies, 2 media types, 1 off-site.']
],
quiz:[
 {p:'N25',no:9,q:'Which best defines Electronically Stored Information in legal proceedings?',o:['Handwritten documents in a cabinet','Digital data such as emails, documents, databases and metadata stored on electronic devices','Paper copies of contracts','Physical storage media'],a:1,why:'ESI = digital information including metadata.'},
 {p:'N25',no:10,q:'Downtime results in (i) loss of productivity (ii) loss of revenue (iii) poor financial performance',o:['(i) only','(i) & (ii)','(i), (ii) & (iii)','(ii) & (iii)'],a:2,why:'All three (plus reputation damage).'},
 {p:'N25',no:11,q:'In backup methods, BMR refers to',o:['Backup mode recovery','Bare model recovery','Backup metal recovery','Bare metal recovery'],a:3,why:'Restoring OS + apps + data onto bare hardware.'},
 {p:'N25',no:12,q:'___ backup is much faster than a full backup but takes longer to restore.',o:['Incremental','Cumulative','Replicative','Non-cumulative'],a:0,why:'Incremental copies least, but restore needs all incrementals.'},
 {p:'M26',no:9,q:'Multipathing improves the functionality of',o:['Availability','CPU speed','Printer access','Monitor resolution'],a:0,why:'Removes the path as a single point of failure.'},
 {p:'M26',no:10,q:'Business continuity ensures the working of',o:['Business operations during failure','Continuous CPU','Network speed','Power supply'],a:0,why:'Definition of BC.'},
 {p:'M26',no:11,q:'Backup granularity refers to',o:['Disk size','CPU speed','Backup speed','Level of data selection'],a:3,why:'How much data each backup captures (full/incr/cumulative).'},
 {p:'M26',no:12,q:'Disaster recovery is a part of',o:['BC','RAID','NAS','CAS'],a:0,why:'DR sits inside the BC plan.'},
 {p:'M26',no:14,q:'Incremental backup copies',o:['All data','Cache','OS only','Changed data since last backup'],a:3,why:'Definition.'},
 {p:'M26',no:15,q:'Which qualifies as the best DR site?',o:['Same city','Same campus','Same country','Different country'],a:3,why:'Distance protects against regional disasters (Jul 2025 Q9 same).'},
 {p:'M25',no:4,q:'A method of reducing storage needs by eliminating redundant data is',o:['Data snapshot','Data compression','Data deduplication','Data encryption'],a:2,why:'Dedup stores one copy of repeated data.'},
 {p:'M25',no:9,q:'Without this practice, backing up data is virtually useless.',o:['Data archival','Data retrieval','Data quality assurance','Data recovery'],a:3,why:'Backups exist to be recovered — test restores.'},
 {p:'M25',no:11,q:'Which backup technique is most space-efficient?',o:['Full','Half','Incremental','Differential'],a:2,why:'Copies only changes since the last backup.'},
 {p:'M25',no:12,q:'To decide a backup strategy, which should you consider?',o:['RPO','RTO','Both RPO & RTO','Neither'],a:2,why:'RPO sets frequency, RTO sets restore method.'},
 {p:'M25',no:13,q:'The quality measured by MTBF is',o:['Tolerance','Lifetime','Reliability','Quality'],a:2,why:'Longer time between failures = more reliable.'},
 {p:'J25',no:10,q:'Precautions taken so that the effects of a disaster are minimised are called',o:['Data retrieval','Disaster recovery','Archive','Replication'],a:1,why:'DR planning minimises disaster impact.'},
 {p:'J25',no:12,q:'A system has MTBF of 100,000 hours and MTTR of 30 minutes. Average downtime per year?',o:['1.8 minutes','2.6 minutes','18 minutes','30 minutes'],a:1,why:'8,760/100,000 × 30 min = 2.63 min.'},
 {p:'N24',no:9,q:'Spoliation in legal proceedings pertains to',o:['Creating new evidence','Transferring evidence across jurisdictions','Preserving digital evidence','Intentional destruction or alteration of evidence'],a:3,why:'Spoliation = spoiling evidence.'},
 {p:'N24',no:10,q:'Purpose of Automatic Path Failover?',o:['Maintain continuous data access by switching to a backup path on failure','Reduce storage cost','Improve GUI','Increase transfer speed'],a:0,why:'Failover keeps I/O flowing.'},
 {p:'N24',no:11,q:'Critical aspect of a backup technique for archived data',o:['Compressing to save space','Encrypting','Ensuring data remains accessible and recoverable over time','Multiple copies'],a:2,why:'Archives must stay readable for years (media and format migration).'},
 {p:'N24',no:12,q:'How is failure analysed in business continuity?',o:['Monitoring financial performance','Analysing project delays','Developing marketing','Identifying and addressing weaknesses in systems to prevent future failures'],a:3,why:'Find and fix SPOFs.'},
 {q:'Which FRCP rule requires parties to discuss ESI early in the case?',o:['Rule 16(b)','Rule 26(f)','Rule 34','Rule 45'],a:1,why:'Rule 26(f) meet-and-confer.'},
 {q:'Restore from cumulative backups needs',o:['Only the latest cumulative','Last full + every cumulative','Last full + latest cumulative','All fulls'],a:2,why:'Each cumulative holds all changes since the full.'},
 {q:'Which BC term defines maximum tolerable data loss?',o:['RTO','RPO','MTTR','MTBF'],a:1,why:'Recovery Point Objective.'}
],
revision:`<h3>Must-remember</h3><ul>
<li><b>ESI law:</b> FRCP 16, 26(a), 26(b)(2)(B), 26(f), 33(d), 34, 37(e), 45; 2015 proportionality + new 37(e). Spoliation = destroying evidence. FRE: 401, 901/902, 1001, 803(6), 502. Control = can you get it.</li>
<li><b>IA:</b> MTBF/(MTBF+MTTR). MTBF = uptime/failures. Nines: 87.6 h · 8.76 h · 52.56 min · 5.26 min.</li>
<li><b>RPO</b> = data loss (frequency). <b>RTO</b> = downtime (technology).</li>
<li><b>BC life cycle:</b> Establish → Analyse → Design → Implement → Train/test/maintain.</li>
<li><b>BIA tasks:</b> areas, processes, attributes, cost, max outage/RTO, minimum resources, strategies, optimise.</li>
<li><b>Backup:</b> full/incremental/cumulative; restore sets; client–server–node–device; 7 backup steps; direct/LAN/SAN/mixed; NDMP; tape/disk/VTL; dedup; VM: guest vs image (CBT); sensitive: encrypt, RBAC, immutable, 3-2-1.</li></ul>`
});
