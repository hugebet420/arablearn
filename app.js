/* ══════════════════════════════════════════
   APP.JS — ArabLearn
   ══════════════════════════════════════════ */

const STATE = {
  user: null,
  qcmSerie: null,
  qcmIdx: 0,
  qcmScore: 0,
  qcmWrong: [],
  qcmAnswered: false,
};

/* ══════════════════════════════════════════
   NAVIGATION
   ══════════════════════════════════════════ */
function goto(id) {
  document.querySelectorAll('.view').forEach(s => s.classList.remove('active'));
  const sec = document.getElementById('view-' + id);
  if (sec) { sec.classList.add('active'); window.scrollTo(0,0); }
  if (id === 'alphabet')   renderAlphabet();
  if (id === 'enfant')     renderCours('enfant');
  if (id === 'adulte')     renderCours('adulte');
  if (id === 'qcm')        renderQCM();
  if (id === 'dashboard')  renderDashboard();
  if (id === 'vocab')      renderVocab();
  if (id === 'chat')       initChat();
}

/* ══════════════════════════════════════════
   AUTH
   ══════════════════════════════════════════ */
const USERS = [];

function getLocalUsers() {
  try { return JSON.parse(localStorage.getItem('al_users') || '[]'); } catch(e) { return []; }
}
function saveLocalUsers(arr) { localStorage.setItem('al_users', JSON.stringify(arr)); }

function openLogin(mode) {
  document.getElementById('login-modal').classList.remove('hidden');
  setMode(mode || 'login');
}
function closeLogin() {
  document.getElementById('login-modal').classList.add('hidden');
  ['login-err','reg-err'].forEach(id => { const el=document.getElementById(id); if(el) el.style.display='none'; });
  ['login-user','login-pass','reg-name','reg-user','reg-pass','reg-pass2'].forEach(id => {
    const el=document.getElementById(id); if(el) el.value='';
  });
}
function setMode(mode) {
  document.getElementById('mode-login').style.display = mode==='login' ? '' : 'none';
  document.getElementById('mode-register').style.display = mode==='register' ? '' : 'none';
}
function startSession(user) {
  STATE.user = user;
  closeLogin();
  document.getElementById('landing').classList.add('hidden');
  document.getElementById('app').classList.add('show');
  document.getElementById('home-name').textContent = user.name;
  document.querySelector('.pro-badge').textContent = user.plan;
  goto('home');
}
function doLogin() {
  const u = document.getElementById('login-user').value.trim().toLowerCase();
  const p = document.getElementById('login-pass').value;
  const allUsers = [...USERS, ...getLocalUsers()];
  const found = allUsers.find(x => x.u === u && x.p === p);
  if (!found) { document.getElementById('login-err').style.display = 'block'; return; }
  startSession(found);
}
function doRegister() {
  const name  = document.getElementById('reg-name').value.trim();
  const u     = document.getElementById('reg-user').value.trim().toLowerCase().replace(/\s+/g,'');
  const p     = document.getElementById('reg-pass').value;
  const p2    = document.getElementById('reg-pass2').value;
  const errEl = document.getElementById('reg-err');
  errEl.style.display = 'none';
  if (!name || !u || !p) { errEl.textContent='Remplis tous les champs.'; errEl.style.display='block'; return; }
  if (p !== p2) { errEl.textContent='Les mots de passe ne correspondent pas.'; errEl.style.display='block'; return; }
  const allUsers = [...USERS, ...getLocalUsers()];
  if (allUsers.find(x => x.u === u)) { errEl.textContent='Ce nom d\'utilisateur est déjà pris.'; errEl.style.display='block'; return; }
  const newUser = { u, p, name, plan:'ACCÈS COMPLET' };
  const locals = getLocalUsers();
  locals.push(newUser);
  saveLocalUsers(locals);
  startSession(newUser);
}
function logout() {
  STATE.user = null;
  document.getElementById('app').classList.remove('show');
  document.getElementById('landing').classList.remove('hidden');
}

/* ══════════════════════════════════════════
   ALPHABET
   ══════════════════════════════════════════ */
function renderAlphabet() {
  const grid = document.getElementById('alphabet-grid');
  if (!grid || grid.dataset.built) return;
  grid.innerHTML = LETTERS.map(l => `
    <button class="letter-card" onclick="openLetter('${l.id}')">
      <div class="lc-ar">${l.ar}</div>
      <div class="lc-name">${l.name}</div>
      <div class="lc-trans">${l.trans}</div>
      ${l.connect === false ? '<div class="lc-tag" title="Non connectante">non-conn.</div>' : ''}
    </button>
  `).join('');
  grid.dataset.built = '1';
}

function openLetter(id) {
  const l = LETTERS.find(x => x.id === id);
  if (!l) return;
  const body = document.getElementById('letter-detail-body');
  if (body) body.innerHTML = `
    <div class="ld-hero">
      <div class="letter-big">${l.ar}</div>
      <span class="ld-num">Lettre ${l.num} sur 28</span>
      <div class="letter-detail-name">${l.name}</div>
      <div class="letter-detail-trans">${l.trans}</div>
    </div>
    <div class="ld-card glass">
      <div class="ld-section">
        <div class="ld-label">Prononciation</div>
        <div class="ld-val">${l.phon}</div>
      </div>
      <div class="ld-section">
        <div class="ld-label">Groupe</div>
        <div class="ld-val">${l.group}${l.dots ? ' · ' + l.dots : ''}</div>
      </div>
      <div class="ld-section">
        <div class="ld-label">Liaison</div>
        <div class="ld-val">${l.connect ? 'Connectante : se lie à la lettre d\'avant et à celle d\'après.' : 'Non connectante : se lie seulement à la lettre d\'avant.'}</div>
      </div>
    </div>
    ${l.forms ? `
    <div class="ld-forms">
      ${['Isolée', 'Début', 'Milieu', 'Fin'].map((lab, i) => `<div class="ldf"><span class="ldf-ar">${l.forms[i]}</span><span class="ldf-lab">${lab}</span></div>`).join('')}
    </div>
    <p class="ldf-note">${l.connect ? 'Elle se lie des deux côtés, d\'où ses 4 formes.' : 'Elle ne se lie jamais à la lettre suivante : sa forme de début est la même que sa forme isolée.'} Lettre ${l.sun ? '<b>solaire</b> : après l\'article الـ, le ل ne se prononce pas.' : '<b>lunaire</b> : après l\'article الـ, on entend le ل.'}</p>` : ''}
    <div class="ld-tip">${l.tip}</div>
    <div class="ld-card glass">
      <div class="ld-section">
        <div class="ld-label">Exemples</div>
        <div>
          ${[[l.word, l.wordRead, l.wordMean], ...(l.more || [])].map(([w, r, m]) => `
          <div class="ld-example">
            <span class="ex-ar">${w}</span>
            <span class="ex-read">${r}</span>
            <span class="ex-mean">${m}</span>
          </div>`).join('')}
        </div>
      </div>
    </div>
    <div class="ld-nav">
      ${l.num > 1 ? `<button onclick="openLetter('${LETTERS[l.num - 2].id}')">‹ ${LETTERS[l.num - 2].ar} ${LETTERS[l.num - 2].name}</button>` : '<span></span>'}
      ${l.num < LETTERS.length ? `<button onclick="openLetter('${LETTERS[l.num].id}')">${LETTERS[l.num].name} ${LETTERS[l.num].ar} ›</button>` : '<span></span>'}
    </div>
  `;
  const ld = document.getElementById('letter-detail');
  ld.classList.add('open');
  ld.scrollTop = 0;
}
function closeLetter() { document.getElementById('letter-detail').classList.remove('open'); }

/* ══════════════════════════════════════════
   COURS
   ══════════════════════════════════════════ */
function renderCours(level) {
  const el = document.getElementById('cours-list-' + level);
  if (!el || el.dataset.built) return;
  const courses = COURSES.filter(c => c.level === level);
  el.innerHTML = courses.map((c, i) => `
    <div class="cours-card" onclick="openCours('${c.id}')">
      <div class="cc-num">${String(i + 1).padStart(2, '0')}</div>
      <div>
        <div class="cc-label">${c.label}</div>
        <div class="cc-title">${c.title}</div>
        <div class="cc-sub">${c.subtitle}</div>
      </div>
      <svg class="i"><use href="#i-next"/></svg>
    </div>
  `).join('');
  el.dataset.built = '1';
}

function openCours(id) {
  const c = COURSES.find(x => x.id === id);
  if (!c) return;
  const rc = document.getElementById('cours-content');
  if (rc) rc.innerHTML = `<div class="cours-head"><span class="eyebrow">${c.label}</span><h2>${c.title}</h2><p>${c.subtitle}</p></div>` + c.blocks.map(blockToHTML).join('');
  const back = document.getElementById('cours-back-btn');
  if (back) {
    back.innerHTML = '<svg class="i"><use href="#i-back"/></svg>' + (c.level === 'enfant' ? 'Cours Enfant' : 'Cours Adulte');
    back.onclick = () => goto(c.level);
  }
  goto('cours-read');
}

function blockToHTML(b) {
  switch (b.t) {
    case 'lead':    return `<p class="lead">${b.v}</p>`;
    case 'h2':      return `<h3 class="h2b">${b.v}</h3>`;
    case 'p':       return `<p class="body-p">${b.v}</p>`;
    case 'callout': return `<div class="callout"><span class="lbl">${b.label}</span><p>${b.v}</p></div>`;
    case 'danger':  return `<div class="danger-box"><span class="lbl">${b.label}</span><p>${b.v}</p></div>`;
    case 'li':      return `<ul class="bl"><li>${b.v}</li></ul>`;
    case 'table': {
      const AR = /[؀-ۿ]/, LAT = /[A-Za-zÀ-ÿ]/;
      const cell = c => `<td${AR.test(c) && !LAT.test(c) ? ' class="kv-ar"' : ''}>${c}</td>`;
      const rows = b.rows.slice();
      const hasHead = rows.length > 1 && rows[0].length >= 3 && rows[0].every(c => LAT.test(c));
      const isAr = c => AR.test(c) && !LAT.test(c);
      const head = hasHead ? `<thead><tr>${rows.shift().map((c,i)=>`<th${rows.every(r=>isAr(r[i]||'')) ? ' class="th-ar"' : ''}>${c}</th>`).join('')}</tr></thead>` : '';
      return `<table class="kv${hasHead ? ' kv-grid' : ''}">${head}<tbody>${rows.map(r=>`<tr>${r.map(cell).join('')}</tr>`).join('')}</tbody></table>`;
    }
    case 'arTable': {
      const head = b.head ? `<thead><tr>${b.head.map(h=>`<th>${h}</th>`).join('')}</tr></thead>` : '';
      const body = `<tbody>${b.rows.map(r=>`<tr><td class="at-ar">${r[0]}</td><td class="at-read">${r[1]}</td><td class="at-fr">${r[2]}</td>${r[3]?`<td class="at-tip">${r[3]}</td>`:''}</tr>`).join('')}</tbody>`;
      return `<table class="ar-table">${head}${body}</table>`;
    }
    case 'ex':      return `<div class="ex-sentence"><div class="ex-ar">${b.ar}</div><div class="ex-read">${b.read}</div><div class="ex-fr">${b.fr}</div></div>`;
    case 'practice':{
      const items = b.items.map(it=>`<div class="pb-item"><span class="pb-ar">${it.ar}</span><span class="pb-read">${it.read}</span><span>${it.fr}</span></div>`).join('');
      return `<div class="practice-box"><div class="pb-title">${b.title||'Entraîne-toi'}</div>${items}</div>`;
    }
    default:        return '';
  }
}

/* ══════════════════════════════════════════
   QCM
   ══════════════════════════════════════════ */
function renderQCM() {
  const grid = document.getElementById('qcm-series-grid');
  if (!grid) return;
  const groupOf = s => /Enfant/.test(s.sub) ? 'Niveau Enfant' : /Adulte/.test(s.sub) ? 'Niveau Adulte' : 'Les bases';
  let lastGroup = '';
  grid.innerHTML = QCM_SERIES.map((s, i) => {
    const best = getBestScore(s.id);
    const g = groupOf(s);
    const head = g !== lastGroup ? `<div class="qcm-group">${g}</div>` : '';
    lastGroup = g;
    return head + `
      <div class="serie-card" onclick="startQCM('${s.id}')">
        <div class="sc-icon">${String(i + 1).padStart(2, '0')}</div>
        <div class="sc-title">${s.title}</div>
        <div class="sc-sub">${s.sub}</div>
        <div class="sc-score"><span>${s.questions.length} questions</span>${best !== null ? '<b>Meilleur : ' + best + '/' + s.questions.length + '</b>' : '<span>Pas encore joué</span>'}</div>
      </div>
    `;
  }).join('');
}

function startQCM(serieId) {
  const serie = QCM_SERIES.find(s => s.id === serieId);
  if (!serie) return;
  STATE.qcmSerie = serie;
  STATE.qcmIdx = 0;
  STATE.qcmScore = 0;
  STATE.qcmWrong = [];
  goto('qcm-play');
  buildQCMQuestion();
}

function buildQCMQuestion() {
  const s = STATE.qcmSerie;
  if (!s) return;
  const q = s.questions[STATE.qcmIdx];
  const total = s.questions.length;
  STATE.qcmAnswered = false;
  /* on mélange l'ordre des réponses à chaque affichage */
  STATE.qcmOrder = q.choices.map((_, i) => i).sort(() => Math.random() - .5);
  const area = document.getElementById('qcm-play-area');
  if (!area) return;
  const pct = Math.round((STATE.qcmIdx / total) * 100);
  area.innerHTML = `
    <div class="qcm-progress-bar"><div class="qcm-progress-fill" style="width:${pct}%"></div></div>
    <div class="qcm-counter"><span>${s.title}</span><span>${STATE.qcmIdx + 1} / ${total}</span></div>
    <div class="qcm-question">${q.q}</div>
    <div class="qcm-choices" id="qcm-choices-wrap">
      ${STATE.qcmOrder.map((o,i)=>`<button class="qcm-choice" onclick="answerQCM(${i})"><span class="k">${'ABCDEF'[i]}</span><span>${q.choices[o]}</span></button>`).join('')}
    </div>
    <div class="qcm-feedback" id="qcm-fb"></div>
    <button class="qcm-next" id="qcm-next-btn" onclick="qcmNext()" style="display:none">
      ${STATE.qcmIdx < total - 1 ? 'Question suivante ›' : 'Voir mon résultat ›'}
    </button>
  `;
}

function answerQCM(idx) {
  if (STATE.qcmAnswered) return;
  STATE.qcmAnswered = true;
  const q = STATE.qcmSerie.questions[STATE.qcmIdx];
  const order = STATE.qcmOrder || q.choices.map((_, i) => i);
  const correct = order[idx] === q.ans;
  document.querySelectorAll('.qcm-choice').forEach((btn, i) => {
    btn.disabled = true;
    if (order[i] === q.ans) btn.classList.add('correct');
    else if (i === idx && !correct) btn.classList.add('wrong');
  });
  const fb = document.getElementById('qcm-fb');
  if (fb) {
    fb.innerHTML = '<b>' + (correct ? 'Bonne réponse' : 'Pas tout à fait') + '</b>' + esc(q.exp);
    fb.className = 'qcm-feedback show ' + (correct ? 'ok' : 'ko');
  }
  if (correct) STATE.qcmScore++;
  else STATE.qcmWrong.push(STATE.qcmIdx);
  const nb = document.getElementById('qcm-next-btn');
  if (nb) nb.style.display = 'block';
}

function qcmNext() {
  const total = STATE.qcmSerie.questions.length;
  if (STATE.qcmIdx < total - 1) { STATE.qcmIdx++; buildQCMQuestion(); }
  else showQCMResult();
}

function showQCMResult() {
  saveBestScore(STATE.qcmSerie.id, STATE.qcmScore);
  incrementStat('qcmDone');
  const total = STATE.qcmSerie.questions.length;
  const pct = Math.round((STATE.qcmScore / total) * 100);
  const mention = pct >= 90 ? 'Excellent.' : pct >= 70 ? 'Bien joué.' : pct >= 50 ? 'Encourageant.' : 'À retravailler.';
  let wrongHtml = '';
  if (STATE.qcmWrong.length > 0) {
    wrongHtml = `<p class="minihead" style="text-align:left;margin-top:40px">Questions à revoir</p>
      <div class="review glass">${STATE.qcmWrong.map(i=>{
        const q = STATE.qcmSerie.questions[i];
        return `<div class="review-item"><em>${q.q}</em><strong>${q.choices[q.ans]}</strong></div>`;
      }).join('')}</div>`;
  }
  const area = document.getElementById('qcm-play-area');
  if (area) area.innerHTML = `
    <div class="qcm-result-box">
      <div class="score-ring" style="--p:${pct}"><div>${STATE.qcmScore}<small>sur ${total}</small></div></div>
      <h3>${mention}</h3>
      <div class="score-display">${pct}&nbsp;% de bonnes réponses · ${STATE.qcmSerie.title}</div>
      <div class="btn-row" style="margin-top:28px">
        <button class="btn btn-gold" onclick="startQCM('${STATE.qcmSerie.id}')">Rejouer</button>
        <button class="btn btn-ghost" onclick="goto('qcm')">Choisir une série</button>
      </div>
      ${wrongHtml}
    </div>
  `;
}

/* ══════════════════════════════════════════
   DASHBOARD
   ══════════════════════════════════════════ */
function renderDashboard() {
  const scores = QCM_SERIES.map(s => ({ id:s.id, title:s.title, icon:s.icon, best:getBestScore(s.id) }));
  const done = scores.filter(s => s.best !== null);
  const avg = done.length ? Math.round(done.reduce((a,s)=>a+s.best,0)/done.length) : 0;
  const qcmDone = getStat('qcmDone');

  const statsEl = document.getElementById('dash-stats');
  if (statsEl) statsEl.innerHTML = `
    <div class="dash-stat"><div class="ds-num">${done.length}/${QCM_SERIES.length}</div><div class="ds-lbl">Séries jouées</div></div>
    <div class="dash-stat"><div class="ds-num">${avg>0?avg+'/15':'—'}</div><div class="ds-lbl">Score moyen</div></div>
    <div class="dash-stat"><div class="ds-num">${qcmDone}</div><div class="ds-lbl">Quiz complétés</div></div>
    <div class="dash-stat"><div class="ds-num">${LETTERS.length}</div><div class="ds-lbl">Lettres</div></div>
  `;

  const scoresEl = document.getElementById('dash-qcm-scores');
  const played = scores.filter(s => s.best !== null);
  if (scoresEl) scoresEl.innerHTML = (played.length ? '' : '<p class="dash-empty">Aucune série jouée pour l\'instant. Lancez-en une depuis l\'onglet QCM.</p>') + played.map(s => {
    const pct = s.best !== null ? Math.round((s.best/15)*100) : 0;
    return `<div class="prog-row">
      <span class="pr-label">${s.title}</span>
      <div class="prog-bar"><div class="prog-fill" style="width:${pct}%"></div></div>
      <span class="pr-score">${s.best!==null?s.best+'/15':'—'}</span>
    </div>`;
  }).join('');

  const coursel = document.getElementById('dash-courses');
  const enfantCount = COURSES.filter(c=>c.level==='enfant').length;
  const adulteCount = COURSES.filter(c=>c.level==='adulte').length;
  if (coursel) coursel.innerHTML = `
    <div class="prog-row"><span class="pr-label">Niveau Enfant</span><span class="pr-score">${enfantCount} leçons</span><div class="prog-bar"><div class="prog-fill" style="width:100%"></div></div></div>
    <div class="prog-row"><span class="pr-label">Niveau Adulte</span><span class="pr-score">${adulteCount} leçons</span><div class="prog-bar"><div class="prog-fill" style="width:100%"></div></div></div>
  `;
}

/* ══════════════════════════════════════════
   CHAT
   ══════════════════════════════════════════ */
let chatInited = false;
function initChat() {
  if (chatInited) return;
  chatInited = true;
  const suggs = document.getElementById('chat-suggs');
  if (suggs) suggs.innerHTML = [
    'Comment dit-on girafe ?',
    'Les lettres solaires',
    'Comment former le futur ?',
    'Que veut dire مَكْتَبَة ?',
    'Le pluriel brisé',
    'Quelle heure est-il en arabe ?',
    'Par où commencer ?',
  ].map(q=>`<button class="chat-sugg" data-q="${q.replace(/"/g,'&quot;')}" onclick="fillChat(this.dataset.q)">${q}</button>`).join('');
}
function fillChat(text) {
  const inp = document.getElementById('chat-input');
  if (inp) { inp.value = text; sendChat(); }
}
function sendChat() {
  const inp = document.getElementById('chat-input');
  if (!inp) return;
  const msg = inp.value.trim();
  if (!msg) return;
  inp.value = '';
  appendMsg('user', msg);
  setTimeout(() => appendMsg('bot', chatAnswer(msg)), 280);
}
function appendMsg(role, text) {
  const wrap = document.getElementById('chat-msgs');
  if (!wrap) return;
  const div = document.createElement('div');
  div.className = 'msg ' + role;
  div.innerHTML = text.replace(/\n/g,'<br>');
  wrap.appendChild(div);
  wrap.scrollTop = wrap.scrollHeight;
}
/* Dictionnaire de l'assistant : vocabulaire + tableaux des cours */
const stripAccents = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const stripHarakat = s => s.replace(/[ً-ْٰـ]/g, '');
let DICT = null;
function buildDict() {
  DICT = [];
  const seen = new Set();
  const add = (ar, read, fr, src) => {
    if (!ar || !fr || !/[؀-ۿ]/.test(ar) || /[A-Za-z]/.test(ar)) return;
    const key = ar + '|' + fr;
    if (seen.has(key)) return;
    seen.add(key);
    const keys = stripAccents(fr).replace(/\(.*?\)/g, '').split(/[\/,;]| ou /).map(s => s.replace(/^(le |la |les |l'|un |une |des |du |de la |il a |il est |elle a )/, '').trim()).filter(Boolean);
    DICT.push({ ar, read, fr, src, keys, bare: stripHarakat(ar) });
  };
  VOCAB.forEach(v => add(v.term, v.read, v.mean, 'Vocabulaire · ' + v.theme));
  COURSES.forEach(c => c.blocks.forEach(b => {
    if (b.t === 'arTable') b.rows.forEach(r => add(r[0], r[1], r[2], c.label));
  }));
}
function dictLookup(q) {
  if (!DICT) buildDict();
  const m = q.match(/(?:comment (?:on )?(?:dit[- ]on|dire|on dit|se dit|s'appelle)|traduis|tradui(?:re|t)|traduction de|que (?:veut dire|signifie)|ça veut dire quoi|c'est quoi|en arabe)\s*:?\s*(.+)/i);
  let term = (m ? m[1] : q).replace(/\b(en arabe|en français|en francais|stp|svp|s'il te plait|s'il te plaît)\b/gi, '').replace(/[?!.«»"]/g, '').trim();
  if (!term || term.split(/\s+/).length > 5) return null;
  let hits;
  if (/[؀-ۿ]/.test(term)) {
    const t = stripHarakat(term);
    hits = DICT.filter(d => d.bare === t);
    if (!hits.length) hits = DICT.filter(d => d.bare.includes(t) || t.includes(d.bare)).slice(0, 4);
  } else {
    const t = stripAccents(term).replace(/^(le |la |les |l'|un |une |des |du |de la |de l')/, '').trim();
    if (t.length < 2) return null;
    hits = DICT.filter(d => d.keys.includes(t));
    if (!hits.length && m) hits = DICT.filter(d => d.keys.some(k => k.startsWith(t + ' ') || k.split(' ').includes(t))).slice(0, 4);
  }
  if (!hits || !hits.length) return m ? `Je ne trouve pas « ${esc(term)} » dans le vocabulaire d'ArabLearn. Essayez un mot plus simple, au singulier, ou cherchez-le dans l'onglet Recherche.` : null;
  return hits.slice(0, 4).map(d => `<b>${esc(d.fr)}</b> = ${d.ar}${d.read ? ' (' + esc(d.read) + ')' : ''} — ${esc(d.src)}`).join('<br>');
}
function kbMatch(q, k) {
  if (/[؀-ۿ]/.test(k)) return q.includes(k);
  const i = q.indexOf(k);
  if (i < 0) return false;
  const before = q[i - 1], after = q[i + k.length];
  const isL = c => c && /[a-zà-ÿ0-9]/i.test(c);
  return !isL(before) && (!isL(after) || /^[a-zà-ÿ]{4,}$/i.test(k));
}
function chatAnswer(msg) {
  const q = msg.toLowerCase().replace(/’/g, "'");
  if (/comment (on )?(dit|dire|se dit)|tradui|traduction|veut dire|signifie|en arabe/.test(q)) {
    const d = dictLookup(q);
    if (d) return d;
  }
  for (const e of CHAT_KB) {
    if (e.kw.some(k => kbMatch(q, k))) return e.rep;
  }
  const d = dictLookup(q);
  if (d) return d;
  if (/bonjour|salut|hello|bonsoir|سلام/.test(q))
    return 'أَهْلاً وَسَهْلاً ! (Bonjour !) Je suis votre assistant arabe. Posez-moi une question sur les lettres, la grammaire, le vocabulaire ou les cours.';
  if (/merci|شكرا|thank/.test(q))
    return 'عَفْواً ! (De rien !) Bonne continuation dans votre apprentissage.';
  return 'Je n\'ai pas de réponse précise à ça. Essayez « comment dit-on girafe ? », « que veut dire كِتَاب ? », ou un thème : lettres solaires, pluriel brisé, négation, futur, annexion, heure, nombres, formes verbales…';
}

/* ══════════════════════════════════════════
   RECHERCHE
   ══════════════════════════════════════════ */
function runSearch(val) {
  const q = val.trim().toLowerCase();
  const res = document.getElementById('search-results');
  if (!res) return;
  if (q.length < 2) { res.innerHTML = '<div class="search-empty">Tapez au moins 2 lettres.</div>'; return; }
  const hits = [];

  LETTERS.forEach(l => {
    const txt = (l.name+' '+l.trans+' '+l.phon+' '+l.tip+' '+l.wordMean).toLowerCase();
    if (txt.includes(q)) hits.push({ icon:'🔤', part:'Alphabet', label:`${l.ar} — ${l.name}`, snip:l.tip.slice(0,100), cb:`openLetter('${l.id}')` });
  });
  COURSES.forEach(c => {
    const txt = (c.title+' '+c.subtitle+' '+c.blocks.map(b=>b.v||'').join(' ')).toLowerCase();
    if (txt.includes(q)) {
      const idx = txt.indexOf(q);
      hits.push({ icon:c.icon, part:({enfant:'Cours Enfant',adulte:'Cours Adulte',croyance:'Croyance',fiqh:'Jurisprudence'})[c.level]||'Cours', label:c.title, snip:txt.slice(Math.max(0,idx-50),idx+80), cb:`openCours('${c.id}')` });
    }
  });
  VOCAB.forEach(e => {
    if ((e.term+' '+e.read+' '+e.mean+' '+e.theme).toLowerCase().includes(q))
      hits.push({ icon:'📖', part:'Vocabulaire ('+e.theme+')', label:e.term+' — '+e.mean, snip:e.read, cb:`goto('vocab')` });
  });
  QCM_SERIES.forEach(s => s.questions.forEach((qu,i) => {
    if ((qu.q+' '+qu.exp).toLowerCase().includes(q))
      hits.push({ icon:s.icon, part:'QCM', label:`Q${i+1} — ${s.title}`, snip:qu.q, cb:`startQCM('${s.id}')` });
  }));

  if (!hits.length) { res.innerHTML = '<div class="search-empty">Aucun résultat.</div>'; return; }
  res.innerHTML = hits.slice(0,25).map(h=>`
    <div class="search-result" onclick="${h.cb}">
      <div class="sr-part">${h.part}</div>
      <div class="sr-label">${h.label}</div>
      <div class="sr-snip">…${esc(h.snip)}…</div>
    </div>
  `).join('');
}

/* ══════════════════════════════════════════
   VOCABULAIRE
   ══════════════════════════════════════════ */
const VOCAB_THEMES = ['Tous', 'Famille', 'Chiffres', 'Couleurs', 'Corps', 'Nourriture', 'Maison', 'Verbes'];
let activeTheme = 'Tous';

function renderVocab() {
  const filterEl = document.getElementById('vocab-filter');
  if (!filterEl || filterEl.dataset.built) return;
  filterEl.innerHTML = VOCAB_THEMES.map(t => {
    const n = t === 'Tous' ? VOCAB.length : VOCAB.filter(v => v.theme === t).length;
    return `<button class="lex-chip${t==='Tous'?' active':''}" data-t="${t}" onclick="setTheme('${t}')">${t} <small>${n}</small></button>`;
  }).join('');
  filterEl.dataset.built = '1';
  filterVocabList('Tous');
}

function setTheme(t) {
  activeTheme = t;
  document.querySelectorAll('#vocab-filter .lex-chip').forEach(c => {
    c.classList.toggle('active', c.dataset.t === t);
  });
  filterVocabList(t);
}

function filterVocabList(theme) {
  const listEl = document.getElementById('vocab-list');
  if (!listEl) return;
  const qEl = document.getElementById('vocab-q');
  const raw = qEl ? qEl.value.trim() : '';
  const q = stripAccents(raw), qa = stripHarakat(raw);
  let items = (theme === 'Tous' || raw) ? VOCAB : VOCAB.filter(e => e.theme === theme);
  document.querySelectorAll('#vocab-filter .lex-chip').forEach(c => c.classList.toggle('active', raw ? c.dataset.t === 'Tous' : c.dataset.t === theme));
  if (raw) items = items.filter(e => stripAccents(e.mean + ' ' + e.read + ' ' + (e.note || '')).includes(q) || (qa && stripHarakat(e.term).includes(qa)));
  const countEl = document.getElementById('vocab-count');
  if (countEl) countEl.textContent = items.length + (items.length > 1 ? ' mots' : ' mot');
  listEl.innerHTML = items.length ? items.map(e=>`
    <div class="vocab-row">
      <div class="vr-ar">${e.term}</div>
      <div class="vr-info">
        <div class="vr-read">${e.read}</div>
        <div class="vr-mean">${e.mean}</div>
        ${e.note ? `<div class="vr-note">${e.note}</div>` : ''}
      </div>
      <div class="vr-theme">${e.theme}</div>
    </div>
  `).join('') : '<div class="search-empty">Aucun mot ne correspond.</div>';
}

/* ══════════════════════════════════════════
   LOCALSTORAGE
   ══════════════════════════════════════════ */
function getBestScore(id) { const v = localStorage.getItem('al_qcm_'+id); return v !== null ? parseInt(v) : null; }
function saveBestScore(id, score) { const cur = getBestScore(id); if (cur === null || score > cur) localStorage.setItem('al_qcm_'+id, score); }
function getStat(key) { return parseInt(localStorage.getItem('al_stat_'+key)||'0'); }
function incrementStat(key) { localStorage.setItem('al_stat_'+key, getStat(key)+1); }

/* ══════════════════════════════════════════
   UTILS
   ══════════════════════════════════════════ */
function esc(s) { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

/* ══════════════════════════════════════════
   INIT
   ══════════════════════════════════════════ */
/* Typographie : espaces insécables (nombre + mot, mots d'1–2 lettres, avant ; : ? ! », après «) */
const NBSP = ' ';
function fixTypo(text) {
  return text
    .replace(/(\d) (?=\S)/g, '$1' + NBSP)
    .replace(/(?<=^|[\s («'’])([A-Za-zÀ-ÿ]{1,2}) /g, '$1' + NBSP)
    .replace(/ ([;:?!»])/g, NBSP + '$1')
    .replace(/« /g, '«' + NBSP)
    .replace(/ (sur) (\d)/g, ' $1' + NBSP + '$2');
}
function typoPass(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: n => {
      const p = n.parentElement;
      if (!p || p.closest('script,style,input,textarea,.ar,[dir=rtl],.lc-ar,.ex-ar,.at-ar,.vr-ar,.pb-ar,.letter-big,.hero-word,.marquee')) return NodeFilter.FILTER_REJECT;
      return n.nodeValue.includes(' ') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(n => { const v = fixTypo(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; });
  arabicPass(root);
}
/* L'arabe glissé dans une phrase française : police Naskh, un peu plus grand */
const AR_RUN = /([؀-ۿ][؀-ۿً-ْ\s\-]*[؀-ۿً-ْ]|[؀-ۿ])/g;
const AR_SKIP = 'script,style,input,textarea,.ar,.ar-in,[dir=rtl],.lc-ar,.ex-ar,.at-ar,.vr-ar,.pb-ar,.kv-ar,.letter-big,.hero-word,.marquee,.logo-mark,svg';
function arabicPass(root) {
  const el = root.nodeType === 1 ? root : root.parentElement;
  if (!el || el.closest(AR_SKIP)) return;
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
    acceptNode: n => (n.parentElement && !n.parentElement.closest(AR_SKIP) && /[؀-ۿ]/.test(n.nodeValue)) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(n => {
    const frag = document.createDocumentFragment();
    n.nodeValue.split(AR_RUN).forEach((part, i) => {
      if (!part) return;
      if (i % 2) { const s = document.createElement('span'); s.className = part.length <= 24 ? 'ar-in nw' : 'ar-in'; s.dir = 'rtl'; s.textContent = part; frag.appendChild(s); }
      else frag.appendChild(document.createTextNode(part));
    });
    n.replaceWith(frag);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const mq = document.getElementById('marquee');
  if (mq && typeof LETTERS !== 'undefined') {
    const row = LETTERS.map(l => `<span>${l.ar}</span>`).join('');
    mq.innerHTML = row + row;
  }
  typoPass(document.body);
  /* Passe typographique groupée : on regroupe les nœuds ajoutés, on ignore les espaces
     vides et les éléments déjà couverts, puis on traite une seule fois par image. */
  const pending = new Set();
  let scheduled = false;
  const flush = () => {
    scheduled = false;
    const roots = [...pending].filter(el => el.isConnected);
    pending.clear();
    roots.filter(el => !roots.some(o => o !== el && o.contains(el))).forEach(typoPass);
  };
  new MutationObserver(muts => {
    muts.forEach(m => m.addedNodes.forEach(n => {
      if (n.nodeType === 1) { if (!n.classList.contains('ar-in') && !n.classList.contains('gl')) pending.add(n); }
      else if (n.nodeType === 3 && n.parentElement && /\S/.test(n.nodeValue) && !n.parentElement.closest('.ar-in,.gl')) pending.add(n.parentElement);
    }));
    if (pending.size && !scheduled) { scheduled = true; requestAnimationFrame(flush); }
  }).observe(document.body, { childList: true, subtree: true });

  ['login-user','login-pass'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('keydown', e => { if(e.key==='Enter') doLogin(); });
  });
  const ci = document.getElementById('chat-input');
  if (ci) ci.addEventListener('keydown', e => { if(e.key==='Enter') sendChat(); });
  const si = document.getElementById('search-box');
  if (si) si.addEventListener('keydown', e => { if(e.key==='Enter') runSearch(e.target.value); });
});
