/**
 * Ejercicios de Keyword Transformation (KWT) para Reported Speech
 * Extraído del archivo original para mantener modularidad
 */

import { KWTExercise, ExerciseTypes } from '../lib/types';

export const kwtExercises: KWTExercise[] = [
  {
    type: ExerciseTypes.KWT,
    question: '"I will definitely come to the party," she said. PROMISED',
    keyword: 'PROMISED',
    answer: ['She promised to come to the party.', 'She promised that she would come to the party.'],
    explanation: 'Con "promise" podemos usar tanto infinitivo como "that + clause".',
    hint: 'Usa "promised" + infinitivo o "promised that".'
  },
  {
    type: ExerciseTypes.KWT,
    question: '"You should see a doctor," my mother said to me. ADVISED',
    keyword: 'ADVISED',
    answer: ['My mother advised me to see a doctor.'],
    explanation: '"Advise" sigue el patrón: advise + object + infinitive.',
    hint: 'Recuerda el patrón: advise + someone + to + infinitive.'
  },
  {
    type: ExerciseTypes.KWT,
    question: '"I\'m sorry I was late," he said. APOLOGISED',
    keyword: 'APOLOGISED',
    answer: ['He apologised for being late.'],
    explanation: '"Apologise" va seguido de "for + -ing".',
    hint: 'Usa "apologised for" + gerundio.'
  },
  {
    type: ExerciseTypes.KWT,
    question: '"Don\'t forget to lock the door," she said to me. REMINDED',
    keyword: 'REMINDED',
    answer: ['She reminded me to lock the door.'],
    explanation: '"Remind" sigue el patrón: remind + object + infinitive.',
    hint: 'Usa "reminded" + object + infinitivo.'
  },
  {
    type: ExerciseTypes.KWT,
    question: '"I didn\'t take your pen," Tom said to me. DENIED',
    keyword: 'DENIED',
    answer: ['Tom denied taking my pen.', 'Tom denied that he had taken my pen.'],
    explanation: '"Deny" puede ir seguido de gerundio o "that + clause".',
    hint: 'Usa "denied" + gerundio o "denied that".'
  },
  {
    type: ExerciseTypes.KWT,
    question: '"Shall we go to the cinema?" Mary said. SUGGESTED',
    keyword: 'SUGGESTED',
    answer: ['Mary suggested going to the cinema.', 'Mary suggested that we should go to the cinema.'],
    explanation: '"Suggest" puede ir seguido de gerundio o "that + should".',
    hint: 'Usa "suggested" + gerundio o "suggested that + should".'
  },
  {
    type: ExerciseTypes.KWT,
    question: '"I will never speak to you again!" she said to him. THREATENED',
    keyword: 'THREATENED',
    answer: ['She threatened never to speak to him again.', 'She threatened that she would never speak to him again.'],
    explanation: '"Threaten" puede usar infinitivo o "that + clause".',
    hint: 'Usa "threatened" + infinitivo o "threatened that".'
  },
  {
    type: ExerciseTypes.KWT,
    question: '"Please, please help me!" she said to us. BEGGED',
    keyword: 'BEGGED',
    answer: ['She begged us to help her.'],
    explanation: '"Beg" sigue el patrón: beg + object + infinitive.',
    hint: 'Usa "begged" + object + infinitivo.'
  },
  {
    type: ExerciseTypes.KWT,
    question: '"You stole my wallet!" he said to the man. ACCUSED',
    keyword: 'ACCUSED',
    answer: ['He accused the man of stealing his wallet.'],
    explanation: '"Accuse" sigue el patrón: accuse + object + of + gerundio.',
    hint: 'Usa "accused" + object + "of" + gerundio.'
  },
  {
    type: ExerciseTypes.KWT,
    question: '"I won\'t help you," she said to me. REFUSED',
    keyword: 'REFUSED',
    answer: ['She refused to help me.'],
    explanation: '"Refuse" va seguido de infinitivo.',
    hint: 'Usa "refused" + infinitivo.'
  },
  {
    type: ExerciseTypes.KWT,
    question: '"Let\'s have a party," Tom said. SUGGESTED',
    keyword: 'SUGGESTED',
    answer: ['Tom suggested having a party.', 'Tom suggested that they should have a party.'],
    explanation: '"Suggest" puede ir seguido de gerundio o "that + should".',
    hint: 'Usa "suggested" + gerundio o "suggested that + should".'
  },
  {
    type: ExerciseTypes.KWT,
    question: '"I\'m sorry I broke your vase," she said to me. APOLOGISED',
    keyword: 'APOLOGISED',
    answer: ['She apologised for breaking my vase.', 'She apologised to me for breaking my vase.'],
    explanation: '"Apologise" puede usar "for + gerundio" o "to + object + for + gerundio".',
    hint: 'Usa "apologised for" + gerundio.'
  },
  {
    type: ExerciseTypes.KWT,
    question: '"You should exercise more," the doctor said to him. ADVISED',
    keyword: 'ADVISED',
    answer: ['The doctor advised him to exercise more.'],
    explanation: '"Advise" sigue el patrón: advise + object + infinitive.',
    hint: 'Usa "advised" + object + infinitivo.'
  },
  {
    type: ExerciseTypes.KWT,
    question: '"I will definitely finish it tomorrow," he said. PROMISED',
    keyword: 'PROMISED',
    answer: ['He promised to finish it the next day.', 'He promised that he would finish it the next day.'],
    explanation: 'Con "promise" podemos usar infinitivo o "that + clause". Nota el cambio de "tomorrow" a "the next day".',
    hint: 'Usa "promised" + infinitivo o "promised that". Cambia "tomorrow".'
  },
  {
    type: ExerciseTypes.KWT,
    question: '"Don\'t go near the edge," she said to the children. WARNED',
    keyword: 'WARNED',
    answer: ['She warned the children not to go near the edge.'],
    explanation: '"Warn" para imperativos negativos: warn + object + not to + infinitive.',
    hint: 'Usa "warned" + object + "not to" + infinitivo.'
  },
  {
    type: ExerciseTypes.KWT,
    question: '"I insist on paying for dinner," he said. INSISTED',
    keyword: 'INSISTED',
    answer: ['He insisted on paying for dinner.'],
    explanation: '"Insist" va seguido de "on + gerundio".',
    hint: 'Usa "insisted on" + gerundio.'
  },
  {
    type: ExerciseTypes.KWT,
    question: '"Congratulations on your promotion!" she said to me. CONGRATULATED',
    keyword: 'CONGRATULATED',
    answer: ['She congratulated me on my promotion.'],
    explanation: '"Congratulate" sigue el patrón: congratulate + object + on + noun.',
    hint: 'Usa "congratulated" + object + "on" + sustantivo.'
  },
  {
    type: ExerciseTypes.KWT,
    question: '"I definitely saw him there," she said. CLAIMED',
    keyword: 'CLAIMED',
    answer: ['She claimed to have seen him there.', 'She claimed that she had seen him there.'],
    explanation: '"Claim" puede usar infinitivo perfecto o "that + clause".',
    hint: 'Usa "claimed to have" + participio o "claimed that".'
  },
  {
    type: ExerciseTypes.KWT,
    question: '"Why don\'t you try the new restaurant?" she said to us. RECOMMENDED',
    keyword: 'RECOMMENDED',
    answer: ['She recommended trying the new restaurant.', 'She recommended that we should try the new restaurant.'],
    explanation: '"Recommend" puede ir seguido de gerundio o "that + should".',
    hint: 'Usa "recommended" + gerundio o "recommended that + should".'
  },
  {
    type: ExerciseTypes.KWT,
    question: '"It was my fault," he said. ADMITTED',
    keyword: 'ADMITTED',
    answer: ['He admitted that it was his fault.', 'He admitted it was his fault.'],
    explanation: '"Admit" puede ir seguido de "that + clause" ("that" es opcional).',
    hint: 'Usa "admitted (that)" + clause. Cambia "my" por "his".'
  }
];