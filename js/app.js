/* ISM study site — single script that renders every page from window.ISM data. */
(function(){
  const S = window.ISM; const units = S.units.sort((a,b)=>a.n-b.n);
  const $ = (q,el=document)=>el.querySelector(q), $$=(q,el=document)=>[...el.querySelectorAll(q)];
  const esc = s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const params = new URLSearchParams(location.search);
  const page = document.body.dataset.page;

  /* ---------- storage (localStorage, safe) ---------- */
  const P='ism:';
  const store = {
    get(k,d){try{const v=localStorage.getItem(P+k);return v==null?d:JSON.parse(v);}catch(e){return d;}},
    set(k,v){try{localStorage.setItem(P+k,JSON.stringify(v));return true;}catch(e){return false;}},
    del(k){try{localStorage.removeItem(P+k);}catch(e){}},
    keys(){try{return Object.keys(localStorage).filter(k=>k.startsWith(P)).map(k=>k.slice(P.length));}catch(e){return [];}}
  };
  const isDone=(u,t)=>!!store.get(`done:${u}:${t}`,false);
  const ROM=['','I','II','III','IV','V'];
  const AR=(window.ISM&&window.ISM.arena)||{quotes:{},lens:{},mn:{}}; AR.quotes=AR.quotes||{}; AR.lens=AR.lens||{}; AR.mn=AR.mn||{};
  const hashStr=x=>{let h=7;for(const c of String(x))h=(h*31+c.charCodeAt(0))|0;return Math.abs(h);};
  const pickQ=(set,seed)=>{const a=AR.quotes[set]; if(!a) return null; if(!Array.isArray(a)) return a; if(!a.length) return null; return a[seed==null?Math.floor(Math.random()*a.length):hashStr(seed)%a.length];};
  const quoteHTML=(q,cls='')=>q?`<figure class="epigraph ${cls}"><blockquote>${q.q}</blockquote><figcaption>${esc(q.who)} · <cite>${esc(q.src)}</cite></figcaption></figure>`:'';
  const ceremony=(kick,title,q,big)=>{const old=document.querySelector('.ceremony'); if(old) old.remove();
    const d=document.createElement('div'); d.className='ceremony'+(big?' big':''); d.setAttribute('role','dialog'); d.setAttribute('aria-live','polite');
    d.innerHTML=`<div class="cer-in"><div class="cer-line"></div><div class="cer-kick">${kick}</div><div class="cer-title">${title}</div>${q?`<blockquote>${q.q}</blockquote><div class="cer-who">${esc(q.who)} · <cite>${esc(q.src)}</cite></div>`:''}<div class="cer-hint">Click anywhere to continue</div></div>`;
    document.body.appendChild(d); requestAnimationFrame(()=>d.classList.add('on'));
    const close=()=>{d.classList.remove('on');setTimeout(()=>d.remove(),450);document.removeEventListener('keydown',k);}; const k=e=>{if(e.key==='Escape'||e.key==='Enter')close();};
    d.onclick=close; document.addEventListener('keydown',k); setTimeout(close,big?9000:6500);};
  const lensHTML=u=>{const L=AR.lens[u.n]; if(!L) return ''; return `<div class="card lens" id="lens"><div class="kicker">The arena lens</div><h2>Sector ${ROM[u.n]}, seen from the arena</h2><p class="lede">${L.line}</p><table class="lens-t"><tr><th>Concept</th><th>In the arena</th></tr>${L.rows.map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td></tr>`).join('')}</table><p class="saved">Use the story to remember the idea, then write the proper technical terms in the exam.</p></div>`;};
  const feed=m=>{const f=store.get('feed',[]);f.unshift([Date.now(),m]);store.set('feed',f.slice(0,40));};
  const feedHTML=(n=8)=>{const f=store.get('feed',[]);const two=x=>String(x).padStart(2,'0');return `<div class="feed"><div class="feed-h"><span class="blink"></span>Activity log</div>${f.length?f.slice(0,n).map(([t,m])=>{const d=new Date(t);return `<div class="feed-row"><span class="ts">${two(d.getDate())}/${two(d.getMonth()+1)} ${two(d.getHours())}:${two(d.getMinutes())}</span>${m}</div>`;}).join(''):'<div class="feed-row"><span class="ts">--:--</span>No entries yet. Clear a topic or finish a quiz and it will be recorded here.</div>'}</div>`;};
  const unitProgress=u=>{const T=u.topics.length,d=u.topics.filter(t=>isDone(u.n,t.id)).length;return {d,T,p:Math.round(100*d/T)};};

  /* ---------- theme ---------- */
  document.documentElement.dataset.theme=store.get('theme','dark');
  function toggleTheme(){
    const cur=document.documentElement.dataset.theme||'dark';
    const nx=cur==='dark'?'light':'dark'; document.documentElement.dataset.theme=nx; store.set('theme',nx);
  }

  const U = n=>units.find(u=>u.n==n);
  const IMP={H:'High',M:'Medium',L:'Low'};
  const impBadge=t=>t.imp?`<span class="imp imp-${t.imp}" title="${IMP[t.imp]} importance">${t.imp}</span>`:'';
  const EX=S.exam||{pyq:[],syllabus:{},predicted:{},papers:[]};
  const paper=id=>(EX.papers||[]).find(p=>p.id===id)||{name:id};
  const pyqFor=id=>EX.pyq.filter(q=>q.topics.includes(id));
  const topicUrl=(u,t)=>`topic.html?u=${u}&t=${t}`;
  const qAnchor=q=>q.p+'-'+String(q.no).replace(/\W/g,'');
  const allTopics=()=>units.flatMap(u=>u.topics.map(t=>({u,t})));
  const topicById=id=>{for(const u of units){const t=u.topics.find(x=>x.id===id);if(t)return {u,t};}return null;};
  const tLink=id=>{const r=topicById(id);return r?`<a href="${topicUrl(r.u.n,r.t.id)}">${esc(r.t.title)}</a>`:esc(id);};
  const groupOf=(u,id)=>((u.big&&u.big.groups)||[]).findIndex(g=>g.topics.includes(id));

  /* ---------- shell ---------- */
  function shell(content, cur={}){
    const nav=units.map(u=>{
      const open=cur.u==u.n?'open':'';
      return `<details ${open}><summary><span class="dot" style="background:${u.color}"></span><span class="sec-no">${ROM[u.n]}</span>${esc(u.short)}</summary><ul>
        <li><a href="unit.html?u=${u.n}" class="${cur.u==u.n&&!cur.t&&cur.p==='unit'?'cur':''}"><span class="tick">·</span>Sector briefing (big picture)</a></li>
        ${u.topics.map((t,i)=>`<li><a href="${topicUrl(u.n,t.id)}" class="${cur.u==u.n&&cur.t===t.id?'cur':''}"><span class="tick">${isDone(u.n,t.id)?'✓':''}</span><span class="tt">${i+1}. ${esc(t.title)}</span>${impBadge(t)}</a></li>`).join('')}
        <li><a href="solved.html?u=${u.n}" class="${cur.u==u.n&&cur.p==='solved'?'cur':''}"><span class="tick">·</span>Solved questions · Sector ${ROM[u.n]}</a></li>
        <li><a href="flashcards.html?u=${u.n}" class="${cur.u==u.n&&cur.p==='fc'?'cur':''}"><span class="tick">·</span>Flashcards</a></li>
        <li><a href="quiz.html?u=${u.n}" class="${cur.u==u.n&&cur.p==='quiz'?'cur':''}"><span class="tick">·</span>Quiz</a></li>
        <li><a href="revision.html?u=${u.n}" class="${cur.u==u.n&&cur.p==='rev'?'cur':''}"><span class="tick">·</span>Last-minute revision</a></li>
      </ul></details>`;}).join('');
    document.body.innerHTML = `
    <header class="top">
      <button class="btn small menu-btn" id="menuBtn" aria-label="Menu">☰</button>
      <a class="brand" href="index.html"><span class="logo" aria-hidden="true"></span><b>ISM</b> <span>Sector Archive</span></a>
      <div class="search"><input id="q" type="search" placeholder="Search topics… (press /)" autocomplete="off"><div class="results" id="res"></div></div>
      <button class="btn small" id="themeBtn" title="Switch between Arena (dark) and Capitol (light)" aria-label="Toggle dark or light theme"><span class="th-l">Arena / Capitol</span></button>
    </header>
    <div class="wrap">
      <nav class="side" id="side">
        <a class="nav-home" href="index.html">Overview</a>
        ${nav}
        <div class="sub">Exam prep</div>
        <a class="nav-home ${cur.p==='analysis'?'cur':''}" href="analysis.html">Syllabus &amp; PYQ analysis</a>
        <a class="nav-home ${cur.p==='solved'&&!cur.u?'cur':''}" href="solved.html?u=all">Solved questions (all units)</a>
        <a class="nav-home ${cur.p==='formulas'?'cur':''}" href="formulas.html">Formula sheet</a>
        <a class="nav-home ${cur.p==='numericals'?'cur':''}" href="numericals.html">Numericals, step by step</a>
        <a class="nav-home ${cur.p==='progress'?'cur':''}" href="progress.html">Readiness (progress)</a>
        <div class="sub">Practice</div>
        <a class="nav-home" href="quiz.html?u=all">Mixed mock quiz</a>
        <a class="nav-home" href="revision.html?u=all">Full cheat sheet</a>
        <a class="nav-home ${cur.p==='tools'?'cur':''}" href="tools.html">Calculators</a>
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
    units.forEach(u=>{
      u.topics.forEach(t=>{const L=t.L||{};tmp.innerHTML=(t.body||'')+' '+[L.simple,L.analogy,(L.keys||[]).join(' '),L.mn,L.two,(L.long||[]).map(x=>x.join(' ')).join(' '),(L.formula||[]).map(f=>f.f+' '+(f.ex||'')).join(' '),(L.mistakes||[]).map(m=>m.join(' ')).join(' '),(t.qs||[]).map(q=>q.q).join(' ')].join(' ');
        IDX.push({u:u.n,t:t.id,title:t.title,sum:t.sum,text:(t.title+' '+t.sum+' '+tmp.textContent).toLowerCase()});});
      if(u.big){tmp.innerHTML=u.big.groups.map(g=>g.name+' '+g.idea).join(' ')+' '+u.big.overlaps.map(o=>o.note).join(' ');
        IDX.push({url:`unit.html?u=${u.n}#big`,title:`Unit ${u.n} big picture`,sum:'core ideas and where topics overlap',text:('big picture overlap core ideas '+tmp.textContent).toLowerCase()});}
    });
    [['analysis.html','Syllabus & PYQ analysis','paper pattern, PYQ tagging, importance tables, dropped and uncovered topics'],['formulas.html','Formula sheet','all formulas availability MTBF MTTR nines disk service time IOPS RAID capacity write penalty'],['numericals.html','Numericals step by step','worked numerical problems calculation availability raid disk backup restore'],['solved.html?u=all','Solved questions','model answers previous year questions MCQ predicted'],['progress.html','Progress tracker','mark done topics'],['tools.html','Calculators','availability MTBF MTTR nines disk IOPS RAID calculator']].forEach(([url,title,txt])=>IDX.push({url,title,sum:txt,text:(title+' '+txt).toLowerCase()}));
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
    const qs=units.reduce((n,u)=>n+u.topics.reduce((m,t)=>m+(t.qs||[]).length,0),0)+EX.pyq.filter(q=>q.part!=='A').length;
    shell(`
      <div class="hero arena-hero"><i class="hud tl"></i><i class="hud tr"></i><i class="hud bl"></i><i class="hud br"></i>
        <div class="kicker">Sector briefing · 21CSE359T · 2021 regulation · 75 marks</div>
        <h1>Information Storage and Management</h1>
        ${quoteHTML(pickQ('home'),'hero-q')}
        <p class="lede">Five sectors, fifty-two topics, one paper. Every syllabus topic is taught in 9 steps, in easy English: meaning, an analogy (many from Android apps, and an arena lens for each unit), a Hunger Games mnemonic, a diagram to practise, key points, formulas with worked numericals, a mnemonic, the exam answer, common mistakes and a self-check. Each unit starts with a <b>big picture</b> that groups the overlapping topics into a few core ideas.</p>
        <div class="stat"><div><b>${done}/${tot}</b>topics cleared</div><div><b>${qs}</b>exam questions</div><div><b>${fcs}</b>flashcards</div><div><b>${qz}</b>quiz MCQs</div></div>
        <div class="bar seg" style="margin-top:12px;--uc:var(--accent)"><i style="width:${Math.round(100*done/tot)}%"></i></div><div class="saved mono">Readiness ${Math.round(100*done/tot)}% · ${tot-done} topics remaining</div>
      </div>
      ${feedHTML(6)}
      <div class="card exam-strip"><h2>Exam prep</h2>
        <p class="saved">End-sem: 75 marks, 3 hours. Part A 20 × 1 MCQ (OMR, first 40 min) · Part B 5 × 8 (one either/or per unit) · Part C 1 × 15 (choose 1 of 2). Same pattern in all five 21CSE359T papers in your folder (Nov 2024 → May 2026).</p>
        <div class="actions"><a class="btn primary" href="analysis.html">Syllabus &amp; PYQ analysis</a><a class="btn" href="solved.html?u=all">Solved questions</a><a class="btn" href="formulas.html">Formula sheet</a><a class="btn" href="numericals.html">Numericals</a><a class="btn" href="progress.html">Progress tracker</a></div>
        <p class="saved">Topic badges: <span class="imp imp-H">H</span> high · <span class="imp imp-M">M</span> medium · <span class="imp imp-L">L</span> low importance.</p></div>
      <div class="card newbox"><div class="newtag">Priority targets · most repeated</div><h2 style="margin-top:4px">If you only have one evening</h2><ul>${(EX.mustDo||[]).map(m=>`<li>${m[0]} — ${tLink(m[1])} <span class="saved">${esc(m[2])}</span></li>`).join('')}</ul></div>
      <h2>Sectors <span class="saved">(units)</span></h2>
      <div class="grid">${units.map(u=>{const p=unitProgress(u);return `<a class="ucard" style="--uc:${u.color}" href="unit.html?u=${u.n}">
        <div class="tag">Sector ${ROM[u.n]} · Unit ${u.n} · ${u.topics.length} topics</div><h3>${esc(u.title)}</h3><p>${esc(u.blurb)}</p>
        <div class="bar"><i style="width:${p.p}%"></i></div><small class="mono" style="color:var(--muted)">${p.d}/${p.T} cleared</small></a>`;}).join('')}</div>
      <div class="card">
        <h2>How to use this</h2>
        <ol>
          <li><b>See the big picture first:</b> open a unit. Its first card groups the syllabus topics into 3 or 4 core ideas and lists exactly where they overlap, so you don't learn the same thing twice.</li>
          <li><b>Learn:</b> open a topic and go through its 9-part lesson. Start with the <span class="imp imp-H">H</span> topics.</li>
          <li><b>Draw:</b> under each diagram press <i>Draw from memory</i>. The reference hides; sketch it on the pad, then reveal and compare.</li>
          <li><b>Write:</b> try each question in the box <i>before</i> revealing the model answer, then rate yourself.</li>
          <li><b>Recall:</b> run the flashcards and the quiz (it uses the real Part A MCQs from your papers).</li>
          <li><b>Night before:</b> read the revision sheets and the <a href="revision.html?u=all">full cheat sheet</a>.</li>
        </ol>
        <p class="saved">The syllabus weights the final exam at 20% Remember, 40% Understand and 40% Apply. "Apply" here means scenario questions (hospital data centre, college NAS, e-commerce cloud) and numericals (availability, MTBF/MTTR, RAID, disk service time, backup restore). Practise those by hand; check with the <a href="tools.html">calculators</a>.</p>
      </div>
      <div class="actions"><a class="btn primary" href="quiz.html?u=all">Take a mixed mock quiz</a><a class="btn" href="notes.html">View / back up my notes</a></div>
    `);
  }

  function bigHTML(u){
    const B=u.big; if(!B) return '';
    return `<div class="card big" id="big"><h2>Big picture: ${u.topics.length} syllabus topics → ${B.groups.length} core ideas</h2>
      <p>${B.line}</p>
      <div class="biggrid">${B.groups.map((g,i)=>`<div class="bigg" style="--uc:${u.color}"><div class="tag">Core idea ${i+1}</div><h3>${esc(g.name)}</h3><p>${g.idea}</p>
        <ul>${g.topics.map(id=>`<li>${tLink(id)} ${impBadge((topicById(id)||{t:{}}).t)}</li>`).join('')}</ul></div>`).join('')}</div>
      <h3>Where topics overlap (and how to keep them apart)</h3>
      <table><tr><th>These topics…</th><th>…overlap like this</th></tr>${B.overlaps.map(o=>`<tr><td>${o.ids.map(tLink).join(' + ')}</td><td>${o.note}</td></tr>`).join('')}</table></div>`;
  }

  function unitPage(){
    const u=U(params.get('u'))||units[0]; const p=unitProgress(u);
    document.title=`Unit ${u.n} · ${u.short} — ISM`;
    shell(`
      <div class="crumbs"><a href="index.html">Overview</a> › Sector ${ROM[u.n]}</div>
      <div class="kicker">Sector ${ROM[u.n]} · Unit ${u.n}</div><h1>${esc(u.title)}</h1>
      <p class="lede">${esc(u.blurb)}</p>
      ${quoteHTML(pickQ('start','unit'+u.n))}
      <div class="actions"><a class="btn primary" href="${topicUrl(u.n,u.topics[0].id)}">Begin with topic 1</a><a class="btn" href="#lens">Arena lens</a><a class="btn" href="solved.html?u=${u.n}">Solved questions</a><a class="btn" href="flashcards.html?u=${u.n}">Flashcards (${u.flashcards.length})</a><a class="btn" href="quiz.html?u=${u.n}">Quiz (${u.quiz.length})</a><a class="btn" href="revision.html?u=${u.n}">Revision sheet</a></div>
      <div class="bar" style="--uc:${u.color}"><i style="width:${p.p}%"></i></div><small style="color:var(--muted)">${p.d} of ${p.T} topics cleared</small>
      ${lensHTML(u)}
      ${bigHTML(u)}
      ${u.map?`<div class="card"><h2>Sector map</h2>${u.map}</div>`:''}
      <div class="card"><h2>Topics</h2><ul class="tlist">${u.topics.map((t,i)=>`<li><a href="${topicUrl(u.n,t.id)}"><span class="n">${u.n}.${i+1}</span><span>${esc(t.title)} ${impBadge(t)}<small>${esc(t.sum)}</small></span><span class="tick">${isDone(u.n,t.id)?'<span class="mini-stamp">Cleared</span>':''}</span></a></li>`).join('')}</ul></div>
    `,{u:u.n,p:'unit'});
    if(location.hash==='#big'){const el=$('#big');if(el)setTimeout(()=>el.scrollIntoView(),30);}
  }

  /* The 9-part lesson. */
  function lessonHTML(u,t,dgs){
    const L=t.L; if(!L) return '';
    const sec=(n,id,title,html,cls='')=>`<section class="ls card ${cls}" id="ls-${id}"><h2 class="ls-h"><span class="ln">${n}</span>${title}</h2>${html}</section>`;
    const formulas=(L.formula&&L.formula.length)?L.formula.map(f=>`<div class="fbox"><div class="formula">${f.f}</div>
        ${f.sym&&f.sym.length?`<table class="sym"><tr><th>Symbol</th><th>Meaning</th></tr>${f.sym.map(s=>`<tr><td><b>${s[0]}</b></td><td>${s[1]}</td></tr>`).join('')}</table>`:''}
        ${f.ex?`<div class="worked"><b>Worked example:</b> ${f.ex}</div>`:''}</div>`).join('')
      :`<p class="saved">No formula in this topic — it is a theory topic. Marks come from definitions, a labelled diagram, a table and an example. All formulas are on the <a href="formulas.html">formula sheet</a>.</p>`;
    return `
      <nav class="ls-nav no-print">${['Meaning','Analogy','Diagram','Key points','Formulas','Mnemonic','Exam answer','Mistakes','Self-check'].map((x,i)=>`<a href="#ls-${i+1}">${i+1}. ${x}</a>`).join('')}</nav>
      ${sec(1,1,'Simple meaning',`<p class="simple">${L.simple}</p>${L.terms&&L.terms.length?`<div class="terms"><div class="tag">New words, defined</div><dl>${L.terms.map(x=>`<dt>${x[0]}</dt><dd>${x[1]}</dd>`).join('')}</dl></div>`:''}`)}
      ${sec(2,2,'Real-life analogy',`<div class="analogy">${L.analogy}</div>`)}
      ${sec(3,3,'Diagram <span class="tag">redraw this in the exam</span>',dgs.length?`<div id="dgRef">${dgs.map(d=>d.svg+(d.cap?`<div class="dg-cap">${d.cap}</div>`:'')).join('<hr class="dg-sep">')}</div>
        <div class="actions no-print"><button class="btn" id="drawBtn">✎ Draw from memory</button><button class="btn hide" id="revealBtn">Show reference</button></div>
        <div id="padBox" class="hide"></div>`:'<p class="saved">No diagram.</p>')}
      ${sec(4,4,'Key points',`<ol class="keys">${L.keys.map(k=>`<li>${k}</li>`).join('')}</ol>${L.more?`<div class="more">${L.more}</div>`:''}`)}
      ${sec(5,5,'Formulas &amp; worked numerical',formulas)}
      ${sec(6,6,'Mnemonic',`<div class="mn-hook">${L.mn}</div>${AR.mn[t.id]?`<div class="mn-arena"><div class="tag">Arena version</div><div class="mn-ar">${AR.mn[t.id]}</div></div>`:''}`,'mnemo')}
      ${sec(7,7,'How to write this in the exam',`<div class="exam-two"><div class="tag">2-mark answer</div><p>${L.two}</p></div>
        <div class="exam-long"><div class="tag">Long answer (8 / 15 marks) — use these headings</div><ol>${L.long.map(h=>`<li><b>${h[0]}</b> — ${h[1]}</li>`).join('')}</ol>
        <p class="saved">8 marks ≈ 1½–2 pages: headings + one diagram + one table or example. 15 marks ≈ 3–4 pages: add a scenario application and a conclusion.</p></div>`)}
      ${sec(8,8,'Common mistakes &amp; confusions',`${quoteHTML(pickQ('mistakes'),'small')}<ul class="mistakes">${L.mistakes.map(m=>`<li><b>${m[0]}</b> — ${m[1]}</li>`).join('')}</ul>`)}
      ${sec(9,9,'Quick self-check',quoteHTML(pickQ('check'),'small')+L.check.map((c,i)=>`<div class="chk"><div class="q">Q${i+1}. ${c[0]}</div><button class="btn small no-print" data-chk="${i}">Show answer</button><div class="model" id="chk${i}">${c[1]}</div></div>`).join(''))}`;
  }

  function topicPage(){
    const u=U(params.get('u'))||units[0]; let idx=u.topics.findIndex(t=>t.id===params.get('t')); if(idx<0) idx=0;
    const t=u.topics[idx], key=`${u.n}:${t.id}`;
    document.title=`${t.title} — ISM Unit ${u.n}`;
    const prev=idx>0?u.topics[idx-1]:null, next=idx<u.topics.length-1?u.topics[idx+1]:null;
    const dgs=(t.dg?(Array.isArray(t.dg)?t.dg:[t.dg]):[]).map(d=>typeof d==='string'?{svg:d}:d);
    const asked=pyqFor(t.id).filter(q=>q.part!=='A'), askedA=pyqFor(t.id).filter(q=>q.part==='A');
    const gi=groupOf(u,t.id), G=gi>=0?u.big.groups[gi]:null;
    const ov=((u.big&&u.big.overlaps)||[]).filter(o=>o.ids.includes(t.id));
    shell(`
      <div class="crumbs"><a href="index.html">Overview</a> › <a href="unit.html?u=${u.n}">Sector ${ROM[u.n]}</a> › Topic ${idx+1}</div>
      <div class="kicker">Sector ${ROM[u.n]} · Topic ${u.n}.${idx+1}</div><div class="title-row"><h1>${esc(t.title)}</h1><div class="stamp ${isDone(u.n,t.id)?'on':''}" id="stamp" aria-hidden="true">Cleared</div></div>
      <p class="lede">${esc(t.sum)}</p>
      ${quoteHTML(pickQ('start',t.id))}
      ${t.syl?`<p class="saved">Syllabus wording: <i>${esc(t.syl)}</i></p>`:''}
      ${t.imp?`<div class="impline imp-bg-${t.imp}"><span class="imp imp-${t.imp}">${t.imp}</span> <b>Threat level: ${IMP[t.imp]}.</b> ${esc(t.why||'')}
        ${asked.length?`<br><span class="saved">Asked (Part B/C): ${asked.map(q=>`<a href="solved.html?u=${q.unit}#${qAnchor(q)}">${esc(paper(q.p).name)} Q${q.no}</a> (${q.marks}m)`).join(', ')}</span>`:'<br><span class="saved">Not asked as a long question in the 2021 papers yet — still in the syllabus, so learn it.</span>'}
        ${askedA.length?`<br><span class="saved">Also ${askedA.length} MCQ${askedA.length>1?'s':''} in Part A.</span>`:''}</div>`:''}
      ${G?`<div class="card bigchip"><b>Big picture:</b> this topic is part of <a href="unit.html?u=${u.n}#big">core idea ${gi+1} — ${esc(G.name)}</a>.
        ${ov.length?`<ul>${ov.map(o=>`<li><b>Overlaps with ${o.ids.filter(x=>x!==t.id).map(tLink).join(', ')}:</b> ${o.note}</li>`).join('')}</ul>`:''}</div>`:''}
      <div class="done-row no-print"><button class="btn ${isDone(u.n,t.id)?'ok':''}" id="doneBtn">${isDone(u.n,t.id)?'✓ Cleared':'Mark as cleared'}</button>
        <a class="btn small" href="#ls-3">Diagram</a><a class="btn small" href="#ls-7">Exam answer</a>${t.body?'<a class="btn small" href="#notesFull">Detailed notes</a>':''}<a class="btn small" href="#questions">Practice questions</a></div>
      ${lessonHTML(u,t,dgs)}
      ${t.body?`<details class="card full-notes" id="notesFull" open><summary><h2>Detailed notes</h2><span class="saved no-print">(click to fold)</span></summary><div class="body">${t.body}</div></details>`:''}
      ${t.qs&&t.qs.length?`<div class="card" id="questions"><div class="sec-h"><h2>Practice exam questions</h2><span class="tag">write first, then reveal</span></div>
        ${t.qs.map((q,i)=>`<div class="qa"><div class="q">Q${i+1}. ${q.q}<span class="marks">${esc(q.m||'')}</span></div>
          <textarea class="no-print" data-k="ans:${key}:${i}" placeholder="Write your answer here (saved automatically)…"></textarea>
          <div class="actions no-print"><button class="btn small" data-reveal="${i}">Reveal model answer</button>
          <span class="rate" data-rk="rate:${key}:${i}"><button class="btn small" data-v="1">Weak</button><button class="btn small" data-v="2">OK</button><button class="btn small" data-v="3">Nailed it</button></span></div>
          <div class="model" id="m${i}">${q.a}</div></div>`).join('')}</div>`:''}
      <div class="card no-print" id="notes"><div class="sec-h"><h2>My notes</h2><span class="saved" id="noteSaved"></span></div>
        <textarea data-k="note:${key}" style="min-height:160px" placeholder="Your own summary, doubts, extra points from class…"></textarea></div>
      <div class="pn no-print">${prev?`<a class="btn" href="${topicUrl(u.n,prev.id)}">← ${esc(prev.title)}</a>`:`<a class="btn" href="unit.html?u=${u.n}">← Sector ${ROM[u.n]} briefing</a>`}
        ${next?`<a class="btn next" href="${topicUrl(u.n,next.id)}">${esc(next.title)} →</a>`:`<a class="btn next" href="solved.html?u=${u.n}">Unit ${u.n} solved questions →</a>`}</div>
    `,{u:u.n,t:t.id,p:'topic'});
    $('#doneBtn').onclick=e=>{const v=!isDone(u.n,t.id);store.set(`done:${u.n}:${t.id}`,v);
      e.target.textContent=v?'✓ Cleared':'Mark as cleared';e.target.classList.toggle('ok',v);$('#stamp').classList.toggle('on',v);if(v){feed(`Cleared · ${esc(t.title)} <span class="saved">(Sector ${ROM[u.n]})</span>`);const pr=unitProgress(u);if(pr.d===pr.T){feed(`Sector ${ROM[u.n]} cleared · all ${pr.T} topics`);ceremony(`Sector ${ROM[u.n]} cleared · all ${pr.T} topics`,esc(u.title),pickQ('unit'),true);}else ceremony(`Topic cleared · Sector ${ROM[u.n]} · ${pr.d} of ${pr.T}`,esc(t.title),pickQ('cleared'));}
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
    $('[data-tool=png]',box).onclick=()=>{const a=document.createElement('a');a.download=`ism-${key.replace(':','-')}-drawing.png`;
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
    const u=U(params.get('u'))||units[0]; document.title=`Unit ${u.n} flashcards — ISM`;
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
    document.title=(all?'Mixed mock quiz':`Unit ${u.n} quiz`)+' — ISM';
    shell(`<div class="crumbs"><a href="index.html">Home</a> › ${all?'Mixed quiz':`<a href="unit.html?u=${u.n}">Unit ${u.n}</a> › Quiz`}</div>
      <h1>${all?'Mixed mock quiz (30 random MCQs from all units)':`Unit ${u.n} quiz`}</h1>
      <p class="lede">One question at a time with an explanation after each answer. Best score: <b id="best">${store.get(bestKey,null)!=null?store.get(bestKey)+'%':'—'}</b></p>
      ${quoteHTML(pickQ('quizStart'))}
      <div class="card" id="qbox"></div>`,{u:u&&u.n,p:'quiz'});
    let qs=shuffle(pool).slice(0,N), i=0, score=0, wrong=[];
    function render(){
      const box=$('#qbox');
      if(i>=qs.length){const pct=Math.round(100*score/qs.length); const b=store.get(bestKey,null); if(b==null||pct>b) store.set(bestKey,pct); feed(`Quiz · ${all?'mixed':'Sector '+ROM[u.n]} · ${score}/${qs.length} (${pct}%)`);
        box.innerHTML=`<div class="center"><div class="score">${score}/${qs.length}</div><p>${pct}% ${pct>=80?'— excellent!':pct>=60?'— good, review the misses below.':'— revisit the topics below, then retry.'}</p>${quoteHTML(pickQ(pct>=70?'quizHigh':'quizLow'),'center-q')}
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
    document.title=(all?'Full cheat sheet':`Unit ${list[0].n} revision`)+' — ISM';
    shell(`<div class="crumbs"><a href="index.html">Home</a> › ${all?'Full cheat sheet':`<a href="unit.html?u=${list[0].n}">Unit ${list[0].n}</a> › Revision`}</div>
      <h1>${all?'Full cheat sheet — all units':`Unit ${list[0].n}: last-minute revision`}</h1>
      <div class="actions no-print"><button class="btn" onclick="window.print()">🖨 Print / save as PDF</button></div>
      ${list.map(u=>`<div class="card rev">${all?`<h2 style="color:${u.color}">Unit ${u.n}: ${esc(u.title)}</h2>`:''}
        ${u.big?`<h3>Big picture</h3><ul>${u.big.groups.map((g,i)=>`<li><b>${i+1}. ${esc(g.name)}</b> — ${g.idea}</li>`).join('')}</ul>`:''}
        ${u.revision||''}
        <h3>Every topic in one line + its mnemonic</h3>
        <table><tr><th>Topic</th><th>2-mark answer</th><th>Mnemonic</th></tr>${u.topics.map(t=>`<tr><td>${impBadge(t)} <a href="${topicUrl(u.n,t.id)}">${esc(t.title)}</a></td><td>${t.L?t.L.two:''}</td><td>${t.L?t.L.mn:''}${AR.mn[t.id]?`<div class="mn-ar small"><b>Arena:</b> ${AR.mn[t.id]}</div>`:''}</td></tr>`).join('')}</table></div>`).join('')}
    `,{u:all?null:list[0].n,p:'rev'});
  }

  /* ---------- notes ---------- */
  function notesPage(){
    document.title='My notes — ISM';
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
    $('#exp').onclick=()=>{const o={};store.keys().forEach(k=>o[k]=store.get(k));dl('ism-study-backup.json',JSON.stringify(o,null,1),'application/json');};
    $('#txt').onclick=()=>dl('ism-my-notes.txt',items.map(it=>`=== Unit ${it.u} · ${it.title} · ${it.what} ===\n${it.q?it.q.replace(/<[^>]+>/g,'')+'\n':''}${store.get(it.k,'')}\n`).join('\n'),'text/plain');
    $('#imp').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const o=JSON.parse(r.result);let n=0;Object.keys(o).forEach(k=>{store.set(k,o[k]);n++;});$('#impMsg').textContent=`Restored ${n} items. Reloading…`;setTimeout(()=>location.reload(),800);}catch(err){$('#impMsg').textContent='That file is not a valid backup.';}};r.readAsText(f);};
  }

  /* ---------- tools ---------- */
  function toolsPage(){
    document.title='Calculators — ISM';
    shell(`<div class="crumbs"><a href="index.html">Home</a> › Calculators</div><h1>Exam calculators</h1>
      <p class="lede">Do the working by hand first (that's what earns marks), then check it here.</p>
      <div class="card tool"><h2>Information availability from a failure log (Unit 3)</h2>
        <div class="inline"><div><label>Hours the system must run (e.g. Mon–Fri × 24 = 120)</label><input id="ah" type="number" value="120"></div></div>
        <label>Each failure's downtime in hours, separated by commas (e.g. Mon 4–7 a.m. = 3)</label><input id="af" type="text" value="3,2,4,3">
        <div class="out" id="aout"></div></div>
      <div class="card tool"><h2>MTBF / MTTR → availability and yearly downtime</h2>
        <div class="inline"><div><label>MTBF (hours)</label><input id="bm" type="number" value="100000"></div><div><label>MTTR (hours)</label><input id="br" type="number" value="0.5"></div></div>
        <div class="out" id="bout"></div></div>
      <div class="card tool"><h2>"Nines" → allowed downtime</h2>
        <div class="inline"><div><label>Availability %</label><input id="nn" type="number" value="99.99" step="0.001"></div></div>
        <div class="out" id="nout"></div></div>
      <div class="card tool"><h2>Disk service time and IOPS (Unit 1)</h2>
        <div class="inline"><div><label>Avg seek time (ms)</label><input id="ds" type="number" value="5"></div><div><label>Spindle speed (RPM)</label><input id="dr" type="number" value="7200"></div><div><label>I/O size (KB)</label><input id="di" type="number" value="64"></div><div><label>Transfer rate (MB/s)</label><input id="dt" type="number" value="40"></div><div><label>Utilisation U (%)</label><input id="du" type="number" value="70"></div></div>
        <div class="out" id="dout"></div></div>
      <div class="card tool"><h2>RAID capacity and write penalty (Unit 1)</h2>
        <div class="inline"><div><label>Disks n</label><input id="rn" type="number" value="6"></div><div><label>Disk size (TB)</label><input id="rc" type="number" value="1"></div><div><label>Host IOPS</label><input id="ri" type="number" value="5200"></div><div><label>Read %</label><input id="rp" type="number" value="60"></div><div><label>IOPS per disk (at 70% util.)</label><input id="rd" type="number" value="180"></div></div>
        <div class="out" id="rout"></div></div>`,{p:'tools'});
    const v=id=>parseFloat($('#'+id).value), r2=x=>+x.toFixed(4);
    function avail(){const H=v('ah');const f=$('#af').value.split(/[,\s]+/).map(Number).filter(x=>!isNaN(x)&&x>0);
      if(!H||!f.length){$('#aout').textContent='Enter total hours and at least one failure.';return;}
      const down=f.reduce((a,b)=>a+b,0), up=H-down, n=f.length, mtbf=up/n, mttr=down/n;
      $('#aout').innerHTML=`Failures = ${n} · total downtime = ${r2(down)} h · uptime = ${H} − ${r2(down)} = ${r2(up)} h<br>
        MTBF = uptime ÷ failures = ${r2(up)} ÷ ${n} = <b>${r2(mtbf)} h</b><br>MTTR = downtime ÷ failures = ${r2(down)} ÷ ${n} = <b>${r2(mttr)} h</b><br>
        IA = MTBF ÷ (MTBF + MTTR) = ${r2(mtbf)} ÷ ${r2(mtbf+mttr)} = <b>${(100*mtbf/(mtbf+mttr)).toFixed(2)}%</b> (same as uptime ÷ total = ${r2(up)} ÷ ${H})`;}
    function mt(){const m=v('bm'),r=v('br');const A=m/(m+r);const fy=8760/m;
      $('#bout').innerHTML=`IA = ${m} ÷ (${m} + ${r}) = <b>${(100*A).toFixed(5)}%</b><br>Failures per year ≈ 8760 ÷ MTBF = ${fy.toFixed(4)} · yearly downtime ≈ failures × MTTR = <b>${(fy*r*60).toFixed(2)} minutes</b>`;}
    function nines(){const a=v('nn')/100;const h=(1-a)*8760;
      $('#nout').innerHTML=`Downtime per year = (1 − ${a}) × 8760 h = <b>${h.toFixed(3)} h</b> = ${(h*60).toFixed(2)} min · per week = ${((1-a)*168*60).toFixed(2)} min`;}
    function disk(){const s=v('ds'),rpm=v('dr'),io=v('di'),tr=v('dt'),U=v('du')/100;
      const rl=0.5*60000/rpm, x=io/(tr*1024)*1000, ts=s+rl+x, iops=1000/ts;
      $('#dout').innerHTML=`Rotational latency = ½ × (60 000 ÷ ${rpm}) = <b>${rl.toFixed(2)} ms</b><br>Transfer time = ${io} KB ÷ ${tr} MB/s = <b>${x.toFixed(2)} ms</b><br>
        Service time Ts = ${s} + ${rl.toFixed(2)} + ${x.toFixed(2)} = <b>${ts.toFixed(2)} ms</b><br>Max IOPS = 1 ÷ Ts = <b>${iops.toFixed(1)}</b> · at ${Math.round(U*100)}% utilisation ≈ <b>${(iops*U).toFixed(1)} IOPS</b><br>
        Response time R = Ts ÷ (1 − U) = <b>${(ts/(1-U)).toFixed(2)} ms</b>`;}
    function raid(){const n=v('rn'),c=v('rc'),I=v('ri'),p=v('rp')/100,d=v('rd');const R=I*p,W=I*(1-p);
      const row=(name,cap,pen,ok)=>`<tr><td>${name}</td><td>${ok?cap.toFixed(2)+' TB ('+Math.round(100*cap/(n*c))+'%)':'needs '+ok}</td><td>${pen}</td><td>${R.toFixed(0)} + ${pen}×${W.toFixed(0)} = <b>${(R+pen*W).toFixed(0)}</b></td><td>${Math.ceil((R+pen*W)/d)}</td></tr>`;
      $('#rout').innerHTML=`<table><tr><th>Level</th><th>Usable capacity</th><th>Write penalty</th><th>Disk IOPS = reads + penalty × writes</th><th>Disks for performance</th></tr>
        ${row('RAID 0',n*c,1,n>=2?1:'≥2 disks')}${row('RAID 1 / 1+0',n*c/2,2,n%2===0&&n>=2?1:0)}${row('RAID 5',(n-1)*c,4,n>=3?1:0)}${row('RAID 6',(n-2)*c,6,n>=4?1:0)}</table>
        <span class="saved">RAID 1/1+0 needs an even number of disks (round the disk count up to even). RAID 5 needs ≥3 disks, RAID 6 ≥4.</span>`;}
    $$('input',$('#main')).forEach(i=>i.addEventListener('input',()=>{avail();mt();nines();disk();raid();})); avail();mt();nines();disk();raid();
  }

  /* ================= exam-prep pages ================= */
  function analysisPage(){
    document.title='Syllabus & PYQ analysis — ISM';
    const Pt=EX.pattern, pyq=EX.pyq;
    const marksBy=id=>pyq.filter(q=>q.topics.includes(id));
    const longBy=id=>marksBy(id).filter(q=>q.part!=='A');
    const uncovered=allTopics().filter(({t})=>!longBy(t.id).length);
    const totalTopics=allTopics().length, withLesson=allTopics().filter(({t})=>t.L).length, withDg=allTopics().filter(({t})=>t.dg).length;
    const papers21=EX.papers.filter(p=>p.reg===21), papers18=EX.papers.filter(p=>p.reg===18);
    shell(`<div class="crumbs"><a href="index.html">Home</a> › Analysis</div>
      <h1>Syllabus &amp; PYQ analysis</h1>
      <p class="lede">21CSE359T Information Storage and Management · Professional Elective · 2021 regulation · 75 marks. The syllabus PDF is the only source of truth for scope.</p>
      <div class="card"><h2>What I analysed</h2>
        <ul><li><b>Syllabus:</b> Syllabus.pdf (scanned, read by OCR) — 5 units, ${Object.values(EX.syllabus).reduce((n,a)=>n+a.length,0)} syllabus items mapped to ${totalTopics} lessons.</li>
        <li><b>2021-regulation papers (21CSE359T), ${papers21.length}:</b> ${papers21.map(p=>`${esc(p.name)} <span class="saved">(${esc(p.file)})</span>`).join(', ')}. Every question is tagged below.</li>
        <li><b>2018-regulation papers (18CSE360T), ${papers18.length}:</b> ${papers18.map(p=>esc(p.name)).join(', ')}. Different syllabus and pattern (Part B 5×4, Part C 5×12). Only questions that fit the 2021 syllabus are kept as practice; the rest are listed as dropped.</li>
        <li><b>Unit notes:</b> "Unit - 1…5.pdf" and "Unit N - title.pdf" (the same 18CSE360T slide decks). They do <b>not</b> cover the 2021 legal/forensic topics in Units 3 and 4 (ESI, Federal Rules, spoliation, forensic acquisition, hidden/privileged data, safe storage), or cloud storage gateways and open-source cloud tools. Those lessons are written from the syllabus textbooks' standard content and marked "not in your notes".</li>
        <li><b>Coverage check:</b> ${withLesson}/${totalTopics} topics have a 9-part lesson, ${withDg}/${totalTopics} have a diagram.</li></ul></div>

      <div class="card"><h2>75-mark paper pattern <span class="tag">same in all ${papers21.length} 21CSE359T papers</span></h2>
        <table><tr><th>Part</th><th>Marks</th><th>Choice</th><th>Unit spread</th><th>How to attempt</th></tr>
        ${Pt.parts.map(x=>`<tr><td><b>${x.part}</b></td><td>${x.how}</td><td>${x.choice}</td><td>${x.spread}</td><td>${x.advice}</td></tr>`).join('')}</table>
        <p class="saved">${Pt.time} · total ${Pt.total}. ${Pt.bloom}</p>
        <h3>Where the Part C (15-mark) questions came from</h3>
        <table><tr><th>Paper</th><th>Q26</th><th>Q27</th></tr>${papers21.map(p=>{const c=pyq.filter(q=>q.p===p.id&&q.part==='C');return `<tr><td>${esc(p.name)}</td>${c.map(q=>`<td>Unit ${q.unit}: ${esc(q.q.length>90?q.q.slice(0,88)+'…':q.q)}</td>`).join('')}</tr>`;}).join('')}</table>
        <p class="saved">${esc(Pt.cNote)}</p></div>

      <div class="card"><h2>Step 1 · Syllabus checklist</h2>
        ${units.map(u=>`<h3 style="color:${u.color}">Unit ${u.n}: ${esc(u.title)}</h3>
          <table><tr><th>#</th><th>Syllabus item (exact)</th><th>Lesson</th><th>Diagram</th><th>Long questions (21-reg)</th><th>MCQs</th><th>Imp.</th></tr>
          ${(EX.syllabus[u.n]||[]).map((s,i)=>{const r=topicById(s[1]);const t=r&&r.t;const qs=longBy(s[1]);const a=marksBy(s[1]).filter(q=>q.part==='A').length;
            return `<tr><td>${i+1}</td><td>${esc(s[0])}</td><td>${tLink(s[1])}${t&&t.L?' ✓':' ✗'}</td><td>${t&&t.dg?'✓':'✗'}</td><td>${qs.length?qs.map(q=>`<a href="solved.html?u=${q.unit}#${qAnchor(q)}">${esc(paper(q.p).short)} ${q.no}</a>`).join(', '):'<span class="saved">not asked</span>'}</td><td>${a||'—'}</td><td>${t?impBadge(t):''}</td></tr>`;}).join('')}</table>`).join('')}</div>

      <div class="card"><h2>Step 1 · Every 2021-regulation PYQ tagged (Part B &amp; C)</h2>
        <table><tr><th>Paper</th><th>Q</th><th>Part</th><th>Unit</th><th>Syllabus topic</th><th>Marks</th><th>Type</th><th>Question (short)</th></tr>
        ${pyq.filter(q=>q.part!=='A').map(q=>`<tr><td>${esc(paper(q.p).short)}</td><td><a href="solved.html?u=${q.unit}#${qAnchor(q)}">${q.no}</a></td><td>${q.part}</td><td>${q.unit}</td><td>${q.topics.map(tLink).join('<br>')}</td><td>${q.marks}</td><td>${q.type}</td><td>${esc(q.q.length>110?q.q.slice(0,107)+'…':q.q)}</td></tr>`).join('')}</table>
        <p class="saved">All ${pyq.filter(q=>q.part==='A').length} Part A MCQs are tagged too; they are in each unit's <a href="solved.html?u=all">MCQ bank</a> and quiz.</p></div>

      <div class="card"><h2>Step 1 · 2018-regulation questions: kept vs dropped</h2>
        <h3>Kept as practice (fit the 2021 syllabus)</h3>
        <table><tr><th>Paper</th><th>Question</th><th>Use with</th></tr>${EX.old18.kept.map(k=>`<tr><td>${esc(k[0])}</td><td>${esc(k[1])}</td><td>${tLink(k[2])}</td></tr>`).join('')}</table>
        <h3>Dropped (out of the 2021 syllabus)</h3>
        <table><tr><th>Paper</th><th>Question</th><th>Why dropped</th></tr>${EX.old18.dropped.map(k=>`<tr><td>${esc(k[0])}</td><td>${esc(k[1])}</td><td>${esc(k[2])}</td></tr>`).join('')}</table>
        <h3>Out-of-syllabus content in your notes (kept out of the lessons)</h3>
        <table><tr><th>Content</th><th>What I did</th></tr>${EX.removedContent.map(r=>`<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join('')}</table></div>

      <div class="card"><h2>Step 1 · Syllabus topics never asked as a long question (${uncovered.length})</h2>
        <p class="saved">Not in Part B/C of any 2021 paper yet. Taught in full anyway — an unasked syllabus item can appear any time, and many already appear as MCQs.</p>
        <ul class="cols">${uncovered.map(({u,t})=>`<li>Unit ${u.n}: <a href="${topicUrl(u.n,t.id)}">${esc(t.title)}</a> ${impBadge(t)}</li>`).join('')}</ul></div>

      <div class="card"><h2>Step 1 · Importance by unit</h2>
        ${units.map(u=>`<h3 style="color:${u.color}">Unit ${u.n}: ${esc(u.short)}</h3>
          <table><tr><th>Topic</th><th>Long questions (2021 papers)</th><th>MCQs</th><th>Rating</th><th>Why</th></tr>
          ${u.topics.slice().sort((a,b)=>'HML'.indexOf(a.imp)-'HML'.indexOf(b.imp)).map(t=>{const qs=longBy(t.id);return `<tr><td>${tLink(t.id)}</td><td>${qs.map(q=>esc(paper(q.p).short)+' '+q.no).join(', ')||'—'}</td><td>${marksBy(t.id).filter(q=>q.part==='A').length||'—'}</td><td>${impBadge(t)} ${IMP[t.imp]||''}</td><td>${esc(t.why||'')}</td></tr>`;}).join('')}</table>`).join('')}
        <p class="saved">Rule used: <b>High</b> = asked as a long question in 2+ papers, or in Part C. <b>Medium</b> = asked once, or a syllabus practice item (T1–T14), or 2+ MCQs. <b>Low</b> = never asked long and mostly background. Low means "less likely", never "skip".</p></div>

      <div class="card"><h2>Corrections &amp; notes on the material</h2>
        <table><tr><th>Where</th><th>Note</th></tr>${EX.corrections.map(c=>`<tr><td>${esc(c[0])}</td><td>${c[1]}</td></tr>`).join('')}</table></div>
    `,{p:'analysis'});
  }

  function formulasPage(){
    document.title='Formula sheet — ISM';
    shell(`<div class="crumbs"><a href="index.html">Home</a> › Formula sheet</div>
      <h1>Formula sheet</h1>
      <p class="lede">Every formula you can be asked, grouped by unit. Each links to the lesson where it is explained with a worked example.</p>
      <div class="actions no-print"><button class="btn" onclick="window.print()">🖨 Print / save as PDF</button><a class="btn" href="numericals.html">Numericals, step by step →</a><a class="btn" href="tools.html">Calculators</a></div>
      ${(S.formulaSheet||[]).map(g=>`<div class="card"><h2 style="color:var(--u${g.unit})">${esc(g.title)}</h2>
        <table class="ftable"><tr><th>What</th><th>Formula</th><th>Symbols / note</th></tr>
        ${g.rows.map(r=>`<tr><td>${tLink(r[3]).replace(/>[^<]*</,'>'+esc(r[0])+'<')}</td><td><span class="formula inl">${r[1]}</span></td><td>${r[2]}</td></tr>`).join('')}</table></div>`).join('')}
    `,{p:'formulas'});
  }

  function numericalsPage(){
    document.title='Numericals — ISM';
    const N=S.numericals||[];
    shell(`<div class="crumbs"><a href="index.html">Home</a> › Numericals</div>
      <h1>Numericals with step-by-step solutions</h1>
      <p class="lede">${N.length} problems, including the ones from your papers. Try each on paper, then reveal the steps. Every answer was recomputed by a script.</p>
      <div class="actions no-print"><button class="btn" id="showAll">Show all solutions</button><button class="btn" onclick="window.print()">🖨 Print</button><a class="btn" href="tools.html">Calculators</a></div>
      ${units.filter(u=>N.some(x=>x.unit===u.n)).map(u=>`<h2 style="color:${u.color}">Unit ${u.n}: ${esc(u.short)}</h2>
        ${N.map((x,i)=>[x,i]).filter(([x])=>x.unit===u.n).map(([x,i])=>`<div class="card num"><div class="tag">${tLink(x.topic)}${x.src?` · ${esc(x.src)}`:''}</div><h3>${i+1}. ${esc(x.title)}</h3><p>${esc(x.q)}</p>
          <button class="btn small no-print" data-num="${i}">Show solution</button>
          <div class="model" id="num${i}"><ol>${x.steps.map(s=>`<li>${s}</li>`).join('')}</ol><p><b>Answer: ${x.ans}</b></p></div></div>`).join('')}`).join('')}
    `,{p:'numericals'});
    $$('[data-num]').forEach(b=>b.onclick=()=>{const m=$('#num'+b.dataset.num);m.classList.toggle('show');b.textContent=m.classList.contains('show')?'Hide solution':'Show solution';});
    $('#showAll').onclick=()=>$$('.model').forEach(m=>m.classList.add('show'));
  }

  function solvedPage(){
    const all=params.get('u')==='all'||!params.get('u'); const list=all?units:[U(params.get('u'))||units[0]];
    document.title=(all?'Solved questions':`Unit ${list[0].n} solved questions`)+' — ISM';
    const mcq=(q,id)=>`<div class="qa" id="${id}"><div class="q">${q.p?`<span class="tag">${esc(paper(q.p).short)} Q${q.no}</span> `:''}${q.q}</div><ol type="A" class="opts">${q.o.map(o=>`<li>${o}</li>`).join('')}</ol>
      <button class="btn small no-print" data-ans="${id}">Show answer</button><div class="model" id="a-${id}"><b>Answer: (${'ABCD'[q.a]}) ${q.o[q.a]}</b> — ${q.why||''}</div></div>`;
    shell(`<div class="crumbs"><a href="index.html">Home</a> › Solved questions${all?'':` › Unit ${list[0].n}`}</div>
      <h1>${all?'Solved questions — all units':`Unit ${list[0].n}: solved questions`}</h1>
      <p class="lede">Every Part B and Part C question from the five 21CSE359T papers, grouped by unit, newest first. Repeated questions are answered once and cross-referenced.</p>
      <div class="actions no-print"><button class="btn" id="showAll">Show all answers</button><button class="btn" onclick="window.print()">🖨 Print / save as PDF</button>
        ${units.map(u=>`<a class="btn small ${!all&&u.n===list[0].n?'primary':''}" href="solved.html?u=${u.n}">Unit ${u.n}</a>`).join('')}<a class="btn small ${all?'primary':''}" href="solved.html?u=all">All</a></div>
      ${list.map(u=>{const BC=EX.pyq.filter(q=>q.unit===u.n&&q.part!=='A');
        return `<h2 class="unit-h" style="color:${u.color}">Unit ${u.n}: ${esc(u.title)}</h2>
        ${BC.map(q=>`<div class="card pyq" id="${qAnchor(q)}"><div class="sec-h"><h3>${esc(paper(q.p).name)} · Q${q.no}</h3><span class="tag">Part ${q.part} · ${q.marks} marks · ${esc(q.type)}</span></div>
          <p class="q">${esc(q.q)}</p><p class="saved">Topics: ${q.topics.map(tLink).join(', ')}</p>
          <button class="btn small no-print" data-ans="${qAnchor(q)}">Show model answer</button>
          <div class="model" id="a-${qAnchor(q)}">${q.dg?`<div class="pyq-dg">${typeof q.dg==='function'?q.dg():q.dg}</div>`:''}${q.ans||''}</div></div>`).join('')}
        <div class="card"><h3>MCQ bank — Unit ${u.n} (${u.quiz.length})</h3><p class="saved">Real Part A questions from your papers (tagged) plus extra ones. Answer + one-line reason under each. For timed practice use the <a href="quiz.html?u=${u.n}">Unit ${u.n} quiz</a>.</p>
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
    document.title='Readiness — ISM';
    const render=()=>{
      const tot=allTopics().length, done=allTopics().filter(({u,t})=>isDone(u.n,t.id)).length;
      const hi=allTopics().filter(({t})=>t.imp==='H'), hiDone=hi.filter(({u,t})=>isDone(u.n,t.id)).length;
      shell(`<div class="crumbs"><a href="index.html">Home</a> › Progress</div>
        <h1>Readiness</h1>
        <p class="lede">Tick a topic when you can explain it, draw its diagram and write its exam answer without looking. Saved in this browser (localStorage).</p>
        <div class="card"><div class="stat"><div><b>${done}/${tot}</b>topics cleared</div><div><b>${hiDone}/${hi.length}</b>high-threat topics cleared</div><div><b>${Math.round(100*done/tot)}%</b>overall</div></div>
          <div class="bar seg" style="margin-top:10px"><i style="width:${Math.round(100*done/tot)}%"></i></div>
          <div class="actions no-print"><button class="btn" id="hiFirst">Show high-importance first</button><button class="btn" id="reset">Reset progress</button></div></div>
        ${feedHTML(15)}
        ${units.map(u=>{const p=unitProgress(u);const ts=u.topics.slice();if(store.get('progSort',false))ts.sort((a,b)=>'HML'.indexOf(a.imp)-'HML'.indexOf(b.imp));
          return `<div class="card"><div class="sec-h"><h2>Sector ${ROM[u.n]} · ${esc(u.short)}</h2><span class="tag">${p.d}/${p.T} cleared</span></div>
          <div class="bar" style="--uc:${u.color}"><i style="width:${p.p}%"></i></div>
          <ul class="prog">${ts.map(t=>`<li><label><input type="checkbox" data-u="${u.n}" data-t="${t.id}" ${isDone(u.n,t.id)?'checked':''}> ${impBadge(t)} <a href="${topicUrl(u.n,t.id)}">${esc(t.title)}</a></label></li>`).join('')}</ul></div>`;}).join('')}
      `,{p:'progress'});
      $$('.prog input').forEach(c=>c.onchange=()=>{store.set(`done:${c.dataset.u}:${c.dataset.t}`,c.checked);if(c.checked){const r=topicById(c.dataset.t);if(r)feed(`Cleared · ${esc(r.t.title)} <span class="saved">(Sector ${ROM[r.u.n]})</span>`);}render();});
      $('#reset').onclick=()=>{if(confirmReset()){allTopics().forEach(({u,t})=>store.del(`done:${u.n}:${t.id}`));render();}};
      $('#hiFirst').onclick=()=>{store.set('progSort',!store.get('progSort',false));render();};
      $('#hiFirst').textContent=store.get('progSort',false)?'Show in syllabus order':'Show high-importance first';
    };
    let armed=false; function confirmReset(){ if(armed) return true; armed=true; const b=$('#reset'); b.textContent='Click again to confirm reset'; setTimeout(()=>{armed=false;},4000); return false; }
    render();
  }

  ({home,unit:unitPage,topic:topicPage,flashcards:flashPage,quiz:quizPage,revision:revPage,notes:notesPage,tools:toolsPage,analysis:analysisPage,formulas:formulasPage,numericals:numericalsPage,solved:solvedPage,progress:progressPage}[page]||home)();
})();
