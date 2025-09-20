/**
 * Sistema de puntuación y cálculo de scores
 * Maneja puntos, multiplicadores y rachas
 */

import { ScoreCalculation } from './types';

// Configuración de puntuación
const SCORING_CONFIG = {
  BASE_POINTS: {
    CORRECT: 10,
    HINT_PENALTY: -2,
    TIME_BONUS: 5
  },
  STREAK_MULTIPLIERS: {
    0: 1,
    3: 1.2,
    5: 1.5,
    10: 2,
    15: 2.5
  },
  EXERCISE_TYPE_MULTIPLIERS: {
    transformation: 1.2,
    multiple_choice: 1,
    fill_blank: 1.1,
    kwt: 1.5,
    match: 1.1,
    order: 1.3,
    drag_drop: 1.2
  }
};

/**
 * Calcula el puntaje basado en la respuesta correcta y la racha actual
 */
export function calculateScore(
  basePoints: number, 
  currentStreak: number,
  exerciseType?: string,
  timeBonus: boolean = false,
  hintsUsed: number = 0
): ScoreCalculation {
  // Aplicar penalización por pistas
  let points = basePoints + (hintsUsed * SCORING_CONFIG.BASE_POINTS.HINT_PENALTY);
  
  // Aplicar bonus de tiempo si corresponde
  if (timeBonus) {
    points += SCORING_CONFIG.BASE_POINTS.TIME_BONUS;
  }
  
  // Calcular multiplicador de racha
  const streakMultiplier = getStreakMultiplier(currentStreak);
  
  // Calcular multiplicador de tipo de ejercicio
  const typeMultiplier = exerciseType 
    ? SCORING_CONFIG.EXERCISE_TYPE_MULTIPLIERS[exerciseType as keyof typeof SCORING_CONFIG.EXERCISE_TYPE_MULTIPLIERS] || 1
    : 1;
  
  // Multiplicador total
  const totalMultiplier = streakMultiplier * typeMultiplier;
  
  // Puntaje final
  const total = Math.max(0, Math.round(points * totalMultiplier));
  
  return {
    points: Math.max(0, points),
    multiplier: totalMultiplier,
    total
  };
}

/**
 * Obtiene el multiplicador basado en la racha actual
 */
function getStreakMultiplier(streak: number): number {
  const streakKeys = Object.keys(SCORING_CONFIG.STREAK_MULTIPLIERS)
    .map(Number)
    .sort((a, b) => b - a); // Ordenar de mayor a menor
  
  for (const threshold of streakKeys) {
    if (streak >= threshold) {
      return SCORING_CONFIG.STREAK_MULTIPLIERS[threshold as keyof typeof SCORING_CONFIG.STREAK_MULTIPLIERS];
    }
  }
  
  return 1;
}

/**
 * Calcula el puntaje para una respuesta correcta estándar
 */
export function calculateCorrectAnswerScore(
  currentStreak: number,
  exerciseType?: string,
  timeBonus: boolean = false,
  hintsUsed: number = 0
): ScoreCalculation {
  return calculateScore(
    SCORING_CONFIG.BASE_POINTS.CORRECT,
    currentStreak,
    exerciseType,
    timeBonus,
    hintsUsed
  );
}

/**
 * Calcula el porcentaje de progreso en un módulo
 */
export function calculateModuleProgress(
  exercisesCompleted: number,
  totalExercises: number
): number {
  if (totalExercises === 0) return 0;
  return Math.round((exercisesCompleted / totalExercises) * 100);
}

/**
 * Calcula el progreso total del usuario
 */
export function calculateTotalProgress(
  progress: Record<string, { completed: boolean; exercisesCompleted: number; totalExercises: number }> | null | undefined
): { percentage: number; completedModules: number; totalModules: number } {
  if (!progress) {
    return {
      percentage: 0,
      completedModules: 0,
      totalModules: 0
    };
  }
  
  const modules = Object.values(progress);
  const totalModules = modules.length;
  const completedModules = modules.filter(m => m.completed).length;
  
  const percentage = totalModules > 0 ? Math.round((completedModules / totalModules) * 100) : 0;
  
  return {
    percentage,
    completedModules,
    totalModules
  };
}

/**
 * Determina si el usuario merece un bonus de tiempo
 * basado en qué tan rápido respondió
 */
export function shouldGetTimeBonus(
  timeSpent: number, // en segundos
  averageTime: number = 30 // tiempo promedio esperado
): boolean {
  return timeSpent <= averageTime * 0.7; // 70% del tiempo promedio
}

/**
 * Calcula el puntaje final de un quiz
 */
export function calculateQuizScore(
  correctAnswers: number,
  totalQuestions: number,
  timeSpent?: number,
  timeLimit?: number
): { score: number; percentage: number; timeBonus: number } {
  const percentage = Math.round((correctAnswers / totalQuestions) * 100);
  let score = correctAnswers * SCORING_CONFIG.BASE_POINTS.CORRECT;
  
  // Bonus de tiempo si completó el quiz rápidamente
  let timeBonus = 0;
  if (timeSpent && timeLimit && timeSpent <= timeLimit * 0.8) {
    timeBonus = Math.round(score * 0.1); // 10% de bonus
    score += timeBonus;
  }
  
  return {
    score,
    percentage,
    timeBonus
  };
}