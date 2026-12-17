/* ══════════════════════════════════════════
   VOCABULAIRE ENRICHI — ArabLearn
   Format d'une ligne : arabe | lecture | sens | note (pluriel, présent, exemple…)
   ══════════════════════════════════════════ */
(function () {
  const seen = new Set(VOCAB.map(v => v.term));
  function V(theme, block) {
    block.trim().split('\n').forEach(line => {
      const [term, read, mean, note] = line.split('|').map(s => (s || '').trim());
      if (!term || seen.has(term)) return;
      seen.add(term);
      VOCAB.push({ term, read, mean, theme, note: note || '' });
    });
  }

/* ───────── FAMILLE ───────── */
V('Famille', `
أُسْرَة|usra|famille (le foyer)|pl. أُسَر
عَائِلَة|ʿāʾila|famille (au sens large)|pl. عَائِلَات
وَالِد|wālid|père (soutenu)|pl. وَالِدُون
وَالِدَة|wālida|mère (soutenu)|pl. وَالِدَات
وَالِدَانِ|wālidāni|les parents (les deux)|duel de وَالِد
أَبَوَانِ|abawāni|les deux parents|duel de أَب
بَابَا|bābā|papa|langage familier
مَامَا|māmā|maman|langage familier
إِخْوَة|ikhwa|frères (fratrie)|pl. de أَخ
أَخَوَات|akhawāt|sœurs|pl. de أُخْت
أَخ أَكْبَر|akh akbar|grand frère|
أُخْت صُغْرَى|ukht ṣughrā|petite sœur|
أَبْنَاء|abnāʾ|fils, enfants|pl. de اِبْن
بَنَات|banāt|filles|pl. de بِنْت
وَلَد|walad|garçon, enfant|pl. أَوْلَاد
طِفْل|ṭifl|enfant (petit)|pl. أَطْفَال
طِفْلَة|ṭifla|petite fille|
رَضِيع|raḍīʿ|bébé, nourrisson|pl. رُضَّع
تَوْأَم|tawʾam|jumeau|pl. تَوَائِم
عَمّ|ʿamm|oncle paternel|pl. أَعْمَام
عَمَّة|ʿamma|tante paternelle|pl. عَمَّات
خَال|khāl|oncle maternel|pl. أَخْوَال
خَالَة|khāla|tante maternelle|pl. خَالَات
اِبْن العَمّ|ibn al-ʿamm|cousin (fils de l'oncle paternel)|
بِنْت الخَال|bint al-khāl|cousine (fille de l'oncle maternel)|
حَفِيد|ḥafīd|petit-fils|pl. أَحْفَاد
حَفِيدَة|ḥafīda|petite-fille|
جَدّ وَجَدَّة|jadd wa-jadda|grands-parents|
اِبْن الأَخ|ibn al-akh|neveu (fils du frère)|
بِنْت الأُخْت|bint al-ukht|nièce (fille de la sœur)|
حَمُو|ḥamū|beau-père (père du mari)|
حَمَاة|ḥamāt|belle-mère|
صِهْر|ṣihr|gendre, beau-frère|pl. أَصْهَار
كَنَّة|kanna|belle-fille (bru)|
زَوْجَانِ|zawjāni|couple, les deux époux|duel de زَوْج
عَرِيس|ʿarīs|marié (le jour du mariage)|
عَرُوس|ʿarūs|mariée|
زَوَاج|zawāj|mariage|
خِطْبَة|khiṭba|fiançailles|
خَطِيب|khaṭīb|fiancé|
خَطِيبَة|khaṭība|fiancée|
أَعْزَب|aʿzab|célibataire (homme)|
مُتَزَوِّج|mutazawwij|marié (état civil)|fém. مُتَزَوِّجَة
مُطَلَّق|muṭallaq|divorcé|fém. مُطَلَّقَة
أَرْمَل|armal|veuf|fém. أَرْمَلَة
يَتِيم|yatīm|orphelin|pl. أَيْتَام
قَرِيب|qarīb|parent, proche|pl. أَقَارِب
جَار|jār|voisin|pl. جِيرَان
صَدِيق|ṣadīq|ami|pl. أَصْدِقَاء
صَدِيقَة|ṣadīqa|amie|pl. صَدِيقَات
رَجُل|rajul|homme|pl. رِجَال
اِمْرَأَة|imraʾa|femme|pl. نِسَاء
شَابّ|shābb|jeune homme|pl. شَبَاب
فَتَاة|fatāt|jeune fille|pl. فَتَيَات
شَيْخ|shaykh|vieillard, ancien|pl. شُيُوخ
عَجُوز|ʿajūz|vieille dame|
اِسْم|ism|prénom, nom|pl. أَسْمَاء
لَقَب|laqab|nom de famille, surnom|pl. أَلْقَاب
عُمْر|ʿumr|âge|كَمْ عُمْرُكَ؟ = quel âge as-tu ?
مِيلَاد|mīlād|naissance|عِيدُ المِيلَادِ = anniversaire
وُلِدَ|wulida|il est né|
بَيْت العَائِلَة|bayt al-ʿāʾila|maison familiale|
ضَيْف|ḍayf|invité|pl. ضُيُوف
عِيد|ʿīd|fête|pl. أَعْيَاد
حُبّ|ḥubb|amour|
أَحَبَّ|aḥabba|il a aimé|présent : يُحِبُّ
اِحْتِرَام|iḥtirām|respect|
بِرّ الوَالِدَيْنِ|birr al-wālidayn|piété filiale, bonté envers les parents|
جِيل|jīl|génération|pl. أَجْيَال
نَسَب|nasab|lignée, filiation|
تَرْبِيَة|tarbiya|éducation (familiale)|
رَبّ الأُسْرَة|rabb al-usra|chef de famille|
رَبَّة البَيْت|rabbat al-bayt|maîtresse de maison|
أُمُومَة|umūma|maternité|
أُبُوَّة|ubuwwa|paternité|
أُخُوَّة|ukhuwwa|fraternité|
`);

/* ───────── CHIFFRES ───────── */
V('Chiffres', `
صِفْر|ṣifr|zéro (0)|chiffre : ٠ — origine du mot « chiffre »
أَحَدَ عَشَرَ|aḥada ʿashara|onze (11)|١١
اِثْنَا عَشَرَ|ithnā ʿashara|douze (12)|١٢
ثَلَاثَةَ عَشَرَ|thalāthata ʿashara|treize (13)|١٣
أَرْبَعَةَ عَشَرَ|arbaʿata ʿashara|quatorze (14)|١٤
خَمْسَةَ عَشَرَ|khamsata ʿashara|quinze (15)|١٥
سِتَّةَ عَشَرَ|sittata ʿashara|seize (16)|١٦
سَبْعَةَ عَشَرَ|sabʿata ʿashara|dix-sept (17)|١٧
ثَمَانِيَةَ عَشَرَ|thamāniyata ʿashara|dix-huit (18)|١٨
تِسْعَةَ عَشَرَ|tisʿata ʿashara|dix-neuf (19)|١٩
عِشْرُونَ|ʿishrūna|vingt (20)|٢٠
وَاحِد وَعِشْرُونَ|wāḥid wa-ʿishrūna|vingt et un (21)|on dit l'unité d'abord : « un et vingt »
اِثْنَانِ وَعِشْرُونَ|ithnāni wa-ʿishrūna|vingt-deux (22)|٢٢
خَمْسَة وَعِشْرُونَ|khamsa wa-ʿishrūna|vingt-cinq (25)|٢٥
ثَلَاثُونَ|thalāthūna|trente (30)|٣٠
أَرْبَعُونَ|arbaʿūna|quarante (40)|٤٠
خَمْسُونَ|khamsūna|cinquante (50)|٥٠
سِتُّونَ|sittūna|soixante (60)|٦٠
سَبْعُونَ|sabʿūna|soixante-dix (70)|٧٠
ثَمَانُونَ|thamānūna|quatre-vingts (80)|٨٠
تِسْعُونَ|tisʿūna|quatre-vingt-dix (90)|٩٠
مِائَة|miʾa|cent (100)|s'écrit aussi مِئَة — ١٠٠
مِائَتَانِ|miʾatāni|deux cents (200)|duel de مِائَة
ثَلَاثُمِائَة|thalāthu-miʾa|trois cents (300)|
خَمْسُمِائَة|khamsu-miʾa|cinq cents (500)|
أَلْف|alf|mille (1 000)|pl. آلَاف — ١٠٠٠
أَلْفَانِ|alfāni|deux mille (2 000)|duel de أَلْف
ثَلَاثَةُ آلَافٍ|thalāthatu ālāfin|trois mille (3 000)|
عَشَرَةُ آلَافٍ|ʿasharatu ālāfin|dix mille (10 000)|
مِلْيُون|milyūn|million|pl. مَلَايِين
مِلْيَار|milyār|milliard|pl. مِلْيَارَات
٠|ṣifr|chiffre arabe oriental 0|
١|wāḥid|chiffre arabe oriental 1|
٢|ithnān|chiffre arabe oriental 2|
٣|thalātha|chiffre arabe oriental 3|
٤|arbaʿa|chiffre arabe oriental 4|
٥|khamsa|chiffre arabe oriental 5|
٦|sitta|chiffre arabe oriental 6|
٧|sabʿa|chiffre arabe oriental 7|
٨|thamāniya|chiffre arabe oriental 8|
٩|tisʿa|chiffre arabe oriental 9|
أَوَّل|awwal|premier|fém. أُولَى
ثَانٍ|thānin|deuxième|fém. ثَانِيَة — avec l'article : الثَّانِي
ثَالِث|thālith|troisième|fém. ثَالِثَة
رَابِع|rābiʿ|quatrième|fém. رَابِعَة
خَامِس|khāmis|cinquième|fém. خَامِسَة
سَادِس|sādis|sixième|fém. سَادِسَة
سَابِع|sābiʿ|septième|fém. سَابِعَة
ثَامِن|thāmin|huitième|fém. ثَامِنَة
تَاسِع|tāsiʿ|neuvième|fém. تَاسِعَة
عَاشِر|ʿāshir|dixième|fém. عَاشِرَة
أَخِير|akhīr|dernier|fém. أَخِيرَة
نِصْف|niṣf|moitié, demi (½)|pl. أَنْصَاف
ثُلُث|thuluth|un tiers (⅓)|
رُبْع|rubʿ|un quart (¼)|
خُمْس|khums|un cinquième|
عُشْر|ʿushr|un dixième|
ثَلَاثَة أَرْبَاع|thalāthat arbāʿ|trois quarts (¾)|
بِالمِائَة|bi-l-miʾa|pour cent (%)|عَشَرَة بِالمِائَة = 10 %
رَقْم|raqm|chiffre, numéro|pl. أَرْقَام
عَدَد|ʿadad|nombre|pl. أَعْدَاد
حِسَاب|ḥisāb|calcul, compte|
جَمْع|jamʿ|addition|زَائِد = plus (+)
طَرْح|ṭarḥ|soustraction|نَاقِص = moins (−)
ضَرْب|ḍarb|multiplication|فِي = fois (×)
قِسْمَة|qisma|division|عَلَى = divisé par (÷)
يُسَاوِي|yusāwī|égale (=)|اِثْنَانِ زَائِد اِثْنَيْنِ يُسَاوِي أَرْبَعَة
زَوْجِيّ|zawjī|pair (nombre)|
فَرْدِيّ|fardī|impair|
كَمْ؟|kam?|combien ?|suivi d'un nom singulier à l'accusatif : كَمْ كِتَابًا؟
كَثِير|kathīr|beaucoup, nombreux|
قَلِيل|qalīl|peu|
كُلّ|kull|tout, chaque|
بَعْض|baʿḍ|quelques, certains|
مَرَّة|marra|une fois|مَرَّتَانِ = deux fois
أَوَّلًا|awwalan|premièrement|
ثَانِيًا|thāniyan|deuxièmement|
سَاعَة|sāʿa|heure, montre|pl. سَاعَات
دَقِيقَة|daqīqa|minute|pl. دَقَائِق
ثَانِيَة|thāniya|seconde (temps)|pl. ثَوَانٍ
يَوْم|yawm|jour|pl. أَيَّام
أُسْبُوع|usbūʿ|semaine|pl. أَسَابِيع
شَهْر|shahr|mois|pl. أَشْهُر / شُهُور
سَنَة|sana|année|pl. سَنَوَات / سِنُون
قَرْن|qarn|siècle|pl. قُرُون
يَوْمُ الأَحَدِ|yawm al-aḥad|dimanche|litt. « jour un »
يَوْمُ الاِثْنَيْنِ|yawm al-ithnayn|lundi|litt. « jour deux »
يَوْمُ الثُّلَاثَاءِ|yawm ath-thulāthāʾ|mardi|
يَوْمُ الأَرْبِعَاءِ|yawm al-arbiʿāʾ|mercredi|
يَوْمُ الخَمِيسِ|yawm al-khamīs|jeudi|
يَوْمُ الجُمُعَةِ|yawm al-jumuʿa|vendredi|jour du rassemblement
يَوْمُ السَّبْتِ|yawm as-sabt|samedi|
يَنَايِر|yanāyir|janvier|au Maghreb et en Égypte
فِبْرَايِر|fibrāyir|février|
مَارِس|māris|mars|
أَبْرِيل|abrīl|avril|
مَايُو|māyū|mai|
يُونْيُو|yūnyū|juin|
يُولْيُو|yūlyū|juillet|
أَغُسْطُس|aghusṭus|août|
سِبْتَمْبِر|sibtambir|septembre|
أُكْتُوبَر|uktūbar|octobre|
نُوفَمْبِر|nūfambir|novembre|
دِيسَمْبِر|dīsambir|décembre|
رَمَضَان|ramaḍān|ramadan (9ᵉ mois lunaire)|
الصَّبَاح|aṣ-ṣabāḥ|le matin|
الظُّهْر|aẓ-ẓuhr|midi|
المَسَاء|al-masāʾ|le soir|
اللَّيْل|al-layl|la nuit|
اليَوْم|al-yawm|aujourd'hui|
غَدًا|ghadan|demain|
أَمْس|ams|hier|
الآن|al-āna|maintenant|
السَّاعَةُ الثَّالِثَةُ|as-sāʿatu ath-thālitha|il est trois heures|l'heure se dit avec l'ordinal
وَالنِّصْف|wa-n-niṣf|et demie|السَّاعَةُ الرَّابِعَةُ وَالنِّصْفُ = 4 h 30
إِلَّا رُبْعًا|illā rubʿan|moins le quart|
`);

/* ───────── COULEURS ───────── */
V('Couleurs', `
لَوْن|lawn|couleur|pl. أَلْوَان
حَمْرَاء|ḥamrāʾ|rouge (fém.)|pl. حُمْر
زَرْقَاء|zarqāʾ|bleue (fém.)|pl. زُرْق
خَضْرَاء|khaḍrāʾ|verte (fém.)|pl. خُضْر
صَفْرَاء|ṣafrāʾ|jaune (fém.)|pl. صُفْر
بَيْضَاء|bayḍāʾ|blanche (fém.)|pl. بِيض
سَوْدَاء|sawdāʾ|noire (fém.)|pl. سُود
بُنِّيّ|bunnī|marron|de بُنّ (grain de café)
رَمَادِيّ|ramādī|gris|de رَمَاد (cendre)
وَرْدِيّ|wardī|rose|de وَرْد (roses)
ذَهَبِيّ|dhahabī|doré|de ذَهَب (or)
فِضِّيّ|fiḍḍī|argenté|de فِضَّة (argent)
سَمَاوِيّ|samāwī|bleu ciel|de سَمَاء (ciel)
كُحْلِيّ|kuḥlī|bleu marine|de كُحْل (khôl)
زَيْتِيّ|zaytī|vert olive|de زَيْت (huile)
لَيْمُونِيّ|laymūnī|jaune citron|
بِيجّ|bīj|beige|mot emprunté
فَيْرُوزِيّ|fayrūzī|turquoise|
قُرْمُزِيّ|qurmuzī|cramoisi, écarlate|
أَشْقَر|ashqar|blond|fém. شَقْرَاء
أَسْمَر|asmar|brun (teint), mat|fém. سَمْرَاء
فَاتِح|fātiḥ|clair (couleur)|أَزْرَق فَاتِح = bleu clair
غَامِق|ghāmiq|foncé|أَخْضَر غَامِق = vert foncé
لَامِع|lāmiʿ|brillant|
بَاهِت|bāhit|terne, délavé|
مُلَوَّن|mulawwan|coloré, en couleurs|
شَفَّاف|shaffāf|transparent|
قَوْسُ قُزَح|qawsu quzaḥ|arc-en-ciel|
أَلْوَانٌ مَائِيَّة|alwān māʾiyya|aquarelle|
قَلَمُ تَلْوِين|qalamu talwīn|crayon de couleur|
لَوَّنَ|lawwana|il a colorié|présent : يُلَوِّنُ
رَسَمَ|rasama|il a dessiné|présent : يَرْسُمُ
رَسْم|rasm|dessin|pl. رُسُوم
صُورَة|ṣūra|image, photo|pl. صُوَر
اِحْمَرَّ|iḥmarra|il a rougi|forme IX, propre aux couleurs
اِخْضَرَّ|ikhḍarra|il a verdi|
اِصْفَرَّ|iṣfarra|il a jauni, pâli|
اِبْيَضَّ|ibyaḍḍa|il a blanchi|
اِسْوَدَّ|iswadda|il a noirci|
حُمْرَة|ḥumra|rougeur, le rouge|
خُضْرَة|khuḍra|verdure|
زُرْقَة|zurqa|le bleu (du ciel, de la mer)|
بَيَاض|bayāḍ|blancheur|
سَوَاد|sawād|noirceur|
الأَحْمَرُ الدَّاكِن|al-aḥmar ad-dākin|rouge sombre|
لَوْنُكَ المُفَضَّل|lawnuka al-mufaḍḍal|ta couleur préférée|مَا لَوْنُكَ المُفَضَّلُ؟
`);

/* ───────── CORPS ───────── */
V('Corps', `
جِسْم|jism|corps|pl. أَجْسَام
جَسَد|jasad|corps (chair)|pl. أَجْسَاد
وَجْه|wajh|visage|pl. وُجُوه
شَعْر|shaʿr|cheveux, poils|
جَبِين|jabīn|front|
حَاجِب|ḥājib|sourcil|pl. حَوَاجِب
رِمْش|rimsh|cil|pl. رُمُوش
جَفْن|jafn|paupière|pl. جُفُون
عَيْنَانِ|ʿaynāni|les deux yeux|duel de عَيْن (fém.)
أُذُنَانِ|udhunāni|les deux oreilles|duel de أُذُن (fém.)
خَدّ|khadd|joue|pl. خُدُود
شَفَة|shafa|lèvre|pl. شِفَاه
سِنّ|sinn|dent|pl. أَسْنَان
لِسَان|lisān|langue (organe et langage)|pl. أَلْسِنَة
ذَقْن|dhaqn|menton|
لِحْيَة|liḥya|barbe|pl. لِحًى
شَارِب|shārib|moustache|pl. شَوَارِب
رَقَبَة|raqaba|cou|pl. رِقَاب
حَلْق|ḥalq|gorge|
كَتِف|katif|épaule|pl. أَكْتَاف
صَدْر|ṣadr|poitrine|pl. صُدُور
ظَهْر|ẓahr|dos|pl. ظُهُور
بَطْن|baṭn|ventre|pl. بُطُون
سُرَّة|surra|nombril|
ذِرَاع|dhirāʿ|bras|pl. أَذْرُع
مِرْفَق|mirfaq|coude|pl. مَرَافِق
مِعْصَم|miʿṣam|poignet|
كَفّ|kaff|paume|pl. أَكُفّ
إِصْبَع|iṣbaʿ|doigt|pl. أَصَابِع
إِبْهَام|ibhām|pouce|
ظُفْر|ẓufr|ongle|pl. أَظَافِر
يَدَانِ|yadāni|les deux mains|duel de يَد (fém.)
فَخِذ|fakhidh|cuisse|pl. أَفْخَاذ
رُكْبَة|rukba|genou|pl. رُكَب
سَاق|sāq|jambe (tibia)|pl. سِيقَان
كَاحِل|kāḥil|cheville|
قَدَم|qadam|pied|pl. أَقْدَام
كَعْب|kaʿb|talon|
جِلْد|jild|peau|pl. جُلُود
عَظْم|ʿaẓm|os|pl. عِظَام
عَضَلَة|ʿaḍala|muscle|pl. عَضَلَات
دَم|dam|sang|
قَلْب|qalb|cœur|pl. قُلُوب
رِئَة|riʾa|poumon|pl. رِئَتَانِ (les deux)
كَبِد|kabid|foie|
مَعِدَة|maʿida|estomac|
كُلْيَة|kulya|rein|pl. كُلًى
دِمَاغ|dimāgh|cerveau|pl. أَدْمِغَة
عَقْل|ʿaql|esprit, raison|pl. عُقُول
نَفَس|nafas|souffle, respiration|
صِحَّة|ṣiḥḥa|santé|
مَرَض|maraḍ|maladie|pl. أَمْرَاض
مَرِيض|marīḍ|malade|pl. مَرْضَى
طَبِيب|ṭabīb|médecin|pl. أَطِبَّاء
مُسْتَشْفَى|mustashfā|hôpital|pl. مُسْتَشْفَيَات
صَيْدَلِيَّة|ṣaydaliyya|pharmacie|
دَوَاء|dawāʾ|médicament|pl. أَدْوِيَة
أَلَم|alam|douleur|pl. آلَام
صُدَاع|ṣudāʿ|mal de tête|
حُمَّى|ḥummā|fièvre|
زُكَام|zukām|rhume|
سُعَال|suʿāl|toux|
جُرْح|jurḥ|blessure|pl. جُرُوح
تَعْبَان|taʿbān|fatigué|fém. تَعْبَانَة
جَائِع|jāʾiʿ|affamé, qui a faim|
عَطْشَان|ʿaṭshān|assoiffé, qui a soif|
نَعْسَان|naʿsān|qui a sommeil|
طَوِيل|ṭawīl|grand (de taille), long|fém. طَوِيلَة
قَصِير|qaṣīr|petit (de taille), court|fém. قَصِيرَة
سَمِين|samīn|gros|
نَحِيف|naḥīf|mince|
قَوِيّ|qawiyy|fort|pl. أَقْوِيَاء
ضَعِيف|ḍaʿīf|faible|pl. ضُعَفَاء
جَمِيل|jamīl|beau|fém. جَمِيلَة
بَصَر|baṣar|la vue|
سَمْع|samʿ|l'ouïe|
شَمّ|shamm|l'odorat|
ذَوْق|dhawq|le goût|
لَمْس|lams|le toucher|
حَوَاسّ|ḥawāss|les sens|sing. حَاسَّة
يُؤْلِمُنِي رَأْسِي|yuʾlimunī raʾsī|j'ai mal à la tête|litt. « ma tête me fait mal »
أَنَا مَرِيض|ana marīḍ|je suis malade|fém. أَنَا مَرِيضَة
اِبْتِسَامَة|ibtisāma|sourire|
دُمُوع|dumūʿ|larmes|sing. دَمْعَة
نَوْم|nawm|sommeil|
رِيَاضَة|riyāḍa|sport|
`);

/* ───────── NOURRITURE ───────── */
V('Nourriture', `
طَعَام|ṭaʿām|nourriture, repas|pl. أَطْعِمَة
أَكْل|akl|nourriture (le fait de manger)|
وَجْبَة|wajba|repas|pl. وَجَبَات
فُطُور|fuṭūr|petit-déjeuner|aussi : rupture du jeûne
غَدَاء|ghadāʾ|déjeuner|
عَشَاء|ʿashāʾ|dîner|
مَطْعَم|maṭʿam|restaurant|pl. مَطَاعِم
قَائِمَة الطَّعَام|qāʾimat aṭ-ṭaʿām|menu, carte|
فَاكِهَة|fākiha|fruit(s)|pl. فَوَاكِه
خُضَار|khuḍār|légumes|aussi خَضْرَاوَات
مَوْز|mawz|bananes|une banane : مَوْزَة
بُرْتُقَال|burtuqāl|oranges|une orange : بُرْتُقَالَة
عِنَب|ʿinab|raisin|
تَمْر|tamr|dattes|une datte : تَمْرَة
تِين|tīn|figues|
رُمَّان|rummān|grenade|
بِطِّيخ|biṭṭīkh|pastèque|
شَمَّام|shammām|melon|
فَرَاوِلَة|farāwila|fraise|
مِشْمِش|mishmish|abricot|
خَوْخ|khawkh|pêche|
إِجَّاص|ijjāṣ|poire|
لَيْمُون|laymūn|citron|
مَانْجُو|mānjū|mangue|
أَنَانَاس|anānās|ananas|
جَوْز الهِنْد|jawz al-hind|noix de coco|
زَيْتُون|zaytūn|olives|une olive : زَيْتُونَة
طَمَاطِم|ṭamāṭim|tomates|
بَطَاطِس|baṭāṭis|pommes de terre|
بَصَل|baṣal|oignon|
ثُوم|thūm|ail|
جَزَر|jazar|carottes|
خِيَار|khiyār|concombre|
خَسّ|khass|laitue|
فُلْفُل|fulful|poivre, poivron|
بَاذِنْجَان|bādhinjān|aubergine|
كُوسَة|kūsa|courgette|
فَاصُولِيَا|fāṣūliyā|haricots|
عَدَس|ʿadas|lentilles|
حِمَّص|ḥimmaṣ|pois chiches, houmous|
فُول|fūl|fèves|
بَازِلَّاء|bāzillāʾ|petits pois|
ذُرَة|dhura|maïs|
قَمْح|qamḥ|blé|
دَقِيق|daqīq|farine|
مِلْح|milḥ|sel|
بَهَارَات|bahārāt|épices|
كَمُّون|kammūn|cumin|
قِرْفَة|qirfa|cannelle|
نَعْنَاع|naʿnāʿ|menthe|
بَقْدُونِس|baqdūnis|persil|
عَسَل|ʿasal|miel|
زُبْدَة|zubda|beurre|
جُبْن|jubn|fromage|
لَبَن|laban|lait fermenté, yaourt|
بَيْض|bayḍ|œufs|un œuf : بَيْضَة
دَجَاج|dajāj|poulet|une poule : دَجَاجَة
سَمَك|samak|poisson|un poisson : سَمَكَة
لَحْم بَقَر|laḥm baqar|viande de bœuf|
لَحْم غَنَم|laḥm ghanam|viande de mouton|
كِبْدَة|kibda|foie (plat)|
شُورْبَة|shūrba|soupe|aussi : حَسَاء
سَلَطَة|salaṭa|salade|
مَعْكَرُونَة|maʿkarūna|pâtes|
كُسْكُس|kuskus|couscous|
فَلَافِل|falāfil|falafels|
شَاوَرْمَا|shāwarmā|chawarma|
كَعْك|kaʿk|gâteaux secs|
حَلْوَى|ḥalwā|sucrerie, dessert|pl. حَلْوَيَات
كَعْكَة|kaʿka|gâteau|
شُوكُولَاتَة|shūkūlāta|chocolat|
بُوظَة|būẓa|glace (dessert)|aussi : آيس كريم
شَاي|shāy|thé|
قَهْوَة|qahwa|café|
عَصِير|ʿaṣīr|jus|عَصِيرُ بُرْتُقَالٍ = jus d'orange
مَشْرُوب|mashrūb|boisson|pl. مَشْرُوبَات
مَاء بَارِد|māʾ bārid|eau froide|
مَاء سَاخِن|māʾ sākhin|eau chaude|
لَذِيذ|ladhīdh|délicieux|fém. لَذِيذَة
حُلْو|ḥulw|sucré, doux|
مَالِح|māliḥ|salé|
حَامِض|ḥāmiḍ|acide|
مُرّ|murr|amer|
حَارّ|ḥārr|piquant, chaud|
بَارِد|bārid|froid|
طَازَج|ṭāzaj|frais (produit)|
نَاضِج|nāḍij|mûr, cuit|
جَائِع|jāʾiʿ|qui a faim|أَنَا جَائِع = j'ai faim
شَبْعَان|shabʿān|rassasié|
صَحْن|ṣaḥn|assiette|pl. صُحُون
كُوب|kūb|verre, tasse|pl. أَكْوَاب
فِنْجَان|finjān|petite tasse (café)|pl. فَنَاجِين
مِلْعَقَة|milʿaqa|cuillère|pl. مَلَاعِق
شَوْكَة|shawka|fourchette|pl. شُوَك
سِكِّين|sikkīn|couteau|pl. سَكَاكِين
قِدْر|qidr|marmite|pl. قُدُور
إِبْرِيق|ibrīq|théière, cruche|pl. أَبَارِيق
فُرْن|furn|four|pl. أَفْرَان
وَصْفَة|waṣfa|recette|pl. وَصَفَات
طَبَخَ|ṭabakha|il a cuisiné|présent : يَطْبُخُ
قَلَى|qalā|il a frit|présent : يَقْلِي
شَوَى|shawā|il a grillé|présent : يَشْوِي
قَطَعَ|qaṭaʿa|il a coupé|présent : يَقْطَعُ
طَبَّاخ|ṭabbākh|cuisinier|
خَبَّاز|khabbāz|boulanger|
مَخْبَز|makhbaz|boulangerie|
سُوق|sūq|marché|pl. أَسْوَاق
بَقَّال|baqqāl|épicier|
كِيلُو|kīlū|kilo|كِيلُو طَمَاطِم = un kilo de tomates
بِكَمْ هَذَا؟|bikam hādhā?|combien ça coûte ?|
الحِسَاب مِنْ فَضْلِك|al-ḥisāb min faḍlik|l'addition, s'il vous plaît|
بِالهَنَاءِ وَالشِّفَاءِ|bi-l-hanāʾ wa-sh-shifāʾ|bon appétit|réponse : شُكْرًا
بِسْمِ الله|bismi-llāh|au nom de Dieu (avant de manger)|
`);

/* ───────── MAISON ───────── */
V('Maison', `
مَنْزِل|manzil|maison, domicile|pl. مَنَازِل
دَار|dār|demeure, maison|pl. دُور
شَقَّة|shaqqa|appartement|pl. شُقَق
عِمَارَة|ʿimāra|immeuble|pl. عِمَارَات
طَابِق|ṭābiq|étage|pl. طَوَابِق
سَطْح|saṭḥ|toit, terrasse|pl. سُطُوح
جِدَار|jidār|mur|pl. جُدْرَان
سَقْف|saqf|plafond|pl. سُقُوف
أَرْض|arḍ|sol, terre|fém.
دَرَج|daraj|escalier|
مِصْعَد|miṣʿad|ascenseur|
مَدْخَل|madkhal|entrée|pl. مَدَاخِل
مَخْرَج|makhraj|sortie|pl. مَخَارِج
مِفْتَاح|miftāḥ|clé|pl. مَفَاتِيح
قُفْل|qufl|serrure, cadenas|pl. أَقْفَال
جَرَس|jaras|sonnette, cloche|
صَالَة|ṣāla|salon, hall|
غُرْفَةُ الجُلُوسِ|ghurfat al-julūs|salon (pièce à vivre)|
غُرْفَةُ النَّوْمِ|ghurfat an-nawm|chambre à coucher|
غُرْفَةُ الطَّعَامِ|ghurfat aṭ-ṭaʿām|salle à manger|
حَمَّام|ḥammām|salle de bain|
مِرْحَاض|mirḥāḍ|toilettes|
شُرْفَة|shurfa|balcon|pl. شُرُفَات
حَدِيقَة|ḥadīqa|jardin|pl. حَدَائِق
مِرْآب|mirʾāb|garage|
مَمَرّ|mamarr|couloir|
أَرِيكَة|arīka|canapé|pl. أَرَائِك
كَنَبَة|kanaba|canapé (courant)|
خِزَانَة|khizāna|armoire, placard|pl. خَزَائِن
رَفّ|raff|étagère|pl. رُفُوف
مَكْتَب|maktab|bureau (meuble, pièce)|pl. مَكَاتِب
مَكْتَبَة|maktaba|bibliothèque|
مِصْبَاح|miṣbāḥ|lampe|pl. مَصَابِيح
سَجَّادَة|sajjāda|tapis|pl. سَجَاجِيد
سِتَارَة|sitāra|rideau|pl. سَتَائِر
وِسَادَة|wisāda|oreiller, coussin|pl. وَسَائِد
بَطَّانِيَّة|baṭṭāniyya|couverture|
مِرْآة|mirʾāt|miroir|pl. مَرَايَا
سَاعَةُ حَائِط|sāʿat ḥāʾiṭ|horloge murale|
لَوْحَة|lawḥa|tableau (peinture)|pl. لَوْحَات
تِلْفَاز|tilfāz|télévision|
حَاسُوب|ḥāsūb|ordinateur|
هَاتِف|hātif|téléphone|pl. هَوَاتِف
ثَلَّاجَة|thallāja|réfrigérateur|
غَسَّالَة|ghassāla|machine à laver|
مِكْوَاة|mikwāt|fer à repasser|
مِكْنَسَة|miknasa|balai, aspirateur|
مُكَيِّف|mukayyif|climatiseur|
مِدْفَأَة|midfaʾa|chauffage, poêle|
مِرْوَحَة|mirwaḥa|ventilateur|
حَوْض|ḥawḍ|évier, lavabo|
صُنْبُور|ṣunbūr|robinet|
دُشّ|dush|douche|
صَابُون|ṣābūn|savon|
مِنْشَفَة|minshafa|serviette|pl. مَنَاشِف
فُرْشَاةُ أَسْنَان|furshāt asnān|brosse à dents|
مُشْط|mushṭ|peigne|
كَهْرَبَاء|kahrabāʾ|électricité|
نُور|nūr|lumière|
ضَوْء|ḍawʾ|lumière, éclairage|pl. أَضْوَاء
مَاء|māʾ|eau|
غَاز|ghāz|gaz|
نَظِيف|naẓīf|propre|fém. نَظِيفَة
وَسِخ|wasikh|sale|
وَاسِع|wāsiʿ|spacieux|
ضَيِّق|ḍayyiq|étroit|
جَدِيد|jadīd|neuf, nouveau|pl. جُدُد
قَدِيم|qadīm|ancien, vieux|
مُرِيح|murīḥ|confortable|
فَوْقَ|fawqa|au-dessus de|
تَحْتَ|taḥta|sous|
أَمَامَ|amāma|devant|
خَلْفَ|khalfa|derrière|
بِجَانِبِ|bi-jānibi|à côté de|
بَيْنَ|bayna|entre|
دَاخِلَ|dākhila|à l'intérieur de|
خَارِجَ|khārija|à l'extérieur de|
فِي|fī|dans|الكِتَابُ فِي الغُرْفَةِ
عَلَى|ʿalā|sur|الكُوبُ عَلَى الطَّاوِلَةِ
هُنَا|hunā|ici|
هُنَاكَ|hunāka|là-bas|
أَيْنَ؟|ayna?|où ?|أَيْنَ المَطْبَخُ؟
عُنْوَان|ʿunwān|adresse|pl. عَنَاوِين
شَارِع|shāriʿ|rue|pl. شَوَارِع
حَيّ|ḥayy|quartier|pl. أَحْيَاء
مَدِينَة|madīna|ville|pl. مُدُن
قَرْيَة|qarya|village|pl. قُرًى
إِيجَار|ījār|loyer, location|
سَكَنَ|sakana|il a habité|présent : يَسْكُنُ
نَظَّفَ|naẓẓafa|il a nettoyé|présent : يُنَظِّفُ
رَتَّبَ|rattaba|il a rangé|présent : يُرَتِّبُ
فَتَحَ|fataḥa|il a ouvert|présent : يَفْتَحُ
أَغْلَقَ|aghlaqa|il a fermé|présent : يُغْلِقُ
جَلَسَ|jalasa|il s'est assis|présent : يَجْلِسُ
نَامَ|nāma|il a dormi|présent : يَنَامُ
اِسْتَيْقَظَ|istayqaẓa|il s'est réveillé|présent : يَسْتَيْقِظُ
أَهْلًا وَسَهْلًا|ahlan wa-sahlan|bienvenue|réponse : أَهْلًا بِكَ
تَفَضَّلْ|tafaḍḍal|je t'en prie, entre|fém. تَفَضَّلِي
بَيْتِي بَيْتُكَ|baytī baytuk|fais comme chez toi|litt. « ma maison est ta maison »
`);

/* ───────── VERBES ───────── */
V('Verbes', `
كَانَ|kāna|être (au passé), il était|présent : يَكُونُ
فَعَلَ|faʿala|faire|présent : يَفْعَلُ — racine modèle ف ع ل
عَمِلَ|ʿamila|travailler|présent : يَعْمَلُ
دَرَسَ|darasa|étudier|présent : يَدْرُسُ
تَعَلَّمَ|taʿallama|apprendre|présent : يَتَعَلَّمُ
عَلَّمَ|ʿallama|enseigner|présent : يُعَلِّمُ
فَهِمَ|fahima|comprendre|présent : يَفْهَمُ
حَفِظَ|ḥafiẓa|apprendre par cœur, garder|présent : يَحْفَظُ
نَسِيَ|nasiya|oublier|présent : يَنْسَى
تَذَكَّرَ|tadhakkara|se souvenir|présent : يَتَذَكَّرُ
فَكَّرَ|fakkara|penser, réfléchir|présent : يُفَكِّرُ
ظَنَّ|ẓanna|croire, supposer|présent : يَظُنُّ
أَرَادَ|arāda|vouloir|présent : يُرِيدُ
اِسْتَطَاعَ|istaṭāʿa|pouvoir|présent : يَسْتَطِيعُ
أَمْكَنَ|amkana|être possible|يُمْكِنُ = il est possible
اِحْتَاجَ|iḥtāja|avoir besoin|présent : يَحْتَاجُ إِلَى
سَأَلَ|saʾala|demander, poser une question|présent : يَسْأَلُ
أَجَابَ|ajāba|répondre|présent : يُجِيبُ
تَكَلَّمَ|takallama|parler|présent : يَتَكَلَّمُ
تَحَدَّثَ|taḥaddatha|discuter, parler|présent : يَتَحَدَّثُ
نَادَى|nādā|appeler|présent : يُنَادِي
صَرَخَ|ṣarakha|crier|présent : يَصْرُخُ
ضَحِكَ|ḍaḥika|rire|présent : يَضْحَكُ
بَكَى|bakā|pleurer|présent : يَبْكِي
اِبْتَسَمَ|ibtasama|sourire|présent : يَبْتَسِمُ
نَظَرَ|naẓara|regarder|présent : يَنْظُرُ إِلَى
شَاهَدَ|shāhada|regarder (un film), observer|présent : يُشَاهِدُ
اِسْتَمَعَ|istamaʿa|écouter|présent : يَسْتَمِعُ إِلَى
لَمَسَ|lamasa|toucher|présent : يَلْمِسُ
شَمَّ|shamma|sentir (odeur)|présent : يَشُمُّ
ذَاقَ|dhāqa|goûter|présent : يَذُوقُ
مَشَى|mashā|marcher|présent : يَمْشِي
جَرَى|jarā|courir|présent : يَجْرِي
رَكَضَ|rakaḍa|courir|présent : يَرْكُضُ
قَفَزَ|qafaza|sauter|présent : يَقْفِزُ
سَبَحَ|sabaḥa|nager|présent : يَسْبَحُ
لَعِبَ|laʿiba|jouer|présent : يَلْعَبُ
رَقَصَ|raqaṣa|danser|présent : يَرْقُصُ
غَنَّى|ghannā|chanter|présent : يُغَنِّي
خَرَجَ|kharaja|sortir|présent : يَخْرُجُ
دَخَلَ|dakhala|entrer|présent : يَدْخُلُ
رَجَعَ|rajaʿa|revenir|présent : يَرْجِعُ
عَادَ|ʿāda|retourner, revenir|présent : يَعُودُ
وَصَلَ|waṣala|arriver|présent : يَصِلُ
سَافَرَ|sāfara|voyager|présent : يُسَافِرُ
رَكِبَ|rakiba|monter (dans un véhicule)|présent : يَرْكَبُ
نَزَلَ|nazala|descendre|présent : يَنْزِلُ
صَعِدَ|ṣaʿida|monter|présent : يَصْعَدُ
وَقَفَ|waqafa|s'arrêter, se lever|présent : يَقِفُ
قَامَ|qāma|se lever|présent : يَقُومُ
بَقِيَ|baqiya|rester|présent : يَبْقَى
اِنْتَظَرَ|intaẓara|attendre|présent : يَنْتَظِرُ
بَدَأَ|badaʾa|commencer|présent : يَبْدَأُ
أَنْهَى|anhā|terminer|présent : يُنْهِي
اِنْتَهَى|intahā|se terminer|présent : يَنْتَهِي
اِسْتَمَرَّ|istamarra|continuer|présent : يَسْتَمِرُّ
حَاوَلَ|ḥāwala|essayer|présent : يُحَاوِلُ
نَجَحَ|najaḥa|réussir|présent : يَنْجَحُ
فَشِلَ|fashila|échouer|présent : يَفْشَلُ
فَازَ|fāza|gagner (un match)|présent : يَفُوزُ
خَسِرَ|khasira|perdre|présent : يَخْسَرُ
وَجَدَ|wajada|trouver|présent : يَجِدُ
بَحَثَ|baḥatha|chercher|présent : يَبْحَثُ عَنْ
فَقَدَ|faqada|perdre (un objet)|présent : يَفْقِدُ
أَخَذَ|akhadha|prendre|présent : يَأْخُذُ
أَعْطَى|aʿṭā|donner|présent : يُعْطِي
وَضَعَ|waḍaʿa|poser, mettre|présent : يَضَعُ
حَمَلَ|ḥamala|porter|présent : يَحْمِلُ
رَمَى|ramā|jeter|présent : يَرْمِي
أَرْسَلَ|arsala|envoyer|présent : يُرْسِلُ
اِسْتَلَمَ|istalama|recevoir|présent : يَسْتَلِمُ
اِشْتَرَى|ishtarā|acheter|présent : يَشْتَرِي
بَاعَ|bāʿa|vendre|présent : يَبِيعُ
دَفَعَ|dafaʿa|payer, pousser|présent : يَدْفَعُ
كَلَّفَ|kallafa|coûter|présent : يُكَلِّفُ
اِسْتَعْمَلَ|istaʿmala|utiliser|présent : يَسْتَعْمِلُ
صَنَعَ|ṣanaʿa|fabriquer|présent : يَصْنَعُ
بَنَى|banā|construire|présent : يَبْنِي
كَسَرَ|kasara|casser|présent : يَكْسِرُ
أَصْلَحَ|aṣlaḥa|réparer|présent : يُصْلِحُ
غَسَلَ|ghasala|laver|présent : يَغْسِلُ
لَبِسَ|labisa|s'habiller, porter (un vêtement)|présent : يَلْبَسُ
خَلَعَ|khalaʿa|enlever (un vêtement)|présent : يَخْلَعُ
اِسْتَحَمَّ|istaḥamma|se doucher, se baigner|présent : يَسْتَحِمُّ
صَلَّى|ṣallā|prier|présent : يُصَلِّي
صَامَ|ṣāma|jeûner|présent : يَصُومُ
سَاعَدَ|sāʿada|aider|présent : يُسَاعِدُ
شَكَرَ|shakara|remercier|présent : يَشْكُرُ
اِعْتَذَرَ|iʿtadhara|s'excuser|présent : يَعْتَذِرُ
زَارَ|zāra|rendre visite|présent : يَزُورُ
اِسْتَقْبَلَ|istaqbala|accueillir|présent : يَسْتَقْبِلُ
قَابَلَ|qābala|rencontrer|présent : يُقَابِلُ
اِلْتَقَى|iltaqā|se retrouver|présent : يَلْتَقِي بِـ
عَاشَ|ʿāsha|vivre|présent : يَعِيشُ
مَاتَ|māta|mourir|présent : يَمُوتُ
وُلِدَ|wulida|naître|présent : يُولَدُ
كَبُرَ|kabura|grandir|présent : يَكْبُرُ
خَافَ|khāfa|avoir peur|présent : يَخَافُ مِنْ
فَرِحَ|fariḥa|se réjouir|présent : يَفْرَحُ
حَزِنَ|ḥazina|être triste|présent : يَحْزَنُ
غَضِبَ|ghaḍiba|se mettre en colère|présent : يَغْضَبُ
تَعِبَ|taʿiba|se fatiguer|présent : يَتْعَبُ
اِسْتَرَاحَ|istarāḥa|se reposer|présent : يَسْتَرِيحُ
أَحَسَّ|aḥassa|ressentir|présent : يُحِسُّ
شَعَرَ|shaʿara|ressentir|présent : يَشْعُرُ بِـ
صَدَّقَ|ṣaddaqa|croire (quelqu'un)|présent : يُصَدِّقُ
كَذَبَ|kadhaba|mentir|présent : يَكْذِبُ
وَعَدَ|waʿada|promettre|présent : يَعِدُ
سَمَحَ|samaḥa|permettre|présent : يَسْمَحُ
مَنَعَ|manaʿa|interdire, empêcher|présent : يَمْنَعُ
اِخْتَارَ|ikhtāra|choisir|présent : يَخْتَارُ
قَرَّرَ|qarrara|décider|présent : يُقَرِّرُ
فَضَّلَ|faḍḍala|préférer|présent : يُفَضِّلُ
كَرِهَ|kariha|détester|présent : يَكْرَهُ
تَرَكَ|taraka|laisser, quitter|présent : يَتْرُكُ
غَادَرَ|ghādara|partir, quitter un lieu|présent : يُغَادِرُ
هَرَبَ|haraba|s'enfuir|présent : يَهْرُبُ
سَكَتَ|sakata|se taire|présent : يَسْكُتُ
فَتَّشَ|fattasha|fouiller, inspecter|présent : يُفَتِّشُ
تَرْجَمَ|tarjama|traduire|présent : يُتَرْجِمُ — racine à 4 lettres
شَرَحَ|sharaḥa|expliquer|présent : يَشْرَحُ
كَرَّرَ|karrara|répéter|présent : يُكَرِّرُ
قَارَنَ|qārana|comparer|présent : يُقَارِنُ
عَدَّ|ʿadda|compter|présent : يَعُدُّ
حَسَبَ|ḥasaba|calculer|présent : يَحْسُبُ
رَبِحَ|rabiḥa|gagner (de l'argent)|présent : يَرْبَحُ
نَقَلَ|naqala|transporter, déplacer|présent : يَنْقُلُ
اِتَّصَلَ|ittaṣala|appeler (téléphone)|présent : يَتَّصِلُ بِـ
اِنْتَقَلَ|intaqala|déménager|présent : يَنْتَقِلُ
طَارَ|ṭāra|voler (dans les airs)|présent : يَطِيرُ
سَقَطَ|saqaṭa|tomber|présent : يَسْقُطُ
اِحْتَفَلَ|iḥtafala|célébrer|présent : يَحْتَفِلُ بِـ
هَنَّأَ|hannaʾa|féliciter|présent : يُهَنِّئُ
دَعَا|daʿā|inviter, invoquer|présent : يَدْعُو
أَمَرَ|amara|ordonner|présent : يَأْمُرُ
نَصَحَ|naṣaḥa|conseiller|présent : يَنْصَحُ
اِقْتَرَحَ|iqtaraḥa|proposer|présent : يَقْتَرِحُ
وَافَقَ|wāfaqa|être d'accord|présent : يُوَافِقُ عَلَى
رَفَضَ|rafaḍa|refuser|présent : يَرْفُضُ
قَبِلَ|qabila|accepter|présent : يَقْبَلُ
`);
})();
