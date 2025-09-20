/**
 * Componente para ejercicios de opción múltiple
 * El usuario debe seleccionar la respuesta correcta de varias opciones
 */

import React, { useState } from 'react';
import { MultipleChoiceExercise as MultipleChoiceExerciseType } from '../../lib/types';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

interface MultipleChoiceExerciseProps {
  exercise: MultipleChoiceExerciseType;
  onAnswer: (answer: string, isCorrect: boolean) => void;
  showHint?: boolean;
  onHintRequest?: () => void;
  disabled?: boolean;
}

const MultipleChoiceExercise: React.FC<MultipleChoiceExerciseProps> = ({
  exercise,
  onAnswer,
  showHint = false,
  disabled = false
}) => {
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!selectedOption || submitted) return;
    
    const selectedIndex = exercise.options.indexOf(selectedOption);
    const isCorrect = selectedIndex === exercise.answer;
    setSubmitted(true);
    onAnswer(selectedOption, isCorrect);
  };

  const handleOptionSelect = (option: string) => {
    if (submitted || disabled) return;
    setSelectedOption(option);
  };

  return (
    <Card className="p-6">
      {/* Instrucciones */}
      <div className="mb-6">
        <h3 className="font-bold text-lg mb-2">Selecciona la respuesta correcta</h3>
        <p className="text-gray-700 mb-4">
          Elige la opción que complete correctamente la oración.
        </p>
      </div>

      {/* Pregunta */}
      <div className="mb-6">
        <div className="bg-blue-50 border-2 border-blue-300 p-4 rounded-none">
          <p className="font-medium text-blue-900 text-lg">
            {exercise.question}
          </p>
        </div>
      </div>

      {/* Opciones */}
      <div className="mb-6 space-y-3">
        {exercise.options?.map((option, index) => {
          const isSelected = selectedOption === option;
          const optionLetter = String.fromCharCode(65 + index); // A, B, C, D...
          
          return (
            <button
              key={index}
              onClick={() => handleOptionSelect(option)}
              disabled={disabled || submitted}
              className={`
                w-full 
                p-4 
                border-4 
                border-black 
                text-left 
                font-medium 
                transition-all 
                duration-200
                flex 
                items-center 
                gap-3
                ${
                  isSelected
                    ? 'bg-yellow-300 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] translate-x-[-2px] translate-y-[-2px]'
                    : 'bg-white hover:bg-gray-50 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px]'
                }
                ${
                  disabled || submitted
                    ? 'cursor-not-allowed opacity-60'
                    : 'cursor-pointer'
                }
              `}
            >
              {/* Letra de la opción */}
              <div className={`
                w-8 
                h-8 
                border-2 
                border-black 
                flex 
                items-center 
                justify-center 
                font-bold
                ${
                  isSelected
                    ? 'bg-black text-white'
                    : 'bg-white text-black'
                }
              `}>
                {optionLetter}
              </div>
              
              {/* Texto de la opción */}
              <span className="flex-1">
                {option}
              </span>
              
              {/* Indicador de selección */}
              {isSelected && (
                <div className="text-xl">
                  ✓
                </div>
              )}
            </button>
          );
        })}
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
          disabled={disabled || submitted || !selectedOption}
          variant="primary"
        >
          {submitted ? 'Enviado' : 'Enviar Respuesta'}
        </Button>
      </div>
    </Card>
  );
};

export default MultipleChoiceExercise;