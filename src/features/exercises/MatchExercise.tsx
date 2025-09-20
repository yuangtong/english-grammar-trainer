/**
 * Componente para ejercicios de emparejar elementos
 * El usuario debe conectar elementos de dos columnas
 */

import React, { useState } from 'react';
import { MatchExercise as MatchExerciseType } from '../../lib/types';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

interface MatchExerciseProps {
  exercise: MatchExerciseType;
  onAnswer: (answer: string[], isCorrect: boolean) => void;
  showHint?: boolean;
  onHintRequest?: () => void;
  disabled?: boolean;
}

const MatchExercise: React.FC<MatchExerciseProps> = ({
  exercise,
  onAnswer,
  showHint = false,
  disabled = false
}) => {
  const [matches, setMatches] = useState<{[key: string]: string}>({});
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const leftItems = exercise.leftItems || [];
  const rightItems = exercise.rightItems || [];

  const handleLeftClick = (item: string) => {
    if (submitted || disabled) return;
    
    if (selectedLeft === item) {
      setSelectedLeft(null);
    } else {
      setSelectedLeft(item);
    }
  };

  const handleRightClick = (item: string) => {
    if (submitted || disabled || !selectedLeft) return;
    
    const newMatches = { ...matches };
    
    // Remover cualquier match previo con este item derecho
    Object.keys(newMatches).forEach(key => {
      if (newMatches[key] === item) {
        delete newMatches[key];
      }
    });
    
    // Crear nuevo match
    newMatches[selectedLeft] = item;
    setMatches(newMatches);
    setSelectedLeft(null);
  };

  const handleRemoveMatch = (leftItem: string) => {
    if (submitted || disabled) return;
    
    const newMatches = { ...matches };
    delete newMatches[leftItem];
    setMatches(newMatches);
  };

  const handleSubmit = () => {
    if (submitted || Object.keys(matches).length !== leftItems.length) return;
    
    // Convertir matches a array de pares para validación
    const userAnswers = leftItems.map(leftItem => `${leftItem}:${matches[leftItem]}`);
    const correctAnswers = exercise.correctPairs || [];
    
    const isCorrect = userAnswers.every(answer => correctAnswers.includes(answer));
    setSubmitted(true);
    onAnswer(userAnswers, isCorrect);
  };

  const allMatched = Object.keys(matches).length === leftItems.length;
  const usedRightItems = Object.values(matches);

  return (
    <Card className="p-6">
      {/* Instrucciones */}
      <div className="mb-6">
        <h3 className="font-bold text-lg mb-2">Empareja los elementos</h3>
        <p className="text-gray-700 mb-4">
          Haz clic en un elemento de la columna izquierda y luego en su pareja de la columna derecha.
        </p>
      </div>

      {/* Área de emparejamiento */}
      <div className="mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Columna izquierda */}
          <div>
            <h4 className="font-bold mb-3 text-center bg-blue-200 border-2 border-black p-2">
              Columna A
            </h4>
            <div className="space-y-2">
              {leftItems.map((item, index) => {
                const isSelected = selectedLeft === item;
                const isMatched = matches[item];
                
                return (
                  <div
                    key={index}
                    onClick={() => handleLeftClick(item)}
                    className={`
                      p-3 
                      border-3 
                      border-black 
                      cursor-pointer 
                      transition-all 
                      duration-200
                      flex 
                      items-center 
                      justify-between
                      ${
                        isMatched
                          ? 'bg-green-200 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                          : isSelected
                          ? 'bg-yellow-300 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] translate-x-[-2px] translate-y-[-2px]'
                          : 'bg-white hover:bg-gray-50 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px]'
                      }
                      ${
                        disabled || submitted
                          ? 'cursor-not-allowed opacity-60'
                          : ''
                      }
                    `}
                  >
                    <span className="font-medium">{item}</span>
                    
                    {isMatched && (
                      <div className="flex items-center gap-2">
                        <span className="text-green-600 text-sm">→ {matches[item]}</span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRemoveMatch(item);
                          }}
                          className="text-red-500 hover:text-red-700 font-bold"
                        >
                          ✕
                        </button>
                      </div>
                    )}
                    
                    {isSelected && (
                      <span className="text-blue-600 font-bold">👆</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Columna derecha */}
          <div>
            <h4 className="font-bold mb-3 text-center bg-green-200 border-2 border-black p-2">
              Columna B
            </h4>
            <div className="space-y-2">
              {rightItems.map((item, index) => {
                const isUsed = usedRightItems.includes(item);
                const canSelect = selectedLeft && !isUsed;
                
                return (
                  <div
                    key={index}
                    onClick={() => handleRightClick(item)}
                    className={`
                      p-3 
                      border-3 
                      border-black 
                      transition-all 
                      duration-200
                      ${
                        isUsed
                          ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                          : canSelect
                          ? 'bg-yellow-100 hover:bg-yellow-200 cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px]'
                          : 'bg-white cursor-default shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'
                      }
                      ${
                        disabled || submitted
                          ? 'cursor-not-allowed opacity-60'
                          : ''
                      }
                    `}
                  >
                    <span className="font-medium">{item}</span>
                    {isUsed && (
                      <span className="float-right text-green-600">✓</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Progreso */}
      <div className="mb-4">
        <div className="flex items-center justify-center gap-2">
          <span className="text-sm text-gray-600">
            Emparejamientos completados:
          </span>
          <div className="flex gap-1">
            {leftItems.map((_, index) => (
              <div
                key={index}
                className={`
                  w-4 
                  h-4 
                  border-2 
                  border-black
                  ${
                    index < Object.keys(matches).length
                      ? 'bg-green-400' 
                      : 'bg-gray-200'
                  }
                `}
              />
            ))}
          </div>
          <span className="text-sm font-medium">
            {Object.keys(matches).length} / {leftItems.length}
          </span>
        </div>
      </div>

      {/* Instrucción de estado */}
      <div className="mb-4 text-center">
        {selectedLeft ? (
          <p className="text-blue-600 font-medium">
            Seleccionado: "{selectedLeft}" - Ahora haz clic en su pareja →
          </p>
        ) : (
          <p className="text-gray-600">
            Haz clic en un elemento de la Columna A para empezar
          </p>
        )}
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
          disabled={disabled || submitted || !allMatched}
          variant="primary"
        >
          {submitted ? 'Enviado' : 'Enviar Respuesta'}
        </Button>
      </div>
    </Card>
  );
};

export default MatchExercise;