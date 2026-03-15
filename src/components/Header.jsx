import React from 'react';
import { PartyPopper } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white border-b border-slate-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-lg text-white">
            <PartyPopper className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-bold text-lg text-slate-800 leading-tight">Fiestas Tarragona</h1>
            <p className="text-xs text-slate-500">Panel de Control & Presupuestos</p>
          </div>
        </div>
      </div>
    </header>
  );
}