/* Unit 1 — 9-part lessons. imp = importance (H/M/L) from the Nov 2025 paper + syllabus weight. */

/* New topic: the syllabus project "Developing ad-hoc test cases for a case study".
   (Ad-hoc material moved here from the old Unit 3 page; OO-testing content dropped as out of syllabus.) */
SVV.addTopic(1, {
 id:'adhoc-project', title:'Project: Developing Ad-hoc Test Cases for a Case Study',
 sum:'What ad-hoc testing is, its forms (buddy, pair, monkey, defect bash) and how to write ad-hoc test cases for a real app.',
 body:`
<h3>Ad-hoc testing</h3>
<p>Testing performed <b>without formal planning or documentation</b>, usually after formal testing. It relies on the tester's <b>intuition, experience and knowledge of the system</b>. It is the least formal kind of testing and is useful when time is short.</p>
<ul><li><b>Buddy testing</b> — one developer + one tester work together on the same module (usually after unit testing).</li>
<li><b>Pair testing</b> — two testers on the same module; one executes, the other records notes.</li>
<li><b>Monkey testing</b> — random inputs without test cases, to try to break the system.</li>
<li><b>Defect bash (bug bash)</b> — people from different roles test the product <b>together at the same time</b> without written test cases. Finds functional defects and non-functional ones (memory leaks, long turnaround, high resource use).</li></ul>
<p>Make it effective by: preparation, a rough idea of what to try, divide and rule, targeting critical functions, using tools, and <b>documenting what you find</b>.</p>
<h3>Case study — online banking fund transfer (Nov 2025 Q21a)</h3>
<p>Observed: if the user refreshes the browser right after a transfer, the transaction is processed <b>twice</b>.</p>
<table><tr><th>TC</th><th>Ad-hoc idea</th><th>Action</th><th>Expected</th></tr>
<tr><td>AH-01</td><td>Refresh after submit</td><td>Transfer ₹500, press F5 on the result page</td><td>Only one debit; "already processed" message</td></tr>
<tr><td>AH-02</td><td>Double click</td><td>Click "Transfer" twice quickly</td><td>Button disabled after first click; one debit</td></tr>
<tr><td>AH-03</td><td>Back and resubmit</td><td>Press Back after success, submit again</td><td>Form expired or duplicate blocked</td></tr>
<tr><td>AH-04</td><td>Network drop</td><td>Turn off Wi-Fi just after submit, reconnect</td><td>Transfer done once or not at all; status shown</td></tr>
<tr><td>AH-05</td><td>Two tabs</td><td>Same transfer from two tabs at once</td><td>Second one rejected</td></tr>
<tr><td>AH-06</td><td>Odd amounts</td><td>₹0, ₹-100, ₹0.001, very large amount</td><td>Clear validation errors, nothing debited</td></tr></table>
<p>The full ATM ad-hoc table is on the previous topic (Defect Analysis &amp; Prevention).</p>`,
 mn:[{hook:'Ad-hoc forms: "BPM-D" — Buddy, Pair, Monkey, Defect bash', text:'Fast and unplanned, like a song\'s BPM.'}],
 dg:{svg:D.flow(['Explore the app (no script)','Think like a user + attacker','Try normal, invalid, empty, boundary, repeated actions','Note what breaks','Write it up as test cases + defect reports'],{cols:5,bw:150,bh:78}),cap:'How an ad-hoc session turns into documented test cases'},
 qs:[
  {q:'What is ad-hoc testing? Explain buddy, pair and monkey testing.', m:'Short', a:`<p>Unplanned, undocumented testing (usually after formal testing) that relies on tester intuition and system knowledge. <b>Buddy:</b> a developer and a tester test one module together. <b>Pair:</b> two testers, one executes, one records. <b>Monkey:</b> random inputs to try to break the system.</p>`},
  {q:'What is a defect bash? What defects does it find?', m:'Short', a:`<p>An ad-hoc session where people in many roles (developers, testers, sales, support) test the product together at the same time, without written cases. It finds functional defects and non-functional ones seen while monitoring resources: memory leaks, slow responses, missed requests, high CPU/memory use.</p>`}
 ]
}, 'defect-prevention');

SVV.units.find(u=>u.n===1).quiz.push(
 {q:'One tester executes while another records notes on the same module:',o:['Pair testing','Buddy testing','Monkey testing','Beta testing'],a:0,why:'Pair = two testers. Buddy = developer + tester.'},
 {q:'A defect bash is best described as:',o:['Many roles testing together at the same time without scripts','A formal inspection meeting','Automated regression run','Unit testing by developers'],a:0,why:'Bug bash = everyone tests together, unscripted.'}
);
SVV.units.find(u=>u.n===1).flashcards.push(
 ['Ad-hoc testing forms','Buddy (dev + tester), Pair (2 testers), Monkey (random), Defect bash (everyone at once).'],
 ['Defect bash','Many roles test together at the same time, no written cases; functional + non-functional defects.']
);

SVV.lessons(1, {
/* ------------------------------------------------------------ */
necessity:{ imp:'M', why:'Not in the Nov 2025 paper, but a classic 8-mark "explain with case studies" question.',
 simple:'Software is written by people, and people make mistakes. Testing finds those mistakes <b>before</b> real users, money or lives depend on the software.',
 analogy:'Before you push an Android app to the Play Store you run it on a few phones. If you skip that and the app crashes on Android 14, you get 1-star reviews and a hot-fix weekend. Ariane 5 is the same story with a rocket instead of an app.',
 keys:['Software is <b>complex</b> — millions of paths, nobody can trace them all in their head.','<b>Cost escalation</b> — a bug found in requirements costs about 1×; in production it can cost 100× or more.','<b>Trust</b> — users and regulators need evidence, not the developer\'s confidence.','<b>Ariane 5 (1996)</b> — 64-bit float put into a 16-bit integer → overflow → rocket destroyed (~$370 M). Reused code not re-tested.','<b>Therac-25</b> — race condition gave patients ~100× radiation dose; deaths. Timing must be tested.','<b>Knight Capital (2012)</b> — old code left active in production → $440 M loss in 45 minutes. Deployment must be tested.','<b>Mars Climate Orbiter</b> — metric vs imperial units between two teams → lost. Test interfaces.','<b>Y2K</b> — 2-digit years; billions spent fixing before 2000. Test future conditions.'],
 mn:'"<b>CCT</b>" — Complexity, Cost, Trust. Case studies: "<b>A Twisted Knight Missed Y2K</b>" → Ariane, Therac, Knight, Mars, Y2K.',
 two:'Testing is necessary because humans make errors, software is too complex to check by eye, and defects cost far more the later they are found. Example: Ariane 5 exploded because a reused conversion routine overflowed; it was never re-tested for the new rocket.',
 long:[['Introduction','Define testing; say software controls money, health, safety.'],['Why testing is needed','Complexity, cost escalation (1× → 100×), trust/evidence, legal compliance.'],['Diagram','Draw the cost-escalation curve (phase on x-axis, cost on y-axis).'],['Case studies (3–4)','Table: case, what went wrong, cost, lesson — Ariane 5, Therac-25, Knight Capital, Mars Orbiter.'],['Conclusion','Testing is risk management, not a checkbox.']],
 mistakes:[['Saying "testing proves there are no bugs"','Testing reduces risk; it can only show bugs are present.'],['Mixing up the case studies','Ariane = number overflow; Mars = units; Therac = race condition; Knight = deployment.']],
 check:[['Which case study was caused by a unit mismatch?','Mars Climate Orbiter (metric vs imperial).'],['Name the three forces that make testing necessary.','Complexity, cost escalation, trust.'],['What was the lesson from Ariane 5?','Reused code must be re-tested in its new environment.']]
},
/* ------------------------------------------------------------ */
objectives:{ imp:'L', why:'No PYQ; usually a 2-mark or part of a bigger answer.',
 simple:'The goals of testing: find defects early, build confidence, give managers information to decide on release, and prevent defects from being written at all.',
 analogy:'A car\'s crash test does not only find broken parts; it tells the company "is this safe to sell?" Testing an app does the same: it gives a release/no-release answer with evidence.',
 keys:['<b>Find defects</b> before the customer does.','<b>Build confidence</b> in quality (not prove zero defects).','<b>Give information</b> for decisions — "ready to release?"','<b>Prevent defects</b> by reviewing requirements and design early.','<b>Verify</b> — built the product right? <b>Validate</b> — built the right product?','<b>Compliance</b> with laws, contracts and standards.','Slide summary: Defect detection · Defect prevention · Verification · Validation · Risk reduction · Quality assurance.'],
 mn:'"<b>Delhi Police Verify Visas, Reduce Queues</b>" → Detection, Prevention, Verification, Validation, Risk reduction, Quality assurance.',
 two:'The objectives of testing are to find defects, prevent defects through early reviews, verify the software against its specification, validate it against user needs, reduce risk and give stakeholders information for the release decision.',
 long:[['Definition','Testing = evaluating software to find defects and check requirements.'],['Objectives (numbered)','The six from the slides, each with one line and example.'],['Diagram','Hub diagram with "Objectives" in the middle.'],['Key principle','Testing shows presence of defects, not absence.']],
 mistakes:[['"The objective is to prove the software works"','Wrong — the aim is to find defects and give information. Proof of zero defects is impossible.']],
 check:[['Is "proving the software has no defects" an objective?','No. Testing can only show defects are present.'],['Which objective means "are we building the right product"?','Validation.']]
},
/* ------------------------------------------------------------ */
definitions:{ imp:'H', why:'Nov 2025 Q3 (MCQ on what a defect is). Error → defect → failure is asked every year in some form.',
 simple:'A person makes an <b>error</b> (mistake) → it leaves a <b>defect</b> (bug/fault) in the code → when that code runs, the user sees a <b>failure</b>.',
 analogy:'You type <code>if (age &gt; 18)</code> instead of <code>&gt;= 18</code> in a Kotlin ViewModel. Typing it wrong is the <b>error</b>. The wrong line sitting in the repo is the <b>defect</b>. An 18-year-old tapping "Sign up" and being refused is the <b>failure</b>.',
 keys:['<b>Error</b> = human mistake.','<b>Defect / fault / bug</b> = the flaw left in code, design or documents.','<b>Failure</b> = wrong behaviour seen while running. A defect in code that never runs causes no failure.','<b>Test case</b> = input + preconditions + expected result. <b>Test suite</b> = a group of test cases. <b>Test script</b> = steps or code to run a case.','<b>Test oracle</b> = how you know the expected result (spec, old version).','<b>Verification</b> = "built the product right?" (static: reviews). <b>Validation</b> = "built the right product?" (dynamic: running tests).','<b>QA</b> = process-focused, prevents. <b>QC</b> = product-focused, detects.'],
 mn:'"<b>Humans Err → Code is Defective → Users see Failure</b>". VERification = VERy correct steps; VALidation = VALue to the user.',
 two:'An error is a human mistake; it produces a defect (fault/bug) in the software; when the defective code executes, the observed wrong behaviour is a failure. Example: coding <code>&gt;</code> instead of <code>&gt;=</code> (error) leaves a wrong condition (defect) that refuses an 18-year-old (failure).',
 long:[['Definitions table','Term · meaning · example for error, defect, failure, test case, suite, script, oracle.'],['Error → Defect → Failure chain','Draw the three boxes with arrows and an example.'],['Verification vs Validation','Two-column table (question, static/dynamic, methods, timing).'],['QA vs QC','Process/prevent vs product/detect.']],
 mistakes:[['Error vs defect vs failure','Error is the human act, defect is in the artefact, failure is at run time.'],['Verification vs validation','Verification = reviews against spec (no running). Validation = running it against user needs.'],['Nov 2025 Q3 trap','The paper\'s "example of a defect" answer is (C) "program crashes on valid input". <b>Correction note:</b> strictly a crash is the <i>failure</i> caused by a defect, and (B) "developer misunderstands requirements" is an <i>error</i>. Pick (C) in the exam — it is the only option about the software itself.']],
 check:[['A developer misreads the SRS. Error, defect or failure?','Error.'],['Can a defect exist without a failure?','Yes, if the defective code never runs.'],['Reviewing a design document is verification or validation?','Verification.']]
},
/* ------------------------------------------------------------ */
principles:{ imp:'H', why:'Nov 2025 Q1 (which is NOT a principle). Easy marks, often 8-mark "explain with illustrations".',
 simple:'Seven rules that every tester accepts: you can only show bugs exist, you can\'t test everything, test early, bugs cluster, old tests go stale, testing depends on context, and bug-free but useless software still fails.',
 analogy:'Pesticide paradox = your Espresso UI suite. If you only ever run the same 50 tests, they stop finding new bugs, just as insects become immune to one pesticide. You must add new tests.',
 keys:['<b>Testing shows presence of defects</b>, not their absence.','<b>Exhaustive testing is impossible</b> (5 fields × 10 values = 10⁵ = 100,000 combinations).','<b>Early testing</b> saves time and money.','<b>Defect clustering</b> — about 80% of bugs live in about 20% of modules (Pareto).','<b>Pesticide paradox</b> — same tests find fewer new bugs; keep updating tests.','<b>Testing is context dependent</b> — banking needs security, games need performance.','<b>Absence-of-errors fallacy</b> — bug-free software that solves the wrong problem still fails.'],
 formula:[{f:'Combinations = v<sup>n</sup>',sym:[['v','values per field'],['n','number of fields']],ex:'5 fields with 10 values each → 10<sup>5</sup> = 100,000 tests. That is why exhaustive testing is impossible.'}],
 mn:'"<b>Please Eat Every Cookie; Pesticides Cause Allergies</b>" → Presence, Exhaustive, Early, Clustering, Pesticide, Context, Absence-of-errors.',
 two:'The seven principles are: testing shows presence of defects; exhaustive testing is impossible; early testing; defect clustering; pesticide paradox; testing is context dependent; absence-of-errors fallacy.',
 long:[['Introduction','Principles guide how testing is planned.'],['Seven principles','Each: one-line meaning + one illustration (e.g. 10⁵ combinations, payment module cluster, banking vs game).'],['Diagram','Hub with 7 spokes.'],['Conclusion','Principles explain why we plan risk-based, early, varied tests.']],
 mistakes:[['"Exhaustive testing is possible" in an MCQ','That is the NOT-a-principle option (Nov 2025 Q1 answer B).'],['Clustering vs pesticide','Clustering = where bugs are; pesticide = old tests stop finding bugs.']],
 check:[['Which principle says to keep updating tests?','Pesticide paradox.'],['What does Pareto 80/20 mean here?','About 80% of defects are in about 20% of modules.'],['Bug-free but wrong product — which principle?','Absence-of-errors fallacy.']]
},
/* ------------------------------------------------------------ */
process:{ imp:'H', why:'Nov 2025 Q2 (what comes after Analysis & Design). Often an 8-mark "explain the fundamental test process".',
 simple:'Testing is done in fixed stages: plan it, analyse and design tests, build them, run them, check exit criteria and report, then close and archive. Monitoring and control run all the way through.',
 analogy:'Like shipping an app release: plan the sprint, write user stories (analysis), design screens (design), code them (implementation), run on devices (execution), check the release checklist (exit criteria), and do the retro (closure).',
 keys:['<b>Planning</b> — objectives, scope, resources, schedule.','<b>Monitoring &amp; control</b> — compare actual vs plan, correct (runs in parallel).','<b>Analysis</b> — study the test basis (requirements), find test conditions.','<b>Design</b> — test cases, data, expected results.','<b>Implementation</b> — test suites, environment, scripts.','<b>Execution</b> — run, compare, log defects.','<b>Evaluating exit criteria &amp; reporting</b> — coverage, risk, reports.','<b>Closure</b> — archive, summary report, lessons learned.','Textbook 6-phase view: Planning &amp; Control → Analysis &amp; Design → Implementation &amp; Execution → Exit criteria &amp; Reporting → Closure.'],
 mn:'"<b>Pass Me A Dosa, I\'m Eating Extra Chutney</b>" → Planning, Monitoring, Analysis, Design, Implementation, Execution, Exit criteria, Closure.',
 two:'The fundamental test process has: test planning and control, test analysis and design, test implementation and execution, evaluating exit criteria and reporting, and test closure activities.',
 long:[['Definition','A structured set of test activities.'],['Diagram','Flowchart of the 8 activities with "Monitoring & control" as a side bar.'],['Each activity','Key tasks in one line each.'],['Example','Password-reset feature traced through every step.'],['Exit criteria example','95% requirement coverage, no critical open defects.']],
 mistakes:[['Q2 answer','After Analysis &amp; Design comes <b>Implementation and Execution</b>, not Closure or Planning.'],['Thinking monitoring is one step','It runs in parallel with all others.']],
 check:[['What comes immediately after test analysis and design?','Test implementation and execution.'],['Give one exit criterion.','No open critical defects / 95% requirement coverage.']]
},
/* ------------------------------------------------------------ */
'tester-role':{ imp:'L', why:'No PYQ; may appear as a 2-mark.',
 simple:'A tester is the voice of the user inside the team: they review requirements, design and run tests, report defects clearly, check fixes and give quality data for release decisions.',
 analogy:'The tester is like the QA reviewer for a Play Store release: they try your app like a real user, write clear bug tickets with steps and screenshots, and say "this build is ready" or "not yet".',
 keys:['Voice of the customer.','Review requirements and design early ("respond quickly" is not testable).','Plan and design tests by risk.','Execute manual and automated tests.','Report defects clearly with steps to reproduce.','Verify fixes and run regression.','Give metrics and release-readiness data.','Skills: Analytical, Programming, Domain, Communication, Automation, Problem solving.'],
 mn:'Skills "<b>A PDCA-P</b>" → Analytical, Programming, Domain, Communication, Automation, Problem-solving.',
 two:'The tester represents the user, reviews requirements and designs, plans and executes tests, reports and tracks defects to closure, runs regression and provides quality metrics for the release decision.',
 long:[['Introduction','Tester ≠ "button clicker".'],['Responsibilities','8 numbered points with examples.'],['Diagram','Hub: Tester in the centre.'],['Skills','Six skills.'],['Conclusion','Quality is shared by devs, testers and BAs.']],
 mistakes:[['Saying testers own quality alone','Quality is a team responsibility.']],
 check:[['Why should testers join requirement reviews?','To catch vague/untestable requirements early.'],['Name three tester skills.','Analytical, communication, domain knowledge (any three).']]
},
/* ------------------------------------------------------------ */
'planning-policy':{ imp:'M', why:'Not in Nov 2025 directly, but the test-plan question (Q24a) builds on it.',
 simple:'A <b>test plan</b> says how one project will be tested (scope, schedule, people, criteria). A <b>test policy</b> is the company-wide rulebook all plans must follow.',
 analogy:'The test policy is like your company\'s Android coding guidelines (applies to every app). The test plan is the README for one app\'s test effort.',
 keys:['Plan objectives: scope, effort, resources, risks, schedule, tools, deliverables.','Plan components: objectives, scope (in/out), strategy, resources, schedule, risks, environment, deliverables, entry criteria, exit criteria.','Policy = organisation level, long-term: goals, standards, roles, process, documentation, tools, how effectiveness is measured.','Every project plan must align with the policy.'],
 mn:'Plan components: "<b>Our Smart Students Rarely Skip Revision; Every Diligent Examinee Excels</b>". Policy = Parliament (whole country), Plan = Panchayat (one village).',
 two:'A test plan is a project-level document describing scope, approach, resources, schedule, risks and entry/exit criteria. A test policy is an organisation-level document stating testing goals, standards and responsibilities that all test plans must follow.',
 long:[['Test planning','Definition + objectives.'],['Components of a test plan','Table of 10 components.'],['Example','Banking app scope / exit criteria.'],['Test policy','Definition, purpose, contents.'],['Policy vs plan','Table: level, lifetime, content.']],
 mistakes:[['Plan vs policy','Plan = one project; policy = whole organisation.']],
 check:[['Which document is long-term and organisation-wide?','Test policy.'],['Name two entries in a test plan.','Scope and exit criteria (also schedule, risks …).']]
},
/* ------------------------------------------------------------ */
'test-factors':{ imp:'M', why:'Syllabus item; no PYQ yet → likely in a future paper.',
 simple:'A structured approach picks the <b>test factors</b> (quality risks) that matter for this project — like correctness, security, performance — and designs tests for each, instead of testing randomly.',
 analogy:'For a UPI payments app you rank Correctness, Access control and Audit trail as top factors; for a wallpaper app you\'d rank Ease of use and Performance. Same idea as picking which lint rules to make "error" level.',
 keys:['Structured flow: Requirement analysis → Plan → Design → Case development → Environment → Execution → Defect reporting → Regression → Closure.','Test factors (Perry, 15): Correctness, File integrity, Authorization, Audit trail, Continuity of processing, Service levels, Access control, Compliance, Reliability, Ease of use, Maintainability, Portability, Coupling, Performance, Ease of operation.','Choose the relevant factors by risk, then design tests per factor.','Slide view: functional factors (correctness, completeness, accuracy, business logic) vs non-functional (performance, security, reliability, scalability, usability, portability, compatibility).'],
 mn:'"<b>GUARD – RUN – BUILD</b>" (15 factors in 3 groups).',
 two:'A structured approach ties testing to test factors — the quality attributes/risks such as correctness, authorization, audit trail, reliability and performance — selects the important ones by risk and designs tests for each.',
 long:[['Structured approach','Flowchart of the 9 steps + advantages.'],['Test factors','Table of 15 factors with what each checks.'],['Example','Online tax filing: correctness, compliance, audit trail high; portability low.'],['Conclusion','Factors focus testing on real risks.']],
 mistakes:[['Listing only functional factors','Include non-functional ones like performance and reliability.']],
 check:[['Which factor checks traceable records of transactions?','Audit trail.'],['Which factor asks "can it recover from interruptions"?','Continuity of processing.']]
},
/* ------------------------------------------------------------ */
'eleven-step':{ imp:'M', why:'Named in the syllabus; good 8-mark candidate.',
 simple:'William Perry\'s 11 ordered steps for a full test project, from organising the team to building a defect repository at the end.',
 analogy:'Like a release checklist in your CI pipeline: set up, plan, verify tools, verify the build, run, accept fixes, evaluate, report, track bugs, improve, archive.',
 keys:['1 Organize for testing','2 Develop the test plan','3 Verify test procedures','4 Verify software configuration (right build)','5 Execute tests','6 Acceptance-test software changes','7 Evaluate test results','8 Report results','9 Manage/track defects','10 Improve the testing process','11 Build a defect repository','Slide version: Requirement analysis → Planning → Design → Case development → Environment → Execution → Defect reporting → Defect verification → Regression → Reporting → Closure.'],
 mn:'"<b>Old Delhi Vendors Vend Excellent Aloo; Every Rupee Makes It Better</b>" → Organize, Develop plan, Verify procedures, Verify config, Execute, Accept changes, Evaluate, Report, Manage defects, Improve, Build repository.',
 two:'The eleven-step process: organise for testing, develop the test plan, verify test procedures, verify software configuration, execute tests, acceptance-test changes, evaluate results, report results, track defects, improve the process, build a defect repository.',
 long:[['Introduction','Perry\'s structured methodology.'],['Diagram','Vertical flowchart of 11 boxes.'],['Each step','One line each.'],['Example','Mobile banking: steps 1–4 at sprint planning, 5–9 every sprint, 10–11 at release retro.'],['Benefits','Systematic, less risk, continuous improvement.']],
 mistakes:[['Mixing Perry\'s list and the slide list','Write one version fully; mention the other in one line.']],
 check:[['Which step makes sure the right build is under test?','Step 4 — verify software configuration.'],['What is the final step?','Build a defect repository.']]
},
/* ------------------------------------------------------------ */
'defect-origin':{ imp:'H', why:'Nov 2025 Q21b (identify the origin of a defect, how reviews prevent it).',
 simple:'Defects are born in every SDLC stage — requirements, design, coding, documentation, environment — but most (60–70%) start <b>before</b> coding, in requirements and design.',
 analogy:'If the product manager writes "show the grade" but never says what 89.5 rounds to, every developer guesses differently. That bug was born in the requirement, not in the Kotlin code.',
 keys:['Requirements — ambiguous, incomplete, conflicting ("should be fast").','Design — wrong architecture, missed edge cases.','Coding — logic errors, off-by-one (<code>i &lt;= n</code>).','Documentation — manual doesn\'t match behaviour.','Environment/config — wrong library or OS settings.','Human factors — miscommunication, deadline pressure.','60–70% originate before coding; found much later.','Cost to fix (slides): Req 1× → Design 3× → Coding 6× → Testing 15× → Production 50–100×.','Causes: Technical, Human, Process.'],
 formula:[{f:'Relative fix cost: 1 → 3 → 6 → 15 → 50–100',sym:[['1×','found in requirements'],['50–100×','found in production']],ex:'A requirement defect that costs ₹1,000 to fix in review costs about ₹15,000 in testing and ₹50,000–1,00,000 after release.'}],
 mn:'"<b>Real Developers Code During Evening Hours</b>" → Requirements, Design, Coding, Documentation, Environment, Human. Causes = "<b>THP</b>" (Technical, Human, Process). Cost ladder "1, 3, 6, 15, 50–100".',
 two:'Defects originate in requirements (ambiguous/incomplete), design (wrong logic), coding (logic, off-by-one), documentation, environment and human factors. About 60–70% start before coding, and they cost more to fix the later they are found.',
 long:[['Definition','What a defect is; what "origin" means.'],['Stages table','Stage · typical defect · example.'],['Diagram','SDLC boxes feeding a "defect" pool + cost curve.'],['Why defects occur','Technical, human, process causes.'],['Cost of fixing','1-3-6-15-100 ladder; argue for early reviews.']],
 mistakes:[['Saying most defects come from coding','Most start in requirements and design.'],['Q21b answer','A misunderstood grading policy is a <b>requirements-phase</b> defect (origin), caused by a communication error.']],
 check:[['Where do 60–70% of defects originate?','Requirements and design (before coding).'],['Relative cost of a defect found in testing (slide figures)?','About 15×.']]
},
/* ------------------------------------------------------------ */
'defect-repository':{ imp:'H', why:'Nov 2025 Q4 (MCQ) and Q26b (write a repository entry, 15-mark Part C).',
 simple:'A defect repository is one central database of every defect found — what, where, how bad, why, who fixed it — used to track bugs and to design better tests next time.',
 analogy:'Think of it as Firebase Crashlytics + Jira combined for the whole company: every crash/bug with stack trace, device, steps, status and root cause, so you can see "date pickers break in every app we build".',
 keys:['Stores per defect: ID, project, module, title, description, steps to reproduce, expected, actual, severity, priority, assignee, status, screenshots/logs, dates, type, root cause.','Objectives: full history, tracking status, analysis, prevent repeats, measure test effectiveness.','Helps test design: shows where defects cluster, gives defect types for targeted tests, feeds risk-based planning.','Developers add root cause, type and fix notes; testers add clear reproducible reports, retest and close/reopen, link to test cases.'],
 mn:'Repository helps test design: "<b>History Teaches Real Risks</b>". A defect record answers the "<b>5 W\'s</b>" — What, Where, When, Who, Why.',
 two:'A defect repository is a central database storing details of all defects (ID, description, steps, severity, priority, status, root cause). It is used to track and analyse defects and to guide future test design toward defect-prone areas.',
 long:[['Definition','Central knowledge base of defects.'],['Information stored','List of fields (draw a sample entry box).'],['Diagram','Testers + developers → repository → analysis → better test design (feedback loop).'],['Support from developers and testers','Two columns.'],['Use in test design','Clustering, taxonomies, risk-based planning, example of date-field defects.'],['Benefits','Tracking, metrics, estimation, process improvement.']],
 mistakes:[['MCQ trap (Q4)','Main use is <b>tracking and analysing defects</b>, not storing test data or designing cases.'],['Forgetting root cause','A good entry includes why it happened, not only what.']],
 check:[['Write 5 fields of a defect entry.','ID, description, steps, severity, status (also priority, expected/actual …).'],['How does a repository help test design?','Shows defect-prone modules and common defect types to target.']]
},
/* ------------------------------------------------------------ */
'defect-examples':{ imp:'H', why:'Nov 2025 Q3, Q21a and Q26a (classify defects). Appears in all three parts.',
 simple:'Learn to name defect types (boundary, logic, interface, data, UI, performance, security, concurrency…) and to separate <b>severity</b> (how bad) from <b>priority</b> (how urgent).',
 analogy:'App crashes on the rarely used "export to PDF" screen → high severity, low priority. Your company name is misspelt on the splash screen → low severity, high priority.',
 keys:['Boundary — exactly ₹100 gets no discount for "over ₹100".','Logic — reversed comparison approves low income.','Interface — MM/DD vs DD/MM between app and API.','Data — negative quantity allowed.','UI/usability — "Error 500" with no explanation.','Performance — search 12–30 s vs 2 s SLA.','Security — SQL injection, plain-text password.','Concurrency — two users edit, one change lost.','Severity = impact (set by tester). Priority = urgency (set by manager/business).','"Identify the defect" flow: symptom → type → origin → severity → prevention.'],
 mn:'Defect types "<b>BLIND UPSC</b>" → Boundary, Logic, Interface, (Na) Data, UI, Performance, Security, Concurrency. Severity = SEVERE damage; Priority = PRESSING fix.',
 two:'Common defect types are boundary, logic, interface, data, UI, performance, security and concurrency defects. Severity is the technical impact of a defect; priority is how urgently it must be fixed (e.g. crash in a rare report: high severity, low priority).',
 long:[['Defect types','Table: type + example (8 rows).'],['Severity vs priority','Table + 2×2 grid with examples.'],['Case study','Movie booking: 7 tickets accepted (boundary), same seat twice (logic), two users same seat (concurrency).'],['Conclusion','Move from symptom to root cause.']],
 mistakes:[['Severity vs priority','Severity = impact (tester); priority = order of fixing (business).'],['Calling every issue "functional"','Name the specific type: validation, logic, concurrency, etc.']],
 check:[['Logo misaligned on home page: severity/priority?','Low severity, (often) high priority if visible to all customers.'],['Two users book the same seat at the same second. Type?','Concurrency defect.'],['Order accepted with zero items. Type?','Validation/logic (business-rule) defect.']]
},
/* ------------------------------------------------------------ */
'defect-prevention':{ imp:'H', title:'Defect Analysis & Prevention Strategies', why:'Nov 2025 Q21a(c), Q21b and Q26c ask for prevention strategies.',
 simple:'Defect analysis finds <b>why</b> defects happen (root cause, density, trends, Pareto). Prevention changes the process so the same kind of defect is not written again.',
 analogy:'After three crashes from null Intent extras, you don\'t just fix each one — you add a lint rule and a code-review checklist item. That is prevention driven by root-cause analysis.',
 keys:['<b>Defect density</b> = defects ÷ size (KLOC or FP) → finds weak modules.','<b>Trend analysis</b> — are defects rising or falling release to release?','<b>Root cause analysis (RCA)</b> — 5 Whys, fishbone (Ishikawa) diagram.','<b>Pareto</b> — 20% of causes give 80% of defects.','Prevention: requirement &amp; design reviews/inspections; static analysis and code review; coding standards and checklists; TDD; RCA feedback into training; requirements traceability matrix.','Class activity flow: <b>Identify → Analyze → Prevent → Test</b>.'],
 formula:[{f:'Defect density = Number of defects ÷ Size (KLOC)',sym:[['KLOC','thousand lines of code'],['FP','function points (alternative size)']],ex:'45 defects in 30 KLOC → 45 ÷ 30 = <b>1.5 defects/KLOC</b>.'}],
 mn:'Analysis: "<b>Doctors Treat Root Problems</b>" → Density, Trend, RCA, Pareto. Prevention: "<b>Every Student Can Totally Rock Results</b>" → Early reviews, Static analysis, Coding standards, TDD, RCA feedback, Requirement traceability.',
 two:'Defect analysis studies defects using density, trends, root cause analysis and Pareto to find where and why they occur. Prevention strategies include early requirement/design reviews, static analysis, coding standards, TDD and traceability matrices.',
 long:[['Defect analysis','Density (with formula), trend, RCA (5 Whys, fishbone), Pareto.'],['Diagram','Fishbone with People, Process, Tools, Requirements, Environment → Defect.'],['Prevention strategies','6 strategies, one line + example each.'],['Example','40% production defects from unclear requirements → mandatory requirement walkthroughs.'],['Conclusion','Identify → Analyze → Prevent → Test.']],
 mistakes:[['Fixing the symptom only','Prevention means changing the process (checklist, review, standard).'],['Confusing density with count','Density divides by size so modules of different size can be compared.']],
 check:[['50 defects in 25 KLOC. Density?','2 defects/KLOC.'],['Name two RCA techniques.','5 Whys and fishbone (Ishikawa).'],['Give a prevention strategy for requirement defects.','Requirement reviews/walkthroughs with testers and users.']]
},
/* ------------------------------------------------------------ */
'adhoc-project':{ imp:'H', why:'Nov 2025 Q21a(b) asks for 4 ad-hoc test cases. The syllabus project is exactly this.',
 simple:'Ad-hoc testing means testing <b>without a script</b>, using experience and curiosity. For the project you explore an app, find defects, and then write your ideas down as proper test cases.',
 analogy:'It\'s what you do when a teammate hands you a debug APK: rotate the screen mid-upload, kill the app, toggle airplane mode, double-tap buttons. No test plan, but you find real bugs.',
 keys:['No formal plan or documentation; done after formal testing; depends on tester skill.','Forms: <b>Buddy</b> (dev + tester), <b>Pair</b> (2 testers), <b>Monkey</b> (random input), <b>Defect bash</b> (everyone at once).','Ideas to try: normal, invalid, empty, boundary, repeated, unexpected actions, interruptions (network, power, refresh, back button).','Write each idea as: ID · scenario · steps/input · expected · actual · status.','Log defects with ID, steps, expected, actual, severity, priority, evidence.','Make it effective: prepare, rough idea, divide and rule, target critical areas, use tools, document.'],
 mn:'Ad-hoc forms "<b>BPM-D</b>" — Buddy, Pair, Monkey, Defect bash. Ideas: "<b>No Instructions, Every Bug Runs Unchecked</b>" → Normal, Invalid, Empty, Boundary, Repeated, Unexpected.',
 two:'Ad-hoc testing is informal, unscripted testing based on the tester\'s experience and intuition, usually done after formal testing. Forms include buddy, pair and monkey testing and the defect bash. Findings are written up as test cases and defect reports.',
 long:[['Definition','Unplanned, experience-based testing.'],['Forms','Buddy, pair, monkey, defect bash.'],['Diagram','Explore → think like user/attacker → try odd inputs → note → document.'],['Ad-hoc test case table','4–6 cases for the given app (ID, scenario, input, expected).'],['Defects found + prevention','One defect report and one prevention idea.']],
 mistakes:[['Writing only happy-path cases','Ad-hoc cases should try refresh, double-click, network loss, back button, odd inputs.'],['Thinking ad-hoc means no documentation at all','You test without a script, but you still record what you found.']],
 check:[['Two testers on one module, one types and one notes. Name?','Pair testing.'],['Give one ad-hoc test for an online transfer.','Refresh the page right after submitting; expect only one debit.']]
}
});
