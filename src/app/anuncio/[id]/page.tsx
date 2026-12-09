'use client';

import React, { useState, use, useMemo } from 'react';
import Link from 'next/link';
import { ANUNCIOS_INICIAIS } from '@/data/mock-data';
import { Badge } from '@/components/ui/Badge';
import { Tag } from '@/components/ui/Tag';
import { Stars } from '@/components/ui/Stars';
import { Avatar } from '@/components/ui/Avatar';
import { 
  ArrowLeft, 
  MapPin, 
  Package, 
  CheckCircle2, 
  ShieldCheck, 
  Send, 
  Phone, 
  Share2, 
  Bookmark, 
  AlertTriangle,
  FileText,
  Calendar,
  Eye,
  MessageCircle,
  Truck,
  Calculator,
  Sliders,
  Copy,
  Check,
  Scale,
  Sparkles
} from 'lucide-react';

interface AnuncioPageProps {
  params: Promise<{ id: string }>;
}

export default function AnuncioDetailPage({ params }: AnuncioPageProps) {
  const resolvedParams = use(params);
  const anuncioId = resolvedParams.id;

  const anuncio = ANUNCIOS_INICIAIS.find((a) => a.id === anuncioId) || ANUNCIOS_INICIAIS[0];

  const [fotoAtiva, setFotoAtiva] = useState(0);
  const [mostrarTelefone, setMostrarTelefone] = useState(false);
  const [salvo, setSalvo] = useState(false);
  const [copiadoProposta, setCopiadoProposta] = useState(false);

  // Parâmetros da Calculadora de Balança e Quebra de Impurezas
  const volumeNumerico = useMemo(() => {
    const limpo = anuncio.volume.replace(/\D/g, '');
    const num = parseInt(limpo, 10);
    return isNaN(num) || num === 0 ? 1000 : num;
  }, [anuncio.volume]);

  const precoNumerico = useMemo(() => {
    const limpo = anuncio.precoKg.replace(',', '.');
    const num = parseFloat(limpo);
    return isNaN(num) ? 1.0 : num;
  }, [anuncio.precoKg]);

  const [pesoBruto, setPesoBruto] = useState<number>(volumeNumerico);
  const [quebraPercentual, setQuebraPercentual] = useState<number>(5);
  const [precoKgNegociado, setPrecoKgNegociado] = useState<number>(precoNumerico);

  // Cálculos de pesagem e pureza
  const descontoKg = useMemo(() => {
    return Math.round((pesoBruto * quebraPercentual) / 100);
  }, [pesoBruto, quebraPercentual]);

  const pesoLiquido = useMemo(() => {
    return Math.max(0, pesoBruto - descontoKg);
  }, [pesoBruto, descontoKg]);

  const valorTotalLiquido = useMemo(() => {
    return pesoLiquido * precoKgNegociado;
  }, [pesoLiquido, precoKgNegociado]);

  const valorTotalBruto = useMemo(() => {
    return pesoBruto * precoKgNegociado;
  }, [pesoBruto, precoKgNegociado]);

  const diferencaQuebra = useMemo(() => {
    return valorTotalBruto - valorTotalLiquido;
  }, [valorTotalBruto, valorTotalLiquido]);

  // Telefone e WhatsApp Inteligente
  const telefoneLimpo = useMemo(() => {
    const raw = anuncio.telefone || '11987654321';
    const digits = raw.replace(/\D/g, '');
    return digits.startsWith('55') ? digits : `55${digits}`;
  }, [anuncio.telefone]);

  // Mensagem contextualizada para o WhatsApp
  const mensagemWhatsAppPadrao = useMemo(() => {
    return `Olá ${anuncio.nomeVendedor}! Vi seu anúncio no *SucataOn*: "${anuncio.titulo}" (${anuncio.volume} de ${anuncio.material} a R$ ${anuncio.precoKg}/kg em ${anuncio.localizacao}).\n\nTenho interesse no lote. Ainda está disponível para negociação e retirada?`;
  }, [anuncio]);

  const linkWhatsAppDireto = useMemo(() => {
    return `https://wa.me/${telefoneLimpo}?text=${encodeURIComponent(mensagemWhatsAppPadrao)}`;
  }, [telefoneLimpo, mensagemWhatsAppPadrao]);

  // Proposta com desconto de quebra formatada para o WhatsApp
  const mensagemWhatsAppPropostaQuebra = useMemo(() => {
    return `Olá ${anuncio.nomeVendedor}! Analisei seu lote de *${anuncio.material}* (${anuncio.titulo}) no *SucataOn* e preparei uma proposta considerando balança e quebra de impurezas:\n\n` +
      `• *Peso Bruto Estimado:* ${pesoBruto.toLocaleString('pt-BR')} kg\n` +
      `• *Desconto de Impurezas (${quebraPercentual}%):* -${descontoKg.toLocaleString('pt-BR')} kg\n` +
      `• *Peso Líquido Faturado:* ${pesoLiquido.toLocaleString('pt-BR')} kg\n` +
      `• *Preço Ofertado:* R$ ${precoKgNegociado.toFixed(2).replace('.', ',')}/kg\n` +
      `• *VALOR TOTAL PROPOSTO:* R$ ${valorTotalLiquido.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}\n\n` +
      `Pagamento à vista na balança rodoviária com retirada imediata. Conseguimos fechar nesses termos?`;
  }, [anuncio, pesoBruto, quebraPercentual, descontoKg, pesoLiquido, precoKgNegociado, valorTotalLiquido]);

  const linkWhatsAppProposta = useMemo(() => {
    return `https://wa.me/${telefoneLimpo}?text=${encodeURIComponent(mensagemWhatsAppPropostaQuebra)}`;
  }, [telefoneLimpo, mensagemWhatsAppPropostaQuebra]);

  const copiarProposta = () => {
    navigator.clipboard.writeText(mensagemWhatsAppPropostaQuebra);
    setCopiadoProposta(true);
    setTimeout(() => setCopiadoProposta(false), 2000);
  };

  // Chat interativo simulado
  const [mensagens, setMensagens] = useState([
    { de: 'vendedor', texto: 'Olá! Material pesado e limpo. Caso queira retirar, nosso pátio fica aberto até as 17h.', hora: '10:14' },
    { de: 'comprador', texto: 'Boa tarde! Vocês conseguem entregar acima de 1.000 kg?', hora: '10:20' },
  ]);
  const [novoTexto, setNovoTexto] = useState('');

  const enviarMensagem = () => {
    if (!novoTexto.trim()) return;
    const msgComprador = { de: 'comprador', texto: novoTexto, hora: 'Agora' };
    setMensagens((prev) => [...prev, msgComprador]);
    setNovoTexto('');

    setTimeout(() => {
      setMensagens((prev) => [
        ...prev,
        {
          de: 'vendedor',
          texto: 'Sim! Temos caminhão próprio para entrega ou podemos agendar a pesagem na sua transportadora.',
          hora: 'Agora'
        }
      ]);
    }, 1200);
  };

  const anunciosSimilares = ANUNCIOS_INICIAIS.filter((a) => a.id !== anuncio.id).slice(0, 3);

  const paletaFotos = [
    'from-emerald-800 to-green-950',
    'from-slate-700 to-slate-900',
    'from-teal-800 to-emerald-900',
    'from-zinc-700 to-zinc-900'
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Breadcrumb & Voltar */}
      <div className="mb-6 flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 hover:text-emerald-950 transition"
        >
          <ArrowLeft size={14} />
          <span>Voltar para todos os anúncios</span>
        </Link>
        <span className="text-xs text-gray-400">
          Código do Lote: <strong>#{anuncio.id.padStart(4, '0')}</strong>
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Coluna Principal: Fotos, Especificações, Calculadora e Descrição */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Galeria de Fotos */}
          <div className="bg-white rounded-2xl border border-[#E8EFE9] p-4 shadow-xs">
            <div className={`w-full h-80 rounded-xl bg-gradient-to-br ${paletaFotos[fotoAtiva]} flex flex-col items-center justify-center text-white relative overflow-hidden shadow-inner`}>
              <div className="absolute top-4 left-4">
                <Badge tipo={anuncio.tipo} />
              </div>
              <div className="text-center p-6 bg-black/30 backdrop-blur-xs rounded-xl border border-white/10">
                <p className="text-xl font-extrabold tracking-wide mb-1">{anuncio.material}</p>
                <p className="text-xs text-gray-200">Foto {fotoAtiva + 1} de {paletaFotos.length} — Lote Verificado</p>
              </div>
              <div className="absolute bottom-3 right-3 bg-black/60 px-2.5 py-1 rounded text-[11px] text-gray-300 font-mono">
                ID #{anuncio.id.padStart(4, '0')}
              </div>
            </div>

            <div className="flex gap-3 mt-3">
              {paletaFotos.map((bgGradient, idx) => (
                <button
                  key={idx}
                  onClick={() => setFotoAtiva(idx)}
                  className={`flex-1 h-16 rounded-lg bg-gradient-to-br ${bgGradient} border-2 transition ${
                    fotoAtiva === idx ? 'border-emerald-600 scale-98 shadow-sm' : 'border-transparent opacity-75 hover:opacity-100'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Especificações Técnicas */}
          <div className="bg-white rounded-2xl border border-[#E8EFE9] p-6 shadow-xs">
            <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">
              Especificações Técnicas do Lote
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Material', valor: anuncio.material, icon: <Package size={14} className="text-emerald-700" /> },
                { label: 'Volume Disponível', valor: anuncio.volume, icon: <Truck size={14} className="text-emerald-700" /> },
                { label: 'Condição', valor: anuncio.estadoMaterial, icon: <FileText size={14} className="text-emerald-700" /> },
                { label: 'Localização', valor: anuncio.localizacao, icon: <MapPin size={14} className="text-emerald-700" /> },
                { label: 'Tipo de Anúncio', valor: anuncio.tipo === 'venda' ? 'Venda' : 'Compra', icon: <CheckCircle2 size={14} className="text-emerald-700" /> },
                { label: 'Perfil do Vendedor', valor: anuncio.perfilVendedor, icon: <ShieldCheck size={14} className="text-emerald-700" /> },
                { label: 'Publicado', valor: anuncio.criadoEm, icon: <Calendar size={14} className="text-emerald-700" /> },
                { label: 'Visualizações', valor: `${anuncio.visualizacoes} views`, icon: <Eye size={14} className="text-emerald-700" /> },
              ].map((spec) => (
                <div key={spec.label} className="bg-gray-50 border border-gray-100 rounded-xl p-3">
                  <div className="flex items-center gap-1.5 text-gray-500 text-[11px] font-medium mb-1">
                    {spec.icon}
                    <span>{spec.label}</span>
                  </div>
                  <p className="text-xs sm:text-sm font-bold text-gray-900 truncate">{spec.valor}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ⚡ MELHORIA 2: CALCULADORA DE BALANÇA & QUEBRA DE IMPUREZAS */}
          <div className="bg-white rounded-2xl border-2 border-emerald-500/30 p-6 shadow-sm relative overflow-hidden">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center">
                  <Calculator size={18} />
                </span>
                <div>
                  <h3 className="text-sm sm:text-base font-extrabold text-gray-900">
                    Calculadora de Balança & Quebra de Impurezas
                  </h3>
                  <p className="text-[11px] text-gray-500">
                    Simule o peso líquido real do lote descontando contaminação (óleo, umidade, terra, plásticos).
                  </p>
                </div>
              </div>
              <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                <Scale size={12} />
                Padrão Balança Inmetro
              </span>
            </div>

            {/* Campos de Ajuste */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
              {/* Peso Bruto */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Peso Bruto na Balança (kg)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={pesoBruto}
                    onChange={(e) => setPesoBruto(Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-full text-xs sm:text-sm font-bold py-2 px-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-emerald-600 focus:bg-white"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 font-semibold">kg</span>
                </div>
              </div>

              {/* Preço Unitário */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Preço Acordado (R$/kg)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 font-bold">R$</span>
                  <input
                    type="number"
                    step="0.01"
                    value={precoKgNegociado}
                    onChange={(e) => setPrecoKgNegociado(Math.max(0, parseFloat(e.target.value) || 0))}
                    className="w-full text-xs sm:text-sm font-bold py-2 pl-9 pr-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-emerald-600 focus:bg-white"
                  />
                </div>
              </div>

              {/* Desconto de Impurezas */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold text-gray-700">
                    Desconto de Quebra
                  </label>
                  <span className="text-xs font-black text-emerald-800">
                    {quebraPercentual}%
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="30"
                  step="1"
                  value={quebraPercentual}
                  onChange={(e) => setQuebraPercentual(parseInt(e.target.value))}
                  className="w-full accent-emerald-700 cursor-pointer"
                />
              </div>
            </div>

            {/* Presets Rápidos de Quebra */}
            <div className="flex items-center gap-2 mb-5 flex-wrap">
              <span className="text-[11px] font-semibold text-gray-400">Presets comuns de pátio:</span>
              {[
                { label: '0% Limpo', val: 0 },
                { label: '3% Leve (Poeira)', val: 3 },
                { label: '5% Normal (Oxidação/Óleo)', val: 5 },
                { label: '8% Misto (Retalhos)', val: 8 },
                { label: '15% Alta Contaminação', val: 15 },
              ].map((p) => (
                <button
                  key={p.val}
                  type="button"
                  onClick={() => setQuebraPercentual(p.val)}
                  className={`text-[11px] px-2.5 py-1 rounded-lg border font-medium transition ${
                    quebraPercentual === p.val
                      ? 'bg-emerald-700 text-white border-emerald-700 font-bold shadow-xs'
                      : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            {/* Quadro de Resultados */}
            <div className="bg-gradient-to-br from-[#0C1C12] to-emerald-950 text-white rounded-xl p-4 sm:p-5 shadow-inner">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                <div>
                  <p className="text-[10px] text-gray-400 uppercase font-semibold">Peso Bruto</p>
                  <p className="text-base sm:text-lg font-black text-gray-200 mt-0.5">
                    {pesoBruto.toLocaleString('pt-BR')} kg
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-rose-400 uppercase font-semibold">Quebra ({quebraPercentual}%)</p>
                  <p className="text-base sm:text-lg font-black text-rose-300 mt-0.5">
                    -{descontoKg.toLocaleString('pt-BR')} kg
                  </p>
                  <span className="text-[9px] text-gray-400 block">(-R$ {diferencaQuebra.toFixed(2)})</span>
                </div>
                <div>
                  <p className="text-[10px] text-emerald-400 uppercase font-semibold">Peso Líquido Faturado</p>
                  <p className="text-base sm:text-lg font-black text-emerald-300 mt-0.5">
                    {pesoLiquido.toLocaleString('pt-BR')} kg
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-amber-400 uppercase font-semibold">Valor Total Líquido</p>
                  <p className="text-lg sm:text-xl font-black text-white mt-0.5">
                    R$ {valorTotalLiquido.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                </div>
              </div>

              {/* Ações da Calculadora: WhatsApp e Copiar Proposta */}
              <div className="flex flex-col sm:flex-row items-center justify-end gap-2.5 mt-4 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={copiarProposta}
                  className="w-full sm:w-auto px-4 py-2 bg-white/10 hover:bg-white/15 text-gray-200 text-xs font-bold rounded-lg border border-white/15 transition flex items-center justify-center gap-1.5"
                >
                  {copiadoProposta ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                  <span>{copiadoProposta ? 'Proposta Copiada!' : 'Copiar Proposta Formal'}</span>
                </button>

                <a
                  href={linkWhatsAppProposta}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-4 py-2 bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-extrabold rounded-lg shadow-md transition flex items-center justify-center gap-1.5"
                >
                  <MessageCircle size={15} />
                  <span>Enviar esta Proposta no WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Descrição Detalhada */}
          <div className="bg-white rounded-2xl border border-[#E8EFE9] p-6 shadow-xs space-y-3">
            <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider">
              Descrição do Material
            </h2>
            <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
              {anuncio.descricao}
            </p>
            <div className="bg-emerald-50 border border-emerald-200/80 rounded-xl p-4 flex items-start gap-3 mt-4 text-xs text-emerald-900">
              <ShieldCheck size={18} className="text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <strong className="block font-bold">Garantia de Origem e Transparência:</strong>
                Recomendamos sempre a realização de pesagem em balança rodoviária aferida e emissão de nota fiscal com menção ao MTR correspondente.
              </div>
            </div>
          </div>

          {/* Anúncios Semelhantes */}
          <div className="bg-white rounded-2xl border border-[#E8EFE9] p-6 shadow-xs">
            <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">
              Outros Lotes Semelhantes
            </h2>
            <div className="divide-y divide-gray-100">
              {anunciosSimilares.map((sim) => (
                <Link
                  key={sim.id}
                  href={`/anuncio/${sim.id}`}
                  className="py-3 flex items-center justify-between group hover:bg-gray-50 px-2 rounded-lg transition"
                >
                  <div>
                    <p className="text-xs font-bold text-gray-900 group-hover:text-emerald-700 transition">
                      {sim.titulo}
                    </p>
                    <p className="text-[11px] text-gray-400">
                      {sim.material} • {sim.localizacao} • {sim.volume}
                    </p>
                  </div>
                  <span className="text-sm font-black text-emerald-800">
                    R$ {sim.precoKg}/kg
                  </span>
                </Link>
              ))}
            </div>
          </div>

        </div>

        {/* Coluna Lateral: Preço, WhatsApp Inteligente, Vendedor e Chat */}
        <div className="space-y-6">
          
          {/* Card de Preço & Ações */}
          <div className="bg-white rounded-2xl border border-[#E8EFE9] p-6 shadow-md">
            <div className="flex items-center gap-2 mb-3">
              <Badge tipo={anuncio.tipo} />
              <Tag>{anuncio.material}</Tag>
            </div>

            <h1 className="text-xl font-extrabold text-gray-900 mb-2 leading-tight">
              {anuncio.titulo}
            </h1>
            <p className="text-xs text-gray-500 mb-6 flex items-center gap-1">
              <MapPin size={13} className="text-gray-400" />
              {anuncio.localizacao} • Volume: <strong>{anuncio.volume}</strong>
            </p>

            {/* Box Preço */}
            <div className="bg-emerald-50/70 border border-emerald-100 rounded-xl p-4 mb-6">
              <span className="text-[11px] uppercase tracking-wider font-bold text-emerald-800 block mb-1">
                Preço Indicativo
              </span>
              <div className="flex items-baseline gap-1.5">
                <span className="text-3xl font-black text-emerald-800 tracking-tight">
                  R$ {anuncio.precoKg}
                </span>
                <span className="text-xs font-semibold text-gray-500">/ quilograma</span>
              </div>
              <p className="text-[11px] text-emerald-700 font-medium mt-1">
                Pagamento à vista na entrega ou balança
              </p>
            </div>

            {/* ⚡ MELHORIA 1: BOTÃO INTELIGENTE DE WHATSAPP + AÇÕES */}
            <div className="space-y-2.5">
              
              {/* Botão de WhatsApp em Destaque */}
              <a
                href={linkWhatsAppDireto}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 bg-[#25D366] hover:bg-[#20bd5a] text-white font-black text-xs sm:text-sm rounded-xl shadow-md shadow-emerald-700/20 transition flex items-center justify-center gap-2 active:scale-98 group"
              >
                <MessageCircle size={18} className="group-hover:scale-110 transition" />
                <span>Negociar Agora no WhatsApp</span>
              </a>

              {/* Botão de Chat Interno */}
              <button
                onClick={() => {
                  const element = document.getElementById('chat-box');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs sm:text-sm rounded-xl transition flex items-center justify-center gap-2"
              >
                <MessageCircle size={15} />
                <span>Chat Interno da Plataforma</span>
              </button>

              {/* Ver Telefone com link Tel */}
              <button
                onClick={() => setMostrarTelefone(!mostrarTelefone)}
                className="w-full py-2.5 bg-white border border-gray-300 hover:border-emerald-700 text-gray-700 hover:text-emerald-800 font-bold text-xs sm:text-sm rounded-xl transition flex items-center justify-center gap-2"
              >
                <Phone size={15} />
                <span>{mostrarTelefone ? anuncio.telefone : 'Revelar Telefone do Vendedor'}</span>
              </button>
            </div>

            {/* Botões Secundários */}
            <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-gray-100 text-[11px]">
              <button
                onClick={() => setSalvo(!salvo)}
                className={`py-1.5 rounded-lg border flex items-center justify-center gap-1 transition ${
                  salvo ? 'bg-emerald-50 border-emerald-300 text-emerald-800 font-bold' : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Bookmark size={13} className={salvo ? 'fill-emerald-700 text-emerald-700' : ''} />
                <span>{salvo ? 'Salvo' : 'Salvar'}</span>
              </button>
              <button
                onClick={() => alert('Link copiado para a área de transferência!')}
                className="py-1.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 flex items-center justify-center gap-1 transition"
              >
                <Share2 size={13} />
                <span>Compartilhar</span>
              </button>
              <button
                onClick={() => alert('Anúncio sinalizado para moderação.')}
                className="py-1.5 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50 flex items-center justify-center gap-1 transition"
              >
                <AlertTriangle size={13} />
                <span>Denunciar</span>
              </button>
            </div>

          </div>

          {/* Perfil do Vendedor */}
          <div className="bg-white rounded-2xl border border-[#E8EFE9] p-6 shadow-xs">
            <div className="flex items-center gap-3 mb-4">
              <Avatar name={anuncio.nomeVendedor} size={48} />
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-sm font-bold text-gray-900">{anuncio.nomeVendedor}</h3>
                  {anuncio.verificado && (
                    <span className="inline-flex items-center text-[10px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded">
                      ✓ Verificado
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-400">{anuncio.perfilVendedor}</p>
                <div className="mt-1">
                  <Stars score={anuncio.avaliacao} />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 bg-gray-50 p-3 rounded-xl border border-gray-100 text-center text-xs">
              <div>
                <p className="font-extrabold text-gray-900">{anuncio.avaliacao}</p>
                <p className="text-[10px] text-gray-400">Nota</p>
              </div>
              <div>
                <p className="font-extrabold text-gray-900">{anuncio.contatos}</p>
                <p className="text-[10px] text-gray-400">Leads</p>
              </div>
              <div>
                <p className="font-extrabold text-gray-900">100%</p>
                <p className="text-[10px] text-gray-400">Respostas</p>
              </div>
            </div>
          </div>

          {/* Chat Interativo na Lateral */}
          <div id="chat-box" className="bg-white rounded-2xl border border-[#E8EFE9] p-5 shadow-xs">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-xs font-bold text-gray-800">Chat em Tempo Real</span>
              </div>
              <span className="text-[10px] font-medium text-gray-400">Seguro e criptografado</span>
            </div>

            {/* Histórico de Mensagens */}
            <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1 mb-3 text-xs">
              {mensagens.map((msg, index) => {
                const isMe = msg.de === 'comprador';
                return (
                  <div
                    key={index}
                    className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[85%] p-2.5 rounded-xl leading-relaxed ${
                        isMe
                          ? 'bg-emerald-700 text-white rounded-br-none shadow-xs'
                          : 'bg-gray-100 text-gray-800 rounded-bl-none'
                      }`}
                    >
                      {msg.texto}
                    </div>
                    <span className="text-[9px] text-gray-400 mt-0.5 px-1">{msg.hora}</span>
                  </div>
                );
              })}
            </div>

            {/* Input de Envio */}
            <div className="flex gap-2">
              <input
                type="text"
                value={novoTexto}
                onChange={(e) => setNovoTexto(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && enviarMensagem()}
                placeholder="Pergunte sobre frete, pesagem, valor..."
                className="flex-1 text-xs py-2 px-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-emerald-600 focus:bg-white transition"
              />
              <button
                onClick={enviarMensagem}
                className="p-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl transition shadow-xs"
              >
                <Send size={14} />
              </button>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
