import React from 'react';

export enum Operator {
  ADD = 'ADD',
  SUBTRACT = 'SUBTRACT',
  MULTIPLY = 'MULTIPLY',
}

export type CalculatorState = {
  currentValue: string;
  previousValue: string | null;
  operator: Operator | null;
  isNewEntry: boolean; // True if the next number input should start a new value (after an operator is pressed)
};

export interface ButtonProps {
  label: string | React.ReactNode;
  onClick: () => void;
  variant?: 'number' | 'operator' | 'action' | 'equals';
  className?: string;
  doubleWidth?: boolean;
}