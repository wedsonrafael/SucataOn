import React from 'react';
import { TipoAnuncio } from '@/types';

interface BadgeProps {
  tipo: TipoAnuncio;
}

export const Badge: React.FC<BadgeProps> = ({ tipo }) => {
  const isVenda = tipo === 'venda';
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide ${
        isVenda
          ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
          : 'bg-blue-100 text-blue-800 border border-blue-200'
      }`}
    >
      {isVenda ? 'Venda' : 'Compra'}
    </span>
  );
};
