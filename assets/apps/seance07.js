// Séance 7 : Interfaces Graphiques PyQt5 — application Vue 3
// Phases : 1 Accroche (5 min) · 2 QtDesigner (15 min) · 3 Code PyQt5 (25 min) · 4 Application type examen (15 min)

const { createApp } = Vue;

createApp({
  data() {
    return {
      currentPhase: 1,
      phases: [
        { shortTitle: 'Console ou fenêtre ?', title: 'Le même calcul, en console puis en fenêtre', duration: '5 min' },
        { shortTitle: 'QtDesigner pas à pas', title: 'Concevoir le formulaire avec QtDesigner', duration: '15 min' },
        { shortTitle: 'Code Python PyQt5', title: 'Programmer l\'interface en Python (PyQt5)', duration: '25 min' },
        { shortTitle: 'Application type examen', title: 'Application type examen : à vous de jouer', duration: '15 min' }
      ],

      oralQuestions: [
        {
          id: 1,
          question: 'En console, qui décide de l\'ordre des saisies ? Et dans une fenêtre ?',
          algoAns: 'En console, le programme impose l\'ordre des questions. Dans une fenêtre, l\'utilisateur remplit les champs dans l\'ordre qu\'il veut : c\'est son clic qui déclenche le traitement.',
          pyAns: 'Le module relié au bouton par clicked.connect ne s\'exécute qu\'au moment du clic.',
          isOpen: false
        },
        {
          id: 2,
          question: 'Que fait le programme entre l\'affichage de la fenêtre et le premier clic ?',
          algoAns: 'Il attend. C\'est la programmation événementielle : le programme réagit à des événements au lieu de dérouler ses instructions jusqu\'à la fin.',
          pyAns: 'app.exec_() lance la boucle d\'attente des événements ; elle dure jusqu\'à la fermeture de la fenêtre.',
          isOpen: false
        },
        {
          id: 3,
          question: 'Avec quel outil dessine-t-on la fenêtre, et dans quel fichier est-elle enregistrée ?',
          algoAns: 'On dessine la fenêtre à la souris au lieu de coder chaque bouton à la main.',
          pyAns: 'QtDesigner enregistre le formulaire dans un fichier .ui, que le script PyQt5 charge avec loadUi().',
          isOpen: false
        }
      ],

      // Simulateur Application Somme
      simA: '15',
      simB: '27',
      simResult: '—',
      simIsError: false,
      simTrace: ['La fenêtre somme.ui est affichée (form.show()).', 'Le programme attend un clic (app.exec_())…'],

      copyStatus: 'Copier le code',

      // Code à trous (application Rectangle)
      blankAnswers: { b1: '', b2: '', b3: '', b4: '', b5: '', b6: '', b7: '' },
      blankCorrect: { b1: 'text()', b2: 'float', b3: 'setText', b4: 'clear()', b5: 'loadUi', b6: 'clicked.connect', b7: 'effacer' },
      blankChecked: false,
      blankScore: 0,

      // Quiz Vrai / Faux
      quizQuestions: [
        {
          question: 'form.txt_a.text() retourne toujours une chaîne de caractères, même si l\'utilisateur a tapé un nombre.',
          options: ['Vrai', 'Faux'],
          correct: 0,
          explanation: 'text() retourne toujours un str. Avant un calcul, il faut convertir avec int() ou float().'
        },
        {
          question: 'Pour relier le bouton au module calculer, on écrit form.btn_calculer.clicked.connect(calculer()).',
          options: ['Vrai', 'Faux'],
          correct: 1,
          explanation: 'Sans parenthèses : connect(calculer) désigne le module à exécuter au clic. Avec calculer(), le module s\'exécuterait immédiatement, avant tout clic.'
        },
        {
          question: 'form.lbl_resultat.setText(42) affiche le nombre 42 dans l\'étiquette.',
          options: ['Vrai', 'Faux'],
          correct: 1,
          explanation: 'setText() exige une chaîne. Il faut écrire setText(str(42)) — ou plus généralement setText(str(resultat)).'
        },
        {
          question: 'La méthode clear() permet de vider aussi bien un QLineEdit qu\'un QLabel.',
          options: ['Vrai', 'Faux'],
          correct: 0,
          explanation: 'Oui : form.txt_a.clear() vide le champ de saisie et form.lbl_resultat.clear() vide l\'étiquette du résultat.'
        },
        {
          question: 'Dans le code Python, on appelle un bouton par le texte qu\'il affiche à l\'écran, par exemple form.Calculer.',
          options: ['Vrai', 'Faux'],
          correct: 1,
          explanation: 'On l\'appelle par son objectName défini dans QtDesigner, par exemple form.btn_calculer. Le texte affiché (« Calculer ») n\'est pas un nom utilisable dans le code.'
        },
        {
          question: 'Si l\'interface contient deux boutons, le script contient deux lignes clicked.connect, une par bouton.',
          options: ['Vrai', 'Faux'],
          correct: 0,
          explanation: 'Chaque bouton est relié à son propre module : form.btn_calculer.clicked.connect(calculer) et form.btn_effacer.clicked.connect(effacer).'
        }
      ],
      quizAnswers: [null, null, null, null, null, null],
      quizChecked: false,
      quizScore: 0
    };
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

    // --- Simulateur Somme ---
    applySimPreset(a, b) {
      this.simA = a;
      this.simB = b;
      this.simResult = '—';
      this.simIsError = false;
      this.simTrace = [
        'Champs remplis : txt_a = "' + a + '", txt_b = "' + b + '".',
        'Cliquez sur Calculer pour exécuter le module calculer().'
      ];
    },
    runSimSomme() {
      const chA = this.simA;
      const chB = this.simB;
      const trace = [
        'Clic sur btn_calculer → le module calculer() s\'exécute.',
        'ch_a = form.txt_a.text()  →  ch_a = "' + chA + '"  (type str)',
        'ch_b = form.txt_b.text()  →  ch_b = "' + chB + '"  (type str)'
      ];
      const isNat = (s) => /^[0-9]+$/.test(s);
      if (isNat(chA) && isNat(chB)) {
        const s = parseInt(chA, 10) + parseInt(chB, 10);
        trace.push('ch_a.isdecimal() et ch_b.isdecimal() sont vrais.');
        trace.push('s = int("' + chA + '") + int("' + chB + '") = ' + s);
        trace.push('form.lbl_resultat.setText("' + chA + ' + ' + chB + ' = ' + s + '")');
        this.simResult = chA + ' + ' + chB + ' = ' + s;
        this.simIsError = false;
      } else {
        trace.push('isdecimal() est faux pour au moins une des deux saisies.');
        trace.push('form.lbl_resultat.setText("Donner a et b deux entiers naturels !")');
        this.simResult = 'Donner a et b deux entiers naturels !';
        this.simIsError = true;
      }
      trace.push('Le module se termine, le programme attend le prochain clic.');
      this.simTrace = trace;
    },
    resetSimSomme() {
      this.simTrace = [
        'Clic sur btn_effacer → le module effacer() s\'exécute.',
        'form.txt_a.clear()  →  le champ txt_a est vidé.',
        'form.txt_b.clear()  →  le champ txt_b est vidé.',
        'form.lbl_resultat.clear()  →  le résultat est vidé.',
        'Le module se termine, le programme attend le prochain clic.'
      ];
      this.simA = '';
      this.simB = '';
      this.simResult = '—';
      this.simIsError = false;
    },

    copyPythonCode() {
      const code = [
        'from PyQt5.uic import loadUi',
        'from PyQt5.QtWidgets import QApplication',
        '',
        'def calculer():',
        '    ch_a = form.txt_a.text()        # lire la saisie : toujours une chaîne',
        '    ch_b = form.txt_b.text()',
        '    if ch_a.isdecimal() and ch_b.isdecimal():',
        '        s = int(ch_a) + int(ch_b)   # convertir avant de calculer',
        '        form.lbl_resultat.setText(ch_a + " + " + ch_b + " = " + str(s))',
        '    else:',
        '        form.lbl_resultat.setText("Donner a et b deux entiers naturels !")',
        '',
        'def effacer():',
        '    form.txt_a.clear()              # vider le premier champ',
        '    form.txt_b.clear()              # vider le deuxième champ',
        '    form.lbl_resultat.clear()       # vider le résultat',
        '',
        'app = QApplication([])',
        'form = loadUi("somme.ui")',
        'form.show()',
        'form.btn_calculer.clicked.connect(calculer)',
        'form.btn_effacer.clicked.connect(effacer)',
        'app.exec_()'
      ].join('\n');
      const done = () => {
        this.copyStatus = 'Code copié !';
        setTimeout(() => { this.copyStatus = 'Copier le code'; }, 2000);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(done).catch(() => { this.copyStatus = 'Copie impossible'; });
      } else {
        this.copyStatus = 'Copie impossible';
      }
    },

    // --- Code à trous ---
    checkBlankScript() {
      let score = 0;
      for (const key of Object.keys(this.blankCorrect)) {
        if (this.blankAnswers[key] === this.blankCorrect[key]) score++;
      }
      this.blankScore = score;
      this.blankChecked = true;
    },
    resetBlankScript() {
      this.blankAnswers = { b1: '', b2: '', b3: '', b4: '', b5: '', b6: '', b7: '' };
      this.blankChecked = false;
      this.blankScore = 0;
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
