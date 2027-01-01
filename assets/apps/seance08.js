// Séance 8 : Recherche séquentielle et tri à bulles — application Vue 3
// Phases : 1 Rappel recherche séquentielle (20 min) · 2 Principe du tri à bulles (15 min)
//          3 Algorithme (20 min) · 4 Application tableaux parallèles (25 min) · 5 Bilan (10 min)

const { createApp } = Vue;

// Génère les étapes de la trace du tri à bulles (croissant) sur un tableau donné
// en exécutant exactement l'algorithme enseigné dans la phase 3.
function buildTraceSteps(initialArray) {
  const T = initialArray.slice();
  const N = T.length;
  const steps = [];
  let comparisons = 0;
  let swaps = 0;

  steps.push({
    array: T.slice(), compare: [], swap: [], sortedFrom: N,
    passage: 0, comparisons: 0, swaps: 0,
    message: 'Tableau de départ : T = [' + T.join(', ') + ']. Aucune case n\'est encore définitivement placée. Cliquez sur « Étape suivante » pour lancer le passage 1.'
  });

  let n = N;
  let passage = 0;
  let trie = false;
  while (!trie) {
    trie = true;
    for (let j = 0; j <= n - 2; j++) {
      comparisons++;
      const a = T[j];
      const b = T[j + 1];
      if (a > b) {
        steps.push({
          array: T.slice(), compare: [j, j + 1], swap: [], sortedFrom: n,
          passage: passage + 1, comparisons: comparisons, swaps: swaps,
          message: 'Passage ' + (passage + 1) + ' : on compare T[' + j + '] = ' + a + ' et T[' + (j + 1) + '] = ' + b + '. ' + a + ' > ' + b + ' : mauvais ordre, il faut échanger.'
        });
        T[j] = b;
        T[j + 1] = a;
        swaps++;
        trie = false;
        steps.push({
          array: T.slice(), compare: [], swap: [j, j + 1], sortedFrom: n,
          passage: passage + 1, comparisons: comparisons, swaps: swaps,
          message: 'Échange effectué (avec la variable aux) : ' + b + ' passe à gauche, ' + a + ' continue de remonter vers la droite. trié ← Faux.'
        });
      } else {
        steps.push({
          array: T.slice(), compare: [j, j + 1], swap: [], sortedFrom: n,
          passage: passage + 1, comparisons: comparisons, swaps: swaps,
          message: 'Passage ' + (passage + 1) + ' : on compare T[' + j + '] = ' + a + ' et T[' + (j + 1) + '] = ' + b + '. ' + a + ' ≤ ' + b + ' : bon ordre, aucun échange.'
        });
      }
    }
    n--;
    passage++;
    if (!trie) {
      steps.push({
        array: T.slice(), compare: [], swap: [], sortedFrom: n,
        passage: passage, comparisons: comparisons, swaps: swaps,
        message: 'Fin du passage ' + passage + ' : ' + T[n] + ' est définitivement placé (zone verte). On décrémente N (N ← ' + n + ').'
      });
    } else {
      steps.push({
        array: T.slice(), compare: [], swap: [], sortedFrom: 0,
        passage: passage, comparisons: comparisons, swaps: swaps,
        message: 'Fin du passage ' + passage + ' : aucun échange, trié est resté Vrai. Le tableau est trié, on s\'arrête. Bilan : ' + comparisons + ' comparaisons et ' + swaps + ' échanges.'
      });
    }
  }
  return steps;
}

createApp({
  data() {
    return {
      currentPhase: 1,
      phases: [
        { shortTitle: 'Recherche séquentielle', title: 'Rappel : la recherche séquentielle', duration: '20 min' },
        { shortTitle: 'Principe du tri à bulles', title: 'Principe du tri à bulles', duration: '15 min' },
        { shortTitle: 'Algorithme du tri', title: 'L\'algorithme du tri à bulles', duration: '20 min' },
        { shortTitle: 'Application type bac', title: 'Application type bac : tableaux parallèles', duration: '25 min' },
        { shortTitle: 'Bilan et questions éclair', title: 'Bilan et questions éclair', duration: '10 min' }
      ],

      // Simulateur de recherche séquentielle (Phase 1)
      searchArray: [29, 14, 37, 8, 23, 42, 11, 19],
      searchTarget: '11',
      searchVisited: [],
      searchFoundIndex: -1,
      searchDone: false,
      searchMessage: 'Saisissez une valeur puis cliquez sur « Rechercher » pour observer les cases examinées.',

      // Trace pas à pas du tri à bulles (Phase 2)
      tracePresets: [
        { key: 'default', label: 'Par défaut (8)', values: [29, 14, 37, 8, 23, 42, 11, 19] },
        { key: 'sorted', label: 'Déjà trié (8)', values: [8, 11, 14, 19, 23, 29, 37, 42] },
        { key: 'reversed', label: 'Inversé (8)', values: [42, 37, 29, 23, 19, 14, 11, 8] }
      ],
      activePreset: 'default',
      traceSteps: buildTraceSteps([29, 14, 37, 8, 23, 42, 11, 19]),
      traceIndex: 0,

      copyStatusRecherche: 'Copier l\'algorithme',
      copyStatusRecherchePy: 'Copier le code Python',
      copyStatusTri: 'Copier l\'algorithme',
      copyStatusTriPy: 'Copier le code Python',

      correctionOpen: false,
      bonusOpen: false,

      // Quiz Vrai / Faux
      quizQuestions: [
        {
          question: 'Si la valeur cherchée est absente du tableau, la recherche séquentielle retourne -1.',
          options: ['Vrai', 'Faux'],
          correct: 0,
          explanation: 'Oui : -1 est une position impossible (les indices commencent à 0), c\'est le signal « non trouvé ».'
        },
        {
          question: 'Après deux passages du tri à bulles (croissant), les deux plus grands éléments sont définitivement placés à droite du tableau.',
          options: ['Vrai', 'Faux'],
          correct: 0,
          explanation: 'Chaque passage fait remonter le plus grand élément restant à sa place définitive : la zone triée grandit par la droite.'
        },
        {
          question: 'Dans la boucle interne, j va de 0 à N - 1 pour comparer toutes les cases.',
          options: ['Vrai', 'Faux'],
          correct: 1,
          explanation: 'j va de 0 à N - 2. À j = N - 1, on comparerait T[N-1] avec T[N], qui n\'existe pas ; et à la fin de chaque passage on fait N ← N - 1 pour ne plus comparer la zone triée.'
        },
        {
          question: 'Pour permuter T[j] et T[j+1], on peut écrire directement T[j] ← T[j+1] puis T[j+1] ← T[j].',
          options: ['Vrai', 'Faux'],
          correct: 1,
          explanation: 'La première affectation écrase l\'ancienne valeur de T[j]. Il faut passer par une variable auxiliaire : aux ← T[j].'
        },
        {
          question: 'Si un passage entier du tri à bulles ne fait aucun échange, le tableau est trié et on peut s\'arrêter.',
          options: ['Vrai', 'Faux'],
          correct: 0,
          explanation: 'C\'est le rôle du booléen trié : s\'il reste Vrai pendant tout un passage, chaque voisin est dans le bon ordre.'
        },
        {
          question: 'Pour trier des tableaux parallèles, il suffit de permuter dans le tableau des notes : les noms suivront automatiquement.',
          options: ['Vrai', 'Faux'],
          correct: 1,
          explanation: 'Rien ne suit automatiquement : à chaque échange, il faut permuter dans les deux tableaux, sinon les notes sont attribuées aux mauvais élèves.'
        }
      ],
      quizAnswers: [null, null, null, null, null, null],
      quizChecked: false,
      quizScore: 0
    };
  },

  computed: {
    traceStep() {
      return this.traceSteps[this.traceIndex];
    }
  },

  methods: {
    setPhase(p) {
      this.currentPhase = p;
      const targetHash = p === 'all' ? '#all' : `#phase${p}`;
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    initFromHash() {
      const hash = window.location.hash.toLowerCase();
      if (hash === '#all') {
        this.currentPhase = 'all';
      } else {
        const match = hash.match(/^#phase(\d+)$/);
        if (match) {
          const num = parseInt(match[1], 10);
          if (num >= 1 && num <= this.phases.length) {
            this.currentPhase = num;
          }
        }
      }
    },
    nextPhase() {
      if (this.currentPhase < this.phases.length) this.setPhase(this.currentPhase + 1);
    },
    prevPhase() {
      if (this.currentPhase > 1) this.setPhase(this.currentPhase - 1);
    },

    // --- Simulateur recherche séquentielle ---
    runSearchSim() {
      const raw = String(this.searchTarget).trim();
      if (raw === '' || !/^-?\d+$/.test(raw)) {
        this.searchVisited = [];
        this.searchFoundIndex = -1;
        this.searchDone = false;
        this.searchMessage = 'Veuillez saisir un nombre entier valide.';
        return;
      }
      const x = parseInt(raw, 10);
      const visited = [];
      let pos = -1;
      let i = 0;
      while (pos === -1 && i < this.searchArray.length) {
        visited.push(i);
        if (this.searchArray[i] === x) {
          pos = i;
        }
        i++;
      }
      this.searchVisited = visited;
      this.searchFoundIndex = pos;
      this.searchDone = true;
      if (pos !== -1) {
        this.searchMessage = 'Trouvé ! x = ' + x + ' est à la position ' + pos + ' (' + visited.length + ' comparaison(s) effectuée(s)).';
      } else {
        this.searchMessage = 'Absent : x = ' + x + ' n\'est pas dans le tableau → la fonction retourne -1 (' + visited.length + ' comparaisons effectuées).';
      }
    },
    searchCellClass(idx) {
      if (!this.searchDone) return '';
      if (idx === this.searchFoundIndex) return 'trace-cell-sorted';
      if (this.searchVisited.includes(idx)) return 'trace-cell-compare';
      return '';
    },
    resetSearchSim() {
      this.searchArray = [29, 14, 37, 8, 23, 42, 11, 19];
      this.searchTarget = '11';
      this.searchVisited = [];
      this.searchFoundIndex = -1;
      this.searchDone = false;
      this.searchMessage = 'Saisissez une valeur puis cliquez sur « Rechercher » pour observer les cases examinées.';
    },
    randomizeSearchArray(count) {
      const vals = [];
      while (vals.length < count) {
        const v = Math.floor(Math.random() * 90) + 5;
        if (!vals.includes(v)) vals.push(v);
      }
      this.searchArray = vals;
      this.searchTarget = String(vals[Math.floor(Math.random() * vals.length)]);
      this.searchVisited = [];
      this.searchFoundIndex = -1;
      this.searchDone = false;
      this.searchMessage = 'Nouveau tableau de ' + count + ' éléments généré. Cliquez sur « Rechercher ».';
    },

    // --- Trace du tri à bulles ---
    setTracePreset(presetKey) {
      const preset = this.tracePresets.find((p) => p.key === presetKey);
      if (!preset) return;
      this.activePreset = preset.key;
      this.traceSteps = buildTraceSteps(preset.values);
      this.traceIndex = 0;
    },
    randomizeTraceArray(count) {
      const vals = [];
      while (vals.length < count) {
        const v = Math.floor(Math.random() * 90) + 5;
        if (!vals.includes(v)) vals.push(v);
      }
      this.activePreset = 'random-' + count;
      this.traceSteps = buildTraceSteps(vals);
      this.traceIndex = 0;
    },
    cellClass(idx) {
      const step = this.traceStep;
      if (step.swap.includes(idx)) return 'trace-cell-swap';
      if (step.compare.includes(idx)) return 'trace-cell-compare';
      if (idx >= step.sortedFrom) return 'trace-cell-sorted';
      return '';
    },
    traceNext() {
      if (this.traceIndex < this.traceSteps.length - 1) this.traceIndex++;
    },
    tracePrev() {
      if (this.traceIndex > 0) this.traceIndex--;
    },
    traceToEnd() {
      this.traceIndex = this.traceSteps.length - 1;
    },
    traceReset() {
      this.traceIndex = 0;
    },

    toggleCorrection() {
      this.correctionOpen = !this.correctionOpen;
      if (this.correctionOpen) {
        this.$nextTick(() => {
          if (window.hljs) {
            document.querySelectorAll('pre code').forEach((el) => {
              if (!el.classList.contains('hljs')) {
                window.hljs.highlightElement(el);
              }
            });
          }
        });
      }
    },

    toggleBonus() {
      this.bonusOpen = !this.bonusOpen;
      if (this.bonusOpen) {
        this.$nextTick(() => {
          if (window.hljs) {
            document.querySelectorAll('pre code').forEach((el) => {
              if (!el.classList.contains('hljs')) {
                window.hljs.highlightElement(el);
              }
            });
          }
        });
      }
    },

    copyPseudo(which) {
      const codes = {
        recherche: [
          'Fonction RechercheSeq(T : Tab, N, x : Entier) : Entier',
          'DEBUT',
          '    pos ← -1',
          '    i ← 0',
          '    Tant que (pos = -1) et (i < N) Faire',
          '        Si T[i] = x Alors',
          '            pos ← i',
          '        FinSi',
          '        i ← i + 1',
          '    Fin Tant que',
          '    Retourner pos',
          'FIN'
        ].join('\n'),
        recherchePy: [
          'def recherche_seq(t, n, x):',
          '    pos = -1',
          '    i = 0',
          '    while pos == -1 and i < n:',
          '        if t[i] == x:',
          '            pos = i',
          '        i = i + 1',
          '    return pos'
        ].join('\n'),
        tri: [
          'Procédure TriBulles(@T : Tab, N : Entier)',
          'DEBUT',
          '    Répéter',
          '        trié ← Vrai',
          '        Pour j de 0 à N - 2 Faire',
          '            Si T[j] > T[j+1] Alors',
          '                aux ← T[j]',
          '                T[j] ← T[j+1]',
          '                T[j+1] ← aux',
          '                trié ← Faux',
          '            FinSi',
          '        Fin Pour',
          '        N ← N - 1',
          '    Jusqu\'à trié',
          'FIN'
        ].join('\n'),
        triPy: [
          'def tri_bulles(t, n):',
          '    trie = False',
          '    while not trie:',
          '        trie = True',
          '        for j in range(n - 1):',
          '            if t[j] > t[j + 1]:',
          '                aux = t[j]',
          '                t[j] = t[j + 1]',
          '                t[j + 1] = aux',
          '                trie = False',
          '        n = n - 1'
        ].join('\n')
      };
      const statusMap = {
        recherche: { key: 'copyStatusRecherche', label: 'Copier l\'algorithme' },
        recherchePy: { key: 'copyStatusRecherchePy', label: 'Copier le code Python' },
        tri: { key: 'copyStatusTri', label: 'Copier l\'algorithme' },
        triPy: { key: 'copyStatusTriPy', label: 'Copier le code Python' }
      };
      const meta = statusMap[which];
      const done = () => {
        this[meta.key] = 'Copié !';
        setTimeout(() => { this[meta.key] = meta.label; }, 2000);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(codes[which]).then(done).catch(() => { this[meta.key] = 'Copie impossible'; });
      } else {
        this[meta.key] = 'Copie impossible';
      }
    },

    // --- Quiz ---
    selectQuizOption(qIdx, oIdx) {
      if (!this.quizChecked) this.quizAnswers[qIdx] = oIdx;
    },
    checkQuiz() {
      let score = 0;
      this.quizQuestions.forEach((q, i) => {
        if (this.quizAnswers[i] === q.correct) score++;
      });
      this.quizScore = score;
      this.quizChecked = true;
    },
    resetQuiz() {
      this.quizAnswers = [null, null, null, null, null, null];
      this.quizChecked = false;
      this.quizScore = 0;
    }
  },

  mounted() {
    this.initFromHash();
    window.addEventListener('hashchange', () => {
      this.initFromHash();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    if (window.hljs) {
      document.querySelectorAll('pre code').forEach((el) => window.hljs.highlightElement(el));
    }
  }
}).mount('#app');
