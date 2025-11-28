import React from 'react';
import { Calculator } from './components/Calculator';

const App: React.FC = () => {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="flex flex-col items-center w-full">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">TriCalc</h1>
          <p className="text-slate-400 text-sm">Addition • Subtraction • Multiplication</p>
        </header>
        
        <main className="w-full">
          <Calculator />
        </main>
        
        <footer className="mt-12 text-slate-500 text-sm text-center">
          <p>© {new Date().getFullYear()} TriCalc. Simple & Efficient.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;