import React, { useState, useEffect, createContext, useContext, useCallback, useRef } from 'react';
import { ChevronRight, Trophy, Target, Clock, BookOpen, Award, Zap, CheckCircle, XCircle, HelpCircle, Star, Lock, Unlock, Volume2, VolumeX, RefreshCw, ArrowRight, Brain, TrendingUp } from 'lucide-react';

// ==================== CONTEXT & TYPES ====================
const AppContext = createContext();

const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};

// Types
const ExerciseTypes = {
  TRANSFORMATION: 'transformation',
  MULTIPLE_CHOICE: 'multiple_choice',
  DRAG_DROP: 'drag_drop',
  MATCH: 'match',
  ORDER: 'order',
  FILL_BLANK: 'fill_blank',
  KWT: 'kwt'
};

// ==================== DATA ====================
const modulesData = [
  {
    id: 'reporting_verbs',
    title: 'Reporting Verbs',
    description: 'Verbos de reporte y sus estructuras',
    icon: '💬',
    color: 'from-purple-500 to-pink-500',
    theory: {
      title: 'Reporting Verbs - Estructuras',
      content: [
        { pattern: 'verb + infinitive', examples: ['agree to', 'decide to', 'offer to', 'promise to', 'refuse to', 'threaten to'] },
        { pattern: 'verb + object + infinitive', examples: ['advise sb to', 'beg sb to', 'encourage sb to', 'invite sb to', 'persuade sb to', 'remind sb to', 'tell sb to', 'warn sb to'] },
        { pattern: 'verb (+ that) + clause', examples: ['accept that', 'admit that', 'claim that', 'explain that', 'recommend that', 'say that', 'suggest that'] },
        { pattern: 'verb + -ing', examples: ['admit doing', 'deny doing', 'recommend doing', 'suggest doing'] },
        { pattern: 'verb + preposition + -ing', examples: ['apologise for doing', 'insist on doing'] },
        { pattern: 'verb + object + preposition + -ing', examples: ['accuse sb of doing', 'blame sb for doing', 'congratulate sb on doing'] }
      ]
    },
    exercises: [
      {
        type: ExerciseTypes.TRANSFORMATION,
        question: '"We should pay for his ticket," she said.',
        keyword: 'suggest',
        answer: ['She suggested paying for his ticket', 'She suggested that they should pay for his ticket', 'She suggested that they pay for his ticket'],
        explanation: 'Suggest puede ir seguido de -ing o that + clause',
        hint: 'Suggest + -ing o suggest + that...'
      },
      {
        type: ExerciseTypes.MULTIPLE_CHOICE,
        question: '"Please be on time," she told me. → She ___ me to be on time.',
        options: ['reminded', 'remembered', 'recalled', 'memorized'],
        answer: 0,
        explanation: 'Remind + object + to infinitive se usa para recordarle a alguien que haga algo',
        hint: 'Piensa en un verbo que significa "recordar a alguien"'
      },
      {
        type: ExerciseTypes.MATCH,
        question: 'Empareja el verbo con su estructura correcta',
        pairs: [
          { left: 'promise', right: '+ to infinitive' },
          { left: 'warn', right: '+ object + to infinitive' },
          { left: 'suggest', right: '+ -ing / that clause' },
          { left: 'apologise', right: '+ for + -ing' }
        ],
        explanation: 'Cada reporting verb tiene su propia estructura gramatical',
        hint: 'Promise es personal, warn es para otra persona'
      },
      {
        type: ExerciseTypes.FILL_BLANK,
        question: 'He accused me ___ stealing his pen.',
        answer: 'of',
        explanation: 'Accuse siempre va seguido de "of" + -ing',
        hint: 'Preposición de dos letras'
      },
      {
        type: ExerciseTypes.KWT,
        question: '"I\'ll help you with your homework," Tom said.',
        keyword: 'promised',
        answer: ['Tom promised to help me with my homework', 'Tom promised that he would help me with my homework'],
        explanation: 'Promise puede ir con to + infinitive o con that + would',
        hint: 'Promise + to infinitive'
      },
      {
        type: ExerciseTypes.ORDER,
        question: 'Ordena: [admitted] [that] [he] [the money] [had taken]',
        words: ['admitted', 'that', 'he', 'had taken', 'the money'],
        answer: ['He', 'admitted', 'that', 'he', 'had', 'taken', 'the', 'money'],
        correctOrder: 'He admitted that he had taken the money',
        explanation: 'El orden en reported speech: Subject + reporting verb + that + clause',
        hint: 'Sujeto + verbo de reporte + that...'
      },
      {
        type: ExerciseTypes.TRANSFORMATION,
        question: '"Don\'t forget to lock the door," she said to him.',
        keyword: 'reminded',
        answer: ['She reminded him to lock the door', 'She reminded him not to forget to lock the door'],
        explanation: 'Remind + object + to infinitive para recordatorios',
        hint: 'Remind + him + to...'
      },
      {
        type: ExerciseTypes.MULTIPLE_CHOICE,
        question: 'She ___ for being late to the meeting.',
        options: ['apologised', 'apologised to', 'apologised for', 'apologised of'],
        answer: 0,
        explanation: 'Apologise (sin preposición) o apologise for + -ing',
        hint: 'Sin preposición cuando no hay verbo después'
      }
    ]
  },
  {
    id: 'changes',
    title: 'Cambios de Tiempos',
    description: 'Backshift y cambios de pronombres',
    icon: '⏰',
    color: 'from-blue-500 to-cyan-500',
    theory: {
      title: 'Backshift - Cambios de Tiempos Verbales',
      content: [
        { pattern: 'Present Simple → Past Simple', examples: ['"I like coffee" → He said he liked coffee'] },
        { pattern: 'Present Continuous → Past Continuous', examples: ['"I am working" → She said she was working'] },
        { pattern: 'Present Perfect → Past Perfect', examples: ['"I have finished" → He said he had finished'] },
        { pattern: 'Past Simple → Past Perfect', examples: ['"I saw her" → She said she had seen her'] },
        { pattern: 'Will → Would', examples: ['"I will help" → He said he would help'] },
        { pattern: 'Can → Could', examples: ['"I can swim" → She said she could swim'] },
        { pattern: 'Must → Had to', examples: ['"I must go" → He said he had to go'] }
      ]
    },
    exercises: [
      {
        type: ExerciseTypes.TRANSFORMATION,
        question: '"I like Kate\'s shoes," said Jack.',
        keyword: 'liked',
        answer: ['Jack said that he liked Kate\'s shoes', 'Jack said he liked Kate\'s shoes'],
        explanation: 'Present Simple (like) → Past Simple (liked) en reported speech',
        hint: 'Present → Past'
      },
      {
        type: ExerciseTypes.MULTIPLE_CHOICE,
        question: '"I saw that car on TV," Kate said. → Kate said she ___ that car on TV.',
        options: ['saw', 'had seen', 'has seen', 'was seeing'],
        answer: 1,
        explanation: 'Past Simple (saw) → Past Perfect (had seen)',
        hint: 'Past Simple cambia a Past Perfect'
      },
      {
        type: ExerciseTypes.FILL_BLANK,
        question: '"I am reading a book." → She said she ___ reading a book.',
        answer: 'was',
        explanation: 'Present Continuous (am reading) → Past Continuous (was reading)',
        hint: 'am → was'
      },
      {
        type: ExerciseTypes.KWT,
        question: '"We will arrive tomorrow," they said.',
        keyword: 'would',
        answer: ['They said they would arrive tomorrow', 'They said that they would arrive tomorrow', 'They said they would arrive the next day'],
        explanation: 'Will → Would en reported speech',
        hint: 'will → would'
      },
      {
        type: ExerciseTypes.TRANSFORMATION,
        question: '"I can\'t find my keys," Tom said.',
        keyword: 'couldn\'t',
        answer: ['Tom said he couldn\'t find his keys', 'Tom said that he couldn\'t find his keys'],
        explanation: 'Can\'t → Couldn\'t en reported speech',
        hint: 'can\'t → couldn\'t'
      },
      {
        type: ExerciseTypes.MULTIPLE_CHOICE,
        question: '"I have finished my homework." → He said he ___ his homework.',
        options: ['finished', 'has finished', 'had finished', 'was finishing'],
        answer: 2,
        explanation: 'Present Perfect → Past Perfect',
        hint: 'have/has + past participle → had + past participle'
      },
      {
        type: ExerciseTypes.DRAG_DROP,
        question: 'Construye: "I must leave now" → He said...',
        pieces: ['he', 'had to', 'leave', 'then', 'that'],
        answer: 'He said that he had to leave then',
        explanation: 'Must → Had to, now → then',
        hint: 'must → had to'
      },
      {
        type: ExerciseTypes.FILL_BLANK,
        question: '"These are my friends." → She said ___ were her friends.',
        answer: 'those',
        explanation: 'These → Those en reported speech',
        hint: 'Demostrativo plural lejano'
      }
    ]
  },
  {
    id: 'reported_questions',
    title: 'Reported Questions',
    description: 'Preguntas en estilo indirecto',
    icon: '❓',
    color: 'from-green-500 to-emerald-500',
    theory: {
      title: 'Reported Questions - Estructura',
      content: [
        { pattern: 'Yes/No Questions', examples: ['"Do you like it?" → She asked if/whether I liked it'] },
        { pattern: 'Wh- Questions', examples: ['"Where is he?" → She asked where he was'] },
        { pattern: 'Orden de palabras', examples: ['Question: Aux + S + V → Statement: S + V'] },
        { pattern: 'Cambios de tiempo', examples: ['Aplican las mismas reglas de backshift'] }
      ]
    },
    exercises: [
      {
        type: ExerciseTypes.TRANSFORMATION,
        question: '"Could I borrow your bike?" she asked.',
        keyword: 'if',
        answer: ['She asked if she could borrow my bike', 'She asked whether she could borrow my bike'],
        explanation: 'Yes/No questions usan if/whether en reported speech',
        hint: 'if/whether + sujeto + verbo'
      },
      {
        type: ExerciseTypes.MULTIPLE_CHOICE,
        question: '"Where is the swimming pool?" → He asked her where the swimming pool ___.',
        options: ['is', 'was', 'were', 'be'],
        answer: 1,
        explanation: 'Is → Was, y el orden cambia a afirmativo',
        hint: 'Present → Past'
      },
      {
        type: ExerciseTypes.FILL_BLANK,
        question: '"Do you speak English?" → She asked me ___ I spoke English.',
        answer: 'if',
        alternatives: ['whether'],
        explanation: 'Yes/No questions necesitan if o whether',
        hint: 'Conjunción condicional'
      },
      {
        type: ExerciseTypes.KWT,
        question: '"What time does the train leave?" he asked.',
        keyword: 'what',
        answer: ['He asked what time the train left', 'He asked what time the train departed'],
        explanation: 'Wh-questions: what time + sujeto + verbo (orden afirmativo)',
        hint: 'what time + the train + left'
      },
      {
        type: ExerciseTypes.ORDER,
        question: 'Ordena: [asked] [she] [whether] [ready] [I] [was]',
        words: ['asked', 'she', 'whether', 'ready', 'I', 'was'],
        answer: ['She', 'asked', 'whether', 'I', 'was', 'ready'],
        correctOrder: 'She asked whether I was ready',
        explanation: 'Orden: Sujeto + asked + whether + sujeto + verbo + complemento',
        hint: 'She asked whether...'
      },
      {
        type: ExerciseTypes.TRANSFORMATION,
        question: '"Why did you leave that job?" she asked him.',
        keyword: 'why',
        answer: ['She asked him why he had left that job', 'She asked him why he left that job'],
        explanation: 'Did leave → had left (Past Simple → Past Perfect)',
        hint: 'why + he + had left'
      },
      {
        type: ExerciseTypes.MULTIPLE_CHOICE,
        question: '"Have you seen my keys?" → He asked if I ___ his keys.',
        options: ['have seen', 'had seen', 'saw', 'was seeing'],
        answer: 1,
        explanation: 'Present Perfect → Past Perfect en preguntas reportadas',
        hint: 'have seen → had seen'
      },
      {
        type: ExerciseTypes.FILL_BLANK,
        question: '"When will you arrive?" → She asked when I ___ arrive.',
        answer: 'would',
        explanation: 'Will → Would en reported questions',
        hint: 'Futuro en pasado'
      }
    ]
  },
  {
    id: 'imperatives',
    title: 'Reported Imperatives',
    description: 'Órdenes y peticiones en estilo indirecto',
    icon: '⚡',
    color: 'from-orange-500 to-red-500',
    theory: {
      title: 'Reported Imperatives - Estructura',
      content: [
        { pattern: 'Afirmativas', examples: ['"Open the door" → He told me to open the door'] },
        { pattern: 'Negativas', examples: ['"Don\'t be late" → She told me not to be late'] },
        { pattern: 'Verbos comunes', examples: ['tell, ask, order, command, beg, advise, warn'] },
        { pattern: 'Estructura', examples: ['verb + object + (not) to + infinitive'] }
      ]
    },
    exercises: [
      {
        type: ExerciseTypes.TRANSFORMATION,
        question: '"Please open your suitcase," said the customs official.',
        keyword: 'asked',
        answer: ['The customs official asked me to open my suitcase', 'The customs official asked him to open his suitcase'],
        explanation: 'Imperatives con "please" → asked + object + to + infinitive',
        hint: 'asked + me/him + to open'
      },
      {
        type: ExerciseTypes.MULTIPLE_CHOICE,
        question: '"Don\'t walk on the grass!" → The official told them ___ on the grass.',
        options: ['to not walk', 'not to walk', 'not walking', 'don\'t walk'],
        answer: 1,
        explanation: 'Negativas: told + object + NOT TO + infinitive',
        hint: 'not to + infinitive'
      },
      {
        type: ExerciseTypes.FILL_BLANK,
        question: '"Close the door." → She told me ___ close the door.',
        answer: 'to',
        explanation: 'Imperatives afirmativos: verb + object + TO + infinitive',
        hint: 'Partícula infinitiva'
      },
      {
        type: ExerciseTypes.KWT,
        question: '"Don\'t be late," he said.',
        keyword: 'not',
        answer: ['He told me not to be late', 'He asked me not to be late', 'He warned me not to be late'],
        explanation: 'Imperativos negativos: verb + object + not to + infinitive',
        hint: 'told/asked + me + not to'
      },
      {
        type: ExerciseTypes.TRANSFORMATION,
        question: '"Stand up!" the teacher said.',
        keyword: 'told',
        answer: ['The teacher told us to stand up', 'The teacher told them to stand up', 'The teacher told me to stand up'],
        explanation: 'Órdenes directas → told + object + to + infinitive',
        hint: 'told + us/them/me + to'
      },
      {
        type: ExerciseTypes.DRAG_DROP,
        question: 'Construye: "Be careful!" → She warned...',
        pieces: ['me', 'to', 'be', 'careful', 'warned'],
        answer: 'She warned me to be careful',
        explanation: 'Warn + object + to + infinitive para advertencias',
        hint: 'warned + me + to be'
      },
      {
        type: ExerciseTypes.MULTIPLE_CHOICE,
        question: '"Please don\'t smoke here." → He ___ me not to smoke there.',
        options: ['said', 'asked', 'spoke', 'talked'],
        answer: 1,
        explanation: 'Con "please" usamos "asked" en lugar de "told"',
        hint: 'Please = petición educada'
      },
      {
        type: ExerciseTypes.FILL_BLANK,
        question: '"Don\'t forget your passport." → She reminded me ___ to forget my passport.',
        answer: 'not',
        explanation: 'Remind + object + not to + infinitive',
        hint: 'Negación antes de "to"'
      }
    ]
  }
];

// KWT exercises pool
const kwtExercises = [
  {
    question: '"Close the door," she said to me.',
    keyword: 'told',
    answer: ['She told me to close the door'],
    explanation: 'Imperatives → told + object + to + infinitive',
    hint: 'told + me + to'
  },
  {
    question: '"Why did you leave that job?" she asked him.',
    keyword: 'why',
    answer: ['She asked him why he had left that job', 'She asked him why he left that job'],
    explanation: 'Wh-questions con backshift de tiempos',
    hint: 'asked + why + had left'
  },
  {
    question: '"We are enjoying the party," Tom said.',
    keyword: 'was',
    answer: ['Tom said he was enjoying the party', 'Tom said that he was enjoying the party'],
    explanation: 'Present Continuous → Past Continuous',
    hint: 'are → was/were'
  },
  {
    question: '"I\'ll call you tomorrow," she promised.',
    keyword: 'would',
    answer: ['She promised she would call me tomorrow', 'She promised that she would call me tomorrow', 'She promised she would call me the next day'],
    explanation: 'Will → Would con promise',
    hint: 'promised + would'
  },
  {
    question: '"You should study harder," the teacher advised.',
    keyword: 'advised',
    answer: ['The teacher advised me to study harder', 'The teacher advised us to study harder', 'The teacher advised them to study harder'],
    explanation: 'Advise + object + to + infinitive',
    hint: 'advised + object + to'
  },
  {
    question: '"Have you finished your homework?" my mother asked.',
    keyword: 'if',
    answer: ['My mother asked if I had finished my homework', 'My mother asked whether I had finished my homework'],
    explanation: 'Yes/No questions con if/whether',
    hint: 'asked + if + had finished'
  },
  {
    question: '"I didn\'t take your pen," he denied.',
    keyword: 'taking',
    answer: ['He denied taking my pen', 'He denied taking the pen'],
    explanation: 'Deny + -ing form',
    hint: 'denied + taking'
  },
  {
    question: '"Let\'s go to the cinema," she suggested.',
    keyword: 'suggested',
    answer: ['She suggested going to the cinema', 'She suggested that we go to the cinema', 'She suggested that we should go to the cinema'],
    explanation: 'Suggest + -ing o that clause',
    hint: 'suggested + going / that we'
  },
  {
    question: '"I\'m sorry I broke your vase," he said.',
    keyword: 'apologised',
    answer: ['He apologised for breaking my vase', 'He apologised for having broken my vase'],
    explanation: 'Apologise + for + -ing',
    hint: 'apologised + for + breaking'
  },
  {
    question: '"You stole my idea!" she said to him.',
    keyword: 'accused',
    answer: ['She accused him of stealing her idea', 'She accused him of having stolen her idea'],
    explanation: 'Accuse + object + of + -ing',
    hint: 'accused + him + of + stealing'
  },
  {
    question: '"Don\'t touch that button," the engineer warned.',
    keyword: 'not',
    answer: ['The engineer warned me not to touch that button', 'The engineer warned us not to touch that button'],
    explanation: 'Warn + object + not to + infinitive',
    hint: 'warned + not to'
  },
  {
    question: '"Where do you live?" she asked me.',
    keyword: 'where',
    answer: ['She asked me where I lived', 'She asked where I lived'],
    explanation: 'Wh-question con orden afirmativo',
    hint: 'asked + where + I + lived'
  },
  {
    question: '"I can help you with that," he offered.',
    keyword: 'offered',
    answer: ['He offered to help me with that', 'He offered to help us with that'],
    explanation: 'Offer + to + infinitive',
    hint: 'offered + to help'
  },
  {
    question: '"You must wear a helmet," the instructor said.',
    keyword: 'had',
    answer: ['The instructor said I had to wear a helmet', 'The instructor said we had to wear a helmet'],
    explanation: 'Must → Had to en reported speech',
    hint: 'must → had to'
  },
  {
    question: '"I won\'t tell anyone," she promised.',
    keyword: 'promised',
    answer: ['She promised not to tell anyone', 'She promised that she wouldn\'t tell anyone'],
    explanation: 'Promise + not to o that + wouldn\'t',
    hint: 'promised + not to / wouldn\'t'
  },
  {
    question: '"The meeting is at 3 PM," he informed us.',
    keyword: 'was',
    answer: ['He informed us that the meeting was at 3 PM', 'He informed us the meeting was at 3 PM'],
    explanation: 'Is → Was en reported speech',
    hint: 'is → was'
  },
  {
    question: '"Did you see the accident?" the police asked.',
    keyword: 'whether',
    answer: ['The police asked whether I had seen the accident', 'The police asked whether we had seen the accident'],
    explanation: 'Yes/No questions con whether',
    hint: 'asked + whether + had seen'
  },
  {
    question: '"Please sit down," the doctor said.',
    keyword: 'asked',
    answer: ['The doctor asked me to sit down', 'The doctor asked us to sit down'],
    explanation: 'Please + imperative → asked + to',
    hint: 'asked + to sit'
  },
  {
    question: '"I\'ve never been to Paris," she admitted.',
    keyword: 'had',
    answer: ['She admitted that she had never been to Paris', 'She admitted she had never been to Paris'],
    explanation: 'Present Perfect → Past Perfect',
    hint: 'have been → had been'
  },
  {
    question: '"You should see a doctor," he recommended.',
    keyword: 'recommended',
    answer: ['He recommended seeing a doctor', 'He recommended that I see a doctor', 'He recommended that I should see a doctor'],
    explanation: 'Recommend + -ing o that clause',
    hint: 'recommended + seeing / that'
  }
];

// ==================== STORAGE ====================
const Storage = {
  get: (key) => {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  },
  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error('Storage error:', e);
    }
  },
  getProgress: () => Storage.get('progress') || {},
  setProgress: (progress) => Storage.set('progress', progress),
  getBadges: () => Storage.get('badges') || [],
  setBadges: (badges) => Storage.set('badges', badges),
  getPreferences: () => Storage.get('preferences') || { timerEnabled: false, timerMinutes: 5, soundEnabled: true },
  setPreferences: (prefs) => Storage.set('preferences', prefs),
  getLastScore: () => Storage.get('lastScore') || null,
  setLastScore: (score) => Storage.set('lastScore', score)
};

// ==================== VALIDATORS ====================
const Validators = {
  normalize: (text) => {
    return text
      .toLowerCase()
      .trim()
      .replace(/\s+/g, ' ')
      .replace(/['']/g, "'")
      .replace(/[""]/g, '"');
  },
  
  checkAnswer: (userAnswer, correctAnswers) => {
    const normalized = Validators.normalize(userAnswer);
    const answers = Array.isArray(correctAnswers) ? correctAnswers : [correctAnswers];
    
    return answers.some(answer => {
      const normalizedCorrect = Validators.normalize(answer);
      // Exact match
      if (normalized === normalizedCorrect) return true;
      // Without 'that' (optional)
      if (normalized === normalizedCorrect.replace(' that ', ' ')) return true;
      if (normalized === normalizedCorrect.replace(' that', '')) return true;
      // With contractions
      const contractions = {
        "I'd": "I would", "he'd": "he would", "she'd": "she would",
        "they'd": "they would", "we'd": "we would",
        "I'll": "I will", "he'll": "he will", "she'll": "she will",
        "can't": "cannot", "couldn't": "could not",
        "won't": "will not", "wouldn't": "would not"
      };
      let expandedUser = normalized;
      let contractedUser = normalized;
      Object.entries(contractions).forEach(([cont, exp]) => {
        expandedUser = expandedUser.replace(Validators.normalize(cont), Validators.normalize(exp));
        contractedUser = contractedUser.replace(Validators.normalize(exp), Validators.normalize(cont));
      });
      
      return expandedUser === normalizedCorrect || contractedUser === normalizedCorrect;
    });
  }
};

// ==================== SCORING ====================
const Scoring = {
  calculatePoints: (isCorrect, streak, hintUsed) => {
    if (!isCorrect) return { points: 0, streak: 0 };
    
    let points = 10;
    const newStreak = streak + 1;
    
    if (newStreak >= 3) {
      points += (newStreak - 2) * 2;
    }
    
    if (hintUsed) {
      points -= 2;
    }
    
    return { points: Math.max(points, 1), streak: newStreak };
  },
  
  checkBadgeEarned: (moduleId, score, badges) => {
    const newBadges = [];
    
    if (!badges.includes('first_steps') && score > 0) {
      newBadges.push('first_steps');
    }
    
    if (moduleId === 'changes' && score === 100 && !badges.includes('backshift_master')) {
      newBadges.push('backshift_master');
    }
    
    if (score >= 100 && !badges.includes('reporter_pro')) {
      newBadges.push('reporter_pro');
    }
    
    return newBadges;
  }
};

// ==================== COMPONENTS ====================

// Card Component
const Card = ({ children, className = '', gradient = false, colors = '' }) => (
  <div className={`
    relative rounded-xl border-4 border-black 
    ${gradient ? `bg-gradient-to-br ${colors}` : 'bg-white'}
    shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]
    hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]
    hover:translate-x-[-2px] hover:translate-y-[-2px]
    transition-all duration-200
    ${className}
  `}>
    {children}
  </div>
);

// Button Component
const Button = ({ children, onClick, variant = 'primary', disabled = false, className = '', icon: Icon }) => {
  const variants = {
    primary: 'bg-gradient-to-r from-purple-500 to-pink-500 text-white',
    secondary: 'bg-gradient-to-r from-gray-100 to-gray-200 text-black',
    success: 'bg-gradient-to-r from-green-500 to-emerald-500 text-white',
    danger: 'bg-gradient-to-r from-red-500 to-pink-500 text-white',
    warning: 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white'
  };
  
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        relative px-6 py-3 font-bold text-lg
        border-4 border-black rounded-xl
        ${variants[variant]}
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:translate-x-[-2px] hover:translate-y-[-2px]'}
        shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]
        ${!disabled && 'hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]'}
        transition-all duration-200
        flex items-center gap-2
        ${className}
      `}
    >
      {Icon && <Icon className="w-5 h-5" />}
      {children}
    </button>
  );
};

// Progress Bar
const ProgressBar = ({ value, max, className = '' }) => (
  <div className={`w-full h-8 bg-gray-200 border-4 border-black rounded-full overflow-hidden ${className}`}>
    <div 
      className="h-full bg-gradient-to-r from-green-400 to-emerald-500 transition-all duration-500"
      style={{ width: `${(value / max) * 100}%` }}
    >
      <div className="h-full flex items-center justify-center text-black font-bold">
        {Math.round((value / max) * 100)}%
      </div>
    </div>
  </div>
);

// Badge Component
const Badge = ({ badge, isNew = false }) => {
  const badges = {
    first_steps: { icon: '🎯', title: 'Primeros Pasos', desc: 'Completaste tu primer módulo' },
    backshift_master: { icon: '⏰', title: 'Maestro del Backshift', desc: '100% en cambios de tiempos' },
    reporter_pro: { icon: '📰', title: 'Reporter Pro', desc: '10/10 en quiz sin pistas' },
    streak_king: { icon: '🔥', title: 'Rey de Rachas', desc: 'Racha de 10 respuestas correctas' },
    perfect_quiz: { icon: '💯', title: 'Quiz Perfecto', desc: 'Puntuación perfecta en quiz' }
  };
  
  const b = badges[badge] || { icon: '🏆', title: badge, desc: '' };
  
  return (
    <Card className={`p-4 text-center ${isNew ? 'animate-bounce' : ''}`}>
      <div className="text-4xl mb-2">{b.icon}</div>
      <h3 className="font-bold text-sm">{b.title}</h3>
      <p className="text-xs text-gray-600">{b.desc}</p>
      {isNew && <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full border-2 border-black">¡NUEVO!</div>}
    </Card>
  );
};

// Timer Component
const Timer = ({ minutes, onTimeUp }) => {
  const [timeLeft, setTimeLeft] = useState(minutes * 60);
  const intervalRef = useRef(null);
  
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          onTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    
    return () => clearInterval(intervalRef.current);
  }, [onTimeUp]);
  
  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const isWarning = timeLeft <= 30;
  
  return (
    <div className={`flex items-center gap-2 px-4 py-2 border-4 border-black rounded-lg ${isWarning ? 'bg-red-100 animate-pulse' : 'bg-white'}`}>
      <Clock className={`w-5 h-5 ${isWarning ? 'text-red-500' : 'text-black'}`} />
      <span className={`font-bold text-lg ${isWarning ? 'text-red-500' : ''}`}>
        {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
      </span>
    </div>
  );
};

// ==================== EXERCISE COMPONENTS ====================

// Transformation Exercise
const TransformationExercise = ({ exercise, onAnswer }) => {
  const [userAnswer, setUserAnswer] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  
  const handleSubmit = () => {
    const correct = Validators.checkAnswer(userAnswer, exercise.answer);
    setIsCorrect(correct);
    setSubmitted(true);
    onAnswer(correct, showHint);
  };
  
  return (
    <div className="space-y-4">
      <div className="bg-gray-100 p-4 rounded-lg border-2 border-black">
        <p className="font-semibold">Transforma usando: <span className="text-purple-600">{exercise.keyword}</span></p>
        <p className="mt-2 text-lg">{exercise.question}</p>
      </div>
      
      <input
        type="text"
        value={userAnswer}
        onChange={(e) => setUserAnswer(e.target.value)}
        placeholder="Escribe tu respuesta aquí..."
        disabled={submitted}
        className="w-full px-4 py-3 border-4 border-black rounded-lg text-lg focus:outline-none focus:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
      />
      
      {!submitted && (
        <div className="flex gap-2">
          <Button onClick={handleSubmit} disabled={!userAnswer.trim()}>
            Verificar
          </Button>
          <Button 
            variant="secondary" 
            onClick={() => setShowHint(!showHint)}
            icon={HelpCircle}
          >
            Pista (-2 pts)
          </Button>
        </div>
      )}
      
      {showHint && !submitted && (
        <div className="bg-yellow-100 p-3 rounded-lg border-2 border-black">
          💡 {exercise.hint}
        </div>
      )}
      
      {submitted && (
        <div className={`p-4 rounded-lg border-4 border-black ${isCorrect ? 'bg-green-100' : 'bg-red-100'}`}>
          <div className="flex items-center gap-2 mb-2">
            {isCorrect ? <CheckCircle className="text-green-600" /> : <XCircle className="text-red-600" />}
            <span className="font-bold">{isCorrect ? '¡Correcto!' : 'Incorrecto'}</span>
          </div>
          <p className="text-sm mb-2">{exercise.explanation}</p>
          {!isCorrect && (
            <p className="text-sm font-semibold">
              Respuesta(s) correcta(s): {Array.isArray(exercise.answer) ? exercise.answer.join(' / ') : exercise.answer}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

// Multiple Choice Exercise
const MultipleChoiceExercise = ({ exercise, onAnswer }) => {
  const [selected, setSelected] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  
  const handleSubmit = () => {
    const correct = selected === exercise.answer;
    setSubmitted(true);
    onAnswer(correct, showHint);
  };
  
  return (
    <div className="space-y-4">
      <div className="bg-gray-100 p-4 rounded-lg border-2 border-black">
        <p className="text-lg">{exercise.question}</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {exercise.options.map((option, idx) => (
          <button
            key={idx}
            onClick={() => !submitted && setSelected(idx)}
            disabled={submitted}
            className={`
              p-4 border-4 border-black rounded-lg text-left transition-all
              ${selected === idx ? 'bg-purple-200' : 'bg-white'}
              ${submitted && idx === exercise.answer ? 'bg-green-200' : ''}
              ${submitted && selected === idx && idx !== exercise.answer ? 'bg-red-200' : ''}
              ${!submitted ? 'hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]' : ''}
            `}
          >
            {option}
          </button>
        ))}
      </div>
      
      {!submitted && (
        <div className="flex gap-2">
          <Button onClick={handleSubmit} disabled={selected === null}>
            Verificar
          </Button>
          <Button 
            variant="secondary" 
            onClick={() => setShowHint(!showHint)}
            icon={HelpCircle}
          >
            Pista (-2 pts)
          </Button>
        </div>
      )}
      
      {showHint && !submitted && (
        <div className="bg-yellow-100 p-3 rounded-lg border-2 border-black">
          💡 {exercise.hint}
        </div>
      )}
      
      {submitted && (
        <div className={`p-4 rounded-lg border-4 border-black ${selected === exercise.answer ? 'bg-green-100' : 'bg-red-100'}`}>
          <div className="flex items-center gap-2 mb-2">
            {selected === exercise.answer ? <CheckCircle className="text-green-600" /> : <XCircle className="text-red-600" />}
            <span className="font-bold">{selected === exercise.answer ? '¡Correcto!' : 'Incorrecto'}</span>
          </div>
          <p className="text-sm">{exercise.explanation}</p>
        </div>
      )}
    </div>
  );
};

// Fill in the Blank Exercise
const FillBlankExercise = ({ exercise, onAnswer }) => {
  const [userAnswer, setUserAnswer] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  
  const handleSubmit = () => {
    const answers = [exercise.answer];
    if (exercise.alternatives) answers.push(...exercise.alternatives);
    const correct = Validators.checkAnswer(userAnswer, answers);
    setIsCorrect(correct);
    setSubmitted(true);
    onAnswer(correct, showHint);
  };
  
  return (
    <div className="space-y-4">
      <div className="bg-gray-100 p-4 rounded-lg border-2 border-black">
        <p className="text-lg">{exercise.question.replace('___', '_____')}</p>
      </div>
      
      <input
        type="text"
        value={userAnswer}
        onChange={(e) => setUserAnswer(e.target.value)}
        placeholder="Completa el espacio..."
        disabled={submitted}
        className="w-full px-4 py-3 border-4 border-black rounded-lg text-lg focus:outline-none focus:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
      />
      
      {!submitted && (
        <div className="flex gap-2">
          <Button onClick={handleSubmit} disabled={!userAnswer.trim()}>
            Verificar
          </Button>
          <Button 
            variant="secondary" 
            onClick={() => setShowHint(!showHint)}
            icon={HelpCircle}
          >
            Pista (-2 pts)
          </Button>
        </div>
      )}
      
      {showHint && !submitted && (
        <div className="bg-yellow-100 p-3 rounded-lg border-2 border-black">
          💡 {exercise.hint}
        </div>
      )}
      
      {submitted && (
        <div className={`p-4 rounded-lg border-4 border-black ${isCorrect ? 'bg-green-100' : 'bg-red-100'}`}>
          <div className="flex items-center gap-2 mb-2">
            {isCorrect ? <CheckCircle className="text-green-600" /> : <XCircle className="text-red-600" />}
            <span className="font-bold">{isCorrect ? '¡Correcto!' : 'Incorrecto'}</span>
          </div>
          <p className="text-sm mb-2">{exercise.explanation}</p>
          {!isCorrect && (
            <p className="text-sm font-semibold">
              Respuesta correcta: {exercise.answer}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

// KWT Exercise
const KWTExercise = ({ exercise, onAnswer }) => {
  const [userAnswer, setUserAnswer] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  
  const handleSubmit = () => {
    const correct = Validators.checkAnswer(userAnswer, exercise.answer);
    setIsCorrect(correct);
    setSubmitted(true);
    onAnswer(correct, showHint);
  };
  
  return (
    <div className="space-y-4">
      <div className="bg-gray-100 p-4 rounded-lg border-2 border-black">
        <p className="font-semibold mb-2">Keyword Transformation</p>
        <p className="text-lg mb-3">{exercise.question}</p>
        <p className="font-bold text-purple-600">Usa la palabra: {exercise.keyword.toUpperCase()}</p>
      </div>
      
      <input
        type="text"
        value={userAnswer}
        onChange={(e) => setUserAnswer(e.target.value)}
        placeholder="Reescribe la oración usando la palabra clave..."
        disabled={submitted}
        className="w-full px-4 py-3 border-4 border-black rounded-lg text-lg focus:outline-none focus:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
      />
      
      {!submitted && (
        <div className="flex gap-2">
          <Button onClick={handleSubmit} disabled={!userAnswer.trim() || !userAnswer.toLowerCase().includes(exercise.keyword.toLowerCase())}>
            Verificar
          </Button>
          <Button 
            variant="secondary" 
            onClick={() => setShowHint(!showHint)}
            icon={HelpCircle}
          >
            Pista (-2 pts)
          </Button>
        </div>
      )}
      
      {showHint && !submitted && (
        <div className="bg-yellow-100 p-3 rounded-lg border-2 border-black">
          💡 {exercise.hint}
        </div>
      )}
      
      {submitted && (
        <div className={`p-4 rounded-lg border-4 border-black ${isCorrect ? 'bg-green-100' : 'bg-red-100'}`}>
          <div className="flex items-center gap-2 mb-2">
            {isCorrect ? <CheckCircle className="text-green-600" /> : <XCircle className="text-red-600" />}
            <span className="font-bold">{isCorrect ? '¡Correcto!' : 'Incorrecto'}</span>
          </div>
          <p className="text-sm mb-2">{exercise.explanation}</p>
          {!isCorrect && (
            <div>
              <p className="text-sm font-semibold">Respuesta(s) correcta(s):</p>
              {Array.isArray(exercise.answer) ? (
                exercise.answer.map((ans, idx) => (
                  <p key={idx} className="text-sm">• {ans}</p>
                ))
              ) : (
                <p className="text-sm">• {exercise.answer}</p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// Match Exercise
const MatchExercise = ({ exercise, onAnswer }) => {
  const [connections, setConnections] = useState({});
  const [showHint, setShowHint] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  
  const handleConnect = (leftIdx, rightIdx) => {
    if (submitted) return;
    const newConnections = { ...connections };
    newConnections[leftIdx] = rightIdx;
    setConnections(newConnections);
  };
  
  const handleSubmit = () => {
    const correct = exercise.pairs.every((pair, idx) => 
      connections[idx] === idx
    );
    setIsCorrect(correct);
    setSubmitted(true);
    onAnswer(correct, showHint);
  };
  
  return (
    <div className="space-y-4">
      <div className="bg-gray-100 p-4 rounded-lg border-2 border-black">
        <p className="text-lg">{exercise.question}</p>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          {exercise.pairs.map((pair, idx) => (
            <Card key={idx} className={`p-3 cursor-pointer ${connections[idx] !== undefined ? 'bg-purple-100' : ''}`}>
              <p className="font-semibold">{pair.left}</p>
            </Card>
          ))}
        </div>
        <div className="space-y-2">
          {exercise.pairs.map((pair, idx) => (
            <Card 
              key={idx} 
              className={`p-3 cursor-pointer ${Object.values(connections).includes(idx) ? 'bg-purple-100' : ''}`}
              onClick={() => {
                const leftIdx = exercise.pairs.findIndex((_, i) => connections[i] === undefined);
                if (leftIdx !== -1) handleConnect(leftIdx, idx);
              }}
            >
              <p>{pair.right}</p>
            </Card>
          ))}
        </div>
      </div>
      
      {!submitted && (
        <div className="flex gap-2">
          <Button onClick={handleSubmit} disabled={Object.keys(connections).length !== exercise.pairs.length}>
            Verificar
          </Button>
          <Button 
            variant="secondary" 
            onClick={() => setShowHint(!showHint)}
            icon={HelpCircle}
          >
            Pista (-2 pts)
          </Button>
          <Button 
            variant="secondary" 
            onClick={() => setConnections({})}
          >
            Reiniciar
          </Button>
        </div>
      )}
      
      {showHint && !submitted && (
        <div className="bg-yellow-100 p-3 rounded-lg border-2 border-black">
          💡 {exercise.hint}
        </div>
      )}
      
      {submitted && (
        <div className={`p-4 rounded-lg border-4 border-black ${isCorrect ? 'bg-green-100' : 'bg-red-100'}`}>
          <div className="flex items-center gap-2 mb-2">
            {isCorrect ? <CheckCircle className="text-green-600" /> : <XCircle className="text-red-600" />}
            <span className="font-bold">{isCorrect ? '¡Correcto!' : 'Incorrecto'}</span>
          </div>
          <p className="text-sm">{exercise.explanation}</p>
        </div>
      )}
    </div>
  );
};

// Order Exercise  
const OrderExercise = ({ exercise, onAnswer }) => {
  const [orderedWords, setOrderedWords] = useState([]);
  const [availableWords, setAvailableWords] = useState(exercise.words);
  const [showHint, setShowHint] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  
  const handleAddWord = (word, idx) => {
    if (submitted) return;
    setOrderedWords([...orderedWords, word]);
    setAvailableWords(availableWords.filter((_, i) => i !== idx));
  };
  
  const handleRemoveWord = (idx) => {
    if (submitted) return;
    const word = orderedWords[idx];
    setOrderedWords(orderedWords.filter((_, i) => i !== idx));
    setAvailableWords([...availableWords, word]);
  };
  
  const handleSubmit = () => {
    const userSentence = orderedWords.join(' ');
    const correct = Validators.checkAnswer(userSentence, exercise.correctOrder);
    setIsCorrect(correct);
    setSubmitted(true);
    onAnswer(correct, showHint);
  };
  
  return (
    <div className="space-y-4">
      <div className="bg-gray-100 p-4 rounded-lg border-2 border-black">
        <p className="text-lg">{exercise.question}</p>
      </div>
      
      <div className="min-h-[60px] p-4 border-4 border-dashed border-gray-400 rounded-lg bg-gray-50">
        <div className="flex flex-wrap gap-2">
          {orderedWords.length === 0 && <p className="text-gray-500">Arrastra las palabras aquí...</p>}
          {orderedWords.map((word, idx) => (
            <button
              key={idx}
              onClick={() => handleRemoveWord(idx)}
              disabled={submitted}
              className={`px-3 py-1 border-2 border-black rounded-lg bg-purple-200 ${!submitted ? 'hover:bg-purple-300' : ''}`}
            >
              {word}
            </button>
          ))}
        </div>
      </div>
      
      <div className="flex flex-wrap gap-2">
        {availableWords.map((word, idx) => (
          <button
            key={idx}
            onClick={() => handleAddWord(word, idx)}
            className="px-3 py-1 border-2 border-black rounded-lg bg-white hover:bg-gray-100"
          >
            {word}
          </button>
        ))}
      </div>
      
      {!submitted && (
        <div className="flex gap-2">
          <Button onClick={handleSubmit} disabled={orderedWords.length === 0}>
            Verificar
          </Button>
          <Button 
            variant="secondary" 
            onClick={() => setShowHint(!showHint)}
            icon={HelpCircle}
          >
            Pista (-2 pts)
          </Button>
          <Button 
            variant="secondary" 
            onClick={() => {
              setOrderedWords([]);
              setAvailableWords(exercise.words);
            }}
          >
            Reiniciar
          </Button>
        </div>
      )}
      
      {showHint && !submitted && (
        <div className="bg-yellow-100 p-3 rounded-lg border-2 border-black">
          💡 {exercise.hint}
        </div>
      )}
      
      {submitted && (
        <div className={`p-4 rounded-lg border-4 border-black ${isCorrect ? 'bg-green-100' : 'bg-red-100'}`}>
          <div className="flex items-center gap-2 mb-2">
            {isCorrect ? <CheckCircle className="text-green-600" /> : <XCircle className="text-red-600" />}
            <span className="font-bold">{isCorrect ? '¡Correcto!' : 'Incorrecto'}</span>
          </div>
          <p className="text-sm mb-2">{exercise.explanation}</p>
          {!isCorrect && (
            <p className="text-sm font-semibold">
              Orden correcto: {exercise.correctOrder}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

// Drag and Drop Exercise
const DragDropExercise = ({ exercise, onAnswer }) => {
  const [orderedPieces, setOrderedPieces] = useState([]);
  const [availablePieces, setAvailablePieces] = useState(exercise.pieces);
  const [showHint, setShowHint] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  
  const handleAddPiece = (piece, idx) => {
    if (submitted) return;
    setOrderedPieces([...orderedPieces, piece]);
    setAvailablePieces(availablePieces.filter((_, i) => i !== idx));
  };
  
  const handleRemovePiece = (idx) => {
    if (submitted) return;
    const piece = orderedPieces[idx];
    setOrderedPieces(orderedPieces.filter((_, i) => i !== idx));
    setAvailablePieces([...availablePieces, piece]);
  };
  
  const handleSubmit = () => {
    const userSentence = orderedPieces.join(' ');
    const correct = Validators.checkAnswer(userSentence, exercise.answer);
    setIsCorrect(correct);
    setSubmitted(true);
    onAnswer(correct, showHint);
  };
  
  return (
    <div className="space-y-4">
      <div className="bg-gray-100 p-4 rounded-lg border-2 border-black">
        <p className="text-lg">{exercise.question}</p>
      </div>
      
      <div className="min-h-[80px] p-4 border-4 border-dashed border-purple-400 rounded-lg bg-purple-50">
        <div className="flex flex-wrap gap-2">
          {orderedPieces.length === 0 && <p className="text-gray-500">Construye la oración aquí...</p>}
          {orderedPieces.map((piece, idx) => (
            <button
              key={idx}
              onClick={() => handleRemovePiece(idx)}
              disabled={submitted}
              className={`px-4 py-2 border-3 border-black rounded-lg bg-gradient-to-r from-purple-400 to-pink-400 text-white font-bold ${!submitted ? 'hover:scale-105' : ''} transition-transform`}
            >
              {piece}
            </button>
          ))}
        </div>
      </div>
      
      <div className="flex flex-wrap gap-3 p-4 bg-gray-100 rounded-lg border-2 border-black">
        {availablePieces.map((piece, idx) => (
          <button
            key={idx}
            onClick={() => handleAddPiece(piece, idx)}
            className="px-4 py-2 border-3 border-black rounded-lg bg-white hover:bg-yellow-100 hover:translate-y-[-2px] transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
          >
            {piece}
          </button>
        ))}
      </div>
      
      {!submitted && (
        <div className="flex gap-2">
          <Button onClick={handleSubmit} disabled={orderedPieces.length === 0}>
            Verificar
          </Button>
          <Button 
            variant="secondary" 
            onClick={() => setShowHint(!showHint)}
            icon={HelpCircle}
          >
            Pista (-2 pts)
          </Button>
          <Button 
            variant="secondary" 
            onClick={() => {
              setOrderedPieces([]);
              setAvailablePieces(exercise.pieces);
            }}
          >
            Reiniciar
          </Button>
        </div>
      )}
      
      {showHint && !submitted && (
        <div className="bg-yellow-100 p-3 rounded-lg border-2 border-black">
          💡 {exercise.hint}
        </div>
      )}
      
      {submitted && (
        <div className={`p-4 rounded-lg border-4 border-black ${isCorrect ? 'bg-green-100' : 'bg-red-100'}`}>
          <div className="flex items-center gap-2 mb-2">
            {isCorrect ? <CheckCircle className="text-green-600" /> : <XCircle className="text-red-600" />}
            <span className="font-bold">{isCorrect ? '¡Correcto!' : 'Incorrecto'}</span>
          </div>
          <p className="text-sm mb-2">{exercise.explanation}</p>
          {!isCorrect && (
            <p className="text-sm font-semibold">
              Respuesta correcta: {exercise.answer}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

// Exercise Renderer
const ExerciseRenderer = ({ exercise, onAnswer }) => {
  switch (exercise.type) {
    case ExerciseTypes.TRANSFORMATION:
      return <TransformationExercise exercise={exercise} onAnswer={onAnswer} />;
    case ExerciseTypes.MULTIPLE_CHOICE:
      return <MultipleChoiceExercise exercise={exercise} onAnswer={onAnswer} />;
    case ExerciseTypes.FILL_BLANK:
      return <FillBlankExercise exercise={exercise} onAnswer={onAnswer} />;
    case ExerciseTypes.KWT:
      return <KWTExercise exercise={exercise} onAnswer={onAnswer} />;
    case ExerciseTypes.MATCH:
      return <MatchExercise exercise