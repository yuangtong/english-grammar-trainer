/**
 * Componente ProgressBar con estilo neobrutalista
 * Muestra el progreso del usuario de manera visual
 */

import React from 'react';
import { ProgressBarProps } from '../../lib/types';

const ProgressBar: React.FC<ProgressBarProps> = ({ 
  value, 
  max, 
  className = '' 
}) => {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));
  
  return (
    <div className={`w-full ${className}`}>
      {/* Contenedor de la barra */}
      <div className="
        w-full 
        h-6 
        bg-gray-200 
        border-4 
        border-black 
        relative 
        overflow-hidden
        shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]
      ">
        {/* Barra de progreso */}
        <div 
          className="
            h-full 
            bg-gradient-to-r 
            from-green-400 
            to-blue-500 
            transition-all 
            duration-500 
            ease-out
            relative
          "
          style={{ width: `${percentage}%` }}
        >
          {/* Efecto de brillo */}
          <div className="
            absolute 
            inset-0 
            bg-gradient-to-r 
            from-transparent 
            via-white 
            to-transparent 
            opacity-30 
            animate-pulse
          " />
        </div>
        
        {/* Texto del porcentaje */}
        <div className="
          absolute 
          inset-0 
          flex 
          items-center 
          justify-center 
          text-black 
          font-bold 
          text-sm
          mix-blend-difference
        ">
          {Math.round(percentage)}%
        </div>
      </div>
      
      {/* Información adicional */}
      <div className="
        flex 
        justify-between 
        text-sm 
        text-gray-600 
        mt-2 
        font-medium
      ">
        <span>{value} completado</span>
        <span>{max} total</span>
      </div>
    </div>
  );
};

export default ProgressBar;