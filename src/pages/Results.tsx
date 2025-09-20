/**
 * Página de resultados
 * Muestra los resultados detallados del quiz con análisis y recomendaciones
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import ProgressBar from '../components/ui/ProgressBar';
import Badge from '../components/ui/Badge';
import type { Badge as BadgeType } from '../lib/types';

const Results: React.FC = () => {
  const appContext = useApp();
  const navigate = useNavigate();
  const [showDetailedResults, setShowDetailedResults] = useState(false);
  
  // Si no hay resultados, redirigir
  if (!appContext.quizResults) {
    return null;
  }
  
  const results = appContext.quizResults;
  const correctAnswers = results.answers.filter(answer => answer.isCorrect).length;
  const incorrectAnswers = results.answers.filter(answer => !answer.isCorrect).length;
  const accuracy = Math.round((correctAnswers / results.totalQuestions) * 100);
  const averageTime = results.timeSpent ? Math.round(results.timeSpent / results.totalQuestions) : 0;
  
  // Determinar el nivel de rendimiento
  const getPerformanceLevel = (score: number) => {
    if (score >= 90) return { level: 'Excelente', color: 'text-green-600', bg: 'bg-green-100', emoji: '🏆' };
    if (score >= 80) return { level: 'Muy Bueno', color: 'text-blue-600', bg: 'bg-blue-100', emoji: '🎯' };
    if (score >= 70) return { level: 'Bueno', color: 'text-yellow-600', bg: 'bg-yellow-100', emoji: '👍' };
    if (score >= 60) return { level: 'Regular', color: 'text-orange-600', bg: 'bg-orange-100', emoji: '📚' };
    return { level: 'Necesita Mejora', color: 'text-red-600', bg: 'bg-red-100', emoji: '💪' };
  };
  
  const performance = getPerformanceLevel(accuracy);
  
  // Análisis por tipo de ejercicio
  const exerciseTypeAnalysis = results.answers.reduce((acc, answer) => {
    // Extraer tipo de ejercicio de la pregunta (simplificado)
    const type = answer.question.includes('Complete') ? 'Completar' :
                answer.question.includes('Transform') ? 'Transformación' :
                answer.question.includes('Choose') ? 'Opción Múltiple' :
                'Otros';
    
    if (!acc[type]) {
      acc[type] = { correct: 0, total: 0 };
    }
    
    acc[type].total++;
    if (answer.isCorrect) {
      acc[type].correct++;
    }
    
    return acc;
  }, {} as Record<string, { correct: number; total: number }>);
  
  // Generar badges basados en el rendimiento
  const generateBadges = (): BadgeType[] => {
    const badges: BadgeType[] = [];
    
    if (accuracy === 100) {
      badges.push({
        id: 'perfect-score',
        name: 'Puntuación Perfecta',
        description: 'Respondiste todas las preguntas correctamente',
        icon: '🏆',
        earned: true,
        earnedAt: new Date()
      });
    }
    
    if (accuracy >= 90) {
      badges.push({
        id: 'excellence',
        name: 'Excelencia Académica',
        description: 'Obtuviste más del 90% de respuestas correctas',
        icon: '🌟',
        earned: true,
        earnedAt: new Date()
      });
    }
    
    if (results.totalQuestions >= 20) {
      badges.push({
        id: 'endurance',
        name: 'Resistencia Mental',
        description: 'Completaste un quiz de 20+ preguntas',
        icon: '🧠',
        earned: true,
        earnedAt: new Date()
      });
    }
    
    if (averageTime <= 30) {
      badges.push({
        id: 'speed-demon',
        name: 'Velocidad Mental',
        description: 'Promedio de menos de 30 segundos por pregunta',
        icon: '⚡',
        earned: true,
        earnedAt: new Date()
      });
    }
    
    return badges;
  };
  
  const earnedBadges = generateBadges();
  
  const handleRetakeQuiz = () => {
    navigate('/quiz-setup');
  };
  
  const handleBackToHome = () => {
    navigate('/');
  };
  
  const handleBackToModules = () => {
    navigate('/modules');
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 to-blue-100 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header de resultados */}
        <div className="mb-8">
          <Card className={`p-8 bg-gradient-to-r from-green-400 to-blue-500`}>
            <div className="text-center">
              <div className="text-6xl mb-4">{performance.emoji}</div>
              <h1 className="text-4xl font-black mb-4 text-white">
                ¡Quiz Completado!
              </h1>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                <div className="bg-white/20 p-4 rounded-none border-2 border-white">
                  <div className="text-3xl font-black text-white">{accuracy}%</div>
                  <div className="text-lg text-green-100">Precisión</div>
                </div>
                
                <div className="bg-white/20 p-4 rounded-none border-2 border-white">
                  <div className="text-3xl font-black text-white">{correctAnswers}/{results.totalQuestions}</div>
                  <div className="text-lg text-green-100">Correctas</div>
                </div>
                
                <div className="bg-white/20 p-4 rounded-none border-2 border-white">
                  <div className="text-3xl font-black text-white">{averageTime}s</div>
                  <div className="text-lg text-green-100">Tiempo/Pregunta</div>
                </div>
              </div>
            </div>
          </Card>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Análisis de rendimiento */}
          <div className="space-y-6">
            {/* Nivel de rendimiento */}
            <Card className={`p-6 ${performance.bg} border-2`}>
              <h2 className="text-2xl font-black mb-4 flex items-center gap-3">
                {performance.emoji} Nivel de Rendimiento
              </h2>
              
              <div className={`text-3xl font-black mb-4 ${performance.color}`}>
                {performance.level}
              </div>
              
              <ProgressBar 
                value={accuracy} 
                max={100} 
                className="mb-4"
              />
              
              <div className="text-sm text-gray-700">
                {accuracy >= 90 && "¡Excelente trabajo! Dominas muy bien estos conceptos."}
                {accuracy >= 80 && accuracy < 90 && "Muy buen rendimiento. Con un poco más de práctica serás perfecto."}
                {accuracy >= 70 && accuracy < 80 && "Buen trabajo. Hay algunas áreas que puedes mejorar."}
                {accuracy >= 60 && accuracy < 70 && "Rendimiento regular. Te recomendamos repasar la teoría."}
                {accuracy < 60 && "Necesitas más práctica. No te desanimes, ¡sigue estudiando!"}
              </div>
            </Card>
            
            {/* Análisis por tipo de ejercicio */}
            <Card className="p-6">
              <h2 className="text-2xl font-black mb-4 flex items-center gap-3">
                📊 Análisis por Tipo
              </h2>
              
              <div className="space-y-4">
                {Object.entries(exerciseTypeAnalysis).map(([type, stats]) => {
                  const typeStats = stats as { correct: number; total: number };
                  const typeAccuracy = Math.round((typeStats.correct / typeStats.total) * 100);
                  
                  return (
                    <div key={type} className="border-l-4 border-blue-400 pl-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-bold">{type}</h3>
                        <span className="text-sm text-gray-600">
                          {typeStats.correct}/{typeStats.total} ({typeAccuracy}%)
                        </span>
                      </div>
                      
                      <ProgressBar 
                        value={typeAccuracy} 
                        max={100} 
                        className="h-2"
                      />
                    </div>
                  );
                })}
              </div>
            </Card>
            
            {/* Estadísticas detalladas */}
            <Card className="p-6">
              <h2 className="text-2xl font-black mb-4 flex items-center gap-3">
                📈 Estadísticas Detalladas
              </h2>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-green-50 border-2 border-green-200">
                  <div className="text-2xl font-black text-green-600">{correctAnswers}</div>
                  <div className="text-sm text-green-700">Respuestas Correctas</div>
                </div>
                
                <div className="text-center p-3 bg-red-50 border-2 border-red-200">
                  <div className="text-2xl font-black text-red-600">{incorrectAnswers}</div>
                  <div className="text-sm text-red-700">Respuestas Incorrectas</div>
                </div>
                
                <div className="text-center p-3 bg-blue-50 border-2 border-blue-200">
                  <div className="text-2xl font-black text-blue-600">
                    {results.timeSpent ? Math.floor(results.timeSpent / 60) : 0}:{String(results.timeSpent ? results.timeSpent % 60 : 0).padStart(2, '0')}
                  </div>
                  <div className="text-sm text-blue-700">Tiempo Total</div>
                </div>
                
                <div className="text-center p-3 bg-purple-50 border-2 border-purple-200">
                  <div className="text-2xl font-black text-purple-600">{results.totalQuestions}</div>
                  <div className="text-sm text-purple-700">Total Preguntas</div>
                </div>
              </div>
            </Card>
          </div>
          
          {/* Badges y acciones */}
          <div className="space-y-6">
            {/* Badges ganados */}
            {earnedBadges.length > 0 && (
              <Card className="p-6 bg-yellow-50 border-yellow-300">
                <h2 className="text-2xl font-black mb-4 flex items-center gap-3">
                  🏆 Badges Ganados
                </h2>
                
                <div className="grid grid-cols-1 gap-3">
                  {earnedBadges.map(badge => (
                    <Badge key={badge.id} badge={badge} isNew={true} />
                  ))}
                </div>
              </Card>
            )}
            
            {/* Recomendaciones */}
            <Card className="p-6">
              <h2 className="text-2xl font-black mb-4 flex items-center gap-3">
                💡 Recomendaciones
              </h2>
              
              <div className="space-y-3">
                {accuracy < 70 && (
                  <div className="p-3 bg-orange-50 border-l-4 border-orange-400">
                    <div className="font-bold text-orange-800">Repasa la teoría</div>
                    <div className="text-sm text-orange-700">
                      Te recomendamos revisar los conceptos básicos antes de continuar.
                    </div>
                  </div>
                )}
                
                {accuracy >= 70 && accuracy < 90 && (
                  <div className="p-3 bg-blue-50 border-l-4 border-blue-400">
                    <div className="font-bold text-blue-800">Practica más ejercicios</div>
                    <div className="text-sm text-blue-700">
                      Continúa practicando para perfeccionar tus habilidades.
                    </div>
                  </div>
                )}
                
                {accuracy >= 90 && (
                  <div className="p-3 bg-green-50 border-l-4 border-green-400">
                    <div className="font-bold text-green-800">¡Excelente trabajo!</div>
                    <div className="text-sm text-green-700">
                      Estás listo para avanzar al siguiente módulo.
                    </div>
                  </div>
                )}
                
                <div className="p-3 bg-purple-50 border-l-4 border-purple-400">
                  <div className="font-bold text-purple-800">Sigue practicando</div>
                  <div className="text-sm text-purple-700">
                    La práctica constante es clave para el dominio del idioma.
                  </div>
                </div>
              </div>
            </Card>
            
            {/* Acciones */}
            <Card className="p-6">
              <h2 className="text-2xl font-black mb-4 flex items-center gap-3">
                🎯 ¿Qué hacer ahora?
              </h2>
              
              <div className="space-y-3">
                <Button
                  onClick={handleRetakeQuiz}
                  variant="primary"
                  className="w-full text-lg py-3"
                >
                  🔄 Repetir Quiz
                </Button>
                
                <Button
                  onClick={handleBackToModules}
                  variant="secondary"
                  className="w-full text-lg py-3"
                >
                  📚 Explorar Módulos
                </Button>
                
                <Button
                  onClick={handleBackToHome}
                  variant="secondary"
                  className="w-full text-lg py-3"
                >
                  🏠 Volver al Inicio
                </Button>
              </div>
            </Card>
          </div>
        </div>
        
        {/* Resultados detallados */}
        <div className="mt-8">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-black flex items-center gap-3">
                📝 Revisión Detallada
              </h2>
              
              <Button
                onClick={() => setShowDetailedResults(!showDetailedResults)}
                variant="secondary"
              >
                {showDetailedResults ? 'Ocultar' : 'Mostrar'} Detalles
              </Button>
            </div>
            
            {showDetailedResults && (
              <div className="space-y-4">
                {results.answers.map((answer, index) => (
                  <div 
                    key={index}
                    className={`
                      p-4 border-2 border-black
                      ${answer.isCorrect ? 'bg-green-50' : 'bg-red-50'}
                    `}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="font-bold mb-2">
                          Pregunta {index + 1}: {answer.question}
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <div className="text-sm font-medium text-gray-600">Tu respuesta:</div>
                            <div className={`font-medium ${
                              answer.isCorrect ? 'text-green-700' : 'text-red-700'
                            }`}>
                              {answer.userAnswer}
                            </div>
                          </div>
                          
                          <div>
                            <div className="text-sm font-medium text-gray-600">Respuesta correcta:</div>
                            <div className="font-medium text-green-700">
                              {answer.correctAnswer}
                            </div>
                          </div>
                        </div>
                        
                        <div className="mt-3 p-3 bg-blue-50 border-l-4 border-blue-400">
                          <div className="text-sm font-medium text-blue-800">Explicación:</div>
                          <div className="text-sm text-blue-700">{answer.explanation}</div>
                        </div>
                      </div>
                      
                      <div className="ml-4 text-center">
                        <div className={`
                          text-2xl mb-1
                          ${answer.isCorrect ? 'text-green-600' : 'text-red-600'}
                        `}>
                          {answer.isCorrect ? '✅' : '❌'}
                        </div>
                        <div className="text-xs text-gray-600">
                          {Math.round((answer as any).timeSpent / 1000)}s
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Results;