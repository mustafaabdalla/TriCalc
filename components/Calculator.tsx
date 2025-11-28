import React, { useState, useCallback } from 'react';
import { Button } from './Button';
import { Display } from './Display';
import { CalculatorState, Operator } from '../types';
import { Delete, X, Minus, Plus, Equal } from 'lucide-react';

export const Calculator: React.FC = () => {
  const [state, setState] = useState<CalculatorState>({
    currentValue: '0',
    previousValue: null,
    operator: null,
    isNewEntry: false,
  });

  const handleNumber = useCallback((num: string) => {
    setState(prev => {
      // Prevent multiple decimals
      if (num === '.' && prev.currentValue.includes('.') && !prev.isNewEntry) {
        return prev;
      }

      // If we are starting a new entry (e.g. after pressing an operator)
      if (prev.isNewEntry) {
        return {
          ...prev,
          currentValue: num === '.' ? '0.' : num,
          isNewEntry: false,
        };
      }

      // Standard input appending
      const newValue = prev.currentValue === '0' && num !== '.' 
        ? num 
        : prev.currentValue + num;
        
      // Limit length to avoid overflow UI issues, though styling handles scroll
      if (newValue.length > 15) return prev;

      return {
        ...prev,
        currentValue: newValue,
      };
    });
  }, []);

  const calculate = (a: string, b: string, op: Operator): string => {
    const numA = parseFloat(a);
    const numB = parseFloat(b);
    let result = 0;

    switch (op) {
      case Operator.ADD:
        result = numA + numB;
        break;
      case Operator.SUBTRACT:
        result = numA - numB;
        break;
      case Operator.MULTIPLY:
        result = numA * numB;
        break;
    }

    // Fix floating point precision issues (e.g., 0.1 + 0.2)
    return parseFloat(result.toFixed(10)).toString();
  };

  const handleOperator = useCallback((op: Operator) => {
    setState(prev => {
      // If we already have an operator and the user hasn't typed a new number yet,
      // just switch the operator.
      if (prev.operator && prev.isNewEntry) {
        return { ...prev, operator: op };
      }

      // If we have a previous value and a pending operator, calculate first (chaining)
      if (prev.previousValue && prev.operator) {
        const result = calculate(prev.previousValue, prev.currentValue, prev.operator);
        return {
          currentValue: result,
          previousValue: result,
          operator: op,
          isNewEntry: true,
        };
      }

      // First operator press
      return {
        ...prev,
        previousValue: prev.currentValue,
        operator: op,
        isNewEntry: true,
      };
    });
  }, []);

  const handleEqual = useCallback(() => {
    setState(prev => {
      if (!prev.operator || !prev.previousValue) return prev;

      const result = calculate(prev.previousValue, prev.currentValue, prev.operator);

      return {
        currentValue: result,
        previousValue: null,
        operator: null,
        isNewEntry: true,
      };
    });
  }, []);

  const handleClear = useCallback(() => {
    setState({
      currentValue: '0',
      previousValue: null,
      operator: null,
      isNewEntry: false,
    });
  }, []);

  const handleDelete = useCallback(() => {
    setState(prev => {
      if (prev.isNewEntry) return prev;
      
      const newVal = prev.currentValue.length > 1 
        ? prev.currentValue.slice(0, -1) 
        : '0';
        
      return {
        ...prev,
        currentValue: newVal,
      };
    });
  }, []);

  return (
    <div className="w-full max-w-sm sm:max-w-md mx-auto">
      <div className="bg-slate-800 p-6 rounded-3xl shadow-2xl border border-slate-700">
        <Display 
          currentValue={state.currentValue} 
          previousValue={state.previousValue} 
          operator={state.operator} 
        />
        
        <div className="grid grid-cols-4 gap-3 sm:gap-4">
          {/* Row 1 */}
          <Button 
            label="AC" 
            onClick={handleClear} 
            variant="action" 
            doubleWidth
          />
          <Button 
            label={<Delete size={24} />} 
            onClick={handleDelete} 
            variant="action" 
          />
          <Button 
            label={<X size={24} />} 
            onClick={() => handleOperator(Operator.MULTIPLY)} 
            variant="operator" 
          />

          {/* Row 2 */}
          <Button label="7" onClick={() => handleNumber('7')} />
          <Button label="8" onClick={() => handleNumber('8')} />
          <Button label="9" onClick={() => handleNumber('9')} />
          <Button 
            label={<Minus size={24} />} 
            onClick={() => handleOperator(Operator.SUBTRACT)} 
            variant="operator" 
          />

          {/* Row 3 */}
          <Button label="4" onClick={() => handleNumber('4')} />
          <Button label="5" onClick={() => handleNumber('5')} />
          <Button label="6" onClick={() => handleNumber('6')} />
          <Button 
            label={<Plus size={24} />} 
            onClick={() => handleOperator(Operator.ADD)} 
            variant="operator" 
          />

          {/* Row 4 */}
          <Button label="1" onClick={() => handleNumber('1')} />
          <Button label="2" onClick={() => handleNumber('2')} />
          <Button label="3" onClick={() => handleNumber('3')} />
          <Button 
            label={<Equal size={24} />} 
            onClick={handleEqual} 
            variant="equals" 
            className="row-span-2 h-full"
          />

          {/* Row 5 */}
          <Button label="0" onClick={() => handleNumber('0')} doubleWidth />
          <Button label="." onClick={() => handleNumber('.')} />
        </div>
      </div>
    </div>
  );
};