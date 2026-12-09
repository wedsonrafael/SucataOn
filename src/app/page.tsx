'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { ANUNCIOS_INICIAIS, TODOS_MATERIAIS, ESTADOS_BRASIL } from '@/data/mock-data';
import { ListingCard } from '@/components/listings/ListingCard';
import { FilterSidebar } from '@/components/listings/FilterSidebar';
import { Search, ArrowRight, ShieldCheck, Sparkles, TrendingUp } from 'lucide-react';

export default function HomePage() {
  const [busca, setBusca] = useState('');
  const [materialFiltro, setMaterialFiltro] = useState('');
  const [tipoFiltro, setTipoFiltro] = useState('');
  const [perfilFiltro, setPerfilFiltro] = useState('');
  const [estadoFiltro, setEstadoFiltro] = useState('');
  const [ordenacao, setOrdenacao] = useState<'recentes' | 'menor_preco' | 'maior_preco'>('recentes');

  const anunciosFiltrados = useMemo(() => {
    return ANUNCIOS_INICIAIS.filter((item) => {
      // Busca por texto
      if (busca) {
        const termo = busca.toLowerCase();
        const bateTitulo = item.titulo.toLowerCase().includes(termo);
        const bateMaterial = item.material.toLowerCase().includes(termo);
        const bateLocal = item.localizacao.toLowerCase().includes(termo);
        if (!bateTitulo && !bateMaterial && !bateLocal) return false;
      }
      // Material
      if (materialFiltro && item.material !== materialFiltro) return false;
      // Tipo (venda / compra)
      if (tipoFiltro && item.tipo !== tipoFiltro) return false;
      // Perfil
      if (perfilFiltro && item.perfilVendedor !== perfilFiltro) return false;
      // Estado
      if (estadoFiltro && item.estadoUf !== estadoFiltro) return false;

      return true;
    }).sort((a, b) => {
      const precoA = parseFloat(a.precoKg.replace(',', '.'));
      const precoB = parseFloat(b.precoKg.replace(',', '.'));
      if (ordenacao === 'menor_preco') return precoA - precoB;
      if (ordenacao === 'maior_preco') return precoB - precoA;
      return 0; // recentes padrão
    });
  }, [busca, materialFiltro, tipoFiltro, perfilFiltro, estadoFiltro, ordenacao]);

  const limparFiltros = () => {
    setBusca('');
    setMaterialFiltro('');
    setTipoFiltro('');
    setPerfilFiltro('');
    setEstadoFiltro('');
    setOrdenacao('recentes');
  };

  const chipsRapidos = ['Ferro', 'Cobre', 'Alumínio', 'Bronze', 'Baterias Automotivas', 'Aço Inox'];

  return (
    <div className="pb-16">
      
      {/* Hero Section */}
      <section className="relative bg-[#0C1C12] text-white py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Glow ambient effects */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-green-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-800/80 text-emerald-400 text-xs font-semibold mb-6">
            <Sparkles size={14} />
            <span>A plataforma nº 1 em compra e venda de sucata no Brasil</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight mb-4">
            Compre e venda sucata <br />
            <span className="text-emerald-400">com quem realmente entende</span>
          </h1>
          <p className="text-gray-300 text-sm sm:text-base max-w-2xl mx-auto mb-8 font-normal">
            Conectamos geradores de resíduos, indústrias, ferros-velhos e transportadores para transações seguras com cotações justas e sem intermediários desnecessários.
          </p>

          {/* Search Box */}
          <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/15 max-w-3xl mx-auto shadow-2xl">
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
              
              {/* Input Text */}
              <div className="sm:col-span-2 relative">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={busca}
                  onChange={(e) => setBusca(e.target.value)}
                  placeholder="O que procura? Ex: Cobre mel, Ferro fundido..."
                  className="w-full pl-10 pr-4 py-3 bg-[#132A1C] border border-emerald-900/60 rounded-xl text-white text-xs sm:text-sm placeholder-gray-400 focus:outline-none focus:border-emerald-400 transition"
                />
              </div>

              {/* Material Dropdown */}
              <div>
                <select
                  value={materialFiltro}
                  onChange={(e) => setMaterialFiltro(e.target.value)}
                  className="w-full py-3 px-3 bg-[#132A1C] border border-emerald-900/60 rounded-xl text-gray-200 text-xs sm:text-sm focus:outline-none focus:border-emerald-400 transition cursor-pointer"
                >
                  <option value="">Todos os Metais</option>
                  {TODOS_MATERIAIS.map((m) => (
                    <option key={m} value={m} className="bg-[#132A1C] text-white">
                      {m}
                    </option>
                  ))}
                </select>
              </div>

              {/* Estado Dropdown */}
              <div>
                <select
                  value={estadoFiltro}
                  onChange={(e) => setEstadoFiltro(e.target.value)}
                  className="w-full py-3 px-3 bg-[#132A1C] border border-emerald-900/60 rounded-xl text-gray-200 text-xs sm:text-sm focus:outline-none focus:border-emerald-400 transition cursor-pointer"
                >
                  <option value="">Todo Brasil (UF)</option>
                  {ESTADOS_BRASIL.map((uf) => (
                    <option key={uf} value={uf} className="bg-[#132A1C] text-white">
                      {uf}
                    </option>
                  ))}
                </select>
              </div>

            </div>
          </div>

          {/* Quick chips */}
          <div className="flex items-center justify-center gap-2 mt-5 flex-wrap">
            <span className="text-xs text-gray-400 mr-1">Mais buscados:</span>
            {chipsRapidos.map((tag) => (
              <button
                key={tag}
                onClick={() => setMaterialFiltro(materialFiltro === tag ? '' : tag)}
                className={`text-xs px-3 py-1 rounded-full border transition ${
                  materialFiltro === tag
                    ? 'bg-emerald-500 text-white border-emerald-400 font-bold'
                    : 'bg-white/5 text-gray-300 border-white/10 hover:border-emerald-500/60 hover:text-white'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

        </div>
      </section>

      {/* Main Content Area */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar */}
          <FilterSidebar
            materialSelecionado={materialFiltro}
            setMaterialSelecionado={setMaterialFiltro}
            tipoSelecionado={tipoFiltro}
            setTipoSelecionado={setTipoFiltro}
            perfilSelecionado={perfilFiltro}
            setPerfilSelecionado={setPerfilFiltro}
            estadoSelecionado={estadoFiltro}
            setEstadoSelecionado={setEstadoFiltro}
            onLimparFiltros={limparFiltros}
          />

          {/* Listings List */}
          <div className="flex-1 space-y-4">
            
            {/* Top Toolbar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-[#E8EFE9] shadow-xs">
              <div>
                <p className="text-sm font-semibold text-gray-800">
                  <span className="font-extrabold text-emerald-800 text-base">
                    {anunciosFiltrados.length}
                  </span>{' '}
                  anúncios encontrados
                </p>
                {materialFiltro && (
                  <p className="text-xs text-gray-500">
                    Filtrado por material: <strong className="text-gray-700">{materialFiltro}</strong>
                  </p>
                )}
              </div>

              {/* Order selector */}
              <div className="flex items-center gap-2 text-xs">
                <span className="text-gray-500 font-medium">Ordenar:</span>
                <select
                  value={ordenacao}
                  onChange={(e) => setOrdenacao(e.target.value as any)}
                  className="py-1.5 px-3 bg-gray-50 border border-gray-200 rounded-lg text-xs font-medium text-gray-700 focus:outline-none focus:border-emerald-600"
                >
                  <option value="recentes">Mais recentes</option>
                  <option value="menor_preco">Menor preço por kg</option>
                  <option value="maior_preco">Maior preço por kg</option>
                </select>
              </div>
            </div>

            {/* List */}
            {anunciosFiltrados.length > 0 ? (
              <div className="space-y-3">
                {anunciosFiltrados.map((anuncio) => (
                  <ListingCard key={anuncio.id} anuncio={anuncio} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-xl border border-[#E8EFE9] p-12 text-center">
                <p className="text-base font-bold text-gray-700 mb-2">
                  Nenhum anúncio encontrado com os filtros atuais
                </p>
                <p className="text-xs text-gray-500 mb-6 max-w-sm mx-auto">
                  Tente limpar os filtros de busca ou alterar o material/estado selecionado.
                </p>
                <button
                  onClick={limparFiltros}
                  className="px-4 py-2 bg-emerald-700 text-white rounded-lg text-xs font-bold hover:bg-emerald-800 transition"
                >
                  Limpar todos os filtros
                </button>
              </div>
            )}

            {/* In-feed CTA Box */}
            <div className="bg-gradient-to-r from-emerald-800 to-green-900 rounded-2xl p-6 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl mt-6">
              <div className="space-y-1 text-center sm:text-left">
                <div className="inline-flex items-center gap-1.5 text-emerald-300 text-xs font-bold uppercase tracking-wider">
                  <TrendingUp size={14} />
                  <span>Monetize suas sobras e resíduos</span>
                </div>
                <h3 className="text-lg font-bold">
                  Tem sucata para vender ou busca fornecedores confiáveis?
                </h3>
                <p className="text-xs text-gray-300 max-w-xl">
                  Anuncie gratuitamente e sem limites na maior plataforma do setor e receba propostas diretas no WhatsApp de compradores verificados em todo o Brasil.
                </p>
              </div>
              <Link
                href="/publicar"
                className="px-6 py-3 bg-emerald-400 hover:bg-emerald-300 text-emerald-950 font-extrabold text-xs sm:text-sm rounded-xl shadow-lg transition shrink-0 flex items-center gap-2"
              >
                <span>Publicar Anúncio Grátis</span>
                <ArrowRight size={16} />
              </Link>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
