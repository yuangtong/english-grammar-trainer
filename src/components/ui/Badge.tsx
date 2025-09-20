/**
 * Componente Badge para mostrar insignias del usuario
 * Con animaciones y estilo neobrutalista
 */

import React from 'react';
import { BadgeProps } from '../../lib/types';

const Badge: React.FC<BadgeProps> = ({ badge, isNew = false }) => {
  const baseClasses = `
    relative
    inline-flex 
    flex-col 
    items-center 
    p-4 
    border-4 
    border-black 
    transition-all 
    duration-300
    rounded-none
    min-w-[120px]
  `;
  
  const earnedClasses = badge.earned 
    ? `
      bg-gradient-to-br 
      from-yellow-300 
      to-orange-400 
      shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] 
      hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] 
      hover:translate-x-[-2px] 
      hover:translate-y-[-2px]
      cursor-pointer
    `
    : `
      bg-gray-200 
      text-gray-500 
      shadow-[4px_4px_0px_0px_rgba(0,0,0,0.3)]
      opacity-60
    `;
  
  const newBadgeAnimation = isNew ? 'animate-bounce' : '';
  
  return (
    <div className={`${baseClasses} ${earnedClasses} ${newBadgeAnimation}`}>
      {/* Icono de la insignia */}
      <div className="text-3xl mb-2">
        {badge.icon}
      </div>
      
      {/* Nombre de la insignia */}
      <h3 className="
        font-bold 
        text-sm 
        text-center 
        leading-tight
        mb-1
      ">
        {badge.name}
      </h3>
      
      {/* Descripción */}
      <p className="
        text-xs 
        text-center 
        leading-tight
        opacity-80
      ">
        {badge.description}
      </p>
      
      {/* Fecha de obtención */}
      {badge.earned && badge.earnedAt && (
        <div className="
          text-xs 
          text-center 
          mt-2 
          opacity-70
          font-medium
        ">
          {new Date(badge.earnedAt).toLocaleDateString('es-ES', {
            day: '2-digit',
            month: '2-digit',
            year: '2-digit'
          })}
        </div>
      )}
      
      {/* Efecto de "nuevo" */}
      {isNew && badge.earned && (
        <div className="
          absolute 
          -top-2 
          -right-2 
          bg-red-500 
          text-white 
          text-xs 
          font-bold 
          px-2 
          py-1 
          border-2 
          border-black
          shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]
          animate-pulse
        ">
          ¡NUEVO!
        </div>
      )}
      
      {/* Efecto de brillo para insignias obtenidas */}
      {badge.earned && (
        <div className="
          absolute 
          inset-0 
          bg-gradient-to-r 
          from-transparent 
          via-white 
          to-transparent 
          opacity-20 
          animate-pulse
          pointer-events-none
        " />
      )}
    </div>
  );
};

export default Badge;