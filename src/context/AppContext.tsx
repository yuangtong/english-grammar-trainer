/**
 * Contexto global de la aplicación de Reported Speech Trainer
 * Maneja todo el estado y lógica de la aplicación
 */

import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { AppContextType, AppState, Badge, UserPreferences, QuizResult, Exercise } from '../lib/types';
import { loadFromStorage, saveToStorage } from '../lib/storage';
import { calculateScore } from '../lib/scoring';
import { modulesData } from '../data/modules';

// Estado inicial
const initialState: AppState = {
  currentModule: null,
  currentExercise: 0,
  score: 0,
  streak: 0,
  progress: {},
  badges: [
    {
      id: 'first-steps',
      name: 'Primeros Pasos',
      description: 'Completa tu primer ejercicio',
      icon: '🎯',
      earned: false
    },
    {
      id: 'streak-master',
      name: 'Racha Perfecta',
      description: 'Consigue una racha de 5 respuestas correctas',
      icon: '🔥',
      earned: false
    },
    {
      id: 'module-master',
      name: 'Maestro del Módulo',
      description: 'Completa un módulo completo',
      icon: '🏆',
      earned: false
    },
    {
      id: 'kwt-expert',
      name: 'Experto KWT',
      description: 'Completa 10 ejercicios de Keyword Transformation',
      icon: '🎓',
      earned: false
    },
    {
      id: 'quiz-champion',
      name: 'Campeón del Quiz',
      description: 'Obtén más del 80% en un quiz final',
      icon: '👑',
      earned: false
    }
  ],
  preferences: {
    timerEnabled: false,
    timerMinutes: 5,
    soundEnabled: true
  },
  isQuizMode: false,
  quizQuestions: [],
  quizResults: null
};

// Tipos de acciones
type AppAction = 
  | { type: 'SET_CURRENT_MODULE'; payload: string | null }
  | { type: 'SET_CURRENT_EXERCISE'; payload: number }
  | { type: 'UPDATE_SCORE'; payload: number }
  | { type: 'UPDATE_STREAK'; payload: boolean }
  | { type: 'RESET_STREAK' }
  | { type: 'UPDATE_PROGRESS'; payload: { moduleId: string; exerciseCompleted: boolean } }
  | { type: 'EARN_BADGE'; payload: Badge }
  | { type: 'UPDATE_PREFERENCES'; payload: Partial<UserPreferences> }
  | { type: 'START_QUIZ'; payload: Exercise[] }
  | { type: 'END_QUIZ'; payload: QuizResult }
  | { type: 'RESET_QUIZ' }
  | { type: 'LOAD_STATE'; payload: Partial<AppState> };

// Reducer
function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_CURRENT_MODULE':
      return {
        ...state,
        currentModule: action.payload,
        currentExercise: 0
      };

    case 'SET_CURRENT_EXERCISE':
      return {
        ...state,
        currentExercise: action.payload
      };

    case 'UPDATE_SCORE':
      return {
        ...state,
        score: state.score + action.payload
      };

    case 'UPDATE_STREAK':
      return {
        ...state,
        streak: action.payload ? state.streak + 1 : 0
      };

    case 'RESET_STREAK':
      return {
        ...state,
        streak: 0
      };

    case 'UPDATE_PROGRESS':
      const { moduleId, exerciseCompleted } = action.payload;
      const currentProgress = state.progress[moduleId] || {
        completed: false,
        score: 0,
        exercisesCompleted: 0,
        totalExercises: 0
      };

      // Obtener el número real de ejercicios del módulo
      const moduleData = modulesData.find(m => m.id === moduleId);
      const totalExercises = moduleData ? moduleData.exercises.length : currentProgress.totalExercises;

      return {
        ...state,
        progress: {
          ...state.progress,
          [moduleId]: {
            ...currentProgress,
            totalExercises,
            exercisesCompleted: exerciseCompleted 
              ? currentProgress.exercisesCompleted + 1 
              : currentProgress.exercisesCompleted,
            completed: exerciseCompleted && 
              (currentProgress.exercisesCompleted + 1) >= totalExercises
          }
        }
      };

    case 'EARN_BADGE':
      return {
        ...state,
        badges: state.badges.map(badge => 
          badge.id === action.payload.id 
            ? { ...badge, earned: true, earnedAt: new Date() }
            : badge
        )
      };

    case 'UPDATE_PREFERENCES':
      return {
        ...state,
        preferences: {
          ...state.preferences,
          ...action.payload
        }
      };

    case 'START_QUIZ':
      return {
        ...state,
        isQuizMode: true,
        quizQuestions: action.payload,
        quizResults: null,
        currentExercise: 0
      };

    case 'END_QUIZ':
      return {
        ...state,
        isQuizMode: false,
        quizResults: action.payload
      };

    case 'RESET_QUIZ':
      return {
        ...state,
        isQuizMode: false,
        quizQuestions: [],
        quizResults: null,
        currentExercise: 0
      };

    case 'LOAD_STATE':
      return {
        ...state,
        ...action.payload
      };

    default:
      return state;
  }
}

// Crear contexto
const AppContext = createContext<AppContextType | undefined>(undefined);

// Provider del contexto
export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Cargar estado desde localStorage al inicializar
  useEffect(() => {
    const savedState = loadFromStorage();
    if (savedState) {
      dispatch({ type: 'LOAD_STATE', payload: savedState });
    }
  }, []);

  // Guardar estado en localStorage cuando cambie
  useEffect(() => {
    saveToStorage(state);
  }, [state]);

  // Funciones del contexto
  const setCurrentModule = (moduleId: string | null) => {
    dispatch({ type: 'SET_CURRENT_MODULE', payload: moduleId });
  };

  const setCurrentExercise = (index: number) => {
    dispatch({ type: 'SET_CURRENT_EXERCISE', payload: index });
  };

  const updateScore = (points: number) => {
    const calculatedScore = calculateScore(points, state.streak);
    dispatch({ type: 'UPDATE_SCORE', payload: calculatedScore.total });
  };

  const updateStreak = (correct: boolean) => {
    dispatch({ type: 'UPDATE_STREAK', payload: correct });
    
    // Verificar insignia de racha
    if (correct && state.streak + 1 >= 5) {
      const streakBadge = state.badges.find(b => b.id === 'streak-master');
      if (streakBadge && !streakBadge.earned) {
        earnBadge(streakBadge);
      }
    }
  };

  const resetStreak = () => {
    dispatch({ type: 'RESET_STREAK' });
  };

  const updateProgress = (moduleId: string, exerciseCompleted: boolean) => {
    dispatch({ type: 'UPDATE_PROGRESS', payload: { moduleId, exerciseCompleted } });
    
    // Verificar insignias
    if (exerciseCompleted) {
      // Primera insignia
      const firstStepsBadge = state.badges.find(b => b.id === 'first-steps');
      if (firstStepsBadge && !firstStepsBadge.earned) {
        earnBadge(firstStepsBadge);
      }
      
      // Insignia de módulo completo
      const moduleProgress = state.progress[moduleId];
      if (moduleProgress && moduleProgress.exercisesCompleted + 1 >= moduleProgress.totalExercises) {
        const moduleBadge = state.badges.find(b => b.id === 'module-master');
        if (moduleBadge && !moduleBadge.earned) {
          earnBadge(moduleBadge);
        }
      }
    }
  };

  const earnBadge = (badge: Badge) => {
    dispatch({ type: 'EARN_BADGE', payload: badge });
  };

  const updatePreferences = (prefs: Partial<UserPreferences>) => {
    dispatch({ type: 'UPDATE_PREFERENCES', payload: prefs });
  };

  const startQuiz = (questions: Exercise[]) => {
    dispatch({ type: 'START_QUIZ', payload: questions });
  };

  const endQuiz = (results: QuizResult) => {
    dispatch({ type: 'END_QUIZ', payload: results });
    
    // Verificar insignia de quiz champion
    const percentage = (results.score / results.totalQuestions) * 100;
    if (percentage >= 80) {
      const quizBadge = state.badges.find(b => b.id === 'quiz-champion');
      if (quizBadge && !quizBadge.earned) {
        earnBadge(quizBadge);
      }
    }
  };

  const resetQuiz = () => {
    dispatch({ type: 'RESET_QUIZ' });
  };

  const contextValue: AppContextType = {
    ...state,
    setCurrentModule,
    setCurrentExercise,
    updateScore,
    updateStreak,
    resetStreak,
    updateProgress,
    earnBadge,
    updatePreferences,
    startQuiz,
    endQuiz,
    resetQuiz
  };

  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
}

// Hook para usar el contexto
export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

export default AppContext;