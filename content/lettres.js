/* ══════════ ALPHABET ENRICHI : 4 formes, solaire/lunaire, exemples ══════════
   forms : [isolée, début, milieu, fin]
   more  : mots avec la lettre au début, au milieu et à la fin            */
(function () {
const X = {
  alif:   { forms: ['ا', 'ا', 'ـا', 'ـا'], sun: false, more: [['أَب', 'ab', 'père'], ['بَاب', 'bāb', 'porte'], ['عَصَا', 'ʿaṣā', 'bâton']] },
  ba:     { forms: ['ب', 'بـ', 'ـبـ', 'ـب'], sun: false, more: [['بَحْر', 'baḥr', 'mer'], ['كَبِير', 'kabīr', 'grand'], ['كَلْب', 'kalb', 'chien']] },
  ta:     { forms: ['ت', 'تـ', 'ـتـ', 'ـت'], sun: true, more: [['تَمْر', 'tamr', 'dattes'], ['كِتَاب', 'kitāb', 'livre'], ['بَيْت', 'bayt', 'maison']] },
  tha:    { forms: ['ث', 'ثـ', 'ـثـ', 'ـث'], sun: true, more: [['ثَوْب', 'thawb', 'vêtement'], ['مِثَال', 'mithāl', 'exemple'], ['ثَلَاث', 'thalāth', 'trois (fém.)']] },
  jim:    { forms: ['ج', 'جـ', 'ـجـ', 'ـج'], sun: false, more: [['جَبَل', 'jabal', 'montagne'], ['رَجُل', 'rajul', 'homme'], ['ثَلْج', 'thalj', 'neige']] },
  ha_gut: { forms: ['ح', 'حـ', 'ـحـ', 'ـح'], sun: false, more: [['حُبّ', 'ḥubb', 'amour'], ['بَحْر', 'baḥr', 'mer'], ['صَبَاح', 'ṣabāḥ', 'matin']] },
  kha:    { forms: ['خ', 'خـ', 'ـخـ', 'ـخ'], sun: false, more: [['خَيْر', 'khayr', 'bien'], ['أُخْت', 'ukht', 'sœur'], ['مَطْبَخ', 'maṭbakh', 'cuisine']] },
  dal:    { forms: ['د', 'د', 'ـد', 'ـد'], sun: true, more: [['دَار', 'dār', 'demeure'], ['مَدْرَسَة', 'madrasa', 'école'], ['وَلَد', 'walad', 'garçon']] },
  dhal:   { forms: ['ذ', 'ذ', 'ـذ', 'ـذ'], sun: true, more: [['ذِئْب', 'dhiʾb', 'loup'], ['تِلْمِيذ', 'tilmīdh', 'élève'], ['لَذِيذ', 'ladhīdh', 'délicieux']] },
  ra:     { forms: ['ر', 'ر', 'ـر', 'ـر'], sun: true, more: [['رَجُل', 'rajul', 'homme'], ['بَرْد', 'bard', 'froid'], ['قَمَر', 'qamar', 'lune']] },
  zay:    { forms: ['ز', 'ز', 'ـز', 'ـز'], sun: true, more: [['زَهْرَة', 'zahra', 'fleur'], ['خُبْز', 'khubz', 'pain'], ['مَوْز', 'mawz', 'bananes']] },
  sin:    { forms: ['س', 'سـ', 'ـسـ', 'ـس'], sun: true, more: [['سَمَك', 'samak', 'poisson'], ['مَسْجِد', 'masjid', 'mosquée'], ['شَمْس', 'shams', 'soleil']] },
  shin:   { forms: ['ش', 'شـ', 'ـشـ', 'ـش'], sun: true, more: [['شَجَرَة', 'shajara', 'arbre'], ['مِشْمِش', 'mishmish', 'abricot'], ['عُشّ', 'ʿushsh', 'nid']] },
  sad:    { forms: ['ص', 'صـ', 'ـصـ', 'ـص'], sun: true, more: [['صَدِيق', 'ṣadīq', 'ami'], ['قِصَّة', 'qiṣṣa', 'histoire'], ['قَمِيص', 'qamīṣ', 'chemise']] },
  dad:    { forms: ['ض', 'ضـ', 'ـضـ', 'ـض'], sun: true, more: [['ضَيْف', 'ḍayf', 'invité'], ['أَخْضَر', 'akhḍar', 'vert'], ['أَبْيَض', 'abyaḍ', 'blanc']] },
  ta_emp: { word: 'طِفْل', forms: ['ط', 'طـ', 'ـطـ', 'ـط'], sun: true, more: [['طَعَام', 'ṭaʿām', 'nourriture'], ['مَطَر', 'maṭar', 'pluie'], ['قِطّ', 'qiṭṭ', 'chat']] },
  dha_emp:{ forms: ['ظ', 'ظـ', 'ـظـ', 'ـظ'], sun: true, more: [['ظِلّ', 'ẓill', 'ombre'], ['نَظِيف', 'naẓīf', 'propre'], ['حَظّ', 'ḥaẓẓ', 'chance']] },
  ayn:    { forms: ['ع', 'عـ', 'ـعـ', 'ـع'], sun: false, more: [['عَسَل', 'ʿasal', 'miel'], ['مَعَ', 'maʿa', 'avec'], ['شَارِع', 'shāriʿ', 'rue']] },
  ghayn:  { forms: ['غ', 'غـ', 'ـغـ', 'ـغ'], sun: false, more: [['غَدًا', 'ghadan', 'demain'], ['صَغِير', 'ṣaghīr', 'petit'], ['فَرَاغ', 'farāgh', 'vide']] },
  fa:     { forms: ['ف', 'فـ', 'ـفـ', 'ـف'], sun: false, more: [['فِيل', 'fīl', 'éléphant'], ['سَفَر', 'safar', 'voyage'], ['أَنْف', 'anf', 'nez']] },
  qaf:    { forms: ['ق', 'قـ', 'ـقـ', 'ـق'], sun: false, more: [['قَلَم', 'qalam', 'stylo'], ['بَقَرَة', 'baqara', 'vache'], ['سُوق', 'sūq', 'marché']] },
  kaf:    { forms: ['ك', 'كـ', 'ـكـ', 'ـك'], sun: false, more: [['كَلْب', 'kalb', 'chien'], ['سُكَّر', 'sukkar', 'sucre'], ['سَمَك', 'samak', 'poisson']] },
  lam:    { forms: ['ل', 'لـ', 'ـلـ', 'ـل'], sun: true, more: [['لَبَن', 'laban', 'lait fermenté'], ['قَلْب', 'qalb', 'cœur'], ['جَمَل', 'jamal', 'chameau']] },
  mim:    { forms: ['م', 'مـ', 'ـمـ', 'ـم'], sun: false, more: [['مَدِينَة', 'madīna', 'ville'], ['سَمَاء', 'samāʾ', 'ciel'], ['قَلَم', 'qalam', 'stylo']] },
  nun:    { forms: ['ن', 'نـ', 'ـنـ', 'ـن'], sun: true, more: [['نَار', 'nār', 'feu'], ['عِنَب', 'ʿinab', 'raisin'], ['لَبَن', 'laban', 'lait fermenté']] },
  ha2:    { forms: ['ه', 'هـ', 'ـهـ', 'ـه'], sun: false, more: [['هِلَال', 'hilāl', 'croissant de lune'], ['شَهْر', 'shahr', 'mois'], ['وَجْه', 'wajh', 'visage']] },
  waw:    { forms: ['و', 'و', 'ـو', 'ـو'], sun: false, more: [['وَرْدَة', 'warda', 'rose'], ['يَوْم', 'yawm', 'jour'], ['دَلْو', 'dalw', 'seau']] },
  ya:     { forms: ['ي', 'يـ', 'ـيـ', 'ـي'], sun: false, more: [['يَوْم', 'yawm', 'jour'], ['بَيْت', 'bayt', 'maison'], ['كُرْسِيّ', 'kursiyy', 'chaise']] },
};
LETTERS.forEach(l => { if (X[l.id]) Object.assign(l, X[l.id]); });
})();
