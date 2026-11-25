SVV.units.push({
n:5, short:'Test Automation', color:'var(--u5)',
title:'Software Test Automation',
blurb:'Automation skills and scope, framework architecture and types, tool requirements, the automation process model, tool selection (Pugh matrix), Selenium / PyTest / JUnit / TestRail demonstrations, challenges and the future of QA.',
map: D.tree('Unit 5 — Test Automation',[
  {t:'Design',leaves:['Skills','Scope','Architecture','Framework types']},
  {t:'Tooling',leaves:['Tool requirements','Process model','Tool selection','Pugh matrix']},
  {t:'Demonstrations',leaves:['Functional (Selenium)','Web (WebDriverWait)','Unit (PyTest/JUnit)','Test management (TestRail)']},
  {t:'Outlook',leaves:['Challenges','Future of SQA']}],{cw:190}),
topics:[
/* ------------------------------------------------------------------ */
{id:'skills-scope', title:'Automation: Skills and Scope Design',
 sum:'The technical and soft skills an automation team needs, and how to decide what to automate.',
 body:`
<p><b>Test automation</b> uses software tools to execute tests, compare actual with expected results and report outcomes with minimal manual effort. Designing for automation means defining <b>the skills of the team</b> and a clear <b>scope</b> of what will be automated.</p>
<h3>Skills</h3>
<div class="two"><div><b>Technical skills</b><ul><li>Programming (Python, Java, JavaScript, C#, Kotlin).</li><li>Automation frameworks &amp; tools (Selenium, Playwright, Cypress, Appium) and test management tools (Jira, TestRail).</li><li>SDLC and methodologies — Agile, DevOps, CI/CD.</li><li>API testing and database knowledge.</li><li>Version control (Git).</li><li>Cloud and containers (Docker, Kubernetes).</li></ul></div>
<div><b>Soft skills</b><ul><li>Analytical thinking &amp; problem solving.</li><li>Communication &amp; collaboration.</li><li>Attention to detail.</li><li>Adaptability &amp; continuous learning.</li><li>User-centric mindset.</li></ul></div></div>
<p><b>Generations of automation (Desikan &amp; Ramesh)</b> and the skill each needs: <b>1st — record &amp; playback</b> (tool usage skills); <b>2nd — data-driven</b> (scripting + test data design); <b>3rd — action/keyword-driven</b> (framework design and programming).</p>
<h3>Scope design</h3>
<ol><li><b>Identify automation candidates:</b> repetitive and time-consuming tests (regression, smoke); <b>stable</b> functionality; <b>critical workflows</b>; <b>data-driven</b> tests.</li>
<li><b>Define in-scope and out-of-scope:</b> what will be automated; what stays manual (needs human judgment, exploratory, too complex or unstable).</li>
<li><b>Establish goals &amp; objectives:</b> quantifiable (reduce test time, increase coverage/frequency) and aligned with business objectives.</li>
<li><b>Test data management:</b> how data is generated, manipulated and reset.</li>
<li><b>Integration into SDLC:</b> CI/CD pipelines; automated reporting and analysis.</li></ol>
<p>Desikan also lists: identify the <b>types of testing amenable</b> to automation (stress, reliability, performance, regression, functional); automate <b>areas less prone to change</b>; automate <b>tests pertaining to standards</b>; and consider <b>management aspects</b> (cost, effort, ROI).</p>
<p><b>Good candidates:</b> regression, smoke, data-heavy, performance/load, cross-browser. <b>Poor candidates:</b> exploratory, usability/look-and-feel, one-off tests, rapidly changing UI.</p>`,
 mn:[{hook:'Candidates "RSCD" — Repetitive, Stable, Critical, Data-driven', text:'"<b>R</b>eal <b>S</b>oldiers <b>C</b>arry <b>D</b>ata".'},
     {hook:'Scope steps: "Choose, Divide, Goal, Data, Pipeline"', text:'Candidates → In/out of scope → Goals → Test data → CI/CD integration.'},
     {hook:'Generations: Record → Data → Keyword ("RDK")', text:''}],
 dg:D.compare({title:'Automate ✓',items:['Regression & smoke suites','Stable features','Critical business flows','Data-driven (many inputs)','Load/performance','Cross-browser runs']},{title:'Keep manual ✗',items:['Exploratory testing','Usability / look & feel','One-off or rarely run tests','Frequently changing UI','Tests needing human judgment']},{mid:'vs'}),
 qs:[
  {q:'Explain the skills required for test automation and how the scope of automation is designed.', m:'Long', a:`<p><b>Skills</b> — technical: programming, frameworks/tools (Selenium, Playwright, Cypress, Appium, Jira, TestRail), SDLC/Agile/DevOps/CI-CD, API and DB testing, Git, cloud/containers; soft: analytical thinking, communication, attention to detail, adaptability, user-centric mindset. Generations: record-playback → data-driven → keyword/action-driven.</p><p><b>Scope</b> — identify candidates (repetitive, stable, critical, data-driven); define in-scope/out-of-scope (manual for exploratory, judgment-based, unstable); set measurable goals aligned with business; plan test data management; integrate with CI/CD and automated reporting. Desikan: automate test types amenable (regression, stress, performance), areas less prone to change, standards-related tests, considering management aspects (ROI).</p>`},
  {q:'Which tests should not be automated? Why?', m:'Short', a:`<p>Exploratory tests, usability/look-and-feel checks, one-off tests, features whose UI changes frequently, and tests needing human judgment — they either can't be scripted meaningfully or the maintenance cost outweighs the benefit.</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'architecture', title:'Architecture for Automation & Framework Types',
 sum:'What a test automation framework is, its architecture components, and the six framework types.',
 body:`
<p>A <b>test automation framework</b> is a combination of guidelines, concepts, processes, best practices, coding standards, project hierarchy, modularity and reporting mechanisms for efficient development and execution of test scripts. Choose <b>one</b> framework that suits your needs and apply it consistently (mixing increases confusion and errors).</p>
<p><b>Benefits:</b> ease of scripting, scalability, modularity, reusability, maximum coverage, recovery scenarios, minimal manual intervention, ready reporting, low maintenance; cloud frameworks run anywhere without owning devices.</p>
<h3>Generic automation architecture (Desikan &amp; Ramesh)</h3>
<ul><li><b>External modules</b> — TCDB and defect DB (test cases in, defects out).</li>
<li><b>Scenario and configuration file modules</b> — scenarios (which test cases run, in what order/combination) and configuration parameters (environment, data, iterations).</li>
<li><b>Test cases and test framework modules</b> — automated test cases and the framework engine that sets up, executes and cleans up.</li>
<li><b>Tools and results modules</b> — automation tools that drive the application; results stored for analysis.</li>
<li><b>Report generator and reports/metrics modules</b> — reports and metrics for stakeholders.</li></ul>
<h3>Criteria for choosing a framework</h3>
<p>Reusability, communication with other tools, multi-logic scenarios, data from multiple stores, CI readiness, extensibility, logs, error handlers, custom report messages, parallel execution, re-runs for failures, result presentation.</p>
<h3>Types of frameworks</h3>
<table><tr><th>Type</th><th>Idea</th><th>Pros</th><th>Cons</th></tr>
<tr><td><b>Linear scripting</b> (record &amp; playback)</td><td>Sequential scripts per test case</td><td>Very quick to create; supported by most tools</td><td>Not reusable; hard to maintain</td></tr>
<tr><td><b>BDD</b></td><td>Specs in plain language (Given/When/Then) validated by tests</td><td>Readable by BAs, devs, testers; non-programmers can edit</td><td>Needs much communication; impractical for short projects</td></tr>
<tr><td><b>Data-driven</b></td><td>Test data kept in external sources (Excel, CSV, DB), separate from scripts</td><td>Fewer scripts; flexible; maintainable</td><td>Complex; needs programming skill</td></tr>
<tr><td><b>Keyword-driven</b></td><td>Extends data-driven: actions as keywords (e.g. <i>login</i>, <i>click</i>) in tables</td><td>Keywords reused across scripts</td><td>Grows complicated as keywords multiply</td></tr>
<tr><td><b>Library architecture</b></td><td>Common tasks grouped into reusable functions in a library</td><td>High reusability, flexibility</td><td>Slower to write; data embedded in scripts</td></tr>
<tr><td><b>Hybrid</b></td><td>Combines two or more (usually data + keyword)</td><td>Works for any app; reusable; productive</td><td>Requires strong automation knowledge</td></tr></table>`,
 mn:[{hook:'Framework types: "Lazy Bears Drink Kiwi Lemonade Happily"', letters:[['L','Linear (record & playback)'],['B','BDD'],['D','Data-driven'],['K','Keyword-driven'],['L','Library architecture'],['H','Hybrid']], text:''},
     {hook:'Architecture layers: "Every Scenario Tests Tools, Reports" (ESTTR)', text:'<b>E</b>xternal (TCDB, defect DB) → <b>S</b>cenario &amp; config files → <b>T</b>est cases &amp; framework → <b>T</b>ools &amp; results → <b>R</b>eport generator &amp; metrics.'}],
 dg:[{svg:D.layers(['External modules: TCDB · Defect DB',['Scenario files','Configuration files'],['Test cases','Test framework (setup · run · cleanup)'],['Automation tools','Results'],['Report generator','Reports & metrics']],{W:600}),cap:'Generic test automation architecture (top to bottom = flow of a run)'},
     {svg:D.tree('Automation frameworks',[{t:'Linear',leaves:['Record & playback']},{t:'BDD',leaves:['Given / When / Then']},{t:'Data-driven',leaves:['External data']},{t:'Keyword',leaves:['Action words']},{t:'Library',leaves:['Reusable functions']},{t:'Hybrid',leaves:['Data + keyword']}],{cw:120}),cap:''}],
 qs:[
  {q:'What is a test automation framework? Explain the types with pros and cons.', m:'Long', a:`<p>A set of guidelines, standards, structure, reusable components and reporting for building and running automated tests. Types: <b>Linear</b> (record/playback — fast, not reusable); <b>BDD</b> (Given/When/Then, readable, needs collaboration, not for short projects); <b>Data-driven</b> (external data, fewer scripts, needs programming); <b>Keyword-driven</b> (reusable keywords, grows complex); <b>Library architecture</b> (reusable function library, slower to write, data embedded); <b>Hybrid</b> (combines data + keyword, flexible, needs expertise).</p>`},
  {q:'Draw and explain a generic architecture for test automation.', m:'Long', a:`<p>Layers: (1) External modules — TCDB supplies test cases, defect DB receives defects; (2) Scenario and configuration file modules — which tests run in what combination and with what parameters; (3) Test cases and test framework — framework sets up, executes, cleans up the automated cases; (4) Tools and results — tools drive the application, results are stored; (5) Report generator and reports/metrics — summarise results for stakeholders. Draw as stacked layers.</p>`},
  {q:'List criteria for choosing an automation framework.', m:'Short', a:`<p>Reusability, integration with other tools, multi-logic scenarios, multiple data sources, CI readiness, extensibility, logging, error handling, custom report messages, parallel execution, re-run of failures, result presentation.</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'tool-requirements', title:'Requirements for a Test Tool',
 sum:'The six groups of requirements an automation tool must meet.',
 body:`
<table><tr><th>Group</th><th>Requirements</th></tr>
<tr><td><b>1. Functionality &amp; features</b></td><td><b>Technology coverage</b> (web, mobile, desktop, APIs, DB); <b>test types</b> (functional, regression, performance, security); <b>scripting flexibility</b> (languages or codeless); <b>data-driven</b> support; <b>reporting &amp; analytics</b>; robust <b>object recognition</b>.</td></tr>
<tr><td><b>2. Ease of use &amp; maintenance</b></td><td>Intuitive interface; easy script creation and maintenance (record &amp; playback, self-healing); reusable components.</td></tr>
<tr><td><b>3. Integration &amp; compatibility</b></td><td>CI/CD integration; version control (Git); test management and bug tracking integration.</td></tr>
<tr><td><b>4. Scalability &amp; performance</b></td><td>Handles growing suites and complex apps; <b>parallel execution</b>; stable under load.</td></tr>
<tr><td><b>5. Support &amp; community</b></td><td>Vendor support and documentation; active user community.</td></tr>
<tr><td><b>6. Cost &amp; licensing</b></td><td>Licence model (purchase, maintenance, training); open-source (flexible, cheap) vs commercial (support, advanced features).</td></tr></table>
<h3>Framework-level requirements (Desikan &amp; Ramesh)</h3>
<p>No hard-coding (use config files) · test case/suite expandability · reuse of code across test types · automatic setup and cleanup · independent test cases · test case dependency support · insulating test cases during execution · coding standards and directory structure · selective and random execution · parallel execution on multiple systems · looping · grouping · execution based on previous results · remote execution · automatic archival of test data · reporting scheme · independence from languages · portability across platforms.</p>`,
 mn:[{hook:'Six groups: "Five Engineers Install Software Super Cheaply"', letters:[['F','Functionality & features'],['E','Ease of use & maintenance'],['I','Integration & compatibility'],['S','Scalability & performance'],['S','Support & community'],['C','Cost & licensing']], text:''},
     {hook:'Feature checklist: "TT-SDRO" — Technology, Test types, Scripting, Data-driven, Reporting, Object recognition', text:''}],
 dg:D.hub('Test tool requirements',['Functionality & features','Ease of use & maintenance','Integration & compatibility','Scalability & performance','Support & community','Cost & licensing'],{bw:150,bh:52}),
 qs:[
  {q:'Explain the requirements for a test automation tool.', m:'Long', a:`<p>(1) <b>Functionality</b>: technology coverage, test types, scripting flexibility, data-driven support, reporting, object recognition. (2) <b>Ease of use/maintenance</b>: intuitive UI, easy script maintenance (self-healing), reusability. (3) <b>Integration</b>: CI/CD, Git, test management/bug tracking. (4) <b>Scalability</b>: large suites, parallel execution, stability under load. (5) <b>Support</b>: vendor and community. (6) <b>Cost</b>: licensing model, open-source vs commercial. Framework needs: no hard-coding, auto setup/cleanup, independent cases, selective/parallel/remote execution, archival, reporting, portability.</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'process-model', title:'Process Model for Automation',
 sum:'Six phases from identifying candidates to maintaining scripts, aligned with the STLC.',
 body:`
<p>A process model gives a <b>systematic</b> way to implement and maintain automated tests, following or integrating with the Software Testing Life Cycle (STLC).</p>
<table><tr><th>Phase</th><th>Activities</th></tr>
<tr><td><b>1. Requirement analysis &amp; test case identification</b></td><td>Understand the application; identify automation candidates — repetitive, critical, good ROI.</td></tr>
<tr><td><b>2. Test planning &amp; strategy</b></td><td>Tool selection; framework design (modularity, reusability, reporting); scope (in/out); resource allocation.</td></tr>
<tr><td><b>3. Test design &amp; development</b></td><td>Write, review and refine scripts to coding standards; prepare test data; set up the environment.</td></tr>
<tr><td><b>4. Test execution</b></td><td>Run scripts in the prepared environment; monitor execution for stability and technical issues.</td></tr>
<tr><td><b>5. Result analysis &amp; reporting</b></td><td>Compare actual vs expected; generate reports (status, defects, coverage); log and track defects with developers.</td></tr>
<tr><td><b>6. Maintenance &amp; continuous improvement</b></td><td>Update scripts as the app changes; enhance the framework; integrate with CI/CD; optimise speed and reliability.</td></tr></table>
<p>Phase 6 loops back to phase 1 as new features arrive — automation is a continuous cycle, not a one-time project.</p>`,
 mn:[{hook:'"Real Programmers Design, Execute, Report, Maintain" (RPDERM)', letters:[['R','Requirement analysis'],['P','Planning & strategy'],['D','Design & development'],['E','Execution'],['R','Result analysis & reporting'],['M','Maintenance']], text:''}],
 dg:D.cycle(['Requirement analysis & candidates','Planning & strategy (tool, framework)','Design & development (scripts, data, env)','Execution & monitoring','Result analysis & reporting','Maintenance & CI/CD'],{center:'Automation process',R:175,bw:150}),
 qs:[
  {q:'Explain the process model for test automation.', m:'Long', a:`<p>(1) Requirement analysis and identification of candidates (repetitive, critical, high ROI). (2) Planning and strategy — tool selection, framework design, scope, resources. (3) Design and development — scripts per standards, test data, environment. (4) Execution and monitoring. (5) Result analysis and reporting — compare results, reports, defect tracking. (6) Maintenance and continuous improvement — update scripts, enhance framework, CI/CD integration, optimise performance; loops back to phase 1. Draw as a cycle.</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'tool-selection', title:'Selecting the Test Tool (Pugh Matrix)',
 sum:'Four steps, key criteria, and a worked Pugh-matrix comparison.',
 body:`
<h3>Steps</h3>
<ol><li><b>Understand project requirements</b> — app type (web, desktop, mobile), size, team's languages, how many tests to automate. No one-size-fits-all tool.</li>
<li><b>Use the existing tool as a benchmark</b> — e.g. Selenium: compare cost, ease of use, language support, app types.</li>
<li><b>Identify key criteria</b> — easy to write/maintain tests; anyone can run them; works for all your apps (web, desktop, mobile); clear reports for managers; cross-browser; flexible as the project grows; vendor support; coding options in multiple languages; integration with your dev process; cost.</li>
<li><b>Use the Pugh matrix</b> — a structured scorecard comparing free and paid tools on the criteria.</li></ol>
<p>Desikan &amp; Ramesh group selection criteria into: <b>meeting requirements</b>, <b>technology expectations</b>, <b>training/skills</b> and <b>management aspects</b> (cost, ROI, vendor).</p>
<h3>Pugh matrix (decision matrix)</h3>
<p>Pick a <b>baseline</b> (datum) option. Score every other option per criterion as <b>+1 (better)</b>, <b>0 (same)</b>, <b>−1 (worse)</b> than the baseline; optionally multiply by criterion <b>weights</b>; sum; highest total wins.</p>
<table><tr><th>Criterion (weight)</th><th>Selenium (baseline)</th><th>Playwright</th><th>Commercial tool X</th></tr>
<tr><td>Ease of scripting/maintenance (3)</td><td>0</td><td>+1</td><td>+1</td></tr>
<tr><td>Cross-browser / platform (3)</td><td>0</td><td>0</td><td>0</td></tr>
<tr><td>Reporting (2)</td><td>0</td><td>+1</td><td>+1</td></tr>
<tr><td>CI/CD integration (2)</td><td>0</td><td>+1</td><td>0</td></tr>
<tr><td>Vendor support (1)</td><td>0</td><td>0</td><td>+1</td></tr>
<tr><td>Cost (3)</td><td>0</td><td>0</td><td>−1</td></tr>
<tr><td><b>Weighted total</b></td><td><b>0</b></td><td><b>3 + 2 + 2 = 7</b></td><td><b>3 + 2 + 1 − 3 = 3</b></td></tr></table>
<p>Result: Playwright scores highest for this (hypothetical) project. The point is the <b>method</b>: objective, criteria-based and weighted.</p>`,
 mn:[{hook:'4 steps: "Know, Benchmark, Criteria, Pugh" — "Kids Bake Cakes Perfectly"', text:''},
     {hook:'Pugh scoring "+1 better, 0 same, −1 worse than the baseline; × weight; add up"', text:''}],
 dg:D.flow(['Understand project requirements','Benchmark existing tool (e.g. Selenium)','Identify key criteria + weights','Pugh matrix score (+1 / 0 / −1)','Select tool & pilot'],{cols:5,bw:130,bh:80,size:12}),
 qs:[
  {q:'How do you select a test automation tool? Explain the Pugh matrix with an example.', m:'Long', a:`<p>Steps: (1) understand project requirements (app type, size, team skills, number of tests); (2) benchmark against the current tool (e.g. Selenium); (3) identify criteria — easy scripting/maintenance, usable by non-technical staff, multi-platform, clear reports, cross-browser, scalability, vendor support, language options, integration, cost; (4) Pugh matrix: choose a baseline, score others +1/0/−1 per weighted criterion, sum; highest wins. Example: baseline Selenium 0; Playwright +7; commercial X +3 → choose Playwright.</p>`},
  {q:'What criteria groups does Desikan suggest for tool selection?', m:'Short', a:`<p>Meeting requirements, technology expectations, training/skills required, and management aspects (cost, ROI, vendor support).</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'functional-web-tool', title:'Demonstration of a Functional Testing Tool & a Web Testing Tool (Selenium)',
 sum:'Automating a login test with Selenium WebDriver — steps, locators, waits and assertions.',
 body:`
<p>A functional testing tool automates verifying an application's features against its requirements. <b>Selenium</b> is a popular open-source framework for web applications (WebDriver drives a real browser).</p>
<h3>Demonstration steps</h3>
<ol><li><b>Identify a functionality</b> — e.g. user login, add to cart, submit a form.</li>
<li><b>Set up the environment</b> — install Selenium WebDriver (<code>pip install selenium</code>) and a browser driver (ChromeDriver); choose a language (Python/Java); import libraries.</li>
<li><b>Write the script</b> — <b>launch</b> browser; <b>locate elements</b> by ID, name, XPath or CSS selector; <b>perform actions</b> (type, click, select); <b>assert</b> expected outcomes (redirect to dashboard, "Welcome" message).</li>
<li><b>Execute</b> — the tool opens the browser, performs actions and reports pass/fail.</li>
<li><b>Analyse results</b> — a failed assertion indicates a defect.</li></ol>
<h3>Functional test script (Python)</h3>
<pre><code>from selenium import webdriver
from selenium.webdriver.common.by import By
import time

driver = webdriver.Chrome()
try:
    driver.get("https://example.com/login")
    driver.find_element(By.ID, "username").send_keys("testuser")
    driver.find_element(By.ID, "password").send_keys("password123")
    driver.find_element(By.XPATH, "//button[@type='submit']").click()
    time.sleep(3)
    assert "dashboard" in driver.current_url.lower() or "welcome" in driver.page_source.lower()
    print("Login test passed!")
except Exception as e:
    print(f"Login test failed: {e}")
finally:
    driver.quit()</code></pre>
<h3>Web testing tool demo — improved with explicit waits</h3>
<pre><code>from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

username = WebDriverWait(driver, 10).until(
    EC.presence_of_element_located((By.ID, "username")))
username.send_keys("testuser")
driver.find_element(By.ID, "password").send_keys("testpass")
driver.find_element(By.ID, "loginButton").click()
WebDriverWait(driver, 10).until(EC.url_contains("/dashboard"))</code></pre>
<p><b>Explanation:</b> initialise Chrome → navigate to login → <b>WebDriverWait + expected_conditions</b> wait until elements are ready (more stable than <code>time.sleep</code>, avoids flaky tests) → locate fields by ID and type credentials → click login → verify by waiting for the dashboard URL → <code>try/except</code> handles errors → <code>finally: driver.quit()</code> always cleans up.</p>
<p><b>Locator strategies:</b> ID (fastest, most stable), name, class name, tag, link text, CSS selector, XPath.</p>
<p><i>Android parallel (for you as a Kotlin dev):</i> Espresso / Compose UI tests do the same locate → act → assert on mobile UIs, and Appium extends WebDriver to mobile apps.</p>`,
 mn:[{hook:'Script anatomy "LLPAQ" — "Launch, Locate, Perform, Assert, Quit"', text:'"<b>L</b>ittle <b>L</b>ambs <b>P</b>lay <b>A</b>nd <b>Q</b>uit".'},
     {hook:'"Wait, don\'t sleep"', text:'Explicit waits (WebDriverWait) instead of time.sleep make web tests stable.'}],
 dg:D.flow(['Launch browser (WebDriver)','Navigate to URL','Locate elements (ID / XPath / CSS)','Perform actions (type, click)','Wait for expected condition','Assert outcome','Quit browser (finally)'],{cols:4,bw:160,bh:66}),
 qs:[
  {q:'Demonstrate functional testing of a login page using Selenium. Write the script and explain.', m:'Long', a:`<p>Steps: identify functionality (login) → set up Selenium + ChromeDriver → write script → execute → analyse. Script: create <code>webdriver.Chrome()</code>; <code>driver.get(url)</code>; locate username/password by ID and <code>send_keys</code>; locate submit button by XPath and <code>click()</code>; wait (preferably <code>WebDriverWait(...).until(EC.url_contains("/dashboard"))</code>); <code>assert</code> dashboard URL or welcome text; <code>except</code> prints failure; <code>finally: driver.quit()</code>. A failed assertion signals a functional defect. Benefits: repeatable, consistent, objective.</p>`},
  {q:'Why are explicit waits preferred over time.sleep() in web testing?', m:'Short', a:`<p>Explicit waits poll until a condition (element present, URL contains) is met, up to a timeout — tests run as fast as the page allows and don't fail when the page is slow. Fixed sleeps either waste time or are too short, causing flaky tests.</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'unit-tool', title:'Demonstration of a Unit Testing Tool (PyTest / JUnit)',
 sum:'Arrange-Act-Assert with PyTest, and the same idea in Kotlin with JUnit.',
 body:`
<p>A <b>unit test</b> verifies a small, isolated block of code (function/method) behaves as the developer intended. Unit testing tools provide a framework to write, discover and run such tests and report results. Pattern: <b>Arrange → Act → Assert (AAA)</b>.</p>
<h3>PyTest demonstration</h3>
<pre><code># calculator.py
def add(a, b):
    return a + b

# test_calculator.py
from calculator import add

def test_add_positive_numbers():
    assert add(2, 3) == 5

def test_add_negative_numbers():
    assert add(-1, -1) == -2

def test_add_mixed_numbers():
    assert add(-1, 1) == 0</code></pre>
<ol><li><b>Arrange</b> — prepare inputs/environment (here nothing; complex cases create mocks or data, e.g. pytest fixtures).</li>
<li><b>Act</b> — call the function (inside the assert).</li>
<li><b>Assert</b> — compare actual with expected.</li></ol>
<p><b>Run:</b> <code>pytest</code> in the terminal. PyTest discovers files named <code>test_*.py</code> and functions <code>test_*</code>, runs them and reports passes, or failures with details of the discrepancy.</p>
<h3>Same idea in Kotlin (JUnit)</h3>
<pre><code>class Calculator { fun add(a: Int, b: Int) = a + b }

class CalculatorTest {
    private val calc = Calculator()          // Arrange

    @Test fun addsPositiveNumbers() {
        val result = calc.add(2, 3)          // Act
        assertEquals(5, result)              // Assert
    }
    @Test fun addsNegativeNumbers() = assertEquals(-2, calc.add(-1, -1))
}</code></pre>
<p>Run with <code>./gradlew test</code>. Other xUnit tools: JUnit 5, TestNG (Java), NUnit (C#), unittest (Python), Jest (JS). Mocking: MockK/Mockito (fakes = modern <b>stubs</b>; the test runner is the <b>driver</b>).</p>
<p><b>Benefits:</b> isolates and verifies units, early defect detection, safe refactoring, documentation of intended behaviour, fast feedback in CI.</p>`,
 mn:[{hook:'"AAA — Arrange, Act, Assert"', text:'Like a cricket shot: <b>Arrange</b> your stance, <b>Act</b> (hit), <b>Assert</b> (check the scoreboard).'},
     {hook:'PyTest discovery: "test_ files, test_ functions"', text:''}],
 dg:D.flow(['Arrange: set up inputs, mocks, data','Act: call the unit','Assert: compare actual vs expected','Runner reports pass / fail'],{cols:4,bw:160,bh:70}),
 qs:[
  {q:'Demonstrate a unit testing tool with an example using the Arrange-Act-Assert pattern.', m:'Long', a:`<p>Using PyTest for <code>add(a,b)</code>: write <code>test_add_positive_numbers</code> (assert add(2,3)==5), <code>test_add_negative_numbers</code> (add(−1,−1)==−2), <code>test_add_mixed_numbers</code> (add(−1,1)==0) in <code>test_calculator.py</code>. Arrange = prepare inputs/mocks; Act = call function; Assert = verify output. Run <code>pytest</code>; it discovers test_ files/functions, executes them and reports pass/fail with discrepancy details. Benefits: isolation, early defect detection, regression safety. (Equivalent in JUnit with @Test and assertEquals.)</p>`},
  {q:'What does PyTest report when an assertion fails?', m:'Short', a:`<p>It marks the test as failed and shows the file, test name, line, the assertion expression and the actual vs expected values (introspection), plus a summary of passed/failed counts.</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'test-mgmt-tool', title:'Demonstration of a Test Management Tool (TestRail / Zephyr / Jira)',
 sum:'Centralising test cases, runs, defects and reports in one tool.',
 body:`
<p>Test management tools let teams <b>create test plans, design and execute tests</b>, track progress and identify issues quickly. Examples: <b>TestRail</b>, <b>Zephyr</b> (Jira plugin), Xray, qTest, TestLink.</p>
<h3>Key aspects of a demonstration</h3>
<table><tr><th>Aspect</th><th>What to show</th></tr>
<tr><td><b>Test case creation</b></td><td>Lightweight cases from templates; web UI for steps, expected results and test data; organise into sections/suites; <b>link cases to requirements/user stories</b> for traceability.</td></tr>
<tr><td><b>Test planning &amp; execution</b></td><td>Group cases into <b>test runs/cycles</b>; assign to team members; track status — <b>passed, failed, blocked, retest, in progress</b>; run manually or link to automated suites (results pushed via API/CI).</td></tr>
<tr><td><b>Defect management</b></td><td>Report a defect directly from a failed case; link defect ↔ test case; track defect status alongside test progress.</td></tr>
<tr><td><b>Reporting &amp; analytics</b></td><td>Real-time dashboards; coverage, execution status, defect trends; detailed reports for stakeholders.</td></tr>
<tr><td><b>Integration</b></td><td>Jira for issue tracking; CI tools (Jenkins, GitHub Actions); automation frameworks — continuous feedback and collaboration.</td></tr></table>
<h3>Typical demo flow</h3>
<p>Create project → add requirements/stories → write test cases (steps, expected) → build a test run for release 2.3 → assign testers → execute and mark results → on failure, push a bug to Jira (auto-linked) → view dashboard (pass %, defects by priority) → export summary report.</p>`,
 mn:[{hook:'"CPDRI" — "Create, Plan & run, Defects, Reports, Integrate"', text:'"<b>C</b>ats <b>P</b>lay <b>D</b>aily, <b>R</b>arely <b>I</b>dle".'}],
 dg:D.flow(['Create & organise test cases (link to stories)','Plan test run / cycle & assign','Execute: pass / fail / blocked','Raise defect in Jira (linked)','Dashboards & reports'],{cols:5,bw:130,bh:84,size:12}),
 qs:[
  {q:'Explain the features of a test management tool with a demonstration flow.', m:'Long', a:`<p>Features: (1) test case creation from templates with steps, expected results, data, linked to requirements; (2) test planning and execution — runs/cycles, assignment, statuses (passed/failed/blocked/retest), manual or automated results; (3) defect management — raise from failed case, linked and tracked; (4) reporting — real-time dashboards, coverage, execution, defect trends; (5) integration — Jira, CI, automation. Flow: project → cases → run → assign → execute → log bug in Jira → dashboard → summary report. Tools: TestRail, Zephyr, Xray, qTest.</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'challenges-future', title:'Challenges in Automation & The Future of Software Quality Assurance',
 sum:'Ten challenges to plan for, and where QA is heading (AI, DevOps, shift-left).',
 body:`
<h3>Challenges in automation</h3>
<ol><li><b>High initial investment</b> — tools, infrastructure (hardware/cloud), training.</li>
<li><b>Selecting the right tools/frameworks</b> — huge choice; must fit needs, skills and long-term maintainability.</li>
<li><b>Lack of skilled resources</b> — demand for automation engineers exceeds supply.</li>
<li><b>Maintaining test scripts</b> — UI and feature changes break scripts; continuous upkeep.</li>
<li><b>Managing test data</b> — realistic, diverse data with complex dependencies.</li>
<li><b>Integration with CI/CD pipelines</b> — needs careful planning for fast feedback.</li>
<li><b>Dynamic content and complex scenarios</b> — dynamic UIs and workflows need advanced scripting.</li>
<li><b>Measuring success and ROI</b> — hard to quantify benefits; need clear metrics.</li>
<li><b>Flaky tests and false positives/negatives</b> — inconsistent results erode trust.</li>
<li><b>Scope limitations</b> — not everything can be automated; human judgment and exploratory testing remain vital.</li></ol>
<p class="formula">Automation ROI ≈ (manual cost saved over N runs − automation build &amp; maintenance cost) ÷ automation cost</p>
<h3>The future: software quality assurance</h3>
<p>QA is becoming <b>automated, intelligent and integrated</b> across the lifecycle — shifting from <b>reactive</b> (finding bugs) to <b>proactive and preventive</b>.</p>
<ul><li><b>AI and machine learning</b> — automatic test generation, defect prediction, <b>self-healing</b> scripts.</li>
<li><b>DevOps and continuous testing</b> — every change validated in the pipeline.</li>
<li><b>Test automation at scale</b> — complex workflows, API and mobile.</li>
<li><b>Security testing</b> integral to QA (DevSecOps).</li>
<li><b>Performance testing</b> in real-world conditions (IoT, mobile).</li>
<li><b>Shift in focus</b> — strategic, data-driven prevention (shift-left and shift-right).</li></ul>
<p><b>What this means:</b> increased efficiency (AI handles repetitive tasks), faster delivery, stronger security and performance (quality built in from the start), and <b>new skills</b> for testers — data analysis, AI/ML understanding, strategic thinking.</p>`,
 mn:[{hook:'Challenges: "I Shall Learn More Data In Dynamic Markets For Success"', letters:[['I','Investment (initial cost)'],['S','Selecting tools'],['L','Lack of skills'],['M','Maintaining scripts'],['D','Data management'],['I','Integration with CI/CD'],['D','Dynamic content'],['M','Measuring ROI'],['F','Flaky tests'],['S','Scope limits']], text:''},
     {hook:'Future: "AI-DASPS" — AI/ML, DevOps continuous testing, Automation at scale, Security, Performance, Shift to prevention', text:'"<b>AI</b> <b>D</b>oes <b>A</b>ll <b>S</b>oftware <b>P</b>roblem-<b>S</b>olving".'}],
 dg:[{svg:D.hub('Automation challenges',['Initial investment','Tool selection','Skill shortage','Script maintenance','Test data','CI/CD integration','Dynamic content','Measuring ROI','Flaky tests','Scope limits'],{bw:120}),cap:''},
     {svg:D.flow(['Reactive QA (find bugs at the end)','Continuous testing in DevOps','AI: generate tests, predict defects, self-heal','Proactive, preventive QA'],{cols:4,bw:160,bh:72}),cap:'Where QA is heading'}],
 qs:[
  {q:'Discuss the challenges in test automation.', m:'Long', a:`<p>High initial investment; choosing the right tools/frameworks; shortage of skilled engineers; script maintenance as the app evolves; test data management; CI/CD integration; dynamic content and complex scenarios; measuring ROI; flaky tests and false positives/negatives; scope limitations — exploratory and usability testing still need humans. Mitigate with careful scope, robust frameworks (page objects, explicit waits), data strategies, metrics and training.</p>`},
  {q:'What is the future of software quality assurance?', m:'Long', a:`<p>QA becomes automated, intelligent and integrated, moving from reactive bug-finding to proactive prevention: AI/ML for test generation, defect prediction and self-healing scripts; continuous testing in DevOps pipelines; automation at scale incl. API and mobile; security (DevSecOps) and real-world performance testing built in. Impact: efficiency, faster delivery, stronger security/performance, and testers needing data analysis, AI/ML and strategic skills.</p>`},
  {q:'What are flaky tests and why are they a problem?', m:'Short', a:`<p>Tests that pass and fail intermittently without code changes (timing, environment, test data, order dependence). They produce false positives/negatives, waste investigation time and erode confidence in the automation suite.</p>`}
 ]}
],
flashcards:[
 ['Automation candidates','Repetitive, Stable, Critical, Data-driven (RSCD).'],
 ['Keep manual','Exploratory, usability, one-off, frequently changing UI, judgment-based tests.'],
 ['Generations of automation','1st record & playback, 2nd data-driven, 3rd action/keyword-driven.'],
 ['Test automation framework','Guidelines, standards, structure, reusable components and reporting for automated tests.'],
 ['6 framework types','Linear, BDD, Data-driven, Keyword-driven, Library architecture, Hybrid.'],
 ['Linear framework con','Scripts not reusable; hard to maintain.'],
 ['Data-driven framework','Test data stored externally, separate from scripts.'],
 ['Keyword-driven framework','Actions encoded as reusable keywords in tables; grows complex.'],
 ['Hybrid framework','Combination (usually data + keyword); flexible; needs expertise.'],
 ['BDD format','Given / When / Then — readable by non-programmers.'],
 ['Automation architecture modules','External (TCDB, defect DB) → Scenario & config → Test cases & framework → Tools & results → Report generator & metrics.'],
 ['6 tool requirement groups','Functionality, Ease of use, Integration, Scalability, Support, Cost.'],
 ['Object recognition','Reliable identification of UI elements for stable scripts.'],
 ['Automation process model','Requirement analysis → Planning → Design & development → Execution → Result analysis → Maintenance.'],
 ['Tool selection steps','Understand requirements, benchmark existing tool, key criteria, Pugh matrix.'],
 ['Pugh matrix scoring','Baseline = 0; others +1 better, 0 same, −1 worse; × weights; sum.'],
 ['Selenium locators','ID, name, class, tag, link text, CSS selector, XPath.'],
 ['Why WebDriverWait?','Waits for a condition; stable vs fixed sleep; avoids flaky tests.'],
 ['driver.quit() in finally','Ensures the browser always closes.'],
 ['AAA pattern','Arrange, Act, Assert.'],
 ['PyTest discovery','Files test_*.py, functions test_*; run with `pytest`.'],
 ['Kotlin unit test','JUnit @Test with assertEquals; run ./gradlew test.'],
 ['Test management tools','TestRail, Zephyr, Xray, qTest, TestLink.'],
 ['Test run statuses','Passed, failed, blocked, retest, in progress.'],
 ['Flaky test','Passes/fails intermittently without code change.'],
 ['10 automation challenges','Investment, tool selection, skills, maintenance, data, CI/CD, dynamic content, ROI, flaky tests, scope.'],
 ['Self-healing scripts','AI-based scripts that adapt locators when the UI changes.'],
 ['Future of QA','AI/ML, continuous testing in DevOps, automation at scale, security, performance, proactive prevention.'],
 ['New tester skills','Data analysis, AI/ML understanding, strategic thinking.'],
 ['Desikan tool selection criteria groups','Meeting requirements, technology expectations, training/skills, management aspects.']
],
quiz:[
 {q:'Which test is the BEST candidate for automation?',o:['Regression suite run every build','One-time exploratory session','Usability review of a new design','Testing a UI that changes daily'],a:0,why:'Repetitive and stable → high ROI.'},
 {q:'Record and playback corresponds to which framework type?',o:['Linear scripting','Keyword-driven','Hybrid','BDD'],a:0,why:'Linear framework = record & playback.'},
 {q:'Storing test inputs in an external CSV separate from scripts is:',o:['Data-driven','Linear','Library architecture','Monkey testing'],a:0,why:'Data-driven separates data from scripts.'},
 {q:'Which framework uses Given/When/Then specifications?',o:['BDD','Keyword-driven','Linear','Library'],a:0,why:'Behaviour Driven Development.'},
 {q:'A main disadvantage of keyword-driven frameworks is:',o:['They grow complicated as keywords increase','Scripts cannot be reused','No data can be external','They need no programming at all'],a:0,why:'More keywords → more complexity.'},
 {q:'"Hybrid" frameworks usually combine:',o:['Data-driven and keyword-driven','Linear and manual','Unit and system tests','Alpha and beta'],a:0,why:'Best of both, mitigating weaknesses.'},
 {q:'In the generic automation architecture, TCDB and defect DB are:',o:['External modules','Report modules','Tools modules','Scenario files'],a:0,why:'They sit outside the framework and feed/receive data.'},
 {q:'Self-healing scripts fall under which tool requirement group?',o:['Ease of use & maintenance','Cost & licensing','Support & community','Scalability'],a:0,why:'They simplify script upkeep.'},
 {q:'Running tests simultaneously to cut execution time is:',o:['Parallel execution','Linear scripting','Defect bash','Configuration testing'],a:0,why:'A scalability requirement.'},
 {q:'Which is the FIRST phase of the automation process model?',o:['Requirement analysis & test case identification','Execution','Maintenance','Reporting'],a:0,why:'Then planning, design, execution, analysis, maintenance.'},
 {q:'In a Pugh matrix the baseline option scores:',o:['0 on every criterion','+1 on every criterion','The maximum weight','−1 on cost only'],a:0,why:'Others are compared to it as +1/0/−1.'},
 {q:'Option A scores +1 on a weight-3 criterion and −1 on a weight-2 criterion. Weighted total?',o:['+1','+5','−1','0'],a:0,why:'3 − 2 = 1.'},
 {q:'In Selenium, which locator is generally fastest and most stable?',o:['ID','XPath','Link text','Tag name'],a:0,why:'IDs are unique and fast.'},
 {q:'WebDriverWait with expected_conditions is used to:',o:['Wait until elements are ready before interacting','Record scripts','Generate reports','Install ChromeDriver'],a:0,why:'Improves test stability.'},
 {q:'Why is driver.quit() placed in a finally block?',o:['So the browser always closes even on failure','To speed up the test','To rerun failures','To take a screenshot'],a:0,why:'Guaranteed cleanup.'},
 {q:'The AAA pattern stands for:',o:['Arrange, Act, Assert','Analyse, Automate, Approve','Assign, Act, Archive','Arrange, Automate, Audit'],a:0,why:'Standard unit test structure.'},
 {q:'PyTest automatically discovers tests in files named:',o:['test_*.py','*.test','main.py','run_tests.sh'],a:0,why:'And functions prefixed test_.'},
 {q:'Linking a failed test case directly to a Jira bug is a feature of:',o:['Test management tools','Static analysers','Compilers','Load generators'],a:0,why:'E.g. TestRail/Zephyr integration.'},
 {q:'Tests that pass and fail intermittently without code changes are:',o:['Flaky tests','Regression tests','Smoke tests','Boundary tests'],a:0,why:'They undermine confidence in automation.'},
 {q:'Which is NOT listed as a future QA trend?',o:['Eliminating all manual testers immediately','AI-generated tests','Continuous testing in DevOps','Integrated security testing'],a:0,why:'Exploratory and judgment-based testing remain human.'},
 {q:'Which challenge refers to proving automation is worth the money?',o:['Measuring success and ROI','Dynamic content','Test data management','Scope limitations'],a:0,why:'Quantifying benefits needs clear metrics.'}
],
revision:`
<div class="two"><div>
<h3>Skills & scope</h3><ul>
<li>Technical: programming, frameworks (Selenium, Playwright, Cypress, Appium), SDLC/CI-CD, API/DB, Git, cloud. Soft: analytical, communication, detail, adaptability, user-centric.</li>
<li>Generations: record/playback → data-driven → keyword/action.</li>
<li>Candidates RSCD; in/out scope; goals; test data; CI/CD.</li></ul>
<h3>Architecture & frameworks</h3><ul>
<li>Modules: External (TCDB, DR) → Scenario & config → Test cases & framework → Tools & results → Reports & metrics.</li>
<li>Frameworks "Lazy Bears Drink Kiwi Lemonade Happily": Linear, BDD, Data, Keyword, Library, Hybrid.</li></ul>
<h3>Tool requirements (6)</h3><p>Functionality, Ease of use, Integration, Scalability, Support, Cost.</p>
</div><div>
<h3>Process model</h3><p>Requirement analysis → Planning (tool, framework) → Design & development → Execution → Result analysis → Maintenance/CI (cycle).</p>
<h3>Tool selection</h3><p>Understand requirements → benchmark (Selenium) → criteria → Pugh matrix (+1/0/−1 × weight).</p>
<h3>Demos</h3><ul>
<li>Selenium: launch, locate (ID/XPath/CSS), act, wait (WebDriverWait), assert, quit (finally).</li>
<li>PyTest: AAA; test_*.py; run <code>pytest</code>. JUnit: @Test, assertEquals.</li>
<li>TestRail/Zephyr: cases → runs → execute → Jira defects → dashboards.</li></ul>
<h3>Challenges (10)</h3><p>Investment, tool selection, skills, maintenance, data, CI/CD, dynamic content, ROI, flaky tests, scope.</p>
<h3>Future</h3><p>AI/ML (generation, prediction, self-healing), continuous testing, scale, security, performance, proactive QA; new skills.</p>
</div></div>`
});
