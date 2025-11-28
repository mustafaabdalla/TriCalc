import React from 'react';
import { Operator } from '../types';

interface DisplayProps {
  currentValue: string;
  previousValue: string | null;
  operator: Operator | null;
}

const getOperatorSymbol = (op: Operator): string => {
  switch (op) {
    case Operator.ADD: return '+';
    case Operator.SUBTRACT: return '−'; // Minus sign
    case Operator.MULTIPLY: return '×'; // Multiplication sign
    default: return '';
  }
};

export const Display: React.FC<DisplayProps> = ({ currentValue, previousValue, operator }) => {
  // Format numbers to have commas for thousands, etc., but respect decimal input
  const formatNumber = (num: string) => {
    if (num === '') return '';
    if (num === '-') return '-';
    if (num.endsWith('.')) {
      const parts = num.split('.');
      return Number(parts[0]).toLocaleString() + '.';
    }
    if (num.includes('.')) {
        const parts = num.split('.');
        return Number(parts[0]).toLocaleString() + '.' + parts[1];
    }
    if (Number.isNaN(Number(num))) return 'Error';
    return Number(num).toLocaleString();
  };

  return (
    <div className="w-full bg-slate-900 rounded-2xl p-6 mb-6 shadow-inner border border-slate-700/50 flex flex-col justify-end items-end h-32 sm:h-40">
      <div className="text-slate-400 text-sm sm:text-lg font-mono h-6 mb-1 opacity-80">
        {previousValue && operator ? `${formatNumber(previousValue)} ${getOperatorSymbol(operator)}` : ''}
      </div>
      <div className="text-white text-4xl sm:text-6xl font-mono font-medium tracking-tight overflow-x-auto whitespace-nowrap w-full text-right scrollbar-hide">
        {formatNumber(currentValue)}
      </div>
    </div>
  );
};