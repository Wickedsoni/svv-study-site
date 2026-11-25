/* Unit 4 additions from "Unit 4 Test Management and Metrics - Master Study Notes" and "UNIT - IV MATERIAL" (Dr R. Poorva Devi), Nov 2026 upload. */
SVV.extend(4, {
news:'Standards table (IEEE 829/1012, ISO 29119, DO-178C, ISO 26262…), TMMi levels, shift-left/right and other ways to fix the perception of testing, Tuckman/RACI, PERT effort estimation, risk exposure, configuration management and transmittal, issue vs risk, test summary report sections, Pareto and DRE worked examples, the control cycle, GQM, measurement scales, earned value (SPI/CPI/EAC), function points, COCOMO, S-curve, automation break-even, and about 20 practice problems with answers.',
add:{
/* ---------------------------------------------------------------- */
'standards-infra':{
 body:`
<h3>What test management is</h3>
<p>Planning, organising, staffing, directing, monitoring and controlling the testing effort so it finds the important defects and gives reliable information about quality within time, cost and people. Two special features: testing is <b>risk-driven</b> (never exhaustive) and its <b>output is information</b>, not a product.</p>
<table><tr><th>Function</th><th>In testing</th></tr>
<tr><td>Planning</td><td>Scope, approach, estimates, schedule, resources, risks</td></tr>
<tr><td>Organising</td><td>Roles, team structure, environments, tools</td></tr>
<tr><td>Staffing &amp; leading</td><td>Recruiting, training, motivation, communication</td></tr>
<tr><td>Monitoring &amp; controlling</td><td>Progress tracking, metrics, corrective action</td></tr>
<tr><td>Reporting</td><td>Status and summary reports to stakeholders</td></tr>
<tr><td>Improving</td><td>Lessons learned, process improvement, test maturity</td></tr></table>
<p>Levels of management: <b>organisation</b> (test policy, strategy) → <b>project</b> (master and level test plans) → <b>test level/cycle</b> (detailed plans, daily control).</p>
<h3>Standards used in software testing</h3>
<table><tr><th>Standard</th><th>Subject / use</th></tr>
<tr><td><b>IEEE 829-2008</b></td><td>Test documentation: plan, design, case, procedure, log, incident, summary</td></tr>
<tr><td><b>ISO/IEC/IEEE 29119</b> (parts 1–5)</td><td>Concepts, test processes, documentation, techniques, keyword-driven; replaces and extends IEEE 829 and BS 7925</td></tr>
<tr><td><b>IEEE 1012</b></td><td>Verification &amp; validation: V&amp;V plans and integrity levels across the whole life cycle (faculty material calls it foundational)</td></tr>
<tr><td>IEEE 1008</td><td>Unit testing process</td></tr>
<tr><td>IEEE 730</td><td>Software quality assurance plan</td></tr>
<tr><td>IEEE 610.12 / ISO 24765</td><td>Vocabulary</td></tr>
<tr><td>ISO/IEC 12207</td><td>Software life-cycle processes</td></tr>
<tr><td>ISO/IEC 25010</td><td>Product quality model (functional suitability, performance efficiency, compatibility, usability, reliability, security, maintainability, portability)</td></tr>
<tr><td>ISO 9001</td><td>Quality management system (organisation-wide)</td></tr>
<tr><td>CMMI, TMMi, TPI Next</td><td>Process and test-process maturity</td></tr>
<tr><td>Industry: <b>DO-178C</b> (avionics), <b>ISO 26262</b> (automotive), <b>IEC 62304</b> (medical devices), <b>IEC 61508</b> (industrial functional safety)</td><td>Mandatory rigour and coverage by criticality level</td></tr>
<tr><td>PCI DSS, HIPAA, GDPR</td><td>Payment, health, privacy rules → security and privacy tests</td></tr></table>
<p><b>Factors deciding the choice:</b> (1) regulation and contract (2) criticality and risk (3) organisation maturity (4) life-cycle model (agile = lean docs; V-model = full IEEE docs) (5) cost of compliance vs benefit (6) tool and skill support. <b>Faculty's 4 steps to choose:</b> analyse project context (size, complexity, industry) → involve stakeholders → prioritise the parts of the standard that matter most → select tools that support the chosen standard.</p>
<p><b>Tailoring:</b> adapt the standard to the project and record the reason for every omission.</p>
<h3>TMMi maturity levels</h3>
<ol><li><b>Initial</b> — chaotic, undefined testing.</li>
<li><b>Managed</b> — test policy, planning, monitoring, design, environment.</li>
<li><b>Defined</b> — test organisation, training, life-cycle integration, non-functional testing, peer reviews.</li>
<li><b>Measured</b> — measurement, product quality evaluation, advanced reviews.</li>
<li><b>Optimisation</b> — defect prevention, quality control, test process optimisation.</li></ol>
<p>Burnstein's TMM uses the same five-level idea (measurement program at level 4).</p>
<h3>Test infrastructure components</h3>
<table><tr><th>Component</th><th>Contents</th><th>Management concern</th></tr>
<tr><td>Test environment</td><td>Hardware, OS, browsers, DB, network, middleware, devices</td><td>Resemble production; separate from dev; stable</td></tr>
<tr><td>Test tools</td><td>Management, defect tracking, automation, performance, security, coverage, CI</td><td>Selection, licences, training, maintenance</td></tr>
<tr><td>Test data</td><td>Inputs, databases, files, accounts</td><td>Representative, refreshable, <b>masked/synthetic</b> for privacy</td></tr>
<tr><td>Test harnesses</td><td>Drivers, stubs, simulators, service virtualisation</td><td>Built and maintained like product code</td></tr>
<tr><td>Test lab</td><td>Physical/cloud space, device farm, usability room</td><td>Capacity, booking, security</td></tr>
<tr><td>Config &amp; version control</td><td>Source, builds, scripts, data, docs</td><td>Traceability, reproducibility</td></tr>
<tr><td>Documentation repository</td><td>Plans, cases, results</td><td>Access, baselines, retention</td></tr>
<tr><td>Support</td><td>Admin, backup, access control, help desk</td><td>Fast response to environment problems</td></tr></table>
<p><b>Practices:</b> separate dev / CI / system test / UAT / staging environments, each with an owner; environment spec + booking calendar; infrastructure as code, containers, VMs, snapshots, throw-away cloud environments; <b>smoke-test the environment</b> before each cycle; baseline data restored per cycle; access control and secrets handling. <b>Faculty list:</b> environment provisioning &amp; configuration, tool management (TestRail, Zephyr, Selenium, Playwright, JMeter), data management (anonymisation/masking), resource allocation &amp; monitoring, maintenance &amp; support. <b>Benefits:</b> reliable results, faster execution, lower cost, better collaboration, better quality.</p>
<p><b>Infrastructure risks:</b> environment unavailable/unstable (a main cause of slippage), differs from production, stale data, licence shortage, tool incompatibility, clashes. Mitigate with environment-readiness entry criteria, reserved capacity, service virtualisation and a named environment manager.</p>
<p><i>Worked example:</i> bank portal, 500 virtual users on web, Android and iOS → 2 app servers + 1 DB server cloned from production spec, masked copy of 50,000 customer records, payment-gateway simulator, 2 Android + 2 iOS devices + cloud device farm, 500-user load-tool licence, defect tracker; built by day 5, smoke-tested day 6 (system-test entry criterion), baseline data refreshed every Monday.</p>`,
 mn:[{hook:'TMMi levels: "I May Do More Optimising"', letters:[['I','Initial'],['M','Managed'],['D','Defined'],['M','Measured'],['O','Optimisation']], text:'Same shape as CMMI: chaos → planned → standardised → measured → improving.'},
     {hook:'Safety standards by industry: "Planes Drive Cars, Medics Run Factories"', text:'Planes → <b>DO-178C</b>; Cars → <b>ISO 26262</b>; Medical → <b>IEC 62304</b>; Factories/industrial → <b>IEC 61508</b>.'},
     {hook:'Choosing a standard: "RCM-LCT"', letters:[['R','Regulation & contract'],['C','Criticality & risk'],['M','Maturity of org'],['L','Life-cycle model'],['C','Cost vs benefit'],['T','Tool & skill support']], text:''}],
 dg:{svg:D.flow(['1 Initial','2 Managed','3 Defined','4 Measured','5 Optimisation'],{cols:5,bw:118,bh:56,numbered:false,title:'TMMi — test process maturity'}),cap:'TMMi climbs from ad-hoc testing to continuous test-process optimisation.'},
 qs:[
  {q:'Define test management. Name four of its functions.', m:'Short', a:`<p>Test management is planning, organising, staffing, directing, monitoring and controlling the testing effort so it finds important defects and reports quality reliably within time, cost and people. Functions: planning, organising, staffing/leading, monitoring &amp; controlling, reporting, improving.</p>`},
  {q:'Why are standards used in testing? Name two testing standards.', m:'Short', a:`<p>They give a common vocabulary, a minimum level of rigour, repeatable practice, comparable results across projects, audit evidence and legal/contractual compliance. Examples: IEEE 829 (test documentation), ISO/IEC/IEEE 29119 (testing processes and documents), IEEE 1012 (V&amp;V).</p>`},
  {q:'List four components of the test infrastructure.', m:'Short', a:`<p>Test environment (hardware, OS, DB, network), test tools, test data, test harnesses (drivers, stubs, simulators), test lab/device farm, configuration and version control, documentation repository, support.</p>`},
  {q:'Discuss test management and the choice of standards. Explain how test infrastructure is planned and managed.', m:'Long', a:`<p>Define test management and its functions; levels of management. Standards table (IEEE 829, 29119, 1012, 1008, 730, ISO 25010, ISO 9001, CMMI/TMMi, DO-178C, ISO 26262, IEC 62304, IEC 61508). Six factors for choosing + faculty's 4 steps; tailoring. Infrastructure: components table, environment practices (separate envs, IaC, smoke test, data masking), risks and mitigation, the bank-portal worked example, benefits.</p>`}
 ]},
/* ---------------------------------------------------------------- */
people:{
 body:`
<h3>Roles in a test organisation</h3>
<table><tr><th>Role</th><th>Main responsibilities</th></tr>
<tr><td>Test manager</td><td>Policy, strategy, master plan, budget, staffing, reporting to management, process improvement</td></tr>
<tr><td>Test lead</td><td>Level/cycle plan, task allocation, tracking, reviews, coaching</td></tr>
<tr><td>Test analyst / designer</td><td>Analyse requirements and risks; design cases and data</td></tr>
<tr><td>Tester / test engineer</td><td>Set up and execute, record results, log defects, retest</td></tr>
<tr><td>Automation engineer</td><td>Frameworks, scripts, tools</td></tr>
<tr><td>Performance / security specialists</td><td>Load, stress, penetration testing</td></tr>
<tr><td>Environment &amp; configuration manager</td><td>Environments, builds, data, version control</td></tr>
<tr><td>Tools administrator</td><td>Installation, licences, integration</td></tr>
<tr><td>Defect (triage) coordinator</td><td>Review, assign and track defects</td></tr>
<tr><td>Users / business reps; developers</td><td>Acceptance testing; unit tests, fixes, retest support</td></tr></table>
<p><b>Skills:</b> technical (programming, SQL, OS, networks, tools, architecture); testing (techniques, risk analysis, defect reporting, metrics); domain; soft (curiosity, scepticism, detail, persistence, clear writing, tact, teamwork). <b>Faculty view:</b> verification work (reviews, static analysis, walkthroughs — "building it right") is typically the QA team's; validation work (functional, performance, UAT — "building the right thing") involves a broader team and real users.</p>
<h3>Team structures and independence</h3>
<table><tr><th>Structure</th><th>Strength</th><th>Weakness</th></tr>
<tr><td>Developers test own code</td><td>Fast, cheap</td><td>Blind spots</td></tr>
<tr><td>Testers embedded in dev team</td><td>Collaboration, early involvement</td><td>Less independence</td></tr>
<tr><td>Independent test team</td><td>Objectivity, specialised skills</td><td>"Us vs them", late involvement</td></tr>
<tr><td>Outsourced / third party</td><td>Highest independence, flexible capacity</td><td>Contract, knowledge transfer, confidentiality</td></tr>
<tr><td>Testing centre of excellence</td><td>Reuse, standards, tools</td><td>Distance from projects</td></tr></table>
<p>Independence is a spectrum; more gives objectivity but risks isolation. Safety-critical software uses independent V&amp;V (IV&amp;V).</p>
<h3>Addressing the perception of testing</h3>
<table><tr><th>Myth</th><th>Reality / response</th></tr>
<tr><td>"Testing is the last phase; cut it when late"</td><td>Risk reduction across the life cycle; show the cost of late defects; involve testers from requirements</td></tr>
<tr><td>"Anyone can test"</td><td>Needs technique, domain and technical skill; career paths, certification</td></tr>
<tr><td>"Testers just find fault with developers"</td><td>Report about the product, not the person; praise good work</td></tr>
<tr><td>"Testers slow the release"</td><td>They reveal the true state; early testing and automation shorten the cycle</td></tr>
<tr><td>"Quality is the testers' job"</td><td>Everyone builds quality; testers find, devs and managers prevent</td></tr>
<tr><td>"A passing suite proves correctness"</td><td>Testing shows presence, not absence, of defects</td></tr>
<tr><td>"Testing is a dead-end career"</td><td>Automation, performance, security, management, quality engineering</td></tr></table>
<p><b>Faculty strategies to shift perception:</b> (1) <b>Shift-left</b> (QA in requirements/design) and <b>shift-right</b> (monitoring and user feedback in production); (2) transparent communication: tailor messages (business impact for executives, precise bug reports for developers), executive dashboards with KPIs, formal technical reviews, back findings with data; (3) manage stakeholders: <b>power-interest grid</b>, involve them in UAT, explain the "why"; (4) emphasise strategic value: align with business goals, test non-functional qualities, report defect leakage and resolution time; (5) culture of quality: break silos, empower testers, retrospectives.</p>
<h3>Taking the team together</h3>
<p><b>Tuckman stages:</b> Forming → Storming → Norming → Performing → Adjourning; the manager's style moves from directing → coaching → delegating.</p>
<ol><li>Shared goals in terms of product quality, not individual defect counts.</li>
<li>Clear roles and escalation: <b>RACI</b> (Responsible, Accountable, Consulted, Informed).</li>
<li>Regular communication: stand-ups, weekly status, defect triage, retrospectives.</li>
<li>Joint ownership with developers: shared reviews, test-first, pairing.</li>
<li>Training and knowledge sharing: brown-bag sessions, case reviews, team exploratory sessions.</li>
<li>Fair workload, realistic schedules.</li>
<li>Recognition and motivation: <b>Herzberg</b> (hygiene factors prevent dissatisfaction; motivators — achievement, recognition, growth — create satisfaction), <b>Maslow</b>.</li>
<li>Diversity of thinking.</li>
<li>Metrics for improvement, never punishment.</li></ol>
<p><b>Faculty phases:</b> before development (involve stakeholders early, integrate V&amp;V into requirements and design); during development (collaboration, shared traceability tools, continuous verification); during testing (open validation sessions, align on goals, iterative validation).</p>
<p><b>Conflict</b> (severity, release readiness, schedule squeeze, environment blame): agreed definitions, severity/priority guidelines, triage board, objective data, escalate only after direct discussion, record decisions. Thomas-Kilmann styles: competing, collaborating, compromising, avoiding, accommodating — aim for collaborating.</p>
<p><i>Staffing example:</i> 20 person-weeks design + 60 execution → 2 analysts × 10 weeks + 4 testers × 15 weeks + part-time environment engineer, 2 days performance-tool training, RACI so every task has one accountable person.</p>`,
 mn:[{hook:'Tuckman: "Form, Storm, Norm, Perform, Adjourn" — it rhymes', text:'Leadership: Direct (forming) → Coach (storming/norming) → Delegate (performing).'},
     {hook:'RACI = "Really Angry Cats Ignore"', letters:[['R','Responsible (does it)'],['A','Accountable (owns it, one person)'],['C','Consulted (two-way)'],['I','Informed (one-way)']], text:''},
     {hook:'Shift LEFT = earlier, shift RIGHT = into production', text:'Left on the timeline = requirements and design reviews; right = monitoring, canary releases, user feedback.'}],
 dg:{svg:D.flow(['Forming','Storming','Norming','Performing','Adjourning'],{cols:5,bw:118,bh:56,title:'Tuckman — stages of team development'}),cap:'Draw this when asked how to "take the team together".'},
 qs:[
  {q:'What is independence of testing? Give two levels of it.', m:'Short', a:`<p>The degree to which testers are separate from the authors of the work, giving objectivity. Levels: developers testing their own code (lowest); testers embedded in the development team; an independent test team in the organisation; an outsourced/third-party test organisation (highest). Safety-critical systems use IV&amp;V.</p>`},
  {q:'Explain the roles, skills and structure of a test team. How can perceptions about testing be addressed and a team brought together?', m:'Long', a:`<p>Roles table (manager, lead, analyst, tester, automation engineer, specialists, environment manager, tools admin, triage coordinator). Skills: technical, testing, domain, soft. Structures and independence table. Perception myths vs reality, plus faculty strategies: shift-left/right, tailored communication and dashboards, power-interest grid, align with business goals, culture of quality. Team: Tuckman stages, RACI, communication rhythm, joint ownership, training, recognition (Herzberg), metrics for improvement not blame, conflict handling (Thomas-Kilmann).</p>`}
 ]},
/* ---------------------------------------------------------------- */
'test-plan':{
 body:`
<h3>IEEE 829 components with contents</h3>
<table><tr><th>#</th><th>Component</th><th>What it contains</th></tr>
<tr><td>1</td><td>Test plan identifier</td><td>Unique ID and version, e.g. VV-TP-SYS-1.2</td></tr>
<tr><td>2</td><td>Introduction</td><td>Purpose, scope, background, references, glossary</td></tr>
<tr><td>3</td><td>Test items</td><td>Items with versions and delivery; items not tested</td></tr>
<tr><td>4</td><td>Features to be tested</td><td>Functions and quality attributes linked to requirement and risk</td></tr>
<tr><td>5</td><td>Features not to be tested</td><td>Exclusions with reasons</td></tr>
<tr><td>6</td><td>Approach</td><td>Levels, techniques, types, tools, automation, data/environment strategy, metrics</td></tr>
<tr><td>7</td><td>Item pass/fail criteria</td><td>Measurable: coverage, pass rate, open defects by severity</td></tr>
<tr><td>8</td><td>Suspension &amp; resumption</td><td>When to stop (blocking defect, unstable build, env down) and what is needed to restart</td></tr>
<tr><td>9</td><td>Test deliverables</td><td>Plan, specs, cases, scripts, logs, defect reports, summary report, metrics</td></tr>
<tr><td>10</td><td>Testing tasks</td><td>Work breakdown with dependencies</td></tr>
<tr><td>11</td><td>Environmental needs</td><td>Hardware, software, tools, data, facilities, security</td></tr>
<tr><td>12</td><td>Responsibilities</td><td>Who does / approves each task (RACI)</td></tr>
<tr><td>13</td><td>Staffing &amp; training</td><td>Numbers, skills, dates, training</td></tr>
<tr><td>14</td><td>Schedule</td><td>Milestones, durations, retest allowance</td></tr>
<tr><td>15</td><td>Risks &amp; contingencies</td><td>Product, project, process risks and responses</td></tr>
<tr><td>16</td><td>Approvals</td><td>Test manager, PM, customer rep, QA signatures</td></tr></table>
<p><b>Faculty's 9-group version:</b> (1) introduction &amp; objectives (purpose, scope, objectives) (2) strategy &amp; approach (methodology, levels, types, techniques) (3) test items &amp; environment (items, environment, data) (4) roles, responsibilities &amp; resources (roles, staffing/training, tools) (5) schedule &amp; deliverables (milestones, effort estimate, deliverables) (6) entry &amp; exit criteria (7) risk management (8) defect management (9) approvals.</p>
<p><b>Entry:</b> previous level exit met; build with release notes passes smoke test; environment and data ready; cases reviewed; staff available. <b>Exit:</b> all planned tests run; e.g. ≥95% pass; no open Sev-1/2; requirements coverage 100%, statement ≥80%; discovery rate below threshold; sign-off. <b>Suspension:</b> e.g. &gt;20% tests blocked, crash on start-up, environment down &gt;1 day.</p>
<p>A plan is written at two levels: a <b>master test plan</b> and <b>level test plans</b> (plus type plans such as performance). Qualities: specific, risk-based, data-based estimates, agreed, version-controlled, kept up to date.</p>
<h3>Estimating test effort</h3>
<table><tr><th>Method</th><th>Idea</th></tr>
<tr><td>Work breakdown (bottom-up)</td><td>List tasks, estimate each, sum</td></tr>
<tr><td>Ratio of development effort</td><td>Testing as a % of dev effort from history (often 25–40%)</td></tr>
<tr><td>Test point analysis</td><td>Weight cases/function points and quality factors</td></tr>
<tr><td><b>Three-point (PERT)</b></td><td>Expected = (O + 4M + P) ÷ 6</td></tr>
<tr><td>Experience / Delphi</td><td>Expert consensus</td></tr>
<tr><td>Defect-based</td><td>Expected defects × time to find, fix and retest</td></tr></table>
<p><b>Worked example:</b> execute 400 cases × 12 min = 80 h; 30% fail and need one retest at 8 min → 120 × 8 = 16 h; design 400 × 20 min = 133.3 h; environment set-up O 16, M 24, P 50 → PERT = (16 + 96 + 50)/6 = <b>27 h</b>. Subtotal 256.3 h + 10% reporting = <b>≈ 282 h ≈ 47 person-days</b> (6 h/day) → about 12 working days with 4 testers.</p>
<h3>Risk-based testing</h3>
<p class="formula">Risk exposure = probability × impact</p>
<table><tr><th>Feature</th><th>P (1–5)</th><th>I (1–5)</th><th>Exposure</th><th>Effort</th></tr>
<tr><td>Payment</td><td>3</td><td>5</td><td>15</td><td>Deep: boundary, security, load</td></tr>
<tr><td>Login</td><td>2</td><td>5</td><td>10</td><td>Medium-deep: security, negative</td></tr>
<tr><td>Report export</td><td>2</td><td>2</td><td>4</td><td>Light: basic positive</td></tr></table>
<table><tr><th>Project risk</th><th>Mitigation / contingency</th></tr>
<tr><td>Late build</td><td>Don't compress silently; cut scope by risk; agree schedule change</td></tr>
<tr><td>Unstable environment</td><td>Entry smoke test; booked capacity; service virtualisation</td></tr>
<tr><td>Requirements change</td><td>Change control; impact analysis; regression suite</td></tr>
<tr><td>Staff loss</td><td>Cross-training; documented scripts</td></tr>
<tr><td>Tool problems</td><td>Pilot; vendor support; manual fallback</td></tr></table>`,
 mn:[{hook:'PERT = "One Optimist, Four Mostly-likelies, One Pessimist, split Six ways"', text:'(O + 4M + P) ÷ 6. E.g. 20, 30, 52 → (20 + 120 + 52)/6 = 32 h.'},
     {hook:'IEEE 829 test plan (16): "I Introduce Items, Features, Non-features; Approach Passes Suspension; Deliver Tasks Every Responsible Staff Schedules Risky Approvals"', text:'Identifier · Introduction · Items · Features · Features-not · Approach · Pass/fail · Suspension · Deliverables · Tasks · Environment · Responsibilities · Staffing · Schedule · Risks · Approvals.'}],
 qs:[
  {q:'Name four items in a test plan and state the purpose of suspension criteria.', m:'Short', a:`<p>E.g. test items, features to be tested, approach, item pass/fail criteria, environmental needs, schedule, risks and contingencies, approvals. Suspension criteria state when testing must be paused (blocking defect, unstable build, environment down, &gt;20% blocked) so effort isn't wasted, and resumption requirements state what must happen to restart.</p>`},
  {q:'Describe the components of a test plan and its attachments. Prepare a test plan outline for an online examination system and estimate the effort for 300 cases.', m:'Long', a:`<p>List the 16 IEEE 829 components (or the faculty's 9 groups) with contents; attachments (RTM, design/case/procedure specs, data/environment specs, risk register, schedule, WBS, defect procedure, tool plan, entry/exit checklist, report templates). Outline for an exam system: items (login, question service, timer, auto-save, result module, v1.0), features in/out, approach (functional, load test 2,000 students at 10:00, security against answer tampering, usability on phones), pass/fail (≥95% pass, no Sev-1/2), suspension (&gt;20% blocked), environment, RACI, schedule, risks. Effort: design 300 × 20 min = 100 h; execute 300 × 12 min = 60 h; 30% retest at 8 min = 12 h; environment via PERT (e.g. 16/24/50 → 27 h); subtotal 199 h + 10% = ≈ 219 h ≈ 36.5 person-days.</p>`},
  {q:'Compute the three-point estimate for O = 20, M = 30, P = 52 hours.', m:'Short', a:`<p>(20 + 4 × 30 + 52) ÷ 6 = (20 + 120 + 52) ÷ 6 = 192 ÷ 6 = <b>32 hours</b>.</p>`}
 ]},
/* ---------------------------------------------------------------- */
attachments:{
 body:`
<h3>Attachments to the test plan</h3>
<table><tr><th>Attachment</th><th>Purpose</th></tr>
<tr><td>Requirements traceability matrix</td><td>Links requirements to tests; proves coverage</td></tr>
<tr><td>Test design / case / procedure specifications</td><td>Features and techniques; detailed cases; execution steps</td></tr>
<tr><td>Test data specification</td><td>Data sets, sources, masking, refresh</td></tr>
<tr><td>Test environment specification</td><td>Servers, versions, configuration, access</td></tr>
<tr><td>Risk register</td><td>Probability, impact, owner, response</td></tr>
<tr><td>Schedule (Gantt) and resource plan; WBS and estimates</td><td>Dates, assignments; basis of effort and cost</td></tr>
<tr><td>Defect management procedure</td><td>Life cycle, severity/priority guide, tools</td></tr>
<tr><td>Test tool plan / tools documentation</td><td>Tools, licences, training, config guides</td></tr>
<tr><td>Entry/exit checklist; summary report template</td><td>Level gates; reporting format</td></tr>
<tr><td>Relevant design documents; change log and approval signatures</td><td>Context; history of plan versions</td></tr></table>
<p><b>Master vs level plan:</b> the master plan fixes overall approach and resources; level plans refer to it and add detail (e.g. integration order and stubs). <b>Plan review checklist:</b> every requirement covered? exit criteria measurable? retest/regression allowance? risks stated? environment ready before start? roles and approvals clear?</p>
<h3>Locating test items = configuration management</h3>
<p>Testers must always know <b>exactly which version</b> they are testing, where it is, and which tests and results go with it. A <b>configuration item (CI)</b> is anything under control (source, builds, requirements, test plans, cases, scripts, data, environment definitions, tool versions, defects). A <b>baseline</b> is an agreed, reviewed version changed only through change control (e.g. Build 2.3.1, Test plan v1.2).</p>
<table><tr><th>SCM activity</th><th>Meaning for testing</th></tr>
<tr><td>Identification</td><td>Unique name and version per item/build (shop-2.3.1+build.457)</td></tr>
<tr><td>Version control</td><td>Git/SVN, branches, tags; never test an untagged build</td></tr>
<tr><td>Change control</td><td>Requests reviewed, approved, recorded; affected tests identified</td></tr>
<tr><td>Status accounting</td><td>What version is where, what changed</td></tr>
<tr><td>Audit</td><td>Build tested = build delivered</td></tr>
<tr><td>Build &amp; release management</td><td>Repeatable builds, release notes, promotion between environments</td></tr></table>
<pre><code>TEST ITEM TRANSMITTAL
Item: shop-web 2.3.1 (build 457)          Date: 2026-11-21
Location: git tag v2.3.1; artefact repo/shop/2.3.1/shop.war
Changes: CR-88 gift voucher; fixes DEF-201, DEF-207, DEF-212
Known open: DEF-198 (low) report export slow
Install: see deploy.md; DB migration 14
Unit tests: 1,240 run, 1,240 pass, 78% statement coverage
Contact: Rahul (dev lead)     Approved: ____</code></pre>
<p>Testing accepts the build only after a smoke test. <b>Rules:</b> test only tagged, reproducible builds; record the build in every log and defect; version tests with the product; control environment and data as CIs; smoke-test every build; use release notes + traceability to pick regression tests. <i>Example:</i> DEF-212 reported on build 457, fixed in 461, retest recorded against 461; if it reappears in 470 the history shows when it returned.</p>
<p><b>Faculty view — where to locate items:</b> during <i>verification</i>: SRS (clarity, completeness), design docs and DFDs, source code (reviews, static analysis), the test plans and cases themselves; during <i>validation</i>: functional, non-functional, UAT, integration and system tests on the built product. Manage items with test management tools, traceability to requirements, and status records (in review, approved, passed, failed).</p>
<h3>Managing issues</h3>
<p>An <b>issue</b> is any event needing attention and a decision: product defects, but also environment failures, missing information, ambiguous requirements, resource or schedule threats, tool problems, disagreements.</p>
<table><tr><th>Type</th><th>Example</th><th>Owner</th></tr>
<tr><td>Product defect</td><td>Wrong calculation</td><td>Development</td></tr>
<tr><td>Environment</td><td>DB server down</td><td>Environment manager</td></tr>
<tr><td>Test item</td><td>Build won't install</td><td>Build manager</td></tr>
<tr><td>Requirements</td><td>Ambiguous statement</td><td>Business analyst</td></tr>
<tr><td>Process</td><td>Cases not reviewed</td><td>Test lead</td></tr>
<tr><td>Resource / schedule</td><td>Tester unavailable, late build</td><td>Project manager</td></tr>
<tr><td>Tool</td><td>Automation fails on new browser</td><td>Tool admin</td></tr>
<tr><td>Communication</td><td>Defect disputed</td><td>Test manager</td></tr></table>
<p><b>Process:</b> identify &amp; log → assess impact → assign owner + due date → resolve/work around → verify → close (keep for lessons) → escalate if overdue (lead → test manager → PM → steering group).</p>
<p><b>Issue vs risk:</b> a risk <i>may</i> happen (has a probability); an issue <i>has</i> happened (probability 1). When a risk occurs it becomes an issue and its contingency plan is triggered.</p>
<p><b>Change and scope pressure:</b> state impact on risk and coverage → offer options (cut scope by risk, add people/tools, move the date, release with known defects explicitly accepted) → record who decided. Silent compression of testing is the most common management failure.</p>`,
 mn:[{hook:'SCM activities: "I Value Clean Status Audits, Boss"', letters:[['I','Identification'],['V','Version control'],['C','Change control'],['S','Status accounting'],['A','Audit'],['B','Build & release mgmt']], text:''},
     {hook:'Risk = MAYBE tomorrow · Issue = HAPPENING today', text:'Risk management prevents issues; issue management handles them.'},
     {hook:'Issue process: "Log, Assess, Assign, Resolve, Verify, Close — Escalate if late"', text:''}],
 qs:[
  {q:'Define a baseline and a configuration item.', m:'Short', a:`<p>A configuration item is anything placed under configuration control (source files, builds, requirements, test plans, cases, scripts, data, environment definitions, tool versions). A baseline is an agreed, formally reviewed version of one or more CIs that can be changed only through change control (e.g. Build 2.3.1 baseline).</p>`},
  {q:'What is a test item transmittal report?', m:'Short', a:`<p>The IEEE 829 hand-over document that accompanies each build delivered to testing: item identifier and version, location (repo tag, artefact path), what changed (features, fixed defect IDs), known open defects, installation/configuration instructions, the responsible person and the status of earlier testing (e.g. unit test results). Testing accepts the build after a smoke test.</p>`},
  {q:'Differentiate an issue from a risk.', m:'Short', a:`<p>A risk is a possible future problem with a probability below 1; it is managed by mitigation and contingency planning. An issue is a problem that has already occurred (probability 1); it is logged, assigned, resolved and escalated. When a risk materialises it becomes an issue.</p>`},
  {q:'Explain how test items are located and controlled (configuration management, transmittal) and how issues are managed.', m:'Long', a:`<p>Why version knowledge matters; CI and baseline; SCM activities table (identification, version control, change control, status accounting, audit, build/release); transmittal report sample; smoke test acceptance; practical rules; DEF-212 traceability example; faculty view of locating items in verification vs validation. Issues: definition, types table with owners, 7-step process with escalation, issue log example, issue vs risk, handling scope pressure.</p>`}
 ]},
/* ---------------------------------------------------------------- */
documents:{
 body:`
<h3>Why document testing</h3>
<p>(a) Communicate what will be and was tested (b) make testing repeatable and auditable (c) support planning and control (estimates, metrics) (d) traceability from requirements to results (e) hand-over and training (f) evidence for customers, regulators, maintenance (g) lessons learned. Amount is tailored to risk: heavy for safety-critical, light and living for agile.</p>
<table><tr><th>Group</th><th>Document</th><th>Written by → used by</th></tr>
<tr><td>Policy &amp; strategy</td><td>Test policy, test strategy</td><td>Senior management / test manager → all projects</td></tr>
<tr><td>Planning</td><td>Master and level test plans</td><td>Test manager / lead → project team, management</td></tr>
<tr><td>Specification</td><td>Design spec, case spec, procedure spec (script), data &amp; environment spec</td><td>Analysts, testers → testers, automation</td></tr>
<tr><td>Traceability</td><td>Requirements traceability matrix</td><td>Analyst → management, auditors</td></tr>
<tr><td>Execution</td><td>Item transmittal, test log, incident (defect) report</td><td>Developers, testers → testers, developers, triage</td></tr>
<tr><td>Reporting</td><td>Status (progress) report, summary (completion) report</td><td>Test lead / manager → PM, customer</td></tr>
<tr><td>Evidence</td><td>Result records, acceptance certificate</td><td>Testers, customer → auditors</td></tr></table>
<p><b>Faculty list of types:</b> test policy, test strategy, test plan, test cases, RTM, test scripts (code for automated tests), bug reports, test reports, and <b>test protocols</b> (procedures, tools and metrics for qualification/validation testing). <b>Uses:</b> planning, guidance for execution, tracking and tracing, status reporting, project alignment (SRS as the benchmark for both verification and validation).</p>
<h3>Test summary report: 8 sections (IEEE 829)</h3>
<table><tr><th>#</th><th>Section</th><th>Content</th></tr>
<tr><td>1</td><td>Identifier &amp; references</td><td>Report ID, plan, items and versions</td></tr>
<tr><td>2</td><td>Summary</td><td>What was tested, outcome, recommendation</td></tr>
<tr><td>3</td><td>Variances</td><td>Deviations from plan/design/procedures and why</td></tr>
<tr><td>4</td><td>Comprehensiveness assessment</td><td>Coverage achieved vs plan; features not tested</td></tr>
<tr><td>5</td><td>Summary of results</td><td>Planned/executed/passed/failed/blocked; defects found, fixed, open by severity</td></tr>
<tr><td>6</td><td>Evaluation</td><td>Quality per item, residual risk, reliability estimate</td></tr>
<tr><td>7</td><td>Summary of activities</td><td>Effort, resources, cost, calendar time</td></tr>
<tr><td>8</td><td>Approvals</td><td>Signatures</td></tr></table>
<pre><code>TEST SUMMARY REPORT  System test, ShopPortal 2.3.1  21 Nov 2026
Planned 420; executed 408 (97%); passed 371 (91% of executed);
failed 37; blocked 12 (environment).
Requirement coverage 98% (49 of 50); not covered: R44 (deferred).
Defects: 64 found; 55 fixed and verified; 9 open (1 high, 3 medium, 5 low).
Open high: DEF-231 payment timeout under 500 users (fix planned 24 Nov).
Variance: performance test slipped 3 days (late environment).
Recommendation: do not release until DEF-231 closed.</code></pre>
<p><b>Status (progress) report</b> (daily/weekly): period, work done/planned, metrics, blockers, risks, plan changes, forecast, decisions needed. <b>Analysis inside reports:</b> coverage gaps, results by feature and defect clusters, defects by severity/module/cause/phase/age, arrival vs closure trend, residual risk in business terms, DDP/DRE, recommendation (release / with conditions / not).</p>
<p><b>Faculty's report kinds:</b> test summary, test execution (per cycle), defect, test coverage, traceability matrix, and <b>test closure</b> report (whole effort, lessons learned). They serve stakeholder communication, decision making, continuous improvement and justification of testing effort.</p>`,
 mn:[{hook:'Summary report (8): "I Saw Very Clever Results; Evaluate Activities, Approve"', letters:[['I','Identifier'],['S','Summary'],['V','Variances'],['C','Comprehensiveness'],['R','Results summary'],['E','Evaluation'],['A','Activities summary'],['A','Approvals']], text:''},
     {hook:'Faculty report kinds: "Some Experts Draw Clear Test Charts"', letters:[['S','Summary'],['E','Execution'],['D','Defect'],['C','Coverage'],['T','Traceability'],['C','Closure']], text:''}],
 qs:[{q:'Describe the types and uses of test documents. Write a test summary report outline and explain how defect reports are analysed and tracked.', m:'Long', a:`<p>Why document (7 reasons). Types by group table (policy/strategy, planning, specification, traceability, execution, reporting, evidence) plus faculty's list incl. test protocols and scripts; uses by audience. Summary report: 8 IEEE 829 sections with the ShopPortal sample. Defect analysis: by severity/status, arrival vs closure trend, density by module, age, reopen rate, origin/detection phase, root cause, Pareto; tracking via a DTS (Jira, Bugzilla) through the life cycle with a triage board.</p>`}]
},
/* ---------------------------------------------------------------- */
tracking:{
 body:`
<h3>Defect tracking in practice</h3>
<p><b>Tools (DTS):</b> Jira, Bugzilla, Redmine, Azure DevOps, Mantis. <b>Report fields:</b> ID, title, date, reporter, product/version/build, environment, module, type and phase of origin, steps to reproduce, expected vs actual, severity, priority, attachments, status, assignee, resolution (fixed, duplicate, cannot reproduce, not a defect, deferred, won't fix), fix build, verification.</p>
<p><b>Good defect report:</b> one defect per report; short specific title ("Cart total ignores coupon after quantity change"); exact steps from a clean state; expected vs actual; evidence; version and environment; neutral wording (about the product, not the person).</p>
<p><b>States:</b> New → Assigned → Open → Fixed → Ready for retest → Verified/Closed; side states Reopened, Rejected, Duplicate, Deferred, Cannot reproduce. A <b>triage board</b> (test lead, devs, business) sets severity/priority; fix-time SLAs by severity (e.g. critical within 24 h).</p>
<table><tr><th></th><th>High priority</th><th>Low priority</th></tr>
<tr><td><b>High severity</b></td><td>Crash on payment: fix now</td><td>Crash in rare admin export: schedule</td></tr>
<tr><td><b>Low severity</b></td><td>Wrong company name on home page: fix soon</td><td>Minor alignment: backlog</td></tr></table>
<h3>Analysing tracker data</h3>
<table><tr><th>Analysis</th><th>Question answered</th></tr>
<tr><td>By severity and status</td><td>How serious is the open set? Is release safe?</td></tr>
<tr><td>Arrival vs closure trend</td><td>Converging? (arrival falling, closure above arrival)</td></tr>
<tr><td>Density by module</td><td>Where are the clusters?</td></tr>
<tr><td>Defect age</td><td>Are fixes stuck?</td></tr>
<tr><td>Reopen rate</td><td>Quality of fixes</td></tr>
<tr><td>Origin vs detection phase</td><td>Which phase injects, which fails to detect? (DRE)</td></tr>
<tr><td>Root cause</td><td>Where to prevent</td></tr>
<tr><td>Rejected / duplicate rate</td><td>Quality of reports</td></tr></table>
<h3>Worked: Pareto analysis</h3>
<table><tr><th>Module</th><th>Defects</th><th>Cumulative %</th></tr>
<tr><td>Payment</td><td>30</td><td>46.2</td></tr><tr><td>Cart</td><td>15</td><td>69.2</td></tr><tr><td>Search</td><td>8</td><td>81.5</td></tr><tr><td>Login</td><td>5</td><td>89.2</td></tr><tr><td>Others</td><td>7</td><td>100</td></tr></table>
<p>Total 65. Three of five groups account for 81.5% → extra tests and design review go to Payment and Cart.</p>
<h3>Worked: DRE by phase</h3>
<p>Found: requirements review 10, design review 15, unit 40, integration 25, system 30, acceptance 10, after release 20 → total 150. Before release 130 → <b>DRE = 130/150 = 86.7%</b>. System-test DDP: defects present when system test began = 30 + 10 + 20 = 60 → 30/60 = <b>50%</b>.</p>
<p><b>RCA:</b> five whys or fishbone (people, process, tools, requirements, environment) → record cause category and preventive action → review in retrospectives. <b>Tracker discipline:</b> one tracker, mandatory fields, same-day status updates, weekly clean-up, reports from the tool, no individual blame.</p>
<p><b>Faculty: reporting ↔ problem tracking.</b> Tracking data (opened, resolved, status) feeds reports; reports show whether resolution is improving or new issues are spiking; both share the goal of a full view of quality. Good reports: defined metrics, tailored to audience, focus on insights and risks, visual, accurate.</p>`,
 mn:[{hook:'Defect report must-haves: "STEER" + severity/priority', letters:[['S','Short specific title'],['T','Steps to reproduce'],['E','Expected vs actual'],['E','Evidence (screenshots/logs)'],['R','Release / build + environment']], text:''},
     {hook:'Pareto: "Sort, Sum, Stop at 80"', text:'Rank modules by defects, accumulate %, target those up to ~80%.'}],
 qs:[
  {q:'Defects found: requirements review 10, design review 15, unit 40, integration 25, system 30, acceptance 10, field 20. Compute DRE and the DDP of system testing.', m:'Short', a:`<p>Total = 150; removed before release = 130 → DRE = 130/150 = <b>86.7%</b>. Defects present at start of system test = 30 + 10 + 20 = 60 → system-test DDP = 30/60 = <b>50%</b>.</p>`},
  {q:'Module defects: Payment 30, Cart 15, Search 8, Login 5, Others 7. Perform a Pareto analysis.', m:'Short', a:`<p>Total 65. Cumulative: Payment 46.2%, Cart 69.2%, Search 81.5%, Login 89.2%, Others 100%. Payment, Cart and Search (3 of 5) give ~80% of defects → focus extra testing and design review on Payment and Cart.</p>`}
 ]},
/* ---------------------------------------------------------------- */
monitoring:{
 body:`
<h3>Monitoring vs controlling</h3>
<p><b>Monitoring</b> = collecting and reviewing data on what is actually happening (progress, results, coverage, defects, cost, risks). <b>Controlling</b> = acting on it: compare with plan, decide corrective actions, re-plan. Together a feedback loop throughout testing.</p>
<p><b>Control cycle:</b> Plan (baseline) → Execute → Measure → Compare with plan and exit criteria → Analyse causes, forecast → Act (correct or re-plan, communicate) → Repeat each period.</p>
<table><tr><th>Area</th><th>Question</th><th>Measures</th></tr>
<tr><td>Schedule</td><td>On time?</td><td>Planned vs actual execution, milestone slip</td></tr>
<tr><td>Effort &amp; cost</td><td>Within budget?</td><td>Effort and cost variance</td></tr>
<tr><td>Product quality</td><td>Stable and improving?</td><td>Pass rate, open defects by severity, arrival/closure</td></tr>
<tr><td>Coverage</td><td>Enough of the right things?</td><td>Requirement, risk, code coverage</td></tr>
<tr><td>Risk</td><td>What changed?</td><td>Exposure, new risks</td></tr>
<tr><td>Blockers</td><td>What stops testers?</td><td>Blocked tests, downtime hours</td></tr>
<tr><td>Defect handling</td><td>Fixes keeping up?</td><td>Age, reopen rate, turnaround</td></tr>
<tr><td>Exit criteria</td><td>Can we stop?</td><td>Checklist status</td></tr></table>
<p><b>Techniques:</b> stand-ups and weekly status; execution and defect dashboards; burn-down/burn-up; S-curve; Gantt and critical path; earned value (PV/EV/AC); <b>RAG</b> status (green on track, amber at risk, red off track); risk-register review; audits. <b>Faculty:</b> monitoring = track progress, collect KPIs (pass/fail rates, detection rate, density, coverage, progress vs schedule, resource utilisation), analyse, report; control = identify deviations, corrective action (re-prioritise, adjust schedule/resources, change approach, process improvement), manage risks, ensure exit criteria. Tools: Jira, Azure DevOps, TestRail dashboards.</p>
<table><tr><th>Situation</th><th>Corrective action</th></tr>
<tr><td>Execution behind plan</td><td>Add testers, automate repeats, drop low-risk tests, extend, brief overtime</td></tr>
<tr><td>Many blocked tests</td><td>Fix environment first, stubs/service virtualisation, reorder</td></tr>
<tr><td>Defect arrival not falling</td><td>Delay exit, RCA, design review, more unit tests</td></tr>
<tr><td>Slow fixes</td><td>Escalate in triage, adjust priorities</td></tr>
<tr><td>Poor builds (smoke fails)</td><td>Tighten build acceptance, reject builds</td></tr>
<tr><td>Coverage below target</td><td>Add tests for uncovered risks</td></tr>
<tr><td>Requirements changed</td><td>Impact analysis, update tests, re-estimate</td></tr></table>
<p><b>Stopping:</b> when agreed exit criteria are met or management consciously accepts the residual risk. <b>Reliability-based</b> stop: failure intensity at target (e.g. &lt;1 critical failure per 1,000 h). <b>Cost-based</b> stop: cost of finding the next defect exceeds its expected field cost.</p>
<h3>Worked: weekly control (400 cases over 4 weeks)</h3>
<table><tr><th>Week</th><th>Planned cum.</th><th>Actual cum.</th><th>Passed</th><th>Opened</th><th>Closed</th><th>Open severe</th></tr>
<tr><td>1</td><td>100</td><td>80</td><td>62</td><td>24</td><td>10</td><td>5</td></tr>
<tr><td>2</td><td>200</td><td>170</td><td>141</td><td>22</td><td>25</td><td>4</td></tr>
<tr><td>3</td><td>300</td><td>270</td><td>235</td><td>12</td><td>20</td><td>2</td></tr>
<tr><td>4</td><td>400</td><td>372</td><td>340</td><td>6</td><td>15</td><td>1</td></tr></table>
<p>Exit: ≥95% executed, ≥92% passed, no open Sev-1/2. Week 4: executed 372/400 = <b>93%</b>; pass 340/372 = <b>91.4%</b>; 1 severe open → <b>not met</b> (red). Closure exceeds arrival since week 2 → converging (green trend). Action: one extra week, two added testers for the remaining 28 cases, retest the severe defect, then decide.</p>`,
 mn:[{hook:'Control cycle: "Please Execute My Clever Analysis Again"', letters:[['P','Plan'],['E','Execute'],['M','Measure'],['C','Compare'],['A','Analyse'],['A','Act'],['↻','Repeat']], text:''},
     {hook:'RAG = traffic lights', text:'Green on track · Amber at risk · Red off track (always with an explanation and an action).'}],
 qs:[{q:'Explain how test progress is monitored and controlled. Include the control cycle, techniques, corrective actions and exit criteria, with a worked example.', m:'Long', a:`<p>Monitoring vs controlling; the 6–7-step cycle (draw it); what is monitored table; techniques (dashboards, S-curve, burn-down, EVM, RAG, risk review); corrective actions table; exit criteria and stopping (criteria-based, reliability-based, cost-based); the 4-week worked example: 93% executed, 91.4% passed, one severe open → not met, trend converging → extend one week with two extra testers.</p>`}]
},
/* ---------------------------------------------------------------- */
'metrics-intro':{
 body:`
<h3>Measure, measurement, metric, indicator</h3>
<table><tr><th>Term</th><th>Meaning</th><th>Example</th></tr>
<tr><td>Measure</td><td>Direct quantitative value obtained by counting/reading</td><td>408 cases executed; 64 defects</td></tr>
<tr><td>Measurement</td><td>The act of obtaining a measure</td><td>Counting defects in the tracker</td></tr>
<tr><td>Metric</td><td>Derived indicator (ratio/rate) interpreted against a target</td><td>Pass rate 371/408 = 91%; 1.5 defects/KLOC</td></tr>
<tr><td>Indicator</td><td>Metric(s) giving insight into a goal</td><td>Arrival falling + closure above arrival = converging</td></tr>
<tr><td>Base vs derived measure</td><td>Independent vs computed</td><td>Size, effort, defects vs defects per KLOC</td></tr></table>
<p>(IEEE 1061 / ISO 15939: a measurement process defines the measure, method, scale, unit, target and use.)</p>
<p><b>Roles (9):</b> visibility/status, planning &amp; estimation, control, decision support, quality prediction, process improvement, communication, benchmarking/accountability, motivation. <b>Need:</b> without numbers status is guesswork, estimates aren't credible, stopping is arbitrary, improvement can't be shown — "you cannot control what you cannot measure" (DeMarco). Testing is invisible work. <b>Faculty need list:</b> quantify and standardise, identify gaps, improve over time, justify budget and resources.</p>
<table><tr><th>Type</th><th>Measures</th><th>Examples</th></tr>
<tr><td>Product</td><td>Size, complexity, quality of software</td><td>KLOC, FP, V(G), defect density, MTBF</td></tr>
<tr><td>Process</td><td>Effectiveness/efficiency of process</td><td>DDP, DRE, leakage, cost of quality, reopen rate</td></tr>
<tr><td>Project</td><td>Planning and management</td><td>Effort/schedule/cost variance, RSI</td></tr>
<tr><td>Progress</td><td>How far testing has come</td><td>Planned/executed/passed, defect trend, S-curve</td></tr>
<tr><td>Productivity</td><td>Output per effort</td><td>Cases per person-day, defects per person-day</td></tr>
<tr><td>Coverage</td><td>How much was tested</td><td>Requirement, statement, branch, risk</td></tr>
<tr><td>Defect</td><td>Defects and handling</td><td>Count by severity, age, rejected rate</td></tr>
<tr><td>Test effectiveness</td><td>How good the tests are</td><td>DDP, mutation score, escaped defects</td></tr></table>
<p><b>Leading</b> indicators warn early (requirement coverage, review findings, readiness); <b>lagging</b> ones confirm later (escaped defects, customer failures). <b>Burnstein:</b> measurement is a TMM level-4 goal; groups: project-related, product-related, effectiveness. <b>Faculty's simple split:</b> process metrics (test effort, test execution), product metrics (defect, quality), coverage metrics (requirement coverage, execution coverage).</p>
<h3>GQM (Goal–Question–Metric, Basili)</h3>
<pre><code>Goal: Decide whether ShopPortal can be released
 Q: Is the product stable?       -&gt; open severe defects, weekly new-defect trend
 Q: Have we tested enough?       -&gt; requirement coverage, execution and pass rate
 Q: How many defects remain?     -&gt; DDP trend, defect density vs history</code></pre>
<p>Steps: define goals → few clear metrics → define each (formula, unit, source, frequency, owner, target) → automate collection → baseline against history → report visually → retire metrics that drive no decision.</p>
<h3>Measurement scales</h3>
<table><tr><th>Scale</th><th>Properties</th><th>Example</th><th>Valid operations</th></tr>
<tr><td>Nominal</td><td>Categories, no order</td><td>Defect type</td><td>Count, mode</td></tr>
<tr><td>Ordinal</td><td>Order, unequal gaps</td><td>Severity</td><td>Median, rank</td></tr>
<tr><td>Interval</td><td>Equal gaps, no true zero</td><td>Dates</td><td>Difference</td></tr>
<tr><td>Ratio</td><td>Equal gaps, true zero</td><td>Effort hours, defect count</td><td>All arithmetic</td></tr></table>
<p>Severity is ordinal → "average severity" is suspect. <b>A good metric is</b> relevant, clearly defined, objective/repeatable, cheap to collect, comparable, sensitive, actionable, valid.</p>
<p><b>Pitfalls:</b> measuring for its own sake; <b>gaming (Goodhart's law</b>: when a measure becomes a target it stops being a good measure); single-metric decisions; misleading averages; inconsistent definitions; using metrics against individuals; ignoring context; late reporting. <b>Agile/DevOps metrics:</b> velocity, burn-down, automation coverage, build pass rate, MTTD/MTTR, escaped defects, cycle time, flaky-test rate.</p>`,
 mn:[{hook:'Scales: NOIR (French for black)', letters:[['N','Nominal'],['O','Ordinal'],['I','Interval'],['R','Ratio']], text:'Each adds a property: names → order → equal gaps → true zero.'},
     {hook:'GQM = "Goal asks Questions, Metrics answer"', text:'Top-down: never collect a number that doesn\'t answer a question that serves a goal.'},
     {hook:'Measure = raw count · Metric = ratio with meaning · Measurement = the act', text:'"64 defects" is a measure; "1.5 defects/KLOC" is a metric; counting them is measurement.'}],
 dg:{svg:D.tree('Goal: can ShopPortal be released?',[{t:'Q: Is it stable?',leaves:['Open severe defects','Weekly new-defect trend']},{t:'Q: Tested enough?',leaves:['Requirement coverage','Execution & pass rate']},{t:'Q: Defects left?',leaves:['DDP trend','Density vs history']}],{cw:190}),cap:'GQM tree: one goal, the questions that decide it, and the metrics that answer each question.'},
 qs:[
  {q:'State the difference between a measure and a metric.', m:'Short', a:`<p>A measure is a direct quantitative value of an attribute, obtained by counting or reading (e.g. 64 defects, 30 KLOC). A metric is a derived indicator computed from measures and interpreted against a target (e.g. 64/30 ≈ 2.1 defects per KLOC; pass rate 91%). Measurement is the act of obtaining a measure.</p>`},
  {q:'What is GQM?', m:'Short', a:`<p>Goal-Question-Metric (Basili): state a measurement goal (purpose, object, viewpoint, context), derive the questions that must be answered to know whether it is met, then choose the metrics that answer each question. It prevents collecting numbers nobody uses. E.g. goal "decide release" → "is it stable?" → open severe defects, new-defect trend.</p>`},
  {q:'Explain the role, need and types of test metrics. Describe the GQM approach and the pitfalls in using metrics.', m:'Long', a:`<p>Terms (measure, measurement, metric, indicator). Nine roles; need (DeMarco, invisible work; faculty: quantify, find gaps, improve, justify budget). Types table (product, process, project, progress, productivity, coverage, defect, effectiveness), leading vs lagging, Burnstein grouping. GQM steps and ShopPortal tree. Scales NOIR. Good-metric properties. Pitfalls incl. Goodhart's law, single metrics, blaming individuals.</p>`}
 ]},
/* ---------------------------------------------------------------- */
'project-metrics':{
 body:`
<h3>Size metrics</h3>
<table><tr><th>Metric</th><th>Definition</th><th>Note</th></tr>
<tr><td>KLOC / SLOC</td><td>Thousands of source lines</td><td>Easy; depends on language</td></tr>
<tr><td>Function points</td><td>Weighted count of inputs, outputs, inquiries, files, interfaces × value factor</td><td>Language independent; from requirements</td></tr>
<tr><td>Test case count / test points</td><td>Number / weighted by complexity</td><td>Raw count is weak alone</td></tr>
<tr><td>Requirements, use cases, story points</td><td>From the spec</td><td>Available early</td></tr></table>
<p><b>Function points worked:</b> average weights EI 4, EO 5, EQ 4, ILF 10, EIF 7. Counts 20 EI, 15 EO, 10 EQ, 6 ILF, 4 EIF → 80 + 75 + 40 + 60 + 28 = <b>283 UFP</b>. VAF = 0.65 + 0.01 × (sum of 14 ratings, 0–5); sum 35 → VAF 1.00 → FP = 283.</p>
<h3>Earned value management (EVM)</h3>
<p class="formula">SV = EV − PV   CV = EV − AC   SPI = EV ÷ PV   CPI = EV ÷ AC   EAC = BAC ÷ CPI</p>
<p>PV (BCWS) = budgeted cost of work <i>scheduled</i> by now; EV (BCWP) = budgeted cost of work <i>actually done</i>; AC (ACWP) = actual cost. SPI/CPI &gt; 1 good, &lt; 1 behind/over. <b>⚠ Sign convention:</b> in EVM a <b>negative</b> SV/CV is bad. In the Desikan-style formula earlier on this page (Actual − Planned)/Planned, a <b>positive</b> variance is bad. Say which one you use in the exam.</p>
<p><b>Worked:</b> BAC = 400 h for 400 cases (1 h each) over 4 weeks. After week 3: PV = 300, EV = 270 (cases done), AC = 330.</p>
<ul><li>SV = 270 − 300 = <b>−30 h</b> (behind); SPI = 270/300 = <b>0.90</b></li>
<li>CV = 270 − 330 = <b>−60 h</b> (over cost); CPI = 270/330 = <b>0.818</b></li>
<li>EAC = 400/0.818 = <b>≈ 489 h</b> (overrun ≈ 89 h); effort variance to date = (330 − 300)/300 = <b>+10%</b></li></ul>
<h3>Quality metrics at project level</h3>
<table><tr><th>Metric</th><th>Formula</th><th>Worked</th></tr>
<tr><td>Defect density</td><td>Defects ÷ KLOC (or FP)</td><td>45/30 KLOC = 1.5; 45/283 FP = 0.16</td></tr>
<tr><td>Density by module</td><td>Module defects ÷ module size</td><td>Payment 30/4 = 7.5; Cart 15/6 = 2.5</td></tr>
<tr><td>Defect distribution</td><td>Share by severity/type/phase</td><td>5, 12, 28 of 45 = 11%, 27%, 62%</td></tr>
<tr><td><b>Defect leakage</b></td><td>Found after the phase ÷ total found (phase + later) × 100</td><td>10/(90 + 10) = 10%</td></tr>
<tr><td>DRE</td><td>Removed before release ÷ total × 100</td><td>130/150 = 86.7%</td></tr>
<tr><td><b>Requirements stability index</b></td><td>1 − (changed + added + deleted) ÷ original</td><td>1 − 10/100 = 0.90</td></tr>
<tr><td>Rework effort ratio</td><td>Rework ÷ total effort</td><td>120/1,000 = 12%</td></tr>
<tr><td>Cost of quality</td><td>Prevention + appraisal + internal + external failure</td><td>Compare with total cost</td></tr></table>
<p><b>Phase containment effectiveness</b> = defects found in the phase that introduced them ÷ all defects introduced there.</p>
<table><tr><th>Introduced \\ Found</th><th>Review</th><th>Unit</th><th>System</th><th>Field</th><th>Total</th><th>PCE</th></tr>
<tr><td>Requirements</td><td>10</td><td>0</td><td>12</td><td>8</td><td>30</td><td>33%</td></tr>
<tr><td>Design</td><td>15</td><td>5</td><td>10</td><td>5</td><td>35</td><td>43%</td></tr>
<tr><td>Code</td><td>0</td><td>35</td><td>15</td><td>7</td><td>57</td><td>61%</td></tr></table>
<p>Requirements containment is poorest → invest in requirement reviews. <b>Faculty's practice view</b> of project metrics: defect density (high → more testing before release), test coverage (requirements covered ÷ total → find plan gaps), defect leakage (later-phase defects ÷ both phases → improve the earlier phase).</p>
<h3>Basic COCOMO (organic)</h3>
<p>Effort = 2.4 × KLOC<sup>1.05</sup> person-months; time = 2.5 × Effort<sup>0.38</sup> months. 32 KLOC → 2.4 × 38.07 = <b>91.3 PM</b>; time = 2.5 × 91.3<sup>0.38</sup> ≈ <b>13.9 months</b>; test effort at 30% ≈ 27.4 PM.</p>
<h3>Practice problems</h3>
<ol><li>BAC 600 h; week 5: PV 250, EV 200, AC 260 → SV −50, CV −60, SPI 0.80, CPI 0.769, EAC = 600/0.769 = <b>780 h</b>.</li>
<li>8 KLOC, 36 defects in testing, 4 in field → 4.5/KLOC in testing; 5.0/KLOC total; leakage 4/40 = <b>10%</b>.</li>
<li>Planned 500 h, actual 560 → effort variance <b>+12%</b>.</li>
<li>80 original requirements; 4 changed, 2 added, 2 deleted → RSI = 1 − 8/80 = <b>0.90</b>.</li>
<li>PERT O 20, M 30, P 52 → <b>32 h</b>.</li></ol>`,
 mn:[{hook:'EVM: "Earned minus the other guy"', text:'Variances always start with EV: SV = EV − <b>P</b>V (schedule ↔ <b>P</b>lan), CV = EV − <b>A</b>C (cost ↔ <b>A</b>ctual). Indices divide instead: SPI = EV/PV, CPI = EV/AC. Below 1 or negative = bad.'},
     {hook:'Function point weights (average): "4-5-4-10-7"', letters:[['EI','4'],['EO','5'],['EQ','4'],['ILF','10'],['EIF','7']], text:'"For Five Fours, Ten Sevens" — EI, EO, EQ, ILF, EIF.'}],
 dg:{svg:D.compare({title:'EVM (master notes)',items:['SV = EV − PV, CV = EV − AC','Negative = behind / over cost','SPI = EV/PV, CPI = EV/AC (< 1 bad)','EAC = BAC / CPI']},{title:'Desikan variance (slides)',items:['Variance % = (Actual − Plan)/Plan × 100','Positive = over effort / late','Per phase: reqs, design, code, test','Acceptable band ±5–10%']},{mid:'≠'}),cap:'Two sign conventions for variance. State which one you are using.'},
 qs:[
  {q:'Compute SPI and CPI: PV = 200, EV = 180, AC = 225.', m:'Short', a:`<p>SPI = EV/PV = 180/200 = <b>0.90</b> (behind schedule). CPI = EV/AC = 180/225 = <b>0.80</b> (over cost). SV = −20, CV = −45.</p>`},
  {q:'Compute defect density: 36 defects in 12 KLOC.', m:'Short', a:`<p>36 ÷ 12 = <b>3 defects per KLOC</b>.</p>`},
  {q:'Explain project metrics with practice: size, effort and schedule variance, EVM and defect density. Solve: BAC 600 h; PV 250, EV 200, AC 260.', m:'Long', a:`<p>Size (KLOC, FP with the 283 UFP example, test points). Effort/cost/schedule metrics and the Desikan variance formula. EVM terms and formulas; solve: SV = 200 − 250 = −50 h; CV = 200 − 260 = −60 h; SPI = 0.80; CPI = 0.769; EAC = 600/0.769 ≈ 780 h → 180 h overrun if performance continues. Quality metrics: density, leakage, DRE, RSI, rework, cost of quality, phase containment. Interpret and give corrective actions.</p>`}
 ]},
/* ---------------------------------------------------------------- */
'progress-metrics':{
 body:`
<h3>Test execution metrics (420 planned; 408 run; 371 pass; 37 fail; 12 blocked)</h3>
<table><tr><th>Metric</th><th>Formula</th><th>Value</th></tr>
<tr><td>Execution rate</td><td>Executed ÷ planned × 100</td><td>97.1%</td></tr>
<tr><td>Pass rate</td><td>Passed ÷ executed × 100</td><td>90.9%</td></tr>
<tr><td>Fail rate</td><td>Failed ÷ executed × 100</td><td>9.1%</td></tr>
<tr><td>Blocked share</td><td>Blocked ÷ planned × 100</td><td>2.9%</td></tr>
<tr><td>Passed vs planned</td><td>Passed ÷ planned</td><td>88.3% (progress to "92% of planned passed")</td></tr>
<tr><td>Automation share</td><td>Automated ÷ total</td><td>252/420 = 60%</td></tr></table>
<p>Also first-time pass rate (quality of builds) and retest/regression counts.</p>
<h3>Defect progress and convergence</h3>
<p>Arrival rises, peaks, then falls. Testing <b>converges</b> when arrival is falling, closure ≥ arrival, and open defects decline. A sudden drop in arrival <i>with</i> a drop in execution may be an environment problem or tired testers, not quality.</p>
<table><tr><th>Week</th><th>Opened</th><th>Closed</th><th>Cum. opened</th><th>Cum. closed</th><th>Open</th></tr>
<tr><td>1</td><td>20</td><td>8</td><td>20</td><td>8</td><td>12</td></tr><tr><td>2</td><td>34</td><td>22</td><td>54</td><td>30</td><td>24</td></tr><tr><td>3</td><td>30</td><td>30</td><td>84</td><td>60</td><td>24</td></tr>
<tr><td>4</td><td>22</td><td>28</td><td>106</td><td>88</td><td>18</td></tr><tr><td>5</td><td>14</td><td>20</td><td>120</td><td>108</td><td>12</td></tr><tr><td>6</td><td>8</td><td>14</td><td>128</td><td>122</td><td>6</td></tr></table>
<p>Peak in week 2, closure above arrival from week 4, open falls 24 → 6: converging.</p>
<h3>Coverage progress</h3>
<p>Requirement 49/50 = 98%; risk 18/20 = 90%; statement 82%, branch 74%; scenario 31/34; configuration 9/9 pairwise rows.</p>
<h3>S-curve, burn-down, forecast</h3>
<p>Cumulative tests executed vs time forms an <b>S</b>: slow start (set-up, unstable builds), fast middle, slow end (hard cases, retests). Actual below planned = schedule warning; flattening early = blocked testing. Burn-down shows remaining work falling; burn-up shows work done rising to the scope line (scope changes visible). <b>Forecast</b> = remaining ÷ current rate: 35 cases at 12/day → ≈ 3 days.</p>
<h3>Exit dashboard</h3>
<table><tr><th>Criterion</th><th>Target</th><th>Actual</th><th>Status</th></tr>
<tr><td>Executed</td><td>≥95%</td><td>97.1%</td><td>Met</td></tr><tr><td>Passed of executed</td><td>≥92%</td><td>90.9%</td><td>Not met</td></tr>
<tr><td>Requirement coverage</td><td>100%</td><td>98%</td><td>Not met</td></tr><tr><td>Open Sev 1/2</td><td>0</td><td>1</td><td>Not met</td></tr>
<tr><td>New defects last week</td><td>≤5</td><td>8</td><td>Not met</td></tr><tr><td>Statement coverage</td><td>≥80%</td><td>82%</td><td>Met</td></tr></table>
<p>4 of 6 not met → red, with recommendation and corrective plan. <b>Faculty's progress metrics:</b> test execution coverage (executed ÷ planned), test case status (passed/failed/blocked/not run), defect tracking (new, open, resolved over time).</p>
<h3>Practice problems</h3>
<ol><li>300 planned, 240 executed, 204 passed, 18 blocked → execution 80%, pass 85%, passed vs planned 68%, blocked 6%.</li>
<li>Opened 10, 18, 15, 9, 4; closed 4, 12, 16, 12, 8 → open 6, 12, 11, 8, 4; closure exceeds arrival from week 3 → converging.</li>
<li>200 remaining at 25/day → 8 days.</li>
<li>Planned 250 by week 5, actual 205 → 45 behind; 82% of plan.</li>
<li>78% of 12,000 statements covered, target 85% → need 10,200 − 9,360 = <b>840</b> more.</li></ol>`,
 mn:[{hook:'S-curve = "Slow, Speedy, Slow"', text:'Set-up drags the start, the team flies in the middle, hard cases and retests drag the end.'},
     {hook:'Converging = "Arrivals down, Closures ≥ arrivals, Open shrinking"', text:'All three must be true before you call it.'}],
 qs:[
  {q:'Write the formulae for execution rate and pass rate.', m:'Short', a:`<p>Execution rate = test cases executed ÷ test cases planned × 100. Pass rate = test cases passed ÷ test cases executed × 100. (E.g. 408/420 = 97.1%; 371/408 = 90.9%.)</p>`},
  {q:'What is an S-curve in test monitoring?', m:'Short', a:`<p>A plot of cumulative tests executed (or defects found / effort) against time. It is S-shaped: slow at the start, fast in the middle, slow at the end. The planned S-curve is drawn at the start and actuals added weekly; a gap below plan warns of slippage and early flattening warns of blocked testing.</p>`},
  {q:'Explain progress metrics and show how execution, defect trend, coverage and S-curve are used to decide release.', m:'Long', a:`<p>Execution metrics with the 420/408/371 example; defect progress metrics and convergence with the 6-week table; coverage metrics; S-curve, burn-down/up, forecast; exit dashboard (4 of 6 not met → red, do not release yet, corrective plan). Add faculty's three progress metrics.</p>`}
 ]},
/* ---------------------------------------------------------------- */
'productivity-metrics':{
 body:`
<p class="formula">Productivity = Output ÷ Input     Efficiency = Useful output ÷ Resources consumed</p>
<p>Always read productivity <b>with effectiveness</b>: a team can be productive at running poor tests.</p>
<table><tr><th>Metric</th><th>Formula</th><th>Use</th></tr>
<tr><td>Design productivity</td><td>Cases designed ÷ design effort</td><td>Estimate design</td></tr>
<tr><td>Execution productivity</td><td>Cases executed ÷ execution effort</td><td>Estimate execution</td></tr>
<tr><td>Script productivity</td><td>Scripts ÷ effort</td><td>Plan automation</td></tr>
<tr><td>Defect detection productivity</td><td>Defects ÷ test effort</td><td>Finding efficiency</td></tr>
<tr><td>Defect detection cost</td><td>Test cost ÷ defects found</td><td>Compare with field-defect cost</td></tr>
<tr><td>Test effort per size</td><td>Effort ÷ KLOC (FP)</td><td>Early estimation</td></tr>
<tr><td>Retest / rework ratio</td><td>Retest effort ÷ total</td><td>Cost of poor builds</td></tr>
<tr><td>Automation share &amp; return</td><td>Automated ÷ total; saving</td><td>Value of tools</td></tr>
<tr><td>Utilisation</td><td>Productive hours ÷ available hours</td><td>Capacity, cost of waiting</td></tr></table>
<h3>Worked examples</h3>
<ol><li><b>Design/execution:</b> 480 cases in 24 PD → 20/PD; 600 executed in 40 PD → 15/PD. Next release: 300/20 + 450/15 = 45 PD (+10% → 49.5 PD, ≈10 days with 5 people).</li>
<li><b>Detection:</b> 96 defects in 64 PD → 1.5/PD. At ₹3,000/PD → ₹1,92,000 → <b>₹2,000 per defect</b>; a field defect costing ₹20,000 means each defect caught saves ≈ ₹18,000.</li>
<li><b>Effort per size:</b> 640 h on 40 KLOC = 16 h/KLOC → 25 KLOC ≈ 400 h.</li>
<li><b>Automation break-even:</b> manual 30 h/cycle; automating costs 120 h once + 3 h/cycle → saving 27 h/cycle → break-even = 120/27 = <b>4.4 → 5 cycles</b>; at 20 cycles net saving = 20 × 27 − 120 = 420 h.</li>
<li><b>Utilisation:</b> 160 h available, 40 h env downtime, 16 h training → 104/160 = <b>65%</b>; fix the environment, not the tester.</li>
<li><b>Effectiveness beats speed:</b> Team A 20 cases/PD × 0.8 defects/100 = 0.16 defects/PD; Team B 12 × 3.0/100 = 0.36 → B is 2.25× better at finding defects.</li></ol>
<p><b>Factors:</b> quality of requirements and builds; environment stability and tools; test case quality and reuse; skill and domain knowledge; team size and communication (<b>Brooks' law</b>: adding people to a late project makes it later); technique (exploratory vs scripted); process maturity and documentation burden; morale; application complexity.</p>
<p><b>Use and misuse:</b> use historical ranges; compare like with like (normalise by test points or FP); combine with DDP and escaped defects; never rank people by cases or defects or set defect quotas; improve by cutting waiting, automating, reusing, training.</p>
<p><b>Faculty's productivity metrics:</b> test case preparation productivity (cases ÷ hours), test execution productivity (cases executed per hour), defect detection rate (defects ÷ testing hours).</p>
<h3>Practice problems</h3>
<ol><li>360 cases in 18 PD; 540 executed in 36 PD → 20/PD and 15/PD.</li>
<li>Then 200 new to design + 300 to execute → 10 + 20 = 30 PD.</li>
<li>50 PD at ₹2,500, 75 defects → 1.5 defects/PD; ₹1,25,000 → ₹1,667 per defect.</li>
<li>Manual 20 h; automation 90 h + 2 h/cycle → saving 18 → break-even <b>5 cycles</b>.</li>
<li>168 h available, 24 h downtime, 12 h leave → 132/168 = <b>78.6%</b>.</li>
<li>50 KLOC × 14 h/KLOC = 700 h ÷ 6 h/day ≈ <b>117 PD</b>.</li></ol>
<h3>The three metric families together</h3>
<table><tr><th>Manager's question</th><th>Family</th><th>Metric</th></tr>
<tr><td>Finish on time and budget?</td><td>Project</td><td>SPI, CPI, effort variance</td></tr>
<tr><td>How much is done and how good?</td><td>Progress</td><td>Execution/pass rate, defect trend, coverage, S-curve</td></tr>
<tr><td>How efficient? Next release?</td><td>Productivity</td><td>Cases/PD, defects/PD, effort/KLOC</td></tr>
<tr><td>Is the product ready?</td><td>Progress + product</td><td>Exit dashboard, open severe defects, reliability</td></tr>
<tr><td>Is our testing effective?</td><td>Process</td><td>DDP, DRE, escaped defects, leakage</td></tr></table>`,
 mn:[{hook:'Break-even = "Build ÷ Bonus per cycle"', text:'Cycles to pay back = one-time automation cost ÷ (manual hours − automated hours) per cycle. Round UP.'},
     {hook:'Brooks\' law: "Nine women can\'t make a baby in one month"', text:'Adding people to a late project adds communication overhead and ramp-up, making it later.'}],
 qs:[
  {q:'Give two uses of productivity metrics and two factors that affect productivity.', m:'Short', a:`<p>Uses: estimate effort and schedule for future releases; compare projects/tools/approaches; justify automation; reveal obstacles (e.g. downtime). Factors: build and requirement quality, environment stability and tools, skill and domain knowledge, team size (Brooks' law), test-case reuse, morale, application complexity.</p>`},
  {q:'A suite takes 20 h to run manually; automation takes 90 h to build and 2 h per cycle. Find the break-even number of cycles.', m:'Short', a:`<p>Saving per cycle = 20 − 2 = 18 h. Break-even = 90 ÷ 18 = <b>5 cycles</b>.</p>`},
  {q:'Explain productivity metrics with examples, including the automation break-even calculation and the factors that affect productivity.', m:'Long', a:`<p>Definition (output/input) and the need to pair with effectiveness. Metrics table. Worked: 20 and 15 cases/PD → 45 PD estimate; ₹2,000 per defect vs ₹20,000 field cost; 16 h/KLOC; break-even 120/27 = 4.4 → 5 cycles; utilisation 65%; Team A vs B effectiveness. Factors incl. Brooks' law. Use/misuse rules. Three-family summary table.</p>`}
 ]}
},
/* ================================================================ */
flashcards:[
 ['Two special features of test management','Testing is risk-driven (never exhaustive) and its output is information about quality.'],
 ['IEEE 829 vs ISO 29119','IEEE 829 = test documentation outlines. ISO/IEC/IEEE 29119 = processes, documents, techniques; replaces/extends 829.'],
 ['IEEE 1012','Standard for software verification and validation (V&V plans, integrity levels, whole life cycle).'],
 ['Safety standards by industry','DO-178C avionics, ISO 26262 automotive, IEC 62304 medical, IEC 61508 industrial ("Planes Drive Cars, Medics Run Factories").'],
 ['ISO/IEC 25010','Product quality model: functional suitability, performance efficiency, compatibility, usability, reliability, security, maintainability, portability.'],
 ['TMMi levels','Initial, Managed, Defined, Measured, Optimisation ("I May Do More Optimising").'],
 ['Tailoring a standard','Adapting it to the project and recording the reason for every omission.'],
 ['Test infrastructure (8)','Environment, tools, data, harnesses, lab, config/version control, documentation repository, support.'],
 ['Why mask test data?','Production data copied into test must not expose personal information (privacy, GDPR).'],
 ['Levels of test independence','Developer tests own code → embedded tester → independent test team → outsourced/third party (highest). IV&V for safety-critical.'],
 ['Shift-left vs shift-right','Left = test earlier (requirements/design reviews, unit tests). Right = test in production (monitoring, canary, user feedback).'],
 ['Power-interest grid','Maps stakeholders by power and interest to decide who to manage closely, keep satisfied, keep informed or monitor.'],
 ['Tuckman stages','Forming, Storming, Norming, Performing, Adjourning.'],
 ['RACI','Responsible, Accountable (one person), Consulted, Informed.'],
 ['Herzberg in test teams','Hygiene factors (salary, conditions) prevent dissatisfaction; motivators (achievement, recognition, growth) create satisfaction.'],
 ['PERT estimate','(O + 4M + P) ÷ 6. 16/24/50 → 27 h.'],
 ['Risk exposure','Probability × impact (e.g. 3 × 5 = 15 → test deeply).'],
 ['Configuration item vs baseline','CI = anything under control. Baseline = agreed, reviewed version changed only via change control.'],
 ['SCM activities','Identification, Version control, Change control, Status accounting, Audit, Build/release management.'],
 ['Test item transmittal','Hand-over doc with each build: item + version, location, changes, known defects, install notes, contact, prior test status.'],
 ['Issue vs risk','Risk = may happen (probability < 1). Issue = has happened (probability 1).'],
 ['Most common management failure (notes)','Silent compression of testing when the schedule shrinks.'],
 ['Test summary report sections (8)','Identifier, Summary, Variances, Comprehensiveness, Results summary, Evaluation, Activities summary, Approvals.'],
 ['Test protocol (faculty)','Document that specifies test procedures, tools and metrics for qualification/validation testing.'],
 ['Pareto worked result','Payment 30, Cart 15, Search 8 of 65 → 81.5% from 3 of 5 modules.'],
 ['Monitoring vs controlling','Monitoring = collect and review data. Controlling = compare with plan and act.'],
 ['RAG status','Red off track, Amber at risk, Green on track.'],
 ['Reliability-based vs cost-based stopping','Stop when failure intensity reaches target / when cost of the next defect found exceeds its field cost.'],
 ['Measure vs metric','Measure = direct value (64 defects). Metric = derived indicator (1.5 defects/KLOC).'],
 ['Goodhart\'s law','When a measure becomes a target, it ceases to be a good measure.'],
 ['Measurement scales','Nominal, Ordinal, Interval, Ratio (NOIR). Severity is ordinal.'],
 ['Leading vs lagging indicators','Leading warn early (coverage, review findings). Lagging confirm later (escaped defects).'],
 ['EVM formulas','SV = EV − PV; CV = EV − AC; SPI = EV/PV; CPI = EV/AC; EAC = BAC/CPI.'],
 ['PV, EV, AC aka','PV = BCWS, EV = BCWP, AC = ACWP.'],
 ['Defect leakage','Defects found after a phase ÷ total found (that phase + later) × 100.'],
 ['Requirements stability index','1 − (changed + added + deleted) ÷ original.'],
 ['Phase containment effectiveness','Defects found in the phase that introduced them ÷ all defects introduced in that phase.'],
 ['Function point weights (average)','EI 4, EO 5, EQ 4, ILF 10, EIF 7; VAF = 0.65 + 0.01 × ΣGSC.'],
 ['Basic COCOMO (organic)','Effort = 2.4 × KLOC^1.05 PM; time = 2.5 × Effort^0.38 months.'],
 ['Automation break-even','Build cost ÷ saving per cycle. 120 ÷ 27 = 4.4 → 5 cycles.'],
 ['Utilisation','Productive hours ÷ available hours. 104/160 = 65%.'],
 ['Brooks\' law','Adding people to a late project makes it later.']
],
quiz:[
 {q:'Which standard is specifically about software verification and validation?',o:['IEEE 1012','IEEE 829','ISO 9001','ISO/IEC 25010'],a:0,why:'IEEE 829 = documentation; ISO 9001 = QMS; 25010 = quality model.'},
 {q:'ISO 26262 applies to:',o:['Automotive software','Avionics','Medical devices','Payment cards'],a:0,why:'DO-178C avionics, IEC 62304 medical, PCI DSS payments.'},
 {q:'TMMi level 4 is:',o:['Measured','Defined','Managed','Optimisation'],a:0,why:'Initial, Managed, Defined, Measured, Optimisation.'},
 {q:'Involving QA during requirements gathering is called:',o:['Shift-left testing','Shift-right testing','Big-bang testing','Monkey testing'],a:0,why:'Shift-right is testing in production with real-user feedback.'},
 {q:'In RACI, the single person who owns the outcome is:',o:['Accountable','Responsible','Consulted','Informed'],a:0,why:'Responsible does the work; Accountable owns it.'},
 {q:'Tuckman\'s stage after storming is:',o:['Norming','Performing','Forming','Adjourning'],a:0,why:'Forming → Storming → Norming → Performing → Adjourning.'},
 {q:'PERT estimate for O = 16, M = 24, P = 50 hours:',o:['27 h','30 h','24 h','90 h'],a:0,why:'(16 + 96 + 50)/6 = 162/6 = 27.'},
 {q:'Risk exposure is computed as:',o:['Probability × impact','Probability + impact','Impact ÷ probability','Severity × priority'],a:0,why:'E.g. payment 3 × 5 = 15.'},
 {q:'An agreed, reviewed version of items that can change only through change control is a:',o:['Baseline','Configuration item','Branch','Transmittal'],a:0,why:'A CI is any controlled item; a baseline is an approved version of CIs.'},
 {q:'A database server down that blocks 40 test cases is best classed as a(n):',o:['Issue (environment)','Risk','Product defect','Requirement change'],a:0,why:'It has already happened and needs an owner and action.'},
 {q:'Which is NOT one of the IEEE 829 test summary report sections?',o:['Test case design techniques','Variances','Comprehensiveness assessment','Evaluation'],a:0,why:'Sections: identifier, summary, variances, comprehensiveness, results, evaluation, activities, approvals.'},
 {q:'Defects: 10 + 15 + 40 + 25 + 30 + 10 before release, 20 after. DRE is:',o:['86.7%','13.3%','75%','92%'],a:0,why:'130 / 150.'},
 {q:'"Arrival falling, closure ≥ arrival, open defects declining" indicates:',o:['Convergence','Defect clustering','Pesticide paradox','Scope creep'],a:0,why:'Testing is converging toward release readiness.'},
 {q:'PV = 300, EV = 270, AC = 330. CPI is about:',o:['0.82','0.90','1.10','1.22'],a:0,why:'CPI = EV/AC = 270/330 = 0.818.'},
 {q:'In EVM, SV = EV − PV = −30 means the project is:',o:['Behind schedule','Ahead of schedule','Under budget','Over budget'],a:0,why:'Negative EVM variance is bad; schedule variance compares with planned value.'},
 {q:'Severity levels (low, medium, high, critical) are on which scale?',o:['Ordinal','Nominal','Interval','Ratio'],a:0,why:'Ordered, but gaps are not equal.'},
 {q:'"When a measure becomes a target it ceases to be a good measure" is:',o:['Goodhart\'s law','Brooks\' law','Little\'s law','Pareto principle'],a:0,why:'Rewarding defect counts leads to trivial defects being logged.'},
 {q:'GQM stands for:',o:['Goal–Question–Metric','Grade–Quality–Measure','Gauge–Quantity–Model','Goal–Quality–Milestone'],a:0,why:'Basili\'s approach to choosing metrics.'},
 {q:'80 original requirements; 4 changed, 2 added, 2 deleted. RSI = ',o:['0.90','0.95','0.80','1.10'],a:0,why:'1 − 8/80.'},
 {q:'Manual run 30 h; automation 120 h once + 3 h per cycle. Break-even after:',o:['5 cycles','4 cycles','3 cycles','40 cycles'],a:0,why:'Saving 27 h/cycle; 120/27 = 4.4 → 5.'},
 {q:'Adding testers late to a slipping project often makes it later. This is:',o:['Brooks\' law','Goodhart\'s law','Herzberg\'s theory','Parkinson\'s law'],a:0,why:'Communication overhead and ramp-up time.'},
 {q:'A 4-week test shows 93% executed, 91.4% passed, 1 severe defect open against exit criteria of 95% / 92% / 0. The decision is:',o:['Exit criteria not met; extend and correct','Release now','Abandon testing','Reduce the exit criteria silently'],a:0,why:'Corrective action: extra week, more testers, retest the severe defect.'}
],
revision:`
<h3>New formulas (Unit 4)</h3>
<ul><li>PERT = (O + 4M + P) ÷ 6 · Risk exposure = P × I.</li>
<li>EVM: SV = EV − PV, CV = EV − AC, SPI = EV/PV, CPI = EV/AC, EAC = BAC/CPI (negative / &lt;1 = bad). Desikan variance = (A − P)/P (positive = bad).</li>
<li>Leakage = later ÷ (phase + later). DRE = before release ÷ total. RSI = 1 − (chg + add + del)/original. PCE = found-in-phase ÷ introduced-in-phase.</li>
<li>UFP weights 4-5-4-10-7; VAF = 0.65 + 0.01 ΣGSC. COCOMO organic: 2.4 KLOC<sup>1.05</sup>, 2.5 E<sup>0.38</sup>.</li>
<li>Break-even = build ÷ saving per cycle. Utilisation = productive ÷ available. Forecast = remaining ÷ rate.</li></ul>
<h3>New lists</h3>
<ul><li>Standards: IEEE 829, 29119, 1012, 1008, 730; ISO 25010, 9001; TMMi; DO-178C, ISO 26262, IEC 62304, IEC 61508.</li>
<li>TMMi: I May Do More Optimising. Tuckman: Form, Storm, Norm, Perform, Adjourn. RACI.</li>
<li>SCM: identification, version control, change control, status accounting, audit, build/release.</li>
<li>Summary report: I Saw Very Clever Results; Evaluate Activities, Approve.</li>
<li>Control cycle: Plan → Execute → Measure → Compare → Analyse → Act.</li>
<li>Scales NOIR; GQM; Goodhart's law; leading vs lagging.</li></ul>`,
mistakes:[
 'Mixing up measure, metric and measurement: give the definition and an example for each.',
 'Writing the test plan sections in a random order: keep the standard order and say it follows IEEE 829 / ISO 29119.',
 'Confusing severity (technical impact) with priority (urgency).',
 'Reversing the earned-value signs: variance = EV minus PV or AC, so negative is bad.',
 'Quoting a metric without a formula and a worked number.',
 'Treating issues and risks as the same thing.',
 'Using defect counts per person as a performance measure.',
 'Forgetting that productivity must be read together with effectiveness.'
]
});
