(function(){
const cfgLoop = D.graph({w:640,h:450,label:'CFG of loop classification',nodes:[
  {id:'N1',x:300,y:30,label:'N1',f:6},{id:'N2',x:300,y:105,label:'N2',f:1},{id:'N3',x:300,y:180,label:'N3',f:1},
  {id:'N5',x:205,y:260,label:'N5',f:3},{id:'N4',x:430,y:260,label:'N4',f:1},{id:'N6',x:360,y:340,label:'N6',f:3},{id:'N7',x:520,y:340,label:'N7',f:3},
  {id:'N8',x:300,y:415,label:'N8',f:2},{id:'N9',x:560,y:105,label:'N9',f:5}],
  edges:[['N1','N2'],['N2','N3','T',{lx:-12,ly:0}],['N2','N9','F'],['N3','N5','T'],['N3','N4','F'],['N4','N6','T'],['N4','N7','F'],['N5','N8'],['N6','N8'],['N7','N8'],['N8','N2','loop-back',{bend:-380,dash:true}]],
  notes:[{x:20,y:30,t:'N1 i=0 · N2 i<n? · N3 arr[i]<0? · N4 arr[i]==0? · N5 neg++ · N6 zero++ · N7 pos++ · N8 i++ · N9 return pos',anchor:'start',max:34,size:11},
         {x:520,y:420,t:'E = 11, N = 9 → V(G) = 11 − 9 + 2 = 4',bold:true,color:'var(--accent)',max:24}]});
const cfgGrade = D.graph({w:560,h:400,label:'CFG of grade function',nodes:[
  {id:'1',x:120,y:40,label:'1',f:1},{id:'2',x:300,y:40,label:'2',f:3},{id:'3',x:120,y:130,label:'3',f:1},{id:'4',x:300,y:130,label:'4',f:3},
  {id:'5',x:120,y:220,label:'5',f:1},{id:'6',x:300,y:220,label:'6',f:3},{id:'7',x:120,y:310,label:'7',f:3},{id:'8',x:450,y:310,label:'8',f:5}],
  edges:[['1','2','T'],['1','3','F',{lx:-14,ly:0}],['3','4','T'],['3','5','F',{lx:-14,ly:0}],['5','6','T'],['5','7','F',{lx:-14,ly:0}],['2','8'],['4','8'],['6','8'],['7','8']],
  notes:[{x:20,y:375,t:'1: marks≥90?  2: return A  3: ≥75?  4: return B  5: ≥60?  6: return C  7: return F  8: exit',anchor:'start',max:90,size:11.5},
         {x:450,y:110,t:'P = 3 decisions → V(G) = 3 + 1 = 4',bold:true,color:'var(--accent)',max:20},{x:450,y:170,t:'E = 10, N = 8 → 10 − 8 + 2 = 4',max:20,size:12}]});
const cfgNested = D.graph({w:560,h:330,label:'CFG of nested if',nodes:[
  {id:'1',x:250,y:35,label:'1',f:1},{id:'2',x:150,y:120,label:'2',f:1},{id:'5',x:380,y:120,label:'5',f:3},
  {id:'3',x:80,y:205,label:'3',f:3},{id:'4',x:220,y:205,label:'4',f:3},{id:'6',x:250,y:290,label:'6',f:5}],
  edges:[['1','2','T'],['1','5','F'],['2','3','T'],['2','4','F'],['3','6'],['4','6'],['5','6']],
  notes:[{x:470,y:40,t:'1: a>10?  2: b>20?  3: print A  4: print B  5: print C  6: end',max:22,size:11.5},
         {x:460,y:250,t:'E=7, N=6 → V(G)=7−6+2=3 · Regions = 3',bold:true,color:'var(--accent)',max:18}]});
const cfgIf = D.graph({w:460,h:300,label:'CFG if-else',nodes:[
  {id:'S',x:200,y:25,shape:'rect',w:80,h:30,label:'Start',f:6},{id:'D',x:200,y:95,shape:'diamond',w:110,h:56,label:'x > 0 ?',f:1},
  {id:'A',x:100,y:175,shape:'rect',w:90,h:34,label:'y = 1',f:3},{id:'B',x:300,y:175,shape:'rect',w:90,h:34,label:'y = −1',f:3},
  {id:'P',x:200,y:235,shape:'rect',w:90,h:32,label:'print(y)',f:2},{id:'E',x:200,y:285,shape:'rect',w:70,h:26,label:'End',f:6}],
  edges:[['S','D'],['D','A','Yes'],['D','B','No'],['A','P'],['B','P'],['P','E']],
  notes:[{x:400,y:40,t:'Predicate node = diamond',max:14,size:11}]});
const ceg = D.graph({w:640,h:340,label:'Cause-effect graph',nodes:[
  {id:'C1',x:70,y:60,label:'C1',f:2},{id:'C2',x:70,y:170,label:'C2',f:2},{id:'C3',x:70,y:280,label:'C3',f:2},
  {id:'A1',x:330,y:180,label:'∧',f:6,r:18},{id:'O1',x:250,y:280,label:'∨',f:6,r:18},{id:'A2',x:420,y:280,label:'∧',f:6,r:18},
  {id:'E2',x:560,y:60,shape:'rect',w:120,h:40,label:'E2 Age reject',f:5},{id:'E1',x:560,y:180,shape:'rect',w:120,h:40,label:'E1 Approve',f:3},{id:'E3',x:560,y:280,shape:'rect',w:120,h:52,label:'E3 Financial reject',f:5}],
  edges:[['C1','E2','~ (NOT)'],['C1','A1'],['C2','A1'],['C3','A1'],['A1','E1'],['C2','O1','~'],['C3','O1','~',{ly:12}],['O1','A2'],['C1','A2'],['A2','E3']],
  notes:[{x:10,y:328,t:'C1: Age 21–60 · C2: Income ≥ 25,000 · C3: Credit ≥ 650 · ∧ = AND, ∨ = OR, ~ = NOT',max:100,size:11.5,anchor:'start'}]});
SVV.units.push({
n:2, short:'Test Case Design', color:'var(--u2)',
title:'Test Case Design Strategies',
blurb:'White-box (reviews, static analysis, CFGs, coverage, cyclomatic complexity, basis paths, adequacy) and black-box (requirements-based, random, ECP, BVA, cause-effect graphs, decision tables).',
map: D.tree('Unit 2 — Test Case Design',[
  {t:'White box: static',leaves:['Peer review','Walkthrough','Inspection','Comparative analysis','Static analysis tools']},
  {t:'White box: structural',leaves:['CFG & coverage','Cyclomatic complexity','Basis paths','Adequacy criteria']},
  {t:'Black box',leaves:['Requirements-based','Random','ECP','BVA','Cause-effect + decision table']}],{cw:200,gap:18}),
topics:[
/* ------------------------------------------------------------------ */
{id:'design-strategies', title:'Introduction to Test Case Design Strategies',
 sum:'Why we need test design, and the white-box vs black-box families.',
 body:`
<h3>Why test case design?</h3>
<p>A system has many possible inputs, many execution paths and conditions, and limited testing time — <b>we cannot test everything</b>. Test case design turns knowledge of the software (its code or its specification) into a <b>finite, manageable set of test cases</b> that gives confidence and reveals defects economically. It helps us select effective tests, detect defects systematically, achieve better coverage and reduce wasted effort.</p>
<h3>Two broad families</h3>
<table><tr><th></th><th>White-box (structural / glass-box)</th><th>Black-box (functional)</th></tr>
<tr><td>Based on</td><td>Internal structure: code, conditions, loops, paths</td><td>Requirements / specification only</td></tr>
<tr><td>Question</td><td><b>How</b> does the software work? Has every part of the logic been exercised?</td><td><b>What</b> should it do? Does it handle all valid and invalid inputs?</td></tr>
<tr><td>Tester needs</td><td>Access to and knowledge of code</td><td>No code knowledge</td></tr>
<tr><td>Techniques</td><td>Reviews, inspection, walkthrough, static analysis, coverage, CFG, cyclomatic complexity, basis-path</td><td>Requirements-based, random, ECP, BVA, cause-effect graphing, decision tables</td></tr>
<tr><td>Misses</td><td>Missing features (code that doesn't exist has no path)</td><td>Wrong code that happens to pass chosen inputs</td></tr>
<tr><td>Typical level</td><td>Unit, early lifecycle</td><td>System, acceptance</td></tr></table>
<p>Neither subsumes the other, so practical strategies <b>combine both</b> — static/structural checks early, then requirement-driven design as the spec stabilises. <b>Grey-box</b> testing mixes them: test as a black box but "peek" at the internals.</p>
<p><i>White-box example:</i> <code>if marks &gt;= 50: "Pass" else "Fail"</code> — the tester knows there are two branches and writes a test for each.</p>`,
 mn:[{hook:'White box = "HOW"; Black box = "WHAT"', text:'White box: you can see <b>inside</b> (glass) → test the <b>code paths</b>. Black box: closed box → test <b>Input → Software → Expected Output</b>.'}],
 dg:D.compare({title:'White box (structural)',items:['Source code → logic/conditions → execution paths','Needs code knowledge','Reviews, static analysis, coverage, CFG, V(G), basis paths','Misses missing features']},{title:'Black box (functional)',items:['Input → software → expected output','Needs only the specification','Requirements-based, random, ECP, BVA, cause-effect, decision tables','Misses untested internal logic']},{mid:'+'}),
 qs:[
  {q:'Why is test case design needed? Compare white-box and black-box strategies.', m:'Long', a:`<p>Inputs, paths and conditions are too many to test exhaustively in limited time, so design techniques select a small effective set that maximises coverage and defect detection.</p><table><tr><th>White box</th><th>Black box</th></tr><tr><td>Internal structure (code)</td><td>Specification only</td></tr><tr><td>"How it works"</td><td>"What it should do"</td></tr><tr><td>Reviews, static analysis, coverage, CFG, cyclomatic, basis path</td><td>Requirements-based, random, ECP, BVA, cause-effect, decision tables</td></tr><tr><td>Misses missing features</td><td>Misses wrongly implemented logic passing chosen inputs</td></tr></table><p>Both are combined in practice.</p>`},
  {q:'What is grey-box testing?', m:'Short', a:`<p>A mix of black and white box: test the software as a black box but supplement it by peeking at internals (e.g. HTML source, database, design). Common for web applications and OO systems.</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'reviews', title:'Peer Reviews, Walkthroughs & Inspections',
 sum:'Static review techniques, ordered by formality, with Fagan inspection roles.',
 body:`
<p>Before a test is executed, defects can be found just by <b>reading</b> the artefact — <b>static testing</b>. The three classic review techniques differ in <b>formality</b>, roles and rigour of entry/exit criteria.</p>
<h3>Peer review</h3>
<p>One or more colleagues examine a developer's code/document to find defects — the <b>most informal</b> review: no fixed process, roles or checklist. Cheap and fast, but rigour depends on the reviewer. Focus: logic errors, coding mistakes, maintainability, standards.</p>
<p><i>Example:</i> developer writes <code>if age &gt; 18: allow()</code>; reviewer asks "should an 18-year-old be allowed?" — the requirement says age ≥ 18, so the defect is found before execution.</p>
<h3>Walkthrough</h3>
<p>The <b>author leads</b> colleagues through the artefact step by step. Semi-formal (agenda, loose roles). Main value is <b>educational</b> — shared understanding — plus defect detection.</p>
<p><i>Example:</i> developer explains login: check username → password → database → login. A team member asks "What happens if the database is unavailable?" — revealing a missing requirement.</p>
<h3>Inspection</h3>
<p>The <b>most formal</b> review (Fagan's process): a trained <b>moderator</b> plans and chairs, the <b>author</b> provides the work, a <b>reader</b> paraphrases the logic, <b>inspectors/reviewers</b> log defects against a <b>checklist</b>, and a <b>scribe/recorder</b> records findings. Measurable entry/exit criteria and defect logs make it the most effective — and most expensive — review. Artefacts: code, design documents, requirements.</p>
<p><b>Inspection process:</b> Planning/Prepare → Overview → Individual preparation → Inspection meeting (identify defects) → Record defects → Rework (correct) → Follow-up.</p>
<table><tr><th>Attribute</th><th>Peer review</th><th>Walkthrough</th><th>Inspection</th></tr>
<tr><td>Formality</td><td>Low</td><td>Medium</td><td>High</td></tr>
<tr><td>Led by</td><td>Any reviewer</td><td>Author</td><td>Trained moderator</td></tr>
<tr><td>Defined roles</td><td>No</td><td>Loosely</td><td>Yes (moderator, author, reader, inspector, scribe)</td></tr>
<tr><td>Checklist</td><td>Rarely</td><td>Sometimes</td><td>Always</td></tr>
<tr><td>Primary goal</td><td>Quick sanity check</td><td>Shared understanding + defects</td><td>Rigorous defect removal, metrics</td></tr></table>
<p>Reviews find defects before compilation/execution, so they are among the <b>most cost-effective</b> defect-removal activities — an inspection of a design document catches errors long before they become field failures.</p>`,
 mn:[{hook:'Formality ladder: "Pal → Walk → Interrogation"', text:'<b>P</b>eer review (a pal glances) → <b>W</b>alkthrough (author walks you through) → <b>I</b>nspection (formal interrogation with checklist). Alphabetical too: P, W, I = increasing formality? Remember <b>"PWI = Please Walk In"</b>.'},
     {hook:'Inspection roles: "MARIS"', letters:[['M','Moderator (chairs)'],['A','Author'],['R','Reader (paraphrases)'],['I','Inspectors/reviewers'],['S','Scribe/recorder']], text:''},
     {hook:'Inspection steps: "Please Inspect, Identify, Record, Correct, Follow-up"', text:'Prepare → Inspect → Identify defects → Record → Correct → Follow-up.'}],
 dg:[{svg:D.flow(['Prepare / Plan','Inspect (meeting)','Identify defects','Record defects','Correct (rework)','Follow-up'],{cols:3,bw:170,title:'Inspection process'}),cap:'Inspection process (slides)'},
     {svg:D.layers([['Peer review — informal, any colleague'],['Walkthrough — author leads, semi-formal'],['Inspection — moderator, checklist, roles, metrics']].map(x=>x[0]),{W:560}),cap:'Increasing formality, cost and rigour from top to bottom'}],
 qs:[
  {q:'Compare peer review, walkthrough and inspection.', m:'Long', a:`<table><tr><th></th><th>Peer review</th><th>Walkthrough</th><th>Inspection</th></tr><tr><td>Formality</td><td>Low</td><td>Medium</td><td>High</td></tr><tr><td>Led by</td><td>Any reviewer</td><td>Author</td><td>Moderator</td></tr><tr><td>Roles</td><td>None</td><td>Loose</td><td>Moderator, author, reader, inspector, scribe</td></tr><tr><td>Checklist</td><td>Rarely</td><td>Sometimes</td><td>Always</td></tr><tr><td>Goal</td><td>Quick check</td><td>Understanding + defects</td><td>Rigorous defect removal, metrics</td></tr></table><p>Examples: reviewer spots <code>age&gt;18</code> vs ≥18; walkthrough reveals "DB unavailable?" scenario; inspection logs defects against checklist with follow-up.</p>`},
  {q:'Explain the inspection process and the roles involved.', m:'Long', a:`<p>Roles: <b>Moderator</b> (plans, chairs, ensures follow-up), <b>Author</b> (owner of work, fixes defects), <b>Reader</b> (paraphrases the artefact), <b>Inspectors</b> (find defects using checklist), <b>Scribe</b> (records). Process: Prepare/plan (entry criteria, distribute material) → individual preparation → inspection meeting to identify defects → record defects in log → rework/correct by author → follow-up by moderator to verify fixes (exit criteria). Most formal and effective review; produces metrics.</p>`},
  {q:'Why are reviews considered cost-effective?', m:'Short', a:`<p>They find defects before code is executed or even written (in requirements/design), when fixing is cheapest; they also spread knowledge and prevent defects propagating into later phases.</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'comparative', title:'Comparative Analysis',
 sum:'Compare artefacts or independent implementations against a reference to expose differences.',
 body:`
<p><b>Comparative analysis</b> compares software artefacts or implementations against an expected <b>reference, standard, specification or alternative implementation</b> to identify differences or defects. Key idea: <b>compare what exists with what is expected</b>.</p>
<p><i>Slide example:</i> Requirement: "Password must contain at least 8 characters". Implementation: <code>if len(password) &gt;= 6:</code>. Comparison reveals requirement → 8, code → 6.</p>
<h3>Back-to-back testing (textbook view)</h3>
<p>Used when more than one <b>independently produced</b> solution to the same specification exists — e.g. <b>N-version programming</b> in critical systems, or replacing a legacy implementation. The <b>same inputs</b> are fed to each version and outputs are <b>compared automatically</b>. A mismatch doesn't say which version is wrong — only that at least one disagrees with the specification's intent — so it signals investigation. Associated with high-integrity domains (flight control, medical devices).</p>
<p><b>Purpose:</b> detect inconsistencies, identify deviations, improve correctness and consistency.</p>
<p><b>Why grouped with white-box?</b> It is a verification-oriented, implementation-aware activity done by developers/testers with access to multiple internal builds, not a specification-only design technique.</p>`,
 mn:[{hook:'"Spot the difference" game', text:'Same input → two versions (or spec vs code) → compare → any difference = investigate. Think <b>"N-version, one input, many outputs"</b>.'}],
 dg:D.graph({w:600,h:240,label:'Back-to-back comparison',nodes:[
   {id:'I',x:70,y:120,shape:'rect',w:100,h:44,label:'Same test inputs',f:6},
   {id:'A',x:250,y:60,shape:'rect',w:130,h:44,label:'Version A (team 1 / legacy)',f:2},
   {id:'B',x:250,y:180,shape:'rect',w:130,h:44,label:'Version B (team 2 / new)',f:3},
   {id:'C',x:420,y:120,shape:'diamond',w:110,h:70,label:'Compare outputs',f:1},
   {id:'M',x:545,y:60,shape:'rect',w:90,h:40,label:'Match ✓',f:3},{id:'X',x:545,y:180,shape:'rect',w:100,h:48,label:'Mismatch → investigate',f:5}],
   edges:[['I','A'],['I','B'],['A','C'],['B','C'],['C','M'],['C','X']]}),
 qs:[
  {q:'What is comparative analysis? Give an example.', m:'Short', a:`<p>Comparing an artefact or implementation with a reference (spec, standard, alternative version) to find deviations. Example: requirement says password ≥ 8 characters but code checks <code>len &gt;= 6</code>. In back-to-back testing, identical inputs go to independently built versions and outputs are compared; a mismatch triggers investigation (used in N-version, safety-critical systems).</p>`},
  {q:'In back-to-back testing, does an output mismatch tell you which version is faulty?', m:'Short', a:`<p>No. It only shows at least one version disagrees with the specification's intent; the tester must investigate against the spec to find which one (or both) is wrong.</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'static-analysis', title:'Static Analysis Tools: Coding Standards, Code Metrics, Code Structure',
 sum:'Examining code without running it; three concerns and a worked activity.',
 body:`
<p><b>Static analysis</b> = examining source code <b>without executing</b> it, manually or with tools, to find potential defects, standard violations and structural problems early. <b>Process:</b> Source code → Static analyzer → Violations/warnings → Review → Correction.</p>
<p>It can find: coding-standard violations, unused variables, unreachable code, potential logic errors, complexity, duplication, control-flow problems, security issues. <b>Tools:</b> SonarQube, PMD, Checkstyle, ESLint (and for Kotlin/Android: detekt, ktlint, Android Lint). Static analysis <b>does not replace testing</b>; it finds problems early.</p>
<h3>1. Coding standards</h3>
<p>Rules/conventions for writing code consistently: naming conventions, indentation, comments, file/function organisation, avoiding unnecessary code, banning risky constructs (e.g. <code>goto</code>), mandatory braces on every <code>if</code>.</p>
<p>Poor: <code>x=10; y=20; z=x+y</code> → Better: <code>first_number = 10; second_number = 20; total = first_number + second_number</code>.</p>
<h3>2. Code metrics</h3>
<table><tr><th>Metric</th><th>Measures</th><th>Use</th></tr>
<tr><td>LOC</td><td>Raw size</td><td>Normalise other metrics; effort estimate</td></tr>
<tr><td>Cyclomatic complexity V(G)</td><td>Independent decision paths</td><td>Flag complex functions; size basis-path test set</td></tr>
<tr><td>Halstead metrics</td><td>Operators/operands → volume, difficulty, effort</td><td>Comprehension effort, defect proneness</td></tr>
<tr><td>Comment density</td><td>Comment ÷ code lines</td><td>Maintainability proxy</td></tr>
<tr><td>Fan-in / Fan-out</td><td>Callers / callees of a module</td><td>Over-coupled modules</td></tr>
<tr><td>Duplication, no. of functions</td><td>Copy-paste, size</td><td>Refactoring targets</td></tr></table>
<p>Measure → identify complex/problematic areas → review/improve. E.g. Function A complexity 2, Function B complexity 15 → B gets more review and testing.</p>
<h3>3. Code structure</h3>
<p>How code is organised. Good structure: clear modules/functions, logical organisation, simple control flow, low complexity, minimal duplication. Instead of one 500-line <code>processEverything()</code>, split into <code>validateInput()</code>, <code>calculateAmount()</code>, <code>saveData()</code>, <code>generateReport()</code>. Tools build call graphs, CFGs and data-flow graphs to detect <b>dead (unreachable) code</b>, <b>variables used before initialisation</b>, <b>infinite loops</b>, unused variables/parameters.</p>
<h3>Activity 1 (slides)</h3>
<pre><code>int calculate(int a, int b)
{
 int x;
 int unused;
 x = a + b;
 if(x &gt; 100)
 printf("High");
 else
 printf("Low");
 return x;
}</code></pre>
<p>Findings: <code>unused</code> declared but never used; inconsistent formatting/spacing; non-descriptive name <code>x</code>; missing braces reduce readability/maintainability.</p>
<h3>Activity 2 (textbook)</h3>
<pre><code>1 int calc(int a,int b,int flag){
2   int result;
3   if(flag==1)
4     result = a+b;
5   else if(flag==2)
6     result = a-b;
7   return result;   // used before assignment on some paths
8   result = 0;      // unreachable
9 }</code></pre>
<ul><li><b>Structural — uninitialised variable</b>: if flag is neither 1 nor 2, <code>result</code> is returned uninitialised (def-use anomaly).</li>
<li><b>Structural — dead code</b>: line 8 is unreachable.</li>
<li><b>Coding standard</b>: int <code>flag</code> encoding a tri-state; missing braces.</li>
<li><b>Metric</b>: 2 decisions → V(G) = 3 — complexity itself is fine.</li></ul>`,
 mn:[{hook:'Static analysis checks "SMS"', letters:[['S','Standards (coding)'],['M','Metrics'],['S','Structure']], text:'Static analysis sends you an SMS before the code ever runs.'},
     {hook:'Metrics: "Lazy Cats Hate Cold Fish"', letters:[['L','LOC'],['C','Cyclomatic complexity'],['H','Halstead'],['C','Comment density'],['F','Fan-in / Fan-out']], text:''},
     {hook:'Structure defects: "DUUI" — Dead code, Unused vars, Uninitialised use, Infinite loops', text:''}],
 dg:D.flow(['Source code','Static analyzer (SonarQube, PMD, Checkstyle, ESLint, detekt)','Violations / warnings','Review','Correction'],{cols:5,bw:130,bh:70,size:12}),
 qs:[
  {q:'What is static analysis? Explain coding standards, code metrics and code structure.', m:'Long', a:`<p>Examining code without executing it to find defects early. <b>Coding standards</b>: naming, indentation, comments, organisation, banning risky constructs (e.g. <code>x=10</code> → <code>first_number=10</code>). <b>Metrics</b>: LOC, cyclomatic complexity, Halstead, comment density, fan-in/out — flag risky modules (complexity 15 vs 2). <b>Structure</b>: modular, simple control flow; tools build CFG/call/data-flow graphs to detect dead code, uninitialised variables, infinite loops, unused variables. Tools: SonarQube, PMD, Checkstyle, ESLint. It complements, not replaces, testing.</p>`},
  {q:'Perform static analysis on the calc(a,b,flag) function (result returned when flag is neither 1 nor 2; statement after return).', m:'Long', a:`<p>(1) Uninitialised use of <code>result</code> when flag∉{1,2} — structural/data-flow anomaly. (2) <code>result = 0;</code> after return is unreachable dead code. (3) Coding standard: tri-state int flag, missing braces. (4) Metric: V(G)=3, acceptable. Fix: initialise result, add else branch/default, remove dead code, use braces/enum.</p>`},
  {q:'List four problems static analysis tools can detect.', m:'Short', a:`<p>Unused variables, unreachable (dead) code, variables used before initialisation, coding-standard violations, high complexity, duplicated code, potential null dereference/security issues.</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'coverage-cfg', title:'Coverage and Control Flow Graphs',
 sum:'CFG components and construction; statement, branch, condition, MC/DC and path coverage.',
 body:`
<h3>Control Flow Graph (CFG)</h3>
<p>A directed graph of a program's execution logic. <b>Components:</b> <b>Node</b> — statement or basic block; <b>Edge</b> — flow of control; <b>Predicate/decision node</b> — contains a condition (≥2 outgoing edges); <b>Entry node</b>; <b>Exit node</b>. CFGs are the backbone of all white-box coverage criteria.</p>
<p><b>Constructing a CFG:</b> (1) identify statements/basic blocks; (2) assign a node to each; (3) identify decisions and outcomes; (4) connect nodes by control flow; (5) identify entry and exit.</p>
<h3>Code coverage</h3>
<p>Measures how much of the code/structure a test set exercises: test cases → execute → measure covered code → identify uncovered areas.</p>
<table><tr><th>Criterion (weakest → strongest)</th><th>Requirement</th></tr>
<tr><td><b>Statement</b></td><td>Every statement (node) executed at least once</td></tr>
<tr><td><b>Branch / decision</b></td><td>Every edge out of a decision taken (true and false)</td></tr>
<tr><td><b>Condition</b></td><td>Every Boolean sub-condition evaluated true and false</td></tr>
<tr><td><b>Condition/decision</b></td><td>Branch + condition coverage together</td></tr>
<tr><td><b>MC/DC</b></td><td>Each condition shown to independently affect the outcome — avionics (DO-178B) standard</td></tr>
<tr><td><b>Path</b></td><td>Every distinct path executed (infeasible with loops; approximated by basis-path)</td></tr></table>
<p>Stronger criteria <b>subsume</b> weaker ones (Mathur).</p>
<p class="formula">Statement coverage = statements executed ÷ total statements × 100<br>Branch coverage = branch outcomes exercised ÷ total outcomes × 100</p>
<h3>Worked examples</h3>
<p><b>Statement:</b> <code>if (x&gt;0) printf("Positive"); printf("Done");</code> with x = 5 executes both statements → 100% statement coverage, but the FALSE outcome is never taken → only 50% branch coverage. <b>Branch:</b> <code>if (x&gt;10) A; else B;</code> → x = 15 (TRUE→A) and x = 5 (FALSE→B) give 100% branch coverage.</p>
<p><b>Condition example:</b> <code>if (a&gt;0 &amp;&amp; b&gt;0)</code> — condition coverage needs a&gt;0 true/false and b&gt;0 true/false: (a=1,b=-1) and (a=-1,b=1) achieve condition coverage but both make the decision FALSE — so condition coverage does not imply branch coverage.</p>
<h3>CFG of a loop (textbook)</h3>
<pre><code>1 for (i=0; i&lt;n; i++) {
2   if (arr[i] &lt; 0) neg++;
4   else if (arr[i] == 0) zero++;
6   else pos++;
8 }
9 return pos;</code></pre>
<p>3 decision nodes (N2 loop test, N3, N4) + one loop-back edge N8→N2. E = 11, N = 9 → V(G) = 4.</p>`,
 mn:[{hook:'Coverage ladder: "Students Bunk Classes, Copy Mates\' Papers"', letters:[['S','Statement'],['B','Branch/decision'],['C','Condition'],['C','Condition/decision'],['M','MC/DC'],['P','Path']], text:'Weakest → strongest. Each stronger one subsumes those before it (except condition vs branch).'},
     {hook:'CFG parts: "NEPEE" — Node, Edge, Predicate, Entry, Exit', text:''}],
 dg:[{svg:cfgIf,cap:'CFG for if (x&gt;0) y=1; else y=−1; print(y)'},{svg:cfgLoop,cap:'CFG of the array-classification loop (dashed = loop-back)'}],
 qs:[
  {q:'What is a control flow graph? Explain its components and how to construct one.', m:'Long', a:`<p>A directed graph representing flow of control. Nodes = statements/basic blocks; edges = control transfer; predicate nodes = conditions with ≥2 outgoing edges; entry and exit nodes. Construction: identify blocks → assign nodes → identify decisions/outcomes → connect per control flow → mark entry/exit. Draw an example (if-else: start → x&gt;0? → y=1 / y=−1 → print → end). CFGs are used for coverage, cyclomatic complexity and basis-path testing.</p>`},
  {q:'Differentiate statement, branch and condition coverage with an example.', m:'Long', a:`<p><b>Statement</b>: each statement executed once. <b>Branch</b>: each decision outcome (T/F) taken. <b>Condition</b>: each atomic condition takes T and F. Example <code>if(x&gt;0) print("Positive"); print("Done");</code>: x=5 gives 100% statement but 50% branch; adding x=−5 gives 100% branch. For <code>if(a&gt;0 &amp;&amp; b&gt;0)</code>, (1,−1) and (−1,1) give 100% condition coverage but 0% TRUE branch. Hierarchy: statement &lt; branch &lt; condition/decision &lt; MC/DC &lt; path.</p>`},
  {q:'What is MC/DC and where is it required?', m:'Short', a:`<p>Modified Condition/Decision Coverage: every condition in a decision must be shown to independently affect the decision's outcome (toggle it alone and the result changes). Mandated for the highest-criticality avionics software (DO-178B/C).</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'cyclomatic', title:'Cyclomatic Complexity — Calculation Activity',
 sum:"McCabe's V(G): three formulas, worked examples and risk thresholds.",
 body:`
<p><b>Cyclomatic complexity</b> (Thomas McCabe) measures the number of <b>linearly independent paths</b> through a program's CFG — equivalently the <b>minimum number of test cases</b> needed for basis-path (and hence branch) coverage.</p>
<p class="formula">1) V(G) = E − N + 2P &nbsp; (E edges, N nodes, P connected components; P = 1 for one program)<br>2) V(G) = π + 1 &nbsp; (π = number of predicate/decision nodes)<br>3) V(G) = number of regions R (bounded regions + 1 outer region)</p>
<p>Count as decisions: <code>if</code>, <code>while</code>, <code>for</code>, each <code>case</code>, and each <code>&amp;&amp;</code>/<code>||</code> in a compound condition.</p>
<h3>Activity A — grading function</h3>
<pre><code>char grade(int marks){
  if (marks &gt;= 90) return 'A';       // P1
  else if (marks &gt;= 75) return 'B';  // P2
  else if (marks &gt;= 60) return 'C';  // P3
  else return 'F';
}</code></pre>
<p>Predicates = 3 → V(G) = 3 + 1 = <b>4</b>. CFG: N = 8, E = 10 → 10 − 8 + 2 = <b>4</b>. Test cases: 95 (A), 80 (B), 65 (C), 40 (F).</p>
<h3>Activity B — slides</h3>
<pre><code>int result(int x){
  if (x &gt; 0) printf("Positive");
  else printf("Negative");
  if (x == 0) printf("Zero");
  return 0;
}</code></pre>
<p>Decisions: x&gt;0, x==0 → P = 2 → V(G) = 2 + 1 = <b>3</b>. CFG (nodes 1–9): E = 10, N = 9 → 10 − 9 + 2 = 3.</p>
<h3>Interpreting V(G)</h3>
<table><tr><th>V(G)</th><th>Meaning</th></tr><tr><td>1–10</td><td>Simple, well structured, low risk, testable</td></tr><tr><td>11–20</td><td>Moderately complex, moderate risk</td></tr><tr><td>21–50</td><td>Complex, high risk</td></tr><tr><td>&gt; 50</td><td>Untestable, very high risk — refactor</td></tr></table>
<p>Rule of thumb: V(G) ≤ 10 is reasonably testable; higher values are flagged by static-analysis tools for refactoring or extra structural testing.</p>
<p><b>Exam tip:</b> always compute V(G) by <b>two</b> formulas and show they agree — it proves your CFG is right. Use the <a href="tools.html">calculator</a> to check.</p>`,
 mn:[{hook:'"Every Node Plus Two" → E − N + 2', text:'Then "<b>Predicates Plus One</b>" → P + 1, and "<b>Regions Rule</b>" → R. Three ways, one answer.'},
     {hook:'"10 is the limit"', text:'V(G) ≤ 10 good · 11–20 moderate · 21–50 risky · 50+ untestable.'}],
 dg:{svg:cfgGrade,cap:'CFG for grade(marks): three predicate nodes (1, 3, 5) → V(G) = 4'},
 qs:[
  {q:'Define cyclomatic complexity. Compute V(G) for the grade() function using two methods and derive test cases.', m:'Long', a:`<p>V(G) = number of linearly independent paths = minimum tests for basis-path coverage. Draw CFG: 1(≥90?)→2(A) / 3(≥75?)→4(B) / 5(≥60?)→6(C) / 7(F); 2,4,6,7 → 8(exit). N = 8, E = 10 → V(G) = 10 − 8 + 2 = 4. Predicates = 3 → 3 + 1 = 4. Regions = 4. Tests: marks 95→A, 80→B, 65→C, 40→F.</p>`},
  {q:'Compute the cyclomatic complexity of result(x) which has "if (x&gt;0) … else …" followed by "if (x==0) …".', m:'Short', a:`<p>Two decisions (x&gt;0, x==0) → V(G) = 2 + 1 = 3. With the CFG of 9 nodes and 10 edges: 10 − 9 + 2 = 3. So 3 independent paths/test cases (e.g. x = 5, x = −5, x = 0).</p>`},
  {q:'What does a cyclomatic complexity of 25 indicate?', m:'Short', a:`<p>The module is complex and high-risk (21–50 band): hard to understand and test, needs many test cases (≥25 basis paths), and should be refactored into smaller functions.</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'basis-path', title:'Paths, Path Code Complexity & Basis Path Testing',
 sum:'Independent paths, basis sets, and deriving test cases from V(G).',
 body:`
<p>An <b>execution path</b> is a sequence of nodes from entry to exit. With loops, the set of all paths is usually <b>infinite</b>, so path testing targets a <b>basis set</b> of V(G) <b>linearly independent paths</b> — every other path is a combination of basis paths, and covering the basis guarantees every node and edge is exercised.</p>
<ul><li><b>Path</b> – sequence of execution nodes.</li>
<li><b>Independent path</b> – introduces at least one <b>new edge</b> not in previously selected paths.</li>
<li><b>Basis set</b> – set of independent paths used for systematic testing; its size = V(G).</li></ul>
<p><i>Example:</i> <code>if (x&gt;0) A; else B; C;</code> → Path 1: Start → Condition → A → C → End; Path 2: Start → Condition → B → C → End.</p>
<h3>Basis path testing procedure (McCabe)</h3>
<ol><li>Draw the CFG from source code.</li><li>Compute V(G) — the path complexity and number of basis paths.</li><li>Identify V(G) independent paths, each adding a new edge.</li><li>Derive test inputs forcing each path.</li><li>Execute and verify results.</li></ol>
<h3>Activity — nested if</h3>
<pre><code>if (a &gt; 10) {
  if (b &gt; 20) print("A");
  else print("B");
} else {
  print("C");
}</code></pre>
<p>D1: a&gt;10, D2: b&gt;20 → V(G) = 2 + 1 = <b>3</b>.</p>
<table><tr><th>Path</th><th>Route</th><th>Test input</th><th>Output</th></tr>
<tr><td>P1</td><td>1 → 2 → 3 → 6</td><td>a = 15, b = 25</td><td>A</td></tr>
<tr><td>P2</td><td>1 → 2 → 4 → 6</td><td>a = 15, b = 10</td><td>B</td></tr>
<tr><td>P3</td><td>1 → 5 → 6</td><td>a = 5, b = any</td><td>C</td></tr></table>
<h3>Activity — loop function (V(G) = 4)</h3>
<table><tr><th>Path</th><th>Route</th><th>Input</th></tr>
<tr><td>P1</td><td>N1→N2(F)→N9</td><td>n = 0 (loop not entered)</td></tr>
<tr><td>P2</td><td>N1→N2(T)→N3(T)→N5→N8→N2(F)→N9</td><td>n=1, arr={−4}</td></tr>
<tr><td>P3</td><td>N1→N2(T)→N3(F)→N4(T)→N6→N8→N2(F)→N9</td><td>n=1, arr={0}</td></tr>
<tr><td>P4</td><td>N1→N2(T)→N3(F)→N4(F)→N7→N8→N2(F)→N9</td><td>n=1, arr={7}</td></tr></table>
<p>Only 4 paths are needed even though the number of possible paths is unbounded — why basis-path testing is tractable. Mathur extends this with <b>DD-paths</b> (decision-to-decision) and data-flow criteria (all-defs, all-uses, all-du-paths).</p>`,
 mn:[{hook:'"Draw, Count, Find, Feed, Run"', text:'<b>Draw</b> CFG → <b>Count</b> V(G) → <b>Find</b> independent paths → <b>Feed</b> inputs (test cases) → <b>Run</b> &amp; verify.'},
     {hook:'Independent path = "brings a NEW edge to the party"', text:''}],
 dg:[{svg:cfgNested,cap:'CFG of the nested-if activity: 3 independent paths'},{svg:D.flow(['Source code','Construct CFG','Calculate V(G)','Identify independent paths','Design test cases','Execute & verify'],{cols:3,bw:170}),cap:'Basis path testing procedure'}],
 qs:[
  {q:'Explain basis path testing. Apply it to the nested-if program (a&gt;10, b&gt;20).', m:'Long', a:`<p>Basis path testing uses the CFG to derive V(G) independent paths and one test per path. Steps: CFG → V(G) → independent paths → test inputs → execute. For the program: decisions a&gt;10, b&gt;20 → V(G)=3 (E=7, N=6 → 7−6+2=3). Paths: 1-2-3-6 (a=15,b=25 → A); 1-2-4-6 (a=15,b=10 → B); 1-5-6 (a=5 → C). These cover every node and edge.</p>`},
  {q:'Define path, independent path and basis set.', m:'Short', a:`<p><b>Path</b>: sequence of nodes from entry to exit. <b>Independent path</b>: a path that introduces at least one edge not covered by earlier paths. <b>Basis set</b>: a set of V(G) independent paths from which every other path can be formed; covering it exercises every node and edge.</p>`},
  {q:'Why is basis-path testing preferred over exhaustive path testing?', m:'Short', a:`<p>Loops make the number of paths unbounded, so exhaustive path coverage is infeasible. Basis-path testing needs only V(G) paths yet guarantees full statement and branch coverage.</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'adequacy', title:'Test Adequacy Criteria & Applying the Suitable White-Box Strategy',
 sum:'When is a test set "good enough"? Plus two case studies on choosing white-box strategies.',
 body:`
<p>A <b>test adequacy criterion</b> is a rule that decides when a test set is <b>sufficient</b> (when to stop testing) relative to a measurable property of the code or spec. Burnstein: a criterion is useful only if it is computable and correlated with defect detection.</p>
<table><tr><th>Family</th><th>Examples</th><th>"Adequate" means</th></tr>
<tr><td><b>Control-flow</b></td><td>Statement, branch, condition, path coverage</td><td>Every structural element of that kind exercised</td></tr>
<tr><td><b>Data-flow</b></td><td>All-defs, all-uses, all-du-paths</td><td>Every variable definition followed to its uses</td></tr>
<tr><td><b>Fault-based</b></td><td>Mutation adequacy</td><td>Tests kill a required proportion of seeded faults (mutants)</td></tr>
<tr><td><b>Specification</b></td><td>Requirements/traceability coverage</td><td>Every requirement has at least one test</td></tr></table>
<p>No criterion is complete: 100% statement ≠ 100% branch, and full path coverage says nothing about missing logic. Choose and combine criteria by the <b>criticality</b> of the component.</p>
<h3>Evaluating adequacy (slides)</h3>
<pre><code>if (x &gt; 0) A; else B;
C;</code></pre>
<p>TC1: x = 5 → TRUE → A → C. Statement coverage: B not executed → not 100%. Branch: FALSE not executed → not 100%. Add <b>TC2: x = −5</b> → FALSE branch → now complete branch (and statement) coverage.</p>
<h3>Case studies — applying the suitable white-box strategy</h3>
<p><b>Case A — utility library function</b> (small, low-risk string-trim helper): quick <b>peer review</b> + statement and branch coverage from unit tests. Basis-path or MC/DC would be disproportionate.</p>
<p><b>Case B — flight-control decision module</b> (safety-critical avionics): <b>formal inspection</b> with checklist, <b>static analysis</b> for data-flow anomalies, <b>MC/DC</b> coverage (DO-178B), plus basis-path testing to size the suite.</p>
<p>Pattern: <b>choose the white-box strategy in proportion to the consequence of failure.</b></p>`,
 mn:[{hook:'Adequacy families: "Can Data Find Specs?" — Control-flow, Data-flow, Fault-based, Specification', text:''},
     {hook:'"Risk decides the rigour"', text:'Low-risk helper → peer review + statement/branch. Life-critical → inspection + static analysis + MC/DC + basis path.'}],
 dg:D.tree('Test adequacy criteria',[{t:'Control-flow',leaves:['Statement','Branch','Condition','Path']},{t:'Data-flow',leaves:['All-defs','All-uses','All-du-paths']},{t:'Fault-based',leaves:['Mutation score']},{t:'Specification',leaves:['Requirement coverage','Traceability']}]),
 qs:[
  {q:'What are test adequacy criteria? Explain the families with examples.', m:'Long', a:`<p>Rules that decide whether a test set is sufficient (stop criteria). Families: <b>control-flow</b> (statement, branch, condition, path coverage), <b>data-flow</b> (all-defs, all-uses, all-du-paths), <b>fault-based</b> (mutation adequacy — kill seeded mutants), <b>specification-based</b> (every requirement tested, traceability). Example: TC1 x=5 for <code>if(x&gt;0)A else B; C</code> is inadequate for statement and branch; adding x=−5 achieves both. Combine criteria per component criticality.</p>`},
  {q:'Which white-box strategy suits (a) a small utility function and (b) a flight-control module? Justify.', m:'Long', a:`<p>(a) Low risk: peer review plus unit tests achieving statement and branch coverage — stronger criteria would be wasted effort. (b) Safety-critical: formal inspection with checklists, static analysis for data-flow anomalies, MC/DC coverage as mandated by DO-178B, supplemented by basis-path testing. Principle: rigour proportional to consequence of failure.</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'requirements-random', title:'Requirements-Based Testing & Random Testing',
 sum:'Deriving tests traceably from the SRS; and sampling inputs randomly.',
 body:`
<h3>Requirements-based testing (RBT)</h3>
<p>Test cases are derived <b>directly and traceably from the Software Requirements Specification (SRS)</b>, independent of implementation. Each requirement is analysed for the behaviours, conditions and data it implies, and <b>at least one test</b> demonstrates it.</p>
<p>The <b>Requirements Traceability Matrix (RTM)</b> maps requirement IDs ↔ test case IDs: proves every requirement is covered and that no test exists without a requirement.</p>
<table><tr><th>Req ID</th><th>Requirement</th><th>Test cases</th></tr><tr><td>R1</td><td>Login with valid credentials</td><td>TC1, TC2</td></tr><tr><td>R2</td><td>Lock account after 3 failures</td><td>TC3</td></tr><tr><td>R3</td><td>Password ≥ 8 characters</td><td>TC4, TC5</td></tr></table>
<p>Patton: <b>clear, testable requirements</b> are the biggest determinant — "the system shall be user friendly" cannot become an objective test.</p>
<h3>Random (statistical) testing</h3>
<p>Generates inputs by <b>sampling the input domain</b> according to some distribution instead of systematic analysis.</p>
<div class="two"><div><b>Strengths</b><ul><li>Finds unanticipated input combinations</li><li>Cheap to generate in bulk; good for stress/fuzz testing</li><li>Unbiased by tester assumptions (systematic techniques share blind spots with developers)</li></ul></div>
<div><b>Weaknesses</b><ul><li>Inefficient at finding boundary defects (the most common kind)</li><li>Hard to know when to stop; needs an oracle for every random input</li><li>Poor at structured, correlated inputs</li></ul></div></div>
<p>Used as a <b>complement</b>, never a replacement, for systematic black-box techniques — especially in long-running reliability/stress testing.</p>`,
 mn:[{hook:'RBT = "Every requirement gets a test; every test has a requirement" (two-way RTM)', text:''},
     {hook:'Random testing is a "lucky dip"', text:'Cheap, unbiased, finds surprises — but misses boundaries and needs an oracle.'}],
 dg:D.flow(['SRS requirement','Analyse behaviours, conditions, data','Write ≥1 test case per requirement','Map in RTM (Req ↔ TC)','Execute & report coverage'],{cols:5,bw:130,bh:72,size:12}),
 qs:[
  {q:'Explain requirements-based testing and the role of the traceability matrix.', m:'Long', a:`<p>Tests derived directly from SRS statements, independent of the code; each requirement analysed for behaviours/conditions/data and given ≥1 test. The RTM links requirement IDs to test IDs, showing coverage both ways (no untested requirement, no orphan test) and supporting audits and impact analysis on change. Vague requirements ("user friendly") must be made measurable first. Example table R1–R3 → TC1–TC5.</p>`},
  {q:'Give two strengths and two weaknesses of random testing.', m:'Short', a:`<p>Strengths: finds unanticipated combinations; cheap to automate in bulk and unbiased. Weaknesses: poor at boundary defects; hard to define an oracle and a stopping point.</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'ecp-bva', title:'Equivalence Class Partitioning & Boundary Value Analysis',
 sum:'Partition inputs into classes; test at and around each boundary. Loan example.',
 body:`
<h3>Equivalence Class Partitioning (ECP)</h3>
<p>Divide the input domain into <b>classes</b> where the software should behave the <b>same</b> for every member — so <b>one representative</b> stands in for the whole class. Turns an infinite input space into a few classes.</p>
<ul><li><b>Valid classes</b> — acceptable inputs processed normally.</li><li><b>Invalid classes</b> — inputs to reject; usually more than one (too low, too high, wrong type).</li></ul>
<p><b>Running example — Loan Eligibility:</b> eligible if Age 21–60 (inclusive), Monthly income ≥ ₹25,000, Credit score ≥ 650.</p>
<table><tr><th>Input</th><th>Valid class</th><th>Invalid classes</th></tr>
<tr><td>Age</td><td>21–60</td><td>&lt; 21 · &gt; 60 · non-numeric</td></tr>
<tr><td>Monthly income</td><td>≥ 25,000</td><td>&lt; 25,000 · negative</td></tr>
<tr><td>Credit score</td><td>650–900</td><td>&lt; 650 · &gt; 900 · non-numeric</td></tr></table>
<p>Guidelines: range → 1 valid + 2 invalid; specific value → 1 valid + 2 invalid; set of values → 1 valid + 1 invalid; Boolean → 1 valid + 1 invalid.</p>
<h3>Boundary Value Analysis (BVA)</h3>
<p>Refinement of ECP: defects <b>cluster at the edges</b> of classes, so test <b>at, just below and just above</b> each boundary. For [min, max]: <b>min−1, min, min+1, nominal, max−1, max, max+1</b>.</p>
<table><tr><th>Point</th><th>Age</th><th>Expected</th></tr><tr><td>min−1</td><td>20</td><td>Reject</td></tr><tr><td>min</td><td>21</td><td>Accept</td></tr><tr><td>min+1</td><td>22</td><td>Accept</td></tr><tr><td>nominal</td><td>40</td><td>Accept</td></tr><tr><td>max−1</td><td>59</td><td>Accept</td></tr><tr><td>max</td><td>60</td><td>Accept</td></tr><tr><td>max+1</td><td>61</td><td>Reject</td></tr></table>
<p class="formula">Normal BVA (n variables): 4n + 1 tests · Robust BVA: 6n + 1 · Worst-case: 5ⁿ · Robust worst-case: 7ⁿ</p>
<p><b>ECP vs BVA:</b> ECP picks any representative from inside a class; BVA picks the edges. Use them together.</p>
<p><i>Other examples:</i> ATM amount 100–20,000 (multiples of 100): BVA 0, 100, 200, 19,900, 20,000, 20,100. Password length 8–16: 7, 8, 9, 15, 16, 17.</p>`,
 mn:[{hook:'ECP: "One from every room"', text:'Each class is a room; send one guest (test) into every valid AND every invalid room.'},
     {hook:'BVA: "Below, On, Above — at both doors"', text:'min−1, min, min+1 … max−1, max, max+1 (+ one nominal). Formula: <b>4n+1</b> normal, <b>6n+1</b> robust.'}],
 dg:{svg:D.numberline({lo:21,hi:60,validLabel:'VALID AGE 21–60',points:[{v:20,l:'min−1',ok:false},{v:21,l:'min',ok:true},{v:22,l:'min+1',ok:true},{v:40,l:'nominal',ok:true},{v:59,l:'max−1',ok:true},{v:60,l:'max',ok:true},{v:61,l:'max+1',ok:false}]}),cap:'BVA points for Age (valid 21–60). Green = accept, red = reject.'},
 qs:[
  {q:'Explain ECP and BVA. Design test cases for Age (21–60), Income (≥ 25,000) and Credit score (≥ 650).', m:'Long', a:`<p><b>ECP</b>: partition into valid/invalid classes; one test per class. Age: valid 21–60; invalid &lt;21, &gt;60, non-numeric. Income: valid ≥25,000; invalid &lt;25,000, negative. Credit: valid 650–900; invalid &lt;650, &gt;900.</p><p><b>BVA</b>: test edges. Age 20, 21, 22, 40, 59, 60, 61. Income 24,999 (reject), 25,000, 25,001. Credit 649 (reject), 650, 651, 900, 901 (reject).</p><p>Sample cases: (20, 30k, 700)→Age not eligible; (21, 30k, 700)→Approve; (61, 30k, 700)→reject; (35, 24,999, 700)→financial reject; (35, 25,000, 649)→financial reject; (35, 25,000, 650)→Approve.</p>`},
  {q:'How many test cases does normal BVA need for a function with 3 input variables? Robust BVA?', m:'Short', a:`<p>Normal: 4n + 1 = 4(3) + 1 = <b>13</b>. Robust: 6n + 1 = 6(3) + 1 = <b>19</b>.</p>`},
  {q:'A field accepts a password of 8–16 characters. Write ECP classes and BVA values.', m:'Short', a:`<p>ECP: valid 8–16; invalid &lt;8; invalid &gt;16 (also empty). BVA: 7, 8, 9, 12 (nominal), 15, 16, 17.</p>`}
 ]},
/* ------------------------------------------------------------------ */
{id:'cause-effect', title:'Cause-Effect Graphing & Decision Tables',
 sum:'Turn a natural-language spec into Boolean logic and a decision table of test cases.',
 body:`
<p><b>Cause-effect graphing</b> converts a natural-language specification into a <b>Boolean graph</b> linking <b>causes</b> (input conditions) to <b>effects</b> (output actions) via AND, OR, NOT, then translates it into a <b>decision table</b> whose columns become test cases. Its benefit: it forces <b>combinations of conditions</b> to be explicit.</p>
<h3>Steps</h3>
<ol><li>Identify and number <b>causes</b> and <b>effects</b> from the spec.</li><li>Build the <b>Boolean graph</b> with AND/OR/NOT nodes and any <b>constraints</b> between causes.</li><li>Convert into a <b>limited-entry decision table</b> (one column per distinct combination).</li><li>Each column (rule) becomes <b>one test case</b>.</li></ol>
<p><b>Graph symbols:</b> Identity (C→E), NOT (~), AND (∧), OR (∨). <b>Constraints:</b> E (exclusive — at most one), I (inclusive — at least one), O (one and only one), R (requires), M (masks, on effects).</p>
<h3>Decision tables</h3>
<p>Four quadrants: <b>condition stubs</b> | condition entries; <b>action stubs</b> | action entries. Each column = a rule. Full table has 2ⁿ rules for n Boolean conditions; "–" (don't care) entries reduce it.</p>
<h3>Activity — Loan Eligibility</h3>
<p>Spec: approve when Age 21–60 AND Income ≥ ₹25,000 AND Credit ≥ 650. If Age out of range → reject "Age not eligible". Otherwise, if Income or Credit fails → reject "Financial criteria not met".</p>
<p><b>Causes:</b> C1 Age in [21,60]; C2 Income ≥ 25,000; C3 Credit ≥ 650. <b>Effects:</b> E1 Approve; E2 Reject — age; E3 Reject — financial.</p>
<p class="formula">E1 = C1 ∧ C2 ∧ C3 &nbsp;·&nbsp; E2 = ¬C1 &nbsp;·&nbsp; E3 = C1 ∧ (¬C2 ∨ ¬C3)</p>
<table><tr><th>Rule</th><th>R1</th><th>R2</th><th>R3</th><th>R4</th><th>R5</th></tr>
<tr><td>C1 Age in range</td><td>F</td><td>T</td><td>T</td><td>T</td><td>T</td></tr>
<tr><td>C2 Income ≥ 25k</td><td>–</td><td>F</td><td>F</td><td>T</td><td>T</td></tr>
<tr><td>C3 Credit ≥ 650</td><td>–</td><td>–</td><td>T</td><td>F</td><td>T</td></tr>
<tr><td><b>Effect</b></td><td>E2</td><td>E3</td><td>E3</td><td>E3</td><td>E1</td></tr></table>
<p>"–" reduces 2³ = 8 combinations to 5 rules. (R2 and R3 can be merged as C2 = F, C3 = –.)</p>
<h3>Resulting test cases (combining BVA + ECP + CEG)</h3>
<table><tr><th>TC</th><th>Age</th><th>Income</th><th>Credit</th><th>Technique</th><th>Expected</th></tr>
<tr><td>TC1</td><td>20</td><td>30,000</td><td>700</td><td>BVA min−1</td><td>Age not eligible</td></tr>
<tr><td>TC2</td><td>21</td><td>30,000</td><td>700</td><td>BVA min + ECP valid</td><td>Approve</td></tr>
<tr><td>TC3</td><td>60</td><td>30,000</td><td>700</td><td>BVA max</td><td>Approve</td></tr>
<tr><td>TC4</td><td>61</td><td>30,000</td><td>700</td><td>BVA max+1</td><td>Age not eligible</td></tr>
<tr><td>TC5</td><td>35</td><td>24,999</td><td>700</td><td>BVA income</td><td>Financial criteria not met</td></tr>
<tr><td>TC6</td><td>35</td><td>25,000</td><td>649</td><td>ECP invalid credit</td><td>Financial criteria not met</td></tr>
<tr><td>TC7</td><td>35</td><td>25,000</td><td>650</td><td>CEG rule R5</td><td>Approve</td></tr></table>
<p>BVA gives boundary precision, ECP gives class representatives, and cause-effect/decision tables guarantee <b>combinations</b> are covered systematically.</p>`,
 mn:[{hook:'"Causes go IN, Effects come OUT, the Table hands you Tests"', text:'4 steps: <b>C</b>auses & effects → <b>G</b>raph → <b>T</b>able → <b>T</b>ests ("<b>CGTT</b> — Can Graphs Teach Testing?").'},
     {hook:'Constraints "EIORM" — "Every Idiot Owns Red Mangoes"', letters:[['E','Exclusive'],['I','Inclusive'],['O','One & only one'],['R','Requires'],['M','Masks']], text:''}],
 dg:[{svg:ceg,cap:'Cause-effect graph for the loan eligibility specification'},
     {svg:D.layers([['Condition stubs (C1, C2, C3)','Condition entries (T / F / –)'],['Action stubs (E1, E2, E3)','Action entries (X per rule)']],{W:560,lh:56}),cap:'Decision table structure: four quadrants; each column = a rule = a test case'}],
 qs:[
  {q:'Explain cause-effect graphing. Draw the graph and decision table for the loan eligibility specification and derive test cases.', m:'Long', a:`<p>Steps: identify causes/effects → Boolean graph → decision table → one test per rule. Causes: C1 age 21–60, C2 income ≥ 25k, C3 credit ≥ 650. Effects: E1 approve, E2 age reject, E3 financial reject. Logic: E1 = C1∧C2∧C3; E2 = ¬C1; E3 = C1∧(¬C2∨¬C3). Table rules: R1 (F,–,–)→E2; R2 (T,F,–)→E3; R3 (T,F,T)→E3; R4 (T,T,F)→E3; R5 (T,T,T)→E1. Tests: (20,30k,700)→E2; (35,24,999,700)→E3; (35,25k,649)→E3; (35,25k,650)→E1; plus BVA (21, 60, 61).</p>`},
  {q:'What are the four parts of a decision table? Why use "don\'t care" entries?', m:'Short', a:`<p>Condition stubs, condition entries, action stubs, action entries. "Don't care" (–) marks conditions that do not affect the outcome in a rule, collapsing redundant columns (8 → 5 for the loan example) and reducing test cases.</p>`},
  {q:'List the constraints used in cause-effect graphs.', m:'Short', a:`<p>On causes: E (exclusive – at most one true), I (inclusive – at least one true), O (one and only one), R (requires – a implies b). On effects: M (masks – one effect suppresses another).</p>`}
 ]}
],
flashcards:[
 ['White box vs black box','White = internal code ("how"); Black = specification ("what").'],
 ['Most formal review','Inspection (Fagan) — moderator, checklist, defined roles, metrics.'],
 ['Who leads a walkthrough?','The author.'],
 ['Inspection roles','MARIS: Moderator, Author, Reader, Inspector, Scribe.'],
 ['Comparative / back-to-back testing','Same inputs to independently built versions; compare outputs; mismatch → investigate.'],
 ['Static analysis','Examining code without executing it — standards, metrics, structure.'],
 ['Static analysis tools','SonarQube, PMD, Checkstyle, ESLint (Kotlin: detekt, ktlint, Android Lint).'],
 ['Code metrics mnemonic','"Lazy Cats Hate Cold Fish": LOC, Cyclomatic, Halstead, Comment density, Fan-in/out.'],
 ['CFG components','Node, Edge, Predicate node, Entry, Exit.'],
 ['Coverage ladder','Statement < Branch < Condition < Condition/Decision < MC/DC < Path.'],
 ['MC/DC','Each condition independently affects the decision outcome; required by DO-178B avionics.'],
 ['V(G) formulas','E − N + 2P; predicates + 1; number of regions.'],
 ['V(G) of 3 decisions','4.'],
 ['V(G) risk bands','1–10 low, 11–20 moderate, 21–50 high, >50 untestable.'],
 ['Independent path','A path introducing at least one new edge.'],
 ['Basis set size','Equals V(G).'],
 ['Basis path steps','CFG → V(G) → independent paths → test inputs → execute.'],
 ['Adequacy criteria families','Control-flow, Data-flow, Fault-based (mutation), Specification-based.'],
 ['Mutation adequacy','Proportion of seeded faults (mutants) killed by the test set.'],
 ['RTM','Requirements Traceability Matrix — maps requirement IDs ↔ test case IDs.'],
 ['Weakness of random testing','Poor at boundary defects; oracle and stopping are hard.'],
 ['ECP','Partition inputs into valid/invalid classes; test one representative per class.'],
 ['BVA 7 points','min−1, min, min+1, nominal, max−1, max, max+1.'],
 ['BVA test count','Normal 4n+1; robust 6n+1; worst-case 5ⁿ.'],
 ['Cause-effect steps','Causes/effects → Boolean graph → decision table → test cases.'],
 ['CEG constraints','E, I, O, R (causes) and M (effects).'],
 ['Decision table quadrants','Condition stub, condition entry, action stub, action entry.'],
 ['Loan E3 logic','E3 = C1 ∧ (¬C2 ∨ ¬C3).'],
 ['100% statement ⇒ 100% branch?','No. e.g. if without else, x=5 covers all statements but not the FALSE branch.'],
 ['White-box choice principle','Rigour proportional to consequence of failure.']
],
quiz:[
 {q:'Which review technique is led by the author?',o:['Walkthrough','Inspection','Peer review','Audit'],a:0,why:'In an inspection the moderator leads; in a walkthrough the author leads.'},
 {q:'Which review is the most formal?',o:['Inspection','Walkthrough','Peer review','Pair programming'],a:0,why:'Inspection has defined roles, checklists, entry/exit criteria and metrics.'},
 {q:'In a Fagan inspection, who paraphrases the artefact?',o:['Reader','Scribe','Moderator','Author'],a:0,why:'The reader paraphrases; the scribe records.'},
 {q:'Static analysis is performed:',o:['Without executing the code','Only during system testing','By end users','Only on binaries at run time'],a:0,why:'Static = no execution.'},
 {q:'A variable used before it is assigned is which kind of static-analysis finding?',o:['Structural / data-flow anomaly','Coding standard','Metric','Performance'],a:0,why:'Def-use anomaly found by data/control-flow analysis.'},
 {q:'V(G) for a CFG with 11 edges and 9 nodes is:',o:['4','2','3','20'],a:0,why:'11 − 9 + 2 = 4.'},
 {q:'A function has 3 if-statements (no compound conditions). V(G) =',o:['4','3','5','6'],a:0,why:'Predicates + 1 = 4.'},
 {q:'V(G) represents:',o:['Number of linearly independent paths','Number of statements','Number of loops only','Lines of code'],a:0,why:'Also the minimum number of basis-path test cases.'},
 {q:'Which coverage is required for highest-criticality avionics software?',o:['MC/DC','Statement','Random','Path'],a:0,why:'DO-178B mandates MC/DC for Level A software.'},
 {q:'Which is the weakest coverage criterion?',o:['Statement','Branch','MC/DC','Path'],a:0,why:'Statement < branch < condition/decision < MC/DC < path.'},
 {q:'For "if (x>0) A; else B; C;", test x=5 alone achieves:',o:['Neither 100% statement nor 100% branch','100% branch','100% statement and branch','100% path'],a:0,why:'B is not executed and the FALSE branch is not taken.'},
 {q:'An independent path must:',o:['Introduce at least one new edge','Be the longest path','Contain a loop','Start at the exit node'],a:0,why:'That is the definition used in basis-path testing.'},
 {q:'Mutation testing belongs to which adequacy family?',o:['Fault-based','Control-flow','Data-flow','Specification-based'],a:0,why:'Seeded faults (mutants) must be killed.'},
 {q:'For valid range 21–60, which set is the standard BVA?',o:['20,21,22,40,59,60,61','21,40,60','0,21,60,100','20,40,61'],a:0,why:'min−1, min, min+1, nominal, max−1, max, max+1.'},
 {q:'Normal BVA for 2 variables needs how many test cases?',o:['9','5','13','25'],a:0,why:'4n + 1 = 9.'},
 {q:'ECP for a range input typically produces:',o:['1 valid and 2 invalid classes','Only valid classes','7 classes','1 class'],a:0,why:'Below range, in range, above range.'},
 {q:'Random testing is weakest at finding:',o:['Boundary defects','Crash bugs','Unexpected combinations','Stress failures'],a:0,why:'Randomly chosen values rarely land exactly on boundaries.'},
 {q:'A requirements traceability matrix maps:',o:['Requirements to test cases','Defects to developers','Nodes to edges','Testers to schedules'],a:0,why:'Shows coverage both ways.'},
 {q:'In a decision table, each column represents:',o:['A rule / test case','A cause','An effect','A tester'],a:0,why:'Each rule column becomes one test case.'},
 {q:'In the loan example, E2 ("Age not eligible") equals:',o:['NOT C1','C1 AND C2','C2 OR C3','C1 AND NOT C3'],a:0,why:'Age out of range triggers immediate rejection.'},
 {q:'Which cause-effect constraint means "exactly one must be true"?',o:['O','E','I','M'],a:0,why:'O = one and only one; E = at most one; I = at least one.'},
 {q:'Comparative analysis found code checking len ≥ 6 while the spec says 8. This compares:',o:['Implementation against specification','Two test suites','Two testers','Runtime logs'],a:0,why:'Compare what exists with what is expected.'}
],
revision:`
<div class="two"><div>
<h3>White box — static</h3><ul>
<li>Peer review (informal) → Walkthrough (author leads) → Inspection (moderator, checklist; roles MARIS).</li>
<li>Inspection: Prepare → Inspect → Identify → Record → Correct → Follow-up.</li>
<li>Comparative / back-to-back: same input, N versions, compare.</li>
<li>Static analysis = SMS: Standards, Metrics (LOC, V(G), Halstead, comment density, fan-in/out), Structure (dead code, uninitialised vars, infinite loops, unused).</li></ul>
<h3>White box — structural</h3><ul>
<li>CFG: nodes, edges, predicate, entry, exit.</li>
<li>Coverage: Statement &lt; Branch &lt; Condition &lt; C/D &lt; MC/DC &lt; Path.</li>
<li>Basis path: CFG → V(G) → paths → inputs → run.</li>
<li>Adequacy: control-flow, data-flow, fault (mutation), spec.</li></ul>
</div><div>
<h3>Formulas</h3>
<p class="formula">V(G) = E − N + 2P = π + 1 = Regions</p>
<p class="formula">Statement cov = executed ÷ total × 100</p>
<p class="formula">BVA: 4n+1 · Robust 6n+1 · Worst 5ⁿ</p>
<p>V(G): ≤10 ok · 11–20 moderate · 21–50 high · &gt;50 untestable.</p>
<h3>Black box</h3><ul>
<li>Requirements-based + RTM.</li><li>Random: cheap, unbiased; misses boundaries.</li>
<li>ECP: valid + each invalid class.</li><li>BVA: min−1, min, min+1, nom, max−1, max, max+1.</li>
<li>Cause-effect: causes/effects → graph → decision table → tests. Constraints E, I, O, R, M.</li></ul>
</div></div>
<h3>Must-practise worked examples</h3><ul>
<li>grade(): 3 predicates → V(G)=4 (N=8, E=10). Tests 95/80/65/40.</li>
<li>Nested if a&gt;10, b&gt;20: V(G)=3; (15,25)→A, (15,10)→B, (5,–)→C.</li>
<li>Loop classifier: E=11, N=9 → 4 paths: n=0, {−4}, {0}, {7}.</li>
<li>Loan: E1=C1∧C2∧C3, E2=¬C1, E3=C1∧(¬C2∨¬C3); 5 rules.</li></ul>`
});
})();
