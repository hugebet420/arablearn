/* Raccourcis pour écrire les cours de façon compacte */
const B = {
  lead: v => ({ t: 'lead', v }),
  h: v => ({ t: 'h2', v }),
  p: v => ({ t: 'p', v }),
  call: (label, v) => ({ t: 'callout', label, v }),
  warn: (label, v) => ({ t: 'danger', label, v }),
  li: v => ({ t: 'li', v }),
  tab: rows => ({ t: 'table', rows }),
  ar: (head, rows) => ({ t: 'arTable', head, rows }),
  ex: (ar, read, fr) => ({ t: 'ex', ar, read, fr }),
  prac: (title, items) => ({ t: 'practice', title, items: items.map(([ar, read, fr]) => ({ ar, read, fr })) }),
};
function addCourse(level, n, id, title, subtitle, blocks) {
  if (COURSES.some(c => c.id === id)) return;
  COURSES.push({
    id, level, icon: '', color: '',
    label: `Leçon ${n} · ${level === 'enfant' ? 'Enfant' : 'Adulte'}`,
    title, subtitle, blocks,
  });
}
function addSerie(id, title, sub, questions) {
  if (QCM_SERIES.some(s => s.id === id)) return;
  QCM_SERIES.push({
    id, icon: '', title, sub,
    questions: questions.map(([q, choices, ans, exp]) => ({ q, choices, ans, exp })),
  });
}
function addChat(entries) { entries.forEach(([kw, rep]) => CHAT_KB.push({ kw, rep })); }
