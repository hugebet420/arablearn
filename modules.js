/* ══════════════════════════════════════════
   MODULES CROYANCE & JURISPRUDENCE
   Exercices intégrés, lexique au survol, évaluations validantes, examen de synthèse.
   Ce fichier se charge après app.js et étend ses fonctions.
   ══════════════════════════════════════════ */

const LEVELS = {
  enfant:   { name: 'Cours Enfant', short: 'Enfant' },
  adulte:   { name: 'Cours Adulte', short: 'Adulte' },
  croyance: { name: 'Croyance', short: 'Croyance' },
  fiqh:     { name: 'Jurisprudence', short: 'Jurisprudence' },
};
const PASS = 0.8;          // 8/10 pour valider une leçon
const EXAM_SIZE = 20;      // questions de l'examen de synthèse
const isModule = lv => lv === 'croyance' || lv === 'fiqh';

/* ─── stockage ─── */
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
};
const evalBest = id => { const v = store.get('al_eval_' + id); return v === null ? null : +v; };
const isValidated = c => { const b = evalBest(c.id); return b !== null && c.eval && b >= Math.ceil(c.eval.length * PASS); };

/* ══════════ LEXIQUE ══════════ */
let GLOSS_RE = null, GLOSS_MAP = null;
function buildGloss() {
  GLOSS_MAP = new Map();
  const terms = [];
  (typeof GLOSSARY !== 'undefined' ? GLOSSARY : []).forEach(g => g.terms.forEach(t => {
    GLOSS_MAP.set(t.toLowerCase(), g.def);
    terms.push(t);
  }));
  terms.sort((a, b) => b.length - a.length);
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  GLOSS_RE = terms.length ? new RegExp('(?<![\\p{L}\\p{M}-])(' + terms.map(esc).join('|') + ')(?![\\p{L}\\p{M}])', 'giu') : null;
}
function glossPass(root) {
  if (!root) return;
  if (!GLOSS_RE) buildGloss();
  if (!GLOSS_RE) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: n => {
      const p = n.parentElement;
      if (!p || p.closest('.gl,script,style,input,select,textarea,.ar,.ar-in,[dir=rtl],.ex-ar,.at-ar,.kv-ar,.vr-ar,.pb-ar,.q-ar,h1,.cours-head h2')) return NodeFilter.FILTER_REJECT;
      GLOSS_RE.lastIndex = 0;
      return GLOSS_RE.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(n => {
    const frag = document.createDocumentFragment();
    let last = 0, m;
    const s = n.nodeValue;
    GLOSS_RE.lastIndex = 0;
    while ((m = GLOSS_RE.exec(s))) {
      if (m.index > last) frag.appendChild(document.createTextNode(s.slice(last, m.index)));
      const span = document.createElement('span');
      span.className = 'gl';
      span.tabIndex = 0;
      span.dataset.def = GLOSS_MAP.get(m[0].toLowerCase()) || '';
      span.textContent = m[0];
      frag.appendChild(span);
      last = m.index + m[0].length;
    }
    if (last < s.length) frag.appendChild(document.createTextNode(s.slice(last)));
    n.replaceWith(frag);
  });
}
/* Bulle de définition (une seule, positionnée dans l'écran) */
function glTip() {
  let t = document.getElementById('gl-tip');
  if (!t) { t = document.createElement('div'); t.id = 'gl-tip'; t.setAttribute('role', 'tooltip'); document.body.appendChild(t); }
  return t;
}
function showTip(el) {
  const t = glTip();
  t.innerHTML = `<b>${el.textContent}</b>${el.dataset.def}`;
  t.classList.add('show');
  const r = el.getBoundingClientRect(), w = Math.min(300, window.innerWidth - 24);
  t.style.width = w + 'px';
  let left = r.left + r.width / 2 - w / 2;
  left = Math.max(12, Math.min(left, window.innerWidth - w - 12));
  t.style.left = left + 'px';
  const h = t.offsetHeight;
  const above = r.top - h - 10;
  t.style.top = (above > 8 ? above : r.bottom + 10) + 'px';
}
function hideTip() { const t = document.getElementById('gl-tip'); if (t) t.classList.remove('show'); }
document.addEventListener('mouseover', e => { const g = e.target.closest && e.target.closest('.gl'); if (g) showTip(g); });
document.addEventListener('mouseout', e => { if (e.target.closest && e.target.closest('.gl')) hideTip(); });
document.addEventListener('click', e => {
  const g = e.target.closest && e.target.closest('.gl');
  if (g) { e.stopPropagation(); e.preventDefault(); showTip(g); return; }
  hideTip();
}, true);
document.addEventListener('focusin', e => { if (e.target.classList && e.target.classList.contains('gl')) showTip(e.target); });
window.addEventListener('scroll', hideTip, { passive: true });

/* ══════════ BLOCS PÉDAGOGIQUES ══════════ */
const EXS = {};
let exUid = 0;
const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);

const _blockToHTML = blockToHTML;
blockToHTML = function (b) {
  switch (b.t) {
    case 'verset':
      return `<figure class="quote verse"><div class="q-ar">${b.ar}</div><figcaption><span>${b.fr}</span><cite>${b.ref}</cite></figcaption></figure>`;
    case 'hadith':
      return `<figure class="quote hadith">${b.ar ? `<div class="q-ar">${b.ar}</div>` : ''}<figcaption><span>« ${b.fr} »</span><cite>${b.ref}</cite></figcaption></figure>`;
    case 'retenir': {
      const flow = b.flow ? ' flow' : '';
      const n = b.items.length, cols = n <= 4 ? n : n <= 6 ? 3 : n === 9 ? 3 : 4;
      return `<div class="retenir"><div class="ret-title">À retenir${b.title ? ' · ' + b.title : ''}</div>
        <div class="ret-grid${flow}" style="--c:${cols}">${b.items.map(([big, small], i) => `<div class="ret-item"><span class="ret-n">${i + 1}</span><b>${big}</b>${small ? `<small>${small}</small>` : ''}</div>`).join('')}</div></div>`;
    }
    case 'check': {
      const id = 'x' + (++exUid); EXS[id] = b;
      return `<div class="ex-box" id="${id}"><div class="ex-kind">Vérifie ta compréhension</div><div class="ex-q">${b.q}</div>
        <div class="ex-choices">${shuffle(b.choices.map((c, i) => [c, i])).map(([c, i]) => `<button class="ex-choice" data-i="${i}" onclick="exCheck('${id}',${i},this)">${c}</button>`).join('')}</div><div class="ex-fb"></div></div>`;
    }
    case 'vf': {
      const id = 'x' + (++exUid); EXS[id] = b;
      return `<div class="ex-box" id="${id}"><div class="ex-kind">Vrai ou faux ?</div>
        ${b.items.map(([s], i) => `<div class="vf-row" data-i="${i}"><p>${s}</p><div class="vf-btns"><button onclick="exVF('${id}',${i},true,this)">Vrai</button><button onclick="exVF('${id}',${i},false,this)">Faux</button></div><div class="vf-fb"></div></div>`).join('')}</div>`;
    }
    case 'order': {
      const id = 'x' + (++exUid); EXS[id] = b;
      const pool = shuffle(b.items.map((t, i) => ({ t, i })));
      return `<div class="ex-box" id="${id}"><div class="ex-kind">Remets dans l'ordre</div><div class="ex-q">${b.q}</div>
        <ol class="ord-answer"></ol>
        <div class="ord-pool">${pool.map(o => `<button class="ord-chip" data-i="${o.i}" onclick="exOrderPick('${id}',this)">${o.t}</button>`).join('')}</div>
        <div class="ex-actions"><button class="btn btn-ghost sm" onclick="exOrderReset('${id}')">Recommencer</button><button class="btn btn-gold sm" onclick="exOrderCheck('${id}')">Vérifier</button></div><div class="ex-fb"></div></div>`;
    }
    case 'match': {
      const id = 'x' + (++exUid); EXS[id] = b;
      const rights = shuffle([...new Set(b.pairs.map(p => p[1]))]);
      return `<div class="ex-box" id="${id}"><div class="ex-kind">Relie chaque terme à sa définition</div>${b.q ? `<div class="ex-q">${b.q}</div>` : ''}
        ${b.pairs.map((p, i) => `<div class="match-row"><span class="match-l">${p[0]}</span><select data-i="${i}"><option value="">Choisir…</option>${rights.map(r => `<option>${r}</option>`).join('')}</select></div>`).join('')}
        <div class="ex-actions"><button class="btn btn-gold sm" onclick="exMatchCheck('${id}')">Vérifier</button></div><div class="ex-fb"></div></div>`;
    }
    default:
      return _blockToHTML(b);
  }
};

function fb(box, ok, html) {
  const f = box.querySelector(':scope > .ex-fb');
  f.className = 'ex-fb show ' + (ok ? 'ok' : 'ko');
  f.innerHTML = `<b>${ok ? 'Bien vu' : 'Pas tout à fait'}</b>${html || ''}`;
  glossPass(f);
}
function exCheck(id, i, btn) {
  const b = EXS[id], box = document.getElementById(id);
  box.querySelectorAll('.ex-choice').forEach(x => {
    x.disabled = true;
    if (+x.dataset.i === b.ans) x.classList.add('correct'); else if (x === btn) x.classList.add('wrong');
  });
  fb(box, i === b.ans, b.exp);
}
function exVF(id, i, val, btn) {
  const b = EXS[id], row = document.querySelector(`#${id} .vf-row[data-i="${i}"]`);
  const [, truth, exp] = b.items[i], ok = val === truth;
  row.querySelectorAll('button').forEach(x => { x.disabled = true; });
  btn.classList.add(ok ? 'correct' : 'wrong');
  const f = row.querySelector('.vf-fb');
  f.className = 'vf-fb show ' + (ok ? 'ok' : 'ko');
  f.innerHTML = `<b>${truth ? 'Vrai' : 'Faux'}</b> ${exp || ''}`;
  glossPass(f);
}
function exOrderPick(id, chip) {
  const box = document.getElementById(id);
  const li = document.createElement('li');
  li.textContent = chip.textContent; li.dataset.i = chip.dataset.i;
  box.querySelector('.ord-answer').appendChild(li);
  chip.disabled = true;
}
function exOrderReset(id) {
  const box = document.getElementById(id);
  box.querySelector('.ord-answer').innerHTML = '';
  box.querySelectorAll('.ord-chip').forEach(c => { c.disabled = false; });
  const f = box.querySelector(':scope > .ex-fb'); f.className = 'ex-fb'; f.innerHTML = '';
}
function exOrderCheck(id) {
  const b = EXS[id], box = document.getElementById(id);
  const lis = [...box.querySelectorAll('.ord-answer li')];
  if (lis.length < b.items.length) { fb(box, false, 'Place d\'abord toutes les étapes.'); return; }
  let good = 0;
  lis.forEach((li, k) => { const ok = +li.dataset.i === k; li.className = ok ? 'ok' : 'ko'; if (ok) good++; });
  const ok = good === b.items.length;
  fb(box, ok, ok ? (b.exp || '') : `${good} sur ${b.items.length} à la bonne place. Le bon ordre : ${b.items.map((t, k) => (k + 1) + '. ' + t).join(' · ')}`);
}
function exMatchCheck(id) {
  const b = EXS[id], box = document.getElementById(id);
  let good = 0;
  box.querySelectorAll('select').forEach(s => {
    const ok = s.value !== '' && s.value === b.pairs[+s.dataset.i][1];
    s.classList.toggle('ok', ok); s.classList.toggle('ko', !ok);
    if (ok) good++;
  });
  const ok = good === b.pairs.length;
  fb(box, ok, ok ? (b.exp || 'Toutes les associations sont justes.') : `${good} sur ${b.pairs.length} justes. Corrige celles en orange.`);
}

/* ══════════ LISTE D'UN MODULE ══════════ */
function renderModule(level) {
  const el = document.getElementById('cours-list-' + level);
  if (!el) return;
  const courses = COURSES.filter(c => c.level === level);
  const done = courses.filter(isValidated).length;
  const examBest = store.get('al_exam_' + level);
  const bar = document.getElementById('mod-progress-' + level);
  if (bar) bar.innerHTML = `<div class="mp-top"><span>${done} leçon${done > 1 ? 's' : ''} validée${done > 1 ? 's' : ''} sur ${courses.length}</span><span>${Math.round(done / Math.max(1, courses.length) * 100)}&nbsp;%</span></div><div class="prog-bar"><div class="prog-fill" style="width:${done / Math.max(1, courses.length) * 100}%"></div></div>`;
  el.innerHTML = courses.map((c, i) => {
    const best = evalBest(c.id), ok = isValidated(c);
    const status = ok ? `<span class="st ok">Validée · ${best}/${c.eval.length}</span>` : best !== null ? `<span class="st ko">À revoir · ${best}/${c.eval.length}</span>` : `<span class="st">À évaluer</span>`;
    return `<div class="cours-card${ok ? ' done' : ''}" onclick="openCours('${c.id}')">
      <div class="cc-num">${ok ? '<svg class="i"><use href="#i-tick"/></svg>' : String(i + 1).padStart(2, '0')}</div>
      <div><div class="cc-title">${c.title}</div><div class="cc-sub">${c.subtitle}</div>${status}</div>
      <svg class="i"><use href="#i-next"/></svg></div>`;
  }).join('') + `
    <div class="exam-card glass">
      <div><span class="eyebrow">Examen de synthèse</span><h3>${EXAM_SIZE}&nbsp;questions tirées de toutes les leçons</h3>
      <p>Pour vérifier que l'ensemble du module est acquis. Il faut ${Math.round(PASS * 100)}&nbsp;% de bonnes réponses.${examBest !== null ? ` Meilleur score : <b>${examBest}/${EXAM_SIZE}</b>.` : ''}</p></div>
      <button class="btn btn-gold" onclick="startExam('${level}')">Commencer l'examen</button>
    </div>`;
}

/* ══════════ ÉVALUATIONS ══════════ */
const _startQCM = startQCM;
startQCM = function (id) {
  if (typeof id === 'string' && id.startsWith('eval:')) {
    const c = COURSES.find(x => x.id === id.slice(5));
    if (!c || !c.eval) return;
    beginSerie({ id, title: 'Évaluation · ' + c.title, isEval: true, course: c, questions: shuffle(c.eval) });
    return;
  }
  if (typeof id === 'string' && id.startsWith('exam:')) { startExam(id.slice(5)); return; }
  _startQCM(id);
  const back = document.querySelector('#view-qcm-play .back');
  if (back) { back.innerHTML = '<svg class="i"><use href="#i-back"/></svg>Séries'; back.onclick = () => goto('qcm'); }
};
function beginSerie(serie) {
  STATE.qcmSerie = serie; STATE.qcmIdx = 0; STATE.qcmScore = 0; STATE.qcmWrong = [];
  goto('qcm-play');
  const back = document.querySelector('#view-qcm-play .back');
  if (back) {
    const lv = serie.course ? serie.course.level : serie.level;
    back.innerHTML = '<svg class="i"><use href="#i-back"/></svg>' + (serie.course ? 'Retour à la leçon' : LEVELS[lv].name);
    back.onclick = () => serie.course ? openCours(serie.course.id) : goto(lv);
  }
  buildQCMQuestion();
}
function startExam(level) {
  const pool = [];
  COURSES.filter(c => c.level === level && c.eval).forEach(c => c.eval.forEach(q => pool.push({ ...q, from: c.title })));
  beginSerie({ id: 'exam:' + level, title: 'Examen de synthèse · ' + LEVELS[level].name, isEval: true, isExam: true, level, questions: shuffle(pool).slice(0, EXAM_SIZE) });
}
const _buildQCMQuestion = buildQCMQuestion;
buildQCMQuestion = function () {
  _buildQCMQuestion();
  if (STATE.qcmSerie && STATE.qcmSerie.isEval) glossPass(document.getElementById('qcm-play-area'));
};
const _answerQCM = answerQCM;
answerQCM = function (i) {
  _answerQCM(i);
  if (STATE.qcmSerie && STATE.qcmSerie.isEval) glossPass(document.getElementById('qcm-fb'));
};
const _showQCMResult = showQCMResult;
showQCMResult = function () {
  const s = STATE.qcmSerie;
  if (!s || !s.isEval) { _showQCMResult(); return; }
  const total = s.questions.length, score = STATE.qcmScore, need = Math.ceil(total * PASS);
  const passed = score >= need, pct = Math.round(score / total * 100);
  const key = s.isExam ? 'al_exam_' + s.level : 'al_eval_' + s.course.id;
  const prev = store.get(key);
  if (prev === null || score > +prev) store.set(key, score);
  incrementStat('qcmDone');
  const review = STATE.qcmWrong.map(i => {
    const q = s.questions[i];
    return `<div class="review-item"><em>${q.q}</em><strong>${q.choices[q.ans]}</strong><p class="rv-exp">${q.exp}${q.from ? ` <span class="rv-from">— leçon « ${q.from} »</span>` : ''}</p></div>`;
  }).join('');
  const area = document.getElementById('qcm-play-area');
  area.innerHTML = `
    <div class="qcm-result-box">
      <div class="score-ring${passed ? ' pass' : ''}" style="--p:${pct}"><div>${score}<small>sur ${total}</small></div></div>
      <h3>${passed ? (s.isExam ? 'Module maîtrisé.' : 'Leçon validée.') : 'Pas encore validé.'}</h3>
      <div class="score-display">${passed ? `Bravo : vous avez atteint le seuil de ${need}/${total}.` : `Il faut ${need}/${total} pour valider. Relisez les explications ci-dessous, puis réessayez.`}</div>
      <div class="btn-row" style="margin-top:28px">
        ${s.isExam
          ? `<button class="btn btn-gold" onclick="startExam('${s.level}')">Nouvel examen</button><button class="btn btn-ghost" onclick="goto('${s.level}')">Retour au module</button>`
          : passed
            ? `${nextLessonBtn(s.course)}<button class="btn btn-ghost" onclick="goto('${s.course.level}')">Retour au module</button>`
            : `<button class="btn btn-gold" onclick="openCours('${s.course.id}')">Relire la leçon</button><button class="btn btn-ghost" onclick="startQCM('eval:${s.course.id}')">Réessayer</button>`}
      </div>
      ${review ? `<p class="minihead" style="text-align:left;margin-top:40px">Les réponses à retenir</p><div class="review glass">${review}</div>` : ''}
    </div>`;
  glossPass(area);
};
function nextLessonBtn(c) {
  const list = COURSES.filter(x => x.level === c.level), i = list.indexOf(c);
  const next = list[i + 1];
  return next ? `<button class="btn btn-gold" onclick="openCours('${next.id}')">Leçon suivante</button>` : `<button class="btn btn-gold" onclick="startExam('${c.level}')">Passer l'examen de synthèse</button>`;
}

/* ══════════ OUVERTURE D'UNE LEÇON ══════════ */
const _openCours = openCours;
openCours = function (id) {
  _openCours(id);
  const c = COURSES.find(x => x.id === id);
  if (!c) return;
  const back = document.getElementById('cours-back-btn');
  if (back) { back.innerHTML = '<svg class="i"><use href="#i-back"/></svg>' + LEVELS[c.level].name; back.onclick = () => goto(c.level); }
  if (!isModule(c.level)) return;
  const rc = document.getElementById('cours-content');
  if (c.eval) {
    const best = evalBest(c.id), ok = isValidated(c), need = Math.ceil(c.eval.length * PASS);
    rc.insertAdjacentHTML('beforeend', `
      <div class="eval-card${ok ? ' done' : ''}">
        <span class="eyebrow">Évaluation de la leçon</span>
        <h3>${ok ? 'Leçon validée' : 'Avez-vous bien assimilé ?'}</h3>
        <p>${c.eval.length}&nbsp;questions. Il faut ${need}&nbsp;bonnes réponses pour valider la leçon.${best !== null ? ` Votre meilleur score : <b>${best}/${c.eval.length}</b>.` : ''}</p>
        <button class="btn btn-gold" onclick="startQCM('eval:${c.id}')">${best === null ? 'Commencer l\'évaluation' : 'Repasser l\'évaluation'}</button>
      </div>`);
  }
  glossPass(rc);
};

/* ══════════ NAVIGATION, PROGRÈS, RECHERCHE ══════════ */
const _goto = goto;
goto = function (id) {
  _goto(id);
  if (isModule(id)) renderModule(id);
  if (id === 'qcm-play') { /* le bouton retour est réglé par beginSerie */ }
  if (id === 'qcm') {
    const back = document.querySelector('#view-qcm-play .back');
    if (back) { back.innerHTML = '<svg class="i"><use href="#i-back"/></svg>Séries'; back.onclick = () => goto('qcm'); }
  }
};
const _renderDashboard = renderDashboard;
renderDashboard = function () {
  _renderDashboard();
  const el = document.getElementById('dash-courses');
  if (!el) return;
  const rows = ['croyance', 'fiqh'].map(lv => {
    const cs = COURSES.filter(c => c.level === lv), d = cs.filter(isValidated).length;
    const ex = store.get('al_exam_' + lv);
    return `<div class="prog-row"><span class="pr-label">${LEVELS[lv].name} · leçons validées</span><span class="pr-score">${d}/${cs.length}${ex !== null ? ` · examen ${ex}/${EXAM_SIZE}` : ''}</span><div class="prog-bar"><div class="prog-fill" style="width:${cs.length ? d / cs.length * 100 : 0}%"></div></div></div>`;
  }).join('');
  el.insertAdjacentHTML('beforeend', rows);
};
