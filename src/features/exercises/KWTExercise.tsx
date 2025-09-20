import React, { useState } from 'react';
import { KWTExercise as KWTExerciseType } from '../../lib/types';
import { validateKWT } from '../../lib/validators';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';

interface Props {
  exercise: KWTExerciseType;
  onAnswer: (answer: string, isCorrect: boolean) => void;
  showHint?: boolean;
  onHintRequest?: () => void;
  disabled?: boolean;
}

export const KWTExercise: React.FC<Props> = ({ exercise, onAnswer, showHint, onHintRequest, disabled }) => {
  const [userAnswer, setUserAnswer] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!userAnswer.trim() || submitted) return;
    
    const result = validateKWT(userAnswer, exercise.answer);
    setSubmitted(true);
    onAnswer(userAnswer, result.isCorrect);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !submitted && userAnswer.trim()) {
      handleSubmit();
    }
  };

  const getMaxWords = () => {
    // Calcular el máximo de palabras basado en las respuestas correctas
    const maxWordsInAnswers = Math.max(...exercise.answer.map(ans => ans.split(' ').length));
    return Math.max(maxWordsInAnswers + 2, 6); // Al menos 6 palabras
  };

  const wordCount = userAnswer.trim().split(/\s+/).filter(word => word.length > 0).length;
  const maxWords = getMaxWords();
  const isOverLimit = wordCount > maxWords;

  return (
    <Card className="p-6">
      <div className="space-y-6">
        {/* Pregunta */}
        <div className="text-lg font-medium text-gray-800">
          {exercise.question}
        </div>

        {/* Información de la palabra clave */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="text-sm font-medium text-blue-800 mb-1">
            Palabra clave:
          </div>
          <div className="text-lg font-bold text-blue-900">
            {exercise.keyword}
          </div>
        </div>

        {/* Campo de respuesta */}
        <div className="space-y-2">
          <textarea
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            onKeyPress={handleKeyPress}
            disabled={submitted || disabled}
            placeholder="Escribe tu respuesta aquí..."
            className={`w-full p-4 border-2 rounded-lg resize-none transition-colors ${
              submitted
                ? 'border-gray-300 bg-gray-50'
                : isOverLimit
                ? 'border-red-300 focus:border-red-500'
                : 'border-gray-300 focus:border-blue-500'
            } focus:outline-none`}
            rows={3}
          />
          
          {/* Contador de palabras */}
          <div className={`text-sm ${isOverLimit ? 'text-red-600' : 'text-gray-500'}`}>
            {wordCount} / {maxWords} palabras
            {isOverLimit && (
              <span className="ml-2 font-medium">
                ¡Demasiadas palabras!
              </span>
            )}
          </div>
        </div>

        {/* Texto de inicio */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <div className="text-sm font-medium text-gray-600 mb-2">
            Tu respuesta debe comenzar con:
          </div>
          <div className="text-gray-800 font-mono">
            {exercise.question.split('___')[0].trim()}
          </div>
        </div>

        {/* Botón de envío */}
        <div className="flex justify-center">
          <Button
            onClick={handleSubmit}
            disabled={submitted || disabled || !userAnswer.trim() || isOverLimit}
            variant="primary"
            className="px-8 py-3"
          >
            {submitted ? 'Enviado' : 'Enviar Respuesta'}
          </Button>
        </div>

        {/* Texto de finalización */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <div className="text-sm font-medium text-gray-600 mb-2">
            Tu respuesta debe terminar con:
          </div>
          <div className="text-gray-800 font-mono">
            {exercise.question.split('___')[1]?.trim() || ''}
          </div>
        </div>

        {/* Mostrar respuesta correcta si está enviado */}
        {submitted && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="text-sm font-medium text-green-800 mb-2">
              Respuestas correctas:
            </div>
            <div className="space-y-1">
              {exercise.answer.map((answer, index) => (
                <div key={index} className="text-green-700 font-mono">
                  {answer}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};

export default KWTExercise;