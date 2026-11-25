/* Unit 1 additions from the "Unit 1.pdf" slide deck (Nov 2026 upload). Most of it was already on the site; only these details were new. */
SVV.extend(1, {
news:'Your Unit 1 PDF matched the slides already used. Added the slide version of the defect-cost table (1× / 3× / 6× / 15× / 50–100×) and the class-activity brief (4 teams, apps, deliverables).',
add:{
 'defect-origin':{
  body:`
<h3>Relative cost of fixing a defect (slide figures)</h3>
<table><tr><th>Phase found</th><th>Relative cost</th></tr>
<tr><td>Requirements</td><td>1×</td></tr><tr><td>Design</td><td>3×</td></tr><tr><td>Coding</td><td>6×</td></tr><tr><td>Testing</td><td>15×</td></tr><tr><td>Production</td><td>50–100×</td></tr></table>
<p>The Unit 1 slides use these multipliers; other textbooks quote 1× / 5× / 10× / 20–50× / 100×. The exact numbers vary by source; the point for the exam is that the cost <b>rises steeply</b> the later a defect is found, and that <b>60–70% of defects originate before coding</b>.</p>`,
  mn:[{hook:'Slide cost ladder: "1, 3, 6, 15, 50-100"', text:'Each step roughly doubles or more: Requirements 1 → Design 3 → Coding 6 → Testing 15 → Production 50–100.'}],
  qs:[{q:'Using the relative-cost figures from the slides, explain why early testing saves money.', m:'Short', a:`<p>Fixing a defect costs about 1× at requirements, 3× at design, 6× at coding, 15× during testing and 50–100× in production. Because 60–70% of defects originate in requirements and design, reviewing those artefacts early (verification) removes most defects while they are cheapest to fix.</p>`}]
 },
 'defect-prevention':{
  body:`
<h3>Class activity brief (from the slides)</h3>
<table><tr><th>Team</th><th>Application</th><th>Domain</th><th>Areas to explore</th></tr>
<tr><td>1</td><td>BookCart</td><td>Online book store</td><td>Registration, login, search, book details, cart, quantity, checkout</td></tr>
<tr><td>2</td><td>OpenCart</td><td>E-commerce</td><td>Registration, login, products, search, cart, checkout, forms</td></tr>
<tr><td>3</td><td>OrangeHRM</td><td>HR management</td><td>Login, employee management, forms, leave, attendance, search/filter</td></tr>
<tr><td>4</td><td>OWASP Juice Shop</td><td>Online shopping</td><td>Registration, login, product search, cart, checkout, input handling</td></tr></table>
<p><b>Tasks:</b> (1) find at least 10 defects, each with ID, description, module, steps, expected, actual, severity, priority, evidence; test beyond normal use (valid/invalid, empty, boundary, repeated, unexpected actions, navigation and error handling). (2) Analyse 7 defects (impact, severity, priority, root cause, requirement affected) and suggest prevention (requirement/design/code review, unit testing, better validation, coverage, regression). (3) Write 10 ad-hoc test cases (ID, scenario, input/action, expected, actual, status). <b>Present:</b> app tested, most important defect, severity and priority, root cause, prevention strategy, most interesting ad-hoc case. Key learning: <b>Identify → Analyze → Prevent → Test</b>.</p>`
 }
}
});
