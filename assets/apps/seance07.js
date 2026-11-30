/**
 * assets/apps/seance07.js
 * Logique Vue 3 pour la Séance 7 : Interfaces Graphiques avec PyQt5 & QtDesigner
 * Conventions Officielles 2024-2025
 */

const { createApp } = Vue;

createApp({
  data() {
    return {
      currentPhase: 1,
      copyStatus: 'Copier le script Python',

      // 4 Phases conformes à la maquette des séances 1-6
      phases: [
        { title: "CLI vs GUI & Introduction à PyQt", shortTitle: "CLI vs GUI & PyQt", duration: "10 min" },
        { title: "QtDesigner & Les Widgets au programme", shortTitle: "Widgets & Labo PyQt", duration: "15 min" },
        { title: "Connexion .ui & Programme Python", shortTitle: "Script PyQt5 Somme", duration: "25 min" },
        { title: "Bilan & Auto-évaluation (Questions flash & Quiz)", shortTitle: "Bilan & Quiz", duration: "10 min" }
      ],

      // Questions orales (Phase 1)
      oralQuestions: [
        {
          id: 1,
          question: "Quelle est la différence principale entre une interface CLI et une interface GUI ?",
          algoAns: "CLI (Command Line Interface) repose sur la saisie de texte dans un terminal.",
          pyAns: "GUI (Graphical User Interface) permet une interaction visuelle (fenêtres, boutons, champs de texte) à la souris ou au clavier.",
          isOpen: false
        },
        {
          id: 2,
          question: "Pourquoi préfère-t-on concevoir l'interface avec QtDesigner plutôt que tout coder en Python ?",
          algoAns: "QtDesigner permet de dessiner visuellement le formulaire et de générer un fichier .ui.",
          pyAns: "On sépare ainsi le design (.ui) de la logique métier (.py) chargée via loadUi().",
          isOpen: false
        },
        {
          id: 3,
          question: "Quels sont les trois widgets au programme des sections scientifiques ?",
          algoAns: "Label (étiquette), Line Edit (champ de saisie) et Push Button (bouton de commande).",
          pyAns: "En PyQt5 : QLabel, QLineEdit et QPushButton.",
          isOpen: false
        }
      ],

      // Simulateur interactif PyQt5 : Application Somme (Phase 2)
      simVa: '15',
      simVb: '27',
      simResult: '15 + 27 = 42',
      simIsError: false,
      simTrace: [
        'form = loadUi("somme.ui")',
        'form.show()',
        'chva = form.va.text()  # "15"',
        'chvb = form.vb.text()  # "27"',
        's = int(chva) + int(chvb)  # 42',
        'form.res.setText("15 + 27 = 42")'
      ],

      // Questions flash (Phase 4)
      flashQuestions: [
        {
          expr: "Quel type retourne toujours la méthode text() d'un QLineEdit ?",
          resAlgo: "Une chaîne de caractères (str), même si l'utilisateur saisit des chiffres.",
          resPy: "chva = form.va.text()  # type str -> utiliser int(chva) pour calculer",
          type: "Typage QLineEdit",
          isOpen: false
        },
        {
          expr: "Comment charger un fichier d'interface QtDesigner nommé interface.ui ?",
          resAlgo: "Importer loadUi depuis PyQt5.uic puis appeler loadUi(\"interface.ui\").",
          resPy: "from PyQt5.uic import loadUi\nform = loadUi(\"interface.ui\")",
          type: "Chargement .ui",
          isOpen: false
        },
        {
          expr: "Comment associer un clic sur le bouton btncalc à la fonction play() ?",
          resAlgo: "Connecter le signal clicked du bouton au slot (fonction) play.",
          resPy: "form.btncalc.clicked.connect(play)  # sans parenthèses après play",
          type: "Signal & Slot",
          isOpen: false
        },
        {
          expr: "À quoi sert l'instruction app.exec_() en fin de script ?",
          resAlgo: "Elle lance la boucle principale d'événements de l'application graphique.",
          resPy: "Sans app.exec_(), la fenêtre s'ouvre puis se ferme immédiatement.",
          type: "Cycle de vie Qt",
          isOpen: false
        }
      ],

      // Quiz interactif de 8 questions
      quizQuestions: [
        {
          question: "Que signifie l'acronyme GUI ?",
          options: [
            "Graphical User Interface (Interface Graphique Utilisateur)",
            "General Utility Input",
            "Global Unit Instruction",
            "Graphical Universal Interpreter"
          ],
          correct: 0,
          explanation: "GUI désigne une Interface Graphique Utilisateur (fenêtres, boutons, champs de texte), par opposition au mode texte CLI."
        },
        {
          question: "Quelle est l'extension d'un fichier d'interface créé avec QtDesigner ?",
          options: [
            ".py",
            ".ui",
            ".qt",
            ".html"
          ],
          correct: 1,
          explanation: "QtDesigner enregistre les formulaires au format XML dans des fichiers d'extension .ui."
        },
        {
          question: "Quel widget permet à l'utilisateur de saisir une ligne de texte ?",
          options: [
            "Label (QLabel)",
            "Line Edit (QLineEdit)",
            "Push Button (QPushButton)",
            "Form (QWidget)"
          ],
          correct: 1,
          explanation: "Le composant Line Edit (QLineEdit) est un champ de saisie d'une ligne."
        },
        {
          question: "Quelle méthode permet de modifier le texte affiché dans un Label nommé res ?",
          options: [
            "form.res.getText(\"Bonjour\")",
            "form.res.setText(\"Bonjour\")",
            "form.res.text(\"Bonjour\")",
            "form.res.write(\"Bonjour\")"
          ],
          correct: 1,
          explanation: "text() sert à lire le texte d'un composant, tandis que setText(...) sert à modifier le texte affiché."
        },
        {
          question: "Quelle instruction est correcte pour connecter le clic sur btncalc à la fonction play ?",
          options: [
            "form.btncalc.clicked.connect(play())",
            "form.btncalc.clicked.connect(play)",
            "form.btncalc.connect(play)",
            "play.connect(form.btncalc)"
          ],
          correct: 1,
          explanation: "On passe la référence de la fonction play sans parenthèses : form.btncalc.clicked.connect(play)."
        },
        {
          question: "Pourquoi utilise-t-on chva.isdecimal() avant int(chva) dans l'application Somme ?",
          options: [
            "Pour trier les chiffres de chva",
            "Pour vérifier que la chaîne saisie représente bien un entier positif valide avant la conversion",
            "Pour convertir automatiquement chva en réel",
            "Pour effacer le champ de texte"
          ],
          correct: 1,
          explanation: "int(chva) déclencherait une erreur (ValueError) si l'utilisateur saisit des lettres ou laisse le champ vide."
        },
        {
          question: "Quel module importe-t-on pour charger dynamiquement un fichier .ui en PyQt5 ?",
          options: [
            "from PyQt5.uic import loadUi",
            "from PyQt5.QtWidgets import loadUi",
            "from numpy import loadUi",
            "from QtDesigner import openUi"
          ],
          correct: 0,
          explanation: "La fonction loadUi se trouve dans le sous-module PyQt5.uic."
        },
        {
          question: "Où doit être enregistré le fichier somme.ui par rapport au script somme.py si on écrit loadUi(\"somme.ui\") ?",
          options: [
            "Dans le répertoire système C:\\Windows",
            "Dans le même dossier que le script somme.py",
            "Obligatoirement sur le Bureau",
            "Dans le dossier d'installation de Python"
          ],
          correct: 1,
          explanation: "Avec un chemin relatif simple (\"somme.ui\"), le fichier .ui doit se trouver dans le même dossier d'exécution que le script Python."
        }
      ],
      quizAnswers: {},
      quizChecked: false,

      // Mini-atelier Code à trous PyQt5 (Phase 4)
      blankAnswers: {
        b1: '',
        b2: '',
        b3: '',
        b4: ''
      },
      blankChecked: false
    };
  },

  computed: {
    quizScore() {
      let score = 0;
      this.quizQuestions.forEach((q, idx) => {
        if (this.quizAnswers[idx] === q.correct) score++;
      });
      return score;
    },
    blankScore() {
      const expected = { b1: 'text()', b2: 'setText', b3: 'loadUi', b4: 'clicked.connect' };
      let s = 0;
      Object.keys(expected).forEach(k => {
        if (this.blankAnswers[k] === expected[k]) s++;
      });
      return s;
    }
  },

  methods: {
    setPhase(p) {
      this.currentPhase = p;
      window.location.hash = p === 'all' ? '#all' : `#phase${p}`;
      window.scrollTo({ top: 0, behavior: 'smooth' });
      this.$nextTick(() => {
        if (window.hljs) {
          document.querySelectorAll('pre code').forEach((el) => {
            window.hljs.highlightElement(el);
          });
        }
      });
    },

    nextPhase() {
      if (this.currentPhase < this.phases.length) {
        this.setPhase(this.currentPhase + 1);
      }
    },

    prevPhase() {
      if (this.currentPhase > 1) {
        this.setPhase(this.currentPhase - 1);
      }
    },

    runSimSomme() {
      const chva = this.simVa.trim();
      const chvb = this.simVb.trim();
      const isDec = (s) => s !== '' && /^\d+$/.test(s);

      if (isDec(chva) && isDec(chvb)) {
        const s = parseInt(chva, 10) + parseInt(chvb, 10);
        this.simResult = `${chva} + ${chvb} = ${s}`;
        this.simIsError = false;
        this.simTrace = [
          `chva = form.va.text()  # "${chva}"`,
          `chvb = form.vb.text()  # "${chvb}"`,
          `chva.isdecimal() and chvb.isdecimal()  # True`,
          `s = int(chva) + int(chvb)  # ${s}`,
          `form.res.setText("${this.simResult}")`
        ];
      } else {
        this.simResult = 'Donner a et b deux entiers !';
        this.simIsError = true;
        this.simTrace = [
          `chva = form.va.text()  # "${chva}"`,
          `chvb = form.vb.text()  # "${chvb}"`,
          `chva.isdecimal() and chvb.isdecimal()  # False`,
          `form.res.setText("${this.simResult}")`
        ];
      }
    },

    resetSimSomme() {
      this.simVa = '';
      this.simVb = '';
      this.simResult = 'Résultat affiché ici...';
      this.simIsError = false;
      this.simTrace = [
        'form = loadUi("somme.ui")',
        'form.show()',
        '# En attente d\'un clic sur btncalc...'
      ];
    },

    applySimPreset(a, b) {
      this.simVa = a;
      this.simVb = b;
      this.runSimSomme();
    },

    checkBlankScript() {
      this.blankChecked = true;
    },

    resetBlankScript() {
      this.blankAnswers = { b1: '', b2: '', b3: '', b4: '' };
      this.blankChecked = false;
    },

    selectQuizOption(qIdx, oIdx) {
      if (this.quizChecked) return;
      this.quizAnswers[qIdx] = oIdx;
    },

    checkQuiz() {
      this.quizChecked = true;
    },

    resetQuiz() {
      this.quizAnswers = {};
      this.quizChecked = false;
    },

    copyPythonCode() {
      const code = `from PyQt5.uic import loadUi
from PyQt5.QtWidgets import QApplication

def play():
    chva = form.va.text()  # type str
    chvb = form.vb.text()  # type str
    if chvb != "" and chva != "" and chva.isdecimal() and chvb.isdecimal():
        s = int(chva) + int(chvb)
        form.res.setText(chva + " + " + chvb + " = " + str(s))
    else:
        form.res.setText("Donner a et b deux entiers !")

app = QApplication([])
form = loadUi("somme.ui")
form.show()
form.btncalc.clicked.connect(play)
app.exec_()`;

      navigator.clipboard.writeText(code).then(() => {
        this.copyStatus = 'Copié !';
        setTimeout(() => { this.copyStatus = 'Copier le script Python'; }, 2000);
      });
    },

    initFromHash() {
      const hash = window.location.hash.toLowerCase();
      if (hash === '#all') {
        this.currentPhase = 'all';
      } else if (hash === '#phase1') {
        this.currentPhase = 1;
      } else if (hash === '#phase2') {
        this.currentPhase = 2;
      } else if (hash === '#phase3') {
        this.currentPhase = 3;
      } else if (hash === '#phase4') {
        this.currentPhase = 4;
      }
    }
  },

  mounted() {
    this.initFromHash();
    window.addEventListener('hashchange', () => {
      this.initFromHash();
    });
    this.$nextTick(() => {
      if (window.hljs) {
        document.querySelectorAll('pre code').forEach((el) => {
          window.hljs.highlightElement(el);
        });
      }
    });
  }
}).mount('#app');
