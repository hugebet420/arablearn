/* ══════════════════════════════════════════
   JUZ ʿAMMA — sourates 78 à 114 (+ al-Fātiḥa)
   Texte arabe (ʿuthmānī), traduction de Muhammad Hamidullah et récitation
   de Mishary Alafasy, chargés depuis alquran.cloud (non recopiés dans le site).
   ══════════════════════════════════════════ */

const SURAH_FR = {
  1: ['Al-Fātiḥa', 'L\'Ouverture'],
  78: ['An-Nabaʾ', 'La Nouvelle'], 79: ['An-Nāziʿāt', 'Les Anges qui arrachent les âmes'], 80: ['ʿAbasa', 'Il s\'est renfrogné'],
  81: ['At-Takwīr', 'L\'Obscurcissement'], 82: ['Al-Infiṭār', 'La Rupture'], 83: ['Al-Muṭaffifīn', 'Les Fraudeurs'],
  84: ['Al-Inshiqāq', 'La Déchirure'], 85: ['Al-Burūj', 'Les Constellations'], 86: ['Aṭ-Ṭāriq', 'L\'Astre nocturne'],
  87: ['Al-Aʿlā', 'Le Très-Haut'], 88: ['Al-Ghāshiya', 'L\'Enveloppante'], 89: ['Al-Fajr', 'L\'Aube'],
  90: ['Al-Balad', 'La Cité'], 91: ['Ash-Shams', 'Le Soleil'], 92: ['Al-Layl', 'La Nuit'],
  93: ['Aḍ-Ḍuḥā', 'Le Jour montant'], 94: ['Ash-Sharḥ', 'L\'Ouverture de la poitrine'], 95: ['At-Tīn', 'Le Figuier'],
  96: ['Al-ʿAlaq', 'L\'Adhérence'], 97: ['Al-Qadr', 'La Nuit du Destin'], 98: ['Al-Bayyina', 'La Preuve'],
  99: ['Az-Zalzala', 'La Secousse'], 100: ['Al-ʿĀdiyāt', 'Les Coursiers'], 101: ['Al-Qāriʿa', 'Le Fracas'],
  102: ['At-Takāthur', 'La Course aux richesses'], 103: ['Al-ʿAṣr', 'Le Temps'], 104: ['Al-Humaza', 'Le Calomniateur'],
  105: ['Al-Fīl', 'L\'Éléphant'], 106: ['Quraysh', 'Quraych'], 107: ['Al-Māʿūn', 'L\'Ustensile'],
  108: ['Al-Kawthar', 'L\'Abondance'], 109: ['Al-Kāfirūn', 'Les Infidèles'], 110: ['An-Naṣr', 'Le Secours'],
  111: ['Al-Masad', 'Les Fibres'], 112: ['Al-Ikhlāṣ', 'Le Monothéisme pur'], 113: ['Al-Falaq', 'L\'Aube naissante'],
  114: ['An-Nās', 'Les Hommes'],
};
const JUZ = { data: null, loading: null, order: 'asc', audio: null, playing: null, queue: [], showFr: true };
const API = 'https://api.alquran.cloud/v1';
const CACHE_KEY = 'al_juz30_v1';
const BASMALA = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ';
const toArDigits = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);

function juzLoad() {
  if (JUZ.data) return Promise.resolve(JUZ.data);
  if (JUZ.loading) return JUZ.loading;
  try { const c = localStorage.getItem(CACHE_KEY); if (c) { JUZ.data = JSON.parse(c); return Promise.resolve(JUZ.data); } } catch (e) {}
  const get = url => fetch(url).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }).then(j => j.data);
  JUZ.loading = Promise.all([
    get(`${API}/juz/30/quran-uthmani`),
    get(`${API}/juz/30/fr.hamidullah`),
    get(`${API}/surah/1/editions/quran-uthmani,fr.hamidullah`),
  ]).then(([ar, fr, fat]) => {
    const surahs = {};
    const add = (s, ayah, frText) => {
      if (!surahs[s.number]) surahs[s.number] = { n: s.number, ar: s.name, type: s.revelationType, count: s.numberOfAyahs, ayahs: [] };
      let text = ayah.text.replace(/^﻿/, '');
      if (s.number !== 1 && ayah.numberInSurah === 1) {
        const w = text.split(' ');
        if (w.length > 4 && w[0].startsWith('بِسْمِ')) text = w.slice(4).join(' ');
      }
      surahs[s.number].ayahs.push({ i: ayah.numberInSurah, g: ayah.number, ar: text, fr: frText });
    };
    ar.ayahs.forEach((a, k) => add(a.surah, a, fr.ayahs[k].text));
    const [fAr, fFr] = fat;
    fAr.ayahs.forEach((a, k) => add({ number: 1, name: fAr.name, revelationType: fAr.revelationType, numberOfAyahs: fAr.numberOfAyahs }, a, fFr.ayahs[k].text));
    JUZ.data = surahs;
    try { localStorage.setItem(CACHE_KEY, JSON.stringify(surahs)); } catch (e) {}
    return surahs;
  }).catch(err => { JUZ.loading = null; throw err; });
  return JUZ.loading;
}

const learned = () => { try { return JSON.parse(localStorage.getItem('al_juz_learned') || '[]'); } catch (e) { return []; } };
function toggleLearned(n, ev) {
  if (ev) ev.stopPropagation();
  const l = new Set(learned());
  l.has(n) ? l.delete(n) : l.add(n);
  try { localStorage.setItem('al_juz_learned', JSON.stringify([...l])); } catch (e) {}
  if (document.getElementById('view-juz').classList.contains('active')) renderJuz();
  const b = document.getElementById('sr-learned');
  if (b) { b.classList.toggle('on', l.has(n)); b.lastChild.textContent = l.has(n) ? 'Apprise' : 'Marquer comme apprise'; }
}

function renderJuz() {
  const el = document.getElementById('juz-list');
  const nums = [1, ...Array.from({ length: 37 }, (_, i) => 78 + i)];
  const juzNums = JUZ.order === 'asc' ? nums.slice(1) : nums.slice(1).reverse();
  const l = new Set(learned());
  const done = juzNums.filter(n => l.has(n)).length;
  document.getElementById('juz-progress').innerHTML = `<div class="mp-top"><span>${done} sourate${done > 1 ? 's' : ''} apprise${done > 1 ? 's' : ''} sur 37</span><span>${Math.round(done / 37 * 100)}&nbsp;%</span></div><div class="prog-bar"><div class="prog-fill" style="width:${done / 37 * 100}%"></div></div>`;
  document.querySelectorAll('#juz-order button').forEach(b => b.classList.toggle('active', b.dataset.o === JUZ.order));
  const card = n => {
    const [tr, fr] = SURAH_FR[n];
    const s = JUZ.data && JUZ.data[n];
    return `<button class="sr-card${l.has(n) ? ' done' : ''}${n === 1 ? ' full' : ''}" onclick="openSurah(${n})">
      <span class="sr-num">${l.has(n) ? '<svg class="i"><use href="#i-tick"/></svg>' : n}</span>
      <span class="sr-mid"><b>${tr}</b><small>${fr}${s ? ` · ${s.count} versets` : ''}</small></span>
      <span class="sr-ar ar">${s ? s.ar.replace(/^سُورَةُ\s*/, '') : ''}</span>
    </button>`;
  };
  el.innerHTML = `<div class="sr-group">En plus du juzʾ</div>${card(1)}<div class="sr-group">Juzʾ ʿAmma · sourates 78 à 114</div>${juzNums.map(card).join('')}`;
  if (!JUZ.data) {
    juzLoad().then(renderJuz).catch(() => {
      document.getElementById('juz-progress').insertAdjacentHTML('afterend', '');
      el.insertAdjacentHTML('afterbegin', `<div class="juz-err">Impossible de charger le texte du Coran (connexion internet nécessaire la première fois). <button class="btn btn-ghost sm" onclick="renderJuz()">Réessayer</button></div>`);
    });
  }
}
function setJuzOrder(o) { JUZ.order = o; renderJuz(); }

function openSurah(n) {
  stopAudio();
  goto('sourate');
  const box = document.getElementById('sourate-content');
  const [tr, fr] = SURAH_FR[n];
  box.innerHTML = `<div class="search-empty">Chargement de la sourate ${tr}…</div>`;
  juzLoad().then(data => {
    const s = data[n];
    const l = new Set(learned());
    const nums = [1, ...Array.from({ length: 37 }, (_, i) => 78 + i)];
    const k = nums.indexOf(n), prev = nums[k - 1], next = nums[k + 1];
    box.innerHTML = `
      <div class="sr-head">
        <div class="sr-head-ar ar">${s.ar}</div>
        <h2>${tr}</h2>
        <p>${fr} · sourate ${n} · ${s.count} versets · ${s.type === 'Meccan' ? 'mecquoise' : 'médinoise'}</p>
        <div class="sr-tools">
          <button class="btn btn-gold sm" id="sr-play" onclick="playSurah(${n})">▶ Écouter la sourate</button>
          <button class="btn btn-ghost sm" id="sr-fr" onclick="toggleFr()">${JUZ.showFr ? 'Masquer' : 'Afficher'} le français</button>
          <button class="btn btn-ghost sm sr-learned${l.has(n) ? ' on' : ''}" id="sr-learned" onclick="toggleLearned(${n})"><svg class="i"><use href="#i-tick"/></svg>${l.has(n) ? 'Apprise' : 'Marquer comme apprise'}</button>
        </div>
      </div>
      ${n !== 1 ? `<div class="basmala ar">${BASMALA}</div>` : ''}
      <div class="ayahs${JUZ.showFr ? '' : ' no-fr'}" id="ayahs">
        ${s.ayahs.map(a => `
          <div class="ayah" id="ay-${a.g}">
            <div class="ayah-ar ar">${a.ar} <span class="ayah-n">﴿${toArDigits(a.i)}﴾</span></div>
            <div class="ayah-fr"><span class="ayah-i">${a.i}</span>${a.fr}</div>
            <button class="ayah-play" onclick="playAyah(${a.g})" aria-label="Écouter le verset ${a.i}">▶</button>
          </div>`).join('')}
      </div>
      <div class="ld-nav">
        ${prev ? `<button onclick="openSurah(${prev})">‹ ${SURAH_FR[prev][0]}</button>` : '<span></span>'}
        ${next ? `<button onclick="openSurah(${next})">${SURAH_FR[next][0]} ›</button>` : '<span></span>'}
      </div>
      <p class="mod-note">Texte arabe : muṣḥaf en écriture ʿuthmānī (Tanzil). Traduction du sens : Muhammad Hamidullah. Récitation : Mishary Rashid Alafasy. Données fournies par alquran.cloud. Une traduction rend le sens, elle n\'est pas le Coran.</p>`;
    window.scrollTo(0, 0);
  }).catch(() => {
    box.innerHTML = `<div class="juz-err">Impossible de charger la sourate (connexion internet nécessaire la première fois). <button class="btn btn-ghost sm" onclick="openSurah(${n})">Réessayer</button></div>`;
  });
}
function toggleFr() {
  JUZ.showFr = !JUZ.showFr;
  const a = document.getElementById('ayahs'); if (a) a.classList.toggle('no-fr', !JUZ.showFr);
  const b = document.getElementById('sr-fr'); if (b) b.textContent = (JUZ.showFr ? 'Masquer' : 'Afficher') + ' le français';
}

/* ─── Audio ─── */
const audioUrl = g => `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${g}.mp3`;
function stopAudio() {
  if (JUZ.audio) { JUZ.audio.pause(); JUZ.audio.onended = null; }
  JUZ.queue = []; JUZ.playing = null;
  document.querySelectorAll('.ayah.playing').forEach(x => x.classList.remove('playing'));
  const b = document.getElementById('sr-play'); if (b) b.textContent = '▶ Écouter la sourate';
}
function playAyah(g, keepQueue) {
  if (!keepQueue) { const wasSame = JUZ.playing === g; stopAudio(); if (wasSame) return; }
  if (!JUZ.audio) JUZ.audio = new Audio();
  document.querySelectorAll('.ayah.playing').forEach(x => x.classList.remove('playing'));
  const el = document.getElementById('ay-' + g);
  if (el) { el.classList.add('playing'); el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
  JUZ.playing = g;
  JUZ.audio.src = audioUrl(g);
  JUZ.audio.onended = () => {
    if (JUZ.queue.length) playAyah(JUZ.queue.shift(), true);
    else stopAudio();
  };
  JUZ.audio.play().catch(() => stopAudio());
}
function playSurah(n) {
  if (JUZ.queue.length || JUZ.playing) { stopAudio(); return; }
  const s = JUZ.data && JUZ.data[n]; if (!s) return;
  const gs = s.ayahs.map(a => a.g);
  JUZ.queue = gs.slice(1);
  const b = document.getElementById('sr-play'); if (b) b.textContent = '■ Arrêter';
  playAyah(gs[0], true);
}

/* ─── Navigation ─── */
const _gotoJ = goto;
goto = function (id) {
  if (id !== 'sourate') stopAudio();
  _gotoJ(id);
  if (id === 'juz') renderJuz();
};
