/**
 * Funciones para randomizar y mezclar arrays
 * Útil para ejercicios y quizzes
 */

/**
 * Mezcla un array usando el algoritmo Fisher-Yates
 * Retorna una nueva copia del array mezclado
 */
export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  
  return shuffled;
}

/**
 * Selecciona elementos aleatorios de un array
 * @param array - Array fuente
 * @param count - Número de elementos a seleccionar
 * @param allowDuplicates - Si permite elementos duplicados
 */
export function selectRandom<T>(
  array: T[], 
  count: number, 
  allowDuplicates: boolean = false
): T[] {
  if (count <= 0) return [];
  
  if (allowDuplicates) {
    const result: T[] = [];
    for (let i = 0; i < count; i++) {
      const randomIndex = Math.floor(Math.random() * array.length);
      result.push(array[randomIndex]);
    }
    return result;
  } else {
    if (count >= array.length) {
      return shuffleArray(array);
    }
    
    const shuffled = shuffleArray(array);
    return shuffled.slice(0, count);
  }
}

/**
 * Mezcla las opciones de una pregunta de opción múltiple
 * Mantiene el índice de la respuesta correcta
 */
export function shuffleMultipleChoiceOptions(
  options: string[], 
  correctIndex: number
): { shuffledOptions: string[]; newCorrectIndex: number } {
  const optionsWithIndex = options.map((option, index) => ({ option, index }));
  const shuffled = shuffleArray(optionsWithIndex);
  
  const shuffledOptions = shuffled.map(item => item.option);
  const newCorrectIndex = shuffled.findIndex(item => item.index === correctIndex);
  
  return {
    shuffledOptions,
    newCorrectIndex
  };
}

/**
 * Mezcla pares para ejercicios de matching
 * Mantiene la correspondencia entre elementos
 */
export function shuffleMatchingPairs(
  pairs: Array<{ left: string; right: string }>
): { leftItems: string[]; rightItems: string[]; correctMatches: number[] } {
  const shuffledPairs = shuffleArray(pairs);
  const leftItems = shuffledPairs.map(pair => pair.left);
  
  // Mezclar los elementos de la derecha independientemente
  const rightItemsWithIndex = shuffledPairs.map((pair, index) => ({ 
    item: pair.right, 
    originalIndex: index 
  }));
  const shuffledRight = shuffleArray(rightItemsWithIndex);
  const rightItems = shuffledRight.map(item => item.item);
  
  // Crear array de coincidencias correctas
  const correctMatches = leftItems.map((_, leftIndex) => {
    const rightIndex = shuffledRight.findIndex(item => item.originalIndex === leftIndex);
    return rightIndex;
  });
  
  return {
    leftItems,
    rightItems,
    correctMatches
  };
}

/**
 * Mezcla palabras para ejercicios de ordenamiento
 * Asegura que el orden inicial no sea el correcto
 */
export function shuffleWordsForOrdering(words: string[]): string[] {
  let shuffled = shuffleArray(words);
  
  // Si por casualidad el orden es correcto, mezclar de nuevo
  let attempts = 0;
  while (arraysEqual(shuffled, words) && attempts < 10) {
    shuffled = shuffleArray(words);
    attempts++;
  }
  
  return shuffled;
}

/**
 * Compara si dos arrays son iguales
 */
function arraysEqual<T>(arr1: T[], arr2: T[]): boolean {
  if (arr1.length !== arr2.length) return false;
  
  for (let i = 0; i < arr1.length; i++) {
    if (arr1[i] !== arr2[i]) return false;
  }
  
  return true;
}

/**
 * Genera un número aleatorio entre min y max (inclusive)
 */
export function randomBetween(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Selecciona un elemento aleatorio de un array
 */
export function randomChoice<T>(array: T[]): T {
  const randomIndex = Math.floor(Math.random() * array.length);
  return array[randomIndex];
}

/**
 * Mezcla ejercicios para un quiz, asegurando variedad de tipos
 */
export function shuffleQuizExercises<T extends { type: string }>(
  exercises: T[], 
  maxCount: number = 10
): T[] {
  // Agrupar por tipo
  const byType = exercises.reduce((acc, exercise) => {
    if (!acc[exercise.type]) {
      acc[exercise.type] = [];
    }
    acc[exercise.type].push(exercise);
    return acc;
  }, {} as Record<string, T[]>);
  
  // Seleccionar ejercicios de cada tipo de manera equilibrada
  const types = Object.keys(byType);
  const exercisesPerType = Math.floor(maxCount / types.length);
  const remainder = maxCount % types.length;
  
  let selected: T[] = [];
  
  types.forEach((type, index) => {
    const count = exercisesPerType + (index < remainder ? 1 : 0);
    const typeExercises = selectRandom(byType[type], count);
    selected = selected.concat(typeExercises);
  });
  
  // Si no hay suficientes ejercicios, completar con aleatorios
  if (selected.length < maxCount) {
    const remaining = maxCount - selected.length;
    const availableExercises = exercises.filter(ex => !selected.includes(ex));
    const additional = selectRandom(availableExercises, remaining);
    selected = selected.concat(additional);
  }
  
  return shuffleArray(selected);
}