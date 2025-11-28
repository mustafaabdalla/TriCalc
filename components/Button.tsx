import React from 'react';
import { ButtonProps } from '../types';

export const Button: React.FC<ButtonProps> = ({ 
  label, 
  onClick, 
  variant = 'number', 
  className = '', 
  doubleWidth = false 
}) => {
  const baseStyles = "h-16 sm:h-20 rounded-2xl text-xl sm:text-2xl font-medium transition-all duration-200 active:scale-95 flex items-center justify-center select-none shadow-lg";
  
  const variants = {
    number: "bg-slate-700 text-white hover:bg-slate-600 active:bg-slate-600",
    operator: "bg-indigo-500 text-white hover:bg-indigo-400 active:bg-indigo-600 shadow-indigo-500/20",
    action: "bg-slate-500 text-slate-100 hover:bg-slate-400 active:bg-slate-500",
    equals: "bg-emerald-500 text-white hover:bg-emerald-400 active:bg-emerald-600 shadow-emerald-500/20",
  };

  const widthClass = doubleWidth ? "col-span-2 w-full" : "w-full";

  return (
    <button
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${widthClass} ${className}`}
      type="button"
      aria-label={typeof label === 'string' ? label : 'calculator button'}
    >
      {label}
    </button>
  );
};