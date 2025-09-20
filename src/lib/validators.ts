/**
 * Funciones de validación flexible para respuestas
 * Normaliza y valida respuestas aceptando variaciones razonables
 */

import { ValidationResult } from './types';

/**
 * Normaliza una cadena de texto para comparación
 * - Convierte a minúsculas
 * - Elimina espacios extra
 * - Normaliza puntuación
 * - Maneja contracciones
 */
export function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .trim()
    // Normalizar espacios múltiples
    .replace(/\s+/g, ' ')
    // Eliminar puntuación al final
    .replace(/[.!?]+$/, '')
    // Normalizar comillas
    .replace(/[""'']/g, '"')
    // Normalizar contracciones comunes
    .replace(/\bwon't\b/g, 'will not')
    .replace(/\bcan't\b/g, 'cannot')
    .replace(/\bshe's\b/g, 'she is')
    .replace(/\bhe's\b/g, 'he is')
    .replace(/\bit's\b/g, 'it is')
    .replace(/\bwe're\b/g, 'we are')
    .replace(/\bthey're\b/g, 'they are')
    .replace(/\byou're\b/g, 'you are')
    .replace(/\bi'm\b/g, 'i am')
    .replace(/\bdon't\b/g, 'do not')
    .replace(/\bdoesn't\b/g, 'does not')
    .replace(/\bdidn't\b/g, 'did not')
    .replace(/\bwouldn't\b/g, 'would not')
    .replace(/\bcouldn't\b/g, 'could not')
    .replace(/\bshouldn't\b/g, 'should not')
    .replace(/\bwasn't\b/g, 'was not')
    .replace(/\bweren't\b/g, 'were not')
    .replace(/\bisn't\b/g, 'is not')
    .replace(/\baren't\b/g, 'are not')
    .replace(/\bhasn't\b/g, 'has not')
    .replace(/\bhaven't\b/g, 'have not')
    .replace(/\bhadn't\b/g, 'had not');
}

/**
 * Valida una respuesta contra múltiples respuestas correctas posibles
 */
export function validateAnswer(
  userAnswer: string,
  correctAnswers: string[],
  options?: {
    allowPartialMatch?: boolean;
    ignoreThat?: boolean;
    allowSpellingVariations?: boolean;
  }
): ValidationResult {
  const normalizedUserAnswer = normalizeText(userAnswer);
  
  // Verificar coincidencia exacta primero
  for (const correct of correctAnswers) {
    const normalizedCorrect = normalizeText(correct);
    
    if (normalizedUserAnswer === normalizedCorrect) {
      return {
        isCorrect: true,
        normalizedAnswer: normalizedUserAnswer,
        matchedAnswer: correct
      };
    }
  }
  
  // Si se permite ignorar "that", probar sin él
  if (options?.ignoreThat) {
    const userWithoutThat = normalizedUserAnswer.replace(/\bthat\s+/g, '');
    
    for (const correct of correctAnswers) {
      const correctWithoutThat = normalizeText(correct).replace(/\bthat\s+/g, '');
      
      if (userWithoutThat === correctWithoutThat) {
        return {
          isCorrect: true,
          normalizedAnswer: userWithoutThat,
          matchedAnswer: correct
        };
      }
    }
  }
  
  // Si se permite coincidencia parcial
  if (options?.allowPartialMatch) {
    for (const correct of correctAnswers) {
      const normalizedCorrect = normalizeText(correct);
      const similarity = calculateSimilarity(normalizedUserAnswer, normalizedCorrect);
      
      if (similarity >= 0.8) { // 80% de similitud
        return {
          isCorrect: true,
          normalizedAnswer: normalizedUserAnswer,
          matchedAnswer: correct
        };
      }
    }
  }
  
  // Si se permiten variaciones de ortografía (UK/US)
  if (options?.allowSpellingVariations) {
    const userWithUSSpelling = convertToUSSpelling(normalizedUserAnswer);
    const userWithUKSpelling = convertToUKSpelling(normalizedUserAnswer);
    
    for (const correct of correctAnswers) {
      const normalizedCorrect = normalizeText(correct);
      const correctWithUSSpelling = convertToUSSpelling(normalizedCorrect);
      const correctWithUKSpelling = convertToUKSpelling(normalizedCorrect);
      
      if (userWithUSSpelling === correctWithUSSpelling ||
          userWithUSSpelling === correctWithUKSpelling ||
          userWithUKSpelling === correctWithUSSpelling ||
          userWithUKSpelling === correctWithUKSpelling) {
        return {
          isCorrect: true,
          normalizedAnswer: normalizedUserAnswer,
          matchedAnswer: correct
        };
      }
    }
  }
  
  return {
    isCorrect: false,
    normalizedAnswer: normalizedUserAnswer
  };
}

/**
 * Calcula la similitud entre dos cadenas usando el algoritmo de Levenshtein
 */
function calculateSimilarity(str1: string, str2: string): number {
  const matrix: number[][] = [];
  const len1 = str1.length;
  const len2 = str2.length;
  
  if (len1 === 0) return len2 === 0 ? 1 : 0;
  if (len2 === 0) return 0;
  
  // Inicializar matriz
  for (let i = 0; i <= len1; i++) {
    matrix[i] = [i];
  }
  
  for (let j = 0; j <= len2; j++) {
    matrix[0][j] = j;
  }
  
  // Llenar matriz
  for (let i = 1; i <= len1; i++) {
    for (let j = 1; j <= len2; j++) {
      const cost = str1[i - 1] === str2[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,     // eliminación
        matrix[i][j - 1] + 1,     // inserción
        matrix[i - 1][j - 1] + cost // sustitución
      );
    }
  }
  
  const maxLen = Math.max(len1, len2);
  return (maxLen - matrix[len1][len2]) / maxLen;
}

/**
 * Convierte texto a ortografía estadounidense
 */
function convertToUSSpelling(text: string): string {
  return text
    .replace(/\bcolour\b/g, 'color')
    .replace(/\bhonour\b/g, 'honor')
    .replace(/\bfavour\b/g, 'favor')
    .replace(/\bcentre\b/g, 'center')
    .replace(/\btheatre\b/g, 'theater')
    .replace(/\brealise\b/g, 'realize')
    .replace(/\borganise\b/g, 'organize')
    .replace(/\brecognise\b/g, 'recognize')
    .replace(/\bdefence\b/g, 'defense')
    .replace(/\blicence\b/g, 'license')
    .replace(/\bpractise\b/g, 'practice')
    .replace(/\banalogue\b/g, 'analog')
    .replace(/\bcatalogue\b/g, 'catalog');
}

/**
 * Convierte texto a ortografía británica
 */
function convertToUKSpelling(text: string): string {
  return text
    .replace(/\bcolor\b/g, 'colour')
    .replace(/\bhonor\b/g, 'honour')
    .replace(/\bfavor\b/g, 'favour')
    .replace(/\bcenter\b/g, 'centre')
    .replace(/\btheater\b/g, 'theatre')
    .replace(/\brealize\b/g, 'realise')
    .replace(/\borganize\b/g, 'organise')
    .replace(/\brecognize\b/g, 'recognise')
    .replace(/\bdefense\b/g, 'defence')
    .replace(/\blicense\b/g, 'licence')
    .replace(/\bpractice\b/g, 'practise')
    .replace(/\banalog\b/g, 'analogue')
    .replace(/\bcatalog\b/g, 'catalogue');
}

/**
 * Valida respuestas de ejercicios de transformación
 */
export function validateTransformation(
  userAnswer: string,
  correctAnswers: string[]
): ValidationResult {
  return validateAnswer(userAnswer, correctAnswers, {
    ignoreThat: true,
    allowSpellingVariations: true,
    allowPartialMatch: false
  });
}

/**
 * Valida respuestas de ejercicios de completar espacios
 */
export function validateFillBlank(
  userAnswer: string,
  correctAnswer: string,
  alternatives?: string[]
): ValidationResult {
  const allAnswers = [correctAnswer, ...(alternatives || [])];
  
  return validateAnswer(userAnswer, allAnswers, {
    allowSpellingVariations: true,
    allowPartialMatch: true
  });
}

/**
 * Valida respuestas de ejercicios KWT
 */
export function validateKWT(
  userAnswer: string,
  correctAnswers: string[]
): ValidationResult {
  return validateAnswer(userAnswer, correctAnswers, {
    ignoreThat: true,
    allowSpellingVariations: true,
    allowPartialMatch: false
  });
}