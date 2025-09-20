/**
 * Página de lección
 * Muestra la teoría y ejercicios de un módulo específico
 */

import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import ProgressBar from '../components/ui/ProgressBar';
import ExerciseRenderer from '../features/exercises/ExerciseRenderer';
import { modulesData } from '../data/modules';
import { calculateModuleProgress } from '../lib/scoring';
import type { Module } from '../lib/types';
import { TheoryExplanation } from '../components/Theory/TheoryExplanation';

const Lesson: React.FC = () => {
  const navigate = useNavigate();
  const { moduleId } = useParams<{ moduleId: string }>();
  const appContext = useApp();
  const [showTheory, setShowTheory] = useState(true);
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [completedExercises, setCompletedExercises] = useState<Set<number>>(new Set());
  
  // Encontrar el módulo actual usando el parámetro de la URL
  const currentModule: Module | undefined = modulesData.find(
    module => module.id === moduleId
  );
  
  // Si no hay módulo, redirigir
  useEffect(() => {
    if (!currentModule) {
      navigate('/modules');
    }
  }, [currentModule, navigate]);
  
  if (!currentModule) {
    return null;
  }
  
  const moduleProgress = appContext.progress[currentModule.id];
  const progress = calculateModuleProgress(
    moduleProgress?.exercisesCompleted || 0,
    currentModule.exercises.length
  );
  const currentExercise = currentModule.exercises[currentExerciseIndex];
  const isLastExercise = currentExerciseIndex === currentModule.exercises.length - 1;
  const exerciseProgress = ((currentExerciseIndex + 1) / currentModule.exercises.length) * 100;
  
  const handleBackToModules = () => {
    navigate('/modules');
  };
  
  const handleStartQuiz = () => {
    navigate('/quiz-setup');
  };
  
  const handleNextExercise = () => {
    if (currentExerciseIndex < currentModule.exercises.length - 1) {
      setCurrentExerciseIndex(prev => prev + 1);
    }
  };
  
  const handlePreviousExercise = () => {
    if (currentExerciseIndex > 0) {
      setCurrentExerciseIndex(prev => prev - 1);
    }
  };
  
  const handleExerciseComplete = (exerciseIndex: number, isCorrect: boolean) => {
    setCompletedExercises(prev => new Set([...prev, exerciseIndex]));
    
    // Actualizar progreso en el contexto
    appContext.updateProgress(currentModule.id, isCorrect);
    
    // Actualizar score si es correcto
    if (isCorrect) {
      appContext.updateScore(10); // Base points
      appContext.updateStreak(true);
    } else {
      appContext.updateStreak(false);
    }
    
    // Auto-avanzar si es correcto y no es el último ejercicio
    if (isCorrect && !isLastExercise) {
      setTimeout(() => {
        handleNextExercise();
      }, 1500);
    }
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-pink-100 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <Card className={`p-6 bg-gradient-to-r ${currentModule.color}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="text-4xl">{currentModule.icon}</div>
                <div>
                  <h1 className="text-2xl font-black mb-1 text-white">
                    {currentModule.title}
                  </h1>
                  <p className="text-lg text-purple-100">
                    {currentModule.description}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Button 
                  onClick={handleBackToModules}
                  variant="secondary"
                >
                  ← Módulos
                </Button>
                
                <Button 
                  onClick={handleStartQuiz}
                  variant="success"
                >
                  🎯 Quiz Final
                </Button>
              </div>
            </div>
            
            {/* Progreso del módulo */}
            <div className="mt-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-purple-100">
                  Progreso del Módulo
                </span>
                <span className="text-sm font-bold text-white">
                  {Math.round(progress)}%
                </span>
              </div>
              <ProgressBar value={progress} max={100} className="bg-white/20" />
            </div>
          </Card>
        </div>
        
        {/* Navegación de contenido */}
        <div className="mb-6">
          <Card className="p-4">
            <div className="flex items-center justify-center gap-4">
              <Button
                onClick={() => setShowTheory(true)}
                variant={showTheory ? 'primary' : 'secondary'}
                className="min-w-[120px]"
              >
                📚 Teoría
              </Button>
              
              <Button
                onClick={() => setShowTheory(false)}
                variant={!showTheory ? 'primary' : 'secondary'}
                className="min-w-[120px]"
              >
                ✏️ Ejercicios
              </Button>
            </div>
          </Card>
        </div>
        
        {/* Contenido principal */}
        {showTheory ? (
          /* Sección de Teoría */
          <div className="space-y-6">
            {/* Explicación teórica detallada */}
            <TheoryExplanation theory={currentModule.theory} />
            
            <Card className="p-6">
              <h2 className="text-2xl font-black mb-6 flex items-center gap-3">
                📚 {currentModule.theory.title}
              </h2>
              
              <div className="space-y-8">
                {currentModule.theory.content.map((section, index) => (
                  <div key={index} className="border-l-4 border-blue-400 pl-6">
                    <h3 className="text-xl font-bold mb-4 text-blue-800">
                      {section.pattern}
                    </h3>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      {section.examples.map((example, exampleIndex) => (
                        <div 
                          key={exampleIndex}
                          className="bg-blue-50 border-2 border-blue-200 p-4 rounded-none"
                        >
                          <div className="font-mono text-sm">
                            {example}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Botón para ir a ejercicios */}
              <div className="mt-8 text-center">
                <Button
                  onClick={() => setShowTheory(false)}
                  variant="primary"
                  className="text-lg px-8 py-3"
                >
                  🚀 ¡Practicar con Ejercicios!
                </Button>
              </div>
            </Card>
          </div>
        ) : (
          /* Sección de Ejercicios */
          <div className="space-y-6">
            {/* Progreso de ejercicios */}
            <Card className="p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-lg">
                  Ejercicio {currentExerciseIndex + 1} de {currentModule.exercises.length}
                </h3>
                <div className="text-sm text-gray-600">
                  {completedExercises.size} completados
                </div>
              </div>
              
              <ProgressBar 
                value={exerciseProgress} 
                max={100} 
                className="mb-3"
              />
              
              {/* Navegación de ejercicios */}
              <div className="flex items-center justify-between">
                <Button
                  onClick={handlePreviousExercise}
                  disabled={currentExerciseIndex === 0}
                  variant="secondary"
                >
                  ← Anterior
                </Button>
                
                <div className="flex items-center gap-2">
                  {currentModule.exercises.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentExerciseIndex(index)}
                      className={`
                        w-8 h-8 
                        border-2 border-black 
                        text-xs font-bold
                        ${
                          index === currentExerciseIndex ? 'bg-blue-400 text-white' :
                          completedExercises.has(index) ? 'bg-green-400 text-white' :
                          'bg-white text-black hover:bg-gray-100'
                        }
                      `}
                    >
                      {completedExercises.has(index) ? '✓' : index + 1}
                    </button>
                  ))}
                </div>
                
                <Button
                  onClick={handleNextExercise}
                  disabled={isLastExercise}
                  variant="secondary"
                >
                  Siguiente →
                </Button>
              </div>
            </Card>
            
            {/* Ejercicio actual */}
            {currentExercise && (
              <ExerciseRenderer
                exercise={currentExercise}
                onAnswer={(_answer: string | string[], isCorrect: boolean) => {
                  handleExerciseComplete(currentExerciseIndex, isCorrect);
                }}
                disabled={completedExercises.has(currentExerciseIndex)}
              />
            )}
            
            {/* Botón de finalización */}
            {completedExercises.size === currentModule.exercises.length && (
              <Card className="p-6 bg-green-50 border-green-300">
                <div className="text-center">
                  <h3 className="text-2xl font-black mb-4 text-green-800">
                    🎉 ¡Felicitaciones!
                  </h3>
                  <p className="text-lg mb-6 text-green-700">
                    Has completado todos los ejercicios de este módulo.
                  </p>
                  
                  <div className="flex items-center justify-center gap-4">
                    <Button
                      onClick={handleStartQuiz}
                      variant="success"
                      className="text-lg px-8 py-3"
                    >
                      🎯 Hacer Quiz Final
                    </Button>
                    
                    <Button
                      onClick={handleBackToModules}
                      variant="secondary"
                      className="text-lg px-8 py-3"
                    >
                      📚 Volver a Módulos
                    </Button>
                  </div>
                </div>
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Lesson;