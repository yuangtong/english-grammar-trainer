/**
 * Página de módulos
 * Muestra todos los módulos disponibles con su progreso y contenido
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import ProgressBar from '../components/ui/ProgressBar';
import { modulesData } from '../data/modules';
import { calculateModuleProgress } from '../lib/scoring';

const Modules: React.FC = () => {
  const navigate = useNavigate();
  const appContext = useApp();
  
  const handleStartModule = (moduleId: string) => {
    appContext.setCurrentModule(moduleId);
    navigate(`/lesson/${moduleId}`);
  };
  
  const handleBackToHome = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-pink-100 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Card className="p-6 bg-gradient-to-r from-purple-300 to-blue-400">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-black mb-2 text-white">
                  📚 Módulos de Aprendizaje
                </h1>
                <p className="text-lg font-medium text-purple-100">
                  Domina el Reported Speech paso a paso
                </p>
              </div>
              <Button 
                onClick={handleBackToHome}
                variant="secondary"
              >
                ← Volver al Inicio
              </Button>
            </div>
          </Card>
        </div>

        {/* Lista de módulos */}
        <div className="space-y-6">
          {modulesData.map((module, index) => {
            const moduleProgress = appContext.progress[module.id];
    const progress = calculateModuleProgress(
      moduleProgress?.exercisesCompleted || 0,
      module.exercises.length
    );
            const isCompleted = progress === 100;
            const isUnlocked = module.id === 'reporting-verbs' || 
              (index > 0 && appContext.progress[modulesData[index - 1].id]?.completed);
            const isInProgress = progress > 0 && progress < 100;
            
            return (
              <Card 
                key={module.id} 
                className={`p-6 ${
                  isCompleted ? 'bg-green-50 border-green-300' : 
                  isInProgress ? 'bg-blue-50 border-blue-300' :
                  isUnlocked ? 'bg-white' : 'bg-gray-100 border-gray-300'
                }`}
              >
                <div className="flex items-start gap-6">
                  {/* Icono y estado */}
                  <div className="flex flex-col items-center">
                    <div className={`
                      w-16 h-16 
                      border-4 border-black 
                      flex items-center justify-center 
                      text-2xl font-black
                      ${
                        isCompleted ? 'bg-green-400' :
                        isInProgress ? 'bg-blue-400' :
                        isUnlocked ? 'bg-yellow-400' : 'bg-gray-300'
                      }
                    `}>
                      {isCompleted ? '✓' : isUnlocked ? module.id : '🔒'}
                    </div>
                    
                    <div className="mt-2 text-center">
                      <div className={`
                        px-2 py-1 
                        border-2 border-black 
                        text-xs font-bold
                        ${
                          isCompleted ? 'bg-green-200 text-green-800' :
                          isInProgress ? 'bg-blue-200 text-blue-800' :
                          isUnlocked ? 'bg-yellow-200 text-yellow-800' : 'bg-gray-200 text-gray-600'
                        }
                      `}>
                        {isCompleted ? 'COMPLETADO' :
                         isInProgress ? 'EN PROGRESO' :
                         isUnlocked ? 'DISPONIBLE' : 'BLOQUEADO'}
                      </div>
                    </div>
                  </div>
                  
                  {/* Contenido del módulo */}
                  <div className="flex-1">
                    <div className="mb-4">
                      <h2 className="text-2xl font-black mb-2">
                        {module.title}
                      </h2>
                      <p className="text-gray-700 text-lg">
                        {module.description}
                      </p>
                    </div>
                    
                    {/* Progreso */}
                    {isUnlocked && (
                      <div className="mb-4">
                        <ProgressBar 
                          value={progress} 
                          max={100} 
                          className="mb-2"
                        />
                      </div>
                    )}
                    
                    {/* Contenido del módulo */}
                    <div className="mb-4">
                      <h3 className="font-bold text-lg mb-3">📖 Contenido:</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Teoría */}
                        <div className="bg-blue-100 border-2 border-blue-300 p-3 rounded-none">
                          <h4 className="font-bold mb-2 flex items-center gap-2">
                            📚 Teoría
                          </h4>
                          <ul className="text-sm space-y-1">
                            {module.theory.content.map((topic, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="text-blue-600">•</span>
                                <span>{topic.pattern}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        {/* Ejercicios */}
                        <div className="bg-green-100 border-2 border-green-300 p-3 rounded-none">
                          <h4 className="font-bold mb-2 flex items-center gap-2">
                            ✏️ Ejercicios
                          </h4>
                          <div className="text-sm">
                            <p className="mb-1">
                              <span className="font-medium">Total:</span> {module.exercises.length} ejercicios
                            </p>
                            <p className="mb-1">
                              <span className="font-medium">Tipos:</span>
                            </p>
                            <ul className="ml-4 space-y-1">
                              {Array.from(new Set(module.exercises.map(ex => ex.type))).map(type => (
                                <li key={type} className="flex items-center gap-2">
                                  <span className="text-green-600">•</span>
                                  <span className="capitalize">
                                    {type.replace('-', ' ')}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Patrones principales */}
                    <div className="mb-4">
                      <h3 className="font-bold text-lg mb-3">🎯 Patrones Principales:</h3>
                      <div className="bg-yellow-100 border-2 border-yellow-300 p-3 rounded-none">
                        <ul className="space-y-2">
                          {module.theory.content.slice(0, 3).map((pattern, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="text-yellow-600 mt-1">🎯</span>
                              <span className="text-sm font-medium">{pattern.pattern}</span>
                            </li>
                          ))}
                          {module.theory.content.length > 3 && (
                            <li className="flex items-start gap-2">
                              <span className="text-yellow-600 mt-1">🎯</span>
                              <span className="text-sm text-gray-600">+{module.theory.content.length - 3} patrones más...</span>
                            </li>
                          )}
                        </ul>
                      </div>
                    </div>
                  </div>
                  
                  {/* Botón de acción */}
                  <div className="flex flex-col items-center gap-3">
                    <Button
                      onClick={() => handleStartModule(module.id)}
                      disabled={!isUnlocked}
                      variant={
                        isCompleted ? 'success' :
                        isInProgress ? 'secondary' : 'primary'
                      }
                      className="min-w-[120px]"
                    >
                      {isCompleted ? '🔄 Revisar' :
                       isInProgress ? '▶️ Continuar' :
                       isUnlocked ? '🚀 Empezar' : '🔒 Bloqueado'}
                    </Button>
                    
                    {/* Tiempo estimado */}
                    {isUnlocked && (
                      <div className="text-center">
                        <div className="text-xs text-gray-600">
                          ⏱️ Tiempo estimado
                        </div>
                        <div className="font-bold text-sm">
                          30-45 min
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
        
        {/* Footer con estadísticas */}
        <div className="mt-8">
          <Card className="p-6 bg-gray-50">
            <div className="text-center">
              <h3 className="font-bold text-lg mb-4">📊 Tu Progreso General</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <div className="text-2xl font-black text-green-600">
                    {modulesData.filter((module) => 
                      appContext.progress[module.id]?.completed || false
                    ).length}
                  </div>
                  <div className="text-sm text-gray-600">Módulos Completados</div>
                </div>
                
                <div>
                  <div className="text-2xl font-black text-blue-600">
                    {modulesData.filter((module) => {
                      const moduleProgress = appContext.progress[module.id];
                      const progress = calculateModuleProgress(
                        moduleProgress?.exercisesCompleted || 0,
                        module.exercises.length
                      );
                      return progress > 0 && progress < 100;
                    }).length}
                  </div>
                  <div className="text-sm text-gray-600">En Progreso</div>
                </div>
                
                <div>
                  <div className="text-2xl font-black text-purple-600">
                    {modulesData.reduce((total, module) => 
                      total + module.exercises.length, 0
                    )}
                  </div>
                  <div className="text-sm text-gray-600">Ejercicios Totales</div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Modules;