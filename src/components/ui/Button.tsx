/**
 * Componente Button con estilo neobrutalista
 * Soporta diferentes variantes y estados
 */

import React from 'react';
import { ButtonProps } from '../../lib/types';

const Button: React.FC<ButtonProps> = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  disabled = false, 
  className = '',
  icon: Icon
}) => {
  const baseClasses = `
    border-4 border-black 
    font-bold 
    px-6 py-3 
    transition-all duration-200 
    rounded-none
    flex items-center justify-center gap-2
    text-lg
    cursor-pointer
    select-none
  `;
  
  const variantClasses = {
    primary: `
      bg-yellow-400 
      hover:bg-yellow-300 
      shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] 
      hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] 
      hover:translate-x-[-2px] 
      hover:translate-y-[-2px]
      active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] 
      active:translate-x-[2px] 
      active:translate-y-[2px]
    `,
    secondary: `
      bg-blue-400 
      hover:bg-blue-300 
      text-white
      shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] 
      hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] 
      hover:translate-x-[-2px] 
      hover:translate-y-[-2px]
      active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] 
      active:translate-x-[2px] 
      active:translate-y-[2px]
    `,
    success: `
      bg-green-400 
      hover:bg-green-300 
      text-white
      shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] 
      hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] 
      hover:translate-x-[-2px] 
      hover:translate-y-[-2px]
      active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] 
      active:translate-x-[2px] 
      active:translate-y-[2px]
    `,
    danger: `
      bg-red-400 
      hover:bg-red-300 
      text-white
      shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] 
      hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] 
      hover:translate-x-[-2px] 
      hover:translate-y-[-2px]
      active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] 
      active:translate-x-[2px] 
      active:translate-y-[2px]
    `
  };
  
  const disabledClasses = `
    bg-gray-300 
    text-gray-500 
    cursor-not-allowed 
    shadow-[4px_4px_0px_0px_rgba(0,0,0,0.3)]
    hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,0.3)]
    hover:translate-x-0 
    hover:translate-y-0
  `;
  
  const finalClasses = disabled 
    ? `${baseClasses} ${disabledClasses}` 
    : `${baseClasses} ${variantClasses[variant]}`;
  
  return (
    <button 
      className={`${finalClasses} ${className}`}
      onClick={() => {
        if (disabled || !onClick) return;
        onClick();
      }}
      disabled={disabled}
    >
      {Icon && <Icon className="w-5 h-5" />}
      {children}
    </button>
  );
};

export default Button;