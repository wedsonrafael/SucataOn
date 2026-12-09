'use client';

import React from 'react';
import { MATERIAIS_FERROSOS, MATERIAIS_NAO_FERROSOS, ESTADOS_BRASIL } from '@/data/mock-data';
import { TipoAnuncio, PerfilUsuario } from '@/types';
import { Filter, RotateCcw } from 'lucide-react';

interface FilterSidebarProps {
  materialSelecionado: string;
  setMaterialSelecionado: (mat: string) => void;
  tipoSelecionado: string;
  setTipoSelecionado: (tipo: string) => void;
  perfilSelecionado: string;
  setPerfilSelecionado: (perfil: string) => void;
  estadoSelecionado: string;
  setEstadoSelecionado: (uf: string) => void;
  onLimparFiltros: () => void;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  materialSelecionado,
  setMaterialSelecionado,
  tipoSelecionado,
  setTipoSelecionado,
  perfilSelecionado,
  setPerfilSelecionado,
  estadoSelecionado,
  setEstadoSelecionado,
  onLimparFiltros,
}) => {
  const perfis: PerfilUsuario[] = ['Empresa', 'Pessoa Física', 'Cooperativa', 'Transportador'];

  const temFiltroAtivo = materialSelecionado || tipoSelecionado || perfilSelecionado || estadoSelecionado;

  return (
    <aside className="w-full lg:w-64 shrink-0 space-y-4">
      {/* Header */}
      <div className="bg-white rounded-xl border border-[#E8EFE9] p-4 flex items-center justify-between shadow-xs">
        <div className="flex items-center gap-2 text-sm font-bold text-gray-800">
          <Filter size={16} className="text-emerald-700" />
          <span>Filtros de Busca</span>
        </div>
        {temFiltroAtivo && (
          <button
            onClick={onLimparFiltros}
            className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 transition"
          >
            <RotateCcw size={12} />
            Limpar
          </button>
        )}
      </div>

      {/* Tipo de Operação */}
      <div className="bg-white rounded-xl border border-[#E8EFE9] p-4 shadow-xs">
        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2.5">
          Tipo de Negócio
        </p>
        <div className="space-y-1.5">
          {[
            { id: '', label: 'Todos os tipos' },
            { id: 'venda', label: 'Venda (Material disponível)' },
            { id: 'compra', label: 'Compra (Compradores procurando)' },
          ].map((item) => (
            <label
              key={item.id}
              className="flex items-center gap-2.5 text-xs text-gray-700 cursor-pointer hover:text-emerald-700 transition"
            >
              <input
                type="radio"
                name="tipo_operacao"
                checked={tipoSelecionado === item.id}
                onChange={() => setTipoSelecionado(item.id)}
                className="accent-emerald-700 w-3.5 h-3.5"
              />
              <span className={tipoSelecionado === item.id ? 'font-bold text-emerald-800' : ''}>
                {item.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Estado UF */}
      <div className="bg-white rounded-xl border border-[#E8EFE9] p-4 shadow-xs">
        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">
          Estado (UF)
        </p>
        <select
          value={estadoSelecionado}
          onChange={(e) => setEstadoSelecionado(e.target.value)}
          className="w-full text-xs py-2 px-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-emerald-600 focus:bg-white"
        >
          <option value="">Todo o Brasil</option>
          {ESTADOS_BRASIL.map((uf) => (
            <option key={uf} value={uf}>
              {uf}
            </option>
          ))}
        </select>
      </div>

      {/* Metais Ferrosos */}
      <div className="bg-white rounded-xl border border-[#E8EFE9] p-4 shadow-xs">
        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2.5">
          Metais Ferrosos
        </p>
        <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
          {MATERIAIS_FERROSOS.map((mat) => {
            const isChecked = materialSelecionado === mat;
            return (
              <label
                key={mat}
                className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer hover:text-emerald-700 transition"
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => setMaterialSelecionado(isChecked ? '' : mat)}
                  className="accent-emerald-700 w-3.5 h-3.5 rounded"
                />
                <span className={isChecked ? 'font-bold text-emerald-800' : ''}>
                  {mat}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Metais Não Ferrosos */}
      <div className="bg-white rounded-xl border border-[#E8EFE9] p-4 shadow-xs">
        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2.5">
          Metais Não Ferrosos
        </p>
        <div className="space-y-1.5 max-h-52 overflow-y-auto pr-1">
          {MATERIAIS_NAO_FERROSOS.map((mat) => {
            const isChecked = materialSelecionado === mat;
            return (
              <label
                key={mat}
                className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer hover:text-emerald-700 transition"
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => setMaterialSelecionado(isChecked ? '' : mat)}
                  className="accent-emerald-700 w-3.5 h-3.5 rounded"
                />
                <span className={isChecked ? 'font-bold text-emerald-800' : ''}>
                  {mat}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Perfil Anunciante */}
      <div className="bg-white rounded-xl border border-[#E8EFE9] p-4 shadow-xs">
        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2.5">
          Perfil do Anunciante
        </p>
        <div className="space-y-1.5">
          {perfis.map((perf) => {
            const isChecked = perfilSelecionado === perf;
            return (
              <label
                key={perf}
                className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer hover:text-emerald-700 transition"
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => setPerfilSelecionado(isChecked ? '' : perf)}
                  className="accent-emerald-700 w-3.5 h-3.5 rounded"
                />
                <span className={isChecked ? 'font-bold text-emerald-800' : ''}>
                  {perf}
                </span>
              </label>
            );
          })}
        </div>
      </div>
    </aside>
  );
};
