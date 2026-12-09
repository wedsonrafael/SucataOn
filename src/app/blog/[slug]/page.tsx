'use client';

import React, { use } from 'react';
import Link from 'next/link';
import { ARTIGOS_BLOG_INICIAIS } from '@/data/mock-data';
import { ArrowLeft, Clock, Calendar, User, Tag, Share2, ArrowRight } from 'lucide-react';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;

  const post = ARTIGOS_BLOG_INICIAIS.find((a) => a.slug === slug) || ARTIGOS_BLOG_INICIAIS[0];
  const postsRelacionados = ARTIGOS_BLOG_INICIAIS.filter((a) => a.id !== post.id).slice(0, 2);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Botão Voltar */}
      <div className="mb-6">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 hover:text-emerald-950 transition"
        >
          <ArrowLeft size={14} />
          <span>Voltar para o Blog</span>
        </Link>
      </div>

      {/* Artigo Header */}
      <header className="mb-8 pb-6 border-b border-gray-200">
        <div className="flex items-center gap-2 mb-3">
          <span className="bg-emerald-100 text-emerald-800 border border-emerald-200 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
            {post.categoria}
          </span>
          <span className="text-xs text-gray-400 flex items-center gap-1">
            <Clock size={12} /> {post.tempoLeitura} de leitura
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-900 leading-tight mb-4">
          {post.titulo}
        </h1>

        <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-6 font-medium">
          {post.resumo}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-gray-100 text-xs text-gray-500">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-emerald-800 text-white flex items-center justify-center font-bold">
              S
            </div>
            <div>
              <p className="font-bold text-gray-900">{post.autor}</p>
              <p className="text-[11px] text-gray-400">{post.data}</p>
            </div>
          </div>

          <button
            onClick={() => alert('Link copiado!')}
            className="px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 flex items-center gap-1.5 transition text-gray-700 font-semibold"
          >
            <Share2 size={13} />
            <span>Compartilhar Artigo</span>
          </button>
        </div>
      </header>

      {/* Conteúdo Formatado */}
      <article className="prose prose-emerald max-w-none text-gray-800 text-sm sm:text-base leading-relaxed space-y-6">
        {post.conteudo.map((bloco, idx) => {
          if (bloco.tipo === 'h2') {
            return (
              <h2 key={idx} className="text-xl sm:text-2xl font-bold text-gray-900 mt-8 mb-3">
                {bloco.texto}
              </h2>
            );
          }
          if (bloco.tipo === 'h3') {
            return (
              <h3 key={idx} className="text-lg font-bold text-gray-900 mt-6 mb-2">
                {bloco.texto}
              </h3>
            );
          }
          return (
            <p key={idx} className="text-gray-700 leading-relaxed">
              {bloco.texto}
            </p>
          );
        })}
      </article>

      {/* Tags */}
      <div className="flex items-center gap-2 mt-8 pt-6 border-t border-gray-200 flex-wrap">
        <span className="text-xs font-bold text-gray-400">Tags:</span>
        {post.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs px-2.5 py-1 rounded-md bg-gray-100 text-gray-600 font-medium"
          >
            #{tag}
          </span>
        ))}
      </div>

      {/* Inline CTA */}
      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 mt-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h4 className="text-base font-bold text-emerald-950">
            Deseja comprar ou vender com base nessas cotações?
          </h4>
          <p className="text-xs text-emerald-800 mt-1">
            Veja as ofertas reais publicadas por recicladores verificados em nossa plataforma.
          </p>
        </div>
        <Link
          href="/"
          className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs sm:text-sm rounded-xl transition whitespace-nowrap shadow-sm"
        >
          Ver Lotes Ativos
        </Link>
      </div>

      {/* Artigos Relacionados */}
      <div className="mt-14 pt-8 border-t border-gray-200">
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-6">
          Artigos Relacionados
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {postsRelacionados.map((rel) => (
            <Link
              key={rel.id}
              href={`/blog/${rel.slug}`}
              className="bg-white rounded-xl border border-[#E8EFE9] p-4 hover:border-emerald-500/40 transition group"
            >
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                {rel.categoria}
              </span>
              <h4 className="text-sm font-bold text-gray-900 group-hover:text-emerald-700 transition mt-2 mb-1">
                {rel.titulo}
              </h4>
              <p className="text-xs text-gray-400 line-clamp-2">
                {rel.resumo}
              </p>
            </Link>
          ))}
        </div>
      </div>

    </div>
  );
}
