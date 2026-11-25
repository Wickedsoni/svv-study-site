SVV.units.push({
n:1, short:'Introduction', color:'var(--u1)',
title:'Introduction: Fundamentals of Testing',
blurb:'Why we test, the vocabulary, 7 principles, the test process, test planning & policy, test factors, the 11-step process, and how defects are born, stored, analysed and prevented.',
map: D.tree('Unit 1 — Fundamentals of Testing',[
  {t:'Why test?',leaves:['Necessity','Bug case studies','Objectives']},
  {t:'Vocabulary',leaves:['Error→Defect→Failure','Verification vs Validation','QA vs QC']},
  {t:'Principles & process',leaves:['7 principles','Fundamental test process','Tester role']},
  {t:'Organise testing',leaves:['Test plan & policy','Test factors','11-step process']},
  {t:'Defects',leaves:['Origin','Repository','Examples, severity','Analysis & prevention']}
]),
topics:[
/* ------------------------------------------------------------------ */
{id:'necessity', title:'Necessity of Testing & Bug Case Studies',
 sum:'Why software must be tested, shown through famous real-world failures.',
 body:`
<p>Software runs banks, aircraft, hospitals, cars and phones. When it fails, the failure costs <b>money, time, safety or lives</b>. Testing exists because <b>humans who write software make mistakes</b>, and those mistakes must be found before the software is trusted with real work.</p>
<h3>Three forces that make testing necessary</h3>
<table><tr><th>Force</th><th>Meaning</th></tr>
<tr><td><b>Complexity</b></td><td>Modern software has millions of execution paths; no developer can mentally trace all of them.</td></tr>
<tr><td><b>Cost escalation</b></td><td>A defect found in requirements costs ~1× to fix; the same defect found in production can cost 100× or more (the defect-cost escalation curve).</td></tr>
<tr><td><b>Trust</b></td><td>Users, regulators and businesses need <i>evidence</i> (not developer confidence) that software behaves as intended.</td></tr></table>
<h3>Case studies — impact of software bugs</h3>
<table><tr><th>Case</th><th>What went wrong</th><th>Cost</th><th>Lesson</th></tr>
<tr><td><b>Ariane 5 (1996)</b></td><td>64-bit floating-point horizontal velocity converted to a 16-bit signed integer → overflow. Backup ran identical code and crashed too; rocket self-destructed 37 s after launch.</td><td>~$370 million</td><td>Reused code (from Ariane 4) was never re-tested against Ariane 5's flight parameters.</td></tr>
<tr><td><b>Therac-25 (1985–87)</b></td><td>Race condition in radiation-therapy control software delivered ~100× the intended dose.</td><td>At least 6 patients died or were seriously injured</td><td>Safety-critical software needs rigorous testing of concurrency/timing, not just functional correctness.</td></tr>
<tr><td><b>Knight Capital (2012)</b></td><td>Deployment error left old test code active in production; it fired unintended trades for 45 minutes.</td><td>$440 million loss, near bankruptcy</td><td>Deployment/configuration testing is as important as functional testing.</td></tr>
<tr><td><b>Mars Climate Orbiter (1999)</b></td><td>One team used metric units (newton-seconds), another imperial (pound-seconds). Orbiter burned up in the Martian atmosphere.</td><td>~$125 million</td><td>Integration testing at interfaces between teams/components is essential.</td></tr>
<tr><td><b>Y2K (2000)</b></td><td>Years stored as 2 digits ("99"); "00" would be read as 1900.</td><td>$300–600 billion spent fixing pre-emptively</td><td>Proactive testing against foreseeable future conditions prevents wide-scale failure.</td></tr></table>
<blockquote>Testing is not a bureaucratic checkbox — it is <b>risk management</b> with real financial, safety and reputational stakes.</blockquote>`,
 mn:[{hook:'"CCT" — Complexity, Cost, Trust', text:'The three reasons we test. Think of a <b>CCTV camera</b>: it watches the software because it is <b>C</b>omplex, bugs <b>C</b>ost more later, and people need to <b>T</b>rust it.'},
     {hook:'"A Twisted Knight Missed Y2K"', letters:[['A','Ariane 5 — overflow'],['T','Therac-25 — race condition'],['K','Knight Capital — deployment'],['M','Mars Orbiter — units mismatch'],['Y2K','2-digit year']], text:'Order of the five case studies. Each word also hints the lesson: <i>Twisted</i> timing (race), <i>Knight</i> in shining deployment, <i>Missed</i> interface.'}],
 dg:{svg:D.graph({w:620,h:270,label:'Defect cost escalation',nodes:[
   {id:'r',x:70,y:220,shape:'rect',w:100,h:36,label:'Requirements 1×',f:3},
   {id:'d',x:190,y:195,shape:'rect',w:90,h:36,label:'Design 5×',f:6},
   {id:'c',x:305,y:160,shape:'rect',w:90,h:36,label:'Coding 10×',f:6},
   {id:'t',x:425,y:110,shape:'rect',w:100,h:36,label:'Testing 20–50×',f:1},
   {id:'p',x:545,y:45,shape:'rect',w:120,h:40,label:'Production 100×+',f:5,bold:true}],
   edges:[['r','d'],['d','c'],['c','t'],['t','p']],
   notes:[{x:150,y:40,t:'Cost to fix one defect rises sharply the later it is found',max:34,bold:true,color:'var(--text)'}]}),
   cap:'Defect-cost escalation curve: the later a defect is found, the more it costs to fix (approximate multipliers).'},
 qs:[
  {q:'Why is software testing necessary? Explain with any two case studies.', m:'Long', a:`<p>Testing is needed because software is <b>complex</b> (too many paths for a developer to reason about), defects <b>cost more to fix the later they are found</b> (≈1× at requirements vs 100× in production), and stakeholders need <b>evidence/trust</b> that it works.</p>
   <p><b>Ariane 5 (1996):</b> a 64-bit float for horizontal velocity was converted to a 16-bit signed integer, overflowed, crashed the guidance software and its identical backup; the rocket self-destructed 37 s after launch (~$370M). Lesson: reused Ariane 4 code was never re-tested for Ariane 5 parameters.</p>
   <p><b>Mars Climate Orbiter (1999):</b> one team used metric units, another imperial; no test caught the mismatch and the orbiter burned up (~$125M). Lesson: integration testing at interfaces is essential.</p>
   <p>Conclusion: testing is risk management that protects money, safety and reputation.</p>`},
  {q:'What lesson does the Therac-25 incident teach testers?', m:'Short', a:`<p>A race condition (timing/concurrency defect) in radiation therapy software allowed doses ~100× too high, killing or seriously injuring at least 6 patients. Lesson: safety-critical software must be tested for concurrency and timing behaviour, not only functional correctness.</p>`},
  {q:'State the three forces that make testing necessary.', m:'Short', a:`<p>(1) <b>Complexity</b> — millions of execution paths; (2) <b>Cost escalation</b> — late defects cost up to 100× more; (3) <b>Trust</b> — users/regulators need objective evidence the software behaves as intended.</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'objectives', title:'Objectives of Testing',
 sum:'What testing really aims to achieve — far more than "proving it works".',
 body:`
<p><b>Software testing</b> evaluates software to identify defects and to ensure it satisfies its specified functional and non-functional requirements. It is often misunderstood as "proving the software works" — its real objectives are broader:</p>
<ol>
<li><b>Find defects</b> before the customer does.</li>
<li><b>Build confidence</b> in the level of quality (not prove zero defects — that's impossible).</li>
<li><b>Provide information</b> to stakeholders for decisions (e.g. "are we ready to release?").</li>
<li><b>Prevent defects</b> — early involvement (reviewing requirements/design) stops bugs from being coded at all.</li>
<li><b>Verify</b> that requirements are implemented correctly — "are we building the product right?"</li>
<li><b>Validate</b> that the product meets user needs — "are we building the right product?"</li>
<li><b>Ensure compliance</b> with contractual, legal or regulatory requirements (e.g. medical device / FDA, IEC standards).</li>
</ol>
<h3>Other objectives listed in the slides</h3>
<ul><li>Improve quality and reliability; reduce development and maintenance cost.</li>
<li>Increase customer confidence and satisfaction; minimise failure risk.</li>
<li>Improve security and performance; support continuous improvement.</li></ul>
<p><b>Six key objectives (slide summary):</b> Defect Detection · Defect Prevention · Verification · Validation · Risk Reduction · Quality Assurance.</p>
<blockquote><b>Key principle:</b> Testing can show the <i>presence</i> of defects, never their <i>absence</i>. After testing we can only say "no defects found", not "no defects exist".</blockquote>`,
 mn:[{hook:'"Fat Cats Inspect Pretty Velvet Vests Carefully"', letters:[['F','Find defects'],['C','build Confidence'],['I','provide Information'],['P','Prevent defects'],['V','Verify'],['V','Validate'],['C','Compliance']], text:'The 7 objectives in order.'},
     {hook:'"DP-VV-RQ" — "Delhi Police Verify Visas, Reduce Queues"', letters:[['D','Detection'],['P','Prevention'],['V','Verification'],['V','Validation'],['R','Risk reduction'],['Q','Quality assurance']], text:'The six key objectives from the slides.'}],
 dg:D.hub('Objectives of Testing',['Find defects','Build confidence','Provide information','Prevent defects','Verify (product right)','Validate (right product)','Ensure compliance']),
 qs:[
  {q:'List and explain the objectives of software testing.', m:'Long', a:`<ol><li><b>Find defects</b> before customers do.</li><li><b>Build confidence</b> in quality (not prove zero defects).</li><li><b>Provide information</b> for decisions like release readiness.</li><li><b>Prevent defects</b> via early reviews of requirements/design.</li><li><b>Verify</b> — product built right (conforms to spec).</li><li><b>Validate</b> — right product (meets user needs).</li><li><b>Ensure compliance</b> with legal/regulatory standards.</li></ol><p>Also: reduce risk and cost, improve reliability, security and performance, increase customer satisfaction. Key principle: testing shows presence, not absence, of defects.</p>`},
  {q:'"Testing proves that software is bug-free." Do you agree? Justify.', m:'Short', a:`<p>No. Testing can show the <b>presence</b> of defects, never their absence (Principle 1). Exhaustive testing is impossible, so after testing we can only say "no defects were found by these tests". The objective is to build <b>confidence</b> and reduce <b>risk</b>, not prove perfection.</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'definitions', title:'Basic Definitions',
 sum:'Error, defect, bug, failure, test case/suite/script/oracle, verification vs validation, QA vs QC.',
 body:`
<table><tr><th>Term</th><th>Meaning</th><th>Example</th></tr>
<tr><td><b>Software testing</b></td><td>Process of evaluating software to detect defects and verify it meets specified requirements.</td><td>—</td></tr>
<tr><td><b>Error (mistake)</b></td><td>A <b>human</b> action that produces an incorrect result; introduced in requirements, design or coding.</td><td>Programmer misreads spec and codes <code>&gt;</code> instead of <code>&gt;=</code>.</td></tr>
<tr><td><b>Defect / Fault</b></td><td>A flaw <b>in the software</b> (code, design, docs) resulting from an error. May or may not cause failure.</td><td><code>if (age &gt; 18)</code> when it should be <code>if (age &gt;= 18)</code>.</td></tr>
<tr><td><b>Bug</b></td><td>Informal term for a defect; recorded in a bug-tracking system.</td><td>—</td></tr>
<tr><td><b>Failure</b></td><td>Deviation of actual behaviour from expected, <b>observed during execution</b>; visible to users.</td><td>An 18-year-old is denied access.</td></tr>
<tr><td><b>Test case</b></td><td>Inputs + execution preconditions + expected results, developed to verify a requirement.</td><td>Input age = 18, expected "Access Granted".</td></tr>
<tr><td><b>Test scenario</b></td><td>High-level description of <i>what</i> to test.</td><td>"Verify login functionality".</td></tr>
<tr><td><b>Test suite</b></td><td>Collection of related test cases executed together.</td><td>Login Module Test Suite (30 cases).</td></tr>
<tr><td><b>Test script</b></td><td>Step-by-step instructions (manual or automated code) to execute a test case.</td><td>Selenium script that logs in.</td></tr>
<tr><td><b>Test bed / environment</b></td><td>Hardware/software configuration used for testing.</td><td>Windows 11, Chrome v125, staging DB.</td></tr>
<tr><td><b>Test oracle</b></td><td>Mechanism to determine expected results (spec, another system, previous version).</td><td>Requirements document.</td></tr>
<tr><td><b>Verification</b></td><td>"Are we building the product <b>right</b>?" — conformance to spec. <b>Static</b>: reviews, walkthroughs, inspections; no code execution.</td><td>Reviewing a design document against requirements.</td></tr>
<tr><td><b>Validation</b></td><td>"Are we building the <b>right product</b>?" — fits user need. <b>Dynamic</b>: executes software.</td><td>User acceptance testing.</td></tr>
<tr><td><b>Quality Assurance (QA)</b></td><td>Process-oriented activities that <b>prevent</b> defects.</td><td>Coding standards, review processes.</td></tr>
<tr><td><b>Quality Control (QC)</b></td><td>Product-oriented activities that <b>detect</b> defects.</td><td>Executing test cases.</td></tr></table>
<h3>Error → Defect → Failure chain</h3>
<p>Programmer misunderstands requirement (<b>ERROR</b>) → wrong code written (<b>DEFECT/BUG</b>, dormant in code) → code executes with an input that exercises the defect (<b>FAILURE</b> observed). Not every defect causes a failure — a defect in code that never runs stays dormant.</p>
<h3>Verification vs Validation</h3>
<table><tr><th></th><th>Verification</th><th>Validation</th></tr>
<tr><td>Question</td><td>Building the product right?</td><td>Building the right product?</td></tr>
<tr><td>Nature</td><td>Static (no execution)</td><td>Dynamic (executes code)</td></tr>
<tr><td>Methods</td><td>Reviews, walkthroughs, inspections</td><td>Testing: unit → system → acceptance</td></tr>
<tr><td>Checks against</td><td>Specification / design</td><td>User needs / requirements</td></tr>
<tr><td>Timing</td><td>Before validation, every phase</td><td>After a build exists</td></tr></table>`,
 mn:[{hook:'"Humans Err → Code is Defective → Users see Failure"', text:'<b>E</b>rror is in the <b>person</b>, <b>D</b>efect is in the <b>product</b>, <b>F</b>ailure is in the <b>performance</b> (execution). <b>EDF = "Person, Product, Performance"</b>.'},
     {hook:'VERification = "VERy correct steps"; VALidation = "VALue to the user"', text:'Verification → product built <b>right</b> (static, reviews). Validation → <b>right</b> product (dynamic, run it). Remember "<b>S</b>tatic <b>V</b>erification" — both have the "<b>er</b>" of "revi<b>e</b>w".'},
     {hook:'QA = Assure Ahead (process, prevent) · QC = Check Completed (product, detect)', text:''}],
 dg:[{svg:D.flow([{t:'ERROR — human mistake (misreads spec)'},{t:'DEFECT / FAULT / BUG — flaw in code, dormant'},{t:'FAILURE — wrong behaviour seen at run time'}],{cols:3,bw:190,numbered:false}),cap:'Error → Defect → Failure chain'},
     {svg:D.compare({title:'Verification',items:['"Building the product right?"','Static — no execution','Reviews, walkthroughs, inspections','Checks against spec/design','Done by developers/QA']},{title:'Validation',items:['"Building the right product?"','Dynamic — executes software','Unit, integration, system, UAT','Checks against user needs','Done by testers & users']},{mid:'vs'}),cap:'Verification vs Validation'}],
 qs:[
  {q:'Differentiate between error, defect and failure with an example.', m:'Short', a:`<p><b>Error</b>: human mistake (developer misreads "age ≥ 18" as "age &gt; 18"). <b>Defect</b>: the resulting flaw in code, <code>if(age&gt;18)</code>, which sits dormant. <b>Failure</b>: observable wrong behaviour when the defect executes — an 18-year-old is denied access. Chain: Error → Defect → Failure; a defect may never cause failure if that code never runs.</p>`},
  {q:'Compare verification and validation.', m:'Long', a:`<table><tr><th>Verification</th><th>Validation</th></tr><tr><td>Are we building the product right?</td><td>Are we building the right product?</td></tr><tr><td>Static — no code execution</td><td>Dynamic — software is executed</td></tr><tr><td>Reviews, walkthroughs, inspections</td><td>Unit/integration/system/acceptance testing</td></tr><tr><td>Checks conformance to spec</td><td>Checks fitness for user needs</td></tr><tr><td>Finds defects early, cheaper</td><td>Finds failures; confirms customer value</td></tr><tr><td>E.g. reviewing design vs requirements</td><td>E.g. user acceptance testing</td></tr></table>`},
  {q:'Define test case, test suite, test oracle and test bed.', m:'Short', a:`<p><b>Test case</b>: inputs, preconditions and expected results to verify a requirement. <b>Test suite</b>: a collection of related test cases run together. <b>Test oracle</b>: the source of expected results (spec, prior version, another system). <b>Test bed</b>: the hardware/software environment where tests run.</p>`},
  {q:'Distinguish QA from QC.', m:'Short', a:`<p><b>QA</b> is process-oriented and preventive (defining standards, reviews, process improvement). <b>QC</b> is product-oriented and detective (executing tests, inspecting output). QA asks "is our process good?"; QC asks "is this product good?".</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'principles', title:'Seven Testing Principles (with illustrations)',
 sum:'The ISTQB principles that guide every testing decision.',
 body:`
<ol>
<li><b>Testing shows the presence of defects, not their absence.</b> Testing reduces risk but cannot prove software bug-free.<br><i>Illustration:</i> 50 checkout test cases pass → it means those 50 scenarios worked, not that checkout is bug-free.</li>
<li><b>Exhaustive testing is impossible.</b> Too many inputs, limited time and budget; select representative cases by risk.<br><i>Illustration:</i> 5 fields × 10 values each = 10<sup>5</sup> = 100,000 combinations.</li>
<li><b>Early testing saves time and money.</b> Start during requirements.<br><i>Illustration:</i> catching an ambiguous requirement in review costs hours; fixing it after shipping needs a patch, redeployment and support.</li>
<li><b>Defect clustering (Pareto 80/20).</b> ~80% of defects are found in ~20% of modules, usually the complex or recently changed ones.<br><i>Illustration:</i> the payment gateway module.</li>
<li><b>Pesticide paradox.</b> Repeating the same tests finds fewer new bugs — like insects becoming immune. Review and update test cases regularly; add new scenarios.</li>
<li><b>Testing is context-dependent.</b> Different software needs different strategies.<br><i>Illustration:</i> Banking → security; hospital → reliability; games → performance. Patient-monitoring software is tested far more rigorously than a casual game.</li>
<li><b>Absence-of-errors fallacy.</b> Bug-free software can still fail if it doesn't meet user needs.<br><i>Illustration:</i> a beautifully bug-free app that solves the wrong problem.</li>
</ol>`,
 mn:[{hook:'"Please Eat Every Cookie; Pesticides Cause Allergies"', letters:[['P','Presence of defects'],['E','Exhaustive impossible'],['E','Early testing'],['C','Clustering (80/20)'],['P','Pesticide paradox'],['C','Context dependent'],['A','Absence-of-errors fallacy']], text:'The 7 principles in order. The sentence itself reminds you of the <b>pesticide</b> one.'}],
 dg:D.hub('7 Testing Principles',['1 Shows presence, not absence','2 Exhaustive testing impossible','3 Early testing','4 Defect clustering (80/20)','5 Pesticide paradox','6 Context dependent','7 Absence-of-errors fallacy'],{bw:150,bh:52}),
 qs:[
  {q:'Explain the seven principles of software testing with illustrations.', m:'Long', a:`<ol><li><b>Presence not absence</b> — 50 passing checkout tests don't mean checkout is bug-free.</li><li><b>Exhaustive testing impossible</b> — 5 fields × 10 values = 100,000 combinations; prioritise by risk.</li><li><b>Early testing</b> — a requirement review costs hours, a post-release fix costs patches and support.</li><li><b>Defect clustering</b> — 80% of defects in 20% of modules (e.g. payment gateway).</li><li><b>Pesticide paradox</b> — the same tests stop finding new bugs; refresh them.</li><li><b>Context dependent</b> — banking → security, hospital → reliability, games → performance.</li><li><b>Absence-of-errors fallacy</b> — a bug-free app that doesn't meet user needs still fails.</li></ol>`},
  {q:'What is the pesticide paradox? How can testers overcome it?', m:'Short', a:`<p>Running the same test cases repeatedly eventually finds no new defects, as insects become immune to a repeated pesticide. Overcome it by regularly reviewing and updating tests, adding new scenarios and data, using exploratory/ad-hoc testing and varying techniques.</p>`},
  {q:'Explain defect clustering with the Pareto principle.', m:'Short', a:`<p>Most defects (~80%) are concentrated in a small number of modules (~20%), typically the most complex or most recently changed ones. Testers use defect history to focus more testing on these "hot spot" modules.</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'process', title:'Fundamental Test Process',
 sum:'The eight activities from planning to closure (and the 6-phase textbook view).',
 body:`
<p>The Fundamental Test Process consists of <b>eight major activities</b> (slides):</p>
<table><tr><th>#</th><th>Activity</th><th>Key tasks</th></tr>
<tr><td>1</td><td><b>Test Planning</b></td><td>Define objectives, identify scope, allocate resources, estimate effort, prepare schedule.</td></tr>
<tr><td>2</td><td><b>Test Monitoring &amp; Control</b></td><td>Monitor progress, compare planned vs actual, manage risks, take corrective action.</td></tr>
<tr><td>3</td><td><b>Test Analysis</b></td><td>Analyse requirements (test basis), identify test conditions, prioritise.</td></tr>
<tr><td>4</td><td><b>Test Design</b></td><td>Design test cases, prepare test data, define expected results.</td></tr>
<tr><td>5</td><td><b>Test Implementation</b></td><td>Create test suites, configure environment, prepare automation scripts, verify readiness.</td></tr>
<tr><td>6</td><td><b>Test Execution</b></td><td>Execute tests, compare expected vs actual, record defects.</td></tr>
<tr><td>7</td><td><b>Evaluating Exit Criteria</b></td><td>Verify completion, check coverage, evaluate remaining risk, prepare reports.</td></tr>
<tr><td>8</td><td><b>Test Closure</b></td><td>Archive artefacts, Test Summary Report, lessons learned, release resources.</td></tr></table>
<p><b>Textbook (6-phase) view:</b> (1) Planning &amp; Control → (2) Analysis &amp; Design → (3) Implementation → (4) Execution → (5) Evaluating Exit Criteria &amp; Reporting → (6) Closure. Exit criteria example: 95% requirement coverage, no critical open defects.</p>
<h3>Example flow — "Password Reset" feature</h3>
<p>Planning (needs security + functional testing) → Design (valid email, invalid email, expired token) → Implementation (scripts + test data) → Execution (defect: "expired token still resets password") → Reporting (feature blocked from release) → Closure (cases archived into the regression suite).</p>
<p><i>Note:</i> Monitoring &amp; control runs <b>in parallel</b> with all other activities.</p>`,
 mn:[{hook:'"Pass Me A Dosa, I\'m Eating Extra Chutney"', letters:[['P','Planning'],['M','Monitoring & control'],['A','Analysis'],['D','Design'],['I','Implementation'],['E','Execution'],['E','Exit criteria'],['C','Closure']], text:'All 8 activities in order.'}],
 dg:D.flow(['Test Planning','Monitoring & Control','Test Analysis','Test Design','Test Implementation','Test Execution','Evaluate Exit Criteria','Test Closure'],{cols:4,title:'Fundamental Test Process (8 activities)'}),
 qs:[
  {q:'Explain the fundamental test process.', m:'Long', a:`<p>Eight activities: <b>Planning</b> (objectives, scope, resources, effort, schedule) → <b>Monitoring &amp; Control</b> (planned vs actual, risks, corrective action, runs throughout) → <b>Analysis</b> (analyse test basis, identify and prioritise test conditions) → <b>Design</b> (test cases, data, expected results) → <b>Implementation</b> (suites, environment, scripts, readiness) → <b>Execution</b> (run, compare, log defects) → <b>Evaluating exit criteria</b> (coverage, residual risk, reports) → <b>Closure</b> (archive, summary report, lessons learned). Illustrate with the password-reset example: expired-token defect found in execution blocks release at reporting; cases archived for regression at closure.</p>`},
  {q:'What happens during test closure?', m:'Short', a:`<p>Archive test artefacts (cases, scripts, data, environment details), prepare the Test Summary Report, document lessons learned, hand over reusable assets (e.g. regression suite) and release testing resources.</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'tester-role', title:"The Tester's Role in a Software Organization",
 sum:'Responsibilities and skills of a tester — the voice of the customer.',
 body:`
<p>A tester is <b>not</b> merely someone who "clicks buttons to find bugs". The role includes:</p>
<ul>
<li>Acting as the <b>voice of the customer/end-user</b> inside the development team.</li>
<li>Participating in <b>requirement and design reviews</b> to catch ambiguity early.</li>
<li>Designing test strategies and cases based on risk; preparing test plans.</li>
<li>Executing manual and automated tests; <b>reporting defects clearly and objectively</b> with reproducible steps.</li>
<li>Tracking defects to closure, <b>verifying fixes</b> and running regression tests.</li>
<li>Providing <b>quality metrics and release-readiness data</b> to management.</li>
<li>Maintaining test documentation and communicating with developers.</li>
<li>Championing a quality culture — but quality is a <b>shared</b> responsibility of developers, testers and business analysts.</li>
</ul>
<p><i>Illustration:</i> a tester reviewing "the system shall respond quickly" flags it in review — "quickly" is not measurable — instead of waiting to test and guessing.</p>
<h3>Skills required</h3>
<p>Analytical thinking · Programming basics · Domain knowledge · Communication · Automation knowledge · Problem solving.</p>`,
 mn:[{hook:'A tester is the customer\'s "VOICE"', letters:[['V','Voice of the customer'],['O','Overview/review requirements & design early'],['I','Identify & report defects clearly'],['C','Check fixes (retest + regression)'],['E','Evaluate & report quality metrics']], text:''},
     {hook:'Skills: "A PDCA-P" → Analytical, Programming, Domain, Communication, Automation, Problem-solving', text:''}],
 dg:D.hub('Tester',['Voice of customer','Review reqs & design','Plan & design tests','Execute tests','Report defects','Verify fixes / regression','Metrics & release data','Documentation']),
 qs:[
  {q:"Describe the tester's role in a software development organization.", m:'Long', a:`<p>The tester is the <b>voice of the customer</b>: reviews requirements/design early (e.g. flags unmeasurable "respond quickly"), prepares plans and risk-based test cases, executes manual/automated tests, reports defects objectively with reproduction steps, severity and priority, verifies fixes and performs regression, maintains documentation, communicates with developers, and supplies quality metrics and release-readiness data to management. Quality is shared across the team; the tester champions it. Skills: analytical thinking, programming basics, domain knowledge, communication, automation and problem-solving.</p>`},
  {q:'Why should testers participate in requirement reviews?', m:'Short', a:`<p>To catch ambiguous, untestable or missing requirements early (e.g. "system should respond quickly" has no measurable criterion). Fixing them in review costs far less than after coding — the early testing principle.</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'planning-policy', title:'Test Planning & Establishing Test Policy',
 sum:'Project-level test plan vs organisation-level test policy.',
 body:`
<h3>Test planning</h3>
<p><b>Test planning</b> defines the testing strategy, objectives, schedule, resources and scope <b>before testing begins</b> — <i>how</i> testing will be done for a project.</p>
<p><b>Objectives of planning:</b> define scope, estimate effort, allocate resources, identify risks, establish schedule, select tools, define deliverables.</p>
<p><b>Components of a test plan:</b></p>
<table><tr><th>Component</th><th>Content</th></tr>
<tr><td>Test objectives</td><td>What testing must achieve.</td></tr>
<tr><td>Test scope</td><td>Test items (features to test) and features <b>not</b> to be tested.</td></tr>
<tr><td>Test strategy / approach</td><td>Manual/automated; types — functional, performance, security.</td></tr>
<tr><td>Resources</td><td>People and responsibility (who tests what), tools.</td></tr>
<tr><td>Schedule</td><td>Milestones and dates.</td></tr>
<tr><td>Risks</td><td>Risks and contingency plans.</td></tr>
<tr><td>Test environment</td><td>Hardware, software, data.</td></tr>
<tr><td>Deliverables</td><td>Test cases, reports, defect logs.</td></tr>
<tr><td>Entry criteria</td><td>When testing can start.</td></tr>
<tr><td>Exit criteria</td><td>When testing is complete.</td></tr></table>
<p><i>Example (banking app):</i> "Scope includes fund transfer and bill payment. Out of scope: third-party credit score module (tested by vendor). Exit criteria: 100% critical test-case pass rate, zero open Severity-1 defects."</p>
<h3>Establishing a test policy</h3>
<p>A <b>test policy</b> is a high-level, <b>organisation-wide</b> document (unlike a project-specific test plan) that defines overall testing goals, standards and quality objectives.</p>
<ul><li><b>Purpose:</b> improve quality, standardise testing, define responsibilities, support QA, improve consistency, reduce project risk.</li>
<li><b>Contents:</b> testing objectives, quality standards, roles &amp; responsibilities, test process, documentation standards, tool selection; how testing effectiveness is measured (defect density, coverage).</li></ul>
<p><i>Illustration:</i> "All projects must achieve at least 80% requirement-traceability coverage and undergo an independent test review before go-live." Every project's test plan must align with this umbrella policy.</p>
<table><tr><th></th><th>Test Policy</th><th>Test Plan</th></tr><tr><td>Level</td><td>Organisation</td><td>Project</td></tr><tr><td>Lifetime</td><td>Long-term</td><td>One project/release</td></tr><tr><td>Content</td><td>Goals, standards, roles</td><td>Scope, schedule, resources, criteria</td></tr></table>`,
 mn:[{hook:'Test plan: "Our Smart Students Rarely Skip Revision; Every Diligent Examinee Excels"', letters:[['O','Objectives'],['S','Scope'],['S','Strategy'],['R','Resources'],['S','Schedule'],['R','Risks'],['E','Environment'],['D','Deliverables'],['E','Entry criteria'],['E','Exit criteria']], text:''},
     {hook:'Policy = Parliament (whole country) · Plan = Panchayat (one village)', text:'The policy is the organisation-wide law; each project plan must obey it.'}],
 dg:D.tree('Test Policy (organisation-wide)',[{t:'Project A Test Plan',leaves:['Scope','Strategy','Schedule','Entry/Exit']},{t:'Project B Test Plan',leaves:['Scope','Strategy','Schedule','Entry/Exit']},{t:'Project C Test Plan',leaves:['Scope','Strategy','Schedule','Entry/Exit']}]),
 qs:[
  {q:'What is test planning? List the components of a test plan.', m:'Long', a:`<p>Test planning defines the strategy, objectives, schedule, resources and scope before testing begins. Components: objectives; scope (items to test and not to test); strategy/approach; resources and responsibilities; schedule and milestones; risks and contingencies; environment; deliverables; entry criteria; exit criteria. Example: banking release — scope fund transfer &amp; bill pay, credit-score module out of scope, exit = 100% critical pass, zero Sev-1 open.</p>`},
  {q:'Differentiate a test policy from a test plan.', m:'Short', a:`<p>A test policy is an organisation-wide, long-term document stating testing goals, quality standards, roles and how effectiveness is measured. A test plan is project-specific, stating scope, approach, resources, schedule and entry/exit criteria. Each plan must align with the policy (e.g. policy mandates ≥80% traceability coverage).</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'test-factors', title:'Structured Approach to Testing & Test Factors',
 sum:'A systematic process, and the 15 quality factors (Perry) that decide what to test.',
 body:`
<h3>Structured approach to testing</h3>
<p>A structured approach follows a systematic process: Requirement Analysis → Test Planning → Test Design → Test Case Development → Environment Setup → Test Execution → Defect Reporting → Regression Testing → Test Closure.</p>
<p><b>Advantages:</b> better coverage, improved documentation, easier maintenance, better QA, reduced project risk.</p>
<h3>Test factors</h3>
<p>A structured approach ties testing decisions to <b>test factors</b> — the quality attributes/risks the project cares about. It selects the <b>relevant subset</b> by risk and designs tests targeting each, rather than testing "randomly". (From William Perry's methodology.)</p>
<table><tr><th>Test factor</th><th>What it checks</th></tr>
<tr><td>Correctness</td><td>Correct outputs for given inputs?</td></tr>
<tr><td>File integrity</td><td>Data protected from corruption/loss?</td></tr>
<tr><td>Authorization</td><td>Only authorised users can perform actions?</td></tr>
<tr><td>Audit trail</td><td>Traceable record of transactions/changes?</td></tr>
<tr><td>Continuity of processing</td><td>Can it recover from interruptions?</td></tr>
<tr><td>Service levels</td><td>Meets response-time needs?</td></tr>
<tr><td>Access control</td><td>Data/functions protected from unauthorised access?</td></tr>
<tr><td>Compliance</td><td>Meets legal/regulatory requirements?</td></tr>
<tr><td>Reliability</td><td>Performs consistently over time?</td></tr>
<tr><td>Ease of use</td><td>Usable by the intended audience?</td></tr>
<tr><td>Maintainability</td><td>Modifiable without excessive effort/risk?</td></tr>
<tr><td>Portability</td><td>Runs in different environments?</td></tr>
<tr><td>Coupling</td><td>Interfaces correctly with other systems?</td></tr>
<tr><td>Performance</td><td>Speed/throughput expectations met?</td></tr>
<tr><td>Ease of operation</td><td>Can operations staff run it smoothly?</td></tr></table>
<p><i>Illustration:</i> online tax filing → Correctness, Compliance and Audit trail are top priority; Portability is low priority if it runs on one known server.</p>
<p><b>Slide view:</b> <i>Functional factors</i> — correctness, completeness, accuracy, business logic. <i>Non-functional factors</i> — performance, security, reliability, scalability, maintainability, usability, portability, compatibility.</p>`,
 mn:[{hook:'"GUARD – RUN – BUILD" (15 factors in 3 groups)', text:`<b>GUARD (security, 4 A-sounds):</b> Authorization, Access control, Audit trail, File integrity.<br><b>RUN (operations, 5):</b> Continuity of processing, Reliability, Service levels, Performance, Ease of operation.<br><b>BUILD (product, 6):</b> Correctness, Compliance, Coupling (3 C's), Maintainability, Portability, Ease of use.`}],
 dg:D.tree('Test Factors (Perry)',[{t:'GUARD (security)',leaves:['Authorization','Access control','Audit trail','File integrity']},{t:'RUN (operations)',leaves:['Continuity','Reliability','Service levels','Performance','Ease of operation']},{t:'BUILD (product)',leaves:['Correctness','Compliance','Coupling','Maintainability','Portability','Ease of use']}],{cw:190,gap:20}),
 qs:[
  {q:'What are test factors? Explain any eight.', m:'Long', a:`<p>Test factors are the quality attributes/risks a project cares about; a structured approach picks the relevant subset based on risk and designs tests for each. E.g. <b>Correctness</b> (right outputs), <b>File integrity</b> (no data corruption/loss), <b>Authorization</b> (only permitted users act), <b>Audit trail</b> (traceable record of transactions), <b>Continuity of processing</b> (recovers from interruptions), <b>Service levels</b> (response time), <b>Access control</b>, <b>Compliance</b>, <b>Reliability</b>, <b>Ease of use</b>, <b>Maintainability</b>, <b>Portability</b>, <b>Coupling</b> (interfaces with other systems), <b>Performance</b>, <b>Ease of operation</b>. Example: tax-filing system prioritises correctness, compliance, audit trail.</p>`},
  {q:'Which test factors would you prioritise for an online tax filing system and why?', m:'Short', a:`<p>Correctness (tax computed right), Compliance (government rules), Audit trail (every filing traceable), plus Authorization/Access control and File integrity for sensitive data. Portability is low priority if it runs on one known server.</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'eleven-step', title:'Eleven-Step Software Testing Process',
 sum:"William Perry's structured 11 steps (and the slide version).",
 body:`
<p>Based on William Perry's structured testing methodology:</p>
<table><tr><th>#</th><th>Step</th><th>What happens</th></tr>
<tr><td>1</td><td>Organize for testing</td><td>Assign roles/responsibilities; decide who tests.</td></tr>
<tr><td>2</td><td>Develop the test plan</td><td>Define scope, approach, resources.</td></tr>
<tr><td>3</td><td>Verify test procedures</td><td>Ensure procedures/tools/environment actually work.</td></tr>
<tr><td>4</td><td>Verify software configuration</td><td>Confirm the correct build/version is under test.</td></tr>
<tr><td>5</td><td>Execute tests</td><td>Run the planned test cases.</td></tr>
<tr><td>6</td><td>Acceptance-test software changes</td><td>Validate fixes/changes made during testing.</td></tr>
<tr><td>7</td><td>Evaluate test results</td><td>Pass/fail; are exit criteria met?</td></tr>
<tr><td>8</td><td>Report the results</td><td>Test summary reports for stakeholders.</td></tr>
<tr><td>9</td><td>Manage/track defects</td><td>Log, prioritise, track to closure.</td></tr>
<tr><td>10</td><td>Improve the testing process</td><td>Lessons learned; refine process.</td></tr>
<tr><td>11</td><td>Build a defect repository</td><td>Store defect info for prevention and analysis.</td></tr></table>
<p><i>Illustration:</i> a mobile-banking team does steps 1–4 in sprint planning, 5–9 every sprint, and 10–11 at the end of each release as a retrospective.</p>
<h3>Slide version of the eleven steps</h3>
<p>Requirement Analysis → Test Planning → Test Design → Test Case Development → Test Environment Setup → Test Execution → Defect Reporting → Defect Verification → Regression Testing → Test Reporting → Test Closure.</p>
<p><b>Benefits:</b> improves quality, ensures systematic testing, reduces risk, increases customer satisfaction, supports continuous improvement.</p>`,
 mn:[{hook:'"Old Delhi Vendors Vend Excellent Aloo; Every Rupee Makes It Better"', letters:[['O','Organize'],['D','Develop plan'],['V','Verify procedures'],['V','Verify configuration'],['E','Execute'],['A','Acceptance-test changes'],['E','Evaluate results'],['R','Report'],['M','Manage defects'],['I','Improve process'],['B','Build defect repository']], text:'Perry\'s 11 steps.'},
     {hook:'Slide version: "Ravi Plans, Designs, Develops, Sets up, Executes → Defects Reported, Verified, Regressed → Report, Close"', text:''}],
 dg:D.flow(['Organize for testing','Develop test plan','Verify test procedures','Verify software config','Execute tests','Acceptance-test changes','Evaluate results','Report results','Manage defects','Improve test process','Build defect repository'],{cols:4,bw:160}),
 qs:[
  {q:'Explain the eleven-step software testing process.', m:'Long', a:`<p>(1) Organize for testing — roles; (2) Develop test plan — scope, approach, resources; (3) Verify test procedures — tools/environment work; (4) Verify software configuration — correct build; (5) Execute tests; (6) Acceptance-test software changes — validate fixes; (7) Evaluate results vs exit criteria; (8) Report results; (9) Manage/track defects to closure; (10) Improve the testing process — lessons learned; (11) Build a defect repository. Example: steps 1–4 at sprint planning, 5–9 each sprint, 10–11 at release retrospective. Benefits: systematic, lower risk, continuous improvement.</p>`},
  {q:'Why is "verify software configuration" a separate step?', m:'Short', a:`<p>Testing the wrong build/version wastes the entire test effort and gives misleading results (cf. Knight Capital, where old code was active in production). Confirming the correct configuration before execution ensures results are valid.</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'defect-origin', title:'Origin of Defects',
 sum:'Where in the SDLC defects are introduced, why, and how much they cost.',
 body:`
<p>A <b>software defect</b> is an imperfection in a product that makes it produce incorrect/unexpected results. <b>Origin of defects</b> = the SDLC stages where defects are introduced.</p>
<table><tr><th>Stage</th><th>Typical defects</th><th>Example</th></tr>
<tr><td><b>Requirements</b></td><td>Ambiguous, incomplete, conflicting (most expensive later)</td><td>"System should be fast" — no measurable criterion</td></tr>
<tr><td><b>Design</b></td><td>Wrong architecture/algorithm, missed edge cases</td><td>DB schema ignoring concurrent updates</td></tr>
<tr><td><b>Coding</b></td><td>Logic errors, typos, wrong API use, off-by-one</td><td><code>for(i=0;i&lt;=n;i++)</code> → array out of bounds</td></tr>
<tr><td><b>Documentation</b></td><td>Manuals/help not matching behaviour</td><td>—</td></tr>
<tr><td><b>Environment/config</b></td><td>Wrong library version, mismatched OS settings</td><td>—</td></tr>
<tr><td><b>Human factors</b></td><td>Miscommunication, deadline shortcuts</td><td>—</td></tr></table>
<p><b>Key statistic:</b> nearly <b>60–70% of defects originate before coding</b> (requirements and design); Boehm and others find requirements + design account for over 50% — yet they are usually detected much later. This is the case for early reviews.</p>
<h3>Why do defects occur?</h3>
<p>Misunderstood requirements; incomplete/ambiguous specs; poor design; programming mistakes; incorrect algorithms; poor communication; inadequate testing; environment/configuration issues; time &amp; budget pressure; human error.</p>
<h3>Common causes, grouped</h3>
<div class="two"><div><b>Technical</b>: incorrect algorithms, poor coding practice, integration failures, DB inconsistencies.</div><div><b>Human</b>: inexperience, carelessness, miscommunication, inadequate domain knowledge.</div></div>
<p><b>Process</b>: poor planning, lack of reviews, incomplete testing, improper documentation.</p>
<h3>Cost of fixing defects</h3><p>Cost rises with each phase: requirements (1×) → design → coding → testing → production (100×+).</p>`,
 mn:[{hook:'"Real Developers Code During Evening Hours"', letters:[['R','Requirements'],['D','Design'],['C','Coding'],['D','Documentation'],['E','Environment/config'],['H','Human factors']], text:'Six origins of defects.'},
     {hook:'Causes = "THP" — Technical, Human, Process (like a THeraPy for bugs)', text:''},
     {hook:'"60–70% before code"', text:'Most defects are born in requirements and design, long before anyone writes code.'}],
 dg:D.graph({w:640,h:250,label:'Origin of defects',nodes:[
   {id:'R',x:80,y:70,shape:'rect',w:120,h:44,label:'Requirements',f:1},{id:'Dd',x:230,y:70,shape:'rect',w:110,h:44,label:'Design',f:1},
   {id:'C',x:370,y:70,shape:'rect',w:110,h:44,label:'Coding',f:2},{id:'T',x:500,y:70,shape:'rect',w:100,h:44,label:'Testing',f:3},{id:'O',x:590,y:170,shape:'rect',w:90,h:44,label:'Operation',f:5}],
   edges:[['R','Dd'],['Dd','C'],['C','T'],['T','O']],
   notes:[{x:155,y:135,t:'≈ 60–70% of defects introduced here',bold:true,color:'var(--accent)',max:40},{x:155,y:160,t:'(cheap to fix if caught early)',max:40},{x:420,y:160,t:'Detected mostly here →',max:30},{x:250,y:220,t:'Other origins: documentation, environment/config, human factors',max:80}]}),
 qs:[
  {q:'Discuss the origin of defects in the SDLC with examples.', m:'Long', a:`<p>Defects originate in: <b>Requirements</b> (ambiguous "system should be fast"), <b>Design</b> (schema ignoring concurrent updates), <b>Coding</b> (off-by-one <code>i&lt;=n</code>), <b>Documentation</b> (manual doesn't match behaviour), <b>Environment/config</b> (wrong library version) and <b>Human factors</b> (miscommunication, deadline shortcuts). 60–70% originate before coding but are detected late, so cost multiplies (1× → 100×). Causes can be grouped as technical, human and process. Hence early reviews and inspections are vital.</p>`},
  {q:'Why are requirement defects the most expensive?', m:'Short', a:`<p>They propagate into design, code, tests and documentation; when found late (testing/production) every dependent artefact must be reworked, so cost can be ~100× compared to fixing during requirements review.</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'defect-repository', title:'Defect Repository, Test Design & Developer/Tester Support',
 sum:'A central defect database, how it drives test design, and who contributes what.',
 body:`
<p>A <b>defect repository</b> is a centralised database storing information about all defects found — the organisation's knowledge base of defects.</p>
<h3>Objectives</h3>
<p>Maintain complete defect history · track status · support analysis · improve future quality · prevent repeated defects · assist project management · measure testing effectiveness.</p>
<h3>Information stored per defect</h3>
<p>Defect ID, project, module, title, description, steps to reproduce, expected result, actual result, severity, priority, assigned developer, status, screenshots/logs, date reported, date closed (plus type and root cause).</p>
<h3>How the repository supports test design</h3>
<ul><li>Historical data on <b>where defects commonly occur</b> → focus effort (defect clustering).</li>
<li><b>Defect taxonomies</b> (boundary, interface, logic errors) → targeted test cases.</li>
<li><b>Root-cause and trend analysis</b> across releases.</li>
<li>Input to <b>risk-based test planning</b> — modules with high defect density get more testing.</li></ul>
<p><i>Illustration:</i> if "date field validation" defects recur across 3 past projects, new test designs explicitly include boundary and format cases for every date field.</p>
<h3>Test design</h3>
<p>Identifying test conditions and creating test cases that verify requirements. <b>Objectives:</b> maximise coverage, detect defects efficiently, reduce redundancy, improve quality, ensure traceability. <b>Steps:</b> study requirements → identify scenarios → identify conditions → design cases → prepare data → review → prioritise → maintain traceability.</p>
<h3>Developer / tester support</h3>
<div class="two"><div><b>Developers</b>: analyse reported defects, provide <b>root cause</b> (why, not just what was fixed), classify by type (logic, syntax, interface, requirement), fix and update status, write fix comments, flag patterns ("null pointers keep recurring here"), support regression, prevent recurrence.</div>
<div><b>Testers</b>: report clearly with reproducible steps, environment, severity &amp; priority, attach screenshots/logs, categorise using an agreed taxonomy, retest fixes, close/reopen, perform trend analysis, link defects to test cases/requirements for traceability.</div></div>
<p><i>Sample entry:</i> DEF-1042 | Module: Login | Type: Boundary | Root cause: missing max-password-length validation | Severity: High | Found by TC-215 | Fixed by Dev B | Verified by Tester A.</p>
<p><b>Benefits:</b> easy tracking, better monitoring, improved quality, knowledge sharing, historical analysis, better estimation, process improvement.</p>`,
 mn:[{hook:'Repository helps test design: "History Teaches Real Risks"', letters:[['H','Hot-spot History (where defects occur)'],['T','Taxonomies'],['R','Root-cause & trend'],['R','Risk-based planning']], text:''},
     {hook:'Defect record = "5 W\'s"', text:'<b>Which</b> (ID, project, module) · <b>What</b> (title, description, expected vs actual) · <b>How</b> (steps, screenshots) · <b>How bad</b> (severity, priority) · <b>Who/When</b> (assignee, status, dates).'}],
 dg:D.graph({w:640,h:300,label:'Defect repository',nodes:[
   {id:'DR',x:320,y:150,shape:'rect',w:170,h:60,label:'DEFECT REPOSITORY',f:1,bold:true},
   {id:'T',x:110,y:60,shape:'rect',w:160,h:56,label:'Testers: log, classify, retest, link to TC',f:2},
   {id:'Dv',x:110,y:240,shape:'rect',w:160,h:56,label:'Developers: root cause, type, fix status',f:3},
   {id:'TD',x:535,y:60,shape:'rect',w:170,h:56,label:'Test design: hot spots, taxonomies',f:4},
   {id:'PM',x:535,y:150,shape:'rect',w:170,h:44,label:'Risk-based planning',f:5},
   {id:'PI',x:535,y:240,shape:'rect',w:170,h:56,label:'Prevention & process improvement',f:6}],
   edges:[['T','DR'],['Dv','DR'],['DR','TD'],['DR','PM'],['DR','PI']]}),
 qs:[
  {q:'What is a defect repository? How does it support test design?', m:'Long', a:`<p>A centralised database of all defects (ID, module, description, steps, expected/actual, severity, priority, assignee, status, root cause, dates). It supports test design by (1) showing historical hot spots so effort is focused (clustering), (2) providing defect taxonomies for targeted test cases, (3) enabling root-cause and trend analysis, and (4) feeding risk-based planning. E.g. recurring date-validation defects lead to boundary/format tests on every date field.</p>`},
  {q:'Explain how developers and testers contribute to a defect repository.', m:'Long', a:`<p><b>Developers:</b> analyse defects, record root cause (why), classify type, fix and update status/comments, flag recurring patterns, support regression. <b>Testers:</b> log reproducible reports with environment, severity, priority, screenshots; categorise consistently; retest and close/reopen; trend analysis; link defects to test cases/requirements. Example entry DEF-1042 (Login, boundary error, missing max-length validation, High, TC-215). Over time entries reveal systemic weaknesses. Good collaboration reduces resolution time.</p>`},
  {q:'List any eight fields of a defect record.', m:'Short', a:`<p>Defect ID, module, title, description, steps to reproduce, expected result, actual result, severity, priority, assigned developer, status, screenshots, date reported, date closed.</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'defect-examples', title:'Defect Examples, Severity vs Priority & "Identify the Defect"',
 sum:'Types of defects with examples, severity vs priority, and the ticket-booking case study.',
 body:`
<h3>Defect types</h3>
<table><tr><th>Type</th><th>Example</th></tr>
<tr><td>Boundary</td><td>10% off for orders "over $100" — exactly $100 gets no discount (off-by-one).</td></tr>
<tr><td>Logic</td><td>Loan checker approves income <i>below</i> the threshold — reversed comparison.</td></tr>
<tr><td>Interface</td><td>App sends date as MM/DD/YYYY, API expects DD/MM/YYYY.</td></tr>
<tr><td>Data</td><td>Negative "quantity ordered" allowed → negative inventory.</td></tr>
<tr><td>UI/Usability</td><td>"Error 500" with no explanation; misaligned button, wrong font, broken images.</td></tr>
<tr><td>Performance</td><td>Search takes 12–30 s instead of the required 2 s SLA.</td></tr>
<tr><td>Security</td><td>Password shown in plain text; SQL injection via unsanitised input.</td></tr>
<tr><td>Concurrency</td><td>Two users edit the same record; one user's change silently disappears.</td></tr>
<tr><td>Functional</td><td>Valid users cannot log in.</td></tr>
<tr><td>Compatibility</td><td>Works in Chrome, crashes in Firefox (CSS/JS differences).</td></tr>
<tr><td>Database</td><td>Deleted order disappears from UI but remains in DB (sync failure).</td></tr></table>
<h3>Severity vs Priority</h3>
<table><tr><th></th><th>Severity</th><th>Priority</th></tr>
<tr><td>Meaning</td><td>Impact of the defect on the system</td><td>Urgency / order of fixing</td></tr>
<tr><td>Set by</td><td>Tester (technical)</td><td>Manager / business</td></tr>
<tr><td>Levels</td><td>Critical, High/Major, Medium, Low</td><td>P1 (immediate) … P4</td></tr></table>
<p>Examples: login failure → High severity, High priority. Logo alignment → Low, Low. App crashes in a rarely used legacy report → <b>High severity, Low priority</b>. Company name misspelled on home page → <b>Low severity, High priority</b>.</p>
<h3>Case study — "Identify the defect" (movie ticket booking)</h3>
<p>Requirement: "Users can book a maximum of 6 tickets per transaction. Each seat must be uniquely selected."</p>
<table><tr><th>Observation</th><th>Defect type</th><th>Likely origin</th><th>Severity</th></tr>
<tr><td>7 tickets accepted</td><td>Boundary/validation</td><td>Coding — missing upper-limit check</td><td>High</td></tr>
<tr><td>Same seat selected twice → double-booked</td><td>Logic/validation</td><td>Requirement not translated into a uniqueness check</td><td>Critical</td></tr>
<tr><td>Two users book same seat at same second</td><td>Concurrency</td><td>Design — no seat locking</td><td>Critical</td></tr></table>
<p>The exercise trains moving from <b>symptom</b> (what was observed) to <b>root cause</b> (why it happened). Class activity flow: <b>Identify → Analyze → Prevent → Test</b>.</p>`,
 mn:[{hook:'"BLIND UPSC" — 8 defect types', letters:[['B','Boundary'],['L','Logic'],['I','Interface'],['D','Data'],['U','UI/usability'],['P','Performance'],['S','Security'],['C','Concurrency']], text:'(The N is silent — just like a defect hiding in code.)'},
     {hook:'Severity = "How SEVERE is the damage?" (tester) · Priority = "How PRESSING is the fix?" (business)', text:'Classic trick: misspelled company logo = low severity, high priority.'}],
 dg:D.graph({w:560,h:330,label:'Severity vs priority quadrant',nodes:[
   {id:'a',x:170,y:90,shape:'rect',w:220,h:80,label:'High Sev · High Pri — Login fails for all users',f:5},
   {id:'b',x:400,y:90,shape:'rect',w:220,h:80,label:'Low Sev · High Pri — Company name misspelled on home page',f:6},
   {id:'c',x:170,y:240,shape:'rect',w:220,h:80,label:'High Sev · Low Pri — Crash in rarely used legacy report',f:1},
   {id:'d',x:400,y:240,shape:'rect',w:220,h:80,label:'Low Sev · Low Pri — Logo slightly misaligned',f:3}],
   notes:[{x:285,y:18,t:'Severity = impact (tester)   ·   Priority = urgency (business)',bold:true,color:'var(--text)',max:80},{x:30,y:90,t:'High Pri',max:5,size:11},{x:30,y:240,t:'Low Pri',max:5,size:11}]}),
 qs:[
  {q:'Differentiate severity and priority with examples for all four combinations.', m:'Long', a:`<p><b>Severity</b> = impact on the system (set by tester); <b>Priority</b> = urgency of fixing (set by manager/business).</p><ul><li>High/High: login fails for all users.</li><li>High/Low: crash in a rarely used legacy report.</li><li>Low/High: company name misspelled on the home page.</li><li>Low/Low: logo slightly misaligned.</li></ul>`},
  {q:'A ticket system must allow max 6 tickets with unique seats. Testing shows 7 tickets accepted, duplicate seats accepted and simultaneous double booking. Identify defect type, origin and severity.', m:'Long', a:`<table><tr><th>Observation</th><th>Type</th><th>Origin</th><th>Severity</th></tr><tr><td>7 tickets</td><td>Boundary/validation</td><td>Coding — missing upper-limit check</td><td>High</td></tr><tr><td>Duplicate seat</td><td>Logic/validation</td><td>Requirement not translated to uniqueness check</td><td>Critical</td></tr><tr><td>Simultaneous booking</td><td>Concurrency</td><td>Design — no locking</td><td>Critical</td></tr></table><p>Prevention: requirement review, BVA test cases at 6/7, design review for locking, concurrency tests.</p>`},
  {q:'Give an example each of an interface defect and a data defect.', m:'Short', a:`<p><b>Interface:</b> mobile app sends date as MM/DD/YYYY but the API expects DD/MM/YYYY, storing wrong dates. <b>Data:</b> "quantity ordered" accepts negative values, giving negative inventory.</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'defect-prevention', title:'Defect Analysis, Prevention & Ad-hoc Test Cases (Project)',
 sum:'Defect density, trends, RCA, Pareto; six prevention strategies; the ATM ad-hoc case study.',
 body:`
<h3>Defect analysis</h3>
<ul><li><b>Defect density</b> = number of defects ÷ size (per KLOC or function point) → finds problem-prone modules.</li>
<li><b>Defect trend analysis</b> — increasing or decreasing release over release?</li>
<li><b>Root Cause Analysis (RCA)</b> — "5 Whys", Fishbone (Ishikawa) diagram: trace to the true origin, not the symptom.</li>
<li><b>Pareto analysis</b> — the 20% of causes responsible for 80% of defects.</li></ul>
<h3>Prevention strategies</h3>
<ol><li><b>Early reviews and inspections</b> of requirements and design.</li>
<li><b>Static analysis / code reviews</b> before execution.</li>
<li><b>Coding standards and checklists</b> to stop recurring mistakes.</li>
<li><b>Test-driven development (TDD)</b> — tests before code clarify expected behaviour.</li>
<li><b>Root-cause feedback loops</b> — repository insights into training and process.</li>
<li><b>Requirement traceability matrices</b> — each requirement linked to design, code and tests.</li></ol>
<p><i>Illustration:</i> RCA shows 40% of production defects stem from unclear requirements → introduce mandatory requirement walkthroughs with testers before development.</p>
<p><b>Slide view (prevent through):</b> requirement review, design review, code review, unit testing, better validation, better coverage, regression testing.</p>
<h3>Project — Ad-hoc test cases: "Simple ATM Cash Withdrawal"</h3>
<p>Requirements: 4-digit PIN; select "Withdraw Cash"; amount in multiples of 100, min 100, max 20,000 per transaction; dispense if sufficient balance.</p>
<p><b>Ad-hoc tests</b> are exploratory and experience-based — from tester intuition and domain knowledge, not a formal technique. Consider normal, invalid, empty, boundary, unexpected and repeated actions.</p>
<table><tr><th>TC</th><th>Scenario</th><th>Steps</th><th>Expected</th></tr>
<tr><td>TC01</td><td>Withdraw exact balance</td><td>PIN → Withdraw → amount = balance</td><td>Cash dispensed, balance 0</td></tr>
<tr><td>TC02</td><td>Not a multiple of 100</td><td>Enter ₹150</td><td>Rejected with clear message</td></tr>
<tr><td>TC03</td><td>Below minimum</td><td>Enter ₹50</td><td>Rejected</td></tr>
<tr><td>TC04</td><td>Above maximum</td><td>Enter ₹25,000</td><td>Rejected with limit message</td></tr>
<tr><td>TC05</td><td>More than balance</td><td>Balance ₹500, withdraw ₹1000</td><td>"Insufficient funds", no cash</td></tr>
<tr><td>TC06</td><td>Wrong PIN 3 times</td><td>Incorrect PIN ×3</td><td>Card blocked / session ends</td></tr>
<tr><td>TC07</td><td>Power failure mid-dispense</td><td>Simulate interruption</td><td>Roll back; balance unaffected</td></tr>
<tr><td>TC08</td><td>Network/server timeout</td><td>Delay bank response</td><td>No cash without confirmation</td></tr>
<tr><td>TC09</td><td>Cancel midway</td><td>Press Cancel before confirm</td><td>Nothing deducted, main menu</td></tr>
<tr><td>TC10</td><td>Double-tap confirm</td><td>Tap Confirm twice quickly</td><td>Only one debit</td></tr></table>
<p>TC07, TC08 and TC10 catch timing/environment defects (like Knight Capital or concurrency failures) that scripted design may miss. Deliverable: extend to 20–25 cases, tag each with a test factor and defect type, log ≥3 defects with full reports.</p>`,
 mn:[{hook:'Analysis: "Doctors Treat Root Problems"', letters:[['D','Density'],['T','Trend'],['R','Root cause (5 Whys, Fishbone)'],['P','Pareto 80/20']], text:''},
     {hook:'Prevention: "Every Student Can Totally Rock Results"', letters:[['E','Early reviews'],['S','Static analysis'],['C','Coding standards'],['T','TDD'],['R','Root-cause feedback'],['R','RTM (traceability)']], text:''}],
 dg:[{svg:D.graph({w:640,h:280,label:'Fishbone diagram',nodes:[
   {id:'H',x:575,y:140,shape:'rect',w:110,h:56,label:'DEFECT (effect)',f:5,bold:true},
   {id:'s',x:40,y:140,shape:'circle',r:4,label:''},
   {id:'a',x:150,y:50,shape:'rect',w:110,h:34,label:'People',f:2},{id:'b',x:330,y:50,shape:'rect',w:110,h:34,label:'Process',f:3},
   {id:'c',x:150,y:230,shape:'rect',w:110,h:34,label:'Tools / Env',f:4},{id:'d',x:330,y:230,shape:'rect',w:110,h:34,label:'Requirements',f:6},
   {id:'ja',x:230,y:140,shape:'circle',r:3,label:''},{id:'jb',x:410,y:140,shape:'circle',r:3,label:''}],
   edges:[['s','H'],['a','ja',null,{noarrow:true}],['c','ja',null,{noarrow:true}],['b','jb',null,{noarrow:true}],['d','jb',null,{noarrow:true}]],
   notes:[{x:320,y:270,t:'Root Cause Analysis: ask "why?" 5 times along each bone',max:70}]}),cap:'Fishbone (Ishikawa) diagram for root-cause analysis'},
   {svg:D.flow(['Identify defect','Analyze (type, origin, severity, root cause)','Prevent (reviews, standards, TDD, RTM)','Test (ad-hoc + regression)'],{cols:4,bw:150}),cap:'Class activity loop: Identify → Analyze → Prevent → Test'}],
 qs:[
  {q:'Explain defect analysis techniques and defect prevention strategies.', m:'Long', a:`<p><b>Analysis:</b> defect density (defects/KLOC), trend analysis across releases, root-cause analysis (5 Whys, Fishbone), Pareto analysis (20% of causes → 80% of defects).</p><p><b>Prevention:</b> early reviews/inspections; static analysis and code reviews; coding standards and checklists; TDD; root-cause feedback loops into training/process; requirement traceability matrices. Example: RCA shows 40% of production defects from unclear requirements → mandatory requirement walkthroughs with testers.</p>`},
  {q:'Write any six ad-hoc test cases for an ATM cash withdrawal (multiples of 100, min 100, max 20,000).', m:'Long', a:`<p>₹150 (not multiple) → rejected; ₹50 → rejected; ₹25,000 → limit message; withdraw more than balance → insufficient funds; wrong PIN ×3 → card blocked; power failure while dispensing → rollback; network timeout → no cash without confirmation; cancel midway → nothing deducted; double-tap confirm → single debit; exact balance → dispensed, balance 0.</p>`},
  {q:'What is defect density? A module of 12 KLOC has 30 defects. Compute it.', m:'Short', a:`<p>Defect density = defects ÷ size = 30 ÷ 12 = <b>2.5 defects/KLOC</b>. Higher density marks a module for more review and testing.</p>`}
 ]}
],
flashcards:[
 ['Error vs Defect vs Failure?','Error = human mistake; Defect = flaw in software; Failure = wrong behaviour seen at run time.'],
 ['Verification asks…','"Are we building the product right?" — static, reviews/inspections, no execution.'],
 ['Validation asks…','"Are we building the right product?" — dynamic, executes software, checks user needs.'],
 ['QA vs QC','QA = process-oriented, prevents defects. QC = product-oriented, detects defects.'],
 ['Test oracle','Mechanism that tells the expected result — spec, another system, previous version.'],
 ['Test bed','Hardware/software configuration on which testing is performed.'],
 ['Test scenario vs test case','Scenario = high-level what to test; case = inputs + preconditions + expected results.'],
 ['7 principles mnemonic','"Please Eat Every Cookie; Pesticides Cause Allergies"'],
 ['Pesticide paradox','Same tests repeated stop finding new bugs → keep updating tests.'],
 ['Defect clustering','~80% of defects in ~20% of modules (Pareto).'],
 ['Absence-of-errors fallacy','Bug-free software still fails if it does not meet user needs.'],
 ['Exhaustive testing example','5 fields × 10 values = 10^5 = 100,000 combinations.'],
 ['Fundamental test process — 8 activities','Planning, Monitoring & control, Analysis, Design, Implementation, Execution, Exit criteria, Closure ("Pass Me A Dosa, I\'m Eating Extra Chutney").'],
 ['Ariane 5 cause','64-bit float → 16-bit signed int overflow; reused Ariane 4 code not re-tested. ~$370M.'],
 ['Therac-25 cause','Race condition → ~100× radiation overdose; ≥6 patients harmed.'],
 ['Knight Capital lesson','Deployment/configuration testing — old test code live; $440M lost in 45 min.'],
 ['Mars Climate Orbiter lesson','Integration testing at interfaces — metric vs imperial units; ~$125M.'],
 ['Test policy vs test plan','Policy = organisation-wide goals & standards; plan = project scope, schedule, criteria.'],
 ['Test plan components','Objectives, Scope, Strategy, Resources, Schedule, Risks, Environment, Deliverables, Entry, Exit.'],
 ['Test factors — 3 groups','GUARD (authorization, access control, audit trail, file integrity); RUN (continuity, reliability, service levels, performance, ease of operation); BUILD (correctness, compliance, coupling, maintainability, portability, ease of use).'],
 ['Perry\'s 11 steps mnemonic','"Old Delhi Vendors Vend Excellent Aloo; Every Rupee Makes It Better"'],
 ['% of defects before coding','About 60–70% originate in requirements and design.'],
 ['Origins of defects','Requirements, Design, Coding, Documentation, Environment, Human ("Real Developers Code During Evening Hours").'],
 ['Defect repository','Central database of all defects — knowledge base for analysis, prevention and test design.'],
 ['Severity vs priority','Severity = impact (tester); Priority = urgency (business).'],
 ['Low severity, high priority example','Company name misspelled on home page.'],
 ['Defect density','Defects ÷ size (KLOC or FP).'],
 ['RCA techniques','5 Whys and Fishbone (Ishikawa) diagram.'],
 ['6 prevention strategies','Early reviews, Static analysis, Coding standards, TDD, Root-cause feedback, RTM.'],
 ['Ad-hoc testing','Exploratory, experience-based tests without a formal technique, using intuition and domain knowledge.']
],
quiz:[
 {q:'"Are we building the product right?" refers to:',o:['Verification','Validation','Quality control','Acceptance testing'],a:0,why:'Verification checks conformance to specification, usually statically through reviews.'},
 {q:'A human mistake that leads to an incorrect result is called a(n):',o:['Error','Defect','Failure','Incident'],a:0,why:'Error (mistake) is the human action; the defect is in the code; the failure is observed at run time.'},
 {q:'Which principle says repeating the same tests finds fewer new defects?',o:['Pesticide paradox','Defect clustering','Absence-of-errors fallacy','Early testing'],a:0,why:'Like insects becoming immune to a pesticide.'},
 {q:'The Pareto (80/20) rule in testing relates to:',o:['Defect clustering','Exhaustive testing','Context dependence','Test closure'],a:0,why:'~80% of defects are found in ~20% of modules.'},
 {q:'A form with 5 fields each accepting 10 values has how many combinations?',o:['100,000','50','500','1,000'],a:0,why:'10^5 = 100,000 — illustrates that exhaustive testing is impossible.'},
 {q:'Ariane 5 failed because of:',o:['Integer overflow from 64-bit float to 16-bit int','Metric vs imperial units','A race condition','A deployment error'],a:0,why:'Reused Ariane 4 code was not re-tested for Ariane 5 flight parameters.'},
 {q:'The Mars Climate Orbiter loss mainly teaches the importance of:',o:['Integration testing at interfaces','Usability testing','Stress testing','Regression testing'],a:0,why:'Two teams used different units; the interface mismatch was never tested.'},
 {q:'Which activity of the fundamental test process includes archiving testware and lessons learned?',o:['Test closure','Test execution','Test analysis','Test implementation'],a:0,why:'Closure: archive artefacts, summary report, lessons learned, release resources.'},
 {q:'A test policy is best described as:',o:['An organisation-wide document of testing goals and standards','A list of test cases for a project','A defect report','A project schedule'],a:0,why:'A test plan is project-specific; the policy is the umbrella for the whole organisation.'},
 {q:'Which is NOT one of Perry\'s test factors?',o:['Velocity','Audit trail','Coupling','Continuity of processing'],a:0,why:'Velocity is an agile metric, not a test factor.'},
 {q:'The test factor "Coupling" checks whether:',o:['The system interfaces correctly with other systems','Users can easily use it','Data is protected from loss','It runs on many platforms'],a:0,why:'Coupling = correct interfacing with other systems.'},
 {q:'Step 4 of Perry\'s eleven-step process is:',o:['Verify software configuration','Execute tests','Develop the test plan','Report results'],a:0,why:'Organize → Develop plan → Verify procedures → Verify configuration → Execute…'},
 {q:'Roughly what share of defects originate before coding?',o:['60–70%','10–20%','90–100%','30%'],a:0,why:'Most defects are introduced in requirements and design.'},
 {q:'"Company name misspelled on the home page" is typically:',o:['Low severity, high priority','High severity, high priority','High severity, low priority','Low severity, low priority'],a:0,why:'Little functional impact but very visible, so it must be fixed quickly.'},
 {q:'Priority of a defect is usually decided by:',o:['Business/project manager','The compiler','The end user only','The test oracle'],a:0,why:'Severity is technical impact (tester); priority is business urgency.'},
 {q:'An app sends MM/DD/YYYY while the API expects DD/MM/YYYY. This is a(n):',o:['Interface defect','Boundary defect','Performance defect','UI defect'],a:0,why:'The mismatch is at the interface between two components.'},
 {q:'A fishbone diagram is used for:',o:['Root cause analysis','Effort estimation','Test execution','Boundary value analysis'],a:0,why:'Ishikawa/fishbone diagrams trace defects to root causes.'},
 {q:'Defect density is computed as:',o:['Defects ÷ size (KLOC)','Defects × KLOC','Test cases ÷ defects','Hours ÷ defects'],a:0,why:'E.g. 30 defects in 12 KLOC = 2.5/KLOC.'},
 {q:'Which is a defect-prevention strategy?',o:['Requirement traceability matrix','Monkey testing','Beta testing','Load testing'],a:0,why:'RTMs ensure every requirement maps to design, code and tests.'},
 {q:'Testing a double-tap on "Confirm" at an ATM is an example of:',o:['Ad-hoc / exploratory testing','Static analysis','Inspection','Statement coverage'],a:0,why:'It comes from tester intuition about unexpected user behaviour.'}
],
revision:`
<div class="two"><div>
<h3>Core vocabulary</h3><ul>
<li><b>Error</b> (human) → <b>Defect</b> (code) → <b>Failure</b> (execution).</li>
<li><b>Verification</b>: product right, static. <b>Validation</b>: right product, dynamic.</li>
<li><b>QA</b> process/prevent; <b>QC</b> product/detect.</li>
<li>Test case = input + precondition + expected result; suite = group; oracle = source of expected result.</li></ul>
<h3>Why test — CCT</h3><ul><li>Complexity, Cost escalation (1×→100×), Trust.</li>
<li>Cases: <b>A Twisted Knight Missed Y2K</b> — Ariane 5 (overflow, $370M), Therac-25 (race, ≥6 harmed), Knight Capital (deployment, $440M), Mars Orbiter (units, $125M), Y2K ($300–600B).</li></ul>
<h3>Objectives</h3><ul><li>Find, Confidence, Information, Prevent, Verify, Validate, Compliance.</li></ul>
</div><div>
<h3>7 principles</h3><ol><li>Presence not absence</li><li>Exhaustive impossible</li><li>Early testing</li><li>Clustering 80/20</li><li>Pesticide paradox</li><li>Context dependent</li><li>Absence-of-errors fallacy</li></ol>
<h3>Fundamental test process (8)</h3><p>Plan → Monitor/Control → Analyse → Design → Implement → Execute → Exit criteria → Closure.</p>
<h3>Perry's 11 steps</h3><p>Organize, Develop plan, Verify procedures, Verify config, Execute, Acceptance-test changes, Evaluate, Report, Manage defects, Improve, Build repository.</p>
</div></div>
<h3>Defects</h3><ul>
<li>Origins: Req, Design, Code, Docs, Environment, Human. 60–70% before coding.</li>
<li>Types: Boundary, Logic, Interface, Data, UI, Performance, Security, Concurrency (+ functional, compatibility, DB).</li>
<li>Severity = impact (tester); Priority = urgency (business). Misspelled logo = low sev / high pri.</li>
<li>Repository: central DB → hot spots, taxonomies, trends, risk-based planning.</li>
<li>Analysis: density (defects/KLOC), trend, RCA (5 Whys, fishbone), Pareto.</li>
<li>Prevention: early reviews, static analysis, standards, TDD, RCA feedback, RTM.</li></ul>
<p class="formula">Defect density = defects ÷ KLOC</p>`
});
