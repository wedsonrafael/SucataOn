'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ARTIGOS_BLOG_INICIAIS } from '@/data/mock-data';
import { CategoriaBlog } from '@/types';
import { BookOpen, Clock, Calendar, ArrowRight, Sparkles, TrendingUp } from 'lucide-react';

export default function BlogHubPage() {
  const [categoriaAtiva, setCategoriaAtiva] = useState<string>('');

  const categorias: CategoriaBlog[] = ['Cotação', 'Educação', 'Guias', 'Materiais', 'Gestão'];

  const artigosFiltrados = categoriaAtiva
    ? ARTIGOS_BLOG_INICIAIS.filter((a) => a.categoria === categoriaAtiva)
    : ARTIGOS_BLOG_INICIAIS;

  const artigoDestaque = ARTIGOS_BLOG_INICIAIS.find((a) => a.destaque) || ARTIGOS_BLOG_INICIAIS[0];
  const outrosArtigos = artigosFiltrados.filter((a) => categoriaAtiva ? true : a.id !== artigoDestaque.id);

  const getBadgeCategoria = (cat: CategoriaBlog) => {
    switch (cat) {
      case 'Cotação': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Educação': return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'Guias': return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'Materiais': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Gestão': return 'bg-rose-100 text-rose-800 border-rose-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="pb-16">
      
      {/* Blog Hero */}
      <section className="bg-[#0C1C12] text-white py-14 px-4 sm:px-6 lg:px-8 border-b border-[#183620]">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950 border border-emerald-800/80 text-emerald-400 text-xs font-semibold mb-4">
            <BookOpen size={14} />
            <span>Inteligência de Mercado & Cotações</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
            Blog do Setor de Sucatas e Metais
          </h1>
          <p className="text-xs sm:text-sm text-gray-300 max-w-xl mx-auto">
            Acompanhe análises diárias de cotações, guias de triagem de metais, regulamentação ambiental e estratégias para maximizar a receita de sobras industriais.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* Categorias Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6">
          <button
            onClick={() => setCategoriaAtiva('')}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition whitespace-nowrap ${
              !categoriaAtiva
                ? 'bg-emerald-700 text-white shadow-xs'
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            Todos os Artigos
          </button>
          {categorias.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoriaAtiva(categoriaAtiva === cat ? '' : cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition whitespace-nowrap ${
                categoriaAtiva === cat
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Artigo em Destaque (quando não houver filtro específico) */}
        {!categoriaAtiva && artigoDestaque && (
          <div className="bg-white rounded-2xl border border-[#E8EFE9] overflow-hidden shadow-xs hover:border-emerald-500/40 transition mb-10 group">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 bg-gradient-to-br from-[#0C1C12] to-emerald-950 p-8 flex flex-col justify-between text-white relative min-h-[220px]">
                <div className="flex items-center gap-2">
                  <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-bold px-2.5 py-0.5 rounded border border-emerald-400/30 uppercase">
                    Artigo em Destaque
                  </span>
                </div>
                <div>
                  <TrendingUp size={36} className="text-emerald-400 mb-2 opacity-80" />
                  <p className="text-xs text-gray-300">Análise de Tendências de Commodities</p>
                </div>
              </div>
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${getBadgeCategoria(artigoDestaque.categoria)}`}>
                      {artigoDestaque.categoria}
                    </span>
                    <span className="text-xs text-gray-400 flex items-center gap-1">
                      <Clock size={12} /> {artigoDestaque.tempoLeitura}
                    </span>
                  </div>
                  <Link href={`/blog/${artigoDestaque.slug}`}>
                    <h2 className="text-xl sm:text-2xl font-black text-gray-900 group-hover:text-emerald-700 transition leading-snug mb-3">
                      {artigoDestaque.titulo}
                    </h2>
                  </Link>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-6">
                    {artigoDestaque.resumo}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-gray-100 text-xs">
                  <span className="text-gray-400">{artigoDestaque.autor} • {artigoDestaque.data}</span>
                  <Link
                    href={`/blog/${artigoDestaque.slug}`}
                    className="font-bold text-emerald-700 group-hover:text-emerald-800 flex items-center gap-1"
                  >
                    Ler artigo completo <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Grid de Artigos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {outrosArtigos.map((artigo) => (
            <div
              key={artigo.id}
              className="bg-white rounded-2xl border border-[#E8EFE9] p-5 shadow-xs hover:border-emerald-500/40 transition flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${getBadgeCategoria(artigo.categoria)}`}>
                    {artigo.categoria}
                  </span>
                  <span className="text-[11px] text-gray-400 flex items-center gap-1">
                    <Clock size={11} /> {artigo.tempoLeitura}
                  </span>
                </div>
                <Link href={`/blog/${artigo.slug}`}>
                  <h3 className="text-sm sm:text-base font-bold text-gray-900 group-hover:text-emerald-700 transition leading-snug mb-2">
                    {artigo.titulo}
                  </h3>
                </Link>
                <p className="text-xs text-gray-500 leading-relaxed mb-4 line-clamp-3">
                  {artigo.resumo}
                </p>
              </div>

              <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-[11px]">
                <span className="text-gray-400">{artigo.data}</span>
                <Link
                  href={`/blog/${artigo.slug}`}
                  className="font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1"
                >
                  Acessar <ArrowRight size={12} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Banner no Blog */}
        <div className="bg-gradient-to-r from-[#0C1C12] to-emerald-950 rounded-2xl p-8 text-white flex flex-col sm:flex-row items-center justify-between gap-6 mt-16 shadow-xl">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-xl font-bold">
              Quer anunciar suas cargas ou publicar artigos no SucataOn?
            </h3>
            <p className="text-xs text-gray-300 max-w-xl">
              Empresas, cooperativas e recicladores cadastrados têm acesso gratuito e sem limites para publicar lotes, cotações e estudos de caso em todo o Brasil.
            </p>
          </div>
          <Link
            href="/cadastro"
            className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-black text-xs sm:text-sm rounded-xl shadow-md transition shrink-0"
          >
            Cadastrar Minha Empresa
          </Link>
        </div>

      </div>

    </div>
  );
}
