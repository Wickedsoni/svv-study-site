(function(){
const lifecycle = D.graph({w:660,h:330,label:'Defect life cycle',nodes:[
  {id:'N',x:60,y:60,shape:'rect',w:80,h:36,label:'New',f:6},{id:'A',x:190,y:60,shape:'rect',w:90,h:36,label:'Assigned',f:2},
  {id:'O',x:320,y:60,shape:'rect',w:80,h:36,label:'Open',f:2},{id:'F',x:450,y:60,shape:'rect',w:80,h:36,label:'Fixed',f:3},
  {id:'R',x:590,y:60,shape:'rect',w:90,h:36,label:'Retest',f:3},{id:'V',x:590,y:170,shape:'rect',w:90,h:36,label:'Verified',f:3},
  {id:'C',x:590,y:280,shape:'rect',w:90,h:36,label:'Closed',f:3,bold:true},{id:'Re',x:450,y:170,shape:'rect',w:90,h:36,label:'Reopened',f:5},
  {id:'Rj',x:200,y:180,shape:'rect',w:150,h:56,label:'Rejected / Duplicate / Not a bug',f:5},{id:'Df',x:330,y:280,shape:'rect',w:140,h:36,label:'Deferred (later release)',f:1}],
  edges:[['N','A'],['A','O'],['O','F'],['F','R'],['R','V','pass',{lx:22,ly:0}],['V','C'],['R','Re','fail'],['Re','O',null,{bend:-20}],['O','Rj'],['O','Df']],
  notes:[{x:20,y:300,t:'Tracked in a problem-tracking tool (Jira, Bugzilla). Every transition is logged with who/when.',anchor:'start',max:40,size:11.5}]});

SVV.units.push({
n:4, short:'Test Management', color:'var(--u4)',
title:'Test Management',
blurb:'Standards, infrastructure and people management; test plan components, attachments and test items; documentation and reports; problem tracking; monitoring progress; project, progress and productivity metrics with worked calculations.',
map: D.tree('Unit 4 — Test Management',[
  {t:'Manage',leaves:['Standards','Infrastructure','People','Perception & team']},
  {t:'Plan',leaves:['Plan components','Attachments','Locating items','Managing issues']},
  {t:'Document & track',leaves:['Document types','Analysis report','Problem tracking']},
  {t:'Control',leaves:['Monitoring progress','Exit/suspension']},
  {t:'Metrics',leaves:['Role, need, types','Project','Progress','Productivity']}]),
topics:[
/* ------------------------------------------------------------------ */
{id:'standards-infra', title:'Choice of Standards & Test Infrastructure Management',
 sum:'Internal and external standards; TCDB, defect repository and configuration management.',
 body:`
<p><b>Test management</b> is planning, organising, monitoring and controlling all testing activities, people and artefacts so testing is effective, efficient and aligned with the release. Its pillars: choice of standards, infrastructure management, people management, and integration with the product release.</p>
<h3>Choice of standards</h3>
<table><tr><th>Internal standards (organisation-specific)</th><th>External standards (imposed from outside)</th></tr>
<tr><td><ul><li><b>Naming and storage conventions</b> for test artefacts (e.g. TC_LOGIN_001; folder per module).</li><li><b>Document standards</b> — comments in test scripts, headers, templates.</li><li><b>Test coding standards</b> — how test code is written: initialisation/cleanup, reusable libraries, no hard-coding, error handling.</li><li><b>Test reporting standards</b> — common format and content of status/summary reports.</li></ul></td>
<td><ul><li><b>Customer standards</b> — specified by the customer/contract.</li><li><b>National standards</b> — set by the country's regulatory bodies.</li><li><b>International standards</b> — IEEE 829 (test documentation), ISO/IEC/IEEE 29119 (testing), ISO 9001, CMMI, DO-178B/C (avionics), IEC 62304 (medical).</li></ul></td></tr></table>
<p>Standards provide consistency, predictability, reuse and easier audits; internal standards should be compatible with any external standards the product must meet.</p>
<h3>Test infrastructure management</h3>
<p>Testing needs three essential repositories, often integrated:</p>
<table><tr><th>Component</th><th>Contents / purpose</th></tr>
<tr><td><b>Test Case Database (TCDB)</b></td><td>All test case information: test case (ID, name, owner, status, priority), test case–product cross-reference (which feature it tests), run history (when, result, environment), test case–defect cross-reference.</td></tr>
<tr><td><b>Defect Repository (DR)</b></td><td>Defect details (ID, description, severity, priority, status), defect–test cross-reference, fix details, communication history. Feeds metrics.</td></tr>
<tr><td><b>Software Configuration Management (SCM) repository</b></td><td><b>Version control</b> and <b>change control</b> of product code <i>and</i> test artefacts (plans, cases, scripts) so the right version of tests runs against the right build.</td></tr></table>
<p>Plus <b>test environment/lab</b> management: hardware, software, tools, licences, test data and their scheduling.</p>`,
 mn:[{hook:'Internal standards "NDCR" — "Never Delete Code Randomly"', letters:[['N','Naming & storage'],['D','Documentation'],['C','test Coding'],['R','Reporting']], text:''},
     {hook:'External standards "CNI" — Customer, National, International (think "CNN International")', text:''},
     {hook:'Infrastructure = "TDS" — TCDB, Defect repository, SCM', text:'"<b>T</b>he <b>D</b>ata <b>S</b>tore" of testing.'}],
 dg:D.graph({w:620,h:300,label:'Test infrastructure',nodes:[
   {id:'T',x:110,y:70,shape:'rect',w:170,h:60,label:'TCDB: cases, product x-ref, run history',f:2},
   {id:'D',x:510,y:70,shape:'rect',w:170,h:60,label:'Defect repository: details, fixes, comms',f:5},
   {id:'S',x:310,y:240,shape:'rect',w:200,h:60,label:'SCM repository: version + change control',f:3},
   {id:'M',x:310,y:130,shape:'rect',w:120,h:44,label:'Test management',f:1,bold:true}],
   edges:[['T','D','test ↔ defect',{noarrow:true}],['T','S','versions',{noarrow:true}],['D','S','fix ↔ build',{noarrow:true}],['M','T'],['M','D'],['M','S']]}),
 qs:[
  {q:'Explain the choice of standards in test management.', m:'Long', a:`<p><b>Internal standards</b>: naming and storage conventions for artefacts; documentation standards (headers, comments, templates); test coding standards (setup/cleanup, reuse, no hard-coding, error handling); test reporting standards (uniform status/summary formats). <b>External standards</b>: customer standards (contract), national standards (regulators), international standards (IEEE 829, ISO/IEC/IEEE 29119, ISO 9001, DO-178B/C). They bring consistency, reuse, predictability and auditability.</p>`},
  {q:'What are the components of test infrastructure management?', m:'Long', a:`<p>(1) <b>TCDB</b> — test case details, test-case-to-product cross-reference, run history, test-case-to-defect cross-reference. (2) <b>Defect repository</b> — defect details, defect-test cross-reference, fix details, communications; base for metrics. (3) <b>SCM repository</b> — version and change control for code and test artefacts so the right tests run on the right build. Plus test lab/environment and tools. Draw the three linked stores.</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'people', title:'Test People Management, Addressing Perception & Taking the Team Together',
 sum:'Hiring, motivating and retaining testers; myths about testing; building one team with development.',
 body:`
<h3>Test people management</h3>
<p>Testing is people-intensive; managers must build and sustain a capable team:</p>
<ul><li><b>Hiring</b> the right mix — domain experts, automation engineers, testers with analytical and communication skills.</li>
<li><b>Motivating</b> — recognition, challenging work (automation, performance, security), ownership of modules.</li>
<li><b>Retaining</b> — clear <b>career paths</b> for testers (test engineer → senior → lead → manager / automation architect / specialist), training, rotation.</li>
<li><b>Team building and communication</b> — clear roles and responsibilities, skill matrix, training plans, regular status meetings.</li>
<li>Assigning work by skills and growth; measuring with fair metrics (not just bug counts).</li></ul>
<h3>Addressing perception — common misconceptions about testing</h3>
<table><tr><th>Perception</th><th>Reality / how to address</th></tr>
<tr><td>"Testing is not technically challenging"</td><td>Needs design techniques, automation, tools, domain and system knowledge.</td></tr>
<tr><td>"Testing gives no career path"</td><td>Define career ladders and specialisations (automation, performance, security, SDET).</td></tr>
<tr><td>"I'm put in testing — what's wrong with me?!"</td><td>Testing is a deliberate role; recruit and recognise testers for their skills.</td></tr>
<tr><td>"Testers are developers' adversaries"</td><td>Both share the goal of quality; report defects objectively, not personally.</td></tr>
<tr><td>"Testing is what we do at the end if time permits"</td><td>Test early and throughout (early testing principle); plan testing time.</td></tr>
<tr><td>"There's no sense of ownership in testing"</td><td>Give testers ownership of features, test suites and release decisions.</td></tr>
<tr><td>"Testing is only destructive"</td><td>It builds confidence, prevents defects and provides information for decisions.</td></tr></table>
<h3>Taking the team together</h3>
<ul><li>Testers and developers work as <b>one product team</b> with a shared goal — the release.</li>
<li><b>Integrate testing with the product release</b>: agree on <b>sync points</b> between development and testing (code freeze, build delivery, test cycles), shared entry/exit criteria, joint defect triage meetings.</li>
<li>Involve testers early (reviews), make test progress visible, celebrate shared success, resolve conflicts with data (metrics), not blame.</li></ul>`,
 mn:[{hook:'People management "HMR-T" — Hire, Motivate, Retain, Team-build', text:'"<b>HMR-T</b> = Human Resource Team".'},
     {hook:'Misconceptions: "Not Challenging, No Career, Why Me, Adversaries, At the End, No Ownership, Destructive"', text:'Remember the reply to all of them: <b>testing = quality partner, not a punishment</b>.'},
     {hook:'Team together = "SYNC" — Shared goal, sYnc points, Numbers not blame, Collaborate early', text:''}],
 dg:D.hub('Test team',['Hire right mix','Motivate','Retain (career path)','Training','Sync points with dev','Joint triage','Shared goal','Fair metrics']),
 qs:[
  {q:'Discuss common perceptions about testing and how a test manager can address them.', m:'Long', a:`<p>Misconceptions: not technically challenging; no career path; "why was I put in testing?"; testers as adversaries of developers; testing done only at the end if time permits; no ownership; testing is only destructive. Address by: showing technical depth (automation, performance, security); defining career ladders; recruiting testers deliberately; objective, non-personal defect reporting and shared quality goals; planning testing from the start; giving ownership of features and release recommendations; emphasising testing's constructive role (confidence, prevention, information).</p>`},
  {q:'How does a test manager take the team together with development?', m:'Short', a:`<p>Create one product team with a shared release goal; integrate testing with the release through agreed sync points (code freeze, build drops, test cycles), common entry/exit criteria, joint defect triage; involve testers early; make progress visible; use metrics instead of blame.</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'test-plan', title:'Test Plan Components & How to Create a Test Plan',
 sum:'What a test plan contains, the IEEE 829 outline, and the 8 steps to build one.',
 body:`
<p>A <b>test plan</b> is a detailed document cataloguing test strategy, objectives, schedule, estimations, deadlines and resources — the <b>blueprint</b> for testing, controlled by test managers. It is a <b>living document</b> kept current, shared with BAs, PMs and developers for transparency.</p>
<p><b>Why important:</b> people outside QA understand how the product will be tested; clear guide for QA engineers; details scope, estimation, strategy; single reviewable, reusable document.</p>
<h3>Components (notes)</h3>
<table><tr><th>Component</th><th>Details</th></tr>
<tr><td>Scope</td><td>Objectives, user scenarios, what will <b>not</b> be covered</td></tr>
<tr><td>Schedule</td><td>Start dates and deadlines</td></tr>
<tr><td>Resource allocation</td><td>Which tester works on which test</td></tr>
<tr><td>Tools</td><td>Testing, bug-reporting and other tools</td></tr>
<tr><td>Defect management</td><td>How bugs are reported, to whom, with what evidence (screenshots, logs, videos)</td></tr>
<tr><td>Risk management</td><td>Risks during testing and risks of releasing without enough testing</td></tr>
<tr><td>Exit parameters</td><td>When testing stops; expected results as benchmark</td></tr></table>
<p>Extended list: scope &amp; objectives, strategy, environments, deliverables, schedule, resources, risk assessment, test cases &amp; scripts, test data, defect management, execution, exit criteria, sign-off &amp; approval, documentation (version control), change management.</p>
<h3>IEEE 829 test plan outline</h3>
<p>Test plan identifier · Introduction · Test items · Features to be tested · Features not to be tested · Approach · Item pass/fail criteria · Suspension criteria &amp; resumption requirements · Test deliverables · Testing tasks · Environmental needs · Responsibilities · Staffing &amp; training needs · Schedule · Risks &amp; contingencies · Approvals.</p>
<h3>8 steps to create a test plan</h3>
<ol><li><b>Product analysis</b> — who uses it, purpose, how it works, hw/sw specs; interview clients/designers/developers, review docs, product walkthrough.</li>
<li><b>Design test strategy</b> — objectives, effort and cost, scope (in/out), risks and issues, test logistics (who tests what, tools, schedule).</li>
<li><b>Define objectives</b> — all features to test (functionality, GUI, performance) and the benchmark result for each.</li>
<li><b>Establish test criteria</b> — <b>suspension criteria</b> (e.g. stop if 50% of cases fail until fixed) and <b>exit criteria</b> (e.g. 80% of cases pass).</li>
<li><b>Plan resource allocation</b> — people, equipment, infrastructure.</li>
<li><b>Plan test environment</b> — ideally real devices with real browsers/OS rather than emulators.</li>
<li><b>Determine schedule and estimation</b> — availability, working days, deadlines, risks.</li>
<li><b>Establish test deliverables</b> — before (plan, design), during (scripts, data, simulators, logs), after (results, release notes, defect report).</li></ol>`,
 mn:[{hook:'8 steps: "Please Don\'t Do Easy Plans; Set Deadlines Early"', letters:[['P','Product analysis'],['D','Design strategy'],['D','Define objectives'],['E','Establish criteria'],['P','Plan resources'],['S','Setup environment'],['D','Determine schedule'],['E','Establish deliverables']], text:''},
     {hook:'Notes components: "SSRT-DRE" — "Some Students Read Textbooks, Doing Revision Early"', letters:[['S','Scope'],['S','Schedule'],['R','Resource allocation'],['T','Tools'],['D','Defect management'],['R','Risk management'],['E','Exit parameters']], text:''}],
 dg:D.flow(['Product analysis','Design test strategy','Define objectives','Establish test criteria','Plan resources','Plan test environment','Schedule & estimation','Establish deliverables'],{cols:4,title:'Creating a test plan'}),
 qs:[
  {q:'What is a test plan? Explain its components.', m:'Long', a:`<p>A living blueprint documenting strategy, objectives, schedule, estimates and resources for testing, shared with all stakeholders. Components: <b>scope</b> (in/out, scenarios), <b>schedule</b>, <b>resource allocation</b>, <b>tools</b>, <b>defect management</b> (how/to whom/evidence), <b>risk management</b>, <b>exit parameters</b>; also strategy, environment, deliverables, test data, entry/suspension/exit criteria, sign-off, change management. IEEE 829 adds identifier, test items, features (not) to be tested, pass/fail criteria, suspension/resumption, tasks, responsibilities, staffing/training, approvals.</p>`},
  {q:'Explain the steps involved in creating a test plan.', m:'Long', a:`<p>(1) Product analysis (users, purpose, specs; interviews, docs, walkthrough). (2) Test strategy (objectives, effort/cost, scope, risks, logistics). (3) Objectives and benchmarks. (4) Test criteria — suspension (e.g. 50% fail) and exit (e.g. 80% pass). (5) Resource allocation. (6) Test environment (real devices). (7) Schedule and estimation. (8) Deliverables before/during/after testing.</p>`},
  {q:'Differentiate suspension criteria and exit criteria.', m:'Short', a:`<p>Suspension criteria define when to halt testing (e.g. 50% of cases fail or a blocker defect) until resumption requirements are met. Exit criteria define when a test phase is complete (e.g. 80–100% pass, no open Sev-1 defects, coverage achieved).</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'attachments', title:'Test Plan Attachments, Locating Test Items & Managing Issues',
 sum:'Test design/case/procedure specifications, the transmittal report, deliverables and issue management.',
 body:`
<h3>Test plan attachments</h3>
<p>Detailed documents attached to the test plan (Burnstein / IEEE 829):</p>
<table><tr><th>Attachment</th><th>Contents</th></tr>
<tr><td><b>Test design specification</b></td><td>Identifier; features to be tested; approach refinements (techniques); test case identification; feature pass/fail criteria.</td></tr>
<tr><td><b>Test case specification</b></td><td>Identifier; test items; input specifications; output specifications; special environmental needs; special procedural requirements; intercase dependencies.</td></tr>
<tr><td><b>Test procedure specification</b></td><td>Identifier; purpose; special requirements; procedure steps — log, setup, start, proceed, measure, shut down, restart, stop, wrap up, contingencies.</td></tr></table>
<p>Also attached: requirements traceability matrix, test data, schedules.</p>
<h3>Locating test items — test item transmittal report</h3>
<p>Before testing, testers must know <b>exactly which items</b> (builds, modules, documents) to test and where they are. The development team hands over items with a <b>test item transmittal report</b>: version/revision number of each item; <b>location</b> of the item (e.g. repository path/build server); status (e.g. defects fixed, known issues); persons responsible; approval for release to testing. SCM ensures testers get the correct version.</p>
<h3>Managing issues</h3>
<p>Issues are problems that block or threaten testing (unavailable builds, environment downtime, unclear requirements, resource shortage, blocker defects). Manage them by:</p>
<ul><li>Logging each issue in an <b>issue log</b> with owner, impact, priority and due date.</li><li>Escalating per the plan's communication path; tracking to closure.</li><li>Applying <b>suspension criteria and resumption requirements</b> (e.g. suspend if the build fails smoke tests; resume after a stable build).</li><li>Maintaining <b>risks and contingencies</b> (e.g. if testers are short, reduce scope to high-priority features).</li></ul>
<h3>Test deliverables (notes)</h3>
<table><tr><th>Before testing</th><th>During testing</th><th>After testing</th></tr>
<tr><td>Test plan, test design documents</td><td>Simulators/emulators (early), test data, error and execution logs, test scripts</td><td>Test results, release notes, defect report</td></tr></table>`,
 mn:[{hook:'Attachments "DCP" — Design spec, Case spec, Procedure spec', text:'Think "<b>D</b>on\'t <b>C</b>opy <b>P</b>apers": design (what &amp; how), case (inputs/outputs), procedure (steps).'},
     {hook:'Transmittal report "VLSPA" — Version, Location, Status, Persons, Approval', text:''},
     {hook:'Deliverables "Plan before, Run during, Report after"', text:''}],
 dg:D.tree('Test plan',[{t:'Test design spec',leaves:['Features','Approach','Case IDs','Pass/fail']},{t:'Test case spec',leaves:['Items','Input spec','Output spec','Env. needs','Dependencies']},{t:'Test procedure spec',leaves:['Purpose','Setup','Start / proceed','Measure','Wrap up']},{t:'Transmittal report',leaves:['Version','Location','Status','Approval']}],{cw:150}),
 qs:[
  {q:'Explain the test plan attachments.', m:'Long', a:`<p><b>Test design specification</b>: identifier, features to test, approach refinements, test case IDs, feature pass/fail criteria. <b>Test case specification</b>: identifier, test items, input and output specs, environment needs, special procedures, intercase dependencies. <b>Test procedure specification</b>: identifier, purpose, special requirements, steps (log, setup, start, proceed, measure, shut down, restart, stop, wrap up, contingencies). These detail how the plan is executed.</p>`},
  {q:'What is a test item transmittal report?', m:'Short', a:`<p>A document accompanying items released to testing, identifying each item's version/revision, location, status (fixes, known issues), responsible persons and approval — so testers locate and test the correct items.</p>`},
  {q:'List test deliverables before, during and after testing.', m:'Short', a:`<p>Before: test plan, test design. During: simulators/emulators, test data, error/execution logs, test scripts. After: test results, release notes, defect report.</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'documents', title:'Document Uses & Types, and the Test Analysis Report',
 sum:'Why test documents matter, the main types, and what an analysis/summary report holds.',
 body:`
<h3>Uses of test documentation</h3>
<ul><li><b>Communication</b> among testers, developers, managers and customers.</li><li><b>Planning and control</b> — baseline to monitor progress.</li><li><b>Traceability and audit</b> — evidence for customers, regulators, standards (IEEE 829, ISO).</li><li><b>Reuse</b> of cases and scripts in later releases/regression.</li><li><b>Training</b> new team members.</li><li><b>Process improvement</b> and estimation using historical data.</li><li><b>Legal/contractual</b> proof of testing done.</li></ul>
<h3>Types of test documents</h3>
<table><tr><th>Stage</th><th>Documents</th></tr>
<tr><td>Planning</td><td>Test policy, test strategy, master/level test plans</td></tr>
<tr><td>Design</td><td>Test design spec, test case spec, test procedure spec, RTM, test data</td></tr>
<tr><td>Execution</td><td>Test item transmittal report, test log, test incident / defect report</td></tr>
<tr><td>Completion</td><td>Test summary / analysis report, release notes, lessons learned</td></tr></table>
<h3>Test analysis (summary) report</h3>
<p>Produced at the end of a test cycle/phase to <b>analyse results and support the release decision</b>:</p>
<ul><li><b>Identifier and references</b> — plan, items, versions.</li><li><b>Summary</b> of what was tested and the environment.</li><li><b>Variances</b> — deviations from plan and why.</li><li><b>Comprehensiveness assessment</b> — coverage achieved vs planned; features not tested.</li><li><b>Summary of results</b> — executed/passed/failed/blocked; defects found, fixed, open by severity.</li><li><b>Evaluation</b> — quality of each item, risks remaining.</li><li><b>Summary of activities</b> — effort, time, resources.</li><li><b>Recommendations</b> — release / don't release / release with known issues; approvals.</li></ul>
<p>Analysing reports: compare against exit criteria, look for defect trends and clusters, coverage gaps, and recurring root causes; feed back into planning.</p>`,
 mn:[{hook:'Uses "CPT-RTPL" — "Clever People Trace, Reuse, Train, Improve, Litigate"', text:'Communication, Planning/control, Traceability/audit, Reuse, Training, Process improvement, Legal.'},
     {hook:'Summary report "SVCREAR"', text:'<b>S</b>ummary, <b>V</b>ariances, <b>C</b>omprehensiveness, <b>R</b>esults, <b>E</b>valuation, <b>A</b>ctivities, <b>R</b>ecommendation.'}],
 dg:D.flow(['Plan docs (policy, strategy, test plan)','Design docs (design/case/procedure spec, RTM)','Execution docs (transmittal, log, incident)','Completion docs (summary/analysis report, release notes)'],{cols:4,bw:160,bh:80,size:12}),
 qs:[
  {q:'Explain the uses and types of test documentation.', m:'Long', a:`<p>Uses: communication, planning and control, traceability/audit and compliance, reuse, training, process improvement/estimation, legal proof. Types by stage: planning (policy, strategy, test plans), design (design/case/procedure specs, RTM, test data), execution (transmittal report, test log, incident/defect reports), completion (summary/analysis report, release notes, lessons learned).</p>`},
  {q:'What does a test analysis (summary) report contain?', m:'Long', a:`<p>Identifier and references; summary of items/environment tested; variances from plan; comprehensiveness (coverage vs plan, untested features); results (pass/fail/blocked, defects found/fixed/open by severity); evaluation of quality and residual risk; summary of effort and activities; recommendation (release or not) and approvals.</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'tracking', title:'Analyzing Reports & Problem Tracking',
 sum:'The defect report, defect life cycle, triage and tracking tools.',
 body:`
<p><b>Problem (defect) tracking</b> records every problem found, follows it through to resolution and provides data for analysis.</p>
<h3>A good defect/problem report</h3>
<p>ID; title/summary; module and build; environment; preconditions; steps to reproduce; expected vs actual result; severity; priority; attachments (screenshots, logs, video); reporter, assignee, dates; status; root cause and fix details (by developer).</p>
<p>Write it <b>reproducible, specific, single-issue, objective (not personal)</b>.</p>
<h3>Defect life cycle</h3>
<p><b>New</b> → <b>Assigned</b> → <b>Open</b> (developer analysing) → <b>Fixed</b> → <b>Retest</b> → <b>Verified</b> → <b>Closed</b>. If retest fails → <b>Reopened</b> → back to Open. From Open a defect may go to <b>Rejected</b> (not a bug), <b>Duplicate</b> or <b>Deferred</b> (fixed in a later release).</p>
<h3>Defect triage</h3>
<p>Regular meetings (test lead, dev lead, product manager) review new defects, confirm severity and set priority, assign owners and decide defer/reject.</p>
<h3>Analyzing reports</h3>
<ul><li>Defects by status, severity, module (find clusters).</li><li>Find vs fix rate, outstanding defect trend (converging?).</li><li>Age of open defects; reopened rate (fix quality).</li><li>Root-cause distribution → prevention.</li></ul>
<p><b>Tools:</b> Jira, Bugzilla, Mantis, Azure DevOps, Redmine — integrated with test management tools (TestRail, Zephyr).</p>`,
 mn:[{hook:'Life cycle: "New Ants Open Food, Re-test Very Carefully"', letters:[['N','New'],['A','Assigned'],['O','Open'],['F','Fixed'],['R','Retest'],['V','Verified'],['C','Closed']], text:'Side exits: Reopened, Rejected, Duplicate, Deferred ("the 4 R/D detours").'}],
 dg:{svg:lifecycle,cap:'Defect (bug) life cycle'},
 qs:[
  {q:'Explain the defect life cycle with a neat diagram.', m:'Long', a:`<p>New (logged by tester) → Assigned (to developer by lead) → Open (developer analyses) → Fixed → Retest (tester) → Verified → Closed. If retest fails → Reopened → Open. From Open: Rejected (not a defect), Duplicate, or Deferred to a later release. Draw the state diagram; each transition is tracked in a tool like Jira/Bugzilla with who and when.</p>`},
  {q:'What makes a good problem report? What is analysed from defect reports?', m:'Short', a:`<p>Reproducible steps, environment/build, expected vs actual, severity/priority, attachments, one issue per report, objective tone. Analyse defects by module/severity (clusters), find vs fix trends, outstanding/aging defects, reopen rate and root causes.</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'monitoring', title:'Controlling and Monitoring Test Progress',
 sum:'Tracking execution against the plan, and the corrective actions available.',
 body:`
<p><b>Monitoring</b> = collecting data to compare <b>actual</b> progress with the <b>plan</b>. <b>Controlling</b> = taking <b>corrective action</b> when they diverge. Together they run throughout testing.</p>
<h3>What to monitor</h3>
<ul><li>Test case <b>preparation</b>: designed vs planned, reviewed.</li><li>Test <b>execution</b>: executed vs planned; passed / failed / blocked / not run.</li><li><b>Defects</b>: found, fixed, outstanding by severity; find/fix rate trends.</li><li><b>Coverage</b>: requirements, code.</li><li><b>Effort and schedule</b>: hours spent vs estimated; milestones.</li><li><b>Environment</b> availability, blockers and risks.</li></ul>
<p><b>Mechanisms:</b> daily/weekly status meetings, dashboards in test management tools, status reports, burn-down / S-curves (planned vs actual cumulative executions), traffic-light (RAG) status.</p>
<h3>Control actions</h3>
<ul><li>Re-prioritise tests (risk-based — high-priority first).</li><li>Add/reallocate resources or overtime; bring in automation.</li><li>Change the schedule or descope low-priority features (with approval).</li><li>Invoke suspension criteria (e.g. unstable build) and resumption requirements.</li><li>Request fixes for blocker defects; change entry/exit criteria (with sign-off).</li><li>Escalate risks.</li></ul>
<h3>Test reporting and release</h3>
<p>Progress reports for stakeholders; the final <b>test summary report</b> with a <b>release recommendation</b> based on exit criteria (e.g. all critical cases pass, no open Sev-1/Sev-2, outstanding defects converging to zero).</p>`,
 mn:[{hook:'"Monitor = Measure; Control = Correct"', text:'Monitor <b>PEDCES</b>: Preparation, Execution, Defects, Coverage, Effort/schedule, Environment.'},
     {hook:'Control levers "RRSSE" — Reprioritise, Resources, Schedule/Scope, Suspend, Escalate', text:''}],
 dg:D.cycle(['Plan (baseline)','Execute tests','Measure progress & metrics','Compare actual vs plan','Corrective action'],{center:'Monitor & Control',R:150}),
 qs:[
  {q:'How is test progress monitored and controlled?', m:'Long', a:`<p>Monitoring compares actual with planned: test cases designed vs planned, executed vs planned (pass/fail/blocked), defects found/fixed/outstanding by severity, coverage, effort and schedule, environment issues — via status meetings, dashboards, S-curves and RAG reports. Control actions: reprioritise by risk, add/reallocate resources or automation, adjust schedule or scope with approval, suspend/resume testing, push blocker fixes, escalate risks. Ends with a summary report and release recommendation against exit criteria.</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'metrics-intro', title:'Test Metrics and Measurements: Role, Need and Types',
 sum:'Why we measure, the steps of a metrics program, and the four types of test metrics.',
 body:`
<p>A <b>measurement</b> is raw data (e.g. 120 defects found). A <b>metric</b> relates measurements to give meaning (e.g. 8 defects per KLOC; 5 defects per 100 testing hours).</p>
<h3>Role / need for metrics</h3>
<ul><li>Decide <b>when to release</b> (are defects converging? exit criteria met?).</li><li>Decide <b>what to release</b> (which features are stable).</li><li>Judge <b>product quality</b> and test effectiveness.</li><li>Track progress objectively; spot problems early; plan corrective action.</li><li>Improve estimation and process for future projects; communicate with stakeholders using data, not opinion.</li></ul>
<p>"You cannot control what you cannot measure."</p>
<h3>Steps in a metrics program</h3>
<ol><li>Identify <b>what to measure</b>.</li><li><b>Transform</b> measurements into metrics.</li><li>Decide <b>operational requirements</b> (who collects, how often, tools).</li><li>Perform <b>analysis</b> of the metrics.</li><li>Take <b>actions</b> and follow up.</li><li><b>Refine</b> the measurements and metrics.</li></ol>
<h3>Types of metrics (Desikan &amp; Ramesh)</h3>
<table><tr><th>Type</th><th>Purpose</th><th>Examples</th></tr>
<tr><td><b>Project metrics</b></td><td>How well the project follows its plan (effort, schedule)</td><td>Effort variance, schedule variance, effort distribution</td></tr>
<tr><td><b>Progress metrics</b></td><td>How testing and the product are progressing</td><td>Defect find/fix rates, outstanding defects, defect trend, defect density, test execution progress</td></tr>
<tr><td><b>Productivity metrics</b></td><td>Productivity/efficiency of the test team</td><td>Defects per 100 hrs, test cases executed/developed per 100 hrs, defects per 100 test cases</td></tr>
<tr><td><b>Release metrics</b></td><td>Readiness to release</td><td>Test cases passed %, coverage, outstanding defects by priority, defect trend</td></tr></table>
<p>Alternative classification: <b>process</b>, <b>product</b> and <b>project</b> metrics; or base (raw) vs calculated (derived) metrics.</p>`,
 mn:[{hook:'Types "PPPR" — Project, Progress, Productivity, Release', text:'"<b>P</b>lease <b>P</b>ass <b>P</b>aneer <b>R</b>oll".'},
     {hook:'Metrics program: "I Totally Opt And Then Refine"', letters:[['I','Identify what to measure'],['T','Transform to metrics'],['O','Operational requirements'],['A','Analysis'],['T','Take action'],['R','Refine']], text:''}],
 dg:[{svg:D.tree('Test metrics',[{t:'Project',leaves:['Effort variance','Schedule variance','Effort distribution']},{t:'Progress',leaves:['Find / fix rate','Outstanding','Defect trend','Defect density','Execution %']},{t:'Productivity',leaves:['Defects/100 hrs','TCs exec/100 hrs','TCs dev/100 hrs','Defects/100 TCs']},{t:'Release',leaves:['Pass %','Coverage','Open by priority']}],{cw:150}),cap:''},
     {svg:D.cycle(['Identify what to measure','Transform to metrics','Operational requirements','Analyse','Take action','Refine'],{center:'Metrics program',R:170}),cap:'Steps in a metrics program'}],
 qs:[
  {q:'What are test metrics? Explain their need and types.', m:'Long', a:`<p>Metrics relate raw measurements to give meaningful indicators (defects/KLOC). Need: decide when and what to release, judge quality and test effectiveness, track progress objectively, take timely corrective action, improve estimation and process. Steps: identify, transform, operational requirements, analyse, act, refine. Types: <b>project</b> (effort/schedule variance, effort distribution), <b>progress</b> (find/fix rate, outstanding defects, trends, density, execution progress), <b>productivity</b> (defects per 100 hrs, test cases per 100 hrs, defects per 100 test cases), <b>release</b> (pass %, coverage, outstanding defects).</p>`},
  {q:'Differentiate a measurement and a metric with an example.', m:'Short', a:`<p>A measurement is a raw quantity (60 defects; 15 KLOC). A metric relates measurements to derive meaning (60/15 = 4 defects per KLOC) that can be compared and acted on.</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'project-metrics', title:'Project Metrics — with Practice',
 sum:'Effort variance, schedule variance and effort distribution, with worked problems.',
 body:`
<p><b>Project metrics</b> show how well the project is following its plan. Estimates: <b>baselined</b> (original, approved) and <b>revised</b> (after approved changes).</p>
<p class="formula">Effort variance % = (Actual effort − Revised estimate) ÷ Revised estimate × 100</p>
<p class="formula">Schedule variance % = (Actual days − Estimated days) ÷ Estimated days × 100</p>
<p>Positive variance = over effort/late; negative = under effort/early. Variance shown per phase (requirements, design, coding, testing, documentation, defect fixing). Typical acceptable band: within ±5–10%.</p>
<h3>Effort distribution</h3>
<p>Percentage of total effort spent in each phase/activity — e.g. requirements 10%, design 15%, coding 35%, testing 25%, documentation 5%, defect fixing 10%. Too little in requirements/design often shows up later as heavy defect-fixing effort.</p>
<h3>Practice 1 — effort variance</h3>
<table><tr><th>Phase</th><th>Baselined (PD)</th><th>Revised (PD)</th><th>Actual (PD)</th><th>Variance vs revised</th></tr>
<tr><td>Requirements</td><td>20</td><td>25</td><td>30</td><td>(30−25)/25 = <b>+20%</b></td></tr>
<tr><td>Design</td><td>40</td><td>40</td><td>38</td><td>(38−40)/40 = <b>−5%</b></td></tr>
<tr><td>Coding</td><td>80</td><td>90</td><td>99</td><td>(99−90)/90 = <b>+10%</b></td></tr>
<tr><td>Testing</td><td>60</td><td>60</td><td>75</td><td>(75−60)/60 = <b>+25%</b></td></tr>
<tr><td><b>Total</b></td><td>200</td><td>215</td><td>242</td><td>(242−215)/215 = <b>+12.6%</b></td></tr></table>
<p>Interpretation: testing overran most → investigate (unstable builds? under-estimate?).</p>
<h3>Practice 2 — schedule variance</h3>
<p>Testing planned for 30 calendar days took 36. SV = (36 − 30)/30 × 100 = <b>+20%</b> (behind schedule).</p>
<h3>Practice 3 — effort distribution</h3>
<p>Total 242 PD: requirements 30 → 12.4%; design 38 → 15.7%; coding 99 → 40.9%; testing 75 → 31.0%.</p>`,
 mn:[{hook:'"Actual minus Plan, over Plan" — APP formula', text:'Every variance = (A − P) ÷ P × 100. <b>+ = over / late</b>, <b>− = under / early</b>.'}],
 dg:D.flow(['Baselined estimate','Revised estimate (approved change)','Actual effort','Variance % = (A − R)/R × 100'],{cols:4,bw:150,bh:66}),
 qs:[
  {q:'Define effort variance and schedule variance. A test phase had a revised estimate of 80 person-days and took 92. Planned duration 20 days, actual 24. Compute both.', m:'Long', a:`<p>Effort variance = (Actual − Revised)/Revised × 100 = (92 − 80)/80 × 100 = <b>+15%</b>. Schedule variance = (Actual − Estimated days)/Estimated × 100 = (24 − 20)/20 × 100 = <b>+20%</b>. Both positive → over effort and behind schedule; investigate causes (scope creep, unstable builds, under-estimation) and correct.</p>`},
  {q:'What is effort distribution and why is it tracked?', m:'Short', a:`<p>The percentage of total effort spent in each phase/activity (requirements, design, coding, testing, documentation, defect fixing). It reveals imbalances — e.g. low design effort with high defect-fixing effort — and improves future estimates.</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'progress-metrics', title:'Progress Metrics — with Practice',
 sum:'Test defect metrics, development defect metrics and execution progress, with worked problems.',
 body:`
<p>Progress metrics track how testing and the product's quality are progressing week by week.</p>
<h3>Test defect metrics</h3>
<ul><li><b>Defect find rate</b> — defects found per period (week). Should peak then decline.</li>
<li><b>Defect fix rate</b> — defects fixed per period. Should track/exceed find rate near release.</li>
<li><b>Outstanding defects rate</b> = total found − total fixed (open defects).</li>
<li><b>Priority outstanding rate</b> — outstanding defects of high priority only.</li>
<li><b>Defect trend</b> — find, fix and outstanding plotted together; release when outstanding converges to ~0.</li>
<li><b>Defect classification trend</b> — by severity over time.</li>
<li><b>Weighted defects trend</b> — weighted = 5×extreme + 4×critical + 3×important + 2×minor + 1×cosmetic.</li>
<li><b>Defect cause distribution</b> — by root cause (requirements, design, code, environment…).</li></ul>
<h3>Development defect metrics</h3>
<ul><li><b>Component-wise defect distribution</b> — finds clustering modules.</li>
<li><b>Defect density</b> = total defects ÷ KLOC (or per FP).</li>
<li><b>Defect removal rate</b> = (defects found by verification + testing) ÷ (verification + testing + found by customer) × 100.</li>
<li><b>Age analysis</b> of outstanding defects; <b>introduced &amp; reopened</b> defects trend (fix quality).</li></ul>
<h3>Test execution progress</h3>
<p>Planned vs executed; % passed, failed, blocked, not run; cumulative S-curve.</p>
<p class="formula">Execution % = executed ÷ planned × 100 · Pass % = passed ÷ executed × 100</p>
<h3>Practice 1 — weekly defect trend</h3>
<table><tr><th>Week</th><th>Found</th><th>Fixed</th><th>Cum. found</th><th>Cum. fixed</th><th>Outstanding</th></tr>
<tr><td>1</td><td>40</td><td>10</td><td>40</td><td>10</td><td>30</td></tr>
<tr><td>2</td><td>35</td><td>30</td><td>75</td><td>40</td><td>35</td></tr>
<tr><td>3</td><td>20</td><td>35</td><td>95</td><td>75</td><td>20</td></tr>
<tr><td>4</td><td>8</td><td>22</td><td>103</td><td>97</td><td><b>6</b></td></tr></table>
<p>Find rate falling, fix rate &gt; find rate from week 3, outstanding converging → product approaching release readiness.</p>
<h3>Practice 2 — density and removal rate</h3>
<p>A 25 KLOC product: 50 defects found in reviews (verification), 150 in testing, 20 reported by customers. Density = 220/25 = <b>8.8 defects/KLOC</b>. Defect removal rate = (50 + 150)/(50 + 150 + 20) × 100 = <b>90.9%</b>.</p>
<h3>Practice 3 — execution</h3>
<p>Planned 500 cases; executed 420; passed 357; failed 42; blocked 21. Execution = 84%; pass = 357/420 = <b>85%</b>.</p>
<h3>Practice 4 — weighted defects</h3>
<p>Open: 1 extreme, 3 critical, 6 important, 10 minor, 5 cosmetic → 5 + 12 + 18 + 20 + 5 = <b>60</b>.</p>`,
 mn:[{hook:'Test defect metrics: "Find, Fix, Outstanding, Priority, Trend, Classification, Weighted, Cause"', text:'"<b>F</b>ive <b>F</b>riends <b>O</b>rdered <b>P</b>izza; <b>T</b>he <b>C</b>heese <b>W</b>as <b>C</b>old".'},
     {hook:'Release when the "jaws close"', text:'Cumulative found and cumulative fixed curves come together → outstanding ≈ 0.'},
     {hook:'Weights 5-4-3-2-1 = Extreme, Critical, Important, Minor, Cosmetic ("Every Cat Is Mostly Cute")', text:''}],
 dg:D.graph({w:600,h:300,label:'Defect trend chart',nodes:[
   {id:'o',x:60,y:250,shape:'circle',r:2,label:''},{id:'xe',x:560,y:250,shape:'circle',r:2,label:''},{id:'ye',x:60,y:30,shape:'circle',r:2,label:''},
   {id:'f1',x:150,y:190,shape:'circle',r:5,label:'',f:5},{id:'f2',x:270,y:110,shape:'circle',r:5,label:'',f:5},{id:'f3',x:390,y:80,shape:'circle',r:5,label:'',f:5},{id:'f4',x:510,y:70,shape:'circle',r:5,label:'',f:5},
   {id:'x1',x:150,y:235,shape:'circle',r:5,label:'',f:3},{id:'x2',x:270,y:180,shape:'circle',r:5,label:'',f:3},{id:'x3',x:390,y:110,shape:'circle',r:5,label:'',f:3},{id:'x4',x:510,y:76,shape:'circle',r:5,label:'',f:3}],
   edges:[['o','xe'],['o','ye'],['f1','f2',null,{noarrow:true}],['f2','f3',null,{noarrow:true}],['f3','f4',null,{noarrow:true}],['x1','x2',null,{noarrow:true,dash:true}],['x2','x3',null,{noarrow:true,dash:true}],['x3','x4',null,{noarrow:true,dash:true}]],
   notes:[{x:300,y:280,t:'Weeks →',size:12},{x:30,y:140,t:'Cum. defects',max:8,size:11},{x:300,y:40,t:'Solid = cumulative found · Dashed = cumulative fixed · Gap = outstanding → closes before release',max:60,size:11.5,color:'var(--text)'}]}),
 qs:[
  {q:'Explain test defect metrics used to track progress.', m:'Long', a:`<p>Defect find rate (per week); defect fix rate; outstanding defects (found − fixed); priority outstanding (high-priority open); defect trend (find, fix, outstanding together — release when outstanding converges); defect classification trend (by severity); weighted defects trend (5/4/3/2/1 for extreme/critical/important/minor/cosmetic); defect cause distribution (root causes). Also development metrics: component-wise distribution, defect density, defect removal rate, age analysis, reopened trend.</p>`},
  {q:'A 20 KLOC product has 40 defects from reviews, 120 from testing and 10 from customers. Compute defect density and defect removal rate.', m:'Short', a:`<p>Total = 170 → density = 170/20 = <b>8.5 defects/KLOC</b>. Removal rate = (40 + 120)/(40 + 120 + 10) × 100 = 160/170 × 100 = <b>94.1%</b>.</p>`},
  {q:'600 test cases planned, 480 executed, 432 passed. Compute execution % and pass %.', m:'Short', a:`<p>Execution = 480/600 × 100 = <b>80%</b>. Pass = 432/480 × 100 = <b>90%</b>.</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'productivity-metrics', title:'Productivity Metrics — with Practice',
 sum:'Per-100-hour and per-100-test-case metrics for the test team, with worked problems.',
 body:`
<p>Productivity metrics combine <b>effort</b> with defects and test cases to judge team productivity and test effectiveness, and to estimate future work.</p>
<p class="formula">Defects per 100 hours of testing = (Total defects found in period ÷ Total testing hours in period) × 100</p>
<p class="formula">Test cases executed per 100 hours = (Test cases executed ÷ Testing hours) × 100</p>
<p class="formula">Test cases developed per 100 hours = (Test cases developed ÷ Hours spent developing) × 100</p>
<p class="formula">Defects per 100 test cases = (Defects found ÷ Test cases executed) × 100</p>
<p class="formula">Defects per 100 failed test cases = (Defects found ÷ Failed test cases) × 100</p>
<ul><li><b>Test phase effectiveness</b> — % of defects found in each phase (unit, component, integration, system, acceptance); later phases finding more means earlier phases are weak.</li>
<li><b>Closed defect distribution</b> — how defects were closed: fixed, duplicate, not reproducible, as designed (works as intended), deferred, will not fix. A high "not a bug" share means unclear requirements or poor reporting.</li></ul>
<h3>Practice 1</h3>
<p>In a week, 4 testers spent 160 hours testing, executed 520 test cases, 65 failed, and logged 52 defects.</p>
<ul><li>Defects per 100 hours = 52/160 × 100 = <b>32.5</b></li><li>Test cases executed per 100 hours = 520/160 × 100 = <b>325</b></li><li>Defects per 100 test cases = 52/520 × 100 = <b>10</b></li><li>Defects per 100 failed test cases = 52/65 × 100 = <b>80</b></li></ul>
<h3>Practice 2</h3>
<p>The team wrote 240 test cases in 80 hours → test cases developed per 100 hours = 240/80 × 100 = <b>300</b>.</p>
<h3>Practice 3 — test phase effectiveness</h3>
<p>Defects: unit 120, integration 60, system 15, acceptance 5 (total 200) → unit 60%, integration 30%, system 7.5%, acceptance 2.5%. Most defects caught early → effective early phases.</p>
<p><i>Caution:</i> productivity metrics must not be used to rank individuals — they encourage gaming (logging trivial defects).</p>`,
 mn:[{hook:'"Per hundred" family: D/100h, TCe/100h, TCd/100h, D/100TC, D/100 failed TC', text:'All are <b>(numerator ÷ denominator) × 100</b>. Hours in the denominator → speed; test cases in the denominator → yield.'},
     {hook:'Closed distribution: "Fixed, Duplicate, Not reproducible, As designed, Deferred, Won\'t fix"', text:'"<b>F</b>ew <b>D</b>ogs <b>N</b>ever <b>A</b>ct <b>D</b>umb <b>W</b>illingly".'}],
 dg:D.tree('Productivity metrics',[{t:'Per 100 hours',leaves:['Defects','TCs executed','TCs developed']},{t:'Per 100 test cases',leaves:['Defects / 100 TCs','Defects / 100 failed TCs']},{t:'Distribution',leaves:['Test phase effectiveness','Closed defect distribution']}],{cw:190}),
 qs:[
  {q:'In a test cycle 3 testers spent 120 hours, executed 360 test cases, of which 48 failed, and found 42 defects. Compute four productivity metrics.', m:'Long', a:`<p>Defects per 100 hrs = 42/120 × 100 = <b>35</b>. Test cases executed per 100 hrs = 360/120 × 100 = <b>300</b>. Defects per 100 test cases = 42/360 × 100 = <b>11.7</b>. Defects per 100 failed test cases = 42/48 × 100 = <b>87.5</b>.</p>`},
  {q:'Explain test phase effectiveness and closed defect distribution.', m:'Short', a:`<p>Test phase effectiveness: share of total defects found in each phase (unit, integration, system, acceptance) — shows which phases are catching defects; late-phase dominance signals weak early testing. Closed defect distribution: proportion closed as fixed, duplicate, not reproducible, as designed, deferred, won't fix — high non-fix shares point to unclear requirements or poor reports.</p>`}
 ]}
],
flashcards:[
 ['Internal standards','Naming & storage conventions, documentation, test coding, test reporting.'],
 ['External standards','Customer, national, international (IEEE 829, ISO 29119, ISO 9001).'],
 ['Test infrastructure components','TCDB, defect repository, SCM repository (+ test lab).'],
 ['TCDB holds','Test case details, product cross-ref, run history, defect cross-ref.'],
 ['SCM provides','Version control and change control of code and test artefacts.'],
 ['People management','Hire, motivate, retain (career path), team-build, train.'],
 ['Integrating with release','Sync points between dev & test: code freeze, build drops, cycles; joint triage.'],
 ['Steps to create a test plan','"Please Don\'t Do Easy Plans; Set Deadlines Early" — product analysis, strategy, objectives, criteria, resources, environment, schedule, deliverables.'],
 ['Suspension criteria example','Suspend if 50% of test cases fail, until bugs are fixed.'],
 ['Exit criteria example','80% (or 100% critical) test cases pass; no open Sev-1.'],
 ['Test plan attachments','Test design spec, test case spec, test procedure spec.'],
 ['Test item transmittal report','Version, location, status, persons, approval of items released to test.'],
 ['Deliverables after testing','Test results, release notes, defect report.'],
 ['Defect life cycle','New → Assigned → Open → Fixed → Retest → Verified → Closed (Reopened, Rejected, Duplicate, Deferred).'],
 ['Monitoring vs control','Monitoring compares actual vs plan; control takes corrective action.'],
 ['Metric vs measurement','Measurement = raw number; metric = relation of measurements (defects/KLOC).'],
 ['4 types of metrics','Project, Progress, Productivity, Release.'],
 ['Metrics program steps','Identify, Transform, Operational reqs, Analyse, Take action, Refine.'],
 ['Effort variance','(Actual − Revised estimate) ÷ Revised × 100.'],
 ['Schedule variance','(Actual days − Estimated days) ÷ Estimated × 100.'],
 ['Outstanding defects','Cumulative found − cumulative fixed.'],
 ['Weighted defects','5×extreme + 4×critical + 3×important + 2×minor + 1×cosmetic.'],
 ['Defect density','Defects ÷ KLOC.'],
 ['Defect removal rate','(Verification + testing defects) ÷ (those + customer defects) × 100.'],
 ['Defects per 100 hours','Defects ÷ testing hours × 100.'],
 ['Defects per 100 test cases','Defects ÷ test cases executed × 100.'],
 ['Test phase effectiveness','% of total defects found in each test phase.'],
 ['Closed defect distribution','Share closed as fixed, duplicate, not reproducible, as designed, deferred, won\'t fix.'],
 ['When to release (trend)','When cumulative found & fixed curves converge (outstanding ≈ 0).'],
 ['Perception: testers are adversaries — reply','Shared goal of quality; objective, non-personal reporting.']
],
quiz:[
 {q:'Naming and storage conventions for test artefacts are an example of:',o:['Internal standards','External standards','National standards','Customer standards'],a:0,why:'Internal standards: naming/storage, documentation, test coding, reporting.'},
 {q:'IEEE 829 is a(n):',o:['International standard for test documentation','Defect tracking tool','Internal coding standard','Metric'],a:0,why:'IEEE 829 defines test documents like plans, logs and reports.'},
 {q:'Which repository provides version and change control?',o:['SCM repository','TCDB','Defect repository','Test log'],a:0,why:'Software Configuration Management.'},
 {q:'Run history of each test case is stored in:',o:['TCDB','SCM','Release notes','Transmittal report'],a:0,why:'TCDB holds test case details, product x-ref, run history, defect x-ref.'},
 {q:'"Suspend testing if 50% of cases fail" is a:',o:['Suspension criterion','Exit criterion','Entry criterion','Deliverable'],a:0,why:'Suspension criteria define when to halt testing.'},
 {q:'Which is the FIRST step in creating a test plan?',o:['Product analysis','Establish deliverables','Plan environment','Define objectives'],a:0,why:'Understand the product, users and specs first.'},
 {q:'Version, location and approval of items released for testing are in the:',o:['Test item transmittal report','Test summary report','Test log','Incident report'],a:0,why:'It helps testers locate the correct test items.'},
 {q:'Input and output specifications for each test belong in the:',o:['Test case specification','Test design specification','Test procedure specification','Test policy'],a:0,why:'Procedure spec has steps; design spec has features & approach.'},
 {q:'A defect that fails retesting moves to:',o:['Reopened','Closed','Deferred','Rejected'],a:0,why:'Then back to Open for the developer.'},
 {q:'A defect to be fixed in a later release is marked:',o:['Deferred','Duplicate','Verified','New'],a:0,why:'Deferred = postponed.'},
 {q:'Monitoring test progress means:',o:['Comparing actual progress with the plan','Writing test cases','Fixing defects','Designing the architecture'],a:0,why:'Control is the corrective action that follows.'},
 {q:'Effort variance with revised estimate 50 PD and actual 60 PD is:',o:['+20%','−20%','+10%','+16.7%'],a:0,why:'(60 − 50)/50 × 100 = 20%.'},
 {q:'Schedule estimated 40 days, actual 36 days. Schedule variance:',o:['−10%','+10%','−11.1%','+4%'],a:0,why:'(36 − 40)/40 × 100 = −10% (ahead).'},
 {q:'Effort variance belongs to which metric type?',o:['Project','Progress','Productivity','Release'],a:0,why:'Project metrics measure adherence to plan.'},
 {q:'Defect find rate and outstanding defects are:',o:['Progress metrics','Project metrics','Productivity metrics','Code metrics'],a:0,why:'They show testing/product progress.'},
 {q:'50 defects in 200 testing hours = defects per 100 hours of:',o:['25','4','400','2.5'],a:0,why:'50/200 × 100 = 25.'},
 {q:'40 defects from 500 executed test cases = defects per 100 test cases of:',o:['8','12.5','0.8','80'],a:0,why:'40/500 × 100 = 8.'},
 {q:'Review 30, testing 90, customer 20 defects. Defect removal rate:',o:['85.7%','75%','66.7%','90%'],a:0,why:'120/140 × 100 = 85.7%.'},
 {q:'Open defects: 2 extreme, 1 critical, 0 important, 3 minor, 4 cosmetic. Weighted total?',o:['24','10','30','18'],a:0,why:'10 + 4 + 0 + 6 + 4 = 24.'},
 {q:'Which perception is a myth?',o:['Testing has no career path','Testing builds confidence','Testing provides information','Testing prevents defects'],a:0,why:'Organisations should provide clear career paths for testers.'},
 {q:'Agreed points like code freeze and build delivery between dev and test are called:',o:['Sync points','Checkpoints','Exit criteria','Milestone metrics'],a:0,why:'They integrate testing with the product release.'}
],
revision:`
<div class="two"><div>
<h3>Management</h3><ul>
<li>Standards: internal NDCR (naming/storage, docs, test coding, reporting); external CNI (customer, national, international — IEEE 829, ISO 29119).</li>
<li>Infrastructure TDS: TCDB, Defect repository, SCM (version + change control).</li>
<li>People: hire, motivate, retain (career path), team-build. Perceptions: not challenging, no career, why me, adversaries, at the end, no ownership, destructive.</li>
<li>Team together: one product team, sync points, joint triage, data not blame.</li></ul>
<h3>Plan</h3><ul>
<li>Components: scope, schedule, resources, tools, defect mgmt, risk mgmt, exit parameters.</li>
<li>8 steps: Product analysis, Design strategy, Define objectives, Establish criteria (suspension/exit), Plan resources, Setup environment, Determine schedule, Establish deliverables.</li>
<li>Attachments: design spec, case spec, procedure spec. Transmittal report: version, location, status, approval.</li>
<li>Deliverables: before (plan, design), during (scripts, data, logs), after (results, release notes, defect report).</li></ul>
</div><div>
<h3>Track & control</h3><ul>
<li>Life cycle: New → Assigned → Open → Fixed → Retest → Verified → Closed (+ Reopened, Rejected, Duplicate, Deferred).</li>
<li>Monitor: preparation, execution, defects, coverage, effort, environment. Control: reprioritise, resources, schedule/scope, suspend, escalate.</li>
<li>Summary report: summary, variances, comprehensiveness, results, evaluation, activities, recommendation.</li></ul>
<h3>Metrics — PPPR</h3>
<p class="formula">Effort/Schedule variance = (Actual − Plan) ÷ Plan × 100</p>
<p class="formula">Defect density = defects ÷ KLOC</p>
<p class="formula">Defect removal rate = (verif + test) ÷ (verif + test + customer) × 100</p>
<p class="formula">Weighted = 5E + 4C + 3I + 2M + 1Cos</p>
<p class="formula">Defects/100 hrs = D ÷ hrs × 100 · TCs exec/100 hrs = TC ÷ hrs × 100</p>
<p class="formula">Defects/100 TCs = D ÷ TC × 100 · Defects/100 failed = D ÷ failed × 100</p>
<p>Outstanding = cum. found − cum. fixed; release when they converge.</p>
</div></div>`
});
})();
