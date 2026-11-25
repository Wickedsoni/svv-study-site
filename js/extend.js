/* Merges content from the newer unit notes (data/plus-unitN.js) into the base units.
   Existing topic ids, question order and saved answers stay unchanged: everything new is appended. */
(function(){
  const S = window.SVV;
  S.whatsNew = S.whatsNew || [];
  const box = html => `<div class="newbox"><div class="newtag">Added from your new notes</div>${html}</div>`;
  S.extend = function(n, x){
    const u = S.units.find(v => v.n === n);
    if(!u){ console.warn('SVV.extend: no unit', n); return; }
    Object.entries(x.add || {}).forEach(([id, a]) => {
      const t = u.topics.find(v => v.id === id);
      if(!t){ console.warn('SVV.extend: no topic', n, id); return; }
      if(a.body) t.body += box(a.body);
      if(a.mn) t.mn = (t.mn || []).concat(a.mn);
      if(a.qs) t.qs = (t.qs || []).concat(a.qs.map(q => Object.assign({fresh:true}, q)));
      if(a.dg){ const cur = t.dg ? (Array.isArray(t.dg) ? t.dg : [t.dg]) : []; t.dg = cur.concat(Array.isArray(a.dg) ? a.dg : [a.dg]); }
      t.upd = true;
    });
    (x.topics || []).forEach(t => { t.isNew = true; u.topics.push(t); });
    if(x.flashcards) u.flashcards = u.flashcards.concat(x.flashcards);
    if(x.quiz) u.quiz = u.quiz.concat(x.quiz);
    if(x.revision) u.revision = (u.revision || '') + box(x.revision);
    if(x.mistakes) u.revision = (u.revision || '') + box(`<h3>Common mistakes to avoid</h3><ul>${x.mistakes.map(m => `<li>${m}</li>`).join('')}</ul>`);
    if(x.blurb) u.blurb = x.blurb;
    if(x.news) S.whatsNew.push({n, items: x.news});
  };
})();
