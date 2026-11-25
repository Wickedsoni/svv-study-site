/* Unit 3 additions from "21CSC404T SVV Master Notes, Unit 3 (Levels of Testing)" (Nov 2026 upload). */
SVV.extend(3, {
news:'V-model pairing, entry/exit per level, test doubles, A–F integration order, Little\'s law, pairwise configuration testing, security (CIA + OWASP), RTO/RPO, MTBF/availability maths, regression types and APFD, alpha vs beta table, a new use-case → test-case topic (ATM), pseudo-localisation, DDP/DRE measures, and "common mistakes" on the revision sheet.',
add:{
/* ---------------------------------------------------------------- */
levels:{
 body:`
<h3>The four standard levels at a glance</h3>
<table><tr><th>Level</th><th>Test object</th><th>Test basis</th><th>Done by</th><th>Techniques</th><th>Environment</th></tr>
<tr><td><b>Unit</b></td><td>Function, method, class, module in isolation</td><td>Detailed design, code</td><td>Developers</td><td>White box (statement, branch, data-flow) + BVA/ECP on inputs</td><td>Developer machine + harness (drivers, stubs, mocks)</td></tr>
<tr><td><b>Integration</b></td><td>Interfaces between units/subsystems</td><td>Architecture, interface specs, sequence diagrams</td><td>Developers + integration testers</td><td>Interface tests, black box on combined modules</td><td>Integration environment</td></tr>
<tr><td><b>System</b></td><td>The complete integrated product</td><td>SRS, use cases, system design</td><td>Independent test team</td><td>Black box: functional + non-functional</td><td>Production-like</td></tr>
<tr><td><b>Acceptance</b></td><td>Product in the customer's setting</td><td>User requirements, business processes, contract</td><td>Customers / users (+ testers)</td><td>Scenario / use-case / business-process tests</td><td>Customer or near-production</td></tr></table>
<p><b>Six reasons for separate levels:</b> different defect types show at different levels; cheaper to diagnose small pieces; early feedback; clear ownership; each level needs a different environment; best technique per level gives more coverage per hour.</p>
<h3>V-model pairing</h3>
<table><tr><th>Development phase (left arm)</th><th>Verified by (right arm)</th><th>What the pairing means</th></tr>
<tr><td>Requirements analysis</td><td>Acceptance test</td><td>Acceptance criteria written while requirements are captured</td></tr>
<tr><td>System design</td><td>System test</td><td>System test cases designed from the specification</td></tr>
<tr><td>Architectural (high-level) design</td><td>Integration test</td><td>Integration plan follows module structure and interfaces</td></tr>
<tr><td>Module (low-level) design</td><td>Unit test</td><td>Unit tests designed from the detailed design</td></tr>
<tr><td>Coding (bottom of the V)</td><td>Static reviews / analysis</td><td>Code is reviewed before it is tested</td></tr></table>
<p>Strength: V&amp;V runs in parallel with development. Weakness: rigid, assumes stable requirements; agile teams run the same levels in short cycles with CI.</p>
<h3>Test level vs test type</h3>
<p>A <b>level</b> says <i>where</i> in the structure we test; a <b>type</b> says <i>what quality</i> we test. Types cut across levels.</p>
<table><tr><th>Type</th><th>Question</th><th>Applies at</th></tr>
<tr><td>Functional</td><td>Does it do what the requirements say?</td><td>All levels</td></tr>
<tr><td>Non-functional</td><td>How well? (performance, security, usability, reliability)</td><td>Mostly system and acceptance</td></tr>
<tr><td>Structural (white-box coverage)</td><td>Has the code been exercised enough?</td><td>Unit and integration</td></tr>
<tr><td>Change-related</td><td>Did the fix work, did it break anything? (confirmation + regression)</td><td>All levels</td></tr></table>
<h3>Entry and exit criteria per level</h3>
<table><tr><th>Level</th><th>Entry</th><th>Exit</th></tr>
<tr><td>Unit</td><td>Code compiles, passes static analysis</td><td>Agreed statement/branch coverage, all unit tests pass</td></tr>
<tr><td>Integration</td><td>Units passed unit test, under configuration control</td><td>All planned interfaces exercised, no open critical interface defects</td></tr>
<tr><td>System</td><td>Integration complete, stable build, environment ready</td><td>All planned tests run, pass-rate and defect-arrival targets met</td></tr>
<tr><td>Acceptance</td><td>System-test exit met, user docs ready</td><td>Customer sign-off against acceptance criteria</td></tr></table>`,
 mn:[{hook:'V-model pairs: "Really Smart Architects Make Code"', letters:[['R','Requirements ↔ Acceptance'],['S','System design ↔ System test'],['A','Architecture ↔ Integration'],['M','Module design ↔ Unit'],['C','Code (bottom) ↔ reviews']], text:'Read down the left arm; each word pairs with the test level directly opposite on the right arm, climbing back up.'},
     {hook:'Level = WHERE, Type = WHAT', text:'"Where is it?" → unit / integration / system / acceptance. "What quality?" → functional, non-functional, structural, change-related.'}],
 qs:[
  {q:'Explain the levels of testing with the V-model. State the goal, test basis, owner and typical defects at each level.', m:'Long', a:`<p>Draw the V: Requirements ↔ Acceptance, System design ↔ System test, Architecture ↔ Integration, Module design ↔ Unit, Coding at the bottom (reviews). <b>Unit</b>: tests one function/class in isolation from the detailed design, by developers, white box + BVA/ECP, finds logic, boundary and error-handling defects. <b>Integration</b>: tests interfaces from the architecture and interface specs, by developers/integration testers, finds parameter mismatch, data-format, protocol and timing defects. <b>System</b>: whole product against the SRS/use cases, by an independent team, black box functional and non-functional (performance, security, usability), finds end-to-end and quality-attribute defects. <b>Acceptance</b>: customer validates against business needs/contract, finds requirement mismatches. Mention entry/exit criteria per level and that test design for each level starts when its paired phase starts.</p>`},
  {q:'Differentiate a test level from a test type with two examples of each.', m:'Short', a:`<p>A level is a stage in the structure where testing is organised (unit, integration, system, acceptance). A type targets a quality characteristic and can be applied at several levels (functional, performance/security, structural coverage, regression). E.g. performance testing is a type usually done at system level but can also be done on a single component.</p>`}
 ]},
/* ---------------------------------------------------------------- */
'unit-testing':{
 body:`
<h3>What is checked in a unit (Pressman / Burnstein checklist)</h3>
<table><tr><th>Area</th><th>Example tests</th></tr>
<tr><td>Functionality</td><td>Correct output for typical inputs; ECP and BVA on parameters</td></tr>
<tr><td>Interface</td><td>Number, order, type and units of parameters; return values; global data touched</td></tr>
<tr><td>Local data structures</td><td>Initialisation, overflow, wrong type, wrong index, state kept between calls</td></tr>
<tr><td>Boundary conditions</td><td>Loop limits, array ends, empty and full structures</td></tr>
<tr><td>Independent paths</td><td>Every branch and basis path exercised</td></tr>
<tr><td>Error handling</td><td>Exceptions raised/caught, messages, clean-up, failed resource requests</td></tr>
<tr><td>Resources</td><td>Files closed, memory and locks released</td></tr>
<tr><td>Performance (optional)</td><td>Execution time of critical algorithms</td></tr></table>
<p>For OO code the unit is usually a <b>class</b>: test each method and <i>sequences</i> of calls that move the object through its states (inheritance and polymorphism included).</p>
<h3>Planning unit tests: Burnstein's three iterations</h3>
<ol><li><b>Describe the approach and risks</b>: critical units, techniques, coverage goals, tools/harness, risks (new technology, complex logic, shared units).</li>
<li><b>Identify unit features to test</b>: functions and conditions of each unit from the design; mark high-risk ones.</li>
<li><b>Add levels of detail</b>: concrete cases, data, expected results, environment, stubs/drivers, schedule, responsibilities.</li></ol>
<p><b>Unit test plan contents:</b> scope; approach and coverage criteria (e.g. 100% statement, 90% branch); test cases and data; harness design; entry/exit, suspension/resumption; schedule and responsibilities; how results and defects are recorded; risks.</p>
<h3>TDD in one line</h3><p><b>Red</b> (write a failing test) → <b>Green</b> (minimal code to pass) → <b>Refactor</b> (clean up, tests stay green).</p>`,
 mn:[{hook:'Unit checklist: "A FIL-BIER Party" (filter beer)', letters:[['F','Functionality'],['I','Interface'],['L','Local data structures'],['B','Boundary conditions'],['I','Independent paths'],['E','Error handling'],['R','Resources'],['P','Performance (optional)']], text:'Eight things to check inside every unit.'},
     {hook:'Burnstein\'s planning = "A-F-D": Approach → Features → Detail', text:'Three passes, each adding detail as the design matures.'}],
 qs:[
  {q:'Define unit testing and list two things it checks.', m:'Short', a:`<p>Testing the smallest independently testable piece (function, method, class) in isolation from the rest of the system, normally by the developer using a harness. It checks e.g. correct output for typical and boundary inputs, and correct error handling (exceptions raised/caught); also interfaces, local data structures and independent paths.</p>`},
  {q:'Explain how unit tests are planned (Burnstein) and list the contents of a unit test plan.', m:'Long', a:`<p>Three iterations: (1) describe the approach and risks (critical units, white/black box techniques, coverage goals, tools and harness, risks); (2) identify unit features to be tested from the design, marking high-risk ones; (3) add detail: test cases, data, expected results, environment, stubs/drivers, schedule, responsibilities. Plan contents: scope, approach + coverage criteria (e.g. 100% statement, 90% branch), test cases/data, harness design, entry/exit and suspension/resumption criteria, schedule/resources, procedure for recording results and defects, risks and contingencies. Add the FIL-BIER-P checklist of what is tested inside a unit.</p>`}
 ]},
/* ---------------------------------------------------------------- */
harness:{
 body:`
<h3>Test doubles and the harness: who replaces whom</h3>
<table><tr><th>Element</th><th>Role</th><th>Example</th></tr>
<tr><td><b>Driver</b></td><td>Replaces the <b>caller</b>: sets up inputs, calls the unit, collects and compares outputs</td><td>A test method that calls <code>computeTax(salary)</code> with 20 values</td></tr>
<tr><td><b>Stub</b></td><td>Replaces a <b>called</b> module not yet written/wanted; returns canned answers</td><td><code>getTaxRate()</code> that always returns 0.10</td></tr>
<tr><td><b>Mock</b></td><td>A stub that also <b>verifies how it was called</b> (args, count, order)</td><td>Mail service verified to be called once with the right address</td></tr>
<tr><td><b>Fake</b></td><td>Simplified working implementation</td><td>In-memory database instead of the real one</td></tr>
<tr><td><b>Spy</b></td><td>Wraps a real object and records interactions</td><td>Logging wrapper around a real service</td></tr>
<tr><td><b>Fixture</b></td><td>Known starting state and data, plus teardown</td><td>Records created before each test, deleted after</td></tr></table>
<h3>Worked example: stub + driver (Kotlin / JUnit 5)</h3>
<pre><code>// Unit under test
fun netSalary(gross: Double, rates: RateService): Double {
    require(gross &gt;= 0) { "gross must be non-negative" }
    return gross - gross * rates.rateFor(gross)      // called module
}
// Stub for the called module
class StubRate : RateService { override fun rateFor(gross: Double) = 0.10 }

// Driver = the test class
class NetSalaryTest {
    @Test fun typical()       = assertEquals(900.0, netSalary(1000.0, StubRate()))
    @Test fun zeroBoundary()  = assertEquals(0.0,   netSalary(0.0, StubRate()))
    @Test fun negativeRejected() {
        assertThrows&lt;IllegalArgumentException&gt; { netSalary(-1.0, StubRate()) }
    }
}</code></pre>
<p>The stub isolates <code>netSalary</code> from the real rate service, so a failure is a defect in the unit, not the service. (The notes show the same example in Python/pytest.)</p>
<h3>Running unit tests: six steps</h3>
<ol><li><b>Prepare</b>: compile with warnings, static analysis, build harness and fixtures.</li>
<li><b>Execute</b> each case: set up fixture → call via driver → capture output and side effects → compare → tear down. Tests independent and order-free.</li>
<li><b>Measure coverage</b> (JaCoCo, gcov, Coverage.py) and add tests for uncovered branches.</li>
<li><b>Automate</b> in CI on every commit; failures break the build.</li>
<li><b>Handle failures</b>: decide whether the defect is in the unit, the test, the stub or the spec; fix; rerun the whole suite.</li>
<li><b>Stop</b> when exit criteria are met.</li></ol>
<h3>Recording results</h3>
<p>Test log (date, tester, build, case ID, actual, pass/fail), unit test report (planned/run/passed/failed, coverage, defects by type), defect records, traceability.</p>
<table><tr><th>Test ID</th><th>Unit</th><th>Input</th><th>Expected</th><th>Actual</th><th>Status</th><th>Defect</th></tr>
<tr><td>UT-01</td><td>netSalary</td><td>1000</td><td>900</td><td>900</td><td>Pass</td><td></td></tr>
<tr><td>UT-02</td><td>netSalary</td><td>0</td><td>0</td><td>0</td><td>Pass</td><td></td></tr>
<tr><td>UT-03</td><td>netSalary</td><td>-1</td><td>exception</td><td>none raised</td><td>Fail</td><td>D-014</td></tr></table>
<p><b>Frameworks:</b> JUnit, TestNG (Java/Kotlin), pytest, unittest (Python), NUnit, xUnit (.NET), Google Test (C++), Jest, Mocha (JS); mocking with Mockito / MockK / unittest.mock.</p>
<p><b>Pitfalls:</b> over-mocking (tests restate the implementation), brittle tests tied to internals, ignoring failures, chasing coverage without assertions.</p>`,
 mn:[{hook:'"The DRIVER drives the unit; the STUB sits under it"', text:'Driver = replaces the module <b>above</b> (it calls the unit). Stub = replaces the module <b>below</b> (the unit calls it). Top-down needs stubs; bottom-up needs drivers.'},
     {hook:'Test doubles: "Dumb Students Make Fake Spies"', letters:[['D','Dummy (passed, never used)'],['S','Stub (canned answers)'],['M','Mock (verifies calls)'],['F','Fake (light working version)'],['S','Spy (records real calls)']], text:''}],
 qs:[
  {q:'What are a driver and a stub? Give one use of each.', m:'Short', a:`<p>A <b>driver</b> replaces the calling (higher) module: it sets up inputs, calls the unit and checks outputs; used in bottom-up integration and in every unit test (the test method is the driver). A <b>stub</b> replaces a called (lower) module that is unavailable, returning canned answers; used in top-down integration, e.g. <code>getTaxRate()</code> returning 0.10.</p>`},
  {q:'Describe unit testing and the test harness. Write the driver and stub for a function that computes a discount and design six test cases.', m:'Long', a:`<p>Explain unit testing (smallest unit, isolation, developer, white box + BVA/ECP) and the harness (driver, stub, mock, fake, spy, fixture). Example: <code>discount(amount, tierService)</code> where amount ≥ 500 gets the tier rate. Stub: <code>tierService.rate()</code> returns 0.10. Driver: test class. Six cases: amount 1000 → 100; amount 500 (boundary) → 50; amount 499.99 → 0; amount 0 → 0; amount −1 → exception; stub returning 0 → 0 discount. Record results in a log table (ID, input, expected, actual, status, defect ID) and measure branch coverage.</p>`}
 ]},
/* ---------------------------------------------------------------- */
integration:{
 body:`
<h3>Typical integration defects</h3>
<table><tr><th>Defect</th><th>Example</th></tr>
<tr><td>Parameter mismatch</td><td>Argument order/type/number wrong; metres passed where feet expected</td></tr>
<tr><td>Data format / encoding</td><td>DD/MM vs MM/DD; character set; byte order</td></tr>
<tr><td>Interface protocol</td><td>Wrong message sequence, missing handshake, wrong timeout</td></tr>
<tr><td>Incorrect assumptions</td><td>Callee assumes non-null; caller assumes callee never fails</td></tr>
<tr><td>Shared data / global state</td><td>Two modules corrupt the same global or table</td></tr>
<tr><td>Resource conflicts / timing</td><td>Deadlock, race, connection pool exhausted</td></tr>
<tr><td>Error propagation</td><td>Exception swallowed or mishandled by the next module</td></tr>
<tr><td>Missing / unexpected functionality</td><td>Called function absent or does more than documented</td></tr></table>
<h3>Worked example: module tree A–F</h3>
<p>A calls B and C; B calls D and E; C calls F.</p>
<table><tr><th>Strategy</th><th>Order</th><th>Needs</th></tr>
<tr><td><b>Top-down (depth-first)</b></td><td>A (stubs B, C) → add B (stubs D, E) → add D → add E → add C (stub F) → add F</td><td>Stubs for B, C, D, E, F (replaced progressively)</td></tr>
<tr><td><b>Bottom-up</b></td><td>D with driver; E with driver; cluster {B, D, E} with driver for A; F with driver; cluster {C, F} with driver; finally A + B + C</td><td>One driver per cluster</td></tr>
<tr><td><b>Sandwich</b></td><td>A and the {B, C} layer top-down (stubs for D, E, F) <i>while</i> D, E, F are tested bottom-up with drivers; then combine</td><td>Both</td></tr>
<tr><td><b>Big bang</b></td><td>All six at once</td><td>Nothing, but failures hard to localise</td></tr></table>
<h3>Two more strategies in the notes</h3>
<ul><li><b>Incremental / continuous integration</b>: integrate each new or changed unit as soon as it passes unit tests; automated build + smoke test per commit. Immediate feedback, small search space; needs automation discipline.</li>
<li><b>Risk-based / thread-based</b>: integrate the riskiest components or the modules for one end-to-end function first.</li></ul>
<p><b>Smoke test (build verification test)</b>: a short set of critical tests after every build to confirm it is stable enough for deeper testing.</p>
<h3>Designing integration tests</h3>
<ol><li>Identify interfaces (call graph, sequence diagrams, APIs, files, messages, DB access).</li>
<li>Per interface: valid data passing; boundary/invalid parameters (ECP/BVA at the interface); call sequences and state; error returns, timeouts, retries; data conversion (units, formats, precision).</li>
<li>Interaction threads end-to-end (place order → reserve stock → charge card).</li>
<li>Data-flow across modules (defined in one, used in another).</li>
<li>Non-functional checks at interfaces (response time, resource release).</li>
<li>Regression after each integration step.</li></ol>
<table><tr><th>ID</th><th>Interface</th><th>Test</th><th>Expected</th></tr>
<tr><td>IT-01</td><td>Order → Inventory</td><td>Reserve 5 units, 5 in stock</td><td>Succeeds; stock 0</td></tr>
<tr><td>IT-02</td><td>Order → Inventory</td><td>Reserve 6, only 5 in stock</td><td>Error code; order not created</td></tr>
<tr><td>IT-03</td><td>Order → Payment</td><td>Amount 100.50 rupees</td><td>Charged 100.50, not 10050 paise</td></tr>
<tr><td>IT-04</td><td>Order → Payment</td><td>Payment service times out</td><td>Order pending, retried, no double charge</td></tr>
<tr><td>IT-05</td><td>Order → Notification</td><td>Order confirmed</td><td>Exactly one email queued, correct address</td></tr></table>
<p><b>Microservices:</b> add <b>contract tests</b> (consumer and provider agree on request/response formats, e.g. Pact) and test against sandboxes or service virtualisation.</p>
<h3>Integration test plan contents</h3>
<p>Scope and build order; chosen strategy and why; approach, techniques, tools; stubs/drivers/simulators with owners and dates; environment and configuration management; entry (units passed, under version control, interfaces frozen) and exit criteria (all interfaces exercised, no open critical interface defects); schedule; defect handling and metrics (defects per interface); risks (late units, unstable interfaces).</p>
<p><b>Choosing:</b> top-down when architecture is the main risk; bottom-up when low-level components are critical or the top is late; sandwich for large layered systems; CI for almost every modern project; big bang only for tiny systems.</p>`,
 mn:[{hook:'"Top needs Stubs, Bottom needs Drivers" → "TS-BD" (Tea Spoon, Big Dish)', text:'Top-down builds from the top, so lower modules are missing → stubs. Bottom-up builds from the leaves, so callers are missing → drivers. Sandwich = both.'},
     {hook:'Integration defects: "PDP-IS-REM"', letters:[['P','Parameter mismatch'],['D','Data format'],['P','Protocol'],['I','Incorrect assumptions'],['S','Shared data'],['R','Resource / timing'],['E','Error propagation'],['M','Missing functionality']], text:'"PDP is REM": the interface is in REM sleep and dreams up defects.'}],
 dg:{svg:D.tree('Module A (top)',[{t:'B',leaves:['D','E']},{t:'C',leaves:['F']}],{cw:200}),cap:'Module tree used in the worked example. Top-down: A → B → D → E → C → F with stubs. Bottom-up: {D, E} → B, {F} → C, then A, with drivers.'},
 qs:[
  {q:'Compare integration strategies for a system with modules A to F (A calls B, C; B calls D, E; C calls F). Give the integration order for top-down, bottom-up and sandwich, and list the stubs and drivers needed.', m:'Long', a:`<p>Draw the tree. <b>Top-down depth-first</b>: A (stubs B, C) → B (stubs D, E) → D → E → C (stub F) → F; stubs B, C, D, E, F; tests control flow early, many stubs, low-level utilities late. <b>Bottom-up</b>: D and E with drivers → cluster {B, D, E} with a driver for A → F with driver → {C, F} with driver → A with B and C; one driver per cluster; no stubs, critical low-level modules tested early, no working system until the end. <b>Sandwich</b>: top layer (A, B, C) top-down with stubs for D, E, F while D, E, F are tested bottom-up with drivers, then combine; parallel work, middle layer tested late. Mention big bang (no stubs/drivers, hard to localise) and CI (integrate each unit as it passes, smoke test per build). Conclude with when to choose each.</p>`},
  {q:'List any six typical integration defects with an example of each.', m:'Short', a:`<p>Parameter mismatch (metres vs feet); data format (DD/MM vs MM/DD); protocol error (missing handshake); incorrect assumption (callee assumes non-null); shared global state corrupted; timing/resource conflict (deadlock, pool exhausted); error propagation (exception swallowed); missing functionality.</p>`},
  {q:'Distinguish top-down and bottom-up integration testing.', m:'Short', a:`<p>Top-down starts at the main control module and adds lower modules one at a time using <b>stubs</b>; gives an early working skeleton and tests the design early, but needs many stubs and tests low-level modules late. Bottom-up starts at the leaves using <b>drivers</b> and combines clusters upward; no stubs, critical low-level modules tested early and failures easy to localise, but no working system until the end and top-level design flaws are found late.</p>`}
 ]},
/* ---------------------------------------------------------------- */
'system-tests':{
 body:`
<h3>System test families</h3>
<table><tr><th>Category</th><th>Types</th><th>Question</th></tr>
<tr><td>Functional</td><td>Requirement, use-case, business-process tests</td><td>Does it do the right things?</td></tr>
<tr><td>Performance family</td><td>Performance, load, stress, volume, endurance</td><td>How fast? How much? What breaks?</td></tr>
<tr><td>Environment</td><td>Configuration, compatibility, installation</td><td>Works on every supported setup?</td></tr>
<tr><td>Protection</td><td>Security, recovery, reliability</td><td>Safe? Survives failure?</td></tr>
<tr><td>User experience</td><td>Usability, accessibility, localisation</td><td>Can people use it?</td></tr>
<tr><td>Change</td><td>Regression</td><td>Did anything else break?</td></tr>
<tr><td>Stakeholder</td><td>Alpha, beta, acceptance</td><td>Does it satisfy users and customer?</td></tr></table>
<p><b>Functional system testing</b> covers: requirements-based tests with traceability, end-to-end business flows (register → search → order → pay → ship → return), use-case scenarios, data and state tests, external interfaces (payment gateway, email, third-party APIs) and negative tests.</p>
<h3>Performance measures</h3>
<table><tr><th>Measure</th><th>Meaning</th></tr>
<tr><td>Response time</td><td>Request → response (average, 90th/95th percentile, max)</td></tr>
<tr><td>Throughput</td><td>Transactions/requests per second</td></tr>
<tr><td>Resource utilisation</td><td>CPU, memory, disk, network on servers</td></tr>
<tr><td>Concurrency</td><td>Simultaneous users/sessions supported</td></tr>
<tr><td>Error rate</td><td>% failed or timed-out requests</td></tr>
<tr><td>Scalability</td><td>How performance changes as load or resources grow</td></tr></table>
<p><b>Varieties:</b> <b>load</b> (expected normal and peak), <b>stress</b> (beyond peak), <b>volume</b> (huge data), <b>endurance/soak</b> (normal load for hours/days → memory leaks), <b>spike</b> (sudden rise and fall), <b>scalability</b> (add servers, measure gain).</p>
<h3>Little's law (users ↔ throughput)</h3>
<p class="formula">X = N ÷ (R + Z)   (X throughput, N concurrent users, R response time, Z think time)</p>
<p><b>Example:</b> 500 users, R = 2 s, Z = 8 s → X = 500 ÷ 10 = <b>50 requests/s</b>. To reach a required 80 req/s at the same R and Z you need N = 80 × 10 = <b>800 virtual users</b>.</p>
<p><b>Performance test process:</b> define requirements/criteria → production-like environment + realistic data → workload model (mix, users, think time, ramp-up) → script with a tool (JMeter, Gatling, k6, LoadRunner, Locust) → execute ramp-up / steady / ramp-down while monitoring → analyse bottlenecks (DB queries, locks, memory, thread pools), tune, retest → report graphs against criteria.</p>
<h3>Load vs stress</h3>
<table><tr><th></th><th>Load testing</th><th>Stress testing</th></tr>
<tr><td>Load level</td><td>Up to expected peak</td><td>Beyond peak until failure</td></tr>
<tr><td>Aim</td><td>Verify requirements are met</td><td>Find limits and failure behaviour</td></tr>
<tr><td>Expected result</td><td>Acceptable response times</td><td>Controlled (graceful) failure and recovery</td></tr></table>
<p>Stress conditions: many times normal users, low memory, full disk, saturated network, high CPU, huge inputs, a dependent service failing at peak. Stress exposes races, leaks, deadlocks, lost transactions.</p>
<h3>Configuration testing and pairwise selection</h3>
<p>3 OS × 3 browsers × 3 databases = 27 combinations. Reduce with usage data and risk, equivalence partitioning of versions, and <b>pairwise (all-pairs)</b> testing: every pair of values appears in at least one test. Most configuration defects involve one or two factors, so 9 rows (orthogonal array) give high coverage:</p>
<table><tr><th>#</th><th>OS</th><th>Browser</th><th>Database</th></tr>
<tr><td>1</td><td>Windows</td><td>Chrome</td><td>MySQL</td></tr><tr><td>2</td><td>Windows</td><td>Firefox</td><td>PostgreSQL</td></tr><tr><td>3</td><td>Windows</td><td>Edge</td><td>Oracle</td></tr>
<tr><td>4</td><td>macOS</td><td>Chrome</td><td>PostgreSQL</td></tr><tr><td>5</td><td>macOS</td><td>Firefox</td><td>Oracle</td></tr><tr><td>6</td><td>macOS</td><td>Edge</td><td>MySQL</td></tr>
<tr><td>7</td><td>Linux</td><td>Chrome</td><td>Oracle</td></tr><tr><td>8</td><td>Linux</td><td>Firefox</td><td>MySQL</td></tr><tr><td>9</td><td>Linux</td><td>Edge</td><td>PostgreSQL</td></tr></table>
<p>Remove impossible combinations first; tools like PICT and AllPairs generate the sets; VMs, containers and device farms cut the cost. In each configuration check install/uninstall, start-up, core functions, layout, performance, co-existence and behaviour after changing settings.</p>`,
 mn:[{hook:'Performance varieties: "Lazy Students Visit Every Summer School"', letters:[['L','Load'],['S','Stress'],['V','Volume'],['E','Endurance / soak'],['S','Spike'],['S','Scalability']], text:''},
     {hook:'Little\'s law: "X marks N over R-Z"', text:'X = N ÷ (R + Z). More users → more throughput, until response time R starts climbing (the knee).'}],
 dg:{svg:D.compare({title:'Load testing',items:['Up to expected peak load','Verifies requirements (e.g. 95% < 2 s)','Expected: acceptable response','Tools: JMeter, Gatling, k6']},{title:'Stress testing',items:['Beyond peak until it breaks','Finds the limit and what fails first','Expected: graceful failure + recovery','Exposes leaks, races, deadlocks']},{mid:'vs'}),cap:'Load vs stress: the most-asked comparison in system testing.'},
 qs:[
  {q:'Differentiate load testing from stress testing.', m:'Short', a:`<p>Load testing applies expected normal and peak load to verify that performance requirements are met (acceptable response times). Stress testing goes beyond the specified limits until failure to find the breaking point, check graceful degradation and recovery, and expose leaks, races and deadlocks.</p>`},
  {q:'What is configuration testing? Why is pairwise selection used?', m:'Short', a:`<p>Testing the system on the supported combinations of hardware, OS, browsers, devices, databases and settings, and the effect of changing configuration options. The combinations explode (3 × 3 × 3 = 27 and far more in reality), and most configuration defects involve one or two factors, so pairwise testing covers every pair of values with far fewer tests (9 instead of 27).</p>`},
  {q:'Discuss performance, stress and configuration testing with measures and tools. Apply Little\'s law to a 500-user scenario.', m:'Long', a:`<p>Performance: definition, measures (response time with percentiles, throughput, utilisation, concurrency, error rate, scalability), varieties (load, stress, volume, soak, spike, scalability), 7-step process, tools (JMeter, Gatling, k6, LoadRunner, Locust). Little's law X = N/(R+Z): 500 users, R = 2 s, Z = 8 s → 50 req/s; to reach 80 req/s need 800 users. Stress: beyond limits, objectives, conditions, load-vs-stress table. Configuration: dimensions, combinatorial explosion, pairwise 9-row table, PICT, device farms, checks per configuration.</p>`}
 ]},
/* ---------------------------------------------------------------- */
'security-recovery':{
 body:`
<h3>Security properties verified</h3>
<table><tr><th>Property</th><th>Meaning</th><th>Example test</th></tr>
<tr><td>Confidentiality</td><td>Only authorised parties read data</td><td>Change invoice ID in URL → must not see another user's invoice</td></tr>
<tr><td>Integrity</td><td>No unauthorised change; changes detectable</td><td>Tamper with a hidden price field → price unchanged</td></tr>
<tr><td>Availability</td><td>Service stays usable under attack</td><td>Login flood does not take the site down</td></tr>
<tr><td>Authentication</td><td>Users are who they claim</td><td>Weak passwords refused; lockout after failures</td></tr>
<tr><td>Authorisation</td><td>Users do only what their role allows</td><td>Clerk cannot reach the admin page</td></tr>
<tr><td>Non-repudiation / audit</td><td>Actions traceable</td><td>Every payment approval logged with user and time</td></tr></table>
<table><tr><th>Attack test</th><th>Input</th><th>Expected</th></tr>
<tr><td>SQL injection</td><td>Login name <code>' OR '1'='1</code></td><td>Refused; treated as data; no DB error text</td></tr>
<tr><td>XSS</td><td>Comment <code>&lt;script&gt;alert(1)&lt;/script&gt;</code></td><td>Output escaped; script not run</td></tr>
<tr><td>Broken access control</td><td>Request another user's account URL</td><td>Access denied</td></tr>
<tr><td>Brute force</td><td>100 wrong passwords in a minute</td><td>Account locked or throttled</td></tr></table>
<p>Other checks: session timeout and renewal after login, logout invalidates session, secure cookies; vertical and horizontal privilege escalation; TLS in transit and encryption at rest, no secrets in logs; default accounts, open ports, verbose errors, outdated components; business-logic abuse (reused coupon, negative quantity, skipped payment step).</p>
<p><b>Techniques and tools:</b> threat modelling (<b>STRIDE</b>), <b>SAST</b> (static, on code), <b>DAST</b> (dynamic, on the running app), dependency scanning, vulnerability scanners (Nessus, OpenVAS), penetration testing, fuzzing; OWASP ZAP, Burp Suite, SonarQube. <b>OWASP Top 10</b> is the standard checklist (broken access control, cryptographic failures, injection, insecure design, misconfiguration, vulnerable components…). Only test with authorisation, on test systems.</p>
<h3>Recovery testing: RTO and RPO</h3>
<p>Force failures (crash, power loss mid-transaction, network cut, disk full, DB failure, node loss, corrupted config, external service down) and verify: <b>data integrity</b> (commit fully or roll back, no duplicates), <b>automatic recovery</b> (restart, reconnect, failover, retry with back-off), <b>backup and restore</b> works, sensible messages and logs.</p>
<ul><li><b>RTO</b> (recovery time objective) = maximum acceptable <b>downtime</b>.</li>
<li><b>RPO</b> (recovery point objective) = maximum acceptable <b>data loss</b>, measured in time.</li></ul>
<p><i>Example:</i> pull the network cable mid-payment → after reconnection the payment is completed once or not at all, customer not charged twice, recovery within the 5-minute RTO. Related: failover testing, disaster-recovery testing.</p>
<h3>Reliability maths</h3>
<table><tr><th>Measure</th><th>Meaning</th></tr>
<tr><td>MTTF</td><td>Mean time to failure (non-repairable)</td></tr>
<tr><td>MTBF</td><td>Mean time between failures = MTTF + MTTR</td></tr>
<tr><td>MTTR</td><td>Mean time to repair/recover</td></tr>
<tr><td>Failure intensity λ</td><td>Failures per unit time; λ = 1/MTBF for constant rate</td></tr></table>
<p class="formula">Availability = MTBF ÷ (MTBF + MTTR)     R(t) = e<sup>−λt</sup></p>
<p><b>Examples:</b> MTBF 990 h, MTTR 10 h → 990/1000 = <b>99%</b>. MTBF 480 h, MTTR 20 h → 480/500 = <b>96%</b>. λ = 0.001/h, t = 100 h → R = e<sup>−0.1</sup> ≈ <b>0.905</b>.</p>
<table><tr><th>Availability</th><th>Downtime per year (approx.)</th></tr>
<tr><td>99%</td><td>87.6 h (≈ 3.65 days)</td></tr><tr><td>99.9%</td><td>8.76 h</td></tr><tr><td>99.99%</td><td>52.6 min</td></tr></table>
<p><b>Approach:</b> set a goal (e.g. MTBF ≥ 500 h) → build an <b>operational profile</b> and generate random inputs from it → long soak runs logging every failure → compute failure intensity, use reliability-growth models (e.g. <b>Musa basic model</b>) → stop when the target is met with agreed confidence.</p>`,
 mn:[{hook:'Security = "CIA + 3 A\'s": CIA-AAA', letters:[['C','Confidentiality'],['I','Integrity'],['A','Availability'],['A','Authentication'],['A','Authorisation'],['A','Audit / non-repudiation']], text:''},
     {hook:'RTO = Time you\'re Out · RPO = Point you roll back to', text:'RTO answers "how long can we be down?"; RPO answers "how much recent data can we lose?"'},
     {hook:'Availability = "Up ÷ (Up + Down)"', text:'MTBF is the up-time, MTTR the down-time.'}],
 qs:[
  {q:'Define recovery testing. State RTO and RPO.', m:'Short', a:`<p>Recovery testing forces the system to fail (crash, power loss, network or disk failure) and verifies it restarts, restores data without loss or corruption and resumes service within the required time. RTO = maximum acceptable downtime; RPO = maximum acceptable data loss, measured in time.</p>`},
  {q:'Compute availability for MTBF = 480 h and MTTR = 20 h. What is the probability of 100 failure-free hours if λ = 0.001 per hour?', m:'Short', a:`<p>Availability = 480 / (480 + 20) = 480/500 = <b>96%</b>. R(100) = e<sup>−0.001 × 100</sup> = e<sup>−0.1</sup> ≈ <b>0.905</b>.</p>`},
  {q:'Explain security, recovery, reliability and usability testing with example tests for an online banking application.', m:'Long', a:`<p><b>Security</b>: CIA + authentication/authorisation/audit; tests: SQL injection on login, XSS in payee name, horizontal escalation by changing account ID in URL, lockout after 5 wrong PINs, session timeout, TLS; tools ZAP/Burp, OWASP Top 10. <b>Recovery</b>: cut network mid-transfer → completed once or rolled back, no double debit, within RTO; restore from backup meets RPO. <b>Reliability</b>: operational profile of logins/transfers, 72-hour soak, compute MTBF and availability = MTBF/(MTBF+MTTR), R(t) = e<sup>−λt</sup>. <b>Usability</b>: tasks (add payee, transfer ₹5,000) with 5 users per round, think-aloud, completion rate, time on task, SUS score, WCAG accessibility.</p>`}
 ]},
/* ---------------------------------------------------------------- */
usability:{
 body:`
<p><b>ISO 9241-11</b>: usability is the <b>effectiveness, efficiency and satisfaction</b> with which specified users achieve specified goals in a specified context. Attributes: learnability, efficiency, memorability, error rate and recovery, satisfaction, accessibility.</p>
<h3>Methods</h3>
<ul><li><b>Heuristic evaluation</b> against Nielsen's 10 heuristics: visibility of system status; match with the real world; user control and freedom; consistency; error prevention; recognition rather than recall; flexibility; minimalist design; help users recover from errors; help and documentation.</li>
<li><b>Task-based user testing</b>: representative users do realistic tasks while observers record success, time, errors, comments (<b>think-aloud</b>), in a lab or remotely.</li>
<li><b>Questionnaires</b>: System Usability Scale (<b>SUS</b>), 10 questions, score 0–100, average about <b>68</b>.</li>
<li><b>A/B testing</b>, analytics and session recordings on live products.</li>
<li><b>Accessibility</b> against <b>WCAG</b>: keyboard-only use, screen readers, colour contrast, text alternatives. (On Android: TalkBack, content descriptions, 48 dp touch targets.)</li></ul>
<p><b>Metrics:</b> task completion rate, time on task, errors, clicks, satisfaction score, help requests.</p>
<p><b>Process:</b> define users, tasks, success criteria → prepare prototype and script → recruit about <b>5 users per round</b> (several small rounds beat one big one) → observe, record, don't help → analyse by severity, fix, retest.</p>
<p><i>Example tasks (online shop):</i> find a product in under 60 s; add to cart; apply a coupon; check out unaided; recover from a mistyped card number.</p>`,
 mn:[{hook:'ISO 9241-11 = "E-E-S": Effectiveness, Efficiency, Satisfaction', text:'"Can they do it? How fast? Did they like it?"'},
     {hook:'Nielsen\'s 10: "Very Many Users Can Easily Recognise Flexible, Minimal, Error-free Help"', letters:[['V','Visibility of status'],['M','Match real world'],['U','User control & freedom'],['C','Consistency'],['E','Error prevention'],['R','Recognition not recall'],['F','Flexibility'],['M','Minimalist design'],['E','Error recovery'],['H','Help & docs']], text:''}],
 qs:[{q:'Explain usability testing: definition, methods and metrics.', m:'Long', a:`<p>Definition per ISO 9241-11 (effectiveness, efficiency, satisfaction). Methods: heuristic evaluation (Nielsen's 10), task-based testing with think-aloud, SUS questionnaire (0–100, ~68 average), A/B tests and analytics, WCAG accessibility checks. Metrics: completion rate, time on task, errors, clicks, satisfaction, help requests. Process: define users/tasks → prototype → ~5 users per round → observe without helping → analyse by severity, fix, retest. Give shop-checkout example tasks.</p>`}]
},
/* ---------------------------------------------------------------- */
regression:{
 body:`
<h3>Types of regression testing</h3>
<table><tr><th>Type</th><th>Scope</th></tr>
<tr><td>Corrective</td><td>Specification unchanged; reuse existing tests as they are</td></tr>
<tr><td>Progressive</td><td>Specification changed; update existing tests and add new ones</td></tr>
<tr><td>Retest-all</td><td>Rerun the entire suite; safest, most costly</td></tr>
<tr><td>Selective</td><td>Rerun only tests affected by the change</td></tr>
<tr><td>Prioritised</td><td>Order tests so the most valuable run first</td></tr>
<tr><td>Partial / unit-level</td><td>Retest the changed unit and its direct neighbours</td></tr></table>
<p><b>Why regressions happen:</b> shared code and data, hidden dependencies, side effects of fixes, merge conflicts, library/platform changes, poor impact understanding.</p>
<h3>Retesting vs regression; smoke vs sanity</h3>
<ul><li><b>Retesting (confirmation)</b>: rerun the specific failed test to confirm the fix. <b>Regression</b>: check everything else still works. Both follow a fix.</li>
<li><b>Smoke / BVT</b>: small broad suite on every build to confirm basic health. <b>Sanity</b>: narrow check of one fixed area after a small change.</li></ul>
<h3>Selection and prioritisation techniques</h3>
<p>Impact analysis via dependency graph and traceability; risk-based (high-risk, high-usage, often failing first); coverage-based (tests covering changed code, most coverage per minute); history-based (recent failures rank higher); suite minimisation/reduction (drop redundant tests, keep equal coverage).</p>
<p><b>APFD idea (worked):</b> five tests of 10 min each; T3 catches 60% of likely faults, T1 25%, the rest 5% each. Running T3 first reveals most failures after 10 min; running it last delays discovery by 40 min. Ordering by fault-detecting value gives early feedback even if the cycle is cut short.</p>
<p><b>Practice:</b> traceable suite; automate (fast subset per commit, full nightly); keep tests deterministic, quarantine flaky ones; add a regression test for every field defect; prune regularly.</p>`,
 mn:[{hook:'Regression types: "Cool People Rarely Skip Practice Papers"', letters:[['C','Corrective'],['P','Progressive'],['R','Retest-all'],['S','Selective'],['P','Prioritised'],['P','Partial / unit-level']], text:''},
     {hook:'"Retest the WOUND, regress the BODY"', text:'Retesting checks the fixed defect itself; regression checks that the rest of the system was not hurt by the fix.'}],
 qs:[
  {q:'Differentiate retesting from regression testing.', m:'Short', a:`<p>Retesting (confirmation testing) reruns the specific test that failed, on the new build, to confirm the defect is fixed. Regression testing reruns previously passed tests around (or across) the change to confirm nothing else broke and old defects did not return. Retesting is planned for the defect; regression is selected by impact analysis.</p>`},
  {q:'Explain regression testing: types, selection and prioritisation techniques and automation. Contrast with retesting, smoke and sanity testing.', m:'Long', a:`<p>Definition and causes. Types: corrective, progressive, retest-all, selective, prioritised, partial. Selection: impact analysis, risk-based, coverage-based, history-based, minimisation. Prioritisation example (APFD: run T3 that finds 60% first). Automation: fast subset per commit, full nightly in CI, quarantine flaky tests, add a test for every field defect. Contrast: retesting = the failed case; smoke = broad shallow build check; sanity = narrow check of one area after a small fix.</p>`}
 ]},
/* ---------------------------------------------------------------- */
acceptance:{
 body:`
<h3>Alpha vs beta</h3>
<table><tr><th>Aspect</th><th>Alpha</th><th>Beta</th></tr>
<tr><td>Testers</td><td>Internal staff, QA (not the developers)</td><td>External real users</td></tr>
<tr><td>Location</td><td>Developer's site</td><td>Customer's own site and devices</td></tr>
<tr><td>Environment</td><td>Controlled</td><td>Uncontrolled, realistic</td></tr>
<tr><td>Developer present</td><td>Yes</td><td>No</td></tr>
<tr><td>Product maturity</td><td>May be incomplete</td><td>Near release candidate</td></tr>
<tr><td>Focus</td><td>Defects, basic usability</td><td>Real-world defects, feedback, compatibility</td></tr>
<tr><td>Sequence</td><td>First</td><td>After alpha</td></tr></table>
<p><b>Beta types:</b> closed (invited) and open (anyone); technical and marketing beta; app-store tracks such as <b>Google Play internal / closed / open testing tracks</b> and TestFlight. <b>Beta risks:</b> uncontrolled environment, poor bug reports, reputation damage if unstable, leak of confidential features.</p>
<h3>Forms of acceptance testing</h3>
<table><tr><th>Form</th><th>Description</th></tr>
<tr><td>UAT (user)</td><td>Business users run realistic scenarios in a production-like environment</td></tr>
<tr><td>BAT (business)</td><td>Checks business goals and processes</td></tr>
<tr><td>Contract / regulatory</td><td>Contractual criteria, legal or standards compliance</td></tr>
<tr><td>OAT (operational)</td><td>Ops team checks backup, recovery, monitoring, security, deployment</td></tr>
<tr><td>Alpha and beta</td><td>As above</td></tr>
<tr><td>FAT / SAT</td><td>Factory and site acceptance for embedded and industrial systems</td></tr></table>
<p><b>Process:</b> agree criteria early (contract/requirements) → acceptance test plan and scenarios from requirements and use cases → production-like environment and data → execute with customer witnesses, record formally → resolve defects (showstopper / must-fix / deferrable) → <b>sign-off</b>: accept, accept with conditions, or reject.</p>
<p><b>Measurable criterion example:</b> "A registered student can view results within 3 s after login for 95% of requests with 500 concurrent users, and the result sheet matches the university database for all 50 sample records."</p>
<p><b>Entry:</b> system testing complete, no open critical defects, environment, data and users ready. <b>Exit:</b> all acceptance tests run, agreed pass rate, no open severity-1 defects, sign-off.</p>
<p><b>System vs acceptance:</b> system testing <i>verifies</i> against the specification (developer's test team); acceptance <i>validates</i> against user needs (customer decides).</p>`,
 mn:[{hook:'Acceptance forms: "U Better Check Our Alpha-Beta FAT SAT"', letters:[['U','UAT'],['B','BAT'],['C','Contract / regulatory'],['O','OAT'],['AB','Alpha & beta'],['FS','FAT / SAT']], text:''},
     {hook:'Alpha = "At home" · Beta = "Bey(ond) the walls"', text:'Alpha: inside the company, developer nearby. Beta: outside, real users, own devices.'}],
 qs:[
  {q:'What is the difference between alpha and beta testing?', m:'Short', a:`<p>Alpha: internal staff/QA (not the developers) test at the developer's site in a controlled environment, developers present, product may be incomplete, done first. Beta: real external users test a near-final version at their own sites/devices, uncontrolled environment, developers absent, done after alpha, to find real-world defects and gather feedback.</p>`},
  {q:'List four forms of acceptance testing.', m:'Short', a:`<p>User acceptance testing (UAT), business acceptance testing (BAT), contract/regulatory acceptance, operational acceptance testing (OAT); also alpha/beta and factory/site acceptance (FAT/SAT).</p>`},
  {q:'Compare alpha, beta and acceptance testing. Describe the acceptance process and criteria.', m:'Long', a:`<p>Alpha vs beta table (testers, location, environment, developer presence, maturity, focus, sequence). Acceptance = formal testing against user needs and business processes; the customer decides. Forms: UAT, BAT, contract/regulatory, OAT, alpha/beta, FAT/SAT. Process: agree measurable criteria → plan and scenarios from use cases → near-production environment → execute with witnesses → classify defects → sign-off (accept / conditional / reject). Give a measurable criterion (3 s for 95% of 500 users). Entry/exit criteria. System test verifies against spec; acceptance validates against needs.</p>`}
 ]},
/* ---------------------------------------------------------------- */
'compat-i18n':{
 body:`
<h3>Compatibility dimensions</h3>
<table><tr><th>Dimension</th><th>What varies</th><th>Examples</th></tr>
<tr><td>Hardware</td><td>CPU, memory, screen size, input devices, printers, sensors</td><td>Low-end and high-end phones; 1366×768 and 4K</td></tr>
<tr><td>Operating system</td><td>Type, version, patch, 32/64-bit</td><td>Windows 10/11, Ubuntu LTS, Android 12–15, iOS</td></tr>
<tr><td>Browser</td><td>Vendor, version, plug-ins</td><td>Chrome, Edge, Firefox, Safari (current + previous)</td></tr>
<tr><td>Devices / form factors</td><td>Desktop, tablet, phone, orientation</td><td>Portrait and landscape</td></tr>
<tr><td>Software environment</td><td>DB, runtime, libraries, middleware</td><td>Java 17 vs 21; MySQL vs PostgreSQL</td></tr>
<tr><td>Network</td><td>Bandwidth, latency, proxies</td><td>4G, slow Wi-Fi, offline</td></tr>
<tr><td>Versions</td><td>Backward / forward</td><td>v2.0 opens v1.0 files; old client + new server</td></tr>
<tr><td>Data / file formats</td><td>Import/export</td><td>CSV, XLSX, PDF, encodings</td></tr>
<tr><td>Interoperability</td><td>Standards, external systems</td><td>REST/SOAP, payment gateway</td></tr></table>
<p><b>Backward compatibility</b>: new release works with old data, files and clients. <b>Forward compatibility</b>: old releases tolerate data produced by newer ones.</p>
<p><b>Approach:</b> decide the supported matrix from usage statistics and contracts (fully supported / best effort / unsupported) → reduce with equivalence classes and <b>pairwise</b> (4 OS × 5 browsers × 3 DBs = 60, but ~9 rows cover every pair) → environments via VMs, containers and device farms (BrowserStack, Sauce Labs, <b>Firebase Test Lab</b>) plus a few real devices → run core functions + layout + performance + install on each → record in a compatibility matrix with full configuration details → retest after fixes and new OS/browser releases.</p>
<p>Related terms: cross-browser, cross-platform, portability (moving to a new environment incl. install/uninstall), interoperability (data exchange), conformance (against a standard).</p>
<h3>i18n, l10n, g11n</h3>
<ul><li><b>Internationalisation (i18n)</b>: design so the product can be adapted to any language/region <i>without code changes</i> (i + 18 letters + n).</li>
<li><b>Localisation (l10n)</b>: adapt it to one locale: translation, formats, images, rules.</li>
<li><b>Globalisation (g11n)</b> = both. A <b>locale</b> = language + region, e.g. ta-IN, en-GB.</li></ul>
<p><b>i18n (design) checks:</b> no hard-coded text (strings in resource files, e.g. Android <code>strings.xml</code>); full Unicode/UTF-8 in DB, files, APIs and UI (Tamil, Hindi, Arabic RTL, combining characters); locale-aware dates, numbers, currency, addresses; locale-aware sorting and search; room for <b>20–40% text expansion</b>; bidirectional text and mirrored layouts; time zones and calendars; icons without embedded text.</p>
<table><tr><th>l10n area</th><th>Verify</th></tr>
<tr><td>Translation quality</td><td>Correct, consistent, glossary terms</td></tr>
<tr><td>Completeness</td><td>No untranslated or mixed-language strings (menus, errors, help, installer)</td></tr>
<tr><td>Layout</td><td>No truncation/overlap; fonts show all characters (no boxes or ?)</td></tr>
<tr><td>Formats</td><td>21/11/2026 vs 11/21/2026; 1,00,000 (Indian) vs 100,000; decimal comma; currency</td></tr>
<tr><td>Cultural fitness</td><td>Colours, symbols, names, address fields</td></tr>
<tr><td>Legal</td><td>Local tax, privacy, mandatory notices</td></tr>
<tr><td>Functionality</td><td>Sorting, search, input methods still work</td></tr>
<tr><td>Docs and support</td><td>Help and legal text localised</td></tr></table>
<p><b>Pseudo-localisation:</b> replace strings automatically with accented, lengthened text like <code>[!!! Ĺöğíñ !!!]</code> to expose hard-coded strings, truncation and encoding problems <i>before</i> real translation. (Android has built-in pseudolocales <code>en-XA</code> for accents/expansion and <code>ar-XB</code> for right-to-left.) Also: switch OS locale/time zone and rerun; native-speaker review; automated check that placeholders like {0} and %s match.</p>
<p><i>Worked defects:</i> translated "Submit" clips the button (layout); 03/04/2026 read as 3 April vs 4 March (format ambiguity); a Tamil name saved as ??? because the DB column is not Unicode (i18n design defect).</p>
<h3>Putting it together: online exam portal</h3>
<p>Unit tests for mark calculation; integration for login + question service + DB; system: whole exam flow, load test of 2,000 students starting at 10:00 (Little's law), stress beyond that, recovery with a server restart mid-exam (answers saved); security against answer tampering; usability with students on phones; compatibility on 3 browsers and 2 mobile OS versions; localisation for English and Tamil papers; nightly regression; alpha with staff, beta with one department, acceptance by the exam cell.</p>`,
 mn:[{hook:'i18n = "I build the house so any family can move in" · l10n = "one family decorates it"', text:'i18n is design-time readiness (Unicode, resource files, flexible layout); l10n is the actual adaptation for one locale.'},
     {hook:'l10n checks: "The Clever Lion Found Cultural Laws Fun Daily"', letters:[['T','Translation'],['C','Completeness'],['L','Layout'],['F','Formats'],['C','Cultural fitness'],['L','Legal'],['F','Functionality'],['D','Docs & support']], text:''}],
 qs:[
  {q:'Define internationalization and localization.', m:'Short', a:`<p>Internationalisation (i18n) is designing and building software so it can be adapted to different languages, regions and cultures without code changes (Unicode, externalised strings, locale-aware formats, flexible layouts). Localisation (l10n) is adapting an internationalised product to a specific locale: translating text and adjusting formats, images and rules. Both together = globalisation (g11n).</p>`},
  {q:'Describe compatibility testing and internationalization testing, with a plan to test a web application for three browsers and two languages.', m:'Long', a:`<p>Compatibility: definition, dimensions table, backward/forward, approach (matrix → pairwise → device farms → run core + layout + install → compatibility matrix → retest). i18n/l10n: definitions, i18n design checks, l10n checks table, pseudo-localisation. <b>Plan:</b> browsers Chrome, Firefox, Safari (latest + previous); languages English and Tamil. Pairwise rows covering browser × language × OS; run login, search, checkout, report export on each; check Tamil rendering, text expansion, date and Indian number formats, Unicode storage; pseudo-localise first; record results in a matrix; log environment-specific defects with full configuration; retest after fixes.</p>`},
  {q:'What is pseudo-localisation and why is it done?', m:'Short', a:`<p>Automatically replacing UI strings with accented, lengthened placeholder text (e.g. [!!! Ĺöğíñ !!!]) before real translation, to expose hard-coded strings, truncated layouts and encoding problems early and cheaply.</p>`}
 ]},
/* ---------------------------------------------------------------- */
documentation:{
 body:`
<h3>IEEE 829 / ISO 29119-3 document set</h3>
<table><tr><th>Document</th><th>Purpose</th><th>Main contents</th></tr>
<tr><td>Test policy &amp; strategy</td><td>Organisation-level approach</td><td>Principles, levels, techniques, tools, standards</td></tr>
<tr><td>Test plan</td><td>Project-level plan</td><td>Scope, approach, resources, schedule, risks, criteria</td></tr>
<tr><td>Test design specification</td><td>How features will be tested</td><td>Features, techniques, case groups, pass/fail criteria</td></tr>
<tr><td>Test case specification</td><td>One case in detail</td><td>ID, inputs, expected results, preconditions</td></tr>
<tr><td>Test procedure specification</td><td>Steps to run a set of cases</td><td>Set-up, steps, shutdown</td></tr>
<tr><td>Test item transmittal</td><td>Hand-over of items to test</td><td>Items, versions, location, status</td></tr>
<tr><td>Test log</td><td>Chronological run record</td><td>What ran, who, when, result, anomalies</td></tr>
<tr><td>Test incident (defect) report</td><td>Anomaly found</td><td>Description, severity, evidence, status</td></tr>
<tr><td>Test summary report</td><td>Overall result</td><td>Coverage, results, open defects, assessment, recommendation</td></tr></table>
<h3>Test case template (example)</h3>
<table><tr><th>Field</th><th>Content</th></tr>
<tr><td>ID / title</td><td>TC-LOGIN-003 · Login rejected for wrong password</td></tr>
<tr><td>Requirement / use case</td><td>R2.1 / UC-01</td></tr>
<tr><td>Module, level, priority, type</td><td>Authentication · system · High · negative functional</td></tr>
<tr><td>Preconditions</td><td>User student01 exists and is not locked</td></tr>
<tr><td>Test data</td><td>student01 / wrong123</td></tr>
<tr><td>Steps</td><td>1. Open login page 2. Enter user and password 3. Click Login</td></tr>
<tr><td>Expected</td><td>"Invalid credentials"; no session; failed-attempt count = 1</td></tr>
<tr><td>Filled at execution</td><td>Actual result, status (Pass / Fail / Blocked / Not run), defect ID, tester, date, environment, build</td></tr></table>
<p>A good case is <b>traceable, repeatable, unambiguous, independent</b> and has a defined expected result (oracle). Keep the specification separate from the execution record so the same case can run many times.</p>
<pre><code>2026-11-21 10:42  Build 2.3.1  Env: QA-2  Tester: Priya
TC-LOGIN-003  FAIL  Session created after wrong password -&gt; DEF-212
TC-LOGIN-004  PASS</code></pre>
<p><b>Defect life cycle:</b> New → Assigned → Open → Fixed → Retest → Verified/Closed, with Reopened, Rejected, Deferred and Duplicate as side states.</p>
<h3>Measuring the success of testing</h3>
<table><tr><th>Measure</th><th>Formula</th><th>Worked</th></tr>
<tr><td>Execution rate</td><td>executed ÷ planned × 100</td><td>180/200 = 90%</td></tr>
<tr><td>Pass rate</td><td>passed ÷ executed × 100</td><td>162/180 = 90%</td></tr>
<tr><td>Requirements coverage</td><td>reqs with ≥1 test ÷ total reqs</td><td>48/50 = 96%</td></tr>
<tr><td>Code coverage</td><td>statements (branches) executed ÷ total</td><td>8,200/10,000 = 82%</td></tr>
<tr><td>Defect density</td><td>defects ÷ KLOC (or FP)</td><td>45 in 30 KLOC = 1.5/KLOC</td></tr>
<tr><td><b>DDP</b> (defect detection %)</td><td>found by testing ÷ (found by testing + found after release) × 100</td><td>90/(90+10) = 90%</td></tr>
<tr><td><b>DRE</b></td><td>defects removed before release ÷ total × 100</td><td>same idea over the life cycle</td></tr>
<tr><td>Escaped defects</td><td>found by customers</td><td>10 in first 3 months</td></tr>
<tr><td>Cost of quality</td><td>prevention + appraisal + failure costs</td><td>compare with budget</td></tr></table>
<p><b>Interpret with care:</b> high coverage doesn't prove good oracles; a falling discovery rate may mean tired testers, not quality; DDP is only known after release; use trends against history. Mutation score gauges suite strength.</p>`,
 mn:[{hook:'IEEE 829 documents: "Pretty Designers Can Prepare Their Lovely Indian Sarees"', letters:[['P','Plan'],['D','Design spec'],['C','Case spec'],['P','Procedure spec'],['T','Transmittal (item)'],['L','Log'],['I','Incident report'],['S','Summary report']], text:'Order: planning → specification → execution → reporting.'},
     {hook:'DDP = "Caught ÷ (Caught + Escaped)"', text:'45 caught, 5 escaped → 45/50 = 90%.'}],
 qs:[
  {q:'State the DDP formula and compute it for 45 defects found before release and 5 after.', m:'Short', a:`<p>DDP = defects found by testing ÷ (found by testing + found after release) × 100 = 45 ÷ (45 + 5) × 100 = <b>90%</b>.</p>`},
  {q:'Describe the testing documents of IEEE 829, prepare a test case specification template, and explain how testing success is measured with formulas and worked values.', m:'Long', a:`<p>List the eight documents with purpose (plan, design spec, case spec, procedure spec, item transmittal, log, incident report, summary report; plus policy/strategy above). Template: ID, title, requirement ref, module/level, priority/type, preconditions, data, steps, expected result, postconditions, and execution fields (actual, status, defect ID, tester, date, environment, build) — fill it for TC-LOGIN-003. Measures with worked numbers: execution rate 90%, pass rate 90%, requirement coverage 96%, code coverage 82%, defect density 1.5/KLOC, DDP 90%, DRE, escaped defects, cost of quality; add the cautions on interpretation and the release (exit) criteria that combine them.</p>`}
 ]}
},
/* ================================================================ */
topics:[
{id:'usecase-tests', title:'Deriving Test Cases from Use Cases (ATM Worked Example)',
 sum:'Parts of a use case, why they help testing, scenarios from main/alternate/exception flows, the ATM withdrawal example, abuse cases and limits.',
 body:`
<p>A <b>use case</b> describes, from an <b>actor's</b> point of view, a sequence of interactions with the system that yields an observable result of value. It is a requirement artefact (structured text, often with a UML use-case diagram).</p>
<h3>Parts of a use case</h3>
<table><tr><th>Part</th><th>Content</th></tr>
<tr><td>Name and ID</td><td>Verb phrase, e.g. UC-04 Withdraw Cash</td></tr>
<tr><td>Actor(s)</td><td>Primary (initiates) and secondary</td></tr>
<tr><td>Preconditions</td><td>State that must hold before it starts</td></tr>
<tr><td>Trigger</td><td>Event that starts it</td></tr>
<tr><td>Main (basic) flow</td><td>Normal successful sequence</td></tr>
<tr><td>Alternate flows</td><td>Valid variations that still reach the goal</td></tr>
<tr><td>Exception flows</td><td>Errors/failures and the system's response</td></tr>
<tr><td>Postconditions</td><td>State guaranteed after success (and after failure)</td></tr>
<tr><td>Business rules / special reqs</td><td>Limits, performance, security</td></tr></table>
<h3>Why use cases help testing</h3>
<ul><li>Realistic end-to-end scenarios → ideal for system and acceptance tests.</li>
<li>Each flow is a ready scenario, so test design starts as soon as use cases exist (early design, V-model).</li>
<li>Traceability: requirement → use case → test case.</li>
<li>Show the most frequent and important paths → risk-based priority.</li>
<li>Customers can read them, so tests can be reviewed with users.</li>
<li>Testing them reveals missing, ambiguous or conflicting requirements.</li>
<li>Coverage is measurable: % of flows (basic, alternate, exception) exercised.</li></ul>
<h3>Five steps to derive tests</h3>
<ol><li><b>Identify scenarios</b>: basic flow; basic + each alternate; basic + each exception (and meaningful combinations).</li>
<li>Write a test case per scenario (steps + expected results).</li>
<li>Choose data per scenario: valid, invalid, boundary (ECP/BVA from Unit 2).</li>
<li>Add preconditions/set-up; verify postconditions.</li>
<li>Prioritise by frequency and risk.</li></ol>
<h3>Worked example: UC-04 Withdraw Cash</h3>
<p><b>Main flow:</b> (1) insert card (2) system reads card, asks PIN (3) enter PIN (4) system validates (5) choose Withdraw, enter amount (6) system checks balance and daily limit (7) dispense cash, update balance (8) return card, print receipt. <b>A1</b>: fast-cash preset at step 5. <b>Exceptions:</b> E1 invalid PIN (3 tries then card retained), E2 insufficient balance, E3 over daily limit, E4 ATM short of cash, E5 network failure during step 7.</p>
<table><tr><th>Scenario</th><th>Flow</th><th>Input</th><th>Expected</th></tr>
<tr><td>S1</td><td>Main</td><td>Valid card, correct PIN, ₹2,000 within balance</td><td>Cash dispensed, balance −2,000, card returned</td></tr>
<tr><td>S2</td><td>Main + A1</td><td>Fast-cash ₹500</td><td>As S1 for 500</td></tr>
<tr><td>S3</td><td>Main + E1 (one retry)</td><td>Wrong PIN then correct</td><td>Second attempt succeeds</td></tr>
<tr><td>S4</td><td>Main + E1 (3 failures)</td><td>Three wrong PINs</td><td>Card retained, message, no cash</td></tr>
<tr><td>S5</td><td>Main + E2</td><td>Amount &gt; balance</td><td>Refused, balance unchanged</td></tr>
<tr><td>S6</td><td>Main + E3</td><td>Amount &gt; daily limit</td><td>Refused, balance unchanged</td></tr>
<tr><td>S7</td><td>Main + E4</td><td>Amount &gt; cash in machine</td><td>Refusal or reduced option, no inconsistency</td></tr>
<tr><td>S8</td><td>Main + E5</td><td>Network lost after dispensing starts</td><td>Rolled back or completed exactly once; reconciled</td></tr></table>
<p><b>Boundary tests from the rules:</b> amount = balance, balance − 1, = daily limit, limit + 1, and a non-multiple of the note denomination. A <b>scenario matrix</b> (rows = scenarios, columns = conditions valid/invalid, then expected result) makes this systematic, like a decision table.</p>
<h3>Use cases across levels, abuse cases, traceability</h3>
<ul><li>System and acceptance: use cases are the main source.</li>
<li>Integration: interaction steps show which components talk (ATM client, bank server, card reader).</li>
<li><b>Abuse (misuse) cases</b>: how an attacker might misuse the system; each yields a security test.</li></ul>
<table><tr><th>Requirement</th><th>Use case</th><th>Test cases</th></tr>
<tr><td>R5 Cash withdrawal</td><td>UC-04</td><td>TC-S1 … TC-S8</td></tr>
<tr><td>R6 PIN security</td><td>UC-04 (E1), UC-01 Login</td><td>TC-S3, TC-S4</td></tr></table>
<h3>Limits</h3>
<p>Use cases rarely cover non-functional needs, internal logic or unusual data combinations → supplement with black-box, white-box and non-functional tests. Vague or over-detailed use cases give weak tests; scenarios can explode when flows combine, so prioritise.</p>`,
 mn:[{hook:'Use case parts: "NAP-TMAEP-B"', letters:[['N','Name & ID'],['A','Actors'],['P','Preconditions'],['T','Trigger'],['M','Main flow'],['A','Alternate flows'],['E','Exception flows'],['P','Postconditions'],['B','Business rules']], text:'"Nap, then Tame Ape B": nap first (setup), then the flows, then the rules.'},
     {hook:'Scenario = Main + ONE detour', text:'S1 = main only; every other scenario = main + one alternate or exception flow. Count scenarios = 1 + alternates + exceptions (+ meaningful combinations).'}],
 dg:{svg:D.tree('UC-04 Withdraw Cash',[{t:'Main flow',leaves:['S1 normal withdrawal']},{t:'Alternate',leaves:['S2 fast cash (A1)']},{t:'Exceptions',leaves:['S3/S4 bad PIN (E1)','S5 low balance (E2)','S6 over limit (E3)','S7 ATM short (E4)','S8 network fail (E5)']}],{cw:190}),cap:'Each flow becomes one scenario; each scenario becomes one or more test cases (then add BVA data).'},
 qs:[
  {q:'What is a scenario in use-case-based testing?', m:'Short', a:`<p>One complete path from start to end through a use case: the basic flow alone, or the basic flow combined with one alternate or exception flow (or a meaningful combination). Each scenario becomes at least one test case with specific data and expected results.</p>`},
  {q:'Explain the role of use cases in testing. Derive scenarios and test cases for the ATM cash withdrawal use case.', m:'Long', a:`<p>Define a use case and its parts (name, actors, pre-conditions, trigger, main/alternate/exception flows, post-conditions, rules). Why they help (end-to-end scenarios, early design, traceability, risk priority, readable by customers, expose requirement gaps, measurable flow coverage). Five derivation steps. ATM: write main flow, A1 fast cash, E1–E5; give the S1–S8 table with inputs and expected results; add BVA data (amount = balance, balance − 1, = limit, limit + 1, non-multiple of 100); traceability matrix R5/R6 → UC-04 → TC-S1..S8; mention abuse cases for security and limits of use-case testing.</p>`}
 ]}
],
/* ================================================================ */
flashcards:[
 ['V-model: what verifies Requirements?','Acceptance test (System design ↔ System test, Architecture ↔ Integration, Module design ↔ Unit).'],
 ['Test level vs test type','Level = WHERE (unit, integration, system, acceptance). Type = WHAT quality (functional, non-functional, structural, change-related).'],
 ['Unit test checklist mnemonic','A FIL-BIER Party: Functionality, Interface, Local data, Boundary, Independent paths, Error handling, Resources, Performance.'],
 ['Driver vs stub','Driver replaces the CALLER (above, used in bottom-up). Stub replaces the CALLED module (below, used in top-down).'],
 ['Mock vs stub','A stub only returns canned answers; a mock also VERIFIES how it was called (arguments, count, order).'],
 ['Fake vs spy','Fake = lightweight working implementation (in-memory DB). Spy = wraps a real object and records calls.'],
 ['FIRST (good unit tests)','Fast, Isolated/Independent, Repeatable, Self-validating, Timely.'],
 ['TDD cycle','Red (failing test) → Green (minimal code) → Refactor.'],
 ['Top-down order for A→(B,C), B→(D,E), C→F','A → B → D → E → C → F (depth-first) with stubs for B, C, D, E, F.'],
 ['Contract testing','Consumer and provider agree on request/response formats (e.g. Pact); used for microservice integration.'],
 ['Smoke vs sanity','Smoke/BVT = small broad check of every build. Sanity = narrow check of one area after a small fix.'],
 ['Little\'s law','X = N ÷ (R + Z). 500 users, R 2 s, Z 8 s → 50 req/s.'],
 ['Performance varieties','Load, Stress, Volume, Endurance (soak), Spike, Scalability — "Lazy Students Visit Every Summer School".'],
 ['Soak (endurance) test finds…','Memory leaks and resource exhaustion under normal load over many hours/days.'],
 ['Pairwise testing','Every pair of parameter values appears in ≥1 test; 3×3×3 = 27 combos → 9 tests. Tools: PICT, AllPairs.'],
 ['Security properties','CIA + 3 A\'s: Confidentiality, Integrity, Availability, Authentication, Authorisation, Audit (non-repudiation).'],
 ['SAST vs DAST','SAST = static analysis of source code. DAST = attacks the running application (e.g. OWASP ZAP).'],
 ['RTO vs RPO','RTO = max acceptable downtime. RPO = max acceptable data loss (in time).'],
 ['Availability formula','MTBF ÷ (MTBF + MTTR). 480 h / 20 h → 96%.'],
 ['Reliability R(t)','R(t) = e^(−λt); λ = 0.001/h, t = 100 h → 0.905.'],
 ['99.9% availability = downtime?','About 8.76 hours per year (99% ≈ 3.65 days; 99.99% ≈ 52.6 min).'],
 ['ISO 9241-11 usability','Effectiveness, efficiency and satisfaction for specified users, goals, context.'],
 ['SUS','System Usability Scale: 10 questions, score 0–100, average ≈ 68.'],
 ['Users per usability round','About 5; several small rounds beat one large one.'],
 ['Regression types','Corrective, Progressive, Retest-all, Selective, Prioritised, Partial — "Cool People Rarely Skip Practice Papers".'],
 ['Corrective vs progressive regression','Corrective: spec unchanged, reuse tests. Progressive: spec changed, update tests and add new ones.'],
 ['Alpha vs beta (one line)','Alpha: internal, developer site, controlled, first. Beta: external users, own site, uncontrolled, after alpha.'],
 ['OAT','Operational acceptance testing: ops team checks backup, recovery, monitoring, deployment, security.'],
 ['FAT / SAT','Factory acceptance test (at supplier) and site acceptance test (at customer) — embedded/industrial systems.'],
 ['Use-case scenario','Main flow alone, or main flow + one alternate/exception flow. Each becomes ≥1 test case.'],
 ['Abuse / misuse case','How an attacker could misuse the system; each yields a security test.'],
 ['i18n vs l10n','i18n = design for any locale without code change. l10n = adapt to one locale (translation, formats, culture).'],
 ['Pseudo-localisation','Replace strings with accented, longer text ([!!! Ĺöğíñ !!!]) to expose hard-coded text and truncation. Android: en-XA, ar-XB.'],
 ['Text expansion allowance','Translations often lengthen text by 20–40%.'],
 ['Backward vs forward compatibility','Backward: new release works with old data/clients. Forward: old release tolerates newer data.'],
 ['DDP formula','Found by testing ÷ (found by testing + found after release) × 100. 45 + 5 → 90%.'],
 ['IEEE 829 documents (8)','Plan, Design spec, Case spec, Procedure spec, Transmittal, Log, Incident report, Summary report.'],
 ['Good test case properties','Traceable, repeatable, unambiguous, independent, defined expected result (oracle).']
],
quiz:[
 {q:'In the V-model, system design is verified by:',o:['System testing','Unit testing','Acceptance testing','Integration testing'],a:0,why:'Requirements ↔ acceptance, system design ↔ system test, architecture ↔ integration, module design ↔ unit.'},
 {q:'A test double that also verifies the number and order of calls made to it is a:',o:['Mock','Stub','Driver','Fake'],a:0,why:'A stub only returns canned answers; a mock checks interactions.'},
 {q:'Top-down integration mainly needs:',o:['Stubs','Drivers','Both equally','Neither'],a:0,why:'Lower modules are missing, so stubs stand in for them.'},
 {q:'With 500 users, 2 s response time and 8 s think time, Little\'s law gives a throughput of:',o:['50 requests/s','250 requests/s','62.5 requests/s','4,000 requests/s'],a:0,why:'X = N/(R+Z) = 500/10 = 50.'},
 {q:'Running a system at normal load for 72 hours to find memory leaks is:',o:['Endurance (soak) testing','Spike testing','Volume testing','Stress testing'],a:0,why:'Soak tests expose leaks and resource exhaustion over time.'},
 {q:'Pairwise testing of 3 OS × 3 browsers × 3 databases needs about:',o:['9 tests','27 tests','3 tests','81 tests'],a:0,why:'An orthogonal array covers every pair of values in 9 rows.'},
 {q:'MTBF = 990 h and MTTR = 10 h. Availability is:',o:['99%','99.9%','90%','98%'],a:0,why:'990 / (990 + 10) = 0.99.'},
 {q:'The maximum acceptable amount of data loss, measured in time, is the:',o:['RPO','RTO','MTTR','MTBF'],a:0,why:'RPO = recovery point objective; RTO = maximum downtime.'},
 {q:'Typing \' OR \'1\'=\'1 into a login field tests for:',o:['SQL injection','Cross-site scripting','Brute force','Session fixation'],a:0,why:'It tries to make the WHERE clause always true.'},
 {q:'Analysing source code for vulnerabilities without running it is:',o:['SAST','DAST','Penetration testing','Fuzzing'],a:0,why:'Static Application Security Testing.'},
 {q:'The SUS questionnaire produces a score out of:',o:['100 (average ≈ 68)','10','5','50'],a:0,why:'System Usability Scale: 10 items scaled to 0–100.'},
 {q:'Regression testing where the specification changed and tests are updated and added is:',o:['Progressive regression','Corrective regression','Retest-all','Partial regression'],a:0,why:'Corrective = spec unchanged; progressive = spec changed.'},
 {q:'Rerunning only the test that failed, to confirm a fix, is:',o:['Retesting (confirmation testing)','Regression testing','Smoke testing','Sanity testing'],a:0,why:'Regression checks the rest of the system; retesting checks the fix itself.'},
 {q:'Beta testing is characterised by:',o:['External users in their own uncontrolled environments','Developers testing at their desks','Internal staff at the developer\'s site','Automated unit tests in CI'],a:0,why:'Alpha is internal and controlled; beta is external and uncontrolled.'},
 {q:'Operational acceptance testing (OAT) is performed by:',o:['The operations team (backup, recovery, monitoring)','End users only','The developers','Auditors only'],a:0,why:'OAT checks operational readiness.'},
 {q:'In use-case testing, "main flow + insufficient-balance exception" is one:',o:['Scenario','Actor','Precondition','Trigger'],a:0,why:'A scenario is one complete path through the use case.'},
 {q:'Replacing UI strings with accented, lengthened text before translation is:',o:['Pseudo-localisation','Linguistic review','Pairwise testing','Monkey testing'],a:0,why:'It exposes hard-coded strings, truncation and encoding problems early.'},
 {q:'"The new release opens files saved by the old release" is:',o:['Backward compatibility','Forward compatibility','Interoperability','Portability'],a:0,why:'Forward compatibility is the reverse (old version tolerates new data).'},
 {q:'45 defects were found in testing and 5 after release. DDP is:',o:['90%','10%','111%','45%'],a:0,why:'45 / (45 + 5) = 90%.'},
 {q:'Which IEEE 829 document records the hand-over of a build to the test team?',o:['Test item transmittal report','Test log','Test summary report','Test design specification'],a:0,why:'It states items, versions, location, changes and status.'},
 {q:'A unit test that relies on the system clock and random values without control violates which FIRST property?',o:['Repeatable','Fast','Timely','Self-validating'],a:0,why:'Results may differ between runs.'}
],
revision:`
<h3>New formulas and numbers (Unit 3)</h3>
<ul><li>Little's law: <b>X = N ÷ (R + Z)</b> — 500 users, 2 s, 8 s → 50 req/s; 80 req/s needs 800 users.</li>
<li>Availability = <b>MTBF ÷ (MTBF + MTTR)</b>; MTBF = MTTF + MTTR; R(t) = e<sup>−λt</sup>; λ = 1/MTBF.</li>
<li>99% ≈ 3.65 days/yr down · 99.9% ≈ 8.76 h · 99.99% ≈ 52.6 min.</li>
<li>Pairwise: 3×3×3 = 27 → 9 tests. SUS avg ≈ 68. ~5 users per usability round. Text expansion 20–40%.</li>
<li>DDP = caught ÷ (caught + escaped). Execution rate = executed ÷ planned; pass rate = passed ÷ executed.</li></ul>
<h3>New lists to remember</h3>
<ul><li>V-model: Really Smart Architects Make Code (R↔Acceptance, S↔System, A↔Integration, M↔Unit).</li>
<li>Test doubles: Dumb Students Make Fake Spies (dummy, stub, mock, fake, spy) + driver + fixture.</li>
<li>Security: CIA + Authentication, Authorisation, Audit. SAST vs DAST, STRIDE, OWASP Top 10.</li>
<li>Regression: Cool People Rarely Skip Practice Papers. Retest ≠ regression; smoke ≠ sanity.</li>
<li>Acceptance forms: UAT, BAT, contract/regulatory, OAT, alpha/beta, FAT/SAT.</li>
<li>Use case: actors, pre, trigger, main, alternate, exception, post, rules; scenario = main + one detour.</li></ul>`,
mistakes:[
 'Swapping stub and driver: a stub is <b>called by</b> the unit (replaces a lower module); a driver <b>calls</b> the unit (replaces a higher module).',
 'Calling load and stress testing the same: load stays within expected limits; stress goes beyond them to find the breaking point and recovery behaviour.',
 'Confusing alpha (internal, developer site) with beta (external, user site).',
 'Treating regression testing as only rerunning the failed test (that is retesting).',
 'Writing use-case tests for the main flow only: alternate and exception flows are where defects hide.',
 'Stating acceptance criteria that cannot be measured.',
 'Ignoring non-functional types: always mention performance, security and usability in system-test answers.',
 'Quoting metric formulas without a worked number: examiners reward the example.'
]
});
