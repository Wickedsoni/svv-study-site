/* Unit 5 additions from "21CSC404T Unit 5 Software Test Automation - Master Study Notes" (Nov 2026 upload). */
SVV.extend(5, {
news:'Manual vs automated table, good and poor automation candidates, the automation pyramid, eight framework types with examples, Page Object Model (with an Android Espresso robot version), automation scoring, ROI and break-even worked examples, weighted tool evaluation (81/90/93), commercial vs open source, Selenium waits, UFT vs Selenium, JMeter test-plan elements and report reading, OWASP ZAP, Playwright vs Cypress, test doubles with Mockito and MockK, coverage tools, QA vs QC, IEEE 730 and 12 future trends.',
add:{
/* ---------------------------------------------------------------- */
'skills-scope':{
 body:`
<h3>Manual vs automated testing</h3>
<table><tr><th>Aspect</th><th>Manual</th><th>Automated</th></tr>
<tr><td>Executed by</td><td>A person following steps</td><td>A tool running scripts</td></tr>
<tr><td>Speed / repetition</td><td>Slow, tiring when repeated</td><td>Fast, unattended, any hour</td></tr>
<tr><td>Initial cost</td><td>Low</td><td>High (tool, framework, scripts)</td></tr>
<tr><td>Cost per run</td><td>High and constant</td><td>Very low after development</td></tr>
<tr><td>Accuracy</td><td>Slips on repetition</td><td>Consistent</td></tr>
<tr><td>Exploring / judging</td><td>Strong: intuition, look and feel</td><td>Weak: checks only what is scripted</td></tr>
<tr><td>Adapting to change</td><td>Easy</td><td>Scripts break, need maintenance</td></tr>
<tr><td>Best for</td><td>Exploratory, usability, ad hoc, one-off</td><td>Regression, load, data-driven, cross-configuration</td></tr></table>
<p>Automation <b>complements</b> manual testing. "An automated bad test only fails faster."</p>
<p><b>Benefits (8):</b> less time/cost for repeated testing; fast CI feedback; reliable repeatability; wider coverage (data, configs, browsers, long runs); tests impossible manually (thousands of users, ms timing, concurrency); testers freed for design and exploration; stored objective results; enables agile/DevOps.</p>
<p><b>Limits:</b> finds mostly regressions, not new defect types; doesn't remove manual testing or improve test design by itself; large initial and maintenance effort; not everything should be automated; tool/skill costs; false security from shallow suites; tools have their own limits (canvas, captcha); payback takes several cycles. <b>False beliefs:</b> "automation halves the team", "a recorded test is a good test", "the tool finds all defects", "100% automation is the goal", "it's a one-time job".</p>
<h3>What to automate — and what not</h3>
<table><tr><th>Good candidates</th><th>Poor candidates</th></tr>
<tr><td>Regression suites; smoke/BVT; data-driven tests (ECP/BVA rows); stable mature features; high-risk business paths; performance/load/stress; cross-browser/platform; API, unit and integration tests; tedious set-up/tear-down; objectively checkable results</td><td>Run once or rarely; features still changing fast; usability, look-and-feel, accessibility judgement, exploratory; hard-to-state expected results (oracle problem); tests needing physical actions; script cost &gt; lifetime manual cost</td></tr></table>
<h3>Test automation pyramid</h3>
<table><tr><th>Layer</th><th>Share</th><th>Speed</th><th>Maintenance</th><th>Tools</th></tr>
<tr><td>UI end-to-end</td><td>Smallest</td><td>Minutes</td><td>High</td><td>Selenium, Playwright, Cypress, Espresso</td></tr>
<tr><td>Service / API / integration</td><td>Middle</td><td>Seconds</td><td>Medium</td><td>REST Assured, Postman, Karate</td></tr>
<tr><td>Unit</td><td>Largest</td><td>Milliseconds</td><td>Low</td><td>JUnit, pytest, NUnit</td></tr></table>
<p>An <b>inverted pyramid</b> (many UI, few unit tests) gives slow, flaky pipelines. Manual exploratory testing sits alongside.</p>
<h3>Skills and roles</h3>
<p>Testing fundamentals; programming (Java, Python, JS, C#, Kotlin; OOP, exceptions, Git); framework design (modular, data/keyword-driven, page objects, config, logging, reports); tool knowledge; application and web tech (HTML, DOM, HTTP, REST, XPath/CSS, JSON, SQL); build/CI/DevOps (Maven/Gradle, Jenkins, GitHub Actions, Docker); debugging (product vs script vs environment failure); soft skills. <b>Roles:</b> automation architect, automation engineer / <b>SDET</b>, manual tester/analyst (designs tests, keywords), tool admin, environment/CI engineer.</p>`,
 mn:[{hook:'Automate when it\'s "RSVP-ed": Repeated, Stable, Valuable, Predictable', text:'Run often · feature stable · high business value/risk · result objectively checkable. Missing any letter → keep it manual.'},
     {hook:'Pyramid: "Many Units, Some Services, Few UIs"', text:'Upside-down = an ice-cream cone (slow, flaky, melts).'}],
 dg:{svg:D.pyramid(['UI / E2E (few)','Service / API (some)','Unit tests (many)'],{left:['slow · brittle · costly','fast · cheap · stable']}),cap:'Test automation pyramid: most tests at the unit level, fewest at the UI.'},
 qs:[
  {q:'Define test automation. State two benefits and two limitations.', m:'Short', a:`<p>Using software (tools, scripts, frameworks) to perform test activities otherwise done by people: set-up, execution, comparison with expected results, recording and reporting. Benefits: fast repeatable regression; early feedback in CI; wider coverage; load tests impossible manually. Limitations: high initial and maintenance cost; finds mainly regressions; can't judge usability; false confidence from shallow suites.</p>`},
  {q:'Name four types of tests that are good candidates for automation.', m:'Short', a:`<p>Regression suites, smoke/build verification tests, data-driven tests with many input combinations, performance/load tests, cross-browser/configuration tests, API and unit tests.</p>`},
  {q:'What is the test automation pyramid?', m:'Short', a:`<p>A guide for distributing automated tests: the most at the unit level (fast, cheap, stable), a moderate number at the service/API level, and the fewest at the UI end-to-end level (slow, brittle, costly). An inverted pyramid gives slow, flaky pipelines.</p>`},
  {q:'Discuss the scope of test automation: benefits, limitations, what to automate and what not, and the skills required.', m:'Long', a:`<p>Definition and manual-vs-automated table. Eight benefits; limits and false beliefs. Good vs poor candidates with reasons; scope criteria (stability, frequency, data variations, risk, feasibility, effort, number of releases) and the pyramid. Skills table and team roles (architect, SDET, analyst, tool admin, CI engineer).</p>`}
 ]},
/* ---------------------------------------------------------------- */
architecture:{
 body:`
<h3>Framework types</h3>
<table><tr><th>Framework</th><th>Idea</th><th>Strength</th><th>Weakness</th></tr>
<tr><td>Linear (record &amp; playback)</td><td>Recorded steps in sequence</td><td>Quick start, no coding</td><td>No reuse, breaks easily</td></tr>
<tr><td>Modular</td><td>Script per module; tests call them</td><td>Reuse, less rework</td><td>Data still in scripts</td></tr>
<tr><td>Library architecture</td><td>Common functions in libraries</td><td>More reuse</td><td>Needs programming skill</td></tr>
<tr><td>Data-driven</td><td>Same script, many data rows from file/DB</td><td>Wide coverage, cheap to add data</td><td>Data management; logic in code</td></tr>
<tr><td>Keyword-driven (table-driven)</td><td>Steps as keywords + args; engine maps to code</td><td>Testers write tests without coding</td><td>Costly keyword library; slower debugging</td></tr>
<tr><td>Hybrid</td><td>Modular + data-driven + keyword-driven</td><td>Best of each</td><td>Complex; needs governance</td></tr>
<tr><td>BDD</td><td>Given/When/Then scenarios linked to step code (Cucumber, SpecFlow, Behave)</td><td>Shared language, living docs</td><td>Extra layer; verbose scenarios</td></tr>
<tr><td>Model-based</td><td>Tests generated from a model</td><td>Systematic coverage</td><td>Needs good models and tools</td></tr></table>
<p><b>Data-driven example</b> (one login script, many rows):</p>
<pre><code>username,password,expected
student01,Pass@123,Dashboard
student01,wrong,Invalid credentials
,Pass@123,Username required</code></pre>
<p><b>Keyword-driven example:</b></p>
<table><tr><th>Step</th><th>Keyword</th><th>Arg 1</th><th>Arg 2</th></tr>
<tr><td>1</td><td>OpenBrowser</td><td>https://shop.example</td><td>chrome</td></tr><tr><td>2</td><td>Login</td><td>student01</td><td>Pass@123</td></tr>
<tr><td>3</td><td>Search</td><td>laptop</td><td></td></tr><tr><td>4</td><td>VerifyText</td><td>Results for laptop</td><td></td></tr><tr><td>5</td><td>CloseBrowser</td><td></td><td></td></tr></table>
<p><b>BDD example:</b></p>
<pre><code>Feature: Login
  Scenario: Wrong password is rejected
    Given the user is on the login page
    When the user enters a valid username and a wrong password
    Then the message "Invalid credentials" is shown</code></pre>
<h3>Page Object Model (POM)</h3>
<p>Each screen has a class holding its <b>locators</b> and <b>user actions</b>; tests call the actions and never touch locators. Change a locator in one place; readable tests; clean split between <i>what</i> and <i>how</i>. <b>Rules:</b> page methods return the next page object or data; <b>assertions live in tests</b>, not page classes; no waits scattered in tests.</p>
<pre><code># pages/login_page.py  (Selenium, from the notes)
class LoginPage:
    def __init__(self, driver): self.driver = driver
    def login(self, user, pwd):
        self.driver.find_element("id", "username").send_keys(user)
        self.driver.find_element("id", "password").send_keys(pwd)
        self.driver.find_element("id", "loginBtn").click()
        return DashboardPage(self.driver)</code></pre>
<p><b>Same idea on Android (Espresso "robot" pattern, Kotlin):</b></p>
<pre><code>class LoginRobot {
    fun login(user: String, pwd: String): DashboardRobot {
        onView(withId(R.id.username)).perform(typeText(user))
        onView(withId(R.id.password)).perform(typeText(pwd), closeSoftKeyboard())
        onView(withId(R.id.loginBtn)).perform(click())
        return DashboardRobot()
    }
}
// test: LoginRobot().login("student01", "Pass@123").assertWelcomeShown()</code></pre>`,
 mn:[{hook:'Framework types: "Lazy Monkeys Like Data, Keys, Hybrids, Bananas & Models"', letters:[['L','Linear'],['M','Modular'],['L','Library'],['D','Data-driven'],['K','Keyword-driven'],['H','Hybrid'],['B','BDD'],['M','Model-based']], text:''},
     {hook:'POM rule: "Pages know HOW, tests know WHAT"', text:'Locators and actions in page classes; assertions only in tests.'}],
 qs:[
  {q:'What is a data-driven framework? Give an example.', m:'Short', a:`<p>A framework where one test script runs repeatedly with input and expected values read from an external source (CSV, Excel, DB), separating data from logic. Example: one login script reading rows student01/Pass@123 → Dashboard; student01/wrong → "Invalid credentials"; blank user → "Username required".</p>`},
  {q:'Explain keyword-driven testing in one paragraph.', m:'Short', a:`<p>Test steps are written in a table as keywords (OpenBrowser, Login, Search, VerifyText) with arguments; an engine maps each keyword to code in a keyword library. Testers can write and read tests without programming and keywords are reused, but building and maintaining the keyword library is costly and debugging is slower.</p>`},
  {q:'What is the Page Object Model?', m:'Short', a:`<p>A design pattern in which each screen or component has a class containing its locators and the actions a user can perform; tests call these actions instead of touching locators. A UI change is fixed in one place, tests are readable and reusable. Page methods return the next page object; assertions stay in tests.</p>`}
 ]},
/* ---------------------------------------------------------------- */
'process-model':{
 body:`
<h3>Deciding what to automate: weighted scoring</h3>
<p>Score each candidate 1–5 per factor × weight (frequency 3, stability 3, risk 2, feasibility 2; max 50).</p>
<table><tr><th>Candidate</th><th>Freq</th><th>Stab</th><th>Risk</th><th>Feas</th><th>Total</th></tr>
<tr><td>Login &amp; checkout regression</td><td>5</td><td>4</td><td>5</td><td>5</td><td>15+12+10+10 = <b>47</b></td></tr>
<tr><td>Search with 40 data combinations</td><td>4</td><td>5</td><td>3</td><td>5</td><td>12+15+6+10 = <b>43</b></td></tr>
<tr><td>New promotion screen (weekly change)</td><td>3</td><td>1</td><td>3</td><td>4</td><td>9+3+6+8 = <b>26</b></td></tr>
<tr><td>Monthly report layout</td><td>1</td><td>3</td><td>2</td><td>2</td><td>3+9+4+4 = <b>20</b></td></tr></table>
<p>Automate the first two; delay the promotion screen until stable; keep the report manual.</p>
<h3>Return on investment</h3>
<p class="formula">ROI = (Benefit − Cost) ÷ Cost × 100%     Break-even cycles = build cost ÷ saving per cycle</p>
<p>Cost = tool + infrastructure + training + script development + maintenance/execution support. Benefit = manual effort saved per cycle × cycles (+ intangibles: faster feedback, coverage, fewer escapes).</p>
<p><b>Worked:</b> manual regression 40 h per monthly release. One-time cost = 200 build + 50 tool/infra + 30 training = <b>280 h</b>. Per release: 4 h monitoring + 6 h maintenance = 10 h → saving = 40 − 10 = <b>30 h</b>. Break-even = 280/30 = 9.3 → <b>10 releases</b>. Over 24 releases: benefit 720, ROI = (720 − 280)/280 = <b>+157%</b>. Over 6 releases: benefit 180 → ROI = <b>−36%</b> (not worth it for a short-lived product).</p>
<h3>Maintenance — the biggest long-term cost</h3>
<p>Keep locators in one place; stable test IDs agreed with developers; review failures daily and classify (product defect, script defect, environment, data, flaky timing); refactor duplicates; delete obsolete tests; version scripts with the product. Track <b>maintenance effort ratio</b> (repair hours ÷ new-development hours) and <b>flaky rate</b> (pass/fail without change ÷ total; e.g. target &lt;2%).</p>
<table><tr><th>Process measure</th><th>Formula / use</th></tr>
<tr><td>Automation coverage</td><td>Automated ÷ total cases</td></tr>
<tr><td>Regression automated</td><td>Automated regression ÷ regression cases</td></tr>
<tr><td>Script productivity</td><td>Scripts ÷ person-day</td></tr>
<tr><td>Execution time saved</td><td>Manual − automated time</td></tr>
<tr><td>Failure classification</td><td>Share due to product / script / environment</td></tr>
<tr><td>Defects found by automation</td><td>Count and share</td></tr>
<tr><td>Maintenance effort ratio</td><td>Repair ÷ total automation hours</td></tr>
<tr><td>ROI and break-even</td><td>Business justification</td></tr></table>`,
 mn:[{hook:'ROI = "Gain minus pain, over pain"', text:'(Benefit − Cost) ÷ Cost. Always include maintenance in the cost.'},
     {hook:'Scoring factors: "Frequent, Stable, Risky, Feasible"', text:'Weights 3-3-2-2 in the notes\' example; max 50.'}],
 qs:[
  {q:'How is the break-even point of automation computed? Compute it for a build cost of 120 hours and a saving of 27 hours per cycle.', m:'Short', a:`<p>Break-even cycles = one-time automation build cost ÷ saving per cycle (manual effort − automated effort per cycle). 120 ÷ 27 = 4.4 → <b>5 cycles</b>.</p>`},
  {q:'Explain a process model for test automation with its phases, the plan, the ROI calculation and maintenance.', m:'Long', a:`<p>Phases (ATLM): decision to automate → tool acquisition → introduction and planning → design, development and execution → results analysis and reporting → maintenance; aligned with the development process. Plan contents. Scoring table (47/43/26/20). ROI formula with the 280 h / 30 h worked example: break-even 10 releases, +157% over 24, −36% over 6. Maintenance practices and measures (maintenance ratio, flaky rate, automation coverage).</p>`}
 ]},
/* ---------------------------------------------------------------- */
'tool-selection':{
 body:`
<h3>Selection criteria</h3>
<table><tr><th>Group</th><th>Criteria</th></tr>
<tr><td>Functional fit</td><td>Must-haves: technology support, object recognition, data/keyword features, reporting, API and CI integration</td></tr>
<tr><td>Technical</td><td>Stability, speed, scalability, parallel runs, cross-browser/mobile, language, extensibility</td></tr>
<tr><td>Usability</td><td>Learning curve, docs, readable scripts, debugging</td></tr>
<tr><td>Integration</td><td>Test management, defect tracker, VCS, CI, cloud grids</td></tr>
<tr><td>Skills</td><td>Team skills, job market, training</td></tr>
<tr><td>Vendor &amp; community</td><td>Viability, support SLAs, release frequency, community, roadmap</td></tr>
<tr><td>Cost</td><td>Licence, support, training, hardware/cloud, scripting; total cost of ownership over 3–5 years</td></tr>
<tr><td>Risk</td><td>Lock-in, proprietary formats, end-of-life, security</td></tr>
<tr><td>Organisational fit</td><td>Standards, compliance, culture, number of users</td></tr></table>
<h3>Commercial vs open source</h3>
<table><tr><th>Aspect</th><th>Commercial (UFT, TestComplete, LoadRunner, Tosca)</th><th>Open source (Selenium, Playwright, JMeter, Appium, pytest)</th></tr>
<tr><td>Licence</td><td>High purchase + renewal</td><td>None</td></tr>
<tr><td>Support</td><td>Vendor contract, training</td><td>Community; paid third-party</td></tr>
<tr><td>Ease of start</td><td>Integrated IDE, record/playback, built-in reports</td><td>Assemble libraries; programming skill</td></tr>
<tr><td>Flexibility</td><td>Limited to vendor features</td><td>Highly extensible, many languages</td></tr>
<tr><td>Lock-in</td><td>Higher</td><td>Lower</td></tr>
<tr><td>Skills in market</td><td>Specific</td><td>Wide</td></tr>
<tr><td>Total cost</td><td>Licence + training</td><td>More people and set-up effort</td></tr></table>
<p>Neither is always better: regulated firms may want vendor support and validation evidence; developer-heavy product companies often prefer open source.</p>
<h3>Weighted evaluation (worked)</h3>
<p>Weights (total 100): technology fit 30, usability 15, integration 20, reporting 10, vendor/community 10, cost 15. Score 1–5; weighted score = Σ(weight × score) ÷ 5 (max 100).</p>
<table><tr><th>Criterion</th><th>W</th><th>A (commercial)</th><th>B (Selenium)</th><th>C (Playwright)</th></tr>
<tr><td>Technology fit</td><td>30</td><td>4</td><td>5</td><td>5</td></tr><tr><td>Usability</td><td>15</td><td>5</td><td>3</td><td>4</td></tr>
<tr><td>Integration</td><td>20</td><td>4</td><td>5</td><td>5</td></tr><tr><td>Reporting</td><td>10</td><td>5</td><td>3</td><td>4</td></tr>
<tr><td>Vendor/community</td><td>10</td><td>5</td><td>5</td><td>4</td></tr><tr><td>Cost</td><td>15</td><td>2</td><td>5</td><td>5</td></tr>
<tr><td><b>Score</b></td><td></td><td>405/5 = <b>81</b></td><td>450/5 = <b>90</b></td><td>465/5 = <b>93</b></td></tr></table>
<p>C wins, then B; A loses on cost. A tool failing a <b>mandatory</b> requirement is excluded whatever its score; confirm with a pilot.</p>
<p><b>Introducing the tool:</b> management support and realistic goals; <b>pilot first</b>, expand gradually (no big-bang roll-out); champions and training, a tool owner; script standards and reviews; integrate with existing process; share experience (wiki, community of practice); review benefits regularly. Risks: unrealistic expectations, underestimated training/scripting, no maintenance plan, tool over test design, framework known by one person.</p>
<p><b>Build vs buy:</b> compare development + maintenance cost, time to availability, fit, key-person risk against existing tools; reusing open-source components is often the middle path.</p>`,
 mn:[{hook:'Selection criteria: "Fit, Tech, Use, Integrate, Skills, Vendor, Cost, Risk, Org"', text:'"Funny Tigers Usually Invite Sleepy Vultures, Cats, Rats & Owls".'},
     {hook:'Weighted score = Σ(w × s) ÷ 5', text:'Weights sum to 100, scores 1–5, so dividing by 5 gives a mark out of 100.'}],
 qs:[
  {q:'List four criteria for selecting a test tool. Why is a pilot done?', m:'Short', a:`<p>Functional fit (must-have features, technology support), technical (stability, parallel runs), usability/learning curve, integration (CI, test management, defect tracker), team skills, vendor/community support, total cost of ownership, risk of lock-in. A pilot (proof of concept) on a real part of the product checks the tool actually works with the application, estimates effort and benefits, and finds problems before a large investment and roll-out.</p>`},
  {q:'Describe the process of selecting a test tool. Prepare a weighted evaluation matrix for three tools.', m:'Long', a:`<p>Process: requirements (must-have vs desirable) → market survey → shortlist → proof of concept → weighted scoring → pilot → decision → roll-out → review. Criteria groups table. Commercial vs open-source table. Matrix: weights 30/15/20/10/10/15; Tool A 81, Tool B 90, Tool C 93 (show the products); exclude tools failing a mandatory criterion. Introducing the tool and build-vs-buy.</p>`}
 ]},
/* ---------------------------------------------------------------- */
'functional-web-tool':{
 body:`
<h3>Selenium waits</h3>
<table><tr><th>Wait</th><th>Behaviour</th><th>Advice</th></tr>
<tr><td>Implicit</td><td>Global time to retry element lookup</td><td>Don't mix with explicit</td></tr>
<tr><td><b>Explicit</b> (WebDriverWait + expected_conditions)</td><td>Waits up to a limit for a specific condition (visible, clickable, text present)</td><td><b>Preferred</b></td></tr>
<tr><td>Fluent</td><td>Explicit wait with polling interval and ignored exceptions</td><td>Special cases</td></tr>
<tr><td>Fixed sleep</td><td>Waits a fixed time</td><td>Avoid: slow and still unreliable</td></tr></table>
<p><b>Actions:</b> click, send_keys, clear, Select (dropdown), ActionChains (hover, drag-drop), alerts, frames, windows/tabs, file upload, JS execution, screenshots. <b>Checkpoints:</b> text, attributes, presence, URL, title, table contents, DB values. <b>Data-driven:</b> pytest <code>@parametrize</code> over CSV rows.</p>
<p><b>Record &amp; playback limits:</b> brittle locators, hard-coded data, no waits or structure, duplicated steps — use the recorder only to start or learn locators, then refactor into page objects.</p>
<h3>UFT One (formerly QTP) vs Selenium</h3>
<table><tr><th>Feature</th><th>UFT One</th><th>Selenium WebDriver</th></tr>
<tr><td>Licence</td><td>Commercial</td><td>Open source</td></tr>
<tr><td>Scripting</td><td>VBScript (also JS recently)</td><td>Java, Python, C#, JS, Ruby, Kotlin</td></tr>
<tr><td>Applications</td><td>Web, Windows desktop, SAP, Java, .NET, mainframe</td><td>Browsers (mobile via Appium)</td></tr>
<tr><td>Objects</td><td>Object repository + smart identification</td><td>Locators in code / page objects</td></tr>
<tr><td>Record/playback</td><td>Strong, Keyword View</td><td>Selenium IDE (basic)</td></tr>
<tr><td>Checkpoints</td><td>Built-in: standard, text, bitmap, table, DB, XML, page</td><td>Assertions in code</td></tr>
<tr><td>Data</td><td>Built-in Excel-like data table</td><td>External files/libraries</td></tr>
<tr><td>Reporting</td><td>Built-in run results</td><td>External (Allure, pytest-html)</td></tr>
<tr><td>Cost / lock-in</td><td>High / higher</td><td>None / lower</td></tr></table>
<p>UFT example: <code>Browser("Shop").Page("Login").WebEdit("username").Set "student01"</code> → <code>.WebButton("Login").Click</code> → checkpoint on the heading. Same principle: identify object, act, check.</p>
<h3>Apache JMeter (web load testing)</h3>
<p>Open-source, Java-based; generates load at protocol level (HTTP/S, REST, SOAP, JDBC, FTP, JMS…) with threads — <b>no browser</b> — so one machine can simulate thousands of users.</p>
<table><tr><th>Element</th><th>Function</th></tr>
<tr><td>Test Plan</td><td>Root container</td></tr>
<tr><td>Thread Group</td><td>Number of virtual users, <b>ramp-up</b> (time to start all users), loop count/duration</td></tr>
<tr><td>Samplers</td><td>Send requests (HTTP Request, JDBC Request)</td></tr>
<tr><td>Logic controllers</td><td>Loop, If, Transaction, Random</td></tr>
<tr><td>Config elements</td><td>HTTP Request Defaults, Cookie Manager, <b>CSV Data Set Config</b>, variables</td></tr>
<tr><td>Timers</td><td>Think time (Constant, Uniform Random)</td></tr>
<tr><td>Pre/post-processors</td><td>Extract dynamic values (Regex, JSON Extractor) for correlation, e.g. CSRF tokens</td></tr>
<tr><td>Assertions</td><td>Response, Duration, JSON assertions</td></tr>
<tr><td>Listeners</td><td>View Results Tree, Summary/Aggregate Report, graphs</td></tr></table>
<p><b>Demo steps:</b> Thread Group 50 users, ramp-up 25 s, 5 min → HTTP defaults + cookie manager → samplers GET /, POST /login (CSV data), search, add to cart, checkout → extract CSRF token → uniform random timer 1–3 s → assertions (200, "Order confirmed", 3,000 ms) → listeners → run <b>non-GUI</b>: <code>jmeter -n -t shop_load.jmx -l results.jtl -e -o report_dir</code>.</p>
<p><b>Reading the Aggregate Report (worked):</b> 12,000 samples in 300 s → throughput 40 req/s; average 820 ms; 95% line 2,300 ms; errors 0.4% → passes (criteria: 95% line &lt; 3,000 ms, errors &lt; 1%). At 100 users: average 2,900 ms, 95% line 7,800 ms, errors 6% → fails; the knee lies between 50 and 100 users. Percentiles are used because averages hide slow outliers. Run types: load, stress, spike, soak, scalability; distributed agents; performance gate in Jenkins.</p>
<h3>OWASP ZAP (web security)</h3>
<p>Open-source intercepting proxy and scanner: <b>spider</b> (crawl), <b>passive scan</b> (headers, cookie flags, leaks without attacking), <b>active scan</b> (SQLi, XSS, path traversal — only with authorisation on test systems), fuzz/intercept, alerts by risk with CVE/CWE, headless in CI (Docker baseline/full scans). Verify alerts manually (false positives); a clean scan does not prove security.</p>
<h3>Playwright vs Cypress</h3>
<table><tr><th></th><th>Playwright</th><th>Cypress</th></tr>
<tr><td>Languages</td><td>JS/TS, Python, Java, .NET</td><td>JS/TS</td></tr>
<tr><td>Browsers</td><td>Chromium, Firefox, WebKit</td><td>Chromium family, Firefox, WebKit (experimental)</td></tr>
<tr><td>Waiting</td><td>Auto-wait for actionable elements</td><td>Automatic retry of commands and assertions</td></tr>
<tr><td>Architecture</td><td>Out of process, drives browser via protocol</td><td>Runs inside the browser with the app</td></tr>
<tr><td>Strengths</td><td>Parallel, multi-tab, tracing, network interception, API testing</td><td>Interactive runner, time-travel debugging</td></tr>
<tr><td>Limits</td><td>Smaller ecosystem than Selenium</td><td>Multi-tab/cross-origin limits, no native mobile</td></tr></table>
<p><b>Web test checklist:</b> functional (links, validation, navigation, session timeout, cookies, 404/500, upload/download); usability/accessibility; compatibility; performance; security; database integrity; interfaces (payment, email, SMS); internationalisation.</p>`,
 mn:[{hook:'JMeter elements: "The Tired Student Logs Coffee To Prevent An Late-night"', letters:[['T','Test Plan'],['T','Thread Group'],['S','Samplers'],['L','Logic controllers'],['C','Config elements'],['T','Timers'],['P','Pre/Post-processors'],['A','Assertions'],['L','Listeners']], text:''},
     {hook:'JMeter ≠ Selenium', text:'JMeter speaks HTTP without a browser (load). Selenium drives a real browser (functional UI). Don\'t mix them up.'},
     {hook:'Waits: "Explicit is Excellent, Sleep is Silly"', text:'Prefer explicit waits for a specific condition; never fixed sleeps.'}],
 dg:{svg:D.layers(['Test Plan',['Thread Group (users, ramp-up, loops)','Config elements (defaults, CSV, cookies)'],['Samplers (HTTP, JDBC)','Logic controllers','Timers (think time)'],['Pre/post-processors (extract tokens)','Assertions (code, text, duration)'],'Listeners → Aggregate report, HTML dashboard']),cap:'JMeter test plan tree, top to bottom.'},
 qs:[
  {q:'Differentiate implicit and explicit waits.', m:'Short', a:`<p>An implicit wait sets a global timeout for every element lookup, retrying until the element appears. An explicit wait (WebDriverWait with expected_conditions) waits up to a limit for a specific condition on a specific element (visible, clickable, text present) and is preferred. Don't mix them; never use fixed sleeps.</p>`},
  {q:'What is a thread group and ramp-up period in JMeter?', m:'Short', a:`<p>A thread group defines the virtual users: number of threads (users), ramp-up period and loop count/duration. The ramp-up period is the time JMeter takes to start all threads, e.g. 50 users with 25 s ramp-up starts 2 users per second, giving a realistic gradual load.</p>`},
  {q:'Demonstrate a web testing tool (JMeter): elements of a test plan, steps to build a load test, running and reading the report. Mention ZAP and Playwright.', m:'Long', a:`<p>Elements table (test plan, thread group, samplers, controllers, config, timers, processors, assertions, listeners). Steps: 50 users/25 s ramp-up → defaults + cookies → samplers with CSV data → CSRF extraction → think time → assertions → listeners → non-GUI command. Reading: throughput 12,000/300 = 40 req/s, 95% line 2,300 ms, 0.4% errors → pass; 100 users fails → knee between. ZAP: proxy, spider, passive/active scan, CI. Playwright: auto-wait, multi-browser, tracing; compare with Cypress.</p>`},
  {q:'Compare UFT One with Selenium WebDriver.', m:'Short', a:`<p>UFT: commercial, VBScript, web + desktop + SAP + mainframe, object repository with smart identification, strong record/playback and keyword view, built-in checkpoints, data table and reports, high cost/lock-in. Selenium: open source, many languages, browsers only (Appium for mobile), locators in code/page objects, basic IDE recorder, assertions in code, external reporting, no licence cost.</p>`}
 ]},
/* ---------------------------------------------------------------- */
'unit-tool':{
 body:`
<h3>Test doubles</h3>
<table><tr><th>Double</th><th>Behaviour</th></tr>
<tr><td>Dummy</td><td>Passed but never used</td></tr>
<tr><td>Stub</td><td>Returns canned answers</td></tr>
<tr><td>Mock</td><td>Pre-programmed expectations; test verifies interactions (was send called once?)</td></tr>
<tr><td>Spy</td><td>Real object wrapped to record calls</td></tr>
<tr><td>Fake</td><td>Working lightweight implementation (in-memory DB)</td></tr></table>
<pre><code>// Mockito (Java, from the notes): charge the gateway exactly once
@Test void chargesGatewayOnce() {
    PaymentGateway gateway = Mockito.mock(PaymentGateway.class);
    Mockito.when(gateway.charge("C1", 500.0)).thenReturn(true);
    OrderService service = new OrderService(gateway);
    assertTrue(service.placeOrder("C1", 500.0));
    Mockito.verify(gateway, Mockito.times(1)).charge("C1", 500.0);
}</code></pre>
<pre><code>// Same test in Kotlin with MockK
@Test fun chargesGatewayOnce() {
    val gateway = mockk&lt;PaymentGateway&gt;()
    every { gateway.charge("C1", 500.0) } returns true
    assertTrue(OrderService(gateway).placeOrder("C1", 500.0))
    verify(exactly = 1) { gateway.charge("C1", 500.0) }
}</code></pre>
<p>The <code>returns true</code> part makes it a stub; the <code>verify</code> makes the same object act as a mock.</p>
<h3>Coverage tools</h3>
<table><tr><th>Tool</th><th>Language</th><th>Output</th></tr>
<tr><td>JaCoCo</td><td>Java / Kotlin</td><td>Line, branch, method; HTML/XML for CI</td></tr>
<tr><td>coverage.py + pytest-cov</td><td>Python</td><td><code>pytest --cov=discount --cov-report=term-missing</code> lists uncovered lines</td></tr>
<tr><td>Istanbul (nyc) / c8</td><td>JavaScript</td><td>Statement, branch, function</td></tr>
<tr><td>gcov / lcov</td><td>C / C++</td><td>Line, branch</td></tr></table>
<p>Coverage shows what was <b>not</b> tested; it doesn't prove assertions are meaningful — use <b>mutation testing</b> (PIT, MutPy) for that.</p>
<h3>Practices</h3>
<ol><li><b>FIRST</b>: Fast, Independent, Repeatable, Self-validating, Timely.</li>
<li><b>AAA</b>: Arrange, Act, Assert.</li>
<li>One behaviour per test, descriptive names (<code>negativeAmountIsRejected</code>).</li>
<li>TDD: red → green → refactor.</li>
<li>Run on every commit; fail the build on failing tests or coverage below the minimum.</li>
<li>No logic (loops/ifs) in tests; don't test private methods directly.</li>
<li>Mock external systems, not everything (over-mocking tests the mocks).</li>
<li>Maintain tests like production code.</li></ol>
<p><b>Static analysis in the same pipeline:</b> SonarQube (bugs, vulnerabilities, smells, duplication, coverage, <b>quality gate</b> e.g. no new blockers, ≥80% coverage on new code), Checkstyle, PMD, SpotBugs (Java), detekt and ktlint (Kotlin), Pylint, Flake8, ESLint.</p>`,
 mn:[{hook:'AAA = "Arrange, Act, Assert" — like a cooking recipe', text:'Prepare ingredients (data), cook (call the unit), taste (assert).'},
     {hook:'Coverage tells you what you DIDN\'T test', text:'High coverage ≠ good tests. Mutation score checks whether the assertions would catch a change.'}],
 qs:[
  {q:'What are test doubles? Differentiate a stub from a mock.', m:'Short', a:`<p>Test doubles replace a unit's real dependencies (DB, web service, clock) so tests are fast, isolated and deterministic: dummy, stub, mock, spy, fake. A stub returns canned answers (state-based checking). A mock is pre-programmed with expectations and the test verifies how it was called — arguments, count, order (behaviour-based checking).</p>`},
  {q:'Demonstrate a unit testing tool (JUnit or pytest): write tests with parametrisation, mocks and coverage for a given function.', m:'Long', a:`<p>Take <code>discount(amount)</code>: amount &lt; 0 → error; ≥ 500 → 10%; ≥ 1000 → 15%; else 0. JUnit 5: <code>@ParameterizedTest @CsvSource({"0,0","499,0","500,50","1000,150"})</code>; <code>assertThrows</code> for −1. Mock: OrderService with a mocked PaymentGateway, stub <code>charge</code> to return true, <code>verify(times(1))</code> (or MockK <code>every / verify(exactly = 1)</code>). Coverage with JaCoCo: 100% statement and branch; removing the 500 test shows a partly covered branch. Practices: FIRST, AAA, TDD, CI gate, mutation testing for strength.</p>`}
 ]},
/* ---------------------------------------------------------------- */
'test-mgmt-tool':{
 body:`
<h3>TestLink (open source) in brief</h3>
<p>Runs on a web server with PHP and a database. Concepts: <b>test project</b> (product) → <b>test suites</b> (folders) → <b>test cases</b> (steps, expected results); requirements assigned to cases; <b>test plans with builds</b>; execution (pass, fail, blocked); reports (plan metrics, results by build, requirement coverage, charts). Integrates with Mantis, Bugzilla, Jira. Suits small teams wanting free manual test management, with weaker automation integration than commercial tools.</p>
<p><b>Benefits:</b> one source of truth; traceability and audit evidence; reuse; real-time metrics; coordination of distributed teams; links between manual, automated and defect data.</p>
<p><b>Cautions:</b> data-entry and admin time; poorly written cases stay poor in a good tool; metrics still need interpretation; licence/hosting cost; needs naming and structure standards; data migration when the tool changes.</p>`,
 mn:[{hook:'TestLink hierarchy: "Project → Suite → Case, Plan → Build → Run"', text:'Design side (what to test) and execution side (which build, which result).'}],
 qs:[{q:'Name four features of a test management tool.', m:'Short', a:`<p>Requirements and test case repository with versioning; test plans/cycles and execution recording (pass, fail, blocked); defect-tracker integration (Jira, Bugzilla); traceability matrix and coverage reports; dashboards and metrics; CI/automation result import; user roles and audit trail.</p>`}]
},
/* ---------------------------------------------------------------- */
'challenges-future':{
 body:`
<h3>Challenges and responses</h3>
<table><tr><th>Challenge</th><th>Response</th></tr>
<tr><td>Unrealistic expectations</td><td>Measurable goals, communicate ROI and limits, pilot first</td></tr>
<tr><td>High initial cost</td><td>Business case; start with highest-value tests; open source where suitable</td></tr>
<tr><td>Script maintenance</td><td>Page objects, stable test attributes, modular design, daily failure review</td></tr>
<tr><td><b>Flaky tests</b> (timing, shared state, unstable env, data collisions)</td><td>Explicit waits, independent tests, isolated data, service virtualisation, quarantine + fix, flaky-rate target</td></tr>
<tr><td>Skills gap</td><td>Training, pairing, SDET roles, low-code for simple cases</td></tr>
<tr><td>Wrong tool</td><td>Requirements and pilot</td></tr>
<tr><td>Automating the wrong things</td><td>Scoring; pyramid</td></tr>
<tr><td>Poor test design</td><td>Unit 2 techniques, script reviews, mutation testing</td></tr>
<tr><td>Test data and environment</td><td>Data factories, containers, reset scripts, environment as code</td></tr>
<tr><td>Slow feedback</td><td>Pyramid, parallel grids, risk-based selection, smoke set per commit</td></tr>
<tr><td>Oracle problem</td><td>Reference data, properties, golden master, human review</td></tr>
<tr><td>Security/compliance</td><td>Secrets manager, masked data, access control</td></tr>
<tr><td>Vendor risk, key-person dependency</td><td>Open formats, abstraction layer, exit plan; documentation, shared ownership</td></tr>
<tr><td>Dynamic UIs; mobile fragmentation</td><td>Auto-wait tools, API-level tests, test hooks; prioritised device matrix, cloud farms, emulators</td></tr></table>
<p><b>Why automation efforts fail:</b> treated as a quick project not a software product; no planning/standards; no maintenance budget; too much UI-level automation; unclear ownership; disconnected from development; counting scripts instead of value.</p>
<h3>QA vs QC vs testing</h3>
<table><tr><th>Term</th><th>Focus</th><th>Examples</th></tr>
<tr><td>Quality assurance (SQA)</td><td>Process-oriented, <b>preventive</b></td><td>Process definition and audits, standards (ISO 9001, CMMI), reviews, training, defect prevention, metrics</td></tr>
<tr><td>Quality control</td><td>Product-oriented, <b>detective</b></td><td>Inspections, testing, verification</td></tr>
<tr><td>Testing</td><td>Main QC activity: dynamic evaluation</td><td>Levels and types (Units 2 and 3)</td></tr></table>
<p><b>SQA activities (IEEE 730):</b> quality planning, standards and procedures, reviews and audits, testing oversight, defect and problem management, configuration management support, metrics, supplier control, training, risk management, reporting to management. <b>Cost of quality</b> = prevention + appraisal + internal failure + external failure.</p>
<h3>12 trends shaping the future</h3>
<ol><li>Shift-left and shift-right (canary releases, feature flags, chaos engineering, A/B, observability).</li>
<li>Continuous testing in CI/CD with quality gates and on-demand environments.</li>
<li>AI/ML in testing: generated tests and data, self-healing locators, visual testing, defect prediction, log clustering — outputs must be reviewed.</li>
<li>Testing AI systems: non-determinism, data bias, drift, adversarial robustness, explainability, evaluation sets, prompt and guardrail testing.</li>
<li>Low-code / no-code automation.</li>
<li>Cloud testing and containers: device farms, ephemeral environments.</li>
<li>Service virtualisation and contract testing (Pact); API-first, event-driven.</li>
<li>DevSecOps: SAST, DAST, dependency and secrets scanning in the pipeline.</li>
<li>Performance and reliability engineering: SLOs, error budgets, resilience testing.</li>
<li>IoT, embedded, mobile, edge: simulation, hardware-in-the-loop, OTA updates.</li>
<li>Quality engineering: whole-team quality, testers as coaches.</li>
<li>Outcome metrics: <b>DORA</b> (deployment frequency, lead time, change failure rate, time to restore).</li></ol>
<p>The human tester still owns exploratory testing, usability judgement, ethics, domain insight, risk analysis and strategy.</p>
<h3>The course in one view</h3>
<table><tr><th>Unit</th><th>Core message</th></tr>
<tr><td>1</td><td>Fundamentals: principles, process, policy, defects and prevention</td></tr>
<tr><td>2</td><td>Test design: black box, white box, reviews, static analysis, coverage</td></tr>
<tr><td>3</td><td>Levels: unit, integration, system, acceptance + special types</td></tr>
<tr><td>4</td><td>Management: plan, organise, monitor, control, measure</td></tr>
<tr><td>5</td><td>Automation: scope, architecture, tools, SQA and the future</td></tr></table>`,
 mn:[{hook:'QA = Quality ASSURED by process (prevent) · QC = Quality CHECKED on product (detect)', text:''},
     {hook:'DORA 4: "Deploy Lots, Change Fails Rarely, Restore Quickly"', letters:[['D','Deployment frequency'],['L','Lead time for changes'],['C','Change failure rate'],['R','Time to restore service']], text:''},
     {hook:'Cost of quality: "PAIE" (pay)', letters:[['P','Prevention'],['A','Appraisal'],['I','Internal failure'],['E','External failure']], text:'QA spends on P and A so you pay less for I and E.'}],
 dg:{svg:D.compare({title:'Quality Assurance (SQA)',items:['Process-oriented','Preventive','Audits, standards, reviews, training','IEEE 730, ISO 9001, CMMI']},{title:'Quality Control (incl. testing)',items:['Product-oriented','Detective','Inspections, testing, verification','Levels and types of testing']},{mid:'vs'}),cap:'QA prevents defects through process; QC and testing detect them in the product.'},
 qs:[
  {q:'What is a flaky test? State two causes.', m:'Short', a:`<p>A test that passes and fails on the same code without any change. Causes: timing/synchronisation (fixed sleeps, async pages), shared state between tests, unstable environments, test-data collisions, external dependencies. Fix with explicit waits, independent tests, isolated data, service virtualisation; quarantine and track a flaky-rate target.</p>`},
  {q:'Differentiate quality assurance from quality control.', m:'Short', a:`<p>QA is process-oriented and preventive: it ensures the processes used to build software are adequate and followed (standards, audits, reviews, training, metrics; IEEE 730). QC is product-oriented and detective: it checks the product against requirements through inspections and testing. Testing is the main QC activity.</p>`},
  {q:'Discuss the challenges of test automation and suggest solutions. Explain software quality assurance and the future of testing.', m:'Long', a:`<p>Challenges table with responses (expectations, cost, maintenance, flaky tests, skills, tool fit, wrong candidates, poor design, data/environment, slow feedback, oracle problem, security, vendor and key-person risk, dynamic UIs, mobile fragmentation) and reasons automation fails. SQA: QA vs QC vs testing, IEEE 730 activities, quality models (ISO 25010, CMMI, TMMi), cost of quality. Future: the 12 trends (shift-left/right, continuous testing, AI in testing and testing AI, low-code, cloud, contract testing, DevSecOps, SRE, IoT, quality engineering, DORA) and the lasting role of the human tester.</p>`}
 ]}
},
/* ================================================================ */
flashcards:[
 ['Test script vs tool vs framework','Script = executable test case; tool = software supporting the activity; framework = libraries + conventions scripts are built on.'],
 ['"An automated bad test…"','…only fails faster. Automation doesn\'t fix poor test design.'],
 ['Good automation candidates','Regression, smoke/BVT, data-driven, stable features, high-risk paths, load, cross-browser, API/unit tests.'],
 ['Poor automation candidates','One-off, rapidly changing, usability/look-and-feel, exploratory, hard oracle, physical actions.'],
 ['Automation pyramid','Many unit, some API/service, few UI tests. Inverted = slow, flaky.'],
 ['SDET','Software Development Engineer in Test: builds automation scripts, frameworks and utilities.'],
 ['8 framework types','Linear, Modular, Library, Data-driven, Keyword-driven, Hybrid, BDD, Model-based.'],
 ['BDD format','Given / When / Then scenarios linked to step code (Cucumber, SpecFlow, Behave).'],
 ['POM rules','Locators + actions in page classes; methods return next page; assertions only in tests.'],
 ['Espresso equivalent of POM','The "robot" pattern: a Kotlin class per screen exposing user actions.'],
 ['Automation scoring example','Weights: frequency 3, stability 3, risk 2, feasibility 2 (max 50). Login/checkout 47 → automate first.'],
 ['ROI formula','(Benefit − Cost) ÷ Cost × 100%.'],
 ['Worked ROI','Cost 280 h, saving 30 h/release → break-even 10 releases; 24 releases → +157%; 6 → −36%.'],
 ['Maintenance effort ratio','Repair hours ÷ new-development hours (or total automation hours).'],
 ['Flaky rate','Tests that pass and fail without change ÷ total. Target e.g. < 2%.'],
 ['Weighted tool score','Σ(weight × score) ÷ 5; notes\' example A 81, B 90, C 93.'],
 ['Commercial vs open source (one line)','Commercial: licence, vendor support, IDE, lock-in. Open source: free, flexible, community, needs coding.'],
 ['Introducing a tool','Pilot first, expand gradually, champions + training, standards, integrate, review benefits.'],
 ['Implicit vs explicit wait','Implicit = global retry timeout. Explicit = wait for a specific condition (preferred). Never fixed sleep.'],
 ['UFT One','Commercial (formerly HP QTP): VBScript, object repository, smart identification, built-in checkpoints and data table.'],
 ['JMeter in one line','Open-source protocol-level load generator (no browser): threads = virtual users.'],
 ['JMeter thread group & ramp-up','Users, ramp-up time to start them all, loops/duration. 50 users / 25 s = 2 users per second.'],
 ['JMeter non-GUI command','jmeter -n -t plan.jmx -l results.jtl -e -o report_dir'],
 ['Why percentiles, not averages?','Averages hide slow outliers; criteria use 90/95/99% lines.'],
 ['OWASP ZAP features','Proxy, spider, passive scan, active scan, fuzzing, CI mode; verify alerts (false positives).'],
 ['Playwright vs Cypress','Playwright: out-of-process, multi-language, multi-tab, auto-wait. Cypress: in-browser, JS only, time-travel debugging.'],
 ['Test doubles (5)','Dummy, Stub, Mock, Spy, Fake.'],
 ['MockK equivalents','every { } returns … (stub); verify(exactly = 1) { } (mock check).'],
 ['Coverage tools','JaCoCo (Java/Kotlin), coverage.py (Python), Istanbul/c8 (JS), gcov/lcov (C/C++).'],
 ['AAA pattern','Arrange, Act, Assert.'],
 ['Quality gate (SonarQube)','Automatic merge check, e.g. no new blocker issues and ≥80% coverage on new code.'],
 ['TestLink concepts','Project → suites → cases; requirements; plans with builds; execution; reports.'],
 ['QA vs QC','QA = process, prevention (IEEE 730). QC = product, detection (testing, inspections).'],
 ['Cost of quality','Prevention + Appraisal + Internal failure + External failure ("PAIE").'],
 ['DORA metrics','Deployment frequency, lead time for changes, change failure rate, time to restore service.'],
 ['Why automation fails','Treated as a quick project, no standards, no maintenance budget, too much UI automation, unclear ownership, counting scripts not value.']
],
quiz:[
 {q:'Which is the BEST candidate for automation?',o:['A regression suite run on every build','A one-off data migration check','Judging the look and feel of a new screen','A feature redesigned every week'],a:0,why:'Repeated, stable, objectively checkable tests pay back automation cost.'},
 {q:'In the automation pyramid, the largest number of tests should be:',o:['Unit tests','UI end-to-end tests','Manual exploratory tests','Load tests'],a:0,why:'Unit tests are fastest, cheapest and most stable.'},
 {q:'A framework where testers write tables of actions like Login, Search, VerifyText is:',o:['Keyword-driven','Data-driven','Linear','Model-based'],a:0,why:'An engine maps each keyword to code.'},
 {q:'Given/When/Then scenarios belong to:',o:['BDD','Keyword-driven testing','Record and playback','Model-based testing'],a:0,why:'Behaviour-driven development tools: Cucumber, SpecFlow, Behave.'},
 {q:'In the Page Object Model, assertions should be placed in:',o:['The test methods','The page classes','The locator file','The driver factory'],a:0,why:'Pages know how; tests know what to check.'},
 {q:'Automation costs 280 h once and saves 30 h per release. Break-even is about:',o:['10 releases','5 releases','28 releases','3 releases'],a:0,why:'280/30 = 9.3 → 10.'},
 {q:'Over 6 releases with cost 280 h and benefit 180 h, ROI is:',o:['−36%','+36%','+157%','0%'],a:0,why:'(180 − 280)/280 = −0.357.'},
 {q:'Weights 30/15/20/10/10/15 and Tool C scores 5,4,5,4,4,5. Its weighted score (÷5) is:',o:['93','90','81','100'],a:0,why:'150 + 60 + 100 + 40 + 40 + 75 = 465; 465/5 = 93.'},
 {q:'A tool that fails a mandatory requirement but scores highest overall should be:',o:['Excluded','Selected anyway','Bought and customised','Ranked second'],a:0,why:'Must-have criteria act as gates before scoring.'},
 {q:'Which Selenium wait is preferred?',o:['Explicit wait (WebDriverWait)','Implicit wait mixed with explicit','time.sleep()','No wait'],a:0,why:'Explicit waits target a specific condition; fixed sleeps are slow and unreliable.'},
 {q:'UFT One identifies application objects mainly through:',o:['An object repository with smart identification','XPath strings only','Gherkin files','A Thread Group'],a:0,why:'Selenium uses locators in code; UFT uses a repository.'},
 {q:'In JMeter, the element that sets the number of virtual users and ramp-up is the:',o:['Thread Group','Listener','Sampler','Timer'],a:0,why:'Samplers send requests; listeners show results; timers add think time.'},
 {q:'Which JMeter element is used to add think time?',o:['Timer','Assertion','Listener','Config element'],a:0,why:'Constant or Uniform Random Timer.'},
 {q:'12,000 samples over 300 seconds gives a throughput of:',o:['40 requests/s','4 requests/s','400 requests/s','3,600 requests/s'],a:0,why:'12,000 / 300 = 40.'},
 {q:'JMeter differs from Selenium because JMeter:',o:['Generates load at protocol level without a browser','Drives a real browser','Only tests desktop apps','Is a commercial tool'],a:0,why:'A classic exam confusion.'},
 {q:'OWASP ZAP\'s passive scan:',o:['Inspects traffic for issues without attacking','Sends SQL injection payloads','Crawls pages only','Generates load'],a:0,why:'Active scan sends attacks; the spider crawls.'},
 {q:'A test double that verifies it was called exactly once with given arguments is a:',o:['Mock','Dummy','Fake','Stub'],a:0,why:'Mockito verify / MockK verify(exactly = 1).'},
 {q:'Which tool measures code coverage for Java/Kotlin?',o:['JaCoCo','JMeter','ZAP','TestLink'],a:0,why:'coverage.py for Python, Istanbul for JS, gcov for C.'},
 {q:'To check whether assertions are strong enough (not just coverage), use:',o:['Mutation testing (PIT, MutPy)','More record-and-playback','Load testing','A test management tool'],a:0,why:'Mutants that survive reveal weak assertions.'},
 {q:'Quality assurance is best described as:',o:['Process-oriented and preventive','Product-oriented and detective','Only executing tests','Only fixing defects'],a:0,why:'QC and testing are product-oriented and detective.'},
 {q:'Which is a DORA metric?',o:['Change failure rate','Cyclomatic complexity','Defect density','Pass rate'],a:0,why:'Deployment frequency, lead time, change failure rate, time to restore.'},
 {q:'Tests that fail intermittently without code changes are called:',o:['Flaky tests','Smoke tests','Sanity tests','Golden-master tests'],a:0,why:'Often caused by timing, shared state or unstable environments.'}
],
revision:`
<h3>New numbers and formulas (Unit 5)</h3>
<ul><li>ROI = (Benefit − Cost) ÷ Cost; break-even = build ÷ saving per cycle (280/30 → 10; 120/27 → 5).</li>
<li>Scoring weights 3-3-2-2 (max 50): 47, 43, 26, 20. Tool matrix ÷ 5: A 81, B 90, C 93.</li>
<li>JMeter: throughput = samples ÷ seconds; use 95% line, error %. Non-GUI: jmeter -n -t … -l … -e -o ….</li></ul>
<h3>New lists</h3>
<ul><li>Frameworks: linear, modular, library, data-driven, keyword-driven, hybrid, BDD, model-based.</li>
<li>POM: pages know how, tests know what. Android: Espresso robots.</li>
<li>JMeter: Test plan, Thread group, Samplers, Logic controllers, Config, Timers, Pre/Post-processors, Assertions, Listeners.</li>
<li>Waits: implicit, explicit (preferred), fluent, sleep (avoid). Doubles: dummy, stub, mock, spy, fake.</li>
<li>QA (process, prevent) vs QC (product, detect). Cost of quality PAIE. DORA 4.</li></ul>`,
mistakes:[
 'Claiming that automation replaces manual testing or finds most new defects.',
 'Listing tools without saying what each is for: always pair a tool with its category and use.',
 'Using fixed sleeps and calling them waits: explicit waits are preferred.',
 'Putting assertions or locators in the wrong layer: locators in page objects, assertions in tests.',
 'Forgetting maintenance cost in the ROI calculation.',
 'Answering a demonstration question without a sample script, steps or a screen-level workflow.',
 'Confusing JMeter (protocol-level load, no browser) with Selenium (drives a real browser).',
 'Confusing QA (process, prevention) with QC and testing (product, detection).'
]
});
