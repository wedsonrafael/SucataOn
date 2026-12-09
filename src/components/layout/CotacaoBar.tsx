'use client';

import React from 'react';
import { COTACOES_INICIAIS } from '@/data/mock-data';
import { TrendingUp, TrendingDown } from 'lucide-react';

export default function CotacaoBar() {
  return (
    <div className="bg-white border-b border-[#E8EFE9] h-11 px-4 sm:px-6 lg:px-8 flex items-center shadow-xs overflow-hidden">
      <div className="flex items-center gap-2 pr-4 border-r border-gray-200 shrink-0">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
        <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
          Cotações do Dia
        </span>
      </div>

      <div className="flex items-center gap-6 overflow-x-auto no-scrollbar pl-4 scroll-smooth py-1">
        {COTACOES_INICIAIS.map((item) => {
          const isUp = item.variacao >= 0;
          return (
            <div
              key={item.material}
              className="flex items-center gap-2 shrink-0 text-xs"
            >
              <span className="font-semibold text-gray-900">{item.material}</span>
              <span className="text-gray-500 font-medium">R$ {item.precoKg}/kg</span>
              <span
                className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-bold ${
                  isUp
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'bg-rose-50 text-rose-700'
                }`}
              >
                {isUp ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                {isUp ? `+${item.variacao}%` : `${item.variacao}%`}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
