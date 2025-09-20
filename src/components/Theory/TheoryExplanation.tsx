import React from 'react';
import Card from '../ui/Card';
import { Theory } from '../../lib/types';

interface TheoryExplanationProps {
  theory: Theory;
}

export const TheoryExplanation: React.FC<TheoryExplanationProps> = ({ theory }) => {
  return (
    <div className="space-y-6">
      {/* Explicación principal */}
      {theory.explanation && (
        <Card className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-500">
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">💡</span>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">¿Qué es esto?</h3>
              <p className="text-gray-700 leading-relaxed">{theory.explanation}</p>
            </div>
          </div>
        </Card>
      )}

      {/* Puntos clave */}
      {theory.keyPoints && theory.keyPoints.length > 0 && (
        <Card className="p-6 bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-500">
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">🎯</span>
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Puntos Clave</h3>
              <ul className="space-y-2">
                {theory.keyPoints.map((point, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <span className="flex-shrink-0 w-2 h-2 bg-green-500 rounded-full mt-2"></span>
                    <span className="text-gray-700">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Card>
      )}

      {/* Consejos */}
      {theory.tips && theory.tips.length > 0 && (
        <Card className="p-6 bg-gradient-to-r from-yellow-50 to-amber-50 border-l-4 border-yellow-500">
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">💡</span>
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Consejos Útiles</h3>
              <ul className="space-y-2">
                {theory.tips.map((tip, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <span className="flex-shrink-0 w-2 h-2 bg-yellow-500 rounded-full mt-2"></span>
                    <span className="text-gray-700">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Card>
      )}

      {/* Errores comunes */}
      {theory.commonMistakes && theory.commonMistakes.length > 0 && (
        <Card className="p-6 bg-gradient-to-r from-red-50 to-pink-50 border-l-4 border-red-500">
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">⚠️</span>
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Errores Comunes</h3>
              <ul className="space-y-2">
                {theory.commonMistakes.map((mistake, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <span className="flex-shrink-0 w-2 h-2 bg-red-500 rounded-full mt-2"></span>
                    <span className="text-gray-700">{mistake}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};