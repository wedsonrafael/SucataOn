'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { TODOS_MATERIAIS, ESTADOS_BRASIL } from '@/data/mock-data';
import { TipoAnuncio, EstadoMaterial } from '@/types';
import { 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  Upload, 
  Trash2, 
  Sparkles,
  DollarSign,
  Package
} from 'lucide-react';

export default function PublicarPage() {
  const [passo, setPasso] = useState<number>(1);
  const [tipo, setTipo] = useState<TipoAnuncio>('venda');
  const [material, setMaterial] = useState<string>('');
  const [titulo, setTitulo] = useState<string>('');
  const [volume, setVolume] = useState<string>('');
  const [precoKg, setPrecoKg] = useState<string>('');
  const [estadoMaterial, setEstadoMaterial] = useState<EstadoMaterial>('Usado');
  const [descricao, setDescricao] = useState<string>('');
  const [uf, setUf] = useState<string>('SP');
  const [cidade, setCidade] = useState<string>('');
  const [fotosPreview, setFotosPreview] = useState<string[]>([]);
  const [publicadoSucesso, setPublicadoSucesso] = useState<boolean>(false);

  // Manipulador de upload de imagens (converte para Base64/Preview imediato)
  const handleUploadFoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      const newPreviews = filesArray.map((file) => URL.createObjectURL(file));
      setFotosPreview((prev) => [...prev, ...newPreviews]);
    }
  };

  const removerFoto = (index: number) => {
    setFotosPreview((prev) => prev.filter((_, i) => i !== index));
  };

  const titulosPassos = [
    { num: 1, label: 'Tipo & Material' },
    { num: 2, label: 'Detalhes & Preço' },
    { num: 3, label: 'Fotos & Local' },
    { num: 4, label: 'Revisão Final' },
  ];

  if (publicadoSucesso) {
    return (
      <div className="max-w-md mx-auto my-16 px-4 text-center">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-4 shadow-md">
          <CheckCircle2 size={32} />
        </div>
        <h2 className="text-2xl font-black text-gray-900 mb-2">
          Anúncio Publicado com Sucesso!
        </h2>
        <p className="text-xs sm:text-sm text-gray-600 mb-8 leading-relaxed">
          Seu lote já está visível para milhares de compradores e recicladores cadastrados. Fique atento às mensagens no seu painel.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/painel"
            className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md transition"
          >
            Acessar Meu Painel
          </Link>
          <Link
            href="/"
            className="px-5 py-2.5 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-bold text-xs sm:text-sm rounded-xl transition"
          >
            Ver Anúncios no Ar
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
          Publicar Novo Anúncio
        </h1>
        <p className="text-xs sm:text-sm text-gray-500 mt-1">
          Anuncie seus materiais para compradores verificados em todo o território nacional.
        </p>
      </div>

      {/* Stepper Progress */}
      <div className="flex items-center justify-between mb-8 relative">
        <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-200 -translate-y-1/2 z-0" />
        {titulosPassos.map((st) => {
          const isAtivo = st.num === passo;
          const isCompleto = st.num < passo;
          return (
            <div key={st.num} className="relative z-10 flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition shadow-xs ${
                  isCompleto
                    ? 'bg-emerald-600 text-white'
                    : isAtivo
                    ? 'bg-emerald-800 text-white ring-4 ring-emerald-100'
                    : 'bg-white text-gray-400 border border-gray-300'
                }`}
              >
                {isCompleto ? '✓' : st.num}
              </div>
              <span
                className={`text-[10px] mt-1.5 font-semibold text-center hidden sm:block ${
                  isAtivo ? 'text-emerald-800' : 'text-gray-400'
                }`}
              >
                {st.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Formulário dos Passos */}
      <div className="bg-white rounded-2xl border border-[#E8EFE9] p-6 sm:p-8 shadow-sm">
        
        {/* PASSO 1: Tipo e Material */}
        {passo === 1 && (
          <div className="space-y-6">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                Qual é o objetivo deste anúncio?
              </label>
              <div className="grid grid-cols-2 gap-3">
                <div
                  onClick={() => setTipo('venda')}
                  className={`p-4 rounded-xl border-2 cursor-pointer text-center transition ${
                    tipo === 'venda'
                      ? 'border-emerald-600 bg-emerald-50/60'
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                  }`}
                >
                  <Package className={`mx-auto mb-1 ${tipo === 'venda' ? 'text-emerald-700' : 'text-gray-400'}`} size={22} />
                  <p className="text-xs sm:text-sm font-bold text-gray-900">Tenho para Vender</p>
                  <p className="text-[11px] text-gray-500 mt-0.5">Disponibilizar material ou resíduo</p>
                </div>
                <div
                  onClick={() => setTipo('compra')}
                  className={`p-4 rounded-xl border-2 cursor-pointer text-center transition ${
                    tipo === 'compra'
                      ? 'border-emerald-600 bg-emerald-50/60'
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                  }`}
                >
                  <DollarSign className={`mx-auto mb-1 ${tipo === 'compra' ? 'text-emerald-700' : 'text-gray-400'}`} size={22} />
                  <p className="text-xs sm:text-sm font-bold text-gray-900">Quero Comprar</p>
                  <p className="text-[11px] text-gray-500 mt-0.5">Procurando lotes para aquisição</p>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                Selecione o Material Principal
              </label>
              <select
                value={material}
                onChange={(e) => setMaterial(e.target.value)}
                className="w-full py-2.5 px-3 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-emerald-600 focus:bg-white transition"
              >
                <option value="">Selecione o material metálico...</option>
                {TODOS_MATERIAIS.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {/* PASSO 2: Detalhes e Preço */}
        {passo === 2 && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Título do Anúncio
              </label>
              <input
                type="text"
                value={titulo}
                onChange={(e) => setTitulo(e.target.value)}
                placeholder="Ex: Sucata de ferro fundido limpo para fundição"
                className="w-full py-2.5 px-3 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-emerald-600 focus:bg-white transition"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                  Volume Estimado (kg)
                </label>
                <input
                  type="text"
                  value={volume}
                  onChange={(e) => setVolume(e.target.value)}
                  placeholder="Ex: 2.500"
                  className="w-full py-2.5 px-3 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-emerald-600 focus:bg-white transition"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                  Preço Pretendido por kg (R$)
                </label>
                <input
                  type="text"
                  value={precoKg}
                  onChange={(e) => setPrecoKg(e.target.value)}
                  placeholder="Ex: 0,45"
                  className="w-full py-2.5 px-3 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-emerald-600 focus:bg-white transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Estado do Material
              </label>
              <div className="flex gap-2">
                {(['Novo', 'Usado', 'Qualquer'] as EstadoMaterial[]).map((est) => (
                  <button
                    key={est}
                    type="button"
                    onClick={() => setEstadoMaterial(est)}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold border transition ${
                      estadoMaterial === est
                        ? 'bg-emerald-50 border-emerald-600 text-emerald-800'
                        : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {est}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Descrição e Condições de Retirada
              </label>
              <textarea
                rows={3}
                value={descricao}
                onChange={(e) => setDescricao(e.target.value)}
                placeholder="Informe se o lote está separado, se há balança no local, se precisa de caçamba ou se emite nota fiscal..."
                className="w-full py-2.5 px-3 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-emerald-600 focus:bg-white transition resize-none"
              />
            </div>
          </div>
        )}

        {/* PASSO 3: Fotos e Localização */}
        {passo === 3 && (
          <div className="space-y-6">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                Fotos do Lote
              </label>
              <label className="border-2 border-dashed border-emerald-300 hover:border-emerald-500 bg-emerald-50/40 rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer transition">
                <Upload size={28} className="text-emerald-700 mb-2" />
                <span className="text-xs font-bold text-gray-800">
                  Clique ou arraste fotos da sucata aqui
                </span>
                <span className="text-[11px] text-gray-500 mt-1">
                  Formatos JPG, PNG ou WebP até 15MB
                </span>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleUploadFoto}
                  className="hidden"
                />
              </label>

              {/* Previews de Fotos */}
              {fotosPreview.length > 0 && (
                <div className="flex gap-3 mt-3 overflow-x-auto pb-2">
                  {fotosPreview.map((src, i) => (
                    <div key={i} className="relative w-20 h-20 rounded-xl overflow-hidden border border-gray-200 shrink-0 group">
                      <img src={src} alt="Preview" className="w-full h-full object-cover" />
                      <button
                        onClick={() => removerFoto(i)}
                        className="absolute top-1 right-1 bg-rose-600 text-white p-1 rounded-full opacity-90 hover:opacity-100"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                Localização do Material
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-gray-500 mb-1">Estado (UF)</label>
                  <select
                    value={uf}
                    onChange={(e) => setUf(e.target.value)}
                    className="w-full py-2.5 px-3 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-emerald-600"
                  >
                    {ESTADOS_BRASIL.map((estado) => (
                      <option key={estado} value={estado}>
                        {estado}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] text-gray-500 mb-1">Cidade</label>
                  <input
                    type="text"
                    value={cidade}
                    onChange={(e) => setCidade(e.target.value)}
                    placeholder="Ex: São Paulo, Campinas..."
                    className="w-full py-2.5 px-3 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-emerald-600"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PASSO 4: Revisão Final & Publicação Gratuita */}
        {passo === 4 && (
          <div className="space-y-6">
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-start gap-3">
              <Sparkles size={18} className="text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs sm:text-sm font-extrabold text-emerald-950">
                  Publicação 100% Gratuita e Sem Limites
                </p>
                <p className="text-[11px] text-emerald-800 mt-0.5 leading-relaxed">
                  No SucataOn você pode publicar quantos anúncios quiser, sem mensalidade e sem limite de contatos no WhatsApp.
                </p>
              </div>
            </div>

            {/* Resumo de Revisão */}
            <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
              <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-3">
                Resumo do Anúncio
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div><span className="text-gray-400">Tipo:</span> <strong className="text-gray-800">{tipo === 'venda' ? 'Venda' : 'Compra'}</strong></div>
                <div><span className="text-gray-400">Material:</span> <strong className="text-gray-800">{material || 'Não informado'}</strong></div>
                <div className="sm:col-span-2"><span className="text-gray-400">Título:</span> <strong className="text-gray-800">{titulo || 'Não informado'}</strong></div>
                <div><span className="text-gray-400">Volume:</span> <strong className="text-gray-800">{volume ? `${volume} kg` : 'A combinar'}</strong></div>
                <div><span className="text-gray-400">Preço:</span> <strong className="text-emerald-800 font-bold">{precoKg ? `R$ ${precoKg}/kg` : 'Sob consulta'}</strong></div>
                <div><span className="text-gray-400">Estado:</span> <strong className="text-gray-800">{estadoMaterial}</strong></div>
                <div><span className="text-gray-400">Fotos anexadas:</span> <strong className="text-gray-800">{fotosPreview.length}</strong></div>
                <div className="sm:col-span-2"><span className="text-gray-400">Localização:</span> <strong className="text-gray-800">{cidade ? `${cidade}, ${uf}` : uf}</strong></div>
              </div>
            </div>
          </div>
        )}

        {/* Botões de Navegação */}
        <div className="flex items-center justify-between mt-8 pt-4 border-t border-gray-100">
          {passo > 1 ? (
            <button
              type="button"
              onClick={() => setPasso(passo - 1)}
              className="px-4 py-2 text-xs font-bold text-gray-600 hover:text-gray-900 flex items-center gap-1.5 transition"
            >
              <ArrowLeft size={14} />
              Voltar
            </button>
          ) : (
            <div />
          )}

          {passo < 4 ? (
            <button
              type="button"
              onClick={() => {
                if (passo === 1 && !material) {
                  alert('Por favor, selecione um material antes de continuar.');
                  return;
                }
                setPasso(passo + 1);
              }}
              className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md transition flex items-center gap-1.5 active:scale-95"
            >
              <span>Continuar</span>
              <ArrowRight size={14} />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setPublicadoSucesso(true)}
              className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm rounded-xl shadow-lg transition flex items-center gap-1.5 active:scale-95"
            >
              <CheckCircle2 size={16} />
              <span>Confirmar e Publicar</span>
            </button>
          )}
        </div>

      </div>

    </div>
  );
}
