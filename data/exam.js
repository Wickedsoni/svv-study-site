/* Exam analysis data: syllabus checklist, Nov 2025 paper (tagged + solved), paper pattern,
   corrections, predicted questions. Loaded after the unit + lesson files. */
SVV.exam = {
/* ---------- syllabus checklist: exact syllabus phrases → topic ids ---------- */
syllabus:{
 1:[['Necessity of testing – case studies on "Impact of software bugs"','necessity'],['Objectives of testing','objectives'],['Basic definitions','definitions'],['Testing principles – illustrations','principles'],['Fundamental test process','process'],['The tester\'s role in a software development organization','tester-role'],['Test planning','planning-policy'],['Establishing test policy','planning-policy'],['Structured approach to testing; test factors','test-factors'],['Eleven-step software testing process','eleven-step'],['Origin of defects','defect-origin'],['Defect repository and test design','defect-repository'],['Developer/tester support of developing a defect repository','defect-repository'],['Defect examples; case studies – "Identify the defect"','defect-examples'],['Defect analysis and prevention strategies','defect-prevention'],['Project: developing ad-hoc test cases for a case study','adhoc-project']],
 2:[['Introduction to basic design strategies','design-strategies'],['White box: peer reviews, inspections, walkthrough','reviews'],['Comparative analysis','comparative'],['Static analysis tools: coding standards, code metrics, code structure (+ activity)','static-analysis'],['Coverage and control flow graphs','coverage-cfg'],['Activity: calculate complexity for a given source code','cyclomatic'],['Paths code complexity (+ activity: calculate path code complexity)','basis-path'],['Evaluating test adequacy criteria; case studies – applying the suitable white-box strategy','adequacy'],['Black box: requirements-based testing, random testing','requirements-random'],['Boundary value analysis, equivalence class partitioning (+ activity)','ecp-bva'],['Cause-effect graphing and developing decision tables','cause-effect']],
 3:[['The need for levels of testing','levels'],['Unit testing: planning','unit-testing'],['Test harness, running the tests, recording results','harness'],['Integration testing: goals, design and plan','integration'],['Performance, stress and configuration testing','system-tests'],['Security, recovery and reliability testing','security-recovery'],['Usability testing','usability'],['Regression testing','regression'],['Alpha, beta and acceptance testing','acceptance'],['Role of use cases in testing','usecase-tests'],['Compatibility testing, internationalization testing','compat-i18n'],['Testing documentation plan, recording test cases, reporting and measurement of success','documentation']],
 4:[['Choice of standards, infrastructure management','standards-infra'],['Test people management, addressing perception, taking team together','people'],['Test plan components','test-plan'],['Test plan attachments, locating test items, managing issues','attachments'],['Document uses and types, test analysis report documentation','documents'],['Analyze reports and problem tracking','tracking'],['Controlling and monitoring test progress','monitoring'],['Test metrics and measurements: role, need and types','metrics-intro'],['Project metrics with practice','project-metrics'],['Progress metrics with practice','progress-metrics'],['Productivity metrics with practice','productivity-metrics']],
 5:[['Skills and scope design','skills-scope'],['Architecture for automation','architecture'],['Requirements for a test tool','tool-requirements'],['Process model for automation','process-model'],['Selecting the test tool','tool-selection'],['Demonstration of a functional testing tool and a web testing tool','functional-web-tool'],['Demonstration of a unit testing tool','unit-tool'],['Demonstration of a test management tool','test-mgmt-tool'],['Challenges in automation; the future: software quality assurance','challenges-future']]
},

/* ---------- papers supplied ---------- */
papers:[{name:'November 2025 end-semester paper (21CSC404T, 2021 regulation)', reg:'2021', file:'21CSC404T - nov 2025.pdf'}],

pattern:{
 total:75, time:'3 hours',
 parts:[
  {part:'A', how:'20 × 1 = 20', choice:'Answer all. MCQs on an OMR sheet, collected at the 40th minute.', spread:'4 MCQs per unit (Q1–4 Unit 1, Q5–8 Unit 2, Q9–12 Unit 3, Q13–16 Unit 4, Q17–20 Unit 5)', advice:'Revise definitions, "which is NOT" lists and tool names. ~1 minute per question.'},
  {part:'B', how:'5 × 8 = 40', choice:'Answer all five. Each question has an internal choice (a) OR (b), both from the same unit.', spread:'Q21 Unit 1, Q22 Unit 2, Q23 Unit 3, Q24 Unit 4, Q25 Unit 5', advice:'All 2025 questions were scenario/case-based ("you are testing…"). Use headings, a table or diagram, and apply the theory to the scenario. ~20 minutes each.'},
  {part:'C', how:'1 × 15 = 15', choice:'Answer any ONE of two questions.', spread:'2025: Q26 defect case study (Unit 1) and Q27 CFG + cyclomatic complexity + BVA (Unit 2 content)', advice:'Pick the one you can fill with a diagram + table + calculation. Q27-type numericals are the safest full-marks choice. ~35 minutes.'}
 ],
 bloom:'Syllabus weightage for the final exam: Remember 20%, Understand 40%, Apply 40%.'
},

/* ---------- 2018-regulation papers ---------- */
dropped:[],
droppedNote:'No 2018-regulation papers were in your folder, so no PYQ had to be dropped. If you add older papers later, drop any question on: testing object-oriented systems (class/cluster testing as its own topic), website testing as a separate test type, or tools/topics not in the 2021 list on this page.',
removedContent:[
 ['"Testing OO systems" (OO unit/subsystem/system levels, state/class/sequence-diagram grey-box techniques, thread-based and use-based testing)','Was in the old Unit 3 page from the course PDF. Not in the 2021 syllabus. Removed. (OO notes that only explain how unit/integration testing treats classes are kept, because they belong to "Unit testing: planning" and "Integration testing: design".)'],
 ['"Website testing" (Patton chapter)','Not a 2021 Unit 3 item. Removed from the documentation topic.'],
 ['Ad-hoc / buddy / pair / monkey testing and defect bash','Not a Unit 3 item, but the Unit 1 project is "Developing ad-hoc test cases". Moved to a new Unit 1 topic instead of deleting.']
],

corrections:[
 ['Nov 2025 Q3 (example of a defect)','The intended answer is (C) "Program crashes when valid input is given". Strictly, a crash is the <b>failure</b> that a defect causes, and (B) "developer misunderstands requirements" is the <b>error</b>. Choose (C) in the exam because it is the only option that describes a flaw in the software\'s behaviour.'],
 ['Nov 2025 Q12 (use cases as primary source)','Best answer (C) requirements-based testing, because use cases are requirement artefacts and use-case testing is a black-box, requirements-based technique. (D) acceptance testing also uses use cases heavily, so some keys may accept D. Write C.'],
 ['Nov 2025 Q27 CO tag','The paper marks Q27 as CO3, but the content (CFG, cyclomatic complexity, independent paths, BVA) is Unit 2. It is tagged to Unit 2 here.'],
 ['Variance sign conventions (Unit 4 notes)','Desikan\'s variance (Actual − Estimate) ÷ Estimate: positive = bad. EVM SV/CV (EV − PV, EV − AC): negative = bad. The notes mix both; always state which one you use.'],
 ['Defect cost multipliers (Unit 1)','The slides use 1×/3×/6×/15×/50–100×; textbooks quote 1×/5×/10×/20–50×/100×. Neither is "wrong"; quote the slide figures and say they vary by source.'],
 ['Numerical check','Every worked number in the notes and on this site was recomputed (BVA counts, V(G), Little\'s law, availability, EVM, PERT, metrics, ROI, Pugh scores). No arithmetic errors were found in the source material.']
],

/* ---------- Nov 2025 paper, tagged and solved ---------- */
pyq:[
/* PART A */
{no:'1',part:'A',unit:1,topics:['principles'],marks:1,type:'MCQ',q:'Which of the following is NOT a principle of software testing?',o:['Testing shows presence of defects','Exhaustive testing is possible','Early testing saves time and money','Defects cluster together'],a:1,why:'Exhaustive testing is IMPOSSIBLE — that is the principle.'},
{no:'2',part:'A',unit:1,topics:['process'],marks:1,type:'MCQ',q:'In the fundamental test process, which activity comes immediately after Test Analysis and Design?',o:['Test Closure','Test Planning','Implementation and Execution','Evaluating Exit Criteria'],a:2,why:'Planning & control → Analysis & design → Implementation & execution → Exit criteria & reporting → Closure.'},
{no:'3',part:'A',unit:1,topics:['definitions','defect-examples'],marks:1,type:'MCQ',q:'Which of the following is an example of a defect in software?',o:['User enters wrong input data','Developer misunderstands requirements','Program crashes when valid input is given','Network failure during operation'],a:2,why:'It is the only option about the software itself. (Strictly the crash is the failure caused by a defect; B is the error. See corrections.)'},
{no:'4',part:'A',unit:1,topics:['defect-repository'],marks:1,type:'MCQ',q:'A Defect Repository is mainly used for:',o:['Storing test data','Tracking and analyzing defects','Designing new test cases','Compiling source code'],a:1,why:'A defect repository is the central store for tracking and analysing defects.'},
{no:'5',part:'A',unit:2,topics:['coverage-cfg','design-strategies'],marks:1,type:'MCQ',q:'Which of the following is a white box testing strategy?',o:['Boundary Value Analysis','Equivalence Class Partitioning','Control Flow Graphs','Cause-Effect Graphing'],a:2,why:'CFGs use the code structure. The other three are black box.'},
{no:'6',part:'A',unit:2,topics:['cyclomatic'],marks:1,type:'MCQ',q:'Cyclomatic Complexity is primarily used to:',o:['Measure code readability','Determine the number of independent paths in code','Identify memory leaks','Count lines of code'],a:1,why:'V(G) = number of linearly independent paths.'},
{no:'7',part:'A',unit:2,topics:['ecp-bva'],marks:1,type:'MCQ',q:'In Black Box Testing, Boundary Value Analysis (BVA) is useful because:',o:['Defects are often found at the edges of input ranges','It checks code structure thoroughly','It measures test coverage','It prevents syntax errors'],a:0,why:'Off-by-one mistakes cluster at boundaries.'},
{no:'8',part:'A',unit:2,topics:['static-analysis'],marks:1,type:'MCQ',q:'Which of the following is an example of static analysis?',o:['Executing the program with test data','Using a tool to check coding standards','Performing regression testing','Writing unit test cases'],a:1,why:'Static = no execution; a standards checker reads the code.'},
{no:'9',part:'A',unit:3,topics:['system-tests'],marks:1,type:'MCQ',q:'Which testing ensures that a software system can handle extreme workloads without crashing?',o:['Usability Testing','Stress Testing','Regression Testing','Recovery Testing'],a:1,why:'Stress testing pushes beyond normal load to find the breaking point.'},
{no:'10',part:'A',unit:3,topics:['acceptance'],marks:1,type:'MCQ',q:'In which testing phase do end users validate the software in the real environment before final release?',o:['Alpha Testing','Beta Testing','Integration Testing','Regression Testing'],a:1,why:'Beta = real users at their own sites. Alpha = at the developer\'s site.'},
{no:'11',part:'A',unit:3,topics:['security-recovery'],marks:1,type:'MCQ',q:'Which type of testing checks if a system can resume operation after unexpected failures such as power outages?',o:['Security Testing','Reliability Testing','Recovery Testing','Configuration Testing'],a:2,why:'Recovery testing forces failures and checks the system returns to a correct state.'},
{no:'12',part:'A',unit:3,topics:['usecase-tests','requirements-random'],marks:1,type:'MCQ',q:'Which testing technique uses use cases as a primary source for designing test scenarios?',o:['White Box Testing','Regression Testing','Requirements-Based Testing','Acceptance Testing'],a:2,why:'Use cases are requirements; use-case testing is requirements-based (see corrections note).'},
{no:'13',part:'A',unit:4,topics:['test-plan'],marks:1,type:'MCQ',q:'Which of the following is NOT a component of a standard test plan?',o:['Test objectives','Test approach','Test marketing strategy','Test items'],a:2,why:'Marketing strategy has nothing to do with IEEE 829 test plans.'},
{no:'14',part:'A',unit:4,topics:['metrics-intro'],marks:1,type:'MCQ',q:'The main purpose of test metrics in software testing is to:',o:['Replace the need for test documentation','Provide quantitative information to support decision-making','Reduce the number of test cases needed','Automate regression testing'],a:1,why:'Metrics turn data into information for release and control decisions.'},
{no:'15',part:'A',unit:4,topics:['progress-metrics'],marks:1,type:'MCQ',q:'Which of the following is an example of a progress metric?',o:['Defect density','Test cases executed vs. planned','Productivity (test cases per tester-hour)','Requirement coverage percentage'],a:1,why:'Executed vs planned shows how far testing has progressed.'},
{no:'16',part:'A',unit:4,topics:['standards-infra'],marks:1,type:'MCQ',q:'In test management, infrastructure management mainly deals with:',o:['Managing test cases and scripts','Managing the hardware, software, tools, and environments used for testing','Managing team conflicts and motivation','Managing issue logs and defect reports'],a:1,why:'Infrastructure = environments, tools, repositories.'},
{no:'17',part:'A',unit:5,topics:['challenges-future'],marks:1,type:'MCQ',q:'Which of the following is NOT a challenge in test automation?',o:['High initial setup cost','Script maintenance due to frequent changes','Need for skilled resources','Increased manual execution effort'],a:3,why:'Automation reduces manual execution effort; it does not increase it.'},
{no:'18',part:'A',unit:5,topics:['architecture'],marks:1,type:'MCQ',q:'In a data-driven framework, test data is primarily:',o:['Hardcoded inside the script','Stored separately in files/databases','Not required at all','Generated randomly during execution'],a:1,why:'Data-driven = same script reads many rows from external files/DB.'},
{no:'19',part:'A',unit:5,topics:['test-mgmt-tool'],marks:1,type:'MCQ',q:'Which of the following is an example of a test management tool?',o:['Selenium','JUnit','TestRail','PyTest'],a:2,why:'TestRail manages cases/runs/reports. Selenium = web automation; JUnit/PyTest = unit testing.'},
{no:'20',part:'A',unit:5,topics:['process-model'],marks:1,type:'MCQ',q:'The process model for automation begins with:',o:['Script execution','Feasibility analysis','Framework design','Tool evaluation'],a:1,why:'Phase 1 = requirement analysis / identify what is feasible to automate.'},

/* PART B */
{no:'21(a)',part:'B',unit:1,topics:['defect-examples','adhoc-project','defect-prevention'],marks:8,type:'Long (case study)',
 q:'You are testing an online banking application where users can transfer money between accounts. If a user refreshes the browser immediately after initiating a transfer, the transaction is processed twice. (a) Identify the defect. (b) Write at least 4 ad-hoc test cases you would design for this feature. (c) Suggest one prevention strategy to avoid this type of defect in the future.',
 dg:()=>D.flow([{t:'User submits transfer (POST)',f:2},{t:'Server debits ₹500',f:3},{t:'User presses Refresh',f:1},{t:'Browser re-sends same POST',f:5},{t:'Server debits ₹500 AGAIN ✗',f:5}],{cols:5,bw:140,bh:70,title:'How the duplicate transfer happens'}),
 ans:`<h4>(a) The defect (2 marks)</h4>
<p><b>Duplicate transaction (double-submission) defect.</b> Refreshing re-sends the same transfer request and the server processes it again. Type: <b>logic / concurrency (transaction-handling) defect</b>, origin in <b>design</b> — the transfer is not <i>idempotent</i> (no unique transaction token or duplicate check). Severity: <b>Critical</b> (money lost). Priority: <b>High</b>.</p>
<p><i>Draw the flow diagram above.</i></p>
<h4>(b) Ad-hoc test cases (4 marks)</h4>
<table><tr><th>TC</th><th>Scenario</th><th>Steps / input</th><th>Expected result</th></tr>
<tr><td>AH-01</td><td>Refresh after submit</td><td>Transfer ₹500; press F5 on the result page</td><td>Only one debit; message "transaction already processed"</td></tr>
<tr><td>AH-02</td><td>Double-click Transfer</td><td>Click the Transfer button twice quickly</td><td>Button disabled after first click; one debit</td></tr>
<tr><td>AH-03</td><td>Back + resubmit</td><td>After success press Back, then Submit again</td><td>Form expired / duplicate rejected</td></tr>
<tr><td>AH-04</td><td>Network drop</td><td>Disconnect just after submit, reconnect, retry</td><td>Done exactly once; correct status shown</td></tr>
<tr><td>AH-05</td><td>Two tabs</td><td>Submit the same transfer from two tabs together</td><td>Second request rejected; balance correct</td></tr></table>
<h4>(c) Prevention strategy (2 marks)</h4>
<p><b>Make the transfer idempotent:</b> every transfer form carries a unique transaction ID (token); the server rejects a second request with the same ID; use the Post/Redirect/Get pattern so a refresh only reloads the result page. Back it up with a <b>design-review checklist item</b> ("all payment actions must be idempotent") and a permanent <b>regression test</b> (AH-01) so the defect never returns.</p>`},
{no:'21(b)',part:'B',unit:1,topics:['defect-origin','reviews','defect-prevention'],marks:8,type:'Long (case study)',
 q:'A student information system fails because developers misunderstood the grading policy in requirements. • Identify the origin of the defect. • Explain how proper reviews could have prevented it.',
 dg:()=>D.flow([{t:'Requirements: grading policy misunderstood (ERROR)',f:5},{t:'Design & code built on wrong rule (DEFECT)',f:1},{t:'Wrong grades shown (FAILURE)',f:5},{t:'Review gate here would catch it',f:3}],{cols:4,bw:160,bh:80,title:'Origin of the defect and where a review stops it'}),
 ans:`<h4>Origin of the defect (3 marks)</h4>
<p>The defect originated in the <b>requirements phase</b>. The grading policy was ambiguous or not communicated clearly, so developers formed a wrong understanding (a <b>human/communication error</b>). Every later phase — design, code, tests written from the same understanding — carried the wrong rule, and the failure only appeared when real grades were shown. This matches the finding that <b>60–70% of defects originate before coding</b>, and that fixing them late costs 15× (testing) to 50–100× (production) more than fixing them in requirements (1×).</p>
<p><i>Draw the diagram above.</i></p>
<h4>How reviews could have prevented it (5 marks)</h4>
<ol>
<li><b>Requirements walkthrough:</b> the business analyst walks developers, testers and the exam cell through the grading policy; questions such as "is 89.5 an A or B?" expose gaps.</li>
<li><b>Formal inspection of the SRS</b> with a checklist (complete, unambiguous, testable, consistent); a moderator, reader and inspectors log every unclear rule before design starts.</li>
<li><b>Peer review of design and code</b> against the approved rule (e.g. reviewer checks the boundaries 49/50, 74/75, 89/90).</li>
<li><b>Test cases written during review</b> (V-model): testers derive boundary test cases from the policy and the client confirms expected grades — misunderstandings show up as disagreements.</li>
<li><b>Traceability matrix</b> linking the policy clause → design → code → test, so nothing is implemented from memory.</li></ol>
<p><b>Conclusion:</b> reviews are static testing; they remove requirement defects at the cheapest point.</p>`},
{no:'22(a)',part:'B',unit:2,topics:['ecp-bva'],marks:8,type:'Long (apply)',
 q:'A student grading system accepts marks between 0 and 100: 90–100 → A, 75–89 → B, 50–74 → C, below 50 → Fail. (a) Apply ECP and list the classes. (b) Apply BVA and design at least 6 test cases.',
 dg:()=>D.layers([['Invalid < 0','Fail 0–49','C 50–74','B 75–89','A 90–100','Invalid > 100']],{W:680,lh:56}),
 ans:`<h4>(a) Equivalence classes (4 marks)</h4>
<table><tr><th>Class</th><th>Range</th><th>Valid?</th><th>Representative</th><th>Expected</th></tr>
<tr><td>EC1</td><td>marks &lt; 0</td><td>Invalid</td><td>−10</td><td>Error</td></tr>
<tr><td>EC2</td><td>0–49</td><td>Valid</td><td>30</td><td>Fail</td></tr>
<tr><td>EC3</td><td>50–74</td><td>Valid</td><td>60</td><td>C</td></tr>
<tr><td>EC4</td><td>75–89</td><td>Valid</td><td>80</td><td>B</td></tr>
<tr><td>EC5</td><td>90–100</td><td>Valid</td><td>95</td><td>A</td></tr>
<tr><td>EC6</td><td>marks &gt; 100</td><td>Invalid</td><td>120</td><td>Error</td></tr>
<tr><td>EC7</td><td>non-numeric / blank</td><td>Invalid</td><td>"abc"</td><td>Error</td></tr></table>
<p><i>Draw the partition bar above.</i> ECP reduces 101 valid values + infinite invalid ones to 7 tests.</p>
<h4>(b) Boundary value test cases (4 marks)</h4>
<table><tr><th>TC</th><th>Marks</th><th>Boundary</th><th>Expected</th></tr>
<tr><td>1</td><td>−1</td><td>just below 0</td><td>Error</td></tr>
<tr><td>2</td><td>0</td><td>lower limit</td><td>Fail</td></tr>
<tr><td>3</td><td>49</td><td>Fail upper</td><td>Fail</td></tr>
<tr><td>4</td><td>50</td><td>C lower</td><td>C</td></tr>
<tr><td>5</td><td>74</td><td>C upper</td><td>C</td></tr>
<tr><td>6</td><td>75</td><td>B lower</td><td>B</td></tr>
<tr><td>7</td><td>89</td><td>B upper</td><td>B</td></tr>
<tr><td>8</td><td>90</td><td>A lower</td><td>A</td></tr>
<tr><td>9</td><td>100</td><td>upper limit</td><td>A</td></tr>
<tr><td>10</td><td>101</td><td>just above 100</td><td>Error</td></tr></table>
<p>Defects such as <code>marks &gt; 90</code> instead of <code>&gt;= 90</code> are caught by TC 8.</p>`},
{no:'22(b)',part:'B',unit:2,topics:['ecp-bva'],marks:8,type:'Long (apply)',
 q:'A railway booking system allows passengers to book tickets if age ≥ 5 and ≤ 90. • Apply ECP to design valid and invalid test cases. • Explain how this reduces the number of test cases while ensuring coverage.',
 dg:()=>D.numberline({lo:5,hi:90,validLabel:'VALID AGE 5–90',points:[{v:4,l:'min−1',ok:false},{v:5,l:'min',ok:true},{v:6,l:'min+1',ok:true},{v:47,l:'nominal',ok:true},{v:89,l:'max−1',ok:true},{v:90,l:'max',ok:true},{v:91,l:'max+1',ok:false}]}),
 ans:`<h4>Equivalence classes (3 marks)</h4>
<table><tr><th>Class</th><th>Condition</th><th>Type</th></tr>
<tr><td>EC1</td><td>5 ≤ age ≤ 90</td><td>Valid</td></tr>
<tr><td>EC2</td><td>age &lt; 5</td><td>Invalid (too young)</td></tr>
<tr><td>EC3</td><td>age &gt; 90</td><td>Invalid (too old)</td></tr>
<tr><td>EC4</td><td>non-numeric / blank / decimal</td><td>Invalid (wrong type)</td></tr></table>
<h4>Test cases (3 marks)</h4>
<table><tr><th>TC</th><th>Age</th><th>Class</th><th>Expected</th></tr>
<tr><td>TC1</td><td>30</td><td>EC1</td><td>Booking allowed</td></tr>
<tr><td>TC2</td><td>3</td><td>EC2</td><td>Rejected: below minimum age</td></tr>
<tr><td>TC3</td><td>95</td><td>EC3</td><td>Rejected: above maximum age</td></tr>
<tr><td>TC4</td><td>"abc" / blank</td><td>EC4</td><td>Rejected: invalid input</td></tr></table>
<p>Strengthen with BVA at the edges: 4, 5, 6, 89, 90, 91 (draw the number line above).</p>
<h4>How ECP reduces tests but keeps coverage (2 marks)</h4>
<p>Ages 0–120 alone are 121 possible values, plus endless invalid strings. ECP assumes the system treats every value in a class the same way, so <b>one representative per class</b> is enough: 121+ values → <b>4 tests</b>. Coverage is kept because every behaviour (allow, reject-low, reject-high, reject-type) is exercised at least once; adding BVA covers the edges where off-by-one defects hide.</p>`},
{no:'23(a)',part:'B',unit:3,topics:['levels','integration','system-tests','security-recovery'],marks:8,type:'Long (case study)',
 q:'An online ticket booking system must be tested. Requirements: up to 6 tickets per transaction; payment via credit card, debit card or UPI; if payment fails, restore the booking session for retry. (a) Identify two suitable levels of testing and explain why. (b) Suggest four test cases (inputs and expected results) for the payment functionality.',
 dg:()=>D.flow([{t:'Unit: seat-count & amount logic',f:2},{t:'Integration: Booking ↔ Payment gateway (card/UPI)',f:3},{t:'System: end-to-end booking + failure recovery',f:1},{t:'Acceptance: real users',f:4}],{cols:4,bw:160,bh:80,title:'Levels for the booking system (two chosen: integration + system)'}),
 ans:`<h4>(a) Two suitable levels (4 marks)</h4>
<p><b>1. Integration testing.</b> Booking talks to external payment gateways (card network, UPI) and to the session store. Most risk is at these <b>interfaces</b>: amount format (rupees vs paise), callbacks, timeouts, error codes. Integration tests check each interface with valid, invalid and failure responses.</p>
<p><b>2. System testing.</b> The requirements are end-to-end behaviours: "max 6 tickets", "three payment modes", "restore session after failure". Only the complete system can show that a failed payment actually restores the booking — this also covers <b>recovery</b> and <b>functional</b> system testing. (Load testing at system level is also useful for sale-day peaks.)</p>
<p><i>Draw the level flow above.</i></p>
<h4>(b) Payment test cases (4 marks)</h4>
<table><tr><th>TC</th><th>Input</th><th>Expected result</th></tr>
<tr><td>PAY-01</td><td>4 tickets, valid credit card, correct OTP</td><td>Payment success; booking confirmed; 4 seats marked booked; e-ticket sent</td></tr>
<tr><td>PAY-02</td><td>2 tickets, debit card with insufficient balance</td><td>"Payment failed"; booking session restored with same 2 seats held; retry option shown; no charge</td></tr>
<tr><td>PAY-03</td><td>6 tickets, valid UPI ID, user approves in UPI app</td><td>Success; exactly 6 seats booked (boundary of the 6-ticket rule)</td></tr>
<tr><td>PAY-04</td><td>3 tickets, UPI request times out (no approval in 5 min)</td><td>Payment marked failed; session restored; seats not lost; no double charge on retry</td></tr>
<tr><td>PAY-05</td><td>7 tickets selected</td><td>Blocked before payment: "max 6 tickets per transaction"</td></tr></table>`},
{no:'23(b)',part:'B',unit:3,topics:['integration','system-tests','security-recovery','usability','levels'],marks:8,type:'Long (case study)',
 q:'A university online examination system shows these issues: (1) login works alone but fails when integrated with the exam dashboard; (2) under 10,000 simultaneous students the response slows drastically; (3) when the server crashes, ongoing exams are not auto-saved and students lose answers; (4) students find the UI confusing. Identify the levels/types of testing that should be applied and justify each.',
 dg:()=>D.tree('Online exam issues → testing',[{t:'1 Login + dashboard fail',leaves:['Integration testing']},{t:'2 Slow at 10,000 users',leaves:['Performance / load','Stress testing']},{t:'3 Crash loses answers',leaves:['Recovery testing','Reliability']},{t:'4 Confusing UI',leaves:['Usability testing']}],{cw:150}),
 ans:`<p><i>Start with the tree diagram above.</i></p>
<table><tr><th>Issue</th><th>Testing to apply</th><th>Justification</th></tr>
<tr><td>1. Login works alone, fails with dashboard</td><td><b>Integration testing</b> (top-down or incremental)</td><td>Each unit passed unit tests, so the defect is in the <b>interface</b> — e.g. session token/format not passed correctly. Integration tests exercise parameters, call order and error handling between login and dashboard.</td></tr>
<tr><td>2. Slow at 10,000 concurrent logins</td><td><b>Performance (load) testing</b> + <b>stress testing</b></td><td>Load test at the expected peak (10,000 users) against a measurable target (e.g. login ≤ 2 s for 95%); stress beyond 10,000 to find the breaking point and bottlenecks (DB, thread pool). Tools: JMeter.</td></tr>
<tr><td>3. Server crash loses answers</td><td><b>Recovery testing</b> (+ reliability)</td><td>Deliberately crash/restart the server mid-exam and check answers are check-pointed (auto-save), the session resumes, and no answers are lost or duplicated. Define RTO/RPO, e.g. RPO ≤ 30 s of answers.</td></tr>
<tr><td>4. Confusing UI</td><td><b>Usability testing</b></td><td>Observe 5–8 students doing tasks (start exam, navigate, flag, submit); measure completion rate, time, errors; check Patton's traits — intuitive, consistent, comfortable.</td></tr></table>
<p><b>After fixes:</b> run <b>regression testing</b>, then <b>acceptance testing</b> (mock exam with a department) before go-live.</p>`},
{no:'24(a)',part:'B',unit:4,topics:['test-plan','monitoring','progress-metrics'],marks:8,type:'Long (apply)',
 q:'A software company is testing an online banking application. As test manager, explain how you would design a test plan including at least five key components. Also describe two test metrics you would use to monitor and control the progress of testing.',
 dg:()=>D.hub('Test plan: online banking',['Scope & test items','Approach','Pass/fail & exit criteria','Suspension / resumption','Environment','Roles & schedule','Risks & contingencies','Deliverables & approvals'],{bw:140}),
 ans:`<h4>Test plan components (5 marks)</h4>
<p><i>Draw the hub diagram above.</i></p>
<ol>
<li><b>Identifier &amp; scope / test items:</b> TP-BANK-2.0. In scope: login, fund transfer, bill payment, statements. Out of scope: third-party credit-score module (tested by vendor).</li>
<li><b>Approach:</b> unit + integration (core banking APIs) + system (functional, security, performance) + UAT; ECP/BVA for amounts; automation for regression.</li>
<li><b>Pass/fail and exit criteria:</b> 100% critical cases pass, ≥ 95% overall pass, zero open Sev-1/Sev-2 defects, 100% requirement coverage.</li>
<li><b>Suspension &amp; resumption:</b> suspend if the build fails smoke tests or the environment is down &gt; 4 h; resume on a stable build.</li>
<li><b>Environment:</b> staging servers cloned from production, masked customer data, Android/iOS devices, payment-gateway simulator.</li>
<li><b>Responsibilities, staffing &amp; schedule:</b> test lead, 4 testers, 1 automation engineer; 6 weeks with milestones.</li>
<li><b>Risks &amp; contingencies:</b> late builds → cut low-risk scope; security gaps → external penetration test.</li>
<li><b>Deliverables &amp; approvals:</b> test cases, logs, defect reports, summary report; signed by test manager, PM, bank representative.</li></ol>
<h4>Two metrics to monitor and control (3 marks)</h4>
<p><b>1. Test execution progress</b> = executed ÷ planned × 100 (and pass % = passed ÷ executed × 100). Example: week 3, 270 of 300 planned → 90%. If below plan → <i>control:</i> add testers, automate repeats, re-prioritise by risk.</p>
<p><b>2. Defect trend (find rate, fix rate, outstanding defects)</b>. Plot weekly found vs fixed; outstanding = cumulative found − cumulative fixed. Release when found is falling, fixed ≥ found and outstanding → 0 ("jaws close"). If outstanding keeps rising → <i>control:</i> triage, escalate blockers, delay exit.</p>`},
{no:'24(b)',part:'B',unit:4,topics:['standards-infra','people','documents','monitoring','productivity-metrics'],marks:8,type:'Long (case study)',
 q:'An e-commerce website faces: (1) test environments (servers, browsers, databases) not ready on time; (2) developers feel testers only raise issues without suggesting solutions — a perception gap; (3) management asks for a clear report of progress, defect status and testing productivity; (4) the client insists testing follow international standards for documentation and reporting. Identify the test management activities that address each challenge and justify with examples.',
 dg:()=>D.tree('Challenges → test management activity',[{t:'Environments late',leaves:['Infrastructure management']},{t:'Perception gap',leaves:['Addressing perception','Taking team together']},{t:'Clear report needed',leaves:['Test analysis report','Progress & productivity metrics']},{t:'International standards',leaves:['Choice of standards','IEEE 829 / ISO 29119']}],{cw:150}),
 ans:`<p><i>Draw the tree above, then explain each.</i></p>
<h4>1. Environments not ready → Infrastructure management (2 marks)</h4>
<p>Plan the test environment in the test plan with an owner and dates; keep an environment booking calendar; use VMs/containers/cloud browsers (BrowserStack) to spin up configurations quickly; make "environment smoke-tested" an <b>entry criterion</b>. Example: staging DB + Chrome/Firefox/Edge grid ready by day 5, smoke-tested day 6.</p>
<h4>2. Perception gap → Addressing perception &amp; taking the team together (2 marks)</h4>
<p>Report defects objectively with evidence, likely cause and a suggested fix; involve testers in requirement/design reviews (shift-left); joint defect triage; shared release goal and sync points; use data, not blame. Example: tester attaches logs and the failing API response, and pairs with the developer to reproduce.</p>
<h4>3. Clear reports → Test analysis/summary report + metrics (2 marks)</h4>
<p>Weekly status and a final <b>test summary report</b> (IEEE 829 sections: summary, variances, coverage, results, evaluation, recommendation). Include <b>progress metrics</b> (executed vs planned, pass %, defects found/fixed/open by severity) and <b>productivity metrics</b> (test cases executed per 100 h, defects per 100 h). Example: "408/420 executed, 91% pass, 9 open (1 high), 32.5 defects per 100 h".</p>
<h4>4. International standards → Choice of standards (2 marks)</h4>
<p>Adopt <b>IEEE 829 / ISO/IEC/IEEE 29119-3</b> templates for plan, case spec, incident report and summary report; align internal naming, documentation and reporting standards with them; tailor and record any omission. Example: every defect report follows the incident-report template.</p>`},
{no:'25(a)',part:'B',unit:5,topics:['tool-selection','tool-requirements','architecture','skills-scope'],marks:8,type:'Long (case study)',
 q:'A flight booking web application needs frequent regression testing because fares, discounts and payment methods change often. As test lead, explain five factors you would consider while selecting an automation tool. Suggest one suitable framework type (data-driven, keyword-driven, hybrid) and justify your choice.',
 dg:()=>D.hub('Tool selection factors',['Technology support (web, cross-browser)','Ease of scripting & maintenance','CI/CD & Jira integration','Data-driven support & reporting','Cost / licence','Support & community'],{bw:150}),
 ans:`<h4>Five factors (5 marks)</h4>
<p><i>Draw the hub above.</i></p>
<ol>
<li><b>Technology support:</b> must automate modern web UIs on Chrome, Firefox, Edge, Safari (cross-browser) and ideally APIs. E.g. Selenium/Playwright.</li>
<li><b>Ease of scripting and maintenance:</b> fares and offers change often, so scripts must be easy to update — page objects, auto-waits, readable code.</li>
<li><b>Integration:</b> runs in CI/CD (Jenkins/GitHub Actions) on every build; links failures to Jira/TestRail.</li>
<li><b>Data-driven support and reporting:</b> reads fare/discount/payment combinations from CSV/Excel; clear HTML reports for managers.</li>
<li><b>Cost and licensing:</b> open source (Selenium, Playwright) vs commercial (UFT, Tosca); total cost incl. training.</li>
<li><i>(Extra)</i> <b>Vendor/community support and team skills:</b> large community, language the team knows.</li></ol>
<p>Compare candidates with a <b>weighted Pugh matrix</b> and run a short pilot.</p>
<h4>Framework choice (3 marks)</h4>
<p><b>Hybrid (data-driven + keyword-driven)</b>, with data-driven as the core. Justification: the <b>flows</b> (search → select flight → apply discount → pay) are stable, but the <b>data</b> (routes, fares, discount codes, card/UPI/net-banking) changes constantly. Keeping data in external files means new fares need only new rows, not new scripts; keywords (Search, ApplyDiscount, Pay) let non-programmers build new scenarios. A pure data-driven framework is also an acceptable answer if justified the same way.</p>`},
{no:'25(b)',part:'B',unit:5,topics:['functional-web-tool','unit-tool','test-mgmt-tool','challenges-future','architecture'],marks:8,type:'Long (case study)',
 q:'A bank is launching a mobile banking app and wants automation. Challenges: (1) login works but breaks whenever the UI design changes; (2) regression testing of fund transfers takes too long manually; (3) performance slows during peak hours (10,000 users); (4) management wants clear reports of test execution and defect tracking. Identify which automation tools/strategies (functional, web/mobile, unit, test management, performance) apply to each, and justify.',
 dg:()=>D.tree('Mobile banking automation',[{t:'UI changes break login',leaves:['Appium / Espresso','Page Object Model','Stable test IDs']},{t:'Slow manual regression',leaves:['Automated regression in CI','Data-driven + JUnit unit tests']},{t:'Slow at 10,000 users',leaves:['JMeter load / stress']},{t:'Reports needed',leaves:['TestRail / Zephyr + Jira']}],{cw:150}),
 ans:`<p><i>Draw the tree above.</i></p>
<table><tr><th>Challenge</th><th>Tool / strategy</th><th>Justification</th></tr>
<tr><td>1. Login breaks on UI changes</td><td><b>Mobile functional tool</b> (Appium, or Espresso for Android) with the <b>Page Object Model</b> and stable resource IDs / accessibility IDs</td><td>Locators live in one page/robot class, so a redesign means one change, not every script. Explicit waits avoid flaky failures.</td></tr>
<tr><td>2. Fund-transfer regression too slow</td><td><b>Automated regression suite</b> (functional, data-driven) run in CI on every build, plus <b>unit tests</b> (JUnit/MockK) for transfer rules</td><td>Regression is repetitive and stable — the best automation candidate. Data rows cover amounts (BVA), accounts and modes. Unit tests give fast feedback.</td></tr>
<tr><td>3. Slow at 10,000 users</td><td><b>Performance tool</b> — Apache JMeter (load, stress, spike)</td><td>Simulates 10,000 virtual users at protocol level, measures response time percentiles, throughput, error rate; finds the bottleneck.</td></tr>
<tr><td>4. Reports for management</td><td><b>Test management tool</b> — TestRail/Zephyr integrated with <b>Jira</b></td><td>Test runs, pass/fail/blocked status, automated results pushed via API, defects linked to cases, real-time dashboards and exportable summary reports.</td></tr></table>
<p><b>Conclusion:</b> combine the tools in one CI pipeline following the test pyramid (many unit, some API, few UI tests).</p>`},

/* PART C */
{no:'26',part:'C',unit:1,topics:['defect-examples','defect-repository','defect-prevention','acceptance'],marks:15,type:'Long (case study, 15 marks)',
 q:'A food delivery app is in User Acceptance Testing. Issues: orders sometimes get placed with zero items; the delivery address field accepts special characters like @@@###; when internet is disconnected after payment, money is deducted but the order is not logged; the "Apply Coupon" button accepts expired coupons without validation. (a) For each issue identify the defect type. (b) Prepare a mini defect-repository entry for any two defects (Defect ID, Description, Severity, Steps to Reproduce, Expected Result, Actual Result). (c) Suggest 3 defect prevention strategies for this project.',
 dg:()=>D.flow([{t:'Identify (UAT finds issue)',f:1},{t:'Classify type & severity',f:2},{t:'Log in defect repository',f:3},{t:'Fix + retest + regression',f:4},{t:'Analyse root cause → prevent',f:6}],{cols:5,bw:140,bh:70,title:'Identify → Analyze → Prevent → Test'}),
 ans:`<p><i>Draw the flow above (and the defect life cycle if time permits).</i></p>
<h4>(a) Defect types (4 marks)</h4>
<table><tr><th>#</th><th>Issue</th><th>Defect type</th><th>Severity</th></tr>
<tr><td>1</td><td>Order placed with zero items</td><td><b>Validation / logic (business-rule) defect</b> — missing "cart must have ≥ 1 item" check (boundary: 0)</td><td>High</td></tr>
<tr><td>2</td><td>Address accepts @@@###</td><td><b>Input-validation defect</b> (data defect; could also become a security risk if unsanitised)</td><td>Medium</td></tr>
<tr><td>3</td><td>Money deducted, order not logged after disconnect</td><td><b>Transaction-handling / recovery defect</b> (data-integrity, error-handling; no rollback or reconciliation)</td><td>Critical</td></tr>
<tr><td>4</td><td>Expired coupon accepted</td><td><b>Logic / business-rule validation defect</b> (expiry date not checked)</td><td>High</td></tr></table>
<h4>(b) Defect repository entries (6 marks)</h4>
<table><tr><th>Field</th><th>DEF-FD-031</th><th>DEF-FD-032</th></tr>
<tr><td>Title</td><td>Payment deducted but order not created after network loss</td><td>Expired coupon applied successfully</td></tr>
<tr><td>Module / build</td><td>Checkout-Payment / v1.4.0 (build 212)</td><td>Cart-Coupons / v1.4.0 (build 212)</td></tr>
<tr><td>Environment</td><td>Android 14, Pixel 7, UAT server</td><td>Android 14, Pixel 7, UAT server</td></tr>
<tr><td>Description</td><td>If connectivity drops right after a successful UPI payment, the amount is debited but no order exists in the app or admin panel.</td><td>Coupon SAVE50 (expired 31-Oct-2025) is accepted and the discount applied.</td></tr>
<tr><td>Steps to reproduce</td><td>1 Add 2 items 2 Pay ₹450 via UPI 3 Turn on airplane mode immediately after the UPI app confirms 4 Reopen app after 1 min</td><td>1 Add items worth ₹500 2 Enter SAVE50 3 Tap Apply Coupon</td></tr>
<tr><td>Expected</td><td>Order created once payment succeeds (server-side), OR payment auto-refunded; user sees the order status</td><td>"Coupon expired" message; no discount</td></tr>
<tr><td>Actual</td><td>₹450 debited; no order; no refund</td><td>₹50 discount applied; order total ₹450</td></tr>
<tr><td>Severity / Priority</td><td>Critical / P1</td><td>High / P1 (revenue loss)</td></tr>
<tr><td>Status / assignee</td><td>New → Assigned to payments dev</td><td>New → Assigned to cart dev</td></tr>
<tr><td>Root cause (after analysis)</td><td>Order created only by client after callback; no server webhook/reconciliation</td><td>Validation checks code exists but not the expiry date</td></tr></table>
<h4>(c) Three prevention strategies (5 marks)</h4>
<ol><li><b>Requirement and design reviews with explicit validation rules:</b> every input (cart size ≥ 1, address pattern, coupon validity) gets a written rule reviewed by testers before coding; payment design reviewed for idempotency and server-side order creation.</li>
<li><b>Systematic black-box test design + automated regression:</b> ECP/BVA for cart quantity (0, 1, max), address field (valid/invalid characters) and coupon dates (expiry −1, expiry, expiry +1); recovery tests for network loss during payment; add each UAT defect to the automated regression suite.</li>
<li><b>Static analysis, code review checklists and root-cause analysis:</b> lint/detekt rules and review checklist items ("all server inputs validated", "every payment has rollback/reconciliation"); record root cause in the defect repository and review trends each sprint so the same class of defect is not repeated.</li></ol>`},
{no:'27',part:'C',unit:2,topics:['coverage-cfg','cyclomatic','basis-path','ecp-bva'],marks:15,type:'Long (numerical, 15 marks)',
 q:'You are testing an ATM cash withdrawal module. Requirements: (1) valid 4-digit PIN (1000–9999); (2) amount must be a multiple of 100; (3) maximum withdrawal per transaction = ₹20,000; (4) if balance < withdrawal amount → transaction declined. (a) Construct a Control Flow Graph for the withdrawal logic. (b) Calculate the cyclomatic complexity. (c) Identify at least 5 independent paths. (d) Apply BVA for the withdrawal amount.',
 dg:()=>D.graph({w:720,h:560,label:'CFG of ATM withdrawal',nodes:[
   {id:'1',x:250,y:34},{id:'2',x:250,y:104,f:6},{id:'3',x:80,y:104,f:5},{id:'4',x:250,y:174},{id:'5',x:250,y:244,f:6},{id:'6',x:430,y:244,f:5},{id:'7',x:250,y:314,f:6},{id:'8',x:80,y:314,f:5},{id:'9',x:250,y:384,f:6},{id:'10',x:430,y:384,f:5},{id:'11',x:250,y:454,f:3},{id:'12',x:250,y:526,f:2}],
  edges:[['1','2'],['2','3','F'],['2','4','T',{lx:12,ly:0}],['4','5'],['5','6','F'],['5','7','T',{lx:12,ly:0}],['7','8','F'],['7','9','T',{lx:12,ly:0}],['9','10','F'],['9','11','T',{lx:12,ly:0}],['11','12'],['3','12','',{bend:-60}],['8','12','',{bend:-30}],['6','12','',{bend:40}],['10','12','',{bend:20}]],
  notes:[{x:500,y:30,t:'1 Read PIN',anchor:'start'},{x:500,y:58,t:'2 1000 ≤ PIN ≤ 9999 ?',anchor:'start'},{x:500,y:86,t:'3 Reject: invalid PIN',anchor:'start'},{x:500,y:114,t:'4 Read amount',anchor:'start'},{x:500,y:142,t:'5 amount % 100 == 0 ?',anchor:'start'},{x:500,y:170,t:'6 Reject: not multiple of 100',anchor:'start'},{x:500,y:198,t:'7 amount ≤ 20,000 ?',anchor:'start'},{x:500,y:226,t:'8 Reject: limit exceeded',anchor:'start'},{x:500,y:254,t:'9 balance ≥ amount ?',anchor:'start'},{x:500,y:282,t:'10 Decline: insufficient',anchor:'start'},{x:500,y:310,t:'11 Dispense, update balance',anchor:'start'},{x:500,y:338,t:'12 End',anchor:'start'},{x:560,y:420,t:'Decision nodes (yellow): 2, 5, 7, 9',max:30,color:'var(--accent)',bold:true}]}),
 ans:`<h4>Pseudocode used (write this first)</h4>
<pre><code>1  read PIN
2  if (PIN &lt; 1000 || PIN &gt; 9999)      → 3  print "Invalid PIN"; goto 12
4  read amount
5  if (amount % 100 != 0)             → 6  print "Multiples of 100 only"; goto 12
7  if (amount &gt; 20000)                → 8  print "Limit ₹20,000"; goto 12
9  if (balance &lt; amount)              → 10 print "Insufficient balance"; goto 12
11 dispense(amount); balance -= amount
12 end</code></pre>
<h4>(a) Control flow graph (4 marks)</h4>
<p><i>Draw the CFG above: 12 numbered nodes, decision nodes 2, 5, 7, 9 each with a T and an F edge.</i></p>
<p>Edges (15): 1→2, 2→3, 2→4, 3→12, 4→5, 5→6, 5→7, 6→12, 7→8, 7→9, 8→12, 9→10, 9→11, 10→12, 11→12.</p>
<h4>(b) Cyclomatic complexity (3 marks)</h4>
<table><tr><th>Method</th><th>Working</th><th>V(G)</th></tr>
<tr><td>E − N + 2P</td><td>15 − 12 + 2(1)</td><td><b>5</b></td></tr>
<tr><td>π + 1</td><td>4 decisions (2, 5, 7, 9) + 1</td><td><b>5</b></td></tr>
<tr><td>Regions</td><td>4 enclosed + 1 outer</td><td><b>5</b></td></tr></table>
<p>All three agree → V(G) = 5 → at least 5 test cases; low risk (1–10).</p>
<p><small>Note: if the PIN check is written as two separate decisions (PIN ≥ 1000, PIN ≤ 9999), or a 4-digit check plus a range check, π = 5 and V(G) = 6. Either is accepted if your CFG and counts match.</small></p>
<h4>(c) Independent paths (4 marks)</h4>
<table><tr><th>Path</th><th>Nodes</th><th>Test input</th><th>Expected</th></tr>
<tr><td>P1</td><td>1-2-3-12</td><td>PIN 999</td><td>Invalid PIN</td></tr>
<tr><td>P2</td><td>1-2-4-5-6-12</td><td>PIN 4321, amount 150</td><td>Multiples of 100 only</td></tr>
<tr><td>P3</td><td>1-2-4-5-7-8-12</td><td>PIN 4321, amount 25,000</td><td>Limit exceeded</td></tr>
<tr><td>P4</td><td>1-2-4-5-7-9-10-12</td><td>PIN 4321, amount 6,000, balance 5,000</td><td>Declined: insufficient</td></tr>
<tr><td>P5</td><td>1-2-4-5-7-9-11-12</td><td>PIN 4321, amount 5,000, balance 10,000</td><td>Cash dispensed; balance 5,000</td></tr></table>
<p>Each path adds at least one new edge, so the set is a basis set.</p>
<h4>(d) Boundary value analysis for amount (4 marks)</h4>
<p>Valid amounts: multiples of 100 from <b>100</b> to <b>20,000</b> (0 is a multiple of 100 but is not a real withdrawal). Step size = 100, so "just inside/outside" means ±100 for the range and ±1 for the multiple rule.</p>
<table><tr><th>TC</th><th>Amount (balance ₹50,000)</th><th>Boundary</th><th>Expected</th></tr>
<tr><td>B1</td><td>0</td><td>min − 100</td><td>Should be rejected. <b>Note:</b> the pseudocode above would dispense ₹0, because 0 is a multiple of 100. BVA has found a missing "amount ≥ 100" check. Mention this; examiners reward it.</td></tr>
<tr><td>B2</td><td>100</td><td>min</td><td>Dispensed</td></tr>
<tr><td>B3</td><td>200</td><td>min + 100</td><td>Dispensed</td></tr>
<tr><td>B4</td><td>10,000</td><td>nominal</td><td>Dispensed</td></tr>
<tr><td>B5</td><td>19,900</td><td>max − 100</td><td>Dispensed</td></tr>
<tr><td>B6</td><td>20,000</td><td>max</td><td>Dispensed</td></tr>
<tr><td>B7</td><td>20,100</td><td>max + 100</td><td>Rejected: limit</td></tr>
<tr><td>B8</td><td>99 / 101</td><td>multiple rule ±1</td><td>Rejected: not multiple of 100</td></tr>
<tr><td>B9</td><td>amount = balance (e.g. 5,000 with ₹5,000)</td><td>balance edge</td><td>Dispensed; balance 0</td></tr>
<tr><td>B10</td><td>balance + 100 (5,100 with ₹5,000)</td><td>balance edge + 1 step</td><td>Declined</td></tr></table>`}
],

/* ---------- predicted questions (frequency + syllabus weight + "Activity" items) ---------- */
predicted:{
 1:[['B','8','Case study: identify the defect, its type and origin, and suggest prevention (banking/e-commerce scenario).','Q21a, Q21b and Q26 were all this pattern.','defect-examples'],
    ['C','15','Defect case study: classify defects, write repository entries, give prevention strategies.','Q26 (2025). Very likely again.','defect-repository'],
    ['B','8','Write ad-hoc test cases for a given feature and explain ad-hoc testing.','Syllabus project + Q21a(b).','adhoc-project'],
    ['B','8','Explain the seven testing principles with illustrations.','Q1 (2025) + "principles – illustrations" in syllabus.','principles'],
    ['B','8','Explain the fundamental test process / eleven-step process.','Q2 (2025); eleven-step not yet asked.','eleven-step'],
    ['B','8','Origin of defects and the cost of fixing them; role of reviews.','Q21b (2025).','defect-origin'],
    ['B','8','What are test factors? Explain the structured approach to testing.','Syllabus item not yet asked.','test-factors'],
    ['A','1','Error vs defect vs failure; verification vs validation; severity vs priority.','Q3 (2025).','definitions']],
 2:[['C','15','Draw CFG, compute cyclomatic complexity (two formulas), list independent paths, derive tests.','Q27 (2025) + syllabus "Activity: calculate complexity".','cyclomatic'],
    ['B','8','Apply ECP and BVA to a given input specification and design test cases.','Q22a, Q22b, Q27d (2025) — most repeated skill.','ecp-bva'],
    ['B','8','Cause-effect graph + decision table for a given rule (loan/discount).','Syllabus activity; not asked in 2025 → strong prediction.','cause-effect'],
    ['B','8','Compare peer review, walkthrough and inspection; explain the inspection process and roles.','Syllabus white-box item; Q21b links to reviews.','reviews'],
    ['B','8','Static analysis: coding standards, code metrics, code structure — analyse a code snippet.','Q8 (2025) + syllabus activity.','static-analysis'],
    ['B','8','Statement vs branch vs condition coverage with an example.','Q5 (2025).','coverage-cfg'],
    ['A','1','White box vs black box technique identification; BVA count 4n + 1.','Q5, Q7 (2025).','design-strategies']],
 3:[['B','8','Map given issues of a system to levels/types of testing and justify.','Q23b (2025).','levels'],
    ['B','8','Integration testing: top-down vs bottom-up with stubs/drivers; integration test plan.','Q23b(1) + syllabus "goals, design and plan".','integration'],
    ['B','8','Performance vs load vs stress testing; Little\'s law numerical.','Q9, Q23b(2).','system-tests'],
    ['B','8','Security, recovery and reliability testing; availability numerical.','Q11, Q23b(3).','security-recovery'],
    ['B','8','Alpha vs beta vs acceptance testing.','Q10 + Q26 (UAT).','acceptance'],
    ['B','8','Derive test cases from a use case (ATM / booking).','Q12; syllabus "role of use cases".','usecase-tests'],
    ['B','8','Unit test planning and test harness (drivers and stubs).','Syllabus; not asked in 2025.','harness'],
    ['B','8','Compatibility and internationalization testing.','Syllabus; not asked in 2025.','compat-i18n']],
 4:[['B','8','Design a test plan with its components for a given system; metrics to monitor progress.','Q13, Q24a (2025).','test-plan'],
    ['B','8','Map test-management challenges to activities (infrastructure, perception, reports, standards).','Q24b (2025).','standards-infra'],
    ['B','8','Progress metrics numerical: defect trend table, outstanding defects, execution and pass %.','Q15 + syllabus "with practice".','progress-metrics'],
    ['B','8','Project metrics numerical: effort variance, schedule variance, effort distribution.','Syllabus "with practice"; not asked in 2025.','project-metrics'],
    ['B','8','Productivity metrics numerical: defects per 100 hours, test cases per 100 hours.','Syllabus "with practice"; Q24b mentions productivity.','productivity-metrics'],
    ['B','8','Role, need and types of test metrics.','Q14 (2025).','metrics-intro'],
    ['B','8','Controlling and monitoring test progress; test summary report contents.','Q24a, Q24b.','monitoring']],
 5:[['B','8','Factors for selecting an automation tool + choose a framework type and justify.','Q25a (2025).','tool-selection'],
    ['B','8','Map automation challenges to tools/strategies (functional, unit, performance, test management).','Q25b (2025).','challenges-future'],
    ['B','8','Explain framework types (data-driven, keyword-driven, hybrid) and the generic automation architecture.','Q18 + Q25a.','architecture'],
    ['B','8','Process model for automation (phases) with ROI/break-even.','Q20 (2025).','process-model'],
    ['B','8','Demonstrate Selenium (functional/web testing tool) with a script.','Syllabus demonstration.','functional-web-tool'],
    ['B','8','Challenges in automation and the future of SQA.','Q17 (2025).','challenges-future'],
    ['A','1','Identify tool categories: Selenium, JUnit, PyTest, TestRail, JMeter.','Q19 (2025).','test-mgmt-tool']]
}
};
