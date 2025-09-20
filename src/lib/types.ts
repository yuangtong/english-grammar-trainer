/**
 * Tipos e interfaces para la aplicación de Reported Speech Trainer
 * Extraído del archivo original para mantener modularidad
 */

import React from 'react';

// Tipos de ejercicios disponibles
export const ExerciseTypes = {
  TRANSFORMATION: 'transformation',
  MULTIPLE_CHOICE: 'multiple_choice',
  DRAG_DROP: 'drag_drop',
  MATCH: 'match',
  ORDER: 'order',
  FILL_BLANK: 'fill_blank',
  KWT: 'kwt'
} as const;

export type ExerciseType = typeof ExerciseTypes[keyof typeof ExerciseTypes];

// Interfaces para ejercicios
export interface BaseExercise {
  type: ExerciseType;
  question: string;
  explanation: string;
  hint: string;
}

export interface TransformationExercise extends BaseExercise {
  type: typeof ExerciseTypes.TRANSFORMATION;
  keyword: string;
  answer: string[];
  startText?: string;
  endText?: string;
}

export interface MultipleChoiceExercise extends BaseExercise {
  type: typeof ExerciseTypes.MULTIPLE_CHOICE;
  options: string[];
  answer: number;
}

export interface FillBlankExercise extends BaseExercise {
  type: typeof ExerciseTypes.FILL_BLANK;
  answer: string;
  alternatives?: string[];
}

export interface KWTExercise extends BaseExercise {
  type: typeof ExerciseTypes.KWT;
  keyword: string;
  answer: string[];
}

export interface MatchExercise extends BaseExercise {
  type: typeof ExerciseTypes.MATCH;
  pairs: Array<{ left: string; right: string }>;
  leftItems?: string[];
  rightItems?: string[];
  correctPairs?: string[];
}

export interface OrderExercise extends BaseExercise {
  type: typeof ExerciseTypes.ORDER;
  words: string[];
  answer: string[];
  correctOrder: string;
  wordsToOrder?: string[];
}

export interface DragDropExercise extends BaseExercise {
  type: typeof ExerciseTypes.DRAG_DROP;
  pieces: string[];
  answer: string;
}

// Union type para todos los ejercicios
export type Exercise = 
  | TransformationExercise 
  | MultipleChoiceExercise 
  | FillBlankExercise 
  | KWTExercise 
  | MatchExercise 
  | OrderExercise 
  | DragDropExercise;

// Interfaces para teoría y módulos
export interface TheoryContent {
  pattern: string;
  examples: string[];
}

export interface Theory {
  title: string;
  explanation?: string;
  keyPoints?: string[];
  tips?: string[];
  commonMistakes?: string[];
  content: TheoryContent[];
}

export interface Module {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  theory: Theory;
  exercises: Exercise[];
}

// Interfaces para progreso y gamificación
export interface Progress {
  [moduleId: string]: {
    completed: boolean;
    score: number;
    exercisesCompleted: number;
    totalExercises: number;
  };
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earned: boolean;
  earnedAt?: Date;
}

export interface UserPreferences {
  timerEnabled: boolean;
  timerMinutes: number;
  soundEnabled: boolean;
}

export interface QuizResult {
  score: number;
  totalQuestions: number;
  timeSpent?: number;
  answers: Array<{
    question: string;
    userAnswer: string;
    correctAnswer: string;
    isCorrect: boolean;
    explanation: string;
  }>;
  completedAt: Date;
}

// Interfaces para el contexto de la aplicación
export interface AppState {
  currentModule: string | null;
  currentExercise: number;
  score: number;
  streak: number;
  progress: Progress;
  badges: Badge[];
  preferences: UserPreferences;
  isQuizMode: boolean;
  quizQuestions: Exercise[];
  quizResults: QuizResult | null;
}

export interface AppContextType extends AppState {
  // Acciones para módulos
  setCurrentModule: (moduleId: string | null) => void;
  setCurrentExercise: (index: number) => void;
  
  // Acciones para puntuación
  updateScore: (points: number) => void;
  updateStreak: (correct: boolean) => void;
  resetStreak: () => void;
  
  // Acciones para progreso
  updateProgress: (moduleId: string, exerciseCompleted: boolean) => void;
  
  // Acciones para insignias
  earnBadge: (badge: Badge) => void;
  
  // Acciones para preferencias
  updatePreferences: (prefs: Partial<UserPreferences>) => void;
  
  // Acciones para quiz
  startQuiz: (questions: Exercise[]) => void;
  endQuiz: (results: QuizResult) => void;
  resetQuiz: () => void;
}

// Tipos para componentes UI
export interface ButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  variant?: 'primary' | 'secondary' | 'success' | 'danger';
  disabled?: boolean;
  className?: string;
  icon?: React.ComponentType<any>;
}

export interface CardProps {
  children: React.ReactNode;
  className?: string;
  gradient?: boolean;
  colors?: string;
}

export interface ProgressBarProps {
  value: number;
  max: number;
  className?: string;
}

export interface BadgeProps {
  badge: Badge;
  isNew?: boolean;
}

export interface TimerProps {
  minutes: number;
  onTimeUp: () => void;
}

// Tipos para validación de respuestas
export interface ValidationResult {
  isCorrect: boolean;
  normalizedAnswer?: string;
  matchedAnswer?: string;
}

// Tipos para puntuación
export interface ScoreCalculation {
  points: number;
  multiplier: number;
  total: number;
}

// Tipos para navegación
export type PageType = 'home' | 'modules' | 'lesson' | 'quiz-setup' | 'quiz' | 'results';

export interface NavigationState {
  currentPage: PageType;
  previousPage?: PageType;
}