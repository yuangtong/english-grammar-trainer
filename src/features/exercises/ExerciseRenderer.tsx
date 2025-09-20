/**
 * Componente principal para renderizar diferentes tipos de ejercicios
 * Actúa como un router de componentes basado en el tipo de ejercicio
 */

import React from 'react';
import { 
  Exercise, 
  TransformationExercise as TransformationExerciseType,
  MultipleChoiceExercise as MultipleChoiceExerciseType,
  FillBlankExercise as FillBlankExerciseType,
  KWTExercise as KWTExerciseType,
  MatchExercise as MatchExerciseType,
  OrderExercise as OrderExerciseType
} from '../../lib/types';
import TransformationExercise from './TransformationExercise';
import MultipleChoiceExercise from './MultipleChoiceExercise';
import FillBlankExercise from './FillBlankExercise';
import KWTExercise from './KWTExercise';
import MatchExercise from './MatchExercise';
import OrderExercise from './OrderExercise';

interface ExerciseRendererProps {
  exercise: Exercise;
  onAnswer: (answer: string | string[], isCorrect: boolean) => void;
  showHint?: boolean;
  onHintRequest?: () => void;
  disabled?: boolean;
}

const ExerciseRenderer: React.FC<ExerciseRendererProps> = ({
  exercise,
  onAnswer,
  showHint = false,
  onHintRequest,
  disabled = false
}) => {
  // Renderizar el componente apropiado basado en el tipo de ejercicio
  const renderExercise = () => {
    const commonProps = {
      exercise,
      onAnswer,
      showHint,
      onHintRequest,
      disabled
    };

    switch (exercise.type) {
      case 'transformation':
        return <TransformationExercise {...commonProps} exercise={exercise as TransformationExerciseType} />;
      
      case 'multiple_choice':
        return <MultipleChoiceExercise {...commonProps} exercise={exercise as MultipleChoiceExerciseType} />;
      
      case 'fill_blank':
        return <FillBlankExercise {...commonProps as any} exercise={exercise as FillBlankExerciseType} />;
      
      case 'kwt':
        return <KWTExercise {...commonProps} exercise={exercise as KWTExerciseType} />;
      
      case 'match':
        return <MatchExercise {...commonProps as any} exercise={exercise as MatchExerciseType} />;
      
      case 'order':
        return <OrderExercise {...commonProps as any} exercise={exercise as OrderExerciseType} />;
      
      default:
        return (
          <div className="
            p-6 
            border-4 
            border-red-500 
            bg-red-100 
            text-center
          ">
            <h3 className="font-bold text-lg mb-2">Tipo de ejercicio no soportado</h3>
            <p className="text-sm">Tipo: {exercise.type}</p>
          </div>
        );
    }
  };

  return (
    <div className="w-full">
      {/* Header del ejercicio */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="
            px-3 
            py-1 
            bg-blue-200 
            border-2 
            border-black 
            text-sm 
            font-bold
            uppercase
          ">
            {exercise.type.replace('-', ' ')}
          </span>
          
          {/* Difficulty badge removed - not defined in Exercise type */}
        </div>
        
        {/* Botón de pista si está disponible */}
        {exercise.hint && onHintRequest && (
          <button
            onClick={onHintRequest}
            disabled={disabled || showHint}
            className={`
              px-3 
              py-1 
              border-2 
              border-black 
              text-sm 
              font-medium
              transition-all
              ${
                showHint 
                  ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                  : 'bg-yellow-300 hover:bg-yellow-200 cursor-pointer'
              }
            `}
          >
            💡 {showHint ? 'Pista mostrada' : 'Ver pista (-5 puntos)'}
          </button>
        )}
      </div>

      {/* Renderizar el ejercicio específico */}
      {renderExercise()}
    </div>
  );
};

export default ExerciseRenderer;