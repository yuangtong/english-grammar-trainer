/**
 * Componente Card con estilo neobrutalista
 * Usado como contenedor base para diferentes secciones
 */

import React from 'react';
import { CardProps } from '../../lib/types';

const Card: React.FC<CardProps> = ({ 
  children, 
  className = '', 
  gradient = false, 
  colors = 'from-white to-gray-50' 
}) => {
  const baseClasses = `
    border-4 border-black 
    shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] 
    transition-all duration-200 
    hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] 
    hover:translate-x-[-4px] 
    hover:translate-y-[-4px]
    rounded-none
    p-6
  `;
  
  const backgroundClasses = gradient 
    ? `bg-gradient-to-br ${colors}`
    : 'bg-white';
  
  return (
    <div className={`${baseClasses} ${backgroundClasses} ${className}`}>
      {children}
    </div>
  );
};

export default Card;