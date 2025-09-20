/**
 * Componente para ejercicios de ordenar palabras
 * El usuario debe arrastrar y soltar palabras para formar una oración correcta
 */

import React, { useState } from 'react';
import { OrderExercise as OrderExerciseType } from '../../lib/types';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

interface OrderExerciseProps {
  exercise: OrderExerciseType;
  onAnswer: (answer: string, isCorrect: boolean) => void;
  showHint?: boolean;
  onHintRequest?: () => void;
  disabled?: boolean;
}

const OrderExercise: React.FC<OrderExerciseProps> = ({
  exercise,
  onAnswer,
  showHint = false,
  disabled = false
}) => {
  const wordsToOrder = exercise.wordsToOrder || [];
  const [orderedWords, setOrderedWords] = useState<string[]>([]);
  const [availableWords, setAvailableWords] = useState<string[]>([...wordsToOrder]);
  const [submitted, setSubmitted] = useState(false);

  const handleWordClick = (word: string, fromAvailable: boolean) => {
    if (submitted || disabled) return;

    if (fromAvailable) {
      // Mover de disponibles a ordenados
      setAvailableWords(prev => prev.filter(w => w !== word));
      setOrderedWords(prev => [...prev, word]);
    } else {
      // Mover de ordenados a disponibles
      setOrderedWords(prev => prev.filter(w => w !== word));
      setAvailableWords(prev => [...prev, word]);
    }
  };

  const handleReset = () => {
    if (submitted || disabled) return;
    
    setOrderedWords([]);
    setAvailableWords([...wordsToOrder]);
  };

  const handleSubmit = () => {
    if (submitted || orderedWords.length !== wordsToOrder.length) return;
    
    const userSentence = orderedWords.join(' ');
    const isCorrect = userSentence.toLowerCase().trim() === exercise.correctOrder.toLowerCase().trim();
    
    setSubmitted(true);
    onAnswer(userSentence, isCorrect);
  };

  const allWordsUsed = orderedWords.length === wordsToOrder.length;

  return (
    <Card className="p-6">
      {/* Instrucciones */}
      <div className="mb-6">
        <h3 className="font-bold text-lg mb-2">Ordena las palabras</h3>
        <p className="text-gray-700 mb-4">
          Haz clic en las palabras para formar una oración correcta. Puedes hacer clic en las palabras ordenadas para devolverlas.
        </p>
      </div>

      {/* Pregunta/contexto */}
      {exercise.question && (
        <div className="mb-4">
          <div className="bg-blue-50 border-2 border-blue-300 p-4 rounded-none">
            <p className="font-medium text-blue-900">
              {exercise.question}
            </p>
          </div>
        </div>
      )}

      {/* Área de construcción de la oración */}
      <div className="mb-6">
        <h4 className="font-bold mb-3 text-center">
          Tu oración:
        </h4>
        <div className="
          min-h-[80px] 
          p-4 
          border-4 
          border-black 
          bg-green-50
          flex 
          flex-wrap 
          gap-2 
          items-start
          justify-center
        ">
          {orderedWords.length === 0 ? (
            <div className="text-gray-500 italic text-center w-full mt-4">
              Haz clic en las palabras de abajo para construir tu oración
            </div>
          ) : (
            orderedWords.map((word, index) => (
              <button
                key={`${word}-${index}`}
                onClick={() => handleWordClick(word, false)}
                disabled={disabled || submitted}
                className="
                  px-3 
                  py-2 
                  bg-green-300 
                  border-2 
                  border-black 
                  font-medium
                  hover:bg-green-200 
                  transition-all 
                  duration-200
                  shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] 
                  hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] 
                  hover:translate-x-[-2px] 
                  hover:translate-y-[-2px]
                  disabled:opacity-60
                  disabled:cursor-not-allowed
                "
              >
                {word}
                <span className="ml-2 text-xs text-green-700">
                  {index + 1}
                </span>
              </button>
            ))
          )}
        </div>
        
        {/* Oración formada como texto */}
        {orderedWords.length > 0 && (
          <div className="mt-2 text-center">
            <div className="bg-white border-2 border-gray-300 p-3 rounded-none">
              <span className="font-medium text-lg">
                "{orderedWords.join(' ')}"
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Palabras disponibles */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-bold">
            Palabras disponibles:
          </h4>
          <button
            onClick={handleReset}
            disabled={disabled || submitted || orderedWords.length === 0}
            className="
              px-3 
              py-1 
              bg-red-200 
              border-2 
              border-black 
              text-sm 
              font-medium
              hover:bg-red-100 
              disabled:opacity-60
              disabled:cursor-not-allowed
            "
          >
            🔄 Reiniciar
          </button>
        </div>
        
        <div className="
          min-h-[60px] 
          p-4 
          border-4 
          border-black 
          bg-yellow-50
          flex 
          flex-wrap 
          gap-2 
          items-start
          justify-center
        ">
          {availableWords.length === 0 ? (
            <div className="text-gray-500 italic text-center w-full mt-2">
              Todas las palabras han sido usadas
            </div>
          ) : (
            availableWords.map((word, index) => (
              <button
                key={`${word}-available-${index}`}
                onClick={() => handleWordClick(word, true)}
                disabled={disabled || submitted}
                className="
                  px-3 
                  py-2 
                  bg-yellow-300 
                  border-2 
                  border-black 
                  font-medium
                  hover:bg-yellow-200 
                  transition-all 
                  duration-200
                  shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] 
                  hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] 
                  hover:translate-x-[-2px] 
                  hover:translate-y-[-2px]
                  disabled:opacity-60
                  disabled:cursor-not-allowed
                "
              >
                {word}
              </button>
            ))
          )}
        </div>
      </div>

      {/* Progreso */}
      <div className="mb-4">
        <div className="flex items-center justify-center gap-2">
          <span className="text-sm text-gray-600">
            Palabras usadas:
          </span>
          <div className="flex gap-1">
            {wordsToOrder.map((_, index) => (
              <div
                key={index}
                className={`
                  w-4 
                  h-4 
                  border-2 
                  border-black
                  ${
                    index < orderedWords.length
                      ? 'bg-green-400' 
                      : 'bg-gray-200'
                  }
                `}
              />
            ))}
          </div>
          <span className="text-sm font-medium">
            {orderedWords.length} / {wordsToOrder.length}
          </span>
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
          disabled={disabled || submitted || !allWordsUsed}
          variant="primary"
        >
          {submitted ? 'Enviado' : 'Enviar Respuesta'}
        </Button>
      </div>
    </Card>
  );
};

export default OrderExercise;