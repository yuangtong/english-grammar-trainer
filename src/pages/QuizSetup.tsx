/**
 * Página de configuración de quiz
 * Permite al usuario configurar las opciones del quiz antes de comenzar
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { modulesData } from '../data/modules';
import type { Exercise } from '../lib/types';

interface QuizConfig {
  moduleIds: string[];
  questionCount: number;
  timeLimit: number;
  difficulty: 'all' | 'easy' | 'medium' | 'hard';
  exerciseTypes: string[];
}

const QuizSetup: React.FC = () => {
  const navigate = useNavigate();
  const appContext = useApp();
  
  const [config, setConfig] = useState<QuizConfig>({
    moduleIds: appContext.currentModule ? [appContext.currentModule] : [],
    questionCount: 10,
    timeLimit: 15, // minutos
    difficulty: 'all',
    exerciseTypes: ['transformation', 'multiple_choice', 'fill_blank']
  });
  
  const availableModules = modulesData.filter(module => {
    // Solo mostrar módulos que tienen progreso o el módulo actual
    const moduleProgress = appContext.progress[module.id];
    return moduleProgress?.exercisesCompleted > 0 || module.id === appContext.currentModule;
  });
  
  const availableExerciseTypes = [
    { id: 'transformation', name: 'Transformación', icon: '🔄' },
    { id: 'multiple_choice', name: 'Opción Múltiple', icon: '✅' },
    { id: 'fill_blank', name: 'Completar Espacios', icon: '📝' },
    { id: 'kwt', name: 'Keyword Transformation', icon: '🔑' },
    { id: 'match', name: 'Emparejar', icon: '🔗' },
    { id: 'order', name: 'Ordenar Palabras', icon: '📋' }
  ];
  
  const handleModuleToggle = (moduleId: string) => {
    setConfig(prev => ({
      ...prev,
      moduleIds: prev.moduleIds.includes(moduleId)
        ? prev.moduleIds.filter(id => id !== moduleId)
        : [...prev.moduleIds, moduleId]
    }));
  };
  
  const handleExerciseTypeToggle = (type: string) => {
    setConfig(prev => ({
      ...prev,
      exerciseTypes: prev.exerciseTypes.includes(type)
        ? prev.exerciseTypes.filter(t => t !== type)
        : [...prev.exerciseTypes, type]
    }));
  };
  
  const generateQuizQuestions = (): Exercise[] => {
    const allExercises: Exercise[] = [];
    
    // Recopilar ejercicios de los módulos seleccionados
    config.moduleIds.forEach(moduleId => {
      const module = modulesData.find(m => m.id === moduleId);
      if (module) {
        const filteredExercises = module.exercises.filter(exercise => 
          config.exerciseTypes.includes(exercise.type)
        );
        allExercises.push(...filteredExercises);
      }
    });
    
    // Mezclar y seleccionar la cantidad deseada
    const shuffled = allExercises.sort(() => Math.random() - 0.5);
    return shuffled.slice(0, config.questionCount);
  };
  
  const handleStartQuiz = () => {
    const questions = generateQuizQuestions();
    
    if (questions.length === 0) {
      alert('No hay ejercicios disponibles con la configuración seleccionada.');
      return;
    }
    
    // Configurar el quiz en el contexto y navegar
    navigate('/quiz');
  };
  
  const handleBack = () => {
    if (appContext.currentModule) {
      navigate(`/lesson/${appContext.currentModule}`);
    } else {
      navigate('/modules');
    }
  };
  
  const totalAvailableQuestions = config.moduleIds.reduce((total, moduleId) => {
    const module = modulesData.find(m => m.id === moduleId);
    if (module) {
      return total + module.exercises.filter(ex => 
        config.exerciseTypes.includes(ex.type)
      ).length;
    }
    return total;
  }, 0);
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-pink-100 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Card className="p-6 bg-gradient-to-r from-yellow-300 to-orange-400">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-black mb-2 text-white">
                  🎯 Configurar Quiz
                </h1>
                <p className="text-lg font-medium text-yellow-100">
                  Personaliza tu experiencia de evaluación
                </p>
              </div>
              <Button 
                onClick={handleBack}
                variant="secondary"
              >
                ← Volver
              </Button>
            </div>
          </Card>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Configuración */}
          <div className="space-y-6">
            {/* Selección de módulos */}
            <Card className="p-6">
              <h2 className="text-xl font-black mb-4 flex items-center gap-2">
                📚 Módulos a Incluir
              </h2>
              
              <div className="space-y-3">
                {availableModules.map(module => {
                  const isSelected = config.moduleIds.includes(module.id);
                  const moduleProgress = appContext.progress[module.id];
                  
                  return (
                    <div
                      key={module.id}
                      onClick={() => handleModuleToggle(module.id)}
                      className={`
                        p-4 border-2 border-black cursor-pointer transition-colors
                        ${
                          isSelected 
                            ? 'bg-blue-100 border-blue-400' 
                            : 'bg-white hover:bg-gray-50'
                        }
                      `}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="text-2xl">{module.icon}</div>
                          <div>
                            <div className="font-bold">{module.title}</div>
                            <div className="text-sm text-gray-600">
                              {module.exercises.length} ejercicios
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          {moduleProgress && (
                            <div className="text-xs bg-green-200 text-green-800 px-2 py-1 border border-green-400">
                              {moduleProgress.exercisesCompleted} completados
                            </div>
                          )}
                          
                          <div className={`
                            w-6 h-6 border-2 border-black flex items-center justify-center
                            ${isSelected ? 'bg-blue-400 text-white' : 'bg-white'}
                          `}>
                            {isSelected && '✓'}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
            
            {/* Tipos de ejercicios */}
            <Card className="p-6">
              <h2 className="text-xl font-black mb-4 flex items-center gap-2">
                ✏️ Tipos de Ejercicios
              </h2>
              
              <div className="grid grid-cols-2 gap-3">
                {availableExerciseTypes.map(type => {
                  const isSelected = config.exerciseTypes.includes(type.id);
                  
                  return (
                    <div
                      key={type.id}
                      onClick={() => handleExerciseTypeToggle(type.id)}
                      className={`
                        p-3 border-2 border-black cursor-pointer transition-colors text-center
                        ${
                          isSelected 
                            ? 'bg-green-100 border-green-400' 
                            : 'bg-white hover:bg-gray-50'
                        }
                      `}
                    >
                      <div className="text-xl mb-1">{type.icon}</div>
                      <div className="text-sm font-medium">{type.name}</div>
                      
                      <div className={`
                        w-4 h-4 border border-black mx-auto mt-2
                        ${isSelected ? 'bg-green-400' : 'bg-white'}
                      `}>
                        {isSelected && (
                          <div className="text-white text-xs leading-none">✓</div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>
          
          {/* Opciones de configuración */}
          <div className="space-y-6">
            {/* Número de preguntas */}
            <Card className="p-6">
              <h2 className="text-xl font-black mb-4 flex items-center gap-2">
                🔢 Número de Preguntas
              </h2>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-medium">Preguntas:</span>
                  <div className="flex items-center gap-2">
                    <Button
                      onClick={() => setConfig(prev => ({
                        ...prev,
                        questionCount: Math.max(5, prev.questionCount - 5)
                      }))}
                      variant="secondary"
                      className="w-8 h-8 p-0"
                    >
                      -
                    </Button>
                    
                    <span className="w-12 text-center font-bold">
                      {config.questionCount}
                    </span>
                    
                    <Button
                      onClick={() => setConfig(prev => ({
                        ...prev,
                        questionCount: Math.min(totalAvailableQuestions, prev.questionCount + 5)
                      }))}
                      variant="secondary"
                      className="w-8 h-8 p-0"
                    >
                      +
                    </Button>
                  </div>
                </div>
                
                <div className="text-sm text-gray-600">
                  Disponibles: {totalAvailableQuestions} preguntas
                </div>
              </div>
            </Card>
            
            {/* Límite de tiempo */}
            <Card className="p-6">
              <h2 className="text-xl font-black mb-4 flex items-center gap-2">
                ⏱️ Límite de Tiempo
              </h2>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-medium">Minutos:</span>
                  <div className="flex items-center gap-2">
                    <Button
                      onClick={() => setConfig(prev => ({
                        ...prev,
                        timeLimit: Math.max(5, prev.timeLimit - 5)
                      }))}
                      variant="secondary"
                      className="w-8 h-8 p-0"
                    >
                      -
                    </Button>
                    
                    <span className="w-12 text-center font-bold">
                      {config.timeLimit}
                    </span>
                    
                    <Button
                      onClick={() => setConfig(prev => ({
                        ...prev,
                        timeLimit: Math.min(60, prev.timeLimit + 5)
                      }))}
                      variant="secondary"
                      className="w-8 h-8 p-0"
                    >
                      +
                    </Button>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-2">
                  {[10, 15, 20].map(time => (
                    <Button
                      key={time}
                      onClick={() => setConfig(prev => ({ ...prev, timeLimit: time }))}
                      variant={config.timeLimit === time ? 'primary' : 'secondary'}
                      className="text-sm"
                    >
                      {time}m
                    </Button>
                  ))}
                </div>
              </div>
            </Card>
            
            {/* Resumen y botón de inicio */}
            <Card className="p-6 bg-blue-50 border-blue-300">
              <h2 className="text-xl font-black mb-4 flex items-center gap-2">
                📊 Resumen del Quiz
              </h2>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span>Módulos:</span>
                  <span className="font-bold">{config.moduleIds.length}</span>
                </div>
                
                <div className="flex justify-between">
                  <span>Tipos de ejercicios:</span>
                  <span className="font-bold">{config.exerciseTypes.length}</span>
                </div>
                
                <div className="flex justify-between">
                  <span>Preguntas:</span>
                  <span className="font-bold">{config.questionCount}</span>
                </div>
                
                <div className="flex justify-between">
                  <span>Tiempo límite:</span>
                  <span className="font-bold">{config.timeLimit} minutos</span>
                </div>
                
                <div className="flex justify-between">
                  <span>Tiempo por pregunta:</span>
                  <span className="font-bold">
                    ~{Math.round((config.timeLimit * 60) / config.questionCount)}s
                  </span>
                </div>
              </div>
              
              <Button
                onClick={handleStartQuiz}
                disabled={config.moduleIds.length === 0 || config.exerciseTypes.length === 0}
                variant="success"
                className="w-full text-lg py-3"
              >
                🚀 ¡Comenzar Quiz!
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizSetup;