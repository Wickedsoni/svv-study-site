/* SVV study site — single script that renders every page from window.SVV data. */
(function(){
  const S = window.SVV; const units = S.units.sort((a,b)=>a.n-b.n);
  const $ = (q,el=document)=>el.querySelector(q), $$=(q,el=document)=>[...el.querySelectorAll(q)];
  const esc = s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const params = new URLSearchParams(location.search);
  const page = document.body.dataset.page;

  /* ---------- storage (localStorage, safe) ---------- */
  const P='svv:';
  const store = {
    get(k,d){try{const v=localStorage.getItem(P+k);return v==null?d:JSON.parse(v);}catch(e){return d;}},
    set(k,v){try{localStorage.setItem(P+k,JSON.stringify(v));return true;}catch(e){return false;}},
    del(k){try{localStorage.removeItem(P+k);}catch(e){}},
    keys(){try{return Object.keys(localStorage).filter(k=>k.startsWith(P)).map(k=>k.slice(P.length));}catch(e){return [];}}
  };
  const isDone=(u,t)=>!!store.get(`done:${u}:${t}`,false);
  const unitProgress=u=>{const T=u.topics.length,d=u.topics.filter(t=>isDone(u.n,t.id)).length;return {d,T,p:Math.round(100*d/T)};};

  /* ---------- theme ---------- */
  const theme=store.get('theme',null); if(theme) document.documentElement.dataset.theme=theme;
  function toggleTheme(){
    const cur=document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
    const nx=cur==='dark'?'light':'dark'; document.documentElement.dataset.theme=nx; store.set('theme',nx);
  }

  const U = n=>units.find(u=>u.n==n);
  const IMP={H:'High',M:'Medium',L:'Low'};
  const impBadge=t=>t.imp?`<span class="imp imp-${t.imp}" title="${IMP[t.imp]} importance">${t.imp}</span>`:'';
  const EX=S.exam||{pyq:[],syllabus:{},predicted:{}};
  const pyqFor=id=>EX.pyq.filter(q=>q.topics.includes(id));
  const strip=h=>{const d=document.createElement('div');d.innerHTML=h||'';return d.textContent;};
  const topicUrl=(u,t)=>`topic.html?u=${u}&t=${t}`;

  /* ---------- shell ---------- */
  function shell(content, cur={}){
    const nav=units.map(u=>{
      const open=cur.u==u.n?'open':'';
      return `<details ${open}><summary><span class="dot" style="background:${u.color}"></span>Unit ${u.n} · ${esc(u.short)}</summary><ul>
        <li><a href="unit.html?u=${u.n}" class="${cur.u==u.n&&!cur.t&&cur.p==='unit'?'cur':''}"><span class="tick">◆</span>Unit overview</a></li>
        ${u.topics.map((t,i)=>`<li><a href="${topicUrl(u.n,t.id)}" class="${cur.u==u.n&&cur.t===t.id?'cur':''}"><span class="tick">${isDone(u.n,t.id)?'✓':''}</span><span class="tt">${i+1}. ${esc(t.title)}</span>${impBadge(t)}</a></li>`).join('')}
        <li><a href="solved.html?u=${u.n}" class="${cur.u==u.n&&cur.p==='solved'?'cur':''}"><span class="tick">✎</span>Solved questions · Unit ${u.n}</a></li>
        <li><a href="flashcards.html?u=${u.n}" class="${cur.u==u.n&&cur.p==='fc'?'cur':''}"><span class="tick">▣</span>Flashcards</a></li>
        <li><a href="quiz.html?u=${u.n}" class="${cur.u==u.n&&cur.p==='quiz'?'cur':''}"><span class="tick">?</span>Quiz</a></li>
        <li><a href="revision.html?u=${u.n}" class="${cur.u==u.n&&cur.p==='rev'?'cur':''}"><span class="tick">⚡</span>Last-minute revision</a></li>
      </ul></details>`;}).join('');
    document.body.innerHTML = `
    <header class="top">
      <button class="btn small menu-btn" id="menuBtn" aria-label="Menu">☰</button>
      <a class="brand" href="index.html"><b>SVV</b> <span>End-Sem Study Kit</span></a>
      <div class="search"><input id="q" type="search" placeholder="Search topics… (press /)" autocomplete="off"><div class="results" id="res"></div></div>
      <button class="btn small" id="themeBtn" title="Toggle dark mode" aria-label="Toggle dark mode">☾ Theme</button>
    </header>
    <div class="wrap">
      <nav class="side" id="side">
        <a class="nav-home" href="index.html">⌂ Home</a>
        ${nav}
        <div class="sub">Exam prep</div>
        <a class="nav-home ${cur.p==='analysis'?'cur':''}" href="analysis.html">Syllabus &amp; PYQ analysis</a>
        <a class="nav-home ${cur.p==='solved'&&!cur.u?'cur':''}" href="solved.html?u=all">Solved questions (all units)</a>
        <a class="nav-home ${cur.p==='formulas'?'cur':''}" href="formulas.html">Formula sheet</a>
        <a class="nav-home ${cur.p==='numericals'?'cur':''}" href="numericals.html">Numericals, step by step</a>
        <a class="nav-home ${cur.p==='progress'?'cur':''}" href="progress.html">Progress tracker</a>
        <div class="sub">Practice</div>
        <a class="nav-home" href="quiz.html?u=all">Mixed mock quiz</a>
        <a class="nav-home" href="revision.html?u=all">Full cheat sheet</a>
        <a class="nav-home" href="tools.html">Calculators</a>
        <a class="nav-home" href="notes.html">My notes &amp; backup</a>
      </nav>
      <main id="main">${content}</main>
    </div>`;
    $('#themeBtn').onclick=toggleTheme;
    $('#menuBtn').onclick=()=>document.body.classList.toggle('nav-open');
    $('#main').addEventListener('click',()=>document.body.classList.remove('nav-open'));
    initSearch();
    const c=$('.side a.cur'), sd=$('#side'); if(c&&sd) sd.scrollTop=Math.max(0,c.offsetTop-sd.clientHeight/2);
  }

  /* ---------- search ---------- */
  let IDX=null;
  function buildIndex(){
    const tmp=document.createElement('div'); IDX=[];
    units.forEach(u=>u.topics.forEach(t=>{const L=t.L||{};tmp.innerHTML=t.body+' '+(t.mn||[]).map(m=>m.hook+' '+m.text).join(' ')+' '+[L.simple,L.analogy,(L.keys||[]).join(' '),L.mn,L.two,(L.formula||[]).map(f=>f.f+' '+(f.ex||'')).join(' '),(L.mistakes||[]).map(m=>m.join(' ')).join(' ')].join(' ');
      IDX.push({u:u.n,t:t.id,title:t.title,sum:t.sum,text:(t.title+' '+t.sum+' '+tmp.textContent).toLowerCase()});}));
    [['analysis.html','Syllabus & PYQ analysis','paper pattern, PYQ tagging, importance tables, dropped and uncovered topics'],['formulas.html','Formula sheet','all formulas cyclomatic complexity variance metrics availability little ROI'],['numericals.html','Numericals step by step','worked numerical problems calculation'],['solved.html?u=all','Solved questions','model answers previous year questions MCQ predicted'],['progress.html','Progress tracker','mark done topics']].forEach(([url,title,txt])=>IDX.push({url,title,sum:txt,text:(title+' '+txt).toLowerCase()}));
  }
  function initSearch(){
    const q=$('#q'), res=$('#res'); let sel=-1;
    document.addEventListener('keydown',e=>{if(e.key==='/'&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();q.focus();}});
    q.addEventListener('input',()=>{
      if(!IDX) buildIndex();
      const v=q.value.trim().toLowerCase(); sel=-1;
      if(v.length<2){res.style.display='none';return;}
      const words=v.split(/\s+/);
      const hits=IDX.map(it=>{let sc=0;words.forEach(w=>{if(it.title.toLowerCase().includes(w))sc+=5;const c=it.text.split(w).length-1;sc+=Math.min(c,5);if(!c)sc-=100;});return [sc,it];})
        .filter(h=>h[0]>0).sort((a,b)=>b[0]-a[0]).slice(0,10);
      res.innerHTML=hits.length?hits.map(([,it])=>it.url?`<a href="${it.url}">${esc(it.title)}<small>Page · ${esc(it.sum)}</small></a>`:`<a href="${topicUrl(it.u,it.t)}">${esc(it.title)}<small>Unit ${it.u} · ${esc(it.sum)}</small></a>`).join(''):'<a>No match</a>';
      res.style.display='block';
    });
    q.addEventListener('keydown',e=>{const a=$$('a',res);if(!a.length)return;
      if(e.key==='ArrowDown'){sel=Math.min(a.length-1,sel+1);}else if(e.key==='ArrowUp'){sel=Math.max(0,sel-1);}else if(e.key==='Enter'){(a[sel]||a[0]).click();return;}else return;
      e.preventDefault();a.forEach((x,i)=>x.classList.toggle('sel',i===sel));});
    q.addEventListener('blur',()=>setTimeout(()=>res.style.display='none',200));
  }

  /* ---------- pages ---------- */
  function home(){
    const tot=units.reduce((n,u)=>n+u.topics.length,0), done=units.reduce((n,u)=>n+unitProgress(u).d,0);
    const fcs=units.reduce((n,u)=>n+u.flashcards.length,0), qz=units.reduce((n,u)=>n+u.quiz.length,0);
    const qs=units.reduce((n,u)=>n+u.topics.reduce((m,t)=>m+(t.qs||[]).length,0),0);
    shell(`
      <div class="hero">
        <div class="tag">21CSC404T · Software Verification &amp; Validation</div>
        <h1>End-semester study kit</h1>
        <p class="lede">Every syllabus topic, explained from your unit notes, with mnemonics, diagrams you can practise drawing, and exam questions with model answers. Your notes and answers save in this browser.</p>
        <div class="stat"><div><b>${done}/${tot}</b>topics done</div><div><b>${qs}</b>exam questions</div><div><b>${fcs}</b>flashcards</div><div><b>${qz}</b>quiz MCQs</div></div>
        <div class="bar" style="margin-top:12px;--uc:var(--accent)"><i style="width:${Math.round(100*done/tot)}%"></i></div>
      </div>
      ${(S.whatsNew||[]).length?`<div class="card newbox"><div class="newtag">Updated 23 Nov 2026</div><h2 style="margin-top:4px">What's new from your latest notes</h2>
        <p class="saved">Topics marked <span class="pill">new</span> or <span class="pill up">updated</span> in the menu contain the added material. New exam questions are tagged too.</p>
        <ul>${S.whatsNew.map(w=>`<li><a href="unit.html?u=${w.n}"><b>Unit ${w.n}</b></a>: ${w.items}</li>`).join('')}</ul></div>`:''}
      <div class="card exam-strip"><h2>Exam prep</h2>
        <p class="saved">End-sem: 75 marks, 3 hours. Part A 20 × 1 (MCQ, OMR, first 40 min) · Part B 5 × 8 (one either/or per unit) · Part C 1 × 15 (choose 1 of 2). Based on your Nov 2025 paper.</p>
        <div class="actions"><a class="btn primary" href="analysis.html">Syllabus &amp; PYQ analysis</a><a class="btn" href="solved.html?u=all">Solved questions</a><a class="btn" href="formulas.html">Formula sheet</a><a class="btn" href="numericals.html">Numericals</a><a class="btn" href="progress.html">Progress tracker</a></div>
        <p class="saved">Topic badges: <span class="imp imp-H">H</span> high · <span class="imp imp-M">M</span> medium · <span class="imp imp-L">L</span> low importance.</p></div>
      <h2>Units</h2>
      <div class="grid">${units.map(u=>{const p=unitProgress(u);return `<a class="ucard" style="--uc:${u.color}" href="unit.html?u=${u.n}">
        <div class="tag">Unit ${u.n} · ${u.topics.length} topics</div><h3>${esc(u.title)}</h3><p>${esc(u.blurb)}</p>
        <div class="bar"><i style="width:${p.p}%"></i></div><small style="color:var(--muted)">${p.d}/${p.T} done</small></a>`;}).join('')}</div>
      <div class="card">
        <h2>How to use this in the last few days</h2>
        <ol>
          <li><b>Learn:</b> open a topic and go through its 9-part lesson (meaning → analogy → diagram → key points → formulas → mnemonic → exam answer → mistakes → self-check). Start with the <span class="imp imp-H">H</span> topics.</li>
          <li><b>Draw:</b> under each diagram press <i>Draw from memory</i>. The reference hides; sketch it on the pad, then reveal and compare.</li>
          <li><b>Write:</b> attempt each exam question in the box <i>before</i> revealing the model answer, then rate yourself.</li>
          <li><b>Recall:</b> run the unit's flashcards and quiz. Repeat the cards you marked "Again".</li>
          <li><b>Night before:</b> read the last-minute revision sheets (printable) and the <a href="revision.html?u=all">full cheat sheet</a>.</li>
        </ol>
        <p class="saved">The syllabus weights the final exam at 20% Remember, 40% Understand and 40% Apply, so the "Apply" questions (CFGs, cyclomatic complexity, BVA/ECP, decision tables, metrics calculations) are worth practising by hand. Use the <a href="tools.html">calculators</a> to check your working.</p>
      </div>
      <div class="actions"><a class="btn primary" href="quiz.html?u=all">Take a mixed mock quiz</a><a class="btn" href="notes.html">View / back up my notes</a></div>
    `);
  }

  function unitPage(){
    const u=U(params.get('u'))||units[0]; const p=unitProgress(u);
    document.title=`Unit ${u.n} · ${u.short} — SVV`;
    shell(`
      <div class="crumbs"><a href="index.html">Home</a> › Unit ${u.n}</div>
      <h1 style="color:${u.color}">Unit ${u.n}: ${esc(u.title)}</h1>
      <p class="lede">${esc(u.blurb)}</p>
      <div class="actions"><a class="btn primary" href="${topicUrl(u.n,u.topics[0].id)}">Start with topic 1</a><a class="btn" href="flashcards.html?u=${u.n}">Flashcards (${u.flashcards.length})</a><a class="btn" href="quiz.html?u=${u.n}">Quiz (${u.quiz.length})</a><a class="btn" href="revision.html?u=${u.n}">Revision sheet</a></div>
      <div class="bar" style="--uc:${u.color}"><i style="width:${p.p}%"></i></div><small style="color:var(--muted)">${p.d} of ${p.T} topics marked done</small>
      ${u.map?`<div class="card"><h2>Unit map</h2>${u.map}</div>`:''}
      <div class="card"><h2>Topics</h2><ul class="tlist">${u.topics.map((t,i)=>`<li><a href="${topicUrl(u.n,t.id)}"><span class="n">${u.n}.${i+1}</span><span>${esc(t.title)}${t.isNew?' <span class="pill">new</span>':t.upd?' <span class="pill up">updated</span>':''}<small>${esc(t.sum)}</small></span><span class="tick">${isDone(u.n,t.id)?'✓':''}</span></a></li>`).join('')}</ul></div>
    `,{u:u.n,p:'unit'});
  }

  function mnemoHTML(mn){
    if(!mn||!mn.length) return '';
    return `${mn.map(m=>`<div class="mn-item"><div class="mn-hook small">${esc(m.hook)}</div>
      ${m.letters?`<div class="letters">${m.letters.map(l=>`<span><b>${esc(l[0])}</b> ${esc(l[1])}</span>`).join('')}</div>`:''}
      ${m.text?`<p>${m.text}</p>`:''}</div>`).join('')}`;
  }

  /* The 9-part lesson. Diagram (part 3) reuses the topic's SVG diagrams + draw-from-memory pad. */
  function lessonHTML(u,t,dgs){
    const L=t.L; if(!L) return '';
    const sec=(n,id,title,html,cls='')=>`<section class="ls card ${cls}" id="ls-${id}"><h2 class="ls-h"><span class="ln">${n}</span>${title}</h2>${html}</section>`;
    const formulas=(L.formula&&L.formula.length)?L.formula.map(f=>`<div class="fbox"><div class="formula">${f.f}</div>
        ${f.sym&&f.sym.length?`<table class="sym"><tr><th>Symbol</th><th>Meaning</th></tr>${f.sym.map(s=>`<tr><td><b>${s[0]}</b></td><td>${s[1]}</td></tr>`).join('')}</table>`:''}
        ${f.ex?`<div class="worked"><b>Worked example:</b> ${f.ex}</div>`:''}</div>`).join('')
      :`<p class="saved">No formula in this topic — it is a theory topic. Marks come from definitions, a diagram and examples. ${['ecp-bva','cyclomatic','progress-metrics'].includes(t.id)?'':'See the <a href="formulas.html">formula sheet</a> for all formulas.'}</p>`;
    return `
      <nav class="ls-nav no-print">${['Meaning','Analogy','Diagram','Key points','Formulas','Mnemonic','Exam answer','Mistakes','Self-check'].map((x,i)=>`<a href="#ls-${i+1}">${i+1}. ${x}</a>`).join('')}</nav>
      ${sec(1,1,'Simple meaning',`<p class="simple">${L.simple}</p>`)}
      ${sec(2,2,'Real-life analogy',`<div class="analogy">${L.analogy}</div>`)}
      ${sec(3,3,'Diagram <span class="tag">redraw this in the exam</span>',dgs.length?`<div id="dgRef">${dgs.map(d=>d.svg+(d.cap?`<div class="dg-cap">${d.cap}</div>`:'')).join('<hr class="dg-sep">')}</div>
        <div class="actions no-print"><button class="btn" id="drawBtn">✎ Draw from memory</button><button class="btn hide" id="revealBtn">Show reference</button></div>
        <div id="padBox" class="hide"></div>`:'<p class="saved">No diagram.</p>')}
      ${sec(4,4,'Key points',`<ol class="keys">${L.keys.map(k=>`<li>${k}</li>`).join('')}</ol>`)}
      ${sec(5,5,'Formulas &amp; worked numerical',formulas)}
      ${sec(6,6,'Mnemonic',`<div class="mn-hook">${L.mn}</div>${t.mn&&t.mn.length>0?`<details class="more-mn"><summary>More memory hooks from your notes (${t.mn.length})</summary>${mnemoHTML(t.mn)}</details>`:''}`,'mnemo')}
      ${sec(7,7,'How to write this in the exam',`<div class="exam-two"><div class="tag">2-mark answer</div><p>${L.two}</p></div>
        <div class="exam-long"><div class="tag">Long answer (8 / 15 marks) — use these headings</div><ol>${L.long.map(h=>`<li><b>${h[0]}</b> — ${h[1]}</li>`).join('')}</ol>
        <p class="saved">8 marks ≈ 1½–2 pages: headings + one diagram + one table/example. 15 marks ≈ 3–4 pages: add a worked example or case application and a conclusion.</p></div>`)}
      ${sec(8,8,'Common mistakes &amp; confusions',`<ul class="mistakes">${L.mistakes.map(m=>`<li><b>${m[0]}</b> — ${m[1]}</li>`).join('')}</ul>`)}
      ${sec(9,9,'Quick self-check',L.check.map((c,i)=>`<div class="chk"><div class="q">Q${i+1}. ${c[0]}</div><button class="btn small no-print" data-chk="${i}">Show answer</button><div class="model" id="chk${i}">${c[1]}</div></div>`).join(''))}`;
  }

  function topicPage(){
    const u=U(params.get('u'))||units[0]; let idx=u.topics.findIndex(t=>t.id===params.get('t')); if(idx<0) idx=0;
    const t=u.topics[idx], key=`${u.n}:${t.id}`;
    document.title=`${t.title} — SVV Unit ${u.n}`;
    const prev=idx>0?u.topics[idx-1]:null, next=idx<u.topics.length-1?u.topics[idx+1]:null;
    const dgs=(t.dg?(Array.isArray(t.dg)?t.dg:[t.dg]):[]).map(d=>typeof d==='string'?{svg:d}:d);
    const asked=pyqFor(t.id);
    shell(`
      <div class="crumbs"><a href="index.html">Home</a> › <a href="unit.html?u=${u.n}">Unit ${u.n}</a> › Topic ${idx+1}</div>
      <h1>${esc(t.title)}</h1>
      <p class="lede">${esc(t.sum)}</p>
      ${t.imp?`<div class="impline imp-bg-${t.imp}"><span class="imp imp-${t.imp}">${t.imp}</span> <b>${IMP[t.imp]} importance.</b> ${t.L&&t.L.why?esc(t.L.why):''}
        ${asked.length?`<br><span class="saved">Asked in Nov 2025: ${asked.map(q=>`<a href="solved.html?u=${q.unit}#q${q.no.replace(/\W/g,'')}">Q${q.no}</a> (${q.marks}m)`).join(', ')}</span>`:'<br><span class="saved">Not asked in the Nov 2025 paper — still in the syllabus, so learn it.</span>'}</div>`:''}
      <div class="done-row no-print"><button class="btn ${isDone(u.n,t.id)?'ok':''}" id="doneBtn">${isDone(u.n,t.id)?'✓ Marked as done':'Mark topic as done'}</button>
        <a class="btn small" href="#ls-3">Diagram</a><a class="btn small" href="#ls-7">Exam answer</a><a class="btn small" href="#notesFull">Full notes</a><a class="btn small" href="#questions">Practice questions</a></div>
      ${lessonHTML(u,t,dgs)}
      <details class="card full-notes" id="notesFull" open><summary><h2>Full notes from your material</h2><span class="saved no-print">(click to fold)</span></summary><div class="body">${t.body}</div></details>
      ${t.qs&&t.qs.length?`<div class="card" id="questions"><div class="sec-h"><h2>Practice exam questions</h2><span class="tag">write first, then reveal</span></div>
        ${t.qs.map((q,i)=>`<div class="qa"><div class="q">Q${i+1}. ${q.q}${q.fresh?' <span class="pill">new</span>':''}<span class="marks">${esc(q.m||'')}</span></div>
          <textarea class="no-print" data-k="ans:${key}:${i}" placeholder="Write your answer here (saved automatically)…"></textarea>
          <div class="actions no-print"><button class="btn small" data-reveal="${i}">Reveal model answer</button>
          <span class="rate" data-rk="rate:${key}:${i}"><button class="btn small" data-v="1">😕 Weak</button><button class="btn small" data-v="2">🙂 OK</button><button class="btn small" data-v="3">💪 Nailed it</button></span></div>
          <div class="model" id="m${i}">${q.a}</div></div>`).join('')}</div>`:''}
      <div class="card no-print" id="notes"><div class="sec-h"><h2>My notes</h2><span class="saved" id="noteSaved"></span></div>
        <textarea data-k="note:${key}" style="min-height:160px" placeholder="Your own summary, doubts, extra points from class…"></textarea></div>
      <div class="pn no-print">${prev?`<a class="btn" href="${topicUrl(u.n,prev.id)}">← ${esc(prev.title)}</a>`:`<a class="btn" href="unit.html?u=${u.n}">← Unit ${u.n} overview</a>`}
        ${next?`<a class="btn next" href="${topicUrl(u.n,next.id)}">${esc(next.title)} →</a>`:`<a class="btn next" href="solved.html?u=${u.n}">Unit ${u.n} solved questions →</a>`}</div>
    `,{u:u.n,t:t.id,p:'topic'});
    $('#doneBtn').onclick=e=>{const v=!isDone(u.n,t.id);store.set(`done:${u.n}:${t.id}`,v);
      e.target.textContent=v?'✓ Marked as done':'Mark topic as done';e.target.classList.toggle('ok',v);
      const a=$(`.side a.cur .tick`); if(a) a.textContent=v?'✓':'';};
    bindTextareas();
    $$('[data-reveal]').forEach(b=>b.onclick=()=>{const m=$('#m'+b.dataset.reveal);m.classList.toggle('show');b.textContent=m.classList.contains('show')?'Hide model answer':'Reveal model answer';});
    $$('[data-chk]').forEach(b=>b.onclick=()=>{const m=$('#chk'+b.dataset.chk);m.classList.toggle('show');b.textContent=m.classList.contains('show')?'Hide answer':'Show answer';});
    $$('.rate').forEach(r=>{const k=r.dataset.rk, v=store.get(k,0);
      $$('button',r).forEach(b=>{if(+b.dataset.v===v)b.classList.add('on');b.onclick=()=>{store.set(k,+b.dataset.v);$$('button',r).forEach(x=>x.classList.toggle('on',x===b));};});});
    if($('#drawBtn')) initPad(key);
  }

  function bindTextareas(){
    $$('textarea[data-k]').forEach(ta=>{const k=ta.dataset.k; ta.value=store.get(k,'');
      let tm; ta.addEventListener('input',()=>{clearTimeout(tm);tm=setTimeout(()=>{const ok=store.set(k,ta.value); const s=$('#noteSaved'); if(s&&k.startsWith('note:')) s.textContent=ok?'Saved ✓':'Could not save (storage blocked)';},300);});});
  }

  /* ---------- drawing pad ---------- */
  function initPad(key){
    const box=$('#padBox'), ref=$('#dgRef'), drawBtn=$('#drawBtn'), revealBtn=$('#revealBtn');
    box.innerHTML=`<div class="pad-tools"><span class="saved">Pen:</span>
      ${['var(--text)','#c2410c','#1d4ed8','#047857'].map((c,i)=>`<button class="sw ${i===0?'on':''}" data-c="${c}" style="background:${c}" aria-label="colour"></button>`).join('')}
      <button class="btn small" data-tool="erase">Eraser</button><button class="btn small" data-tool="undo">Undo</button><button class="btn small" data-tool="clear">Clear</button>
      <button class="btn small" data-tool="png">Save as image</button><span class="saved" id="padSaved"></span></div><canvas class="pad"></canvas>`;
    const cv=$('canvas',box), ctx=cv.getContext('2d'); let color=getComputedStyle(document.body).color, erase=false, drawing=false, strokes=store.get('draw:'+key,[]), cur=null;
    function size(){const r=cv.getBoundingClientRect(), dpr=window.devicePixelRatio||1; cv.width=r.width*dpr; cv.height=r.height*dpr; ctx.setTransform(dpr,0,0,dpr,0,0); redraw();}
    function redraw(){ctx.clearRect(0,0,cv.width,cv.height); strokes.forEach(drawStroke);}
    function resolve(c){if(c.startsWith('var('))return getComputedStyle(document.body).color;return c;}
    function drawStroke(s){if(s.p.length<1)return; const w=cv.getBoundingClientRect().width;
      ctx.globalCompositeOperation=s.e?'destination-out':'source-over'; ctx.strokeStyle=resolve(s.c); ctx.lineWidth=s.e?18:2.4; ctx.lineCap='round'; ctx.lineJoin='round';
      ctx.beginPath(); s.p.forEach((pt,i)=>{const x=pt[0]*w,y=pt[1]; i?ctx.lineTo(x,y):ctx.moveTo(x,y);}); if(s.p.length===1) ctx.lineTo(s.p[0][0]*w+.1,s.p[0][1]); ctx.stroke(); ctx.globalCompositeOperation='source-over';}
    function pt(e){const r=cv.getBoundingClientRect();return [(e.clientX-r.left)/r.width, e.clientY-r.top];}
    cv.addEventListener('pointerdown',e=>{drawing=true;cv.setPointerCapture(e.pointerId);cur={c:erase?'':color,e:erase,p:[pt(e)]};strokes.push(cur);drawStroke(cur);});
    cv.addEventListener('pointermove',e=>{if(!drawing)return;cur.p.push(pt(e));redraw();});
    const end=()=>{if(!drawing)return;drawing=false;cur.p=cur.p.map(p=>[+p[0].toFixed(4),Math.round(p[1])]);save();};
    cv.addEventListener('pointerup',end); cv.addEventListener('pointercancel',end);
    function save(){const ok=store.set('draw:'+key,strokes); $('#padSaved').textContent=ok?'Saved ✓':'Too large to save';}
    $$('.sw',box).forEach(b=>b.onclick=()=>{color=b.dataset.c;erase=false;$$('.sw',box).forEach(x=>x.classList.toggle('on',x===b));});
    $('[data-tool=erase]',box).onclick=()=>{erase=true;$$('.sw',box).forEach(x=>x.classList.remove('on'));};
    $('[data-tool=undo]',box).onclick=()=>{strokes.pop();redraw();save();};
    $('[data-tool=clear]',box).onclick=()=>{strokes=[];redraw();save();};
    $('[data-tool=png]',box).onclick=()=>{const a=document.createElement('a');a.download=`svv-${key.replace(':','-')}-drawing.png`;
      const c2=document.createElement('canvas');c2.width=cv.width;c2.height=cv.height;const x=c2.getContext('2d');x.fillStyle=getComputedStyle(cv).backgroundColor;x.fillRect(0,0,c2.width,c2.height);x.drawImage(cv,0,0);a.href=c2.toDataURL('image/png');a.click();};
    drawBtn.onclick=()=>{const opening=box.classList.contains('hide');
      box.classList.toggle('hide',!opening); ref.classList.toggle('hide',opening); revealBtn.classList.toggle('hide',!opening);
      drawBtn.textContent=opening?'Close drawing pad':'✎ Draw from memory'; revealBtn.textContent='Show reference'; if(opening) size();};
    revealBtn.onclick=()=>{const h=ref.classList.toggle('hide'); revealBtn.textContent=h?'Show reference':'Hide reference';};
    window.addEventListener('resize',()=>{if(!box.classList.contains('hide'))size();});
  }

  /* ---------- flashcards ---------- */
  function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
  function flashPage(){
    const u=U(params.get('u'))||units[0]; document.title=`Unit ${u.n} flashcards — SVV`;
    const known=new Set(store.get(`fc:${u.n}`,[]));
    let deck=u.flashcards.map((c,i)=>({i,f:c[0],b:c[1]})), onlyNew=false, order=deck, pos=0;
    shell(`<div class="crumbs"><a href="index.html">Home</a> › <a href="unit.html?u=${u.n}">Unit ${u.n}</a> › Flashcards</div>
      <h1>Unit ${u.n} flashcards</h1><p class="lede">Click the card (or press Space) to flip. Mark each one honestly; "Again" cards come back.</p>
      <div class="actions center" style="justify-content:center"><button class="btn small" id="shuf">Shuffle</button><button class="btn small" id="only">Only cards I don't know</button><button class="btn small" id="reset">Reset progress</button></div>
      <div class="center saved" id="fcStat"></div>
      <div class="fc-stage"><div class="fc" id="card"><div class="face front"><span class="lab">Question</span><div class="txt" id="ff"></div></div><div class="face back"><span class="lab">Answer</span><div class="txt" id="fb"></div></div></div></div>
      <div class="fc-ctrl"><button class="btn" id="prev">← Prev</button><button class="btn" id="again" style="border-color:var(--bad)">✗ Again</button><button class="btn ok" id="got">✓ Got it</button><button class="btn" id="nxt">Next →</button></div>
      <p class="center saved" style="margin-top:14px">Keys: <span class="kbd">Space</span> flip · <span class="kbd">←</span>/<span class="kbd">→</span> move · <span class="kbd">1</span> again · <span class="kbd">2</span> got it</p>`,{u:u.n,p:'fc'});
    const card=$('#card');
    function show(){
      if(!order.length){$('#ff').innerHTML='🎉 You know every card in this unit.';$('#fb').innerHTML='Reset progress or switch off the filter to review again.';card.classList.remove('flip');stat();return;}
      pos=(pos+order.length)%order.length; const c=order[pos]; card.classList.remove('flip');
      setTimeout(()=>{$('#ff').innerHTML=c.f;$('#fb').innerHTML=c.b;},card.classList.contains('flip')?200:0); stat();}
    function stat(){$('#fcStat').textContent=`Card ${order.length?pos+1:0} of ${order.length} · known ${known.size}/${deck.length}`;}
    function mark(k){if(!order.length)return;const c=order[pos]; k?known.add(c.i):known.delete(c.i); store.set(`fc:${u.n}`,[...known]);
      if(onlyNew&&k){order=order.filter(x=>x!==c);} else pos++; show();}
    card.onclick=()=>card.classList.toggle('flip');
    $('#prev').onclick=()=>{pos--;show();}; $('#nxt').onclick=()=>{pos++;show();};
    $('#again').onclick=()=>mark(false); $('#got').onclick=()=>mark(true);
    $('#shuf').onclick=()=>{order=shuffle(order);pos=0;show();};
    $('#only').onclick=e=>{onlyNew=!onlyNew;e.target.classList.toggle('ok',onlyNew);order=onlyNew?deck.filter(c=>!known.has(c.i)):deck;pos=0;show();};
    $('#reset').onclick=()=>{known.clear();store.set(`fc:${u.n}`,[]);order=onlyNew?deck.slice():order;show();};
    document.addEventListener('keydown',e=>{if(/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;
      if(e.key===' '){e.preventDefault();card.classList.toggle('flip');} else if(e.key==='ArrowRight'){pos++;show();} else if(e.key==='ArrowLeft'){pos--;show();}
      else if(e.key==='1')mark(false); else if(e.key==='2')mark(true);});
    show();
  }

  /* ---------- quiz ---------- */
  function quizPage(){
    const all=params.get('u')==='all'; const u=all?null:(U(params.get('u'))||units[0]);
    const pool=all?units.flatMap(x=>x.quiz.map(q=>Object.assign({unit:x.n},q))):u.quiz.map(q=>Object.assign({unit:u.n},q));
    const N=all?Math.min(30,pool.length):pool.length; const bestKey=`quiz:${all?'all':u.n}`;
    document.title=(all?'Mixed mock quiz':`Unit ${u.n} quiz`)+' — SVV';
    shell(`<div class="crumbs"><a href="index.html">Home</a> › ${all?'Mixed quiz':`<a href="unit.html?u=${u.n}">Unit ${u.n}</a> › Quiz`}</div>
      <h1>${all?'Mixed mock quiz (30 random MCQs from all units)':`Unit ${u.n} quiz`}</h1>
      <p class="lede">One question at a time with an explanation after each answer. Best score: <b id="best">${store.get(bestKey,null)!=null?store.get(bestKey)+'%':'—'}</b></p>
      <div class="card" id="qbox"></div>`,{u:u&&u.n,p:'quiz'});
    let qs=shuffle(pool).slice(0,N), i=0, score=0, wrong=[];
    function render(){
      const box=$('#qbox');
      if(i>=qs.length){const pct=Math.round(100*score/qs.length); const b=store.get(bestKey,null); if(b==null||pct>b) store.set(bestKey,pct);
        box.innerHTML=`<div class="center"><div class="score">${score}/${qs.length}</div><p>${pct}% ${pct>=80?'— excellent!':pct>=60?'— good, review the misses below.':'— revisit the topics below, then retry.'}</p>
          <div class="actions" style="justify-content:center"><button class="btn primary" id="retry">Try again</button>${all?'':`<a class="btn" href="flashcards.html?u=${u.n}">Flashcards</a>`}</div></div>
          ${wrong.length?`<h3>Review your misses</h3>${wrong.map(w=>`<div class="qa"><div class="q">${w.q}</div><p>✓ <b>${w.o[w.a]}</b></p><div class="why">${w.why||''}</div></div>`).join('')}`:''}`;
        $('#retry').onclick=()=>{qs=shuffle(pool).slice(0,N);i=0;score=0;wrong=[];render();}; return;}
      const q=qs[i]; const opts=shuffle(q.o.map((t,k)=>({t,k})));
      box.innerHTML=`<div class="saved">Question ${i+1} of ${qs.length} · Unit ${q.unit} · score ${score}</div><div class="bar" style="margin:6px 0 14px"><i style="width:${100*i/qs.length}%"></i></div>
        <div class="q" style="font-size:1.08rem;font-weight:600">${q.q}</div>
        ${opts.map(o=>`<button class="opt" data-k="${o.k}">${o.t}</button>`).join('')}<div id="after"></div>`;
      $$('.opt',box).forEach(b=>b.onclick=()=>{const ok=+b.dataset.k===q.a; if(ok)score++; else wrong.push(q);
        $$('.opt',box).forEach(x=>{x.disabled=true;if(+x.dataset.k===q.a)x.classList.add('right');});
        if(!ok)b.classList.add('wrong');
        $('#after').innerHTML=`<div class="why"><b>${ok?'Correct.':'Not quite.'}</b> ${q.why||''}</div><div class="actions"><button class="btn primary" id="nq">${i+1<qs.length?'Next question →':'See result'}</button></div>`;
        $('#nq').onclick=()=>{i++;render();}; $('#nq').focus();});
    }
    render();
  }

  /* ---------- revision ---------- */
  function revPage(){
    const all=params.get('u')==='all'; const list=all?units:[U(params.get('u'))||units[0]];
    document.title=(all?'Full cheat sheet':`Unit ${list[0].n} revision`)+' — SVV';
    shell(`<div class="crumbs"><a href="index.html">Home</a> › ${all?'Full cheat sheet':`<a href="unit.html?u=${list[0].n}">Unit ${list[0].n}</a> › Revision`}</div>
      <h1>${all?'Full cheat sheet — all units':`Unit ${list[0].n}: last-minute revision`}</h1>
      <div class="actions no-print"><button class="btn" onclick="window.print()">🖨 Print / save as PDF</button></div>
      ${list.map(u=>`<div class="card rev">${all?`<h2 style="color:${u.color}">Unit ${u.n}: ${esc(u.title)}</h2>`:''}${u.revision}
        <h3>All mnemonics in this unit</h3><ul>${u.topics.flatMap(t=>(t.mn||[]).map(m=>`<li><b>${esc(m.hook)}</b> — ${m.letters?m.letters.map(l=>`<b>${esc(l[0])}</b> ${esc(l[1])}`).join(' · '):m.text} <span class="saved">(${esc(t.title)})</span></li>`)).join('')}</ul></div>`).join('')}
    `,{u:all?null:list[0].n,p:'rev'});
  }

  /* ---------- notes ---------- */
  function notesPage(){
    document.title='My notes — SVV';
    const keys=store.keys().filter(k=>/^(note|ans):/.test(k)&&store.get(k,'').trim());
    const label=k=>{const [type,un,tid,qi]=k.split(':');const u=U(un);const t=u&&u.topics.find(x=>x.id===tid);
      return {u:un,t:tid,title:t?t.title:tid,what:type==='note'?'Notes':`Answer to Q${+qi+1}`,q:type==='ans'&&t&&t.qs[qi]?t.qs[qi].q:''};};
    const items=keys.map(k=>Object.assign({k},label(k))).sort((a,b)=>a.u-b.u||a.title.localeCompare(b.title));
    shell(`<div class="crumbs"><a href="index.html">Home</a> › My notes</div><h1>My notes &amp; answers</h1>
      <p class="lede">Everything you've typed is stored in this browser only. Download a backup before clearing browser data or switching browsers.</p>
      <div class="actions"><button class="btn primary" id="exp">⬇ Download backup (.json)</button><label class="btn">⬆ Restore backup<input type="file" id="imp" accept=".json" hidden></label><button class="btn" id="txt">⬇ Download notes as text</button></div>
      <div class="saved" id="impMsg"></div>
      ${items.length?items.map(it=>`<div class="card"><div class="tag">Unit ${it.u} · ${esc(it.what)}</div><h3 style="margin:.4em 0"><a href="${topicUrl(it.u,it.t)}">${esc(it.title)}</a></h3>${it.q?`<p class="saved">${it.q}</p>`:''}<div style="white-space:pre-wrap">${esc(store.get(it.k,''))}</div></div>`).join(''):'<div class="card">No notes yet. Open any topic and type in the "My notes" box or answer an exam question.</div>'}`,{});
    function dl(name,text,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);}
    $('#exp').onclick=()=>{const o={};store.keys().forEach(k=>o[k]=store.get(k));dl('svv-study-backup.json',JSON.stringify(o,null,1),'application/json');};
    $('#txt').onclick=()=>dl('svv-my-notes.txt',items.map(it=>`=== Unit ${it.u} · ${it.title} · ${it.what} ===\n${it.q?it.q.replace(/<[^>]+>/g,'')+'\n':''}${store.get(it.k,'')}\n`).join('\n'),'text/plain');
    $('#imp').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const o=JSON.parse(r.result);let n=0;Object.keys(o).forEach(k=>{store.set(k,o[k]);n++;});$('#impMsg').textContent=`Restored ${n} items. Reloading…`;setTimeout(()=>location.reload(),800);}catch(err){$('#impMsg').textContent='That file is not a valid backup.';}};r.readAsText(f);};
  }

  /* ---------- tools ---------- */
  function toolsPage(){
    document.title='Calculators — SVV';
    shell(`<div class="crumbs"><a href="index.html">Home</a> › Calculators</div><h1>Exam calculators</h1>
      <p class="lede">Do the working by hand first (that's what earns marks), then check it here.</p>
      <div class="card tool"><h2>Boundary Value Analysis + Equivalence Classes</h2>
        <div class="inline"><div><label>Valid minimum</label><input id="bmin" type="number" value="21"></div><div><label>Valid maximum</label><input id="bmax" type="number" value="60"></div><div><label>Step</label><input id="bstep" type="number" value="1"></div></div>
        <div class="out" id="bout"></div></div>
      <div class="card tool"><h2>Cyclomatic complexity V(G)</h2>
        <div class="inline"><div><label>Edges E</label><input id="ce" type="number" value="11"></div><div><label>Nodes N</label><input id="cn" type="number" value="9"></div><div><label>Connected parts P</label><input id="cp" type="number" value="1"></div><div><label>Predicate nodes (decisions)</label><input id="cd" type="number" value="3"></div></div>
        <div class="out" id="cout"></div>
        <label>…or paste code to count decisions (if, while, for, case, &amp;&amp;, ||, ?:, catch)</label>
        <textarea id="ccode" placeholder="paste a function here">if (a > 10) {\n  if (b > 20) print("A");\n  else print("B");\n} else print("C");</textarea>
        <div class="out" id="ccout"></div></div>
      <div class="card tool"><h2>Test metrics (Unit 4)</h2>
        <div class="inline"><div><label>Planned effort / days</label><input id="mp" type="number" value="100"></div><div><label>Actual effort / days</label><input id="ma" type="number" value="120"></div></div>
        <div class="inline"><div><label>Defects found</label><input id="md" type="number" value="45"></div><div><label>Size (KLOC)</label><input id="mk" type="number" value="15"></div><div><label>Testing hours</label><input id="mh" type="number" value="300"></div><div><label>Test cases executed</label><input id="mt" type="number" value="400"></div></div>
        <div class="inline"><div><label>Defects found before release</label><input id="mb" type="number" value="90"></div><div><label>Defects found by customer after release</label><input id="mc" type="number" value="10"></div></div>
        <div class="out" id="mout"></div></div>`,{});
    const v=id=>parseFloat($('#'+id).value);
    function bva(){const a=v('bmin'),b=v('bmax'),s=v('bstep')||1; if(isNaN(a)||isNaN(b)||a>b){$('#bout').textContent='Enter a valid range.';return;}
      const nom=Math.round((a+b)/2/s)*s; const r=[[a-s,'min−1','Invalid'],[a,'min','Valid'],[a+s,'min+1','Valid'],[nom,'nominal','Valid'],[b-s,'max−1','Valid'],[b,'max','Valid'],[b+s,'max+1','Invalid']];
      $('#bout').innerHTML=`<b>BVA (7 values):</b><table><tr><th>Point</th><th>Value</th><th>Expected</th></tr>${r.map(x=>`<tr><td>${x[1]}</td><td>${+x[0].toFixed(6)}</td><td>${x[2]}</td></tr>`).join('')}</table>
      <b>Equivalence classes:</b> Valid E1: ${a} ≤ x ≤ ${b} (e.g. ${nom}) · Invalid E2: x &lt; ${a} (e.g. ${a-10*s}) · Invalid E3: x &gt; ${b} (e.g. ${b+10*s}) · Invalid E4: non-numeric/blank.<br><span class="saved">Single-variable BVA = 4n+1 = 5 (min, min+, nom, max−, max); robust BVA = 6n+1 = 7 (adds min−1, max+1).</span>`;}
    function cc(){const E=v('ce'),N=v('cn'),Pp=v('cp')||1,d=v('cd');
      $('#cout').innerHTML=`V(G) = E − N + 2P = ${E} − ${N} + ${2*Pp} = <b>${E-N+2*Pp}</b> &nbsp;·&nbsp; V(G) = π + 1 = ${d} + 1 = <b>${d+1}</b>${(E-N+2*Pp)!==(d+1)?' <span style="color:var(--bad)">(these should match — recount your nodes/edges)</span>':' ✓ consistent'}`;
      const code=$('#ccode').value.replace(/\/\/.*$/gm,'').replace(/"[^"]*"/g,'""');
      const m={'if':(code.match(/\bif\b/g)||[]).length,'while':(code.match(/\bwhile\b/g)||[]).length,'for':(code.match(/\bfor\b/g)||[]).length,'case':(code.match(/\bcase\b/g)||[]).length,'&&':(code.match(/&&/g)||[]).length,'||':(code.match(/\|\|/g)||[]).length,'?:':(code.match(/\?[^:]*:/g)||[]).length,'catch':(code.match(/\bcatch\b/g)||[]).length};
      const tot=Object.values(m).reduce((a,b)=>a+b,0);
      $('#ccout').innerHTML=`Decisions found: ${Object.entries(m).filter(x=>x[1]).map(x=>`${x[0]}×${x[1]}`).join(', ')||'none'} → V(G) = ${tot} + 1 = <b>${tot+1}</b> independent paths.`;}
    function met(){const p=v('mp'),a=v('ma'),d=v('md'),k=v('mk'),h=v('mh'),t=v('mt'),b=v('mb'),c=v('mc');
      $('#mout').innerHTML=`Effort/Schedule variance = (Actual − Planned)/Planned × 100 = <b>${((a-p)/p*100).toFixed(1)}%</b><br>
      Defect density = defects / KLOC = <b>${(d/k).toFixed(2)}</b> per KLOC<br>
      Defects per 100 hours of testing = defects/hours × 100 = <b>${(d/h*100).toFixed(1)}</b><br>
      Test cases executed per 100 hours = <b>${(t/h*100).toFixed(1)}</b><br>
      Defects per 100 test cases = <b>${(d/t*100).toFixed(1)}</b><br>
      Defect removal efficiency (DRE) = before / (before + after) × 100 = <b>${(b/(b+c)*100).toFixed(1)}%</b>`;}
    $$('input,textarea',$('#main')).forEach(i=>i.addEventListener('input',()=>{bva();cc();met();})); bva();cc();met();
  }

  /* ================= exam-prep pages ================= */
  const allTopics=()=>units.flatMap(u=>u.topics.map(t=>({u,t})));
  const topicById=id=>{for(const u of units){const t=u.topics.find(x=>x.id===id);if(t)return {u,t};}return null;};
  const tLink=id=>{const r=topicById(id);return r?`<a href="${topicUrl(r.u.n,r.t.id)}">${esc(r.t.title)}</a>`:esc(id);};
  const qAnchor=q=>'q'+q.no.replace(/\W/g,'');

  function analysisPage(){
    document.title='Syllabus & PYQ analysis — SVV';
    const P=EX.pattern, pyq=EX.pyq;
    const marksBy=id=>pyq.filter(q=>q.topics.includes(id));
    const unitMarks=units.map(u=>{const qs=pyq.filter(q=>q.unit===u.n);return {u,a:qs.filter(q=>q.part==='A').length,b:qs.filter(q=>q.part==='B').reduce((s,q)=>s+q.marks,0)/2,c:qs.filter(q=>q.part==='C').reduce((s,q)=>s+q.marks,0)};});
    const uncovered=allTopics().filter(({t})=>!marksBy(t.id).length);
    const totalTopics=allTopics().length, withLesson=allTopics().filter(({t})=>t.L).length, withDg=allTopics().filter(({t})=>t.dg).length;
    shell(`<div class="crumbs"><a href="index.html">Home</a> › Analysis</div>
      <h1>Syllabus &amp; PYQ analysis</h1>
      <p class="lede">21CSC404T Software Verification and Validation · 2021 regulation · 75 marks. Built from your syllabus PDF (the only source of truth for scope) and the question papers in your folder.</p>
      <div class="card"><h2>What I analysed</h2>
        <ul><li><b>Syllabus:</b> 21CSC404T_Syllabus.pdf — 5 units, ${Object.values(EX.syllabus).reduce((n,a)=>n+a.length,0)} syllabus items mapped to ${totalTopics} lessons.</li>
        ${EX.papers.map(p=>`<li><b>PYQ:</b> ${esc(p.name)} (${esc(p.file)}) — 27 questions, all tagged below.</li>`).join('')}
        <li><b>2018-regulation papers:</b> none were in the folder. ${esc(EX.droppedNote)}</li>
        <li><b>Coverage check:</b> ${withLesson}/${totalTopics} topics have a 9-part lesson, ${withDg}/${totalTopics} have a diagram.</li></ul>
        <p class="saved">With only one 2021 paper, importance is based on: marks in Nov 2025 + syllabus "Activity/practice" items (these are the Apply-level questions, 40% of the exam) + how much the material stresses the topic. Treat "Low" as "less likely", never as "skip".</p></div>

      <div class="card"><h2>75-mark paper pattern <span class="tag">from the Nov 2025 paper</span></h2>
        <table><tr><th>Part</th><th>Marks</th><th>Choice</th><th>Unit spread</th><th>How to attempt</th></tr>
        ${P.parts.map(x=>`<tr><td><b>${x.part}</b></td><td>${x.how}</td><td>${x.choice}</td><td>${x.spread}</td><td>${x.advice}</td></tr>`).join('')}</table>
        <p class="saved">${P.time} · total ${P.total}. ${P.bloom}</p>
        <h3>Marks each unit carried in Nov 2025</h3>
        <table><tr><th>Unit</th><th>Part A</th><th>Part B (answered)</th><th>Part C (on offer)</th></tr>
        ${unitMarks.map(x=>`<tr><td>Unit ${x.u.n} · ${esc(x.u.short)}</td><td>${x.a} × 1</td><td>${x.b?'8':'—'}</td><td>${x.c?x.c:'—'}</td></tr>`).join('')}</table>
        <p class="saved">Every unit gets 4 MCQs + one 8-mark either/or. Part C offered Unit 1 (defects case) and Unit 2 (CFG numerical).</p></div>

      <div class="card"><h2>Step 1 · Syllabus checklist</h2>
        ${units.map(u=>`<h3 style="color:${u.color}">Unit ${u.n}: ${esc(u.title)}</h3>
          <table><tr><th>#</th><th>Syllabus item (exact)</th><th>Lesson</th><th>Diagram</th><th>Nov 2025</th><th>Imp.</th></tr>
          ${(EX.syllabus[u.n]||[]).map((s,i)=>{const r=topicById(s[1]);const t=r&&r.t;const qs=marksBy(s[1]);
            return `<tr><td>${i+1}</td><td>${esc(s[0])}</td><td>${tLink(s[1])}${t&&t.L?' ✓':' ✗'}</td><td>${t&&t.dg?'✓':'✗'}</td><td>${qs.length?qs.map(q=>`<a href="solved.html?u=${q.unit}#${qAnchor(q)}">Q${q.no}</a>`).join(', '):'<span class="saved">not asked</span>'}</td><td>${t?impBadge(t):''}</td></tr>`;}).join('')}</table>`).join('')}</div>

      <div class="card"><h2>Step 1 · Every PYQ tagged</h2>
        <table><tr><th>Q</th><th>Part</th><th>Unit</th><th>Syllabus topic</th><th>Marks</th><th>Type</th><th>Question (short)</th></tr>
        ${pyq.map(q=>`<tr><td><a href="solved.html?u=${q.unit}#${qAnchor(q)}">${q.no}</a></td><td>${q.part}</td><td>${q.unit}</td><td>${q.topics.map(tLink).join('<br>')}</td><td>${q.marks}</td><td>${q.type}</td><td>${esc(q.q.length>110?q.q.slice(0,107)+'…':q.q)}</td></tr>`).join('')}</table></div>

      <div class="card"><h2>Step 1 · Dropped questions &amp; out-of-syllabus content</h2>
        <p><b>Dropped 2018-regulation questions:</b> ${EX.dropped.length?'':'none — no 2018 papers were supplied.'}</p>
        <p><b>Out-of-syllabus content removed from your study material:</b></p>
        <table><tr><th>Content</th><th>What I did and why</th></tr>${EX.removedContent.map(r=>`<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join('')}</table></div>

      <div class="card"><h2>Step 1 · Syllabus topics no PYQ has covered (${uncovered.length})</h2>
        <p class="saved">These were not in the Nov 2025 paper. They are still taught in full — unasked syllabus items are good candidates for the next paper.</p>
        <ul class="cols">${uncovered.map(({u,t})=>`<li>Unit ${u.n}: <a href="${topicUrl(u.n,t.id)}">${esc(t.title)}</a> ${impBadge(t)}</li>`).join('')}</ul></div>

      <div class="card"><h2>Step 1 · Importance by unit</h2>
        ${units.map(u=>`<h3 style="color:${u.color}">Unit ${u.n}: ${esc(u.short)}</h3>
          <table><tr><th>Topic</th><th>Nov 2025 questions</th><th>Marks touched*</th><th>Rating</th><th>Why</th></tr>
          ${u.topics.map(t=>{const qs=marksBy(t.id);return `<tr><td>${tLink(t.id)}</td><td>${qs.map(q=>'Q'+q.no).join(', ')||'—'}</td><td>${qs.reduce((s,q)=>s+q.marks,0)||0}</td><td>${impBadge(t)} ${IMP[t.imp]||''}</td><td>${esc(t.L?t.L.why:'')}</td></tr>`;}).join('')}</table>`).join('')}
        <p class="saved">* Sum of the marks of every question that uses this topic (an either/or 8-mark question is counted in full for each topic it uses).</p></div>

      <div class="card"><h2>Corrections &amp; notes on the material</h2>
        <table><tr><th>Where</th><th>Correction</th></tr>${EX.corrections.map(c=>`<tr><td>${esc(c[0])}</td><td>${c[1]}</td></tr>`).join('')}</table></div>
    `,{p:'analysis'});
  }

  function formulasPage(){
    document.title='Formula sheet — SVV';
    shell(`<div class="crumbs"><a href="index.html">Home</a> › Formula sheet</div>
      <h1>Formula sheet</h1>
      <p class="lede">Every formula in the syllabus, grouped by unit. Each links to the lesson where it is explained with a worked example.</p>
      <div class="actions no-print"><button class="btn" onclick="window.print()">🖨 Print / save as PDF</button><a class="btn" href="numericals.html">Numericals, step by step →</a></div>
      ${(S.formulaSheet||[]).map(g=>`<div class="card"><h2 style="color:var(--u${g.unit})">${esc(g.title)}</h2>
        <table class="ftable"><tr><th>What</th><th>Formula</th><th>Symbols / note</th></tr>
        ${g.rows.map(r=>`<tr><td>${tLink(r[3]).replace(/>[^<]*</,'>'+esc(r[0])+'<')}</td><td><span class="formula inl">${r[1]}</span></td><td>${r[2]}</td></tr>`).join('')}</table></div>`).join('')}
    `,{p:'formulas'});
  }

  function numericalsPage(){
    document.title='Numericals — SVV';
    const N=S.numericals||[];
    shell(`<div class="crumbs"><a href="index.html">Home</a> › Numericals</div>
      <h1>Numericals with step-by-step solutions</h1>
      <p class="lede">${N.length} problems from Units 2–5. Try each on paper, then reveal the steps. Every answer was recomputed by a script.</p>
      <div class="actions no-print"><button class="btn" id="showAll">Show all solutions</button><button class="btn" onclick="window.print()">🖨 Print</button><a class="btn" href="tools.html">Calculators</a></div>
      ${units.filter(u=>N.some(x=>x.unit===u.n)).map(u=>`<h2 style="color:${u.color}">Unit ${u.n}: ${esc(u.short)}</h2>
        ${N.map((x,i)=>[x,i]).filter(([x])=>x.unit===u.n).map(([x,i])=>`<div class="card num"><div class="tag">${tLink(x.topic)}</div><h3>${i+1}. ${esc(x.title)}</h3><p>${esc(x.q)}</p>
          <button class="btn small no-print" data-num="${i}">Show solution</button>
          <div class="model" id="num${i}"><ol>${x.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol><p><b>Answer: ${esc(x.ans)}</b></p></div></div>`).join('')}`).join('')}
    `,{p:'numericals'});
    $$('[data-num]').forEach(b=>b.onclick=()=>{const m=$('#num'+b.dataset.num);m.classList.toggle('show');b.textContent=m.classList.contains('show')?'Hide solution':'Show solution';});
    $('#showAll').onclick=()=>$$('.model').forEach(m=>m.classList.add('show'));
  }

  function solvedPage(){
    const all=params.get('u')==='all'||!params.get('u'); const list=all?units:[U(params.get('u'))||units[0]];
    document.title=(all?'Solved questions':`Unit ${list[0].n} solved questions`)+' — SVV';
    const mcq=(q,id)=>`<div class="qa" id="${id}"><div class="q">${q.no?`Q${q.no}. `:''}${q.q}</div><ol type="A" class="opts">${q.o.map((o,k)=>`<li class="${''}">${o}</li>`).join('')}</ol>
      <button class="btn small no-print" data-ans="${id}">Show answer</button><div class="model" id="a-${id}"><b>Answer: (${'ABCD'[q.a]}) ${q.o[q.a]}</b> — ${q.why||''}</div></div>`;
    shell(`<div class="crumbs"><a href="index.html">Home</a> › Solved questions${all?'':` › Unit ${list[0].n}`}</div>
      <h1>${all?'Solved questions — all units':`Unit ${list[0].n}: solved questions`}</h1>
      <p class="lede">Only 2021-syllabus questions. Each long answer is laid out for its marks: headings, a diagram to redraw, and a table or calculation.</p>
      <div class="actions no-print"><button class="btn" id="showAll">Show all answers</button><button class="btn" onclick="window.print()">🖨 Print / save as PDF</button>
        ${units.map(u=>`<a class="btn small ${!all&&u.n===list[0].n?'primary':''}" href="solved.html?u=${u.n}">Unit ${u.n}</a>`).join('')}<a class="btn small ${all?'primary':''}" href="solved.html?u=all">All</a></div>
      ${list.map(u=>{const P=EX.pyq.filter(q=>q.unit===u.n);const A=P.filter(q=>q.part==='A'),BC=P.filter(q=>q.part!=='A');
        return `<h2 class="unit-h" style="color:${u.color}">Unit ${u.n}: ${esc(u.title)}</h2>
        <div class="card"><h3>Nov 2025 — Part A MCQs (1 mark each)</h3>${A.map(q=>mcq(q,qAnchor(q))).join('')}</div>
        ${BC.map(q=>`<div class="card pyq" id="${qAnchor(q)}"><div class="sec-h"><h3>Nov 2025 Q${q.no}</h3><span class="tag">Part ${q.part} · ${q.marks} marks · ${esc(q.type)}</span></div>
          <p class="q">${esc(q.q)}</p><p class="saved">Topics: ${q.topics.map(tLink).join(', ')}</p>
          <button class="btn small no-print" data-ans="${qAnchor(q)}">Show model answer</button>
          <div class="model" id="a-${qAnchor(q)}">${q.dg?`<div class="pyq-dg">${q.dg()}</div>`:''}${q.ans}</div></div>`).join('')}
        <div class="card"><h3>MCQ bank — Unit ${u.n} (${u.quiz.length})</h3><p class="saved">Answer + one-line reason under each. For timed practice use the <a href="quiz.html?u=${u.n}">Unit ${u.n} quiz</a>.</p>
          ${u.quiz.map((q,i)=>mcq(q,`u${u.n}m${i}`)).join('')}</div>
        <div class="card"><h3>Predicted questions — Unit ${u.n}</h3>
          <table><tr><th>Part</th><th>Marks</th><th>Likely question</th><th>Why I expect it</th><th>Study</th></tr>
          ${(EX.predicted[u.n]||[]).map(p=>`<tr><td>${p[0]}</td><td>${p[1]}</td><td>${esc(p[2])}</td><td>${esc(p[3])}</td><td>${tLink(p[4])}</td></tr>`).join('')}</table></div>`;}).join('')}
    `,{u:all?null:list[0].n,p:'solved'});
    $$('[data-ans]').forEach(b=>b.onclick=()=>{const m=$('#a-'+b.dataset.ans);m.classList.toggle('show');b.textContent=m.classList.contains('show')?'Hide answer':(b.textContent.includes('model')?'Show model answer':'Show answer');});
    $('#showAll').onclick=()=>$$('.model').forEach(m=>m.classList.add('show'));
    if(location.hash){const el=document.getElementById(location.hash.slice(1));if(el){const m=$('#a-'+el.id);if(m)m.classList.add('show');setTimeout(()=>el.scrollIntoView(),50);}}
  }

  function progressPage(){
    document.title='Progress tracker — SVV';
    const render=()=>{
      const tot=allTopics().length, done=allTopics().filter(({u,t})=>isDone(u.n,t.id)).length;
      const hi=allTopics().filter(({t})=>t.imp==='H'), hiDone=hi.filter(({u,t})=>isDone(u.n,t.id)).length;
      shell(`<div class="crumbs"><a href="index.html">Home</a> › Progress</div>
        <h1>Progress tracker</h1>
        <p class="lede">Tick a topic when you can explain it, draw its diagram and write its exam answer without looking. Saved in this browser (localStorage).</p>
        <div class="card"><div class="stat"><div><b>${done}/${tot}</b>topics done</div><div><b>${hiDone}/${hi.length}</b>high-importance done</div><div><b>${Math.round(100*done/tot)}%</b>overall</div></div>
          <div class="bar" style="margin-top:10px"><i style="width:${Math.round(100*done/tot)}%"></i></div>
          <div class="actions no-print"><button class="btn" id="hiFirst">Show high-importance first</button><button class="btn" id="reset">Reset progress</button></div></div>
        ${units.map(u=>{const p=unitProgress(u);const ts=u.topics.slice();if(store.get('progSort',false))ts.sort((a,b)=>'HML'.indexOf(a.imp)-'HML'.indexOf(b.imp));
          return `<div class="card"><div class="sec-h"><h2 style="color:${u.color}">Unit ${u.n}: ${esc(u.short)}</h2><span class="tag">${p.d}/${p.T}</span></div>
          <div class="bar" style="--uc:${u.color}"><i style="width:${p.p}%"></i></div>
          <ul class="prog">${ts.map(t=>`<li><label><input type="checkbox" data-u="${u.n}" data-t="${t.id}" ${isDone(u.n,t.id)?'checked':''}> ${impBadge(t)} <a href="${topicUrl(u.n,t.id)}">${esc(t.title)}</a></label></li>`).join('')}</ul></div>`;}).join('')}
      `,{p:'progress'});
      $$('.prog input').forEach(c=>c.onchange=()=>{store.set(`done:${c.dataset.u}:${c.dataset.t}`,c.checked);render();});
      $('#reset').onclick=()=>{if(confirmReset()){allTopics().forEach(({u,t})=>store.del(`done:${u.n}:${t.id}`));render();}};
      $('#hiFirst').onclick=()=>{store.set('progSort',!store.get('progSort',false));render();};
      $('#hiFirst').textContent=store.get('progSort',false)?'Show in syllabus order':'Show high-importance first';
    };
    let armed=false; function confirmReset(){ if(armed) return true; armed=true; const b=$('#reset'); b.textContent='Click again to confirm reset'; setTimeout(()=>{armed=false;},4000); return false; }
    render();
  }

  ({home,unit:unitPage,topic:topicPage,flashcards:flashPage,quiz:quizPage,revision:revPage,notes:notesPage,tools:toolsPage,analysis:analysisPage,formulas:formulasPage,numericals:numericalsPage,solved:solvedPage,progress:progressPage}[page]||home)();
})();
