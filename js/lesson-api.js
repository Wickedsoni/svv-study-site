/* Lesson layer: attaches the 9-part lesson (simple meaning, analogy, diagram, key points,
   formulas, mnemonic, exam answers, mistakes, self-check) and an importance rating to each topic. */
(function(){
  const S = window.SVV;
  S.lessons = function(n, map){
    const u = S.units.find(v => v.n === n);
    if(!u){ console.warn('SVV.lessons: no unit', n); return; }
    Object.entries(map).forEach(([id, L]) => {
      const t = u.topics.find(v => v.id === id);
      if(!t){ console.warn('SVV.lessons: no topic', n, id); return; }
      t.L = L; t.imp = L.imp || 'M';
      if(L.title) t.title = L.title;
      if(L.syl) t.syl = L.syl;
    });
  };
  /* Insert a new topic after an existing one (or at the end). */
  S.addTopic = function(n, topic, afterId){
    const u = S.units.find(v => v.n === n);
    const i = afterId ? u.topics.findIndex(v => v.id === afterId) : -1;
    topic.isNew = true;
    if(i < 0) u.topics.push(topic); else u.topics.splice(i + 1, 0, topic);
  };
})();
