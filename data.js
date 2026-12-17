/* ══════════════════════════════════════════
   DATA — ArabLearn
   LETTERS, COURSES, QCM_SERIES, VOCAB, CHAT_KB
   ══════════════════════════════════════════ */

const LETTERS = [
  { id:'alif', num:1, ar:'ا', name:'Alif', trans:'ā / ʾ',
    connect:false, group:'Non-connectante', dots:'',
    phon:'Voyelle longue "â" ou support de voyelle (hamza)',
    tip:'L\'alif ne se connecte jamais à la lettre qui suit (à gauche). Il porte les voyelles longues "â". En début de mot, il est souvent accompagné d\'une hamza (ء).',
    word:'أَسَد', wordMean:'lion', wordRead:'asad',
    color:'linear-gradient(135deg,#C9A227,#8B6F1A)' },

  { id:'ba', num:2, ar:'ب', name:'Bā', trans:'b',
    connect:true, group:'Groupe ب ت ث', dots:'1 point dessous',
    phon:'Comme "b" en français',
    tip:'1 point en dessous. Même forme de base que ت (2 points) et ث (3 points). Se connecte des deux côtés.',
    word:'بَيْت', wordMean:'maison', wordRead:'bayt',
    color:'linear-gradient(135deg,#E07A5F,#B8522E)' },

  { id:'ta', num:3, ar:'ت', name:'Tā', trans:'t',
    connect:true, group:'Groupe ب ت ث', dots:'2 points dessus',
    phon:'Comme "t" en français',
    tip:'2 points au-dessus. Même forme de base que ب et ث. Se connecte des deux côtés.',
    word:'تُفَّاحَة', wordMean:'pomme', wordRead:'tuffāḥa',
    color:'linear-gradient(135deg,#E07A5F,#B8522E)' },

  { id:'tha', num:4, ar:'ث', name:'Thā', trans:'th',
    connect:true, group:'Groupe ب ت ث', dots:'3 points dessus',
    phon:'Comme "th" anglais dans "think" (sourd)',
    tip:'3 points au-dessus. Son "th" sourd inexistant en français — comme dans "think" ou "three".',
    word:'ثَلَاثَة', wordMean:'trois', wordRead:'thalātha',
    color:'linear-gradient(135deg,#E07A5F,#B8522E)' },

  { id:'jim', num:5, ar:'ج', name:'Jīm', trans:'j',
    connect:true, group:'Groupe ج ح خ', dots:'1 point dessous',
    phon:'Comme "j" français ou "g" selon les pays',
    tip:'1 point en dessous. Même forme que ح (sans point) et خ (1 point dessus). Prononciation variable : "j" en arabe standard, "g" en Égypte.',
    word:'جَمَل', wordMean:'chameau', wordRead:'jamal',
    color:'linear-gradient(135deg,#2DD4BF,#1D8A80)' },

  { id:'ha_gut', num:6, ar:'ح', name:'Ḥā', trans:'ḥ',
    connect:true, group:'Groupe ج ح خ', dots:'sans point',
    phon:'"H" guttural profond, venant du pharynx',
    tip:'Aucun point. Son guttural profond — plus intense que le "h" aspiré. Différent de ه (hā doux). Vient du fond de la gorge.',
    word:'حَلِيب', wordMean:'lait', wordRead:'ḥalīb',
    color:'linear-gradient(135deg,#2DD4BF,#1D8A80)' },

  { id:'kha', num:7, ar:'خ', name:'Khā', trans:'kh',
    connect:true, group:'Groupe ج ح خ', dots:'1 point dessus',
    phon:'Comme "ch" espagnol/allemand (Bach)',
    tip:'1 point au-dessus. Ressemble au "r" parisien guttural ou au "ch" de "Bach" en allemand.',
    word:'خُبْز', wordMean:'pain', wordRead:'khubz',
    color:'linear-gradient(135deg,#2DD4BF,#1D8A80)' },

  { id:'dal', num:8, ar:'د', name:'Dāl', trans:'d',
    connect:false, group:'Non-connectante', dots:'',
    phon:'Comme "d" en français',
    tip:'Ne se connecte pas à la lettre suivante (gauche). Même forme que ذ, différencié par l\'absence de point.',
    word:'دَرْس', wordMean:'leçon', wordRead:'dars',
    color:'linear-gradient(135deg,#C9A227,#8B6F1A)' },

  { id:'dhal', num:9, ar:'ذ', name:'Dhāl', trans:'dh',
    connect:false, group:'Non-connectante', dots:'1 point dessus',
    phon:'Comme "th" anglais dans "the" (sonore)',
    tip:'1 point au-dessus du dāl. "dh" sonore comme dans "the" (anglais). Ne se connecte pas à gauche.',
    word:'ذَهَب', wordMean:'or (métal)', wordRead:'dhahab',
    color:'linear-gradient(135deg,#C9A227,#8B6F1A)' },

  { id:'ra', num:10, ar:'ر', name:'Rā', trans:'r',
    connect:false, group:'Non-connectante', dots:'',
    phon:'"r" roulé (comme en espagnol)',
    tip:'Ne se connecte pas à gauche. Le "r" arabe est légèrement roulé, proche de l\'espagnol. Même forme que ز, sans le point.',
    word:'رَأْس', wordMean:'tête', wordRead:'raʾs',
    color:'linear-gradient(135deg,#C9A227,#8B6F1A)' },

  { id:'zay', num:11, ar:'ز', name:'Zāy', trans:'z',
    connect:false, group:'Non-connectante', dots:'1 point dessus',
    phon:'Comme "z" en français',
    tip:'1 point au-dessus du rā. Ne se connecte pas à gauche. Seul le point distingue ز de ر.',
    word:'زَيْت', wordMean:'huile', wordRead:'zayt',
    color:'linear-gradient(135deg,#C9A227,#8B6F1A)' },

  { id:'sin', num:12, ar:'س', name:'Sīn', trans:'s',
    connect:true, group:'Groupe س ش', dots:'sans point',
    phon:'Comme "s" en français',
    tip:'Trois dents caractéristiques. Même forme que ش (3 points). À ne pas confondre avec ص (emphatique).',
    word:'سَمَاء', wordMean:'ciel', wordRead:'samāʾ',
    color:'linear-gradient(135deg,#2D6A9F,#1A3A5C)' },

  { id:'shin', num:13, ar:'ش', name:'Shīn', trans:'sh',
    connect:true, group:'Groupe س ش', dots:'3 points dessus',
    phon:'Comme "ch" en français (chat)',
    tip:'3 points au-dessus du sīn. Le "sh" est exactement comme "ch" en français.',
    word:'شَمْس', wordMean:'soleil', wordRead:'shams',
    color:'linear-gradient(135deg,#2D6A9F,#1A3A5C)' },

  { id:'sad', num:14, ar:'ص', name:'Ṣād', trans:'ṣ',
    connect:true, group:'Emphatique', dots:'',
    phon:'"s" emphatique — pharyngalisé',
    tip:'Version "lourde" du sīn. Prononcez le "s" avec la langue vers l\'arrière et la bouche plus ouverte. Rend les voyelles voisines plus graves.',
    word:'صَبَاح', wordMean:'matin', wordRead:'ṣabāḥ',
    color:'linear-gradient(135deg,#8E6DC8,#6446A0)' },

  { id:'dad', num:15, ar:'ض', name:'Ḍād', trans:'ḍ',
    connect:true, group:'Emphatique', dots:'1 point dessus',
    phon:'"d" emphatique — pharyngalisé',
    tip:'L\'arabe est appelé "لُغَةُ الضَّاد" (la langue du ḍād). Son emphatique emblématique, unique à l\'arabe littéral.',
    word:'ضَوْء', wordMean:'lumière', wordRead:'ḍawʾ',
    color:'linear-gradient(135deg,#8E6DC8,#6446A0)' },

  { id:'ta_emp', num:16, ar:'ط', name:'Ṭā', trans:'ṭ',
    connect:true, group:'Emphatique', dots:'',
    phon:'"t" emphatique — pharyngalisé',
    tip:'Version "lourde" du tā. Se distingue clairement à l\'oreille dans les mots arabes.',
    word:'طَفْل', wordMean:'enfant', wordRead:'ṭifl',
    color:'linear-gradient(135deg,#8E6DC8,#6446A0)' },

  { id:'dha_emp', num:17, ar:'ظ', name:'Ẓā', trans:'ẓ',
    connect:true, group:'Emphatique', dots:'1 point dessus',
    phon:'"dh" emphatique — pharyngalisé',
    tip:'Version emphatique du dhāl. Son très spécifique à l\'arabe classique, rare dans les dialectes modernes.',
    word:'ظَهْر', wordMean:'dos / midi', wordRead:'ẓahr',
    color:'linear-gradient(135deg,#8E6DC8,#6446A0)' },

  { id:'ayn', num:18, ar:'ع', name:'ʿAyn', trans:'ʿ',
    connect:true, group:'Groupe ع غ', dots:'sans point',
    phon:'Constriction pharyngale sonore',
    tip:'L\'un des sons les plus caractéristiques de l\'arabe. Contraction de la gorge — son "étranglé". Indispensable à distinguer de la simple voyelle.',
    word:'عَيْن', wordMean:'œil / source', wordRead:'ʿayn',
    color:'linear-gradient(135deg,#C05A3A,#8A2E18)' },

  { id:'ghayn', num:19, ar:'غ', name:'Ghayn', trans:'gh',
    connect:true, group:'Groupe ع غ', dots:'1 point dessus',
    phon:'Comme un "r" parisien guttural',
    tip:'1 point au-dessus de ع. Ressemble au "r" grasseyé parisien ou au "ch" guttural allemand (Bach). Même forme que ع.',
    word:'غُرْفَة', wordMean:'chambre', wordRead:'ghurfa',
    color:'linear-gradient(135deg,#C05A3A,#8A2E18)' },

  { id:'fa', num:20, ar:'ف', name:'Fā', trans:'f',
    connect:true, group:'Groupe ف ق', dots:'1 point dessus',
    phon:'Comme "f" en français',
    tip:'1 point au-dessus. Même forme de base que ق (2 points). Se connecte des deux côtés.',
    word:'فَتَاة', wordMean:'jeune fille', wordRead:'fatāh',
    color:'linear-gradient(135deg,#2D8A6F,#1A5C48)' },

  { id:'qaf', num:21, ar:'ق', name:'Qāf', trans:'q',
    connect:true, group:'Groupe ف ق', dots:'2 points dessus',
    phon:'"k" profond du fond de la gorge (vélaire)',
    tip:'2 points au-dessus. Prononcez un "k" très profond, du fond de la gorge — son inexistant en français.',
    word:'قَمَر', wordMean:'lune', wordRead:'qamar',
    color:'linear-gradient(135deg,#2D8A6F,#1A5C48)' },

  { id:'kaf', num:22, ar:'ك', name:'Kāf', trans:'k',
    connect:true, group:'Kāf', dots:'',
    phon:'Comme "k" en français',
    tip:'Ressemble à un "L" couché avec une diagonale intérieure. Se connecte des deux côtés.',
    word:'كِتَاب', wordMean:'livre', wordRead:'kitāb',
    color:'linear-gradient(135deg,#3A6BB8,#1A3A8A)' },

  { id:'lam', num:23, ar:'ل', name:'Lām', trans:'l',
    connect:true, group:'Lām', dots:'',
    phon:'Comme "l" en français',
    tip:'La combinaison لا (lam + alif) forme une ligature obligatoire : ﻻ. Cette forme spéciale doit toujours être utilisée.',
    word:'لَيْل', wordMean:'nuit', wordRead:'layl',
    color:'linear-gradient(135deg,#3A6BB8,#1A3A8A)' },

  { id:'mim', num:24, ar:'م', name:'Mīm', trans:'m',
    connect:true, group:'Mīm', dots:'',
    phon:'Comme "m" en français',
    tip:'Ressemble à une petite spirale ou un escargot. Se connecte des deux côtés.',
    word:'مَاء', wordMean:'eau', wordRead:'māʾ',
    color:'linear-gradient(135deg,#3A6BB8,#1A3A8A)' },

  { id:'nun', num:25, ar:'ن', name:'Nūn', trans:'n',
    connect:true, group:'Nūn', dots:'1 point dessus',
    phon:'Comme "n" en français',
    tip:'1 point au-dessus, forme de cuvette. À ne pas confondre avec ب (1 point dessous).',
    word:'نَجْم', wordMean:'étoile', wordRead:'najm',
    color:'linear-gradient(135deg,#3A6BB8,#1A3A8A)' },

  { id:'ha2', num:26, ar:'ه', name:'Hā', trans:'h',
    connect:true, group:'Hā', dots:'',
    phon:'"h" aspiré doux (comme en anglais)',
    tip:'"h" doux, aspiré sans frottement. Différent de ح (ḥā guttural). Sa forme change selon sa position dans le mot.',
    word:'هَوَاء', wordMean:'air / vent', wordRead:'hawāʾ',
    color:'linear-gradient(135deg,#3A6BB8,#1A3A8A)' },

  { id:'waw', num:27, ar:'و', name:'Wāw', trans:'w / ū',
    connect:false, group:'Non-connectante', dots:'',
    phon:'"w" semi-voyelle ou voyelle longue "ū"',
    tip:'Double rôle : consonne "w" (comme dans "oui") ou voyelle longue "ū". Ne se connecte jamais à gauche.',
    word:'وَلَد', wordMean:'garçon / enfant', wordRead:'walad',
    color:'linear-gradient(135deg,#C9A227,#8B6F1A)' },

  { id:'ya', num:28, ar:'ي', name:'Yā', trans:'y / ī',
    connect:true, group:'Yā', dots:'2 points dessous (final)',
    phon:'"y" semi-voyelle ou voyelle longue "ī"',
    tip:'Double rôle : consonne "y" ou voyelle longue "ī". Porte 2 points dessous en position finale, qui disparaissent souvent en milieu de mot.',
    word:'يَد', wordMean:'main', wordRead:'yad',
    color:'linear-gradient(135deg,#3A6BB8,#1A3A8A)' }
];

const COURSES = [
  /* ── NIVEAU ENFANT ── */
  { id:'e1', level:'enfant', color:'linear-gradient(135deg,#C9A227,#8B6F1A)', icon:'🔤',
    label:'Leçon 1 · Enfant', title:'L\'alphabet arabe', subtitle:'Les 28 lettres et leurs groupes',
    blocks:[
      {t:'lead', v:'L\'arabe s\'écrit de droite à gauche. Son alphabet compte 28 lettres — toutes consonnes ou semi-voyelles. Pas de majuscules !'},
      {t:'h2', v:'Comment fonctionne l\'alphabet arabe ?'},
      {t:'p', v:'L\'arabe s\'écrit et se lit de droite à gauche. L\'alphabet comporte 28 lettres. La plupart représentent des consonnes ; les voyelles courtes sont des petits signes ajoutés au-dessus ou en dessous des lettres. Dans les livres pour enfants et le Coran, ces signes sont écrits. Dans les textes courants, ils sont omis.'},
      {t:'callout', label:'Astuce', v:'Imagine que tu lis un livre à l\'envers — commence par la page de droite et lis vers la gauche !'},
      {t:'h2', v:'Les lettres qui se "tiennent la main"'},
      {t:'p', v:'La plupart des lettres arabes se connectent à leurs voisines, comme une écriture cursive. Cela change légèrement leur forme selon leur position dans le mot. Mais 6 lettres spéciales refusent de se connecter à gauche : ا (alif), د (dāl), ذ (dhāl), ر (rā), ز (zāy), و (wāw). Retiens-les — elles sont importantes !'},
      {t:'table', rows:[['Lettre','Nom','Son'],['ا','Alif','ā / ʾ'],['ب','Bā','b'],['ت','Tā','t'],['ث','Thā','th'],['ج','Jīm','j'],['ح','Ḥā','ḥ'],['خ','Khā','kh'],['د','Dāl','d'],['ر','Rā','r'],['و','Wāw','w']]},
      {t:'h2', v:'Les familles de lettres'},
      {t:'p', v:'Beaucoup de lettres arabes partagent la même forme de base. Seul le nombre et la position des points les différencient. Par exemple : ب (1 point dessous), ت (2 points dessus), ث (3 points dessus) — même forme, sonorités différentes !'},
      {t:'li', v:'ب ت ث — même forme, points différents'},
      {t:'li', v:'ج ح خ — même forme, points différents'},
      {t:'li', v:'س ش — même forme, 0 ou 3 points'},
      {t:'li', v:'ص ض — même forme, 0 ou 1 point'},
      {t:'callout', label:'À retenir', v:'28 lettres · De droite à gauche · 6 lettres non-connectantes : ا د ذ ر ز و'}
    ]
  },

  { id:'e2', level:'enfant', color:'linear-gradient(135deg,#2DD4BF,#1D8A80)', icon:'🔊',
    label:'Leçon 2 · Enfant', title:'Les voyelles courtes', subtitle:'Fatha, kasra et damma',
    blocks:[
      {t:'lead', v:'Les voyelles courtes en arabe sont des petits signes ajoutés aux lettres. Elles s\'appellent "harakat" (حَرَكَات), ce qui signifie "mouvements".'},
      {t:'h2', v:'Les trois voyelles courtes'},
      {t:'p', v:'En arabe, il n\'y a que 3 voyelles courtes. Elles s\'écrivent comme de petits signes au-dessus ou en dessous des consonnes. Dans les textes pour débutants, elles sont toujours présentes. Elles sont indispensables pour savoir comment prononcer les mots correctement.'},
      {t:'table', rows:[['Signe','Nom','Son','Exemple'],['ـَ','Fatha','a (comme dans "chat")','كَ = ka'],['ـِ','Kasra','i (comme dans "vie")','كِ = ki'],['ـُ','Damma','u (comme dans "lune")','كُ = ku']]},
      {t:'h2', v:'Le sukun — la consonne sans voyelle'},
      {t:'p', v:'Le sukun (ـْ) est un petit cercle placé au-dessus d\'une lettre. Il indique qu\'il n\'y a PAS de voyelle après cette consonne. C\'est une consonne "fermée" ou "au repos".'},
      {t:'callout', label:'Exemple', v:'بَيْت (bayt = maison) : بَ (ba) + يْ (y fermé) + ت (t) → "bayt"'},
      {t:'h2', v:'Les voyelles longues'},
      {t:'p', v:'Les voyelles longues s\'écrivent avec les lettres ا (pour "ā"), و (pour "ū") et ي (pour "ī"). Elles durent deux fois plus longtemps que les voyelles courtes.'},
      {t:'table', rows:[['Lettre','Son long','Exemple','Signification'],['ا','ā (long a)','كِتَاب','livre'],['و','ū (long u)','نُور','lumière'],['ي','ī (long i)','كَبِير','grand']]},
      {t:'callout', label:'Astuce', v:'Les voyelles longues, c\'est comme appuyer 2 secondes sur la voyelle au lieu d\'une !'}
    ]
  },

  { id:'e3', level:'enfant', color:'linear-gradient(135deg,#E07A5F,#B8522E)', icon:'👨‍👩‍👧',
    label:'Leçon 3 · Enfant', title:'Ma famille — أُسْرَتِي', subtitle:'Vocabulaire de la famille et phrases simples',
    blocks:[
      {t:'lead', v:'La famille en arabe, c\'est أُسْرَة (usra). Apprendre à nommer sa famille est l\'une des premières choses à faire en arabe !'},
      {t:'h2', v:'Les membres de la famille'},
      {t:'table', rows:[['Arabe','Lecture','Français'],['أَب','ab','père'],['أُمّ','umm','mère'],['أَخ','akh','frère'],['أُخْت','ukht','sœur'],['جَدّ','jadd','grand-père'],['جَدَّة','jadda','grand-mère'],['عَمّ','ʿamm','oncle (paternel)'],['خَال','khāl','oncle (maternel)'],['ابْن','ibn','fils'],['بِنْت','bint','fille / enfant fille']]},
      {t:'h2', v:'Mes premières phrases'},
      {t:'p', v:'En arabe, il n\'y a pas de verbe "être" au présent ! On dit simplement : sujet + complément.'},
      {t:'table', rows:[['Arabe','Lecture','Français'],['هَذَا أَبِي','hādhā abī','c\'est mon père'],['هَذِهِ أُمِّي','hādhihi ummī','c\'est ma mère'],['أَنَا وَلَد','anā walad','je suis un garçon'],['أَنَا بِنْت','anā bint','je suis une fille'],['اِسْمِي...','ismī...','mon prénom c\'est...']]},
      {t:'callout', label:'À savoir', v:'"أَنَا" signifie "je / moi". C\'est l\'un des premiers mots à connaître !'},
      {t:'h2', v:'Le pronom possessif : "mon/ma"'},
      {t:'p', v:'Pour dire "mon" ou "ma", on ajoute la lettre ي (yā) à la fin du mot. Exemples : أَب (père) → أَبِي (mon père) ; أُمّ (mère) → أُمِّي (ma mère).'}
    ]
  },

  { id:'e4', level:'enfant', color:'linear-gradient(135deg,#8E6DC8,#6446A0)', icon:'🔢',
    label:'Leçon 4 · Enfant', title:'Les chiffres — الأَرْقَام', subtitle:'Compter de 1 à 10 en arabe',
    blocks:[
      {t:'lead', v:'Les chiffres que l\'on utilise en Occident (1, 2, 3…) viennent de l\'arabe ! En arabe moderne, on utilise les chiffres "arabes-indiens" : ١٢٣…'},
      {t:'h2', v:'Les chiffres de 1 à 10'},
      {t:'table', rows:[['Chiffre arabe','Chiffre occidental','Mot arabe','Lecture'],['١','1','وَاحِد','wāḥid'],['٢','2','اِثْنَان','ithnān'],['٣','3','ثَلَاثَة','thalātha'],['٤','4','أَرْبَعَة','arbaʿa'],['٥','5','خَمْسَة','khamsa'],['٦','6','سِتَّة','sitta'],['٧','7','سَبْعَة','sabʿa'],['٨','8','ثَمَانِيَة','thamāniya'],['٩','9','تِسْعَة','tisʿa'],['١٠','10','عَشَرَة','ʿashara']]},
      {t:'h2', v:'Compter à voix haute'},
      {t:'p', v:'Pour compter, enchaîne : وَاحِد، اِثْنَان، ثَلَاثَة، أَرْبَعَة، خَمْسَة، سِتَّة، سَبْعَة، ثَمَانِيَة، تِسْعَة، عَشَرَة !'},
      {t:'callout', label:'Astuce', v:'ثَلَاثَة (thalātha = 3) contient la lettre ث — le son "th" qu\'on a appris ! Pratique pour mémoriser.'},
      {t:'h2', v:'Les nombres en phrases'},
      {t:'table', rows:[['Arabe','Lecture','Français'],['عِنْدِي ثَلَاثَة أَقْلَام','ʿindī thalātha aqlām','j\'ai trois crayons'],['كَمْ عُمْرُكَ؟','kam ʿumruk?','quel âge as-tu ?'],['عُمْرِي...سَنَة','ʿumrī... sana','j\'ai... ans']]}
    ]
  },

  { id:'e5', level:'enfant', color:'linear-gradient(135deg,#2D8A6F,#1A5C48)', icon:'🎨',
    label:'Leçon 5 · Enfant', title:'Les couleurs et le quotidien', subtitle:'الأَلْوَان وَالْحَيَاة اليَوْمِيَّة',
    blocks:[
      {t:'lead', v:'Les couleurs te permettront de faire tes premières descriptions en arabe. C\'est une étape clé : une fois que tu sais dire "une voiture rouge" ou "le ciel bleu", tu peux décrire le monde entier autour de toi !'},

      {t:'h2', v:'Les couleurs — الأَلْوَان'},
      {t:'p', v:'En arabe, le mot "couleur" est لَوْن (lawn), pluriel أَلْوَان (alwān). Voici les 8 couleurs de base, toutes à la forme masculine :'},
      {t:'arTable', head:['Arabe','Lecture','Français','Astuce mnémo'],
        rows:[
          ['أَحْمَر','aḥmar','rouge','Pense à "achmar" → rouge comme une pomme 🍎'],
          ['أَزْرَق','azraq','bleu','Azraq → bleu comme le ciel أَزْرَق comme "azure"'],
          ['أَخْضَر','akhḍar','vert','Akhḍar → vert comme la nature (kh = son guttural)'],
          ['أَصْفَر','aṣfar','jaune','Aṣfar → jaune comme le soleil ☀️'],
          ['أَبْيَض','abyaḍ','blanc','Abyaḍ → blanc, la lettre ض est unique à l\'arabe'],
          ['أَسْوَد','aswad','noir','Aswad → noir, même racine que "sawda" (noir intense)'],
          ['بُرْتُقَالِي','burtuqālī','orange','Du mot "burtuqāl" = orange (le fruit) 🍊'],
          ['بَنَفْسَجِي','banafsajī','violet','Du mot "banafsaj" = violette (la fleur) 💜'],
        ]},

      {t:'h2', v:'Masculin et féminin — une règle essentielle'},
      {t:'p', v:'En arabe, TOUTES les couleurs s\'accordent avec le genre du nom qu\'elles décrivent. La forme masculine et la forme féminine sont différentes. C\'est comme en français (blanc / blanche), mais avec une règle très régulière.'},
      {t:'arTable', head:['Masculin','Lecture','Féminin','Lecture'],
        rows:[
          ['أَحْمَر','aḥmar','حَمْرَاء','ḥamrāʾ'],
          ['أَزْرَق','azraq','زَرْقَاء','zarqāʾ'],
          ['أَخْضَر','akhḍar','خَضْرَاء','khaḍrāʾ'],
          ['أَصْفَر','aṣfar','صَفْرَاء','ṣafrāʾ'],
          ['أَبْيَض','abyaḍ','بَيْضَاء','bayḍāʾ'],
          ['أَسْوَد','aswad','سَوْدَاء','sawdāʾ'],
        ]},
      {t:'callout', label:'La règle du féminin', v:'La forme féminine de la plupart des couleurs se construit sur le schéma فَعْلَاء (faʿlāʾ). Tu retires le أ initial et tu ajoutes اء à la fin. Exemple : أَحْمَر → حَمْرَاء.'},

      {t:'h2', v:'L\'adjectif se place APRÈS le nom'},
      {t:'p', v:'En arabe, contrairement au français, l\'adjectif vient toujours après le nom. Et les deux doivent s\'accorder en genre ET en article (défini/indéfini).'},
      {t:'ex', ar:'قَلَمٌ أَزْرَقُ', read:'qalamun azraqu', fr:'un stylo bleu (masc. indéfini)'},
      {t:'ex', ar:'الْقَلَمُ الْأَزْرَقُ', read:'al-qalamu l-azraqu', fr:'le stylo bleu (masc. défini)'},
      {t:'ex', ar:'سَيَّارَةٌ حَمْرَاءُ', read:'sayyāratun ḥamrāʾu', fr:'une voiture rouge (fém. indéfini)'},
      {t:'ex', ar:'الْبَيْتُ الْأَبْيَضُ', read:'al-baytu l-abyaḍu', fr:'la maison blanche (masc. défini)'},
      {t:'danger', label:'Erreur fréquente', v:'Ne jamais mettre l\'adjectif avant le nom : ❌ أَزْرَق قَلَم. Toujours après : ✅ قَلَم أَزْرَق (stylo bleu).'},

      {t:'h2', v:'Objets du quotidien — أَشْيَاء يَوْمِيَّة'},
      {t:'p', v:'Voici le vocabulaire de base pour parler de ce qui t\'entoure. Apprends aussi si chaque mot est masculin (م) ou féminin (ف) — cela détermine quelle forme de couleur tu utiliseras.'},
      {t:'arTable', head:['Arabe','Lecture','Français','Genre'],
        rows:[
          ['كِتَاب','kitāb','livre','م (masc.)'],
          ['قَلَم','qalam','stylo / crayon','م (masc.)'],
          ['حَقِيبَة','ḥaqība','sac','ف (fém.)'],
          ['مَدْرَسَة','madrasa','école','ف (fém.)'],
          ['بَيْت','bayt','maison','م (masc.)'],
          ['سَيَّارَة','sayyāra','voiture','ف (fém.)'],
          ['شَجَرَة','shajara','arbre','ف (fém.)'],
          ['سَمَاء','samāʾ','ciel','ف (fém.)'],
          ['شَمْس','shams','soleil','ف (fém.)'],
          ['قَمَر','qamar','lune','م (masc.)'],
          ['بَحْر','baḥr','mer','م (masc.)'],
          ['زَهْرَة','zahra','fleur','ف (fém.)'],
        ]},

      {t:'h2', v:'Combinons couleurs + objets'},
      {t:'p', v:'Maintenant applique la règle : si l\'objet est masculin → couleur masculine, si féminin → couleur féminine.'},
      {t:'practice', title:'Phrases à lire et mémoriser', items:[
        {ar:'كِتَابٌ أَخْضَرُ', read:'kitābun akhḍaru', fr:'un livre vert'},
        {ar:'سَيَّارَةٌ زَرْقَاءُ', read:'sayyāratun zarqāʾu', fr:'une voiture bleue'},
        {ar:'زَهْرَةٌ حَمْرَاءُ', read:'zahratun ḥamrāʾu', fr:'une fleur rouge'},
        {ar:'الشَّمْسُ صَفْرَاءُ', read:'ash-shamsu ṣafrāʾu', fr:'le soleil est jaune'},
        {ar:'السَّمَاءُ زَرْقَاءُ', read:'as-samāʾu zarqāʾu', fr:'le ciel est bleu'},
        {ar:'الْقَمَرُ أَبْيَضُ', read:'al-qamaru abyaḍu', fr:'la lune est blanche'},
      ]},

      {t:'h2', v:'Le verbe "être" — absent au présent !'},
      {t:'p', v:'En arabe, le verbe "être" (être, est, sont) ne s\'écrit PAS au présent ! Une phrase nominale suffit. "Le ciel est bleu" = السَّمَاء زَرْقَاء (littéralement : "le ciel — bleu").'},
      {t:'callout', label:'Phrase nominale', v:'Sujet + adjectif suffit pour exprimer "être". Il n\'y a pas de verbe "est" écrit : السَّمَاءُ زَرْقَاءُ = le ciel [est] bleu. C\'est une des grandes différences avec le français.'},

      {t:'h2', v:'Mini-dialogue — De quelle couleur est... ?'},
      {t:'ex', ar:'مَا لَوْنُ السَّيَّارَة ؟', read:'mā lawnu s-sayyāra?', fr:'De quelle couleur est la voiture ?'},
      {t:'ex', ar:'السَّيَّارَةُ حَمْرَاءُ.', read:'as-sayyāratu ḥamrāʾu.', fr:'La voiture est rouge.'},
      {t:'ex', ar:'مَا لَوْنُ الْكِتَاب ؟', read:'mā lawnu l-kitāb?', fr:'De quelle couleur est le livre ?'},
      {t:'ex', ar:'الْكِتَابُ أَخْضَرُ.', read:'al-kitābu akhḍaru.', fr:'Le livre est vert.'},
      {t:'callout', label:'À retenir', v:'"مَا لَوْنُ...؟" (mā lawnu?) = De quelle couleur est... ? C\'est ta première vraie question-description en arabe !'},
    ]
  },

  /* ── NIVEAU ADULTE ── */
  { id:'a1', level:'adulte', color:'linear-gradient(135deg,#1A3A5C,#0D2035)', icon:'✍️',
    label:'Leçon 1 · Adulte', title:'Le système graphique arabe', subtitle:'Écriture, formes et connectivité',
    blocks:[
      {t:'lead', v:'Comprendre le système graphique de l\'arabe est la clé pour lire et écrire. Il repose sur quelques règles simples mais essentielles.'},
      {t:'h2', v:'Une écriture cursive et droite-à-gauche'},
      {t:'p', v:'L\'arabe s\'écrit et se lit de droite à gauche. C\'est une écriture entièrement cursive : dans un mot, les lettres sont toujours liées les unes aux autres, sauf lorsqu\'une lettre non-connectante brise la chaîne. Il n\'existe pas de majuscules.'},
      {t:'h2', v:'Les 4 formes contextuelles de chaque lettre'},
      {t:'p', v:'La plupart des lettres arabes ont 4 formes légèrement différentes selon leur position dans le mot : isolée (seule), initiale (début de mot), médiane (milieu) et finale (fin de mot). La forme de base reste reconnaissable, seules les ligatures changent.'},
      {t:'table', rows:[['Position','Description','Exemple avec ب'],['Isolée','Lettre seule','ب'],['Initiale','Début du mot','بـ'],['Médiane','Milieu du mot','ـبـ'],['Finale','Fin du mot','ـب']]},
      {t:'h2', v:'Les 6 lettres non-connectantes'},
      {t:'p', v:'Six lettres ne se connectent jamais à la lettre qui les suit (à leur gauche) : ا (alif), د (dāl), ذ (dhāl), ر (rā), ز (zāy), و (wāw). Après l\'une d\'elles, la lettre suivante reprend une forme initiale (ou isolée).'},
      {t:'callout', label:'Moyen mnémotechnique', v:'"اِذْكُرْ زَوْجَ أَذْكِيَاء" — les initiales de cette phrase donnent les 6 lettres non-connectantes : ا ذ ز أ ذ ك... Non, voici mieux : retiens simplement le groupe ا د ذ ر ز و. 6 lettres, pas plus.'},
      {t:'h2', v:'La ligature obligatoire لا'},
      {t:'p', v:'La combinaison لا (lām + alif) forme toujours une ligature spéciale obligatoire : ﻻ. Vous la rencontrerez très souvent, notamment dans لَا (non / pas) et الله (Allah).'},
      {t:'danger', label:'À ne pas confondre', v:'ل + ا = ﻻ (ligature obligatoire). Ne jamais écrire ces deux lettres séparément dans un mot.'}
    ]
  },

  { id:'a2', level:'adulte', color:'linear-gradient(135deg,#2D6A9F,#1A3A5C)', icon:'🔊',
    label:'Leçon 2 · Adulte', title:'Les harakat — le système vocalique', subtitle:'Fatha, kasra, damma, tanwīn, shadda, sukun',
    blocks:[
      {t:'lead', v:'Les harakat (حَرَكَات) sont les signes vocaliques courts. Maîtriser ces 6 signes permet de lire n\'importe quel texte arabe vocalisé.'},
      {t:'h2', v:'Les 3 voyelles courtes'},
      {t:'table', rows:[['Signe','Nom','Son','Exemple'],['ـَ','Fatha','a court','كَتَبَ (kataba) = il a écrit'],['ـِ','Kasra','i court','كِتَاب (kitāb) = livre'],['ـُ','Damma','u court','كُتُب (kutub) = livres']]},
      {t:'h2', v:'Le sukun et la shadda'},
      {t:'table', rows:[['Signe','Nom','Rôle','Exemple'],['ـْ','Sukun','Absence de voyelle — consonne fermée','بَيْت (bayt) = maison'],['ـّ','Shadda','Gémination — la consonne est doublée','مُحَمَّد (Muḥammad)']]},
      {t:'h2', v:'Le tanwīn — la nunation'},
      {t:'p', v:'Le tanwīn est un "n" final ajouté à certains mots indéfinis non déterminés par l\'article. Il se note par un doublement du signe vocalique.'},
      {t:'table', rows:[['Signe','Nom','Son','Exemple'],['ـً','Fathatan','-an final','كِتَاباً (kitāban) = un livre (accusatif)'],['ـٍ','Kasratan','-in final','كِتَابٍ (kitābin) = d\'un livre (génitif)'],['ـٌ','Dammatan','-un final','كِتَابٌ (kitābun) = un livre (nominatif)']]},
      {t:'callout', label:'Conseil pratique', v:'Dans les textes courants, les harakat sont omis. Seuls les textes religieux, les livres pour enfants et les cours de langue les écrivent systématiquement.'},
      {t:'h2', v:'Les voyelles longues'},
      {t:'p', v:'Les 3 voyelles longues se notent avec les lettres : ا pour "ā", و pour "ū", ي pour "ī". Elles durent environ deux fois plus que les courtes — cela change souvent le sens du mot. Exemple : كَتَبَ (kataba, il a écrit) ≠ كَاتِب (kātib, écrivain).'}
    ]
  },

  { id:'a3', level:'adulte', color:'linear-gradient(135deg,#C9A227,#8B6F1A)', icon:'🌳',
    label:'Leçon 3 · Adulte', title:'La racine triconsonantique', subtitle:'Le cœur du système lexical arabe',
    blocks:[
      {t:'lead', v:'La racine triconsonantique est le concept le plus important de la langue arabe. Comprendre ce principe permet de deviner le sens de centaines de mots.'},
      {t:'h2', v:'Qu\'est-ce qu\'une racine ?'},
      {t:'p', v:'La quasi-totalité des mots arabes sont dérivés d\'une racine de 3 consonnes (parfois 4). Ces consonnes portent un sens de base. En changeant les voyelles et les affixes autour de ces consonnes, on crée des dizaines de mots différents — tous liés à ce sens central.'},
      {t:'h2', v:'Exemple : la racine ك-ت-ب (k-t-b)'},
      {t:'p', v:'Les consonnes ك ت ب sont liées à l\'idée d\'"écriture". À partir de cette seule racine, on peut former :'},
      {t:'table', rows:[['Mot arabe','Lecture','Signification'],['كَتَبَ','kataba','il a écrit (verbe)'],['كِتَاب','kitāb','livre (nom)'],['كَاتِب','kātib','écrivain (participe actif)'],['مَكْتُوب','maktūb','écrit / lettre (participe passif)'],['مَكْتَبَة','maktaba','bibliothèque / librairie'],['كُتُب','kutub','livres (pluriel)'],['كِتَابَة','kitāba','écriture (masdar/nom verbal)']]},
      {t:'callout', label:'Clé de déchiffrage', v:'Quand vous voyez un mot inconnu, essayez d\'en extraire les 3 consonnes de base. C\'est comme trouver la racine d\'un arbre — tout y revient.'},
      {t:'h2', v:'Autre exemple : ع-ل-م (ʿ-l-m) = connaissance'},
      {t:'table', rows:[['Mot arabe','Lecture','Signification'],['عَلِمَ','ʿalima','il a su / appris'],['عِلْم','ʿilm','science / connaissance'],['عَالِم','ʿālim','savant / scientifique'],['مُعَلِّم','muʿallim','enseignant'],['مَعْلُومَة','maʿlūma','information'],['عَالَم','ʿālam','monde / univers']]},
      {t:'h2', v:'Les schèmes (awzān)'},
      {t:'p', v:'Les schèmes sont des patterns vocaux (gabarits) qui s\'appliquent aux racines pour former des catégories de mots. Par exemple, le schème فَاعِل (fāʿil) donne toujours un participe actif (celui qui fait l\'action). Connaître les principaux schèmes multiplie votre vocabulaire de façon exponentielle.'}
    ]
  },

  { id:'a4', level:'adulte', color:'linear-gradient(135deg,#2D8A6F,#1A5C48)', icon:'⚖️',
    label:'Leçon 4 · Adulte', title:'Genre et nombre', subtitle:'Masculin, féminin, duel et pluriel',
    blocks:[
      {t:'lead', v:'L\'arabe distingue deux genres (masculin et féminin) et trois nombres (singulier, duel, pluriel). Ce système est régulier pour le duel, mais le pluriel peut être irrégulier.'},
      {t:'h2', v:'Le genre'},
      {t:'p', v:'La plupart des mots féminins se terminent par la lettre ة (tā marbūṭa, "t" lié). Quelques exceptions : des mots naturellement féminins comme أُمّ (mère), أَرْض (terre), أُذُن (oreille).'},
      {t:'table', rows:[['Masculin','Féminin','Traduction'],['مُعَلِّم','مُعَلِّمَة','enseignant / enseignante'],['طَالِب','طَالِبَة','étudiant / étudiante'],['صَدِيق','صَدِيقَة','ami / amie'],['كَبِير','كَبِيرَة','grand / grande']]},
      {t:'h2', v:'Le duel — المُثَنَّى'},
      {t:'p', v:'Pour exprimer "deux [noms]", on ajoute le suffixe ـَانِ (-āni) au nominatif ou ـَيْنِ (-ayni) aux autres cas. C\'est régulier pour tous les mots.'},
      {t:'callout', label:'Exemples', v:'كِتَاب (livre) → كِتَابَانِ (deux livres) · مُعَلِّم (enseignant) → مُعَلِّمَانِ (deux enseignants)'},
      {t:'h2', v:'Le pluriel — الجَمْع'},
      {t:'p', v:'Il existe deux types de pluriel en arabe :'},
      {t:'li', v:'Le pluriel sain (régulier) : on ajoute un suffixe. ـُونَ/-ūna pour les masculins (مُعَلِّمُونَ), ـَاتٌ/-āt pour les féminins (مُعَلِّمَات).'},
      {t:'li', v:'Le pluriel brisé (irrégulier) : la forme interne du mot change complètement. Exemple : كِتَاب (livre) → كُتُب (livres), رَجُل (homme) → رِجَال (hommes).'},
      {t:'danger', label:'Point difficile', v:'Le pluriel brisé est l\'une des plus grandes difficultés de l\'arabe. Il doit souvent être mémorisé avec chaque nouveau mot de vocabulaire.'},
      {t:'h2', v:'L\'accord adjectif-nom'},
      {t:'p', v:'En arabe, l\'adjectif s\'accorde avec le nom en genre, nombre et en état de détermination (défini/indéfini). L\'adjectif se place toujours APRÈS le nom.'}
    ]
  },

  { id:'a5', level:'adulte', color:'linear-gradient(135deg,#8E6DC8,#6446A0)', icon:'💬',
    label:'Leçon 5 · Adulte', title:'La phrase nominale', subtitle:'الجُمْلَة الاِسْمِيَّة — sans verbe "être"',
    blocks:[
      {t:'lead', v:'En arabe, le présent du verbe "être" n\'existe pas. La phrase nominale (جُمْلَة اِسْمِيَّة) se construit directement : sujet + prédicat.'},
      {t:'h2', v:'Structure de la phrase nominale'},
      {t:'p', v:'La phrase nominale arabe se compose d\'un sujet (مُبْتَدَأ, mubtadaʾ) et d\'un prédicat (خَبَر, khabar). Pas de verbe "être" au présent. Le prédicat peut être un nom, un adjectif ou une locution prépositionnelle.'},
      {t:'table', rows:[['Phrase arabe','Lecture','Traduction','Structure'],['أَنَا طَالِب','anā ṭālib','je suis étudiant','pronoun + nom'],['البَيْتُ كَبِير','al-baytu kabīr','la maison est grande','nom + adjectif'],['الكِتَابُ عَلَى الطَّاوِلَة','al-kitābu ʿalā al-ṭāwila','le livre est sur la table','nom + prép']]},
      {t:'h2', v:'L\'article défini : ال (al-)'},
      {t:'p', v:'L\'article défini ال (al-) se place devant le nom et l\'adjectif. Il est invariable en genre. Cependant, il s\'assimile aux "lettres solaires" : la prononciation du ل change.'},
      {t:'callout', label:'Lettres solaires', v:'14 lettres solaires assimilent le ل de ال. Ex : الشَّمْس se prononce "ash-shams" (pas "al-shams"). Les 14 autres sont des lettres lunaires — ال reste "al-" devant elles.'},
      {t:'h2', v:'Les pronoms personnels'},
      {t:'table', rows:[['Pronom','Lecture','Français'],['أَنَا','anā','je'],['أَنْتَ','anta','tu (masc.)'],['أَنْتِ','anti','tu (fém.)'],['هُوَ','huwa','il'],['هِيَ','hiya','elle'],['نَحْنُ','naḥnu','nous'],['أَنْتُمْ','antum','vous (masc.)'],['هُمْ','hum','ils']]},
      {t:'h2', v:'La négation de la phrase nominale'},
      {t:'p', v:'Pour nier une phrase nominale au présent, on utilise لَيْسَ (laysa = n\'est pas). Ex : أَنَا طَالِب (je suis étudiant) → أَنَا لَسْتُ طَالِباً (je ne suis pas étudiant).'}
    ]
  },

  { id:'a6', level:'adulte', color:'linear-gradient(135deg,#C05A3A,#8A2E18)', icon:'📜',
    label:'Leçon 6 · Adulte', title:'Le passé — الفِعْل المَاضِي', subtitle:'Conjugaison du passé et négation',
    blocks:[
      {t:'lead', v:'Le passé arabe (الفِعْل المَاضِي, al-fiʿl al-māḍī) est régulier et logique. Il se conjugue en ajoutant des suffixes à la racine.'},
      {t:'h2', v:'Conjugaison type : ذَهَبَ (dhahaba = il est allé)'},
      {t:'p', v:'Prenons la racine ذ-ه-ب (aller). La forme de base du passé est dhahaba (3e personne masculin singulier). On ajoute des suffixes pour les autres personnes.'},
      {t:'table', rows:[['Arabe','Lecture','Français'],['ذَهَبَ','dhahaba','il est allé'],['ذَهَبَتْ','dhahabat','elle est allée'],['ذَهَبْتُ','dhahabtu','j\'ai été / je suis allé(e)'],['ذَهَبْتَ','dhahabta','tu es allé (masc.)'],['ذَهَبْتِ','dhahabti','tu es allée (fém.)'],['ذَهَبْنَا','dhahabnā','nous sommes allés'],['ذَهَبُوا','dhahabū','ils sont allés'],['ذَهَبُوا','dhahabtum','vous êtes allés']]},
      {t:'h2', v:'Quelques verbes courants au passé'},
      {t:'table', rows:[['Arabe','Lecture','Français'],['كَتَبَ','kataba','il a écrit'],['قَرَأَ','qaraʾa','il a lu'],['أَكَلَ','akala','il a mangé'],['شَرِبَ','shariba','il a bu'],['رَأَى','raʾā','il a vu'],['سَمِعَ','samiʿa','il a entendu'],['قَالَ','qāla','il a dit'],['عَرَفَ','ʿarafa','il a su / connu']]},
      {t:'h2', v:'Négation du passé'},
      {t:'p', v:'Le passé peut se nier de deux façons :'},
      {t:'li', v:'مَا + verbe au passé : مَا ذَهَبَ (mā dhahaba) = il n\'est pas allé — style classique et dialectal.'},
      {t:'li', v:'لَمْ + verbe au présent-jussif : لَمْ يَذْهَبْ (lam yadhhab) = il n\'est pas allé — style littéraire standard.'},
      {t:'callout', label:'Conseil', v:'لَمْ + jussif est la forme standard en arabe littéraire moderne (MSA). Commencez par maîtriser cette forme.'}
    ]
  }
];

const QCM_SERIES = [
  { id:'s1', icon:'🔤', title:'L\'alphabet', sub:'Lettres, noms et sons',
    questions:[
      {q:'Combien de lettres compte l\'alphabet arabe ?', choices:['24','26','28','30'], ans:2, exp:'L\'alphabet arabe compte 28 lettres, toutes consonnes ou semi-voyelles. Il n\'y a pas de majuscules.'},
      {q:'Dans quel sens s\'écrit et se lit l\'arabe ?', choices:['Gauche à droite','Droite à gauche','De haut en bas','En alternance'], ans:1, exp:'L\'arabe s\'écrit et se lit de droite à gauche. Les livres arabes s\'ouvrent donc à droite.'},
      {q:'Quelle lettre s\'appelle "Bā" (ب) ?', choices:['La lettre avec 2 points dessus','La lettre avec 1 point dessous','La lettre sans point','La lettre avec 3 points dessus'], ans:1, exp:'ب (Bā) a 1 point en dessous. ت a 2 points dessus, ث a 3 points dessus. Même forme de base pour les trois.'},
      {q:'Combien de lettres ne se connectent pas à la lettre suivante (à gauche) ?', choices:['3','4','6','8'], ans:2, exp:'6 lettres ne se connectent jamais à gauche : ا (alif), د (dāl), ذ (dhāl), ر (rā), ز (zāy), و (wāw).'},
      {q:'Comment se prononce la lettre ث (Thā) ?', choices:['Comme "t" en français','Comme "ch" en français','Comme "th" dans "think" (anglais)','Comme "s" en français'], ans:2, exp:'ث se prononce comme le "th" sourd anglais dans "think" ou "three" — un son inexistant en français.'},
      {q:'Quelle lettre est surnommée "la lettre de l\'arabe" (لُغَةُ الضَّاد) ?', choices:['ص (ṣād)','ض (ḍād)','ط (ṭā)','ع (ʿayn)'], ans:1, exp:'L\'arabe est appelé "langue du ḍād (ض)" car ce son emphatique est considéré unique à la langue arabe.'},
      {q:'Quelle est la différence entre ج, ح, et خ ?', choices:['Leur taille','Le nombre et position de leurs points','Leur ordre dans l\'alphabet','Leur position dans le mot'], ans:1, exp:'ج, ح et خ partagent la même forme de base. Seul le point les distingue : ج (1 dessous), ح (aucun), خ (1 dessus).'},
      {q:'Comment se prononce ع (ʿAyn) ?', choices:['Comme "a" en français','Comme "v" en français','Constriction pharyngale — son guttural "étranglé"','Silence total'], ans:2, exp:'ع est une constriction pharyngale sonore — un son inexistant en français, produit par une contraction de la gorge.'},
      {q:'Quelle lettre a un double rôle : consonne "w" et voyelle longue "ū" ?', choices:['ي (Yā)','ا (Alif)','و (Wāw)','ه (Hā)'], ans:2, exp:'و (Wāw) joue deux rôles : consonne "w" (comme dans "oui") ou voyelle longue "ū" selon le contexte.'},
      {q:'Comment se prononce ق (Qāf) ?', choices:['Comme "k" normal','Comme "g" en français','"k" très profond du fond de la gorge','Comme "q" en français'], ans:2, exp:'ق se prononce comme un "k" vélaire profond, venant du fond de la gorge — différent du kāf ك habituel.'},
      {q:'Quelle ligature spéciale est formée par لا (lām + alif) ?', choices:['ﻻ (obligatoire)','ﻼ (optionnelle)','ll (comme en latin)','Les deux lettres séparées'], ans:0, exp:'La combinaison لا forme TOUJOURS la ligature ﻻ. Cette forme est obligatoire dans l\'écriture arabe correcte.'},
      {q:'Quel groupe de lettres sont des "emphatiques" (pharyngalisées) ?', choices:['ب ت ث','ج ح خ','ص ض ط ظ','س ش ن م'], ans:2, exp:'Les 4 emphatiques sont ص (ṣād), ض (ḍād), ط (ṭā) et ظ (ẓā). Leur prononciation "lourde" modifie les voyelles voisines.'},
      {q:'Quelle est la prononciation de غ (Ghayn) ?', choices:['Comme "g" en français','Comme le "r" parisien guttural','Comme "k" profond','Comme "h" aspiré'], ans:1, exp:'غ se prononce comme le "r" grasseyé parisien ou le "ch" guttural de "Bach" (allemand).'},
      {q:'La lettre ح (Ḥā) se distingue de ه (Hā) par :', choices:['Sa couleur','Son guttural profond venant du pharynx','Sa position dans l\'alphabet','Son nombre de points'], ans:1, exp:'ح (Ḥā) est un "h" guttural profond venant du pharynx, alors que ه (Hā) est un simple "h" aspiré doux.'},
      {q:'Dans quel groupe se trouve la lettre ش (Shīn) ?', choices:['Groupe emphatique','Groupe ج ح خ','Groupe س ش','Groupe ف ق'], ans:2, exp:'ش (Shīn) appartient au groupe س ش. Même forme de base que س, avec 3 points au-dessus. Se prononce comme "ch" français.'}
    ]
  },

  { id:'s2', icon:'📖', title:'Vocabulaire de base', sub:'Famille, chiffres, couleurs, quotidien',
    questions:[
      {q:'Que signifie كِتَاب (kitāb) ?', choices:['stylo','livre','cahier','école'], ans:1, exp:'كِتَاب (kitāb) signifie "livre". De la racine ك-ت-ب liée à l\'écriture.'},
      {q:'Comment dit-on "mère" en arabe ?', choices:['أَب','أُخْت','أُمّ','جَدَّة'], ans:2, exp:'أُمّ (umm) signifie "mère". أَب (ab) = père, أُخْت (ukht) = sœur, جَدَّة (jadda) = grand-mère.'},
      {q:'Que signifie شَمْس (shams) ?', choices:['lune','soleil','étoile','ciel'], ans:1, exp:'شَمْس (shams) signifie "soleil". قَمَر (qamar) = lune, نَجْم (najm) = étoile, سَمَاء (samāʾ) = ciel.'},
      {q:'Que signifie ثَلَاثَة (thalātha) ?', choices:['deux','quatre','trois','cinq'], ans:2, exp:'ثَلَاثَة (thalātha) signifie "trois". Remarquez la lettre ث (th) au début.'},
      {q:'Comment dit-on "eau" en arabe ?', choices:['طَعَام','خُبْز','مَاء','حَلِيب'], ans:2, exp:'مَاء (māʾ) signifie "eau". طَعَام (ṭaʿām) = nourriture, خُبْز (khubz) = pain, حَلِيب (ḥalīb) = lait.'},
      {q:'Que signifie أَحْمَر (aḥmar) ?', choices:['bleu','vert','jaune','rouge'], ans:3, exp:'أَحْمَر (aḥmar) signifie "rouge". أَزْرَق (azraq) = bleu, أَخْضَر (akhḍar) = vert, أَصْفَر (aṣfar) = jaune.'},
      {q:'Que signifie بَيْت (bayt) ?', choices:['école','maison','chambre','rue'], ans:1, exp:'بَيْت (bayt) signifie "maison". مَدْرَسَة (madrasa) = école, غُرْفَة (ghurfa) = chambre.'},
      {q:'Comment dit-on "bonjour" (matin) en arabe ?', choices:['مَسَاء الخَيْر','صَبَاح الخَيْر','شُكْراً','أَهْلاً'], ans:1, exp:'صَبَاح الخَيْر (ṣabāḥ al-khayr) = bonjour (matin). مَسَاء الخَيْر = bonsoir. أَهْلاً = bienvenue / salut.'},
      {q:'Que signifie يَد (yad) ?', choices:['pied','tête','main','œil'], ans:2, exp:'يَد (yad) signifie "main". رِجْل (rijl) = pied, رَأْس (raʾs) = tête, عَيْن (ʿayn) = œil.'},
      {q:'Comment dit-on "merci" en arabe ?', choices:['عَفْواً','مِنْ فَضْلِكَ','شُكْراً','يَلَّا'], ans:2, exp:'شُكْراً (shukran) signifie "merci". عَفْواً (ʿafwan) = de rien / pardon, مِنْ فَضْلِكَ (min faḍlika) = s\'il vous plaît.'},
      {q:'Que signifie قَلَم (qalam) ?', choices:['livre','tableau','stylo / crayon','cahier'], ans:2, exp:'قَلَم (qalam) signifie "stylo" ou "crayon". C\'est aussi l\'origine du mot "calame".'},
      {q:'Comment dit-on "oui" en arabe ?', choices:['لَا','نَعَم','بَلَى','شُكْراً'], ans:1, exp:'نَعَم (naʿam) signifie "oui". لَا (lā) = non. بَلَى (balā) est aussi un "oui" emphatique en réponse à une négation.'},
      {q:'Que signifie مَدْرَسَة (madrasa) ?', choices:['maison','hôpital','école','magasin'], ans:2, exp:'مَدْرَسَة (madrasa) signifie "école". De la racine د-ر-س liée à l\'étude — comme "madrassa" en français.'},
      {q:'Comment dit-on "grand" en arabe ?', choices:['صَغِير','جَمِيل','كَبِير','جَدِيد'], ans:2, exp:'كَبِير (kabīr) signifie "grand". صَغِير (ṣaghīr) = petit, جَمِيل (jamīl) = beau, جَدِيد (jadīd) = nouveau.'},
      {q:'Que signifie صَدِيق (ṣadīq) ?', choices:['ennemi','famille','ami','voisin'], ans:2, exp:'صَدِيق (ṣadīq) signifie "ami". De la racine ص-د-ق liée à la vérité / sincérité — un ami sincère.'}
    ]
  },

  { id:'s3', icon:'📐', title:'Grammaire & Concepts', sub:'Racines, genre, phrase nominale',
    questions:[
      {q:'Qu\'est-ce que la "racine triconsonantique" en arabe ?', choices:['Un type de phrase','La base de 3 consonnes dont dérivent la majorité des mots','Un pluriel irrégulier','Une règle de prononciation'], ans:1, exp:'La racine triconsonantique est le cœur du lexique arabe : 3 consonnes portent un sens de base, autour duquel se forment des dizaines de mots.'},
      {q:'L\'article défini en arabe est :', choices:['un-','de-','ال (al-)','عَلَى'], ans:2, exp:'ال (al-) est l\'article défini arabe, l\'équivalent de "le/la/les". Il est invariable en genre : البَيْت (la maison), الكِتَاب (le livre).'},
      {q:'La tā marbūṭa (ة) en fin de mot indique généralement :', choices:['Le pluriel','Le masculin','Le féminin','Le diminutif'], ans:2, exp:'ة (tā marbūṭa) est le marqueur du féminin. مُعَلِّم (enseignant masc.) → مُعَلِّمَة (enseignante fém.).'},
      {q:'Qu\'est-ce qu\'un "haraka" (حَرَكَة) ?', choices:['Une lettre de l\'alphabet','Un signe vocalique court ajouté aux consonnes','Un type de phrase','Un pluriel irrégulier'], ans:1, exp:'Les harakat sont les signes vocaliques courts : fatha (a), kasra (i), damma (u), sukun (0), shadda (gémination), tanwīn.'},
      {q:'La fatha (ـَ) correspond à la voyelle :', choices:['"i"','"u"','"a"','"e"'], ans:2, exp:'La fatha (ـَ) est le signe vocalique pour le son "a" court. Ex : كَ = "ka", بَ = "ba".'},
      {q:'Que signifie le sukun (ـْ) ?', choices:['Voyelle longue "ā"','Gémination de la consonne','Absence de voyelle — consonne fermée','Voyelle "u"'], ans:2, exp:'Le sukun (ـْ) indique qu\'il n\'y a pas de voyelle après cette consonne — la consonne est "fermée". Ex : بَيْت (bayt) = maison.'},
      {q:'De la racine ك-ت-ب, que signifie كَتَبَ (kataba) ?', choices:['il a lu','il a écrit','il a dit','il a mangé'], ans:1, exp:'كَتَبَ (kataba) = "il a écrit". La racine ك-ت-ب porte l\'idée d\'écriture. Comparez : كِتَاب (livre), مَكْتَبَة (bibliothèque).'},
      {q:'Comment dit-on "je suis étudiant" en arabe (sans verbe) ?', choices:['أَنَا يَذْهَبُ','أَنَا طَالِب','كُنْتُ طَالِب','أَنَا في طَالِب'], ans:1, exp:'أَنَا طَالِب (anā ṭālib) = je suis étudiant. En arabe, le présent de "être" n\'existe pas — la phrase nominale suffit.'},
      {q:'La shadda (ـّ) indique :', choices:['Une voyelle longue','L\'absence de voyelle','Le doublement (gémination) de la consonne','Le féminin'], ans:2, exp:'La shadda (ـّ) indique la gémination : la consonne est doublée. Ex : مُحَمَّد (Muḥammad) — le "m" central est doublé.'},
      {q:'Qu\'est-ce qu\'une "lettre solaire" (حَرْف شَمْسِي) ?', choices:['Une lettre liée au soleil شَمْس','Une lettre qui assimile le ل de l\'article ال','Une lettre non-connectante','Une lettre emphatique'], ans:1, exp:'Une lettre solaire assimile le ل de l\'article ال en prononciation. Ex : الشَّمْس se prononce "ash-shams" (pas "al-shams").'},
      {q:'Comment forme-t-on le duel en arabe ?', choices:['En ajoutant le préfixe "di-"','En répétant le mot','En ajoutant ـَانِ / ـَيْنِ au singulier','En changeant les voyelles internes'], ans:2, exp:'Le duel se forme en ajoutant ـَانِ (-āni) au nominatif ou ـَيْنِ (-ayni) aux autres cas. Ex : كِتَاب → كِتَابَانِ (deux livres).'},
      {q:'Qu\'est-ce que le "pluriel brisé" (جَمْع التَّكْسِير) ?', choices:['Un pluriel régulier','Un pluriel où la structure interne du mot change complètement','Un pluriel féminin','Un pluriel duel'], ans:1, exp:'Le pluriel brisé change la forme interne du mot. Ex : كِتَاب (livre) → كُتُب (livres) ; رَجُل (homme) → رِجَال (hommes). Il doit être mémorisé.'},
      {q:'Comment nier une phrase nominale au présent en arabe ?', choices:['Avec مَا avant le nom','Avec لَيْسَ (laysa)','Avec لَا devant le verbe','On ne peut pas nier'], ans:1, exp:'لَيْسَ (laysa = n\'est pas) sert à nier la phrase nominale. Ex : أَنَا طَالِب → أَنَا لَسْتُ طَالِباً.'},
      {q:'La kasra (ـِ) correspond à la voyelle :', choices:['"a"','"i"','"u"','"e"'], ans:1, exp:'La kasra (ـِ) est le signe vocalique pour le son "i" court. Placée sous la consonne. Ex : كِ = "ki".'},
      {q:'Dans la conjugaison du passé, quelle est la forme de base (3e pers. masc. sing.) ?', choices:['يَفْعَلُ','أَفْعَلُ','فَعَلَ','فَعَلْتُ'], ans:2, exp:'La forme de base du passé arabe est فَعَلَ (faʿala) — 3e personne masculin singulier. Ex : ذَهَبَ (dhahaba = il est allé), كَتَبَ (kataba = il a écrit).'}
    ]
  }
];

const VOCAB = [
  {term:'أَب', read:'ab', mean:'père', theme:'Famille'},
  {term:'أُمّ', read:'umm', mean:'mère', theme:'Famille'},
  {term:'أَخ', read:'akh', mean:'frère', theme:'Famille'},
  {term:'أُخْت', read:'ukht', mean:'sœur', theme:'Famille'},
  {term:'جَدّ', read:'jadd', mean:'grand-père', theme:'Famille'},
  {term:'جَدَّة', read:'jadda', mean:'grand-mère', theme:'Famille'},
  {term:'اِبْن', read:'ibn', mean:'fils', theme:'Famille'},
  {term:'بِنْت', read:'bint', mean:'fille (enfant)', theme:'Famille'},
  {term:'زَوْج', read:'zawj', mean:'mari / époux', theme:'Famille'},
  {term:'زَوْجَة', read:'zawja', mean:'femme / épouse', theme:'Famille'},

  {term:'وَاحِد', read:'wāḥid', mean:'un (1)', theme:'Chiffres'},
  {term:'اِثْنَان', read:'ithnān', mean:'deux (2)', theme:'Chiffres'},
  {term:'ثَلَاثَة', read:'thalātha', mean:'trois (3)', theme:'Chiffres'},
  {term:'أَرْبَعَة', read:'arbaʿa', mean:'quatre (4)', theme:'Chiffres'},
  {term:'خَمْسَة', read:'khamsa', mean:'cinq (5)', theme:'Chiffres'},
  {term:'سِتَّة', read:'sitta', mean:'six (6)', theme:'Chiffres'},
  {term:'سَبْعَة', read:'sabʿa', mean:'sept (7)', theme:'Chiffres'},
  {term:'ثَمَانِيَة', read:'thamāniya', mean:'huit (8)', theme:'Chiffres'},
  {term:'تِسْعَة', read:'tisʿa', mean:'neuf (9)', theme:'Chiffres'},
  {term:'عَشَرَة', read:'ʿashara', mean:'dix (10)', theme:'Chiffres'},

  {term:'أَحْمَر', read:'aḥmar', mean:'rouge (masc.)', theme:'Couleurs'},
  {term:'أَزْرَق', read:'azraq', mean:'bleu (masc.)', theme:'Couleurs'},
  {term:'أَخْضَر', read:'akhḍar', mean:'vert (masc.)', theme:'Couleurs'},
  {term:'أَصْفَر', read:'aṣfar', mean:'jaune (masc.)', theme:'Couleurs'},
  {term:'أَبْيَض', read:'abyaḍ', mean:'blanc (masc.)', theme:'Couleurs'},
  {term:'أَسْوَد', read:'aswad', mean:'noir (masc.)', theme:'Couleurs'},
  {term:'بُرْتُقَالِي', read:'burtuqālī', mean:'orange', theme:'Couleurs'},
  {term:'بَنَفْسَجِي', read:'banafsajī', mean:'violet / mauve', theme:'Couleurs'},

  {term:'رَأْس', read:'raʾs', mean:'tête', theme:'Corps'},
  {term:'عَيْن', read:'ʿayn', mean:'œil', theme:'Corps'},
  {term:'أُذُن', read:'udhun', mean:'oreille', theme:'Corps'},
  {term:'أَنْف', read:'anf', mean:'nez', theme:'Corps'},
  {term:'فَم', read:'fam', mean:'bouche', theme:'Corps'},
  {term:'يَد', read:'yad', mean:'main', theme:'Corps'},
  {term:'رِجْل', read:'rijl', mean:'pied / jambe', theme:'Corps'},
  {term:'قَلْب', read:'qalb', mean:'cœur', theme:'Corps'},

  {term:'مَاء', read:'māʾ', mean:'eau', theme:'Nourriture'},
  {term:'خُبْز', read:'khubz', mean:'pain', theme:'Nourriture'},
  {term:'حَلِيب', read:'ḥalīb', mean:'lait', theme:'Nourriture'},
  {term:'تُفَّاحَة', read:'tuffāḥa', mean:'pomme', theme:'Nourriture'},
  {term:'أَرُزّ', read:'aruzz', mean:'riz', theme:'Nourriture'},
  {term:'لَحْم', read:'laḥm', mean:'viande', theme:'Nourriture'},
  {term:'سُكَّر', read:'sukkar', mean:'sucre', theme:'Nourriture'},
  {term:'زَيْت', read:'zayt', mean:'huile / olive', theme:'Nourriture'},

  {term:'بَيْت', read:'bayt', mean:'maison', theme:'Maison'},
  {term:'غُرْفَة', read:'ghurfa', mean:'chambre / pièce', theme:'Maison'},
  {term:'بَاب', read:'bāb', mean:'porte', theme:'Maison'},
  {term:'نَافِذَة', read:'nāfidha', mean:'fenêtre', theme:'Maison'},
  {term:'طَاوِلَة', read:'ṭāwila', mean:'table', theme:'Maison'},
  {term:'كُرْسِي', read:'kursī', mean:'chaise', theme:'Maison'},
  {term:'سَرِير', read:'sarīr', mean:'lit', theme:'Maison'},
  {term:'مَطْبَخ', read:'maṭbakh', mean:'cuisine', theme:'Maison'},

  {term:'كَتَبَ', read:'kataba', mean:'il a écrit', theme:'Verbes'},
  {term:'قَرَأَ', read:'qaraʾa', mean:'il a lu', theme:'Verbes'},
  {term:'ذَهَبَ', read:'dhahaba', mean:'il est allé', theme:'Verbes'},
  {term:'أَكَلَ', read:'akala', mean:'il a mangé', theme:'Verbes'},
  {term:'شَرِبَ', read:'shariba', mean:'il a bu', theme:'Verbes'},
  {term:'رَأَى', read:'raʾā', mean:'il a vu', theme:'Verbes'},
  {term:'سَمِعَ', read:'samiʿa', mean:'il a entendu', theme:'Verbes'},
  {term:'قَالَ', read:'qāla', mean:'il a dit', theme:'Verbes'},
  {term:'عَرَفَ', read:'ʿarafa', mean:'il a su / connu', theme:'Verbes'},
  {term:'جَاءَ', read:'jāʾa', mean:'il est venu', theme:'Verbes'}
];

const CHAT_KB = [
  {kw:['alphabet','lettre','lettres','28','lire'],rep:'L\'alphabet arabe compte 28 lettres, toutes consonnes ou semi-voyelles. On écrit et lit de droite à gauche. 6 lettres sont non-connectantes : ا د ذ ر ز و. La plupart des lettres ont 4 formes selon leur position dans le mot. 📚 Section Alphabet.'},
  {kw:['voyelle','voyelles','harakat','haraka','fatha','kasra','damma','sukun'],rep:'Les voyelles courtes en arabe sont des signes (harakat) ajoutés aux consonnes : fatha ـَ (a), kasra ـِ (i), damma ـُ (u). Le sukun ـْ indique l\'absence de voyelle. La shadda ـّ double la consonne. En texte courant, ces signes sont souvent omis. 📚 Leçon Adulte 2.'},
  {kw:['racine','triconsonantique','racines','k-t-b','ktb'],rep:'La racine triconsonantique est le principe fondamental du lexique arabe. 3 consonnes portent un sens de base, ex : ك-ت-ب = écriture. Autour de cette racine : كَتَبَ (il a écrit), كِتَاب (livre), كَاتِب (écrivain), مَكْتَبَة (bibliothèque). Comprendre les racines multiplie votre vocabulaire ! 📚 Leçon Adulte 3.'},
  {kw:['genre','féminin','masculin','ta marbuta','ة'],rep:'En arabe, le féminin se marque généralement par la lettre ة (tā marbūṭa) en fin de mot. Ex : مُعَلِّم (enseignant masc.) → مُعَلِّمَة (enseignante fém.). Quelques mots sont naturellement féminins sans ة : أُمّ (mère), أَرْض (terre), شَمْس (soleil). 📚 Leçon Adulte 4.'},
  {kw:['pluriel','pluriels','brisé','régulier'],rep:'L\'arabe a 2 types de pluriel : le pluriel sain (régulier) avec suffixe ـُونَ (masc.) ou ـَاتٌ (fém.), et le pluriel brisé (irrégulier) où la forme interne change complètement. Ex : كِتَاب → كُتُب, رَجُل → رِجَال. Le pluriel brisé doit être mémorisé avec chaque mot. 📚 Leçon Adulte 4.'},
  {kw:['phrase','nominale','être','verbale','jumlah'],rep:'La phrase nominale (جُمْلَة اِسْمِيَّة) est une phrase sans verbe "être" au présent. Ex : أَنَا طَالِب = "je suis étudiant" (litéral : "moi étudiant"). C\'est l\'une des caractéristiques les plus frappantes de l\'arabe ! 📚 Leçon Adulte 5.'},
  {kw:['article','al','ال','défini','lune','soleil','solaire','lunaire'],rep:'L\'article défini arabe ال (al-) précède le nom. Devant les 14 lettres solaires (dont ت د ذ ر ز س ش ص ض ط ظ ل ن), le ل s\'assimile : الشَّمْس = "ash-shams". Devant les 14 lettres lunaires (dont ب ج خ ع غ ف ق ك م ه و ي), ال reste "al-". 📚 Leçon Adulte 5.'},
  {kw:['passé','conjugaison','maadi','ماضي','verbe'],rep:'Le passé arabe se conjugue en ajoutant des suffixes à la racine. Forme de base : 3e pers. masc. sing. (ex : كَتَبَ, ذَهَبَ). Pour nier : مَا + passé ou لَمْ + jussif. Le passé est souvent le point de départ pour apprendre la conjugaison. 📚 Leçon Adulte 6.'},
  {kw:['emphatique','emphatiques','pharyngal','lourd'],rep:'Les 4 lettres emphatiques ص ض ط ظ sont dites "pharyngalisées" : elles se prononcent avec la langue vers l\'arrière et le pharynx engagé. Elles rendent les voyelles voisines plus "graves". L\'arabe est d\'ailleurs surnommé "la langue du ḍād (ض)". 📚 Section Alphabet.'},
  {kw:['chiffre','chiffres','nombres','compter'],rep:'Les chiffres arabes : وَاحِد (1), اِثْنَان (2), ثَلَاثَة (3), أَرْبَعَة (4), خَمْسَة (5), سِتَّة (6), سَبْعَة (7), ثَمَانِيَة (8), تِسْعَة (9), عَشَرَة (10). Les chiffres "1,2,3..." que nous utilisons en Occident viennent en réalité de l\'arabe ! 📚 Leçon Enfant 4.'},
  {kw:['famille','père','mère','frère','sœur'],rep:'La famille en arabe : أَب (père), أُمّ (mère), أَخ (frère), أُخْت (sœur), جَدّ (grand-père), جَدَّة (grand-mère). Pour dire "mon père" : أَبِي (on ajoute ي au mot). اِسْمِي... = mon prénom est... 📚 Leçon Enfant 3.'},
  {kw:['couleur','couleurs','rouge','bleu','vert'],rep:'Les couleurs en arabe : أَحْمَر (rouge), أَزْرَق (bleu), أَخْضَر (vert), أَصْفَر (jaune), أَبْيَض (blanc), أَسْوَد (noir). Les couleurs s\'accordent en genre : أَحْمَر (masc.) → حَمْرَاء (fém.). En arabe, l\'adjectif se place APRÈS le nom. 📚 Leçon Enfant 5.'},
  {kw:['bonjour','salut','merci','politesse','formule'],rep:'Formules essentielles : صَبَاح الخَيْر (bonjour / matin), مَسَاء الخَيْر (bonsoir), أَهْلاً (salut / bienvenue), شُكْراً (merci), عَفْواً (de rien / pardon), مِنْ فَضْلِكَ (s\'il vous plaît), مَعَ السَّلَامَة (au revoir).'},
  {kw:['duel','deux','ثنية','مثنى'],rep:'Le duel en arabe s\'exprime avec le suffixe ـَانِ (-āni) au nominatif. Ex : كِتَاب → كِتَابَانِ (deux livres), مُعَلِّم → مُعَلِّمَانِ (deux enseignants). C\'est régulier pour tous les mots — bien plus simple que le pluriel !'},
];
