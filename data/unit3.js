(function(){
const vmodel = D.graph({w:660,h:380,label:'V-model',nodes:[
  {id:'R',x:90,y:30,shape:'rect',w:150,h:36,label:'User requirements',f:1},{id:'S',x:140,y:95,shape:'rect',w:150,h:36,label:'System spec',f:1},
  {id:'Dd',x:190,y:160,shape:'rect',w:150,h:36,label:'Architecture design',f:1},{id:'M',x:240,y:225,shape:'rect',w:150,h:36,label:'Module design',f:1},
  {id:'C',x:330,y:295,shape:'rect',w:120,h:36,label:'Coding',f:6},
  {id:'U',x:420,y:225,shape:'rect',w:150,h:36,label:'Unit test',f:3},{id:'I',x:470,y:160,shape:'rect',w:150,h:36,label:'Integration test',f:3},
  {id:'Sy',x:520,y:95,shape:'rect',w:150,h:36,label:'System test',f:3},{id:'A',x:570,y:30,shape:'rect',w:150,h:36,label:'Acceptance test',f:3}],
  edges:[['R','S'],['S','Dd'],['Dd','M'],['M','C'],['C','U'],['U','I'],['I','Sy'],['Sy','A'],['R','A',null,{dash:true,noarrow:true}],['S','Sy',null,{dash:true,noarrow:true}],['Dd','I',null,{dash:true,noarrow:true}],['M','U',null,{dash:true,noarrow:true}]],
  notes:[{x:330,y:355,t:'Left arm = specifications (verification) · Right arm = test levels (validation) · dashed = "this spec is tested by that level"',max:95}]});
const topdown = D.graph({w:620,h:270,label:'Module hierarchy',nodes:[
  {id:'M1',x:310,y:35,shape:'rect',w:70,h:36,label:'M1',f:1,bold:true},
  {id:'M2',x:150,y:120,shape:'rect',w:70,h:36,label:'M2',f:2},{id:'M3',x:310,y:120,shape:'rect',w:70,h:36,label:'M3',f:2},{id:'M4',x:470,y:120,shape:'rect',w:70,h:36,label:'M4',f:2},
  {id:'M5',x:90,y:205,shape:'rect',w:70,h:36,label:'M5',f:3},{id:'M6',x:210,y:205,shape:'rect',w:70,h:36,label:'M6',f:3},{id:'M7',x:470,y:205,shape:'rect',w:70,h:36,label:'M7',f:3}],
  edges:[['M1','M2'],['M1','M3'],['M1','M4'],['M2','M5'],['M2','M6'],['M4','M7']],
  notes:[{x:590,y:40,t:'TOP-DOWN ↓ start at M1, replace stubs one by one',max:16,size:11.5,anchor:'end',color:'var(--u2)'},{x:590,y:240,t:'BOTTOM-UP ↑ start at M5, M6, M7 using drivers',max:18,size:11.5,anchor:'end',color:'var(--u3)'}]});
const harness = D.graph({w:600,h:280,label:'Test harness',nodes:[
  {id:'Dr',x:300,y:40,shape:'rect',w:200,h:46,label:'DRIVER (calls unit, passes inputs, shows results)',f:2},
  {id:'U',x:300,y:140,shape:'rect',w:180,h:50,label:'UNIT UNDER TEST',f:1,bold:true},
  {id:'S1',x:180,y:240,shape:'rect',w:170,h:46,label:'STUB 1 (stands in for called module)',f:3},
  {id:'S2',x:420,y:240,shape:'rect',w:170,h:46,label:'STUB 2 (returns canned result)',f:3},
  {id:'T',x:60,y:140,shape:'rect',w:100,h:44,label:'Test case table',f:6},{id:'L',x:540,y:140,shape:'rect',w:100,h:44,label:'Test log / results',f:5}],
  edges:[['T','Dr'],['Dr','U','calls'],['U','S1'],['U','S2'],['Dr','L']]});

SVV.units.push({
n:3, short:'Levels of Testing', color:'var(--u3)',
title:'Levels of Testing',
blurb:'Unit, integration, system and acceptance levels; test harness; performance, stress, configuration, security, recovery, reliability, usability, regression, alpha/beta, compatibility, i18n, documentation and reporting.',
map: D.tree('Unit 3 — Levels of Testing',[
  {t:'Unit',leaves:['Planning','Design','Harness','Run & record']},
  {t:'Integration',leaves:['Goals','Top-down / bottom-up','OO clusters','Design & plan']},
  {t:'System',leaves:['Functional','Performance, stress','Config, security','Recovery, reliability','Usability, regression']},
  {t:'Acceptance',leaves:['Alpha','Beta','Acceptance','Use cases']},
  {t:'Applying skills',leaves:['Compatibility','i18n / L10n','Documentation','Reporting']}]),
topics:[
/* ------------------------------------------------------------------ */
{id:'levels', title:'The Need for Levels of Testing',
 sum:'Why testing is done in 3–4 levels, their goals, and procedural vs OO abstraction levels.',
 body:`
<p>Execution-based testing of large systems is carried out at <b>different levels</b> — usually 3–4 major phases: <b>unit, integration, system</b> and some kind of <b>acceptance</b> test. Each level targets different defects and is owned by different people, so problems are found where they are cheapest to locate.</p>
<table><tr><th>Level</th><th>What is tested</th><th>Goal</th><th>Who</th></tr>
<tr><td><b>Unit</b></td><td>A single component (function, procedure, method, class)</td><td>Detect functional and structural defects in the unit</td><td>Developer</td></tr>
<tr><td><b>Integration</b></td><td>Several components as a group</td><td>Investigate component <b>interactions</b>/interfaces</td><td>Developers/testers</td></tr>
<tr><td><b>System</b></td><td>Whole system</td><td>Evaluate functional behaviour and quality attributes — usability, reliability, performance, security</td><td>Independent test team</td></tr>
<tr><td><b>Acceptance</b></td><td>System in user's environment</td><td>Users/clients check it meets their requirements and expectations</td><td>Customer/users</td></tr></table>
<h3>Levels and development paradigms</h3>
<p>Two major approaches: <b>bottom-up</b> and <b>top-down</b>, supported by <b>procedure-oriented</b> and <b>object-oriented</b> languages, which need different testing strategies.</p>
<ul><li><b>Procedural systems:</b> passive data + active procedures; tests generate input data for functions. Abstraction: function/procedure → subsystem (group of procedures implementing a major requirement) → system.</li>
<li><b>Object-oriented systems:</b> active data + allowed operations encapsulated in a class; operations may be called in any order, so tests design <b>sequences of method calls</b>; inheritance also affects testing. Abstraction: method → class → <b>cluster</b> (group of cooperating classes) → system. (Jorgensen uses the <i>thread</i> as the highest level.)</li></ul>`,
 mn:[{hook:'"U-I-S-A: U Investigate Systems Acceptably"', letters:[['U','Unit — one component'],['I','Integration — interfaces'],['S','System — whole, quality attributes'],['A','Acceptance — customer']], text:'Like building a car: test each <b>part</b>, then <b>assemblies</b>, then the <b>whole car</b>, then the <b>customer test-drives</b> it.'},
     {hook:'OO ladder: "Many Clever Cats Sleep" → Method, Class, Cluster, System', text:''}],
 dg:[{svg:vmodel,cap:'V-model: each development level pairs with a test level'},{svg:D.pyramid(['Acceptance','System','Integration','Unit'],{W:520}),cap:'Levels of testing — many small unit tests at the base, few acceptance tests at the top'}],
 qs:[
  {q:'Explain the need for levels of testing and the goal of each level.', m:'Long', a:`<p>Large systems can't be tested in one go; testing at levels localises defects and assigns responsibility. <b>Unit</b>: single component, detect functional/structural defects (developer). <b>Integration</b>: groups of components, detect interface/interaction defects. <b>System</b>: whole system vs requirements, including quality attributes (performance, reliability, usability, security) by an independent team. <b>Acceptance</b>: client/users check it meets their needs in a real environment; alpha/beta for mass-market. Draw the V-model/pyramid. Procedural (function → subsystem → system) vs OO (method → class → cluster → system).</p>`},
  {q:'How do levels of abstraction differ in procedural and object-oriented systems?', m:'Short', a:`<p>Procedural: function/procedure → subsystem (group of calling procedures) → system. OO: method → class → cluster of cooperating classes → system (Jorgensen: thread as highest). OO testing must design sequences of method calls and handle inheritance.</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'unit-testing', title:'Unit Test: Planning and Designing Unit Tests',
 sum:'What a unit is, the three planning phases, designing tests, and the class as a unit.',
 body:`
<p>A <b>unit</b> is the <b>smallest testable component</b>. In procedural code it performs a single cohesive function, can be compiled separately, is a task in a work breakdown structure, and fits on a page/screen. In OO, the <b>method</b> or the <b>class</b>; it can also be a small COTS component or reuse-library module.</p>
<p><b>Advantages:</b> easier to design, execute, record and analyse; defects found are easy to locate and repair since only one unit is involved.</p>
<h3>Preparation tasks</h3>
<p>Plan the general approach; design test cases and procedures (attached to the plan); define relationships between tests; prepare auxiliary code (the <b>test harness</b>).</p>
<h3>Unit test planning — three phases</h3>
<p>Inputs: project plan, requirements, specification and design documents. Developed with the master test plan.</p>
<ol><li><b>Phase 1 — Describe unit test approach and risks:</b> identify risks; techniques for designing cases, data validation and recording results; harness requirements; <b>completeness requirements</b> (what is covered: states, functionality, control, data flow); <b>termination conditions</b> (coverage, special cases); estimate resources and tentative schedule.</li>
<li><b>Phase 2 — Identify unit features to be tested:</b> from unit spec/detailed design — functions, performance, states and transitions, control structures, messages, data flow; list untested features and their risks; I/O characteristics (ranges).</li>
<li><b>Phase 3 — Add levels of detail:</b> refine approach, resources, schedule; unit availability and integration schedule; how results are recorded (test logs, incident reports) and standards; special tools.</li></ol>
<h3>Designing the unit tests</h3>
<p>Specify (i) <b>test cases</b> and (ii) <b>test procedures</b>; tabulate test data for reuse. Berard's OO notation: Object_ID, Test_Case_ID, Purpose, List_of_Test_Case_Steps, plus relevant states, messages, exceptions, interrupts. Group related tests into <b>suites</b>. Use both black-box and white-box design.</p>
<h3>The class as a testable unit</h3>
<p>Many treat the <b>class</b> as the unit (component test) — testing <b>intraclass</b> method interactions; finds control/data-flow defects plus encapsulation, inheritance and polymorphism defects.</p>
<ol><li><b>Adequately testing classes:</b> cover each method; observe interactions via call sequences.</li>
<li><b>Observing object states:</b> methods change state — build a <b>state table</b> of states and the messages that cause each transition.</li>
<li><b>Retesting classes I:</b> if a class changes, retest it <b>and all dependent classes</b>; a changed superclass ⇒ retest all subclasses; a new subclass ⇒ retest inherited methods (Perry &amp; Kaiser).</li>
<li><b>Retesting classes II:</b> an inherited method may run in a different context in the subclass; overridden methods need retesting and possibly new test cases.</li></ol>`,
 mn:[{hook:'Unit test planning = "AID"', letters:[['A','Approach & risks'],['I','Identify features'],['D','add Detail']], text:'Planning gives your unit some first AID.'},
     {hook:'Class-testing issues: "Adequate States Retest Retest"', text:'1 Adequate coverage · 2 States & transitions · 3 Retest dependants/subclasses · 4 Retest inherited/overridden in new context.'}],
 dg:D.flow(['Phase 1: Approach & risks (techniques, harness, completeness, termination, resources)','Phase 2: Identify unit features (functions, states, control, data flow)','Phase 3: Add detail (schedule, recording, tools)'],{cols:3,bw:190,bh:92,size:12}),
 qs:[
  {q:'Explain the phases of unit test planning.', m:'Long', a:`<p><b>Phase 1 – Approach and risks:</b> identify risks, techniques for test design, data validation and recording, harness needs, completeness requirements (states, functionality, control/data flow coverage), termination conditions, resource estimate and tentative schedule. <b>Phase 2 – Identify features:</b> from spec/design list functions, performance, states/transitions, control structures, messages, data flows to test; note untested features and risks; I/O ranges. <b>Phase 3 – Add detail:</b> refine approach, resources, schedule; unit availability/integration schedule; how results are recorded (logs, incident reports), standards and tools.</p>`},
  {q:'Discuss the issues in testing and retesting a class as a unit.', m:'Long', a:`<p>(1) Adequately testing classes — coverage for each method and sequences of calls. (2) Observing object states and transitions — state tables of states and messages. (3) Retesting I — when a class changes, retest it and all dependants; superclass change ⇒ retest subclasses; new subclass ⇒ retest inherited methods. (4) Retesting II — inherited methods used in a new context or overridden need retesting and new test cases.</p>`},
  {q:'What is a unit? Give two advantages of unit testing.', m:'Short', a:`<p>The smallest testable component — a function/procedure, or a method/class in OO, cohesive and separately compilable. Advantages: easier to design/run/analyse tests; defects are easy to locate and fix since only one unit is involved.</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'harness', title:'The Test Harness, Running Unit Tests & Recording Results',
 sum:'Drivers and stubs, when unit tests start, logs and incident reports, and why units fail.',
 body:`
<p>A <b>test harness</b> is the auxiliary code developed to support testing of units and components. It consists of <b>drivers</b> that call the target code and <b>stubs</b> that represent the modules it calls.</p>
<div class="two"><div><b>Driver functionality (increasing levels)</b><ol><li>Call the target unit</li><li>+ pass input parameters from a table</li><li>+ display parameters</li><li>+ display results (output parameters)</li></ol></div>
<div><b>Stub functionality (increasing levels)</b><ol><li>Display a message that it was called</li><li>+ display input parameters passed in</li><li>+ pass back a result from a table</li><li>+ display the result from the table</li></ol></div></div>
<p>For procedural code drivers/stubs are procedures/functions; for OO they are special <b>classes</b> (today: mocks/fakes). The more functionality, the more effort — choose the complexity the code under test needs.</p>
<h3>Running unit tests</h3>
<p>Unit tests can begin when (1) the unit is available from developers, (2) test cases are designed and <b>reviewed</b>, and (3) the harness and supporting tools are available.</p>
<h3>Recording results</h3>
<ul><li><b>Test log</b> — records results of specific tests.</li><li><b>Summary worksheet</b> — status per unit, used in weekly status meetings.</li><li><b>Test incident report</b> — for a failed test: nature of the problem, differences from expected behaviour in detail (clues for developers).</li><li>Augment the test set if a coverage goal is not met and update the plan.</li><li><b>Test summary report</b> — summary for all units; feeds integration/system test teams, project history, process improvement and defect prevention.</li></ul>
<h3>Reasons a unit fails a test</h3>
<p>A fault in the (1) unit implementation (code), (2) test case specification, (3) test procedure execution, (4) test environment, (5) unit design.</p>
<p>A unit that passes is ready for integration. A <b>conditional acceptance</b> into integration is risky; such units must eventually be repaired.</p>`,
 mn:[{hook:'"Driver DRIVES from above, Stub STANDS IN below"', text:'The driver is like a <b>car driver</b> sitting on top and calling the unit. The stub is a <b>stunt double</b> standing in for a module the unit calls.'},
     {hook:'Failure causes: "Can Some Programmers Explain Defects?"', letters:[['C','Code (implementation)'],['S','Specification of test case'],['P','Procedure execution'],['E','Environment'],['D','Design of unit']], text:''},
     {hook:'Start unit tests when "UCH" — Unit available, Cases reviewed, Harness ready', text:''}],
 dg:{svg:harness,cap:'Test harness = driver(s) above the unit + stub(s) below it'},
 qs:[
  {q:'What is a test harness? Explain drivers and stubs with their levels of functionality.', m:'Long', a:`<p>Auxiliary code that supports unit/component testing: <b>drivers</b> call the unit and <b>stubs</b> replace modules it calls. Driver levels: call unit → pass inputs from table → display parameters → display results. Stub levels: print "called" → display inputs → return result from table → display result. In OO they are special classes (mocks). More functionality = more cost. Draw diagram: test table → driver → unit → stubs; results to log.</p>`},
  {q:'When can unit tests begin, and what are the possible reasons for a unit test failure?', m:'Short', a:`<p>Begin when the unit is available, test cases are designed and reviewed, and the harness/tools are ready. Failure may be due to a fault in the code, the test case spec, test procedure execution, the test environment or the unit design.</p>`},
  {q:'What documents record unit test results?', m:'Short', a:`<p>Test logs (per test), a summary worksheet (status per unit), test incident reports (for failures, with detailed deviations) and the test summary report (all units, used by integration/system teams and for process improvement).</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'integration', title:'Integration Testing: Goals, Strategies, Design and Plan',
 sum:'Top-down, bottom-up and OO cluster integration; designing and planning integration tests.',
 body:`
<h3>Goals (procedural)</h3>
<ul><li>Detect defects on the <b>interfaces</b> of units.</li><li>Assemble units into working <b>subsystems</b> and finally a complete system ready for system test.</li></ul>
<p>Unit tests exercise interfaces only weakly via drivers/stubs; integration connects each unit to real callers and callees.</p>
<h3>Strategies (procedural)</h3>
<p>Integration is <b>iterative</b>: integrate one unit at a time into a set of already-integrated, tested modules.</p>
<table><tr><th></th><th>Top-down</th><th>Bottom-up</th></tr>
<tr><td>Starts at</td><td>Top module (M1)</td><td>Lowest modules (leaves that call nothing)</td></tr>
<tr><td>Needs</td><td><b>Stubs</b> (may be complex for upward data flow)</td><td><b>Drivers</b></td></tr>
<tr><td>Rule</td><td>A module is integrated when its superordinate (caller) has been tested; replace stubs one by one</td><td>Integrate upper modules whose subordinates are tested; replace drivers by real modules</td></tr>
<tr><td>Advantage</td><td>Early skeleton/prototype of the system; major control flaws found early</td><td>Low-level utility defects found early; no stubs; easier test cases</td></tr>
<tr><td>Disadvantage</td><td>Stub writing; low-level modules tested late</td><td>No working program until the end; drivers needed</td></tr></table>
<p>Also: <b>Big-bang</b> (integrate all at once — hard to localise faults) and <b>Sandwich/hybrid</b> (top-down + bottom-up toward a middle layer).</p>
<h3>Integration in OO systems</h3>
<p>Driven by assembling classes into <b>cooperating groups (clusters)</b> — classes that work together to support a required functionality. Clusters are tested as a whole, then combined into higher-level groups. Tests <b>interclass</b> method interaction (class testing covered intraclass). Harnesses are special classes.</p>
<h3>Designing integration tests</h3>
<p>Black- or white-box. Focus on <b>interfaces</b>: exercise all input/output parameter pairs and all calling relationships; check parameter <b>type and order</b>. Data-flow (def-use paths) and control-flow (branch coverage) methods ensure parameters are used properly.</p>
<h3>Integration test planning</h3>
<p><b>Relevant documents:</b> system architecture, requirements document, user manual, usage scenarios.</p>
<p><b>Plan contents:</b> structure charts, state charts, data dictionaries, cross-reference tables, module interface descriptions, data-flow descriptions, message and event descriptions. Procedural: <b>order of integration</b> per strategy. OO: working definition of a <b>cluster</b> and its test cases. Plus resources and schedule.</p>
<p><b>Cluster test plan (Murphy et al.):</b> (i) clusters this cluster depends on; (ii) natural-language description of its functionality; (iii) list of classes; (iv) cluster test cases.</p>`,
 mn:[{hook:'"Top-down needs STubs · Bottom-up needs DRivers"', text:'<b>T</b>op → s<b>T</b>ub (both have T). <b>B</b>ottom-up → <b>D</b>river: "a <b>B</b>ad <b>D</b>river starts from the bottom".'},
     {hook:'Integration goals = "IA" — Interfaces & Assembly', text:''},
     {hook:'Cluster plan: "DDLC" — Depends-on, Description, List of classes, Cases', text:''}],
 dg:{svg:topdown,cap:'Top-down integrates from M1 downward with stubs; bottom-up from M5/M6/M7 upward with drivers'},
 qs:[
  {q:'Compare top-down and bottom-up integration testing with a diagram.', m:'Long', a:`<p>Draw module tree M1 → M2,M3,M4 → M5,M6,M7. <b>Top-down</b>: start at M1 with stubs for M2–M4; replace stubs one at a time (depth- or breadth-first); integrate a module once its caller is tested. Pros: early skeleton, control/design flaws found early. Cons: complex stubs, low-level modules tested late. <b>Bottom-up</b>: start with leaves M5, M6, M7 using drivers; integrate parents once children are tested; replace drivers with real modules. Pros: no stubs, utility modules tested thoroughly. Cons: whole program exists only at the end; drivers needed. Mention big-bang and sandwich.</p>`},
  {q:'How is integration testing carried out in object-oriented systems?', m:'Short', a:`<p>Classes are grouped into clusters of cooperating classes supporting a functionality; each cluster is tested (interclass interactions) using special test classes as harness, then clusters are combined into higher-level groups. A cluster test plan lists dependencies, functionality description, classes and test cases.</p>`},
  {q:'What should an integration test plan contain?', m:'Short', a:`<p>Based on architecture, requirements, user manual and usage scenarios: structure charts, state charts, data dictionaries, cross-reference tables, module interface and data-flow descriptions, message/event descriptions, order of integration (procedural) or cluster definitions (OO), test cases, resources and schedule.</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'system-tests', title:'System Testing: Functional, Performance, Stress & Configuration',
 sum:'Types of system tests and what each one targets.',
 body:`
<p><b>System testing</b> ensures the system as a whole performs according to its requirements — both <b>functional behaviour</b> and <b>quality requirements</b> (reliability, usability, performance, security). Done by an independent team.</p>
<p><b>Types:</b> functional, performance, stress, configuration, security, recovery (also reliability, usability, regression).</p>
<h3>Functional testing</h3>
<p>Black-box tests that behaviour adheres to the requirements spec; all functions must be tested; illegal inputs must be handled. Goals: all classes of <b>legal inputs accepted</b>; all classes of <b>illegal inputs rejected</b>; all classes of <b>outputs</b> exercised; all effective <b>states and transitions</b> exercised; all <b>functions</b> exercised.</p>
<h3>Performance testing</h3>
<p>Requirements are <b>functional</b> (what it does) and <b>quality</b> (how well — e.g. memory use, response time, throughput, delays). Performance tests check the software meets <b>quantified</b> performance requirements (e.g. "response within 2 s for 95% of requests", not "fast"), find hardware/software bottlenecks, and help <b>tune</b> resource allocation. Objectives must be stated in the requirements and system test plan; special resources (load generators, probes/monitors, test-bed, analysis tools) are allocated in the plan.</p>
<h3>Stress testing</h3>
<p>Testing with a load that makes the system allocate resources in <b>maximum amounts</b> — goal: <b>try to break it</b> and find the circumstances. E.g. an OS required to handle 10 interrupts/s is given 20/s. Uncovers race conditions, deadlocks, resource depletion and upsets in normal operation.</p>
<p><i>Related:</i> <b>load testing</b> = expected/peak load; <b>stress</b> = beyond limits; <b>volume</b> = huge data; <b>spike</b> = sudden surge.</p>
<h3>Configuration testing</h3>
<p>Evaluates system performance and availability when hardware is exchanged or reconfigured, and checks operation across hardware/software configurations.</p>
<ul><li><b>Objectives:</b> all configuration-changing commands/menus work; interchangeable devices really are interchangeable and enter proper states; each device's failure modes are handled.</li>
<li><b>Operations:</b> rotate and permute device positions (swap printers A and B); induce malfunctions in each device; induce multiple device malfunctions.</li></ul>
<p>(Patton's PC view: PC brands, components, peripherals, interfaces, options/memory, device drivers. Process: decide hardware types → brands/models/drivers → features/modes → pare down to a manageable set → design cases per configuration → execute → rerun until satisfied. To confirm a configuration bug, repeat the exact steps on a different configuration.)</p>`,
 mn:[{hook:'System test types: "Funny People Should Carry Some Rice"', letters:[['F','Functional'],['P','Performance'],['S','Stress'],['C','Configuration'],['S','Security'],['R','Recovery']], text:'+ Reliability, Usability, Regression.'},
     {hook:'Functional goals: "Legal In, Illegal Out, All Outputs, All States, All Functions"', text:''},
     {hook:'Performance = "meet the number"; Stress = "break the system"', text:''}],
 dg:D.tree('System testing',[{t:'Functional',leaves:['Legal in','Illegal out','All outputs','States','All functions']},{t:'Performance',leaves:['Response time','Throughput','Memory','Tuning']},{t:'Stress',leaves:['Max load','Race','Deadlock','Depletion']},{t:'Configuration',leaves:['Swap devices','Induce faults','Multi-faults']},{t:'Security / Recovery',leaves:['Next topic']}],{cw:150}),
 qs:[
  {q:'What is system testing? Explain functional, performance and stress testing.', m:'Long', a:`<p>System testing evaluates the whole system against functional and quality requirements. <b>Functional</b>: black-box; legal inputs accepted, illegal rejected, all outputs, states/transitions and functions exercised. <b>Performance</b>: verifies quantified quality requirements (response time, throughput, memory), finds bottlenecks and tunes resources; needs load generators/monitors. <b>Stress</b>: loads the system beyond limits (20 interrupts/s vs 10 required) to break it, exposing race conditions, deadlocks, resource depletion.</p>`},
  {q:'Differentiate performance testing and stress testing.', m:'Short', a:`<p>Performance testing checks the system meets stated, quantified performance requirements under expected load and tunes it. Stress testing pushes beyond maximum capacity to find the breaking point and failure behaviour (races, deadlocks, depletion).</p>`},
  {q:'Explain configuration testing and its objectives.', m:'Short', a:`<p>Checks operation and availability across hardware/software configurations and reconfigurations. Objectives: configuration commands/menus work; interchangeable devices are interchangeable; device failures handled. Operations: permute device positions, induce single and multiple device malfunctions.</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'security-recovery', title:'Security, Recovery & Reliability Testing',
 sum:'Protecting availability, integrity and confidentiality; recovering from losses; consistent operation over time.',
 body:`
<h3>Security testing</h3>
<p>Evaluates characteristics related to <b>availability, integrity and confidentiality</b> of data and services. Security needs must be known at requirements time.</p>
<ul><li><b>Threats:</b> (i) criminals — damage, theft, denial of service, privacy invasion; (ii) honest developers/maintainers who modify or destroy data through misinformation or lack of knowledge.</li>
<li><b>Sources of damage:</b> viruses, Trojan horses, trap doors, illicit channels.</li>
<li><b>Effects:</b> loss or corruption of information, misinformation, privacy violations, denial of service.</li>
<li><b>Protection mechanisms:</b> passwords, encryption, virus checkers, detecting/removing trap doors.</li>
<li><b>Password questions:</b> min/max length? alphabetic only or mixed? dictionary words allowed? permanent or expiring?</li>
<li><b>Focus areas:</b> password checking, legal and illegal entry with passwords, password expiration, encryption, browsing, trap doors, viruses.</li></ul>
<p>Best approach (if resources permit): a <b>tiger team</b> — outside penetration experts who try to breach the system, after it has been thoroughly tested at all levels.</p>
<h3>Recovery testing</h3>
<p>Subjects the system to <b>losses of resources</b> to see if it recovers properly — vital for transaction systems like online banking. E.g. emulate loss of a device during a transaction: does it return to a known state with no transactions compromised? Automated-recovery systems have multiple CPUs/devices, failure detection and <b>checkpoints</b> that save transactions and states periodically. Focus areas: <b>restart</b> and <b>switch-over</b>. Examine for: <b>loss</b> of transactions, <b>merging</b> of transactions, <b>incorrect</b> transactions, unnecessary <b>duplication</b>.</p>
<h3>Reliability testing</h3>
<p>Checks the software performs <b>consistently without failure for a specified time in a specified environment</b>. Measured by <b>MTBF</b> (mean time between failures), <b>MTTF</b> (mean time to failure), <b>MTTR</b> (mean time to repair), failure rate, availability = MTBF ÷ (MTBF + MTTR). Done with long-duration runs (e.g. acceptance runs of 25 hours), operational-profile usage and random/statistical inputs.</p>`,
 mn:[{hook:'Security goal "CIA" — Confidentiality, Integrity, Availability', text:''},
     {hook:'Damage sources: "Very Tricky Trap Doors Inside" → Viruses, Trojans, Trap doors, Illicit channels', text:''},
     {hook:'Recovery checks: "LMID" — Lost, Merged, Incorrect, Duplicated transactions', text:'Focus: Restart & Switch-over ("R&S").'}],
 dg:[{svg:D.hub('Security testing',['Password checking','Legal/illegal entry','Password expiry','Encryption','Browsing','Trap doors','Viruses','Tiger team']),cap:'Security testing focus areas'},
     {svg:D.flow(['Normal processing + periodic checkpoints','Failure injected (device/power loss)','Detect failure','Restart / switch-over','Return to known state','Check: no lost, merged, incorrect or duplicated transactions'],{cols:3,bw:180,bh:70,size:12}),cap:'Recovery testing flow'}],
 qs:[
  {q:'Explain security testing — threats, sources of damage, focus areas and tiger teams.', m:'Long', a:`<p>Security testing evaluates availability, integrity and confidentiality. Threats: criminals (theft, DoS, privacy invasion) and honest developers making damaging mistakes. Sources: viruses, Trojan horses, trap doors, illicit channels. Effects: loss/corruption of info, misinformation, privacy violations, DoS. Protection: passwords, encryption, virus checkers, trap-door removal. Focus areas: password checking (length, characters, dictionary words, expiry), legal/illegal entry, encryption, browsing, trap doors, viruses. A tiger team of outside penetration experts attacks the fully tested system from a different viewpoint.</p>`},
  {q:'What is recovery testing? What must be examined after recovery?', m:'Short', a:`<p>Subjecting the system to resource losses (e.g. device failure mid-transaction) to verify it returns to a known good state, using checkpoints; focus on restart and switch-over. Examine for lost, merged, incorrect or duplicated transactions.</p>`},
  {q:'How is reliability measured?', m:'Short', a:`<p>By failure-free operation over time: MTBF, MTTF, MTTR, failure rate, and availability = MTBF/(MTBF+MTTR), using long runs with an operational profile.</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'usability', title:'Usability & Accessibility Testing',
 sum:'Seven traits of a good UI and how software is made accessible.',
 body:`
<p><b>Usability</b> is how appropriate, functional and effective the interaction between user and software is. The <b>user interface (UI)</b> is the means by which users interact with a program.</p>
<h3>Seven traits of a good UI (Patton)</h3>
<table><tr><th>Trait</th><th>What to test</th></tr>
<tr><td><b>Follows standards &amp; guidelines</b></td><td>Platform standards (e.g. Windows, Material Design) treated as part of the spec; write test cases from them.</td></tr>
<tr><td><b>Intuitive</b></td><td>Clean, unobtrusive, well organised; obvious what to do next; can back out; inputs acknowledged; menus not too deep; no information overload; help actually helps.</td></tr>
<tr><td><b>Consistent</b></td><td>Within the app and with other software: shortcut keys, menu selections, terminology, audience, button placement and keyboard equivalents.</td></tr>
<tr><td><b>Flexible</b></td><td>Choices — not too many but enough (Windows Calculator: Standard/Scientific views).</td></tr>
<tr><td><b>Comfortable</b></td><td>Appropriateness, good error handling, adequate performance.</td></tr>
<tr><td><b>Correct</b></td><td>Does what it says: marketing differences, language and spelling, bad media, WYSIWYG.</td></tr>
<tr><td><b>Useful</b></td><td>Does each feature contribute to the software's purpose?</td></tr></table>
<h3>Accessibility testing</h3>
<p>Ensuring software is usable by people with disabilities (visual, hearing, motor, cognitive) — often a legal requirement, not just a guideline. Software becomes accessible by (1) using the <b>platform/OS support</b>, or (2) having its own accessibility features specified, programmed and tested. Create test cases specifically for accessibility.</p>
<p><b>Windows accessibility features:</b> StickyKeys, FilterKeys, ToggleKeys, SoundSentry, ShowSounds, High Contrast, MouseKeys, SerialKey. (Android equivalents: TalkBack, font scaling, colour correction, touch-target size, content descriptions.)</p>`,
 mn:[{hook:'UI traits: "Some Indians Can Fly Comfortably, Correctly, Usefully"', letters:[['S','Standards & guidelines'],['I','Intuitive'],['C','Consistent'],['F','Flexible'],['C','Comfortable'],['C','Correct'],['U','Useful']], text:''},
     {hook:'Windows a11y: "Sticky Filter Toggles Sound, Show High Mouse Serial"', text:'StickyKeys, FilterKeys, ToggleKeys, SoundSentry, ShowSounds, High Contrast, MouseKeys, SerialKey.'}],
 dg:D.hub('Good UI',['Follows standards','Intuitive','Consistent','Flexible','Comfortable','Correct','Useful']),
 qs:[
  {q:'Explain the seven traits of a good user interface.', m:'Long', a:`<p>(1) <b>Follows standards/guidelines</b> of the platform; (2) <b>Intuitive</b> — clean, obvious next step, can back out, not too deep, helpful help; (3) <b>Consistent</b> — shortcuts, terminology, button placement; (4) <b>Flexible</b> — reasonable choices (Calculator views); (5) <b>Comfortable</b> — appropriate, good error handling, performance; (6) <b>Correct</b> — no marketing differences, spelling, bad media, WYSIWYG; (7) <b>Useful</b> — every feature contributes to the goal.</p>`},
  {q:'What is accessibility testing? How can software be made accessible?', m:'Short', a:`<p>Testing that people with disabilities can use the software. Either rely on OS/platform accessibility support (StickyKeys, FilterKeys, ToggleKeys, SoundSentry, ShowSounds, High Contrast, MouseKeys, SerialKey) or build, specify and test the app's own accessibility features; write dedicated accessibility test cases.</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'regression', title:'Regression Testing',
 sum:'Re-running impacted tests after changes; types, selection and steps.',
 body:`
<p><b>Regression testing</b> is a (black-box) technique of <b>re-executing the tests impacted by code changes</b> — to make sure fixes or enhancements have not broken existing functionality. Run as often as possible throughout the lifecycle.</p>
<h3>Types</h3>
<ul><li><b>Regression test (normal):</b> verify the build has NOT broken other parts after recent changes for defect fixing or enhancement.</li>
<li><b>Final regression test:</b> validate a build that has not changed for a period before it is deployed/shipped to customers.</li></ul>
<h3>Selecting regression tests</h3>
<ul><li>Needs knowledge of the system and how changes affect existing functionality.</li><li>Areas with <b>frequent defects</b>.</li><li>Areas that have undergone <b>many code changes</b>.</li><li><b>Critical</b> features.</li></ul>
<h3>Steps</h3>
<p>Regression tests are ideal for <b>automation</b> (best ROI):</p>
<ol><li>Select tests for regression.</li><li>Choose the right tool and automate them.</li><li>Verify applications with checkpoints.</li><li>Manage/update regression tests when required.</li><li>Schedule the tests.</li><li>Integrate with the builds (CI).</li><li>Analyse the results.</li></ol>
<p><i>Retesting vs regression:</i> retesting confirms a specific fixed defect is gone; regression checks the fix didn't break anything else.</p>`,
 mn:[{hook:'Selection: "FCC" — Frequent defects, Changed often, Critical features', text:''},
     {hook:'Steps: "Some Cool Vendors Manage Spicy Indian Achaar"', letters:[['S','Select tests'],['C','Choose tool & automate'],['V','Verify with checkpoints'],['M','Manage/update'],['S','Schedule'],['I','Integrate with builds'],['A','Analyse results']], text:''}],
 dg:D.flow(['Select regression tests','Choose tool & automate','Verify with checkpoints','Manage / update','Schedule','Integrate with builds (CI)','Analyse results'],{cols:4,bw:160,loop:true}),
 qs:[
  {q:'What is regression testing? Explain its types, test selection and steps.', m:'Long', a:`<p>Re-executing tests impacted by code changes to ensure nothing previously working is broken. Types: normal regression (after fixes/enhancements) and final regression (on a stable build before shipping). Selection: frequently defective areas, frequently changed code, critical features, knowledge of change impact. Steps: select → automate with suitable tool → verify with checkpoints → manage/update → schedule → integrate with builds → analyse. Ideal for automation due to high ROI.</p>`},
  {q:'Differentiate retesting and regression testing.', m:'Short', a:`<p>Retesting re-runs the failed test to confirm the specific defect is fixed. Regression testing re-runs a wider set of tests to confirm the change didn't introduce new defects elsewhere.</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'acceptance', title:'Alpha, Beta and Acceptance Testing; Role of Use Cases',
 sum:'User evaluation of the software, and how use cases/scenarios drive tests.',
 body:`
<p>However elegant the design, software won't be accepted unless it helps users achieve their goals. Alpha, beta and acceptance tests let <b>users</b> evaluate the software against their expectations.</p>
<h3>Acceptance testing (custom software)</h3>
<ul><li>Done <b>after system testing</b>, planned carefully with client/user input.</li><li>Runs under <b>real-world conditions</b> on operational hardware/software; software should be stressed.</li><li>Continuous systems: run at least a <b>25-hour</b> test cycle with typical working-day conditions; typical and illegal inputs; all major functions. If the suite can't complete, <b>rerun the full set</b> from the start.</li><li>A major milestone: contractual obligations satisfied, often the <b>final payment</b> depends on it.</li><li>Must be <b>rehearsed</b>; clients treated as respected guests and given documents to evaluate results.</li><li>After acceptance the client notes unsatisfied requirements; some may be deleted, modified or added. Then the software is installed at the client site, possibly needing retesting for the client's environment.</li></ul>
<h3>Mass-market (shrink-wrapped) software — two stages</h3>
<table><tr><th></th><th>Alpha test</th><th>Beta test</th></tr>
<tr><td>Where</td><td>At the <b>developer's site</b></td><td>At <b>users' sites</b>, real-world conditions</td></tr>
<tr><td>Who</td><td>Cross-section of potential users + members of the developer organisation</td><td>Cross-section of real users</td></tr>
<tr><td>Control</td><td>Controlled; developers observe and note problems</td><td>Uncontrolled; users report problems</td></tr>
<tr><td>Fixes</td><td>Before beta</td><td>Some in current release, many deferred to next</td></tr></table>
<h3>Role of use cases in testing (scenario testing)</h3>
<p>A <b>use case</b> describes an actor's interaction with the system to achieve a goal (main flow + alternate/exception flows). Each <b>scenario</b> of each use case becomes one or more test cases — <b>use-case-based testing</b> — ensuring tests reflect real user goals and helping acceptance and system tests.</p>
<p><b>Scenario testing</b> uses credible, easy-to-evaluate scenarios: <i>system scenarios</i> and <i>use-case/role-based scenarios</i>. Strategies to create good scenarios: enumerate users, actions and objectives; think like a hacker (abuse scenarios); list system events and handling; list benefits and create end-to-end tasks; read about similar systems; study competitor complaints. Risks: hard when the product is unstable; not designed for coverage; heavily documented and reused repeatedly.</p>`,
 mn:[{hook:'"Alpha At home, Beta Beyond"', text:'Alpha = at the developer\'s place, watched. Beta = out in the users\' world.'},
     {hook:'Acceptance: "25-hour run, Rehearse, Respect the client, Rerun if interrupted"', text:''}],
 dg:[{svg:D.compare({title:'Alpha test',items:['Developer\'s site','Potential users + internal staff','Controlled, developers observe','Before beta']},{title:'Beta test',items:['Users\' own sites','Real users','Uncontrolled, real conditions','Feedback; fixes may go to next release']},{mid:'→'}),cap:'Alpha vs beta'},
     {svg:D.flow(['Use case (actor goal)','Main + alternate + exception flows','Scenarios','Test cases (one+ per scenario)'],{cols:4,bw:150}),cap:'From use cases to test cases'}],
 qs:[
  {q:'Explain alpha, beta and acceptance testing.', m:'Long', a:`<p><b>Acceptance</b> (custom software): after system test, planned with the client, run on operational hardware under real conditions (≥25-hour cycle for continuous systems), typical and illegal inputs, rerun fully if interrupted; it is a contractual milestone (final payment) and must be rehearsed. <b>Alpha</b> (mass market): potential users and internal staff use the product at the developer's site while developers observe. <b>Beta</b>: product sent to a cross-section of users who use it in real working conditions and report problems; fixes may be deferred to next release.</p>`},
  {q:'What is the role of use cases in testing?', m:'Short', a:`<p>Use cases describe how actors achieve goals with main, alternate and exception flows. Each scenario becomes a test case, so tests reflect real user goals, cover alternate/error paths and support system and acceptance testing; they also form scenario-based tests.</p>`},
  {q:'List strategies to create good test scenarios.', m:'Short', a:`<p>Enumerate users, their actions and objectives; think like a hacker for abuse cases; list system events and how they're handled; list benefits and build end-to-end tasks; study similar systems; study competitors' complaints.</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'compat-i18n', title:'Compatibility Testing & Internationalization Testing',
 sum:'Working with other software/platforms and versions; working across languages and regions.',
 body:`
<h3>Compatibility testing</h3>
<p>Checks that software <b>interacts and shares information correctly with other software</b> — on the same computer or across the Internet (e.g. cut text from a web page and paste into a word processor).</p>
<p><b>Focus areas:</b></p>
<ol><li><b>Platform and application versions</b> — choose target platforms/applications (a management decision). <b>Backward compatible</b> = works with <b>previous</b> versions; <b>forward compatible</b> = works with <b>future</b> versions. Testing a new platform: check existing apps still work on it. Equivalence-partition the huge set of combinations by <b>popularity, age, type and manufacturer</b>.</li>
<li><b>Standards and guidelines</b> — <b>high-level</b> (product's general operation, look and feel, supported features, e.g. "Certified for Windows") and <b>low-level</b> (nitty-gritty: file formats, network protocols).</li>
<li><b>Data sharing compatibility</b> — file save/load, file export/import, cut-copy-paste (clipboard).</li></ol>
<h3>Internationalization (i18n) and Localization (L10n)</h3>
<ul><li><b>Internationalization</b> — designing the application so it can be adapted to various languages and regions <b>without code changes</b>.</li>
<li><b>Localization</b> — adapting internationalized software for a specific region/language by adding locale-specific components and translating text.</li></ul>
<p><b>i18n testing</b> verifies the application works uniformly across regions and cultures without breaking functionality or causing data loss/integrity issues. <b>Checklist:</b> works across settings; installation under various settings; works across language and currency settings.</p>
<p><b>i18n entails:</b> Unicode for character rendering and correct string concatenation; support for bidirectional text (markup in DTD); local cultural preferences — date/time formats, calendars/holidays, number formats, sorting, alignment, name and address formats; keeping <b>localizable elements separate from source code</b> (resource files — like Android <code>strings.xml</code>).</p>
<p><b>Globalization</b> = Internationalization + Localization.</p>`,
 mn:[{hook:'Compatibility "PSD" — Platforms/versions, Standards, Data sharing', text:'Backward = <b>B</b>efore (old versions) · Forward = <b>F</b>uture.'},
     {hook:'Partition by "PATM" — Popularity, Age, Type, Manufacturer', text:''},
     {hook:'i18n = 18 letters between i and n; L10n = 10 letters between L and n', text:'i18n = make it <b>ready</b> for any locale; L10n = make it <b>local</b> for one. G11n = both.'}],
 dg:[{svg:D.tree('Compatibility testing',[{t:'Platform & versions',leaves:['Backward','Forward','Multi-platform']},{t:'Standards',leaves:['High-level (look & feel)','Low-level (formats, protocols)']},{t:'Data sharing',leaves:['Save / load','Export / import','Cut, copy, paste']}],{cw:190}),cap:''},
     {svg:D.flow(['Internationalize (design for any locale: Unicode, separate strings)','Localize (translate, local formats)','Globalized product'],{cols:3,bw:190,bh:72}),cap:'Globalization = i18n + L10n'}],
 qs:[
  {q:'Explain compatibility testing and its focus areas.', m:'Long', a:`<p>Checks the software interacts and shares data correctly with other software/platforms. (1) Platform and application versions: backward (previous versions) and forward (future versions) compatibility; partition combinations by popularity, age, type, manufacturer. (2) Standards and guidelines: high-level (look and feel, features) and low-level (file formats, protocols). (3) Data sharing: file save/load, export/import, cut-copy-paste.</p>`},
  {q:'Differentiate internationalization and localization. What does i18n testing check?', m:'Long', a:`<p>i18n designs the product to adapt to any language/region without code change (Unicode, bidi support, locale-aware formats, externalised strings). L10n adapts it to one locale (translation, local formats). i18n testing checks the product works across language, currency, date/number settings and installation settings without data loss or broken functionality; checks sorting, alignment, name/address formats.</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'documentation', title:'Testing Documentation, Recording Test Cases, Reporting & Measuring Success',
 sum:'Documentation plan and testing the docs; test case templates; reports and success measures.',
 body:`
<h3>Testing documentation plan</h3>
<p>A plan for the documents produced during testing (IEEE 829 family): test plan, test design spec, test case spec, test procedure spec, test item transmittal report, <b>test log</b>, <b>test incident report</b>, <b>test summary report</b>. It states who writes each, templates, storage, version control and approvals.</p>
<h3>Recording test cases</h3>
<table><tr><th>Field</th><th>Example</th></tr>
<tr><td>Test case ID</td><td>TC_LOGIN_03</td></tr><tr><td>Requirement / module</td><td>R1 · Login</td></tr><tr><td>Description / objective</td><td>Valid user can log in</td></tr><tr><td>Preconditions</td><td>User registered; app on login screen</td></tr><tr><td>Test data</td><td>user = avik, pwd = Valid@123</td></tr><tr><td>Steps</td><td>1 Enter user 2 Enter password 3 Tap Login</td></tr><tr><td>Expected result</td><td>Dashboard shown</td></tr><tr><td>Actual result / status</td><td>Pass / Fail / Blocked</td></tr><tr><td>Priority, author, date, environment</td><td>High · Tester A · build 2.3</td></tr></table>
<h3>Reporting</h3>
<ul><li><b>Test log</b> — chronological record of test execution.</li><li><b>Incident / defect report</b> — ID, summary, steps, expected vs actual, severity, priority, environment, attachments.</li><li><b>Test summary report</b> — what was tested, deviations, results, open defects, coverage, evaluation and release recommendation.</li></ul>
<h3>Measurement of success</h3>
<p>Testing is successful when the exit criteria are met and it provides measurable confidence: requirement/test coverage achieved; % test cases passed; defects found vs fixed, open critical defects = 0; <b>defect removal efficiency</b> DRE = defects found before release ÷ (before + after release) × 100; defect leakage to customers; schedule and effort adherence; customer satisfaction.</p>
<h3>Testing the documentation (Patton)</h3>
<p>Documentation includes: packaging text and graphics, marketing material, warranty/registration, EULA, labels and stickers, installation/setup instructions, online help, tutorials/wizards/CBT, samples and templates, <b>error messages</b>, disk labels. Check audience, terminology, content, accuracy, step-by-step correctness, figures, samples, spelling.</p>
<p><b>Importance:</b> improves usability, improves reliability, lowers support costs. Best approach: <b>treat the documentation like a user</b> — read carefully, follow every step, examine every figure, try every example; you'll find bugs in both software and docs.</p>
`,
 mn:[{hook:'IEEE 829 docs: "Plan, Design, Case, Procedure, Transmit, Log, Incident, Summary" → "Please Don\'t Cry, Pass The Lovely Indian Sweets"', text:''},
     {hook:'Doc testing benefits "URL" — Usability ↑, Reliability ↑, Lower support cost', text:'And the method: <b>"Be the user"</b> — follow every step.'}],
 dg:D.flow(['Test plan','Test design spec','Test case spec','Test procedure spec','Item transmittal report','Test log','Incident report','Test summary report'],{cols:4,bw:160,title:'IEEE 829 test documentation set'}),
 qs:[
  {q:'What fields are recorded for a test case? Write a sample test case.', m:'Short', a:`<p>ID, requirement/module, objective, preconditions, test data, steps, expected result, actual result, status, priority, author/date, environment. Sample: TC_LOGIN_03 — valid login; precondition user registered; data avik/Valid@123; steps enter user, password, tap Login; expected dashboard; status Pass.</p>`},
  {q:'How is the success of testing reported and measured?', m:'Long', a:`<p>Report through test logs, incident reports and the test summary report (scope, results, deviations, open defects, coverage, release recommendation). Measure by: exit criteria met, requirement coverage, pass percentage, open critical defects, defect find/fix trends, DRE = pre-release defects ÷ (pre + post) × 100, defect leakage, schedule/effort variance and customer satisfaction.</p>`},
  {q:'Why is documentation testing important and how should it be done?', m:'Short', a:`<p>It improves usability and reliability and lowers support costs. Treat the docs like a user: read carefully, follow every step, check every figure and example, verify accuracy, terminology and spelling — this finds bugs in both the software and the docs.</p>`}
 ]}
],
flashcards:[
 ['4 levels of testing','Unit, Integration, System, Acceptance.'],
 ['Goal of integration test','Detect interface defects; assemble units into subsystems/system.'],
 ['OO levels of abstraction','Method → Class → Cluster → System.'],
 ['Unit test planning phases','AID: Approach & risks → Identify features → add Detail.'],
 ['Test harness','Auxiliary code: drivers (call the unit) + stubs (replace called modules).'],
 ['Driver vs stub','Driver calls the unit from above; stub stands in for a module below.'],
 ['When can unit tests start?','Unit available, cases designed & reviewed, harness ready.'],
 ['Reasons for unit test failure','Code, test case spec, procedure execution, environment, unit design.'],
 ['Top-down integration needs','Stubs.'],
 ['Bottom-up integration needs','Drivers.'],
 ['OO integration unit','Cluster of cooperating classes.'],
 ['Cluster test plan (Murphy)','Dependent clusters, functionality description, list of classes, cluster test cases.'],
 ['System test types','Functional, Performance, Stress, Configuration, Security, Recovery (+ reliability, usability, regression).'],
 ['Stress testing','Load beyond maximum to break the system; finds races, deadlocks, depletion.'],
 ['Configuration test operations','Permute device positions; induce single & multiple malfunctions.'],
 ['Security sources of damage','Viruses, Trojan horses, trap doors, illicit channels.'],
 ['Tiger team','Outside penetration experts who try to breach security.'],
 ['Recovery testing checks for','Lost, merged, incorrect, duplicated transactions; restart & switch-over.'],
 ['7 UI traits','Standards, Intuitive, Consistent, Flexible, Comfortable, Correct, Useful.'],
 ['Regression test selection','Frequent-defect areas, frequently changed code, critical features.'],
 ['Alpha vs beta','Alpha at developer site (observed); beta at user sites (real conditions).'],
 ['Acceptance test duration (continuous systems)','At least a 25-hour cycle.'],
 ['Backward vs forward compatibility','Backward = works with previous versions; forward = with future versions.'],
 ['i18n vs L10n','i18n = design to adapt without code change; L10n = adapt for one locale.'],
 ['Documentation testing approach','Treat the docs like a user — follow every step.'],
 ['DRE formula','Defects before release ÷ (before + after) × 100.']
],
quiz:[
 {q:'Which level primarily targets interface defects between units?',o:['Integration','Unit','System','Acceptance'],a:0,why:'Integration tests investigate component interactions.'},
 {q:'Top-down integration requires:',o:['Stubs','Drivers','No auxiliary code','Only mocks of the UI'],a:0,why:'Lower modules not yet integrated are replaced by stubs.'},
 {q:'Bottom-up integration requires:',o:['Drivers','Stubs','A tiger team','Beta users'],a:0,why:'Drivers call the lowest-level modules.'},
 {q:'A stub at its simplest level:',o:['Displays a message that it was called','Calls the target unit','Passes inputs from a table','Displays output parameters'],a:0,why:'Calling the target unit is a driver function.'},
 {q:'Which is NOT a reason for a unit failing a test?',o:['Customer changed pricing plan','Fault in test case specification','Fault in test environment','Fault in unit design'],a:0,why:'Reasons: code, test spec, procedure execution, environment, design.'},
 {q:'In OO systems, the integration unit is usually a:',o:['Cluster','Method','Thread of control in the OS','Package manager'],a:0,why:'Clusters of cooperating classes.'},
 {q:'An OS required to handle 10 interrupts/sec is given 20/sec. This is:',o:['Stress testing','Configuration testing','Usability testing','Alpha testing'],a:0,why:'Loading beyond capacity to break the system.'},
 {q:'Swapping printer A and B positions is part of:',o:['Configuration testing','Recovery testing','Regression testing','Security testing'],a:0,why:'Rotate/permute device positions.'},
 {q:'Which is a source of security damage listed in the notes?',o:['Trap doors','Checkpoints','Stubs','Clusters'],a:0,why:'Viruses, Trojan horses, trap doors, illicit channels.'},
 {q:'A tiger team is:',o:['Outside penetration experts','The QA manager\'s team','Beta testers','A group of developers doing buddy testing'],a:0,why:'They attack security from a fresh viewpoint.'},
 {q:'Recovery testing focuses on:',o:['Restart and switch-over','Look and feel','Translation','Code coverage'],a:0,why:'And checking for lost/merged/incorrect/duplicate transactions.'},
 {q:'Windows Calculator\'s Standard and Scientific views illustrate which UI trait?',o:['Flexible','Correct','Consistent','Intuitive'],a:0,why:'Flexibility = sensible choices.'},
 {q:'StickyKeys and High Contrast relate to:',o:['Accessibility','Stress testing','Compatibility','Recovery'],a:0,why:'Windows accessibility features.'},
 {q:'Regression testing is best suited to:',o:['Automation','Monkey testing','Inspection','Alpha testing only'],a:0,why:'Repeated runs give the best automation ROI.'},
 {q:'Alpha testing takes place:',o:['At the developer\'s site','At customers\' sites','Only in production','During code review'],a:0,why:'Beta is at users\' sites.'},
 {q:'If an acceptance test suite cannot complete, the notes say to:',o:['Rerun the full set from the start','Skip the remaining tests','Run only failed tests','Switch to beta'],a:0,why:'Partial runs are not accepted.'},
 {q:'Software that works with previous versions is:',o:['Backward compatible','Forward compatible','Localized','Internationalized'],a:0,why:'Backward = before.'},
 {q:'Keeping translatable strings separate from source code supports:',o:['Internationalization','Stress testing','Defect bash','Pair testing'],a:0,why:'i18n prepares software for localization without code changes.'},
 {q:'One tester executes while another records notes on the same module:',o:['Pair testing','Buddy testing','Monkey testing','Beta testing'],a:0,why:'Buddy = developer + tester.'},
 {q:'Testing all classes needed for one use case together is:',o:['Thread-based testing','Use-based testing','Sequence-diagram testing','Big-bang'],a:0,why:'Use-based tests interfaces level by level.'},
 {q:'Which document records a failed test with details of deviation?',o:['Test incident report','Test plan','Test transmittal report','Use case'],a:0,why:'Incident report gives clues to developers.'},
 {q:'The best approach to documentation testing is to:',o:['Treat it like a user and follow every step','Spell-check only','Skip it if the software works','Let marketing review it'],a:0,why:'You find bugs in both docs and software.'}
],
revision:`
<div class="two"><div>
<h3>Levels</h3><ul><li>Unit (component) → Integration (interfaces) → System (whole + quality) → Acceptance (customer).</li>
<li>Procedural: function → subsystem → system. OO: method → class → cluster → system.</li></ul>
<h3>Unit test</h3><ul><li>Planning AID: Approach/risks → Identify features → add Detail.</li>
<li>Harness: driver (calls) + stub (stands in). 4 functionality levels each.</li>
<li>Start when: unit available, cases reviewed, harness ready.</li>
<li>Failure causes: code, test spec, procedure, environment, design.</li>
<li>Class issues: adequacy, states, retest dependants/subclasses, retest inherited/overridden.</li></ul>
<h3>Integration</h3><ul><li>Top-down → stubs; bottom-up → drivers; big-bang; sandwich.</li><li>OO → clusters (interclass). Plan: structure charts, state charts, data dictionaries, interface & data-flow descriptions, order of integration.</li></ul>
</div><div>
<h3>System tests — "Funny People Should Carry Some Rice"</h3><ul>
<li><b>Functional</b>: legal in, illegal out, all outputs, states, functions.</li>
<li><b>Performance</b>: quantified response/throughput; tuning.</li>
<li><b>Stress</b>: break it (10 → 20 interrupts/s).</li>
<li><b>Configuration</b>: permute devices, induce faults.</li>
<li><b>Security</b>: CIA; viruses, Trojans, trap doors, illicit channels; tiger team.</li>
<li><b>Recovery</b>: restart, switch-over; no lost/merged/incorrect/duplicate.</li>
<li><b>Reliability</b>: MTBF, MTTR, availability.</li></ul>
<h3>Others</h3><ul>
<li>Usability: Standards, Intuitive, Consistent, Flexible, Comfortable, Correct, Useful.</li>
<li>Regression: select (frequent defects, changed, critical) → automate → … → analyse.</li>
<li>Alpha (dev site) / Beta (user site) / Acceptance (25-hr, contractual).</li>
<li>Compatibility: platforms/versions (backward/forward), standards (high/low), data sharing.</li>
<li>i18n (ready for any locale) vs L10n (one locale).</li>
<li>Docs: log, incident, summary report; DRE; treat docs like a user.</li></ul>
</div></div>`
});
})();
