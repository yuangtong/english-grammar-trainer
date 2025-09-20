/**
 * Página de quiz
 * Experiencia de quiz en tiempo real con temporizador y navegación
 */

import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import ProgressBar from '../components/ui/ProgressBar';
import Timer from '../components/ui/Timer';
import ExerciseRenderer from '../features/exercises/ExerciseRenderer';
import type { QuizResult } from '../lib/types';

interface QuizAnswer {
  question: string;
  userAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
  explanation: string;
  timeSpent: number;
}

const Quiz: React.FC = () => {
  const appContext = useApp();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [startTime] = useState(Date.now());
  const [questionStartTime, setQuestionStartTime] = useState(Date.now());
  const [isQuizComplete, setIsQuizComplete] = useState(false);
  // const [showResults, setShowResults] = useState(false);
  
  // Si no hay quiz activo, redirigir
  useEffect(() => {
    if (!appContext.isQuizMode || !appContext.quizQuestions || appContext.quizQuestions.length === 0) {
      console.log('Redirecting to quiz setup');
    }
  }, [appContext.isQuizMode, appContext.quizQuestions]);
  
  if (!appContext.isQuizMode || !appContext.quizQuestions || appContext.quizQuestions.length === 0) {
    return null;
  }
  
  const currentQuestion = appContext.quizQuestions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / appContext.quizQuestions.length) * 100;
  const isLastQuestion = currentQuestionIndex === appContext.quizQuestions.length - 1;
  
  const handleTimeUp = () => {
    // Auto-enviar respuesta vacía cuando se acaba el tiempo
    handleQuestionComplete('', false);
  };
  
  const handleQuestionComplete = (userAnswer: string, isCorrect: boolean) => {
    const timeSpent = Date.now() - questionStartTime;
    
    const newAnswer: QuizAnswer = {
      question: currentQuestion.question,
      userAnswer: userAnswer || 'Sin respuesta',
      correctAnswer: getCorrectAnswerText(currentQuestion),
      isCorrect,
      explanation: currentQuestion.explanation,
      timeSpent
    };
    
    setAnswers(prev => [...prev, newAnswer]);
    
    if (isLastQuestion) {
      // Quiz completado
      setIsQuizComplete(true);
      setTimeout(() => {
        finishQuiz([...answers, newAnswer]);
      }, 1500);
    } else {
      // Siguiente pregunta
      setTimeout(() => {
        setCurrentQuestionIndex(prev => prev + 1);
        setQuestionStartTime(Date.now());
      }, 1500);
    }
  };
  
  const getCorrectAnswerText = (question: any): string => {
    switch (question.type) {
      case 'transformation':
      case 'kwt':
        return Array.isArray(question.answer) ? question.answer[0] : question.answer;
      case 'multiple_choice':
        return question.options[question.answer];
      case 'fill_blank':
        return question.answer;
      case 'match':
        return question.pairs.map((pair: any) => `${pair.left} → ${pair.right}`).join(', ');
      case 'order':
        return question.correctOrder;
      default:
        return 'Respuesta correcta';
    }
  };
  
  const finishQuiz = (finalAnswers: QuizAnswer[]) => {
    const totalTime = Date.now() - startTime;
    const correctAnswers = finalAnswers.filter(answer => answer.isCorrect).length;
    const score = Math.round((correctAnswers / appContext.quizQuestions.length) * 100);
    
    const quizResult: QuizResult = {
      score,
      totalQuestions: appContext.quizQuestions.length,
      timeSpent: Math.round(totalTime / 1000), // en segundos
      answers: finalAnswers,
      completedAt: new Date()
    };
    
    appContext.endQuiz(quizResult);
  };
  
  const handleExitQuiz = () => {
    if (confirm('¿Estás seguro de que quieres salir del quiz? Se perderá todo el progreso.')) {
      console.log('Exiting quiz');
    }
  };
  
  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
      setQuestionStartTime(Date.now());
    }
  };
  
  const handleNextQuestion = () => {
    if (currentQuestionIndex < appContext.quizQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setQuestionStartTime(Date.now());
    }
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-100 to-orange-100 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header del Quiz */}
        <div className="mb-6">
          <Card className="p-6 bg-gradient-to-r from-red-400 to-pink-500">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-black mb-2 text-white">
                  🎯 Quiz en Progreso
                </h1>
                <p className="text-lg text-red-100">
                  Pregunta {currentQuestionIndex + 1} de {appContext.quizQuestions.length}
                </p>
              </div>
              
              <div className="flex items-center gap-4">
                {/* Timer */}
                <div className="bg-white/20 p-3 rounded-none border-2 border-white">
                  <Timer
                    minutes={appContext.preferences?.timerMinutes || 15}
                    onTimeUp={handleTimeUp}
                  />
                </div>
                
                <Button 
                  onClick={handleExitQuiz}
                  variant="danger"
                >
                  ❌ Salir
                </Button>
              </div>
            </div>
            
            {/* Progreso */}
            <div className="mt-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-red-100">
                  Progreso del Quiz
                </span>
                <span className="text-sm font-bold text-white">
                  {Math.round(progress)}%
                </span>
              </div>
              <ProgressBar value={progress} max={100} className="bg-white/20" />
            </div>
          </Card>
        </div>
        
        {/* Navegación de preguntas */}
        <div className="mb-6">
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <Button
                onClick={handlePreviousQuestion}
                disabled={currentQuestionIndex === 0}
                variant="secondary"
              >
                ← Anterior
              </Button>
              
              {/* Indicadores de preguntas */}
              <div className="flex items-center gap-2 overflow-x-auto max-w-md">
                {appContext.quizQuestions.map((_, index) => {
                  const isAnswered = index < answers.length;
                  const isCurrent = index === currentQuestionIndex;
                  
                  return (
                    <button
                      key={index}
                      onClick={() => {
                        if (index <= answers.length) {
                          setCurrentQuestionIndex(index);
                          setQuestionStartTime(Date.now());
                        }
                      }}
                      disabled={index > answers.length}
                      className={`
                        w-8 h-8 
                        border-2 border-black 
                        text-xs font-bold
                        transition-colors
                        ${
                          isCurrent ? 'bg-red-400 text-white' :
                          isAnswered ? (
                            answers[index]?.isCorrect ? 'bg-green-400 text-white' : 'bg-red-300 text-white'
                          ) :
                          index <= answers.length ? 'bg-white text-black hover:bg-gray-100' :
                          'bg-gray-200 text-gray-400 cursor-not-allowed'
                        }
                      `}
                    >
                      {isAnswered ? (
                        answers[index]?.isCorrect ? '✓' : '✗'
                      ) : (
                        index + 1
                      )}
                    </button>
                  );
                })}
              </div>
              
              <Button
                onClick={handleNextQuestion}
                disabled={currentQuestionIndex >= answers.length || isLastQuestion}
                variant="secondary"
              >
                Siguiente →
              </Button>
            </div>
          </Card>
        </div>
        
        {/* Pregunta actual */}
        {currentQuestion && (
          <div className="mb-6">
            <ExerciseRenderer
              exercise={currentQuestion}
              onAnswer={(userAnswer: string | string[], isCorrect: boolean) => {
                handleQuestionComplete(userAnswer?.toString() || '', isCorrect);
              }}
              disabled={currentQuestionIndex < answers.length}
            />
          </div>
        )}
        
        {/* Estadísticas en tiempo real */}
        <Card className="p-6 bg-gray-50">
          <h3 className="font-bold text-lg mb-4 text-center">
            📊 Estadísticas del Quiz
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-black text-blue-600">
                {answers.filter(a => a.isCorrect).length}
              </div>
              <div className="text-sm text-gray-600">Correctas</div>
            </div>
            
            <div className="text-center">
              <div className="text-2xl font-black text-red-600">
                {answers.filter(a => !a.isCorrect).length}
              </div>
              <div className="text-sm text-gray-600">Incorrectas</div>
            </div>
            
            <div className="text-center">
              <div className="text-2xl font-black text-green-600">
                {answers.length > 0 ? Math.round((answers.filter(a => a.isCorrect).length / answers.length) * 100) : 0}%
              </div>
              <div className="text-sm text-gray-600">Precisión</div>
            </div>
            
            <div className="text-center">
              <div className="text-2xl font-black text-purple-600">
                {answers.length > 0 ? Math.round(answers.reduce((sum, a) => sum + a.timeSpent, 0) / answers.length / 1000) : 0}s
              </div>
              <div className="text-sm text-gray-600">Tiempo/Pregunta</div>
            </div>
          </div>
        </Card>
        
        {/* Mensaje de finalización */}
        {isQuizComplete && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <Card className="p-8 bg-green-50 border-green-300 max-w-md mx-4">
              <div className="text-center">
                <div className="text-4xl mb-4">🎉</div>
                <h2 className="text-2xl font-black mb-4 text-green-800">
                  ¡Quiz Completado!
                </h2>
                <p className="text-lg text-green-700 mb-4">
                  Procesando tus resultados...
                </p>
                <div className="animate-pulse">
                  <ProgressBar value={100} max={100} />
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default Quiz;