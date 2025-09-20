/**
 * Datos de módulos para la aplicación de Reported Speech Trainer
 * Extraído del archivo original para mantener modularidad
 */

import { Module, ExerciseTypes } from '../lib/types';

export const modulesData: Module[] = [
  {
    id: 'reporting-verbs',
    title: 'Reporting Verbs',
    description: 'Aprende los diferentes patrones de verbos de reporte',
    icon: '💬',
    color: 'from-blue-400 to-purple-600',
    theory: {
      title: 'Reporting Verbs Patterns',
      explanation: 'Los verbos de reporte (reporting verbs) son palabras que usamos para contar lo que alguien más dijo. Cada verbo tiene un patrón específico que debemos seguir. Es importante aprender estos patrones porque no existe una regla general - cada verbo tiene su propia estructura.',
      keyPoints: [
        'Cada verbo de reporte tiene un patrón específico que debes memorizar',
        'Algunos verbos pueden usar múltiples patrones con el mismo significado',
        'El contexto determina qué verbo de reporte es más apropiado',
        'Los verbos de reporte añaden matices de significado (cortesía, autoridad, etc.)'
      ],
      tips: [
        'Practica con verbos comunes primero: say, tell, ask, promise, suggest',
        'Agrupa los verbos por patrones similares para facilitar el aprendizaje',
        'Presta atención al registro: "request" es más formal que "ask"',
        'Algunos verbos cambian de significado según el patrón usado'
      ],
      commonMistakes: [
        'Usar "suggest + object + infinitive" (incorrecto) en lugar de "suggest + -ing"',
        'Confundir "say" y "tell" - "tell" siempre necesita un objeto',
        'Olvidar cambiar pronombres y referencias temporales',
        'Usar patrones incorrectos con verbos específicos'
      ],
      content: [
        {
          pattern: 'verb + infinitive',
          examples: [
            'She agreed to help us.',
            'He decided to leave early.',
            'They offered to pay for dinner.',
            'I promised to call you.',
            'She refused to answer.',
            'He threatened to quit.'
          ]
        },
        {
          pattern: 'verb + object + infinitive',
          examples: [
            'She advised me to study harder.',
            'He begged her to stay.',
            'They encouraged us to try again.',
            'I invited them to join us.',
            'She persuaded him to come.',
            'He reminded me to lock the door.',
            'They told us to wait here.',
            'She warned him to be careful.'
          ]
        },
        {
          pattern: 'verb (+ that) + clause',
          examples: [
            'She accepted (that) she was wrong.',
            'He admitted (that) he had made a mistake.',
            'They claimed (that) they were innocent.',
            'I explained (that) I was busy.',
            'She recommended (that) we should go.',
            'He said (that) he would help.',
            'They suggested (that) we meet tomorrow.'
          ]
        },
        {
          pattern: 'verb + -ing',
          examples: [
            'She suggested going to the movies.',
            'He recommended trying the new restaurant.',
            'They mentioned seeing him yesterday.',
            'I denied taking the money.',
            'She admitted making a mistake.',
            'He confessed stealing the cookies.'
          ]
        },
        {
          pattern: 'verb + preposition + -ing',
          examples: [
            'She apologised for being late.',
            'He insisted on paying the bill.',
            'They accused him of lying.',
            'I blamed her for the accident.',
            'She congratulated me on passing.',
            'He discouraged us from going.'
          ]
        },
        {
          pattern: 'verb + wh-word + infinitive',
          examples: [
            'She described how to make the cake.',
            'He explained where to find it.',
            'They showed us what to do.',
            'I know when to stop.',
            'She wondered whether to go.',
            'He asked what to bring.',
            'They reminded us where to meet.',
            'She told me how to get there.'
          ]
        }
      ]
    },
    exercises: [
      {
        type: ExerciseTypes.TRANSFORMATION,
        question: 'Complete the reported speech: "I will help you," she said.',
        keyword: 'promised',
        answer: ['She promised to help me.', 'She promised that she would help me.'],
        explanation: 'Con "promise" podemos usar tanto el infinitivo como "that + clause".',
        hint: 'Recuerda cambiar "you" por "me" y usar el patrón correcto con "promise".'
      },
      {
        type: ExerciseTypes.MULTIPLE_CHOICE,
        question: '"You should study more," the teacher said to us.',
        options: [
          'The teacher advised us to study more.',
          'The teacher told us that we should study more.',
          'The teacher suggested us to study more.',
          'Both A and B are correct.'
        ],
        answer: 3,
        explanation: 'Tanto "advise + object + infinitive" como "tell + that clause" son correctos.',
        hint: 'Piensa en qué patrones son posibles con estos verbos.'
      },
      {
        type: ExerciseTypes.FILL_BLANK,
        question: 'She _____ going to the party tomorrow.',
        answer: 'suggested',
        alternatives: ['recommended', 'mentioned'],
        explanation: '"Suggest + -ing" es el patrón correcto aquí.',
        hint: 'Necesitas un verbo que vaya seguido de "-ing".'
      }
    ]
  },
  {
    id: 'backshift',
    title: 'Changes to Verb Forms',
    description: 'Domina los cambios de tiempos verbales y pronombres',
    icon: '🔄',
    color: 'from-green-400 to-blue-600',
    theory: {
      title: 'Backshift and Pronoun Changes',
      explanation: 'El backshift es el cambio de tiempos verbales que ocurre cuando reportamos lo que alguien dijo en el pasado. Estos cambios son sistemáticos y siguen reglas específicas. También debemos cambiar pronombres, adverbios de tiempo y lugar para que tengan sentido desde la perspectiva de quien reporta.',
      keyPoints: [
        'El backshift ocurre cuando el verbo de reporte está en pasado (said, told, asked)',
        'Cada tiempo verbal tiene su equivalente en el pasado correspondiente',
        'Los pronombres cambian según la perspectiva de quien reporta',
        'Los adverbios de tiempo y lugar también deben ajustarse (here→there, now→then)'
      ],
      tips: [
        'Memoriza las transformaciones básicas: presente→pasado, perfecto→pluscuamperfecto',
        'Si el verbo de reporte está en presente, no hay backshift',
        'Algunos modales no cambian: would, could, should, might',
        'Presta atención al contexto para cambiar correctamente los pronombres'
      ],
      commonMistakes: [
        'Olvidar cambiar "I" por "he/she" según corresponda',
        'No aplicar backshift cuando el verbo de reporte está en pasado',
        'Confundir las transformaciones de tiempos perfectos',
        'No cambiar referencias de tiempo y lugar (here, now, today, etc.)'
      ],
      content: [
        {
          pattern: 'Present Simple → Past Simple',
          examples: [
            'Direct: "I work here." → Reported: He said he worked there.',
            'Direct: "She likes coffee." → Reported: He said she liked coffee.',
            'Direct: "They live in London." → Reported: She said they lived in London.'
          ]
        },
        {
          pattern: 'Present Continuous → Past Continuous',
          examples: [
            'Direct: "I am studying." → Reported: She said she was studying.',
            'Direct: "They are coming." → Reported: He said they were coming.',
            'Direct: "She is working." → Reported: They said she was working.'
          ]
        },
        {
          pattern: 'Present Perfect → Past Perfect',
          examples: [
            'Direct: "I have finished." → Reported: He said he had finished.',
            'Direct: "She has left." → Reported: They said she had left.',
            'Direct: "We have seen it." → Reported: She said they had seen it.'
          ]
        },
        {
          pattern: 'Past Simple → Past Perfect',
          examples: [
            'Direct: "I went there." → Reported: She said she had gone there.',
            'Direct: "He called me." → Reported: She said he had called her.',
            'Direct: "They arrived late." → Reported: He said they had arrived late.'
          ]
        },
        {
          pattern: 'Will → Would',
          examples: [
            'Direct: "I will come." → Reported: He said he would come.',
            'Direct: "She will help." → Reported: They said she would help.',
            'Direct: "We will see." → Reported: She said they would see.'
          ]
        },
        {
          pattern: 'Can → Could',
          examples: [
            'Direct: "I can swim." → Reported: She said she could swim.',
            'Direct: "He can drive." → Reported: They said he could drive.',
            'Direct: "We can help." → Reported: He said they could help.'
          ]
        }
      ]
    },
    exercises: [
      {
        type: ExerciseTypes.TRANSFORMATION,
        question: '"I am reading a book," she said.',
        keyword: 'told',
        answer: ['She told me she was reading a book.', 'She told me that she was reading a book.'],
        explanation: 'Present Continuous cambia a Past Continuous en reported speech.',
        hint: 'Cambia "am reading" a "was reading".'
      },
      {
        type: ExerciseTypes.MULTIPLE_CHOICE,
        question: '"We have lived here for five years," they said.',
        options: [
          'They said they have lived there for five years.',
          'They said they had lived there for five years.',
          'They said they lived there for five years.',
          'They said they were living there for five years.'
        ],
        answer: 1,
        explanation: 'Present Perfect cambia a Past Perfect en reported speech.',
        hint: 'Present Perfect → Past Perfect'
      }
    ]
  },
  {
    id: 'reported-questions',
    title: 'Reported Questions',
    description: 'Aprende a reportar preguntas directas e indirectas',
    icon: '❓',
    color: 'from-yellow-400 to-red-600',
    theory: {
      title: 'Reporting Questions',
      explanation: 'Las preguntas reportadas (reported questions) requieren cambios específicos en la estructura. A diferencia del discurso directo, las preguntas reportadas usan el orden de palabras de una oración afirmativa y no llevan signos de interrogación. Hay dos tipos principales: preguntas de sí/no y preguntas con palabras interrogativas.',
      keyPoints: [
        'Las preguntas reportadas usan orden de oración afirmativa (sujeto + verbo)',
        'Las preguntas de sí/no se introducen con "if" o "whether"',
        'Las preguntas con wh- mantienen la palabra interrogativa',
        'Se aplican las mismas reglas de backshift que en las oraciones afirmativas'
      ],
      tips: [
        'Recuerda cambiar el orden: "where you live" no "where do you live"',
        '"Whether" es más formal que "if" y se usa especialmente con "or not"',
        'Las preguntas indirectas siguen las mismas reglas',
        'Practica identificando el sujeto y verbo para ordenar correctamente'
      ],
      commonMistakes: [
        'Mantener el orden interrogativo en lugar del orden afirmativo',
        'Olvidar usar "if" o "whether" en preguntas de sí/no',
        'No aplicar backshift en las preguntas reportadas',
        'Confundir cuándo usar "if" vs "whether"'
      ],
      content: [
        {
          pattern: 'Yes/No Questions with if/whether',
          examples: [
            'Direct: "Are you coming?" → Reported: She asked if I was coming.',
            'Direct: "Do you like it?" → Reported: He asked whether I liked it.',
            'Direct: "Have you finished?" → Reported: They asked if I had finished.',
            'Direct: "Will you help?" → Reported: She asked whether I would help.',
            'Direct: "Can you swim?" → Reported: He asked if I could swim.'
          ]
        },
        {
          pattern: 'Wh- Questions (statement word order)',
          examples: [
            'Direct: "What are you doing?" → Reported: She asked what I was doing.',
            'Direct: "Where do you live?" → Reported: He asked where I lived.',
            'Direct: "When will you come?" → Reported: They asked when I would come.',
            'Direct: "How did you know?" → Reported: She asked how I had known.',
            'Direct: "Why are you late?" → Reported: He asked why I was late.',
            'Direct: "Who called you?" → Reported: They asked who had called me.'
          ]
        }
      ]
    },
    exercises: [
      {
        type: ExerciseTypes.TRANSFORMATION,
        question: '"Where are you going?" he asked me.',
        keyword: 'asked',
        answer: ['He asked me where I was going.', 'He asked where I was going.'],
        explanation: 'En reported questions, usamos orden de enunciado (subject + verb).',
        hint: 'Cambia el orden: "where I was going" no "where was I going".'
      },
      {
        type: ExerciseTypes.MULTIPLE_CHOICE,
        question: '"Do you speak English?" she asked.',
        options: [
          'She asked do I speak English.',
          'She asked if I speak English.',
          'She asked if I spoke English.',
          'She asked whether do I speak English.'
        ],
        answer: 2,
        explanation: 'Yes/No questions se reportan con "if/whether" y backshift de tiempos.',
        hint: 'Usa "if" o "whether" y cambia el tiempo verbal.'
      }
    ]
  },
  {
    id: 'reported-imperatives',
    title: 'Reported Imperatives',
    description: 'Reporta órdenes, peticiones y consejos',
    icon: '📢',
    color: 'from-purple-400 to-pink-600',
    theory: {
      title: 'Reporting Commands and Requests',
      explanation: 'Los imperativos reportados (reported imperatives) se usan para reportar órdenes, peticiones, consejos y sugerencias. La estructura cambia completamente: en lugar del imperativo directo, usamos infinitivo con "to". El verbo de reporte que elijas (tell, ask, order, etc.) depende del tono y contexto de la orden original.',
      keyPoints: [
        'Los imperativos se transforman en infinitivo con "to"',
        'Los imperativos negativos usan "not to + infinitive"',
        'El verbo de reporte indica el tono: tell (neutral), ask (petición), order (orden)',
        'Siempre necesitas un objeto (la persona a quien se dirige la orden)'
      ],
      tips: [
        '"Please" indica petición → usa "asked" en lugar de "told"',
        'Tono agresivo o autoritario → usa "ordered" o "commanded"',
        'Consejos → usa "advised" o "recommended"',
        'Advertencias → usa "warned"'
      ],
      commonMistakes: [
        'Olvidar añadir "to" antes del infinitivo',
        'Usar "said" en lugar de "told" (said no lleva objeto directo)',
        'No cambiar pronombres correctamente en imperativos',
        'Confundir cuándo usar "ask" vs "tell" vs "order"'
      ],
      content: [
        {
          pattern: 'Affirmative Imperatives: verb + object + infinitive with to',
          examples: [
            'Direct: "Close the door." → Reported: She told me to close the door.',
            'Direct: "Help me." → Reported: He asked me to help him.',
            'Direct: "Be careful." → Reported: They warned us to be careful.',
            'Direct: "Study harder." → Reported: The teacher advised us to study harder.',
            'Direct: "Come here." → Reported: She ordered him to come there.'
          ]
        },
        {
          pattern: 'Negative Imperatives: told/asked + object + not to',
          examples: [
            'Direct: "Don\'t go there." → Reported: She told me not to go there.',
            'Direct: "Don\'t be late." → Reported: He asked us not to be late.',
            'Direct: "Don\'t worry." → Reported: They told her not to worry.',
            'Direct: "Don\'t forget." → Reported: She reminded me not to forget.',
            'Direct: "Don\'t touch that." → Reported: He warned them not to touch that.'
          ]
        }
      ]
    },
    exercises: [
      {
        type: ExerciseTypes.TRANSFORMATION,
        question: '"Don\'t make noise," the teacher said to us.',
        keyword: 'told',
        answer: ['The teacher told us not to make noise.'],
        explanation: 'Los imperativos negativos se reportan con "told/asked + object + not to + infinitive".',
        hint: 'Usa "not to" para imperativos negativos.'
      },
      {
        type: ExerciseTypes.MULTIPLE_CHOICE,
        question: '"Please help me," she said.',
        options: [
          'She told me to help her.',
          'She asked me to help her.',
          'She said me to help her.',
          'She ordered me to help her.'
        ],
        answer: 1,
        explanation: '"Please" indica una petición educada, por lo que usamos "asked".',
        hint: '"Please" sugiere una petición, no una orden.'
      }
    ]
  }
];