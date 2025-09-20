/**
 * Página principal de la aplicación
 * Muestra el dashboard del usuario con progreso, módulos y estadísticas
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import ProgressBar from '../components/ui/ProgressBar';
import Badge from '../components/ui/Badge';
import { modulesData } from '../data/modules';
import { calculateTotalProgress, calculateModuleProgress } from '../lib/scoring';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const appContext = useApp();
  
  const totalProgressData = calculateTotalProgress(appContext.progress);
  const totalProgress = totalProgressData.percentage;
  const completedModules = modulesData.filter(module => {
    const moduleProgress = appContext.progress[module.id];
    return calculateModuleProgress(
      moduleProgress?.exercisesCompleted || 0,
      modulesData.find(m => m.id === module.id)?.exercises.length || 1
    ) === 100;
  }).length;
  
  const handleStartModule = (moduleId: string) => {
    appContext.setCurrentModule(moduleId);
    navigate(`/lesson/${moduleId}`);
  };
  
  const handleStartQuiz = () => {
    navigate('/quiz-setup');
  };
  
  const recentBadges = appContext.badges
    .filter((badge: any) => badge.earned && badge.earnedAt)
    .sort((a: any, b: any) => new Date(b.earnedAt!).getTime() - new Date(a.earnedAt!).getTime())
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-100 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header de bienvenida */}
        <div className="mb-8">
          <Card className="p-6 bg-gradient-to-r from-yellow-300 to-orange-400">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-black mb-2">
                  ¡Bienvenido de vuelta! 👋
                </h1>
                <p className="text-lg font-medium text-gray-800">
                  Continúa tu aprendizaje de Reported Speech
                </p>
              </div>
              <div className="text-6xl">
                📚
              </div>
            </div>
          </Card>
        </div>

        {/* Estadísticas principales */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Progreso total */}
          <Card className="p-6">
            <div className="text-center">
              <div className="text-4xl mb-2">📊</div>
              <h3 className="font-bold text-lg mb-3">Progreso Total</h3>
              <ProgressBar 
                value={totalProgress} 
                max={100} 
                className="mb-2"
              />
              <p className="text-sm text-gray-600">
                {totalProgress.toFixed(1)}% completado
              </p>
            </div>
          </Card>

          {/* Módulos completados */}
          <Card className="p-6">
            <div className="text-center">
              <div className="text-4xl mb-2">🎯</div>
              <h3 className="font-bold text-lg mb-3">Módulos</h3>
              <div className="text-3xl font-black text-green-600 mb-2">
                {completedModules}/{modulesData.length}
              </div>
              <p className="text-sm text-gray-600">
                Módulos completados
              </p>
            </div>
          </Card>

          {/* Puntuación total */}
          <Card className="p-6">
            <div className="text-center">
              <div className="text-4xl mb-2">⭐</div>
              <h3 className="font-bold text-lg mb-3">Puntuación</h3>
              <div className="text-3xl font-black text-blue-600 mb-2">
                {appContext.score.toLocaleString()}
              </div>
              <p className="text-sm text-gray-600">
                Puntos totales
              </p>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Módulos disponibles */}
          <div>
            <h2 className="text-2xl font-black mb-6 flex items-center gap-2">
              📖 Módulos de Aprendizaje
            </h2>
            
            <div className="space-y-4">
              {modulesData.map((module, index) => {
                const moduleProgress = appContext.progress[module.id];
                const progress = calculateModuleProgress(
                  moduleProgress?.exercisesCompleted || 0,
                  module.exercises.length
                );
                const isCompleted = progress === 100;
                const prevModuleProgress = index > 0 ? appContext.progress[modulesData[index - 1].id] : null;
                const isUnlocked = index === 0 || 
                  (prevModuleProgress?.completed || false);
                
                return (
                  <Card 
                    key={module.id} 
                    className={`p-4 ${
                      isCompleted ? 'bg-green-100' : 
                      isUnlocked ? 'bg-white' : 'bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-2xl">
                            {isCompleted ? '✅' : isUnlocked ? '📚' : '🔒'}
                          </span>
                          <h3 className="font-bold text-lg">
                            {module.title}
                          </h3>
                        </div>
                        
                        <p className="text-sm text-gray-600 mb-3">
                          {module.description}
                        </p>
                        
                        {isUnlocked && (
                          <ProgressBar 
                            value={progress} 
                            max={100} 
                            className="mb-2"
                          />
                        )}
                      </div>
                      
                      <div className="ml-4">
                        <Button
                          onClick={() => handleStartModule(module.id)}
                          disabled={!isUnlocked}
                          variant={isCompleted ? 'success' : 'primary'}
                        >
                          {isCompleted ? 'Revisar' : isUnlocked ? 'Continuar' : 'Bloqueado'}
                        </Button>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Panel lateral */}
          <div className="space-y-6">
            {/* Quiz rápido */}
            <Card className="p-6">
              <h3 className="text-xl font-black mb-4 flex items-center gap-2">
                ⚡ Quiz Rápido
              </h3>
              <p className="text-gray-700 mb-4">
                Pon a prueba tus conocimientos con un quiz personalizado
              </p>
              <Button 
                onClick={handleStartQuiz}
                variant="secondary"
                className="w-full"
              >
                Iniciar Quiz
              </Button>
            </Card>

            {/* Insignias recientes */}
            {recentBadges.length > 0 && (
              <Card className="p-6">
                <h3 className="text-xl font-black mb-4 flex items-center gap-2">
                  🏆 Logros Recientes
                </h3>
                <div className="space-y-3">
                  {recentBadges.map((badge, index) => (
                    <Badge 
                      key={index} 
                      badge={badge} 
                      isNew={false}
                    />
                  ))}
                </div>
              </Card>
            )}

            {/* Estadísticas adicionales */}
            <Card className="p-6">
              <h3 className="text-xl font-black mb-4 flex items-center gap-2">
                📈 Estadísticas
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Ejercicios completados:</span>
                  <span className="font-bold">
                    {Object.values(appContext.progress).reduce((total: number, module: any) => 
                      total + (module.exercisesCompleted || 0), 0
                    )}
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-600">Racha actual:</span>
                  <span className="font-bold text-orange-600">
                    {appContext.streak} días
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-600">Mejor racha:</span>
                  <span className="font-bold text-green-600">
                    {appContext.streak} días
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-600">Insignias obtenidas:</span>
                  <span className="font-bold text-purple-600">
                    {appContext.badges.filter((b: any) => b.earned).length}/{appContext.badges.length}
                  </span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;