/**
 * Componente Timer para el quiz con temporizador
 * Cuenta regresiva y alerta cuando queda poco tiempo
 */

import React, { useState, useEffect } from 'react';
import { TimerProps } from '../../lib/types';

const Timer: React.FC<TimerProps> = ({ minutes, onTimeUp }) => {
  const [timeLeft, setTimeLeft] = useState(minutes * 60); // Convertir a segundos
  const [isWarning, setIsWarning] = useState(false);
  const [isCritical, setIsCritical] = useState(false);
  
  useEffect(() => {
    if (timeLeft <= 0) {
      onTimeUp();
      return;
    }
    
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        const newTime = prev - 1;
        
        // Establecer estados de alerta
        const totalSeconds = minutes * 60;
        const warningThreshold = Math.max(60, totalSeconds * 0.2); // 20% del tiempo o 1 minuto
        const criticalThreshold = Math.max(30, totalSeconds * 0.1); // 10% del tiempo o 30 segundos
        
        setIsWarning(newTime <= warningThreshold && newTime > criticalThreshold);
        setIsCritical(newTime <= criticalThreshold);
        
        return newTime;
      });
    }, 1000);
    
    return () => clearInterval(timer);
  }, [timeLeft, minutes, onTimeUp]);
  
  // Formatear tiempo
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };
  
  // Clases CSS basadas en el estado
  const getTimerClasses = () => {
    const baseClasses = `
      inline-flex 
      items-center 
      justify-center 
      px-4 
      py-2 
      border-4 
      border-black 
      font-bold 
      text-xl 
      transition-all 
      duration-300
      rounded-none
      min-w-[100px]
    `;
    
    if (isCritical) {
      return `${baseClasses} 
        bg-red-500 
        text-white 
        animate-pulse 
        shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]
      `;
    }
    
    if (isWarning) {
      return `${baseClasses} 
        bg-yellow-400 
        text-black 
        shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]
      `;
    }
    
    return `${baseClasses} 
      bg-green-400 
      text-white 
      shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]
    `;
  };
  
  return (
    <div className="flex flex-col items-center gap-2">
      {/* Icono del reloj */}
      <div className="text-2xl">
        ⏰
      </div>
      
      {/* Display del tiempo */}
      <div className={getTimerClasses()}>
        {formatTime(timeLeft)}
      </div>
      
      {/* Mensaje de estado */}
      <div className="text-sm font-medium text-center">
        {isCritical && (
          <span className="text-red-600 animate-pulse">
            ¡Tiempo casi agotado!
          </span>
        )}
        {isWarning && !isCritical && (
          <span className="text-yellow-600">
            Queda poco tiempo
          </span>
        )}
        {!isWarning && !isCritical && (
          <span className="text-gray-600">
            Tiempo restante
          </span>
        )}
      </div>
      
      {/* Barra de progreso visual */}
      <div className="w-32 h-2 bg-gray-200 border-2 border-black">
        <div 
          className={`
            h-full 
            transition-all 
            duration-1000 
            ${isCritical ? 'bg-red-500' : isWarning ? 'bg-yellow-400' : 'bg-green-400'}
          `}
          style={{ 
            width: `${(timeLeft / (minutes * 60)) * 100}%` 
          }}
        />
      </div>
    </div>
  );
};

export default Timer;