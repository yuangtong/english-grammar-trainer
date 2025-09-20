/**
 * Componente para ejercicios de transformación
 * El usuario debe transformar una oración usando una palabra clave
 */

import React, { useState } from 'react';
import { TransformationExercise as TransformationExerciseType } from '../../lib/types';
import { validateTransformation } from '../../lib/validators';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

interface TransformationExerciseProps {
  exercise: TransformationExerciseType;
  onAnswer: (answer: string, isCorrect: boolean) => void;
  showHint?: boolean;
  onHintRequest?: () => void;
  disabled?: boolean;
}

const TransformationExercise: React.FC<TransformationExerciseProps> = ({
  exercise,
  onAnswer,
  showHint = false,
  disabled = false
}) => {
  const [userAnswer, setUserAnswer] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!userAnswer.trim() || submitted) return;
    
    const result = validateTransformation(userAnswer, exercise.answer);
    setSubmitted(true);
    onAnswer(userAnswer, result.isCorrect);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !submitted && userAnswer.trim()) {
      handleSubmit();
    }
  };

  return (
    <Card className="p-6">
      {/* Instrucciones */}
      <div className="mb-6">
        <h3 className="font-bold text-lg mb-2">Transforma la oración</h3>
        <p className="text-gray-700 mb-4">
          Completa la segunda oración para que tenga el mismo significado que la primera. 
          Usa la palabra dada y no cambies su forma.
        </p>
      </div>

      {/* Oración original */}
      <div className="mb-4">
        <div className="bg-blue-50 border-2 border-blue-300 p-4 rounded-none">
          <p className="font-medium text-blue-900">
            {exercise.question}
          </p>
        </div>
      </div>

      {/* Palabra clave */}
      {exercise.keyword && (
        <div className="mb-4">
          <div className="inline-block bg-yellow-200 border-2 border-black px-3 py-1">
            <span className="font-bold text-sm">PALABRA CLAVE: </span>
            <span className="font-bold text-lg">{exercise.keyword}</span>
          </div>
        </div>
      )}

      {/* Input para la respuesta */}
      <div className="mb-4">
        <div className="bg-green-50 border-2 border-green-300 p-4 rounded-none">
          <div className="flex items-center gap-2">
            {exercise.startText && (
              <span className="font-medium text-green-900">
                {exercise.startText}
              </span>
            )}
            <input
              type="text"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={disabled || submitted}
              placeholder="Escribe tu respuesta aquí..."
              className="
                flex-1 
                px-3 
                py-2 
                border-2 
                border-black 
                bg-white 
                font-medium
                focus:outline-none 
                focus:ring-2 
                focus:ring-blue-500
                disabled:bg-gray-100
                disabled:text-gray-500
              "
            />
            {exercise.endText && (
              <span className="font-medium text-green-900">
                {exercise.endText}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Pista */}
      {showHint && exercise.hint && (
        <div className="mb-4">
          <div className="bg-yellow-100 border-2 border-yellow-400 p-3 rounded-none">
            <div className="flex items-start gap-2">
              <span className="text-yellow-600">💡</span>
              <p className="text-yellow-800 text-sm">
                <strong>Pista:</strong> {exercise.hint}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Botón de envío */}
      <div className="flex justify-center">
        <Button
          onClick={handleSubmit}
          disabled={disabled || submitted || !userAnswer.trim()}
          variant="primary"
        >
          {submitted ? 'Enviado' : 'Enviar Respuesta'}
        </Button>
      </div>
    </Card>
  );
};

export default TransformationExercise;