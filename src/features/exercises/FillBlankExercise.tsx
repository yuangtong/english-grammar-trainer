import React, { useState } from 'react';
import { FillBlankExercise as FillBlankExerciseType } from '../../lib/types';
import { validateFillBlank } from '../../lib/validators';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';

interface Props {
  exercise: FillBlankExerciseType;
  onAnswer: (answer: string[], isCorrect: boolean) => void;
  showHint?: boolean;
  onHintRequest?: () => void;
  disabled?: boolean;
}

export const FillBlankExercise: React.FC<Props> = ({ exercise, onAnswer, showHint, onHintRequest, disabled }) => {
  // Determinar el número de espacios en blanco
  const blankCount = (exercise.question.match(/___/g) || []).length;
  const [answers, setAnswers] = useState<string[]>(new Array(blankCount).fill(''));
  const [submitted, setSubmitted] = useState(false);

  const handleAnswerChange = (index: number, value: string) => {
    const newAnswers = [...answers];
    newAnswers[index] = value;
    setAnswers(newAnswers);
  };

  const handleSubmit = () => {
    if (submitted || answers.some(answer => !answer.trim())) return;
    
    // Validar usando la respuesta correcta del ejercicio
    const correctAnswer = exercise.answer;
    const alternatives = exercise.alternatives || [];
    
    // Crear array de posibles respuestas correctas para cada blank
    const allPossibleAnswers = [correctAnswer, ...alternatives];
    
    const isCorrect = answers.every((answer, index) => {
      // Para ejercicios con un solo blank, usar la respuesta principal
      if (blankCount === 1) {
        return allPossibleAnswers.some(possibleAnswer => {
          const result = validateFillBlank(answer, possibleAnswer);
          return result.isCorrect;
        });
      }
      
      // Para múltiples blanks, usar la respuesta principal (asumiendo que es un array o string)
      const expectedAnswer = Array.isArray(correctAnswer) ? correctAnswer[index] : correctAnswer;
      const result = validateFillBlank(answer, expectedAnswer);
      return result.isCorrect;
    });
    
    setSubmitted(true);
    onAnswer(answers, isCorrect);
  };

  const handleKeyPress = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'Enter') {
      if (index < answers.length - 1) {
        // Mover al siguiente input
        const nextInput = document.querySelector(`input[data-index="${index + 1}"]`) as HTMLInputElement;
        nextInput?.focus();
      } else if (answers.every(answer => answer.trim()) && !submitted) {
        // Si es el último input y todos están llenos, enviar
        handleSubmit();
      }
    }
  };

  // Dividir la pregunta en partes para insertar los inputs
  const questionParts = exercise.question.split('___');

  return (
    <Card className="p-6">
      <div className="space-y-6">
        {/* Pregunta con inputs integrados */}
        <div className="text-lg leading-relaxed">
          {questionParts.map((part, index) => (
            <React.Fragment key={index}>
              <span className="text-gray-800">{part}</span>
              {index < questionParts.length - 1 && (
                <input
                  type="text"
                  data-index={index}
                  value={answers[index] || ''}
                  onChange={(e) => handleAnswerChange(index, e.target.value)}
                  onKeyPress={(e) => handleKeyPress(e, index)}
                  disabled={submitted || disabled}
                  className={`
                    inline-block mx-2 px-3 py-1 min-w-[120px] text-center
                    border-b-2 bg-transparent font-medium
                    focus:outline-none focus:bg-blue-50
                    ${submitted 
                      ? 'border-gray-400 bg-gray-50 text-gray-600' 
                      : 'border-blue-400 focus:border-blue-600'
                    }
                  `}
                  placeholder="..."
                />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Botón de envío */}
        <div className="flex justify-center">
          <Button
            onClick={handleSubmit}
            disabled={submitted || disabled || answers.some(answer => !answer.trim())}
            variant="primary"
            className="px-8 py-3"
          >
            {submitted ? 'Enviado' : 'Completar'}
          </Button>
        </div>

        {/* Mostrar respuesta correcta si está enviado */}
        {submitted && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="text-sm font-medium text-green-800 mb-2">
              Respuesta correcta:
            </div>
            <div className="text-green-700 font-medium">
              {exercise.answer}
            </div>
            {exercise.alternatives && exercise.alternatives.length > 0 && (
              <>
                <div className="text-sm font-medium text-green-800 mt-3 mb-2">
                  Alternativas aceptadas:
                </div>
                <div className="space-y-1">
                  {exercise.alternatives.map((alt, index) => (
                    <div key={index} className="text-green-600 text-sm">
                      {alt}
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </Card>
  );
};

export default FillBlankExercise;