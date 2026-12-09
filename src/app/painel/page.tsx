'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { MeuAnuncioItem } from '@/types';
import { Avatar } from '@/components/ui/Avatar';
import { 
  PlusCircle, 
  Eye, 
  MessageSquare, 
  TrendingUp, 
  Star, 
  FileText, 
  Search, 
  CheckCircle2, 
  Share2
} from 'lucide-react';

export default function PainelDashboardPage() {
  const [abaAtiva, setAbaAtiva] = useState<'anuncios' | 'mensagens' | 'blog'>('anuncios');
  const [indicacaoCopiada, setIndicacaoCopiada] = useState(false);

  const indicarPlataforma = () => {
    const texto = 'Conheça o SucataOn! Marketplace 100% gratuito e sem limite de anúncios para comprar e vender sucata e metais no Brasil: https://sucataon.com.br';
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(texto);
      setIndicacaoCopiada(true);
      setTimeout(() => setIndicacaoCopiada(false), 2500);
    }
  };

  // Estado dos Meus Anúncios
  const [meusAnuncios, setMeusAnuncios] = useState<MeuAnuncioItem[]>([
    { id: '1', titulo: 'Sucata de Ferro Fundido 2.000kg', material: 'Ferro Fundido', status: 'ativo', visualizacoes: 342, contatos: 18, validade: '15/05/2026' },
    { id: '4', titulo: 'Baterias Automotivas com MTR', material: 'Baterias Automotivas', status: 'ativo', visualizacoes: 521, contatos: 27, validade: '20/05/2026' },
    { id: '3', titulo: 'Alumínio Perfil Limpo', material: 'Alumínio', status: 'pausado', visualizacoes: 87, contatos: 4, validade: '01/05/2026' },
    { id: '2', titulo: 'Cobre Misturado em Lote', material: 'Cobre', status: 'expirado', visualizacoes: 210, contatos: 5, validade: '10/04/2026' },
  ]);

  // Mensagens do Inbox
  const [conversas, setConversas] = useState([
    { id: '1', de: 'ReciclaMax Siderurgia', inicial: 'R', cor: '#166534', msg: 'Ainda tem o ferro fundido disponível para retirada nesta quinta?', hora: 'Há 2h', nova: true },
    { id: '2', de: 'João Silva (Catador)', inicial: 'J', cor: '#2563EB', msg: 'Consigo levar 500kg de perfil de alumínio amanhã de manhã.', hora: 'Há 5h', nova: true },
    { id: '3', de: 'Auto Reciclagem BA', inicial: 'A', cor: '#7C3AED', msg: 'Qual o melhor preço para pagamento à vista no PIX?', hora: 'Ontem', nova: false },
    { id: '4', de: 'Sul Metais Curitiba', inicial: 'S', cor: '#0891B2', msg: 'Tem nota fiscal e manifesto MTR disponíveis para a carga?', hora: 'Ontem', nova: false },
  ]);
  const [chatAberto, setChatAberto] = useState<any>(null);
  const [textoResposta, setTextoResposta] = useState('');

  // CMS de Blog & SEO
  const [modoEditorBlog, setModoEditorBlog] = useState(false);
  const [artTitulo, setArtTitulo] = useState('');
  const [artResumo, setArtResumo] = useState('');
  const [artCategoria, setArtCategoria] = useState('Cotação');
  const [artConteudo, setArtConteudo] = useState('');
  const [artigoSalvoAviso, setArtigoSalvoAviso] = useState(false);

  const [meusArtigos, setMeusArtigos] = useState([
    { id: '1', titulo: 'Preço da sucata de ferro hoje: análise de pátio', cat: 'Cotação', status: 'publicado', views: 1240, data: '10 abr 2026' },
    { id: '2', titulo: 'Diferença entre ferroso e não ferroso na prática', cat: 'Educação', status: 'publicado', views: 876, data: '07 abr 2026' },
    { id: '3', titulo: 'Como vender sucata pela internet com segurança', cat: 'Guias', status: 'rascunho', views: 0, data: '05 abr 2026' },
  ]);

  const salvarArtigo = () => {
    if (!artTitulo) {
      alert('Informe o título do artigo.');
      return;
    }
    const novo = {
      id: String(Date.now()),
      titulo: artTitulo,
      cat: artCategoria,
      status: 'publicado',
      views: 1,
      data: 'Hoje'
    };
    setMeusArtigos([novo, ...meusArtigos]);
    setArtigoSalvoAviso(true);
    setTimeout(() => {
      setArtigoSalvoAviso(false);
      setModoEditorBlog(false);
    }, 1500);
  };

  const statusCores = {
    ativo: { bg: 'bg-emerald-50', text: 'text-emerald-700', dot: 'bg-emerald-500' },
    pausado: { bg: 'bg-amber-50', text: 'text-amber-700', dot: 'bg-amber-500' },
    expirado: { bg: 'bg-rose-50', text: 'text-rose-700', dot: 'bg-rose-500' },
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Top Welcome Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">
            Painel da Empresa
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Bem-vindo de volta, <strong className="text-gray-800">MetalBom Comércio Ltda</strong> (CNPJ 12.345.678/0001-90)
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={indicarPlataforma}
            className="px-4 py-2.5 bg-white border border-emerald-700 text-emerald-800 hover:bg-emerald-50 font-bold text-xs rounded-xl transition flex items-center gap-1.5"
          >
            <Share2 size={14} />
            <span>{indicacaoCopiada ? 'Convite copiado!' : 'Indicar para Parceiros'}</span>
          </button>
          <Link
            href="/publicar"
            className="px-4 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center gap-1.5"
          >
            <PlusCircle size={15} />
            <span>+ Publicar Novo Lote</span>
          </Link>
        </div>
      </div>

      {/* Métricas Principais */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-2xl border border-[#E8EFE9] p-4 shadow-xs">
          <div className="flex items-center justify-between text-gray-400 mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider">Visualizações</span>
            <Eye size={16} className="text-emerald-600" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-gray-900">1.160</span>
            <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">+12%</span>
          </div>
          <p className="text-[10px] text-gray-400 mt-1">Nos últimos 7 dias</p>
        </div>

        <div className="bg-white rounded-2xl border border-[#E8EFE9] p-4 shadow-xs">
          <div className="flex items-center justify-between text-gray-400 mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider">Contatos / Leads</span>
            <MessageSquare size={16} className="text-blue-600" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-gray-900">29</span>
            <span className="text-[11px] font-bold text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded">+5 hoje</span>
          </div>
          <p className="text-[10px] text-gray-400 mt-1">Interessados diretos</p>
        </div>

        <div className="bg-white rounded-2xl border border-[#E8EFE9] p-4 shadow-xs">
          <div className="flex items-center justify-between text-gray-400 mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider">Anúncios Ativos</span>
            <FileText size={16} className="text-purple-600" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-gray-900">2</span>
            <span className="text-[11px] font-bold text-purple-700 bg-purple-50 px-1.5 py-0.5 rounded">Ilimitados</span>
          </div>
          <p className="text-[10px] text-gray-400 mt-1">Publicação gratuita sem limites</p>
        </div>

        <div className="bg-white rounded-2xl border border-[#E8EFE9] p-4 shadow-xs">
          <div className="flex items-center justify-between text-gray-400 mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider">Reputação do Pátio</span>
            <Star size={16} className="text-amber-500 fill-amber-500" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-gray-900">4.8</span>
            <span className="text-[11px] font-bold text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded">★★★★★</span>
          </div>
          <p className="text-[10px] text-gray-400 mt-1">Com base em 18 avaliações</p>
        </div>
      </div>

      {/* Abas do Painel */}
      <div className="border-b border-gray-200 mb-6 flex gap-2 overflow-x-auto">
        {[
          { id: 'anuncios', label: 'Meus Anúncios', icon: <FileText size={14} /> },
          { id: 'mensagens', label: 'Mensagens & Negociações', icon: <MessageSquare size={14} />, badge: '2 novas' },
          { id: 'blog', label: 'Artigos no Blog (SEO)', icon: <TrendingUp size={14} /> },
        ].map((aba) => (
          <button
            key={aba.id}
            onClick={() => setAbaAtiva(aba.id as any)}
            className={`px-4 py-2.5 text-xs font-bold border-b-2 flex items-center gap-1.5 transition whitespace-nowrap ${
              abaAtiva === aba.id
                ? 'border-emerald-700 text-emerald-800'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            {aba.icon}
            <span>{aba.label}</span>
            {aba.badge && (
              <span className="bg-emerald-100 text-emerald-800 text-[10px] px-1.5 py-0.2 rounded-full font-bold ml-1">
                {aba.badge}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* ABA 1: MEUS ANÚNCIOS */}
      {abaAtiva === 'anuncios' && (
        <div className="bg-white rounded-2xl border border-[#E8EFE9] overflow-hidden shadow-xs">
          <div className="p-4 border-b border-gray-100 flex items-center justify-between">
            <h3 className="text-sm font-bold text-gray-900">Gerenciar Lotes Publicados</h3>
            <span className="text-xs text-gray-400">{meusAnuncios.length} anúncios no total</span>
          </div>
          <div className="divide-y divide-gray-100 overflow-x-auto">
            {meusAnuncios.map((item) => (
              <div key={item.id} className="p-4 flex items-center justify-between gap-4 hover:bg-gray-50/70 transition">
                <div className="min-w-[220px]">
                  <p className="text-xs sm:text-sm font-bold text-gray-900">{item.titulo}</p>
                  <p className="text-[11px] text-gray-400">{item.material} • Válido até {item.validade}</p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className={`w-2 h-2 rounded-full ${statusCores[item.status].dot}`} />
                  <span className={`text-xs font-semibold capitalize ${statusCores[item.status].text}`}>
                    {item.status}
                  </span>
                </div>
                <div className="text-center shrink-0">
                  <p className="text-xs font-extrabold text-gray-900">{item.visualizacoes}</p>
                  <p className="text-[10px] text-gray-400 uppercase">views</p>
                </div>
                <div className="text-center shrink-0">
                  <p className="text-xs font-extrabold text-gray-900">{item.contatos}</p>
                  <p className="text-[10px] text-gray-400 uppercase">leads</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Link
                    href={`/anuncio/${item.id}`}
                    className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold rounded-lg transition"
                  >
                    Visualizar
                  </Link>
                  <button
                    onClick={() => alert(`Anúncio ${item.id} pausado/reativado`)}
                    className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold rounded-lg transition"
                  >
                    Alterar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ABA 2: MENSAGENS / CHAT */}
      {abaAtiva === 'mensagens' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl border border-[#E8EFE9] overflow-hidden shadow-xs divide-y divide-gray-100">
            <div className="p-3.5 bg-gray-50 text-xs font-bold text-gray-600 uppercase tracking-wider">
              Caixa de Entrada
            </div>
            {conversas.map((c) => (
              <div
                key={c.id}
                onClick={() => setChatAberto(c)}
                className={`p-3.5 flex items-start gap-3 cursor-pointer transition ${
                  chatAberto?.id === c.id ? 'bg-emerald-50/60' : 'hover:bg-gray-50'
                }`}
              >
                <Avatar name={c.de} color={c.cor} size={36} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-0.5">
                    <p className="text-xs font-bold text-gray-900 truncate">{c.de}</p>
                    <span className="text-[10px] text-gray-400">{c.hora}</span>
                  </div>
                  <p className="text-xs text-gray-500 truncate">{c.msg}</p>
                </div>
                {c.nova && <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0 mt-1" />}
              </div>
            ))}
          </div>

          <div className="lg:col-span-2 bg-white rounded-2xl border border-[#E8EFE9] p-5 shadow-xs flex flex-col justify-between min-h-[360px]">
            {chatAberto ? (
              <>
                <div className="pb-3 border-b border-gray-100 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-gray-900">{chatAberto.de}</h3>
                    <p className="text-[11px] text-gray-400">Negociação de Lote Metálico</p>
                  </div>
                  <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                    Online agora
                  </span>
                </div>

                <div className="py-4 space-y-3 flex-1 overflow-y-auto">
                  <div className="bg-gray-100 text-gray-800 p-3 rounded-xl max-w-md text-xs leading-relaxed">
                    {chatAberto.msg}
                  </div>
                  <div className="bg-emerald-700 text-white p-3 rounded-xl max-w-md ml-auto text-xs leading-relaxed">
                    Olá! O material está pronto para carregamento. Pode vir com caçamba ou caminhão trucado.
                  </div>
                </div>

                <div className="flex gap-2 pt-3 border-t border-gray-100">
                  <input
                    type="text"
                    value={textoResposta}
                    onChange={(e) => setTextoResposta(e.target.value)}
                    placeholder="Digite sua resposta..."
                    className="flex-1 text-xs py-2 px-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-emerald-600"
                  />
                  <button
                    onClick={() => {
                      if (!textoResposta.trim()) return;
                      alert('Mensagem enviada com sucesso!');
                      setTextoResposta('');
                    }}
                    className="px-4 py-2 bg-emerald-700 text-white rounded-xl text-xs font-bold hover:bg-emerald-800 transition"
                  >
                    Enviar
                  </button>
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center text-gray-400 p-8 my-auto">
                <MessageSquare size={36} className="text-gray-300 mb-2" />
                <p className="text-xs font-bold text-gray-600">Selecione uma conversa</p>
                <p className="text-[11px]">Responda rapidamente aos interessados para fechar o negócio.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ABA 3: BLOG CMS & PREVIEW DE SEO NO GOOGLE */}
      {abaAtiva === 'blog' && (
        <div className="space-y-6">
          
          {modoEditorBlog ? (
            <div className="bg-white rounded-2xl border border-[#E8EFE9] p-6 shadow-sm">
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-gray-200">
                <button
                  onClick={() => setModoEditorBlog(false)}
                  className="text-xs font-bold text-gray-600 hover:text-gray-900"
                >
                  ← Voltar para lista de artigos
                </button>
                <button
                  onClick={salvarArtigo}
                  className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold rounded-xl shadow-xs transition"
                >
                  Publicar Artigo no Blog
                </button>
              </div>

              {artigoSalvoAviso && (
                <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-xl text-xs text-emerald-800 font-bold mb-4 flex items-center gap-2">
                  <CheckCircle2 size={16} />
                  <span>Artigo publicado com sucesso e indexável pelo Google!</span>
                </div>
              )}

              {/* Título */}
              <div className="mb-4">
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                  Título do Artigo (H1 / Title Tag)
                </label>
                <input
                  type="text"
                  value={artTitulo}
                  onChange={(e) => setArtTitulo(e.target.value)}
                  placeholder="Ex: Preço da sucata de cobre em SP: onde vender pelo melhor valor"
                  className="w-full text-base sm:text-lg font-bold py-2.5 px-3 border border-gray-200 rounded-xl focus:outline-none focus:border-emerald-600"
                />
              </div>

              {/* SERP PREVIEW - O Simulador de resultado de busca do Google */}
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-6">
                <div className="flex items-center gap-1.5 text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                  <Search size={14} className="text-emerald-700" />
                  <span>Preview do Snippet no Google (SERP)</span>
                </div>
                <div className="bg-white rounded-lg p-3.5 border border-gray-200 max-w-2xl font-sans">
                  <p className="text-xs text-[#202124] flex items-center gap-1 mb-1">
                    <span className="w-3.5 h-3.5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[8px] font-bold">S</span>
                    <span className="text-[#202124] font-medium">sucataon.com.br</span>
                    <span className="text-gray-400">› blog › {artTitulo ? artTitulo.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') : 'slug-do-artigo'}</span>
                  </p>
                  <p className="text-base text-[#1a0dab] font-semibold hover:underline cursor-pointer leading-tight mb-1">
                    {artTitulo || 'Título do artigo otimizado para palavra-chave'} | SucataOn
                  </p>
                  <p className="text-xs text-[#4d5156] leading-snug">
                    {artResumo || 'Meta descrição aparecerá aqui. Escreva um resumo persuasivo contendo termos de busca para atrair cliques orgânicos no Google.'}
                  </p>
                </div>
              </div>

              {/* Meta Description Resumo */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                    Meta Description (Resumo para o Google)
                  </label>
                  <span className={`text-[11px] font-semibold ${artResumo.length > 160 ? 'text-rose-600 font-bold' : 'text-gray-400'}`}>
                    {artResumo.length}/160 caracteres
                  </span>
                </div>
                <textarea
                  rows={2}
                  value={artResumo}
                  onChange={(e) => setArtResumo(e.target.value)}
                  placeholder="Resuma o artigo em até 160 caracteres contendo palavras como sucata, preço, compra, venda..."
                  className="w-full text-xs py-2 px-3 border border-gray-200 rounded-xl focus:outline-none focus:border-emerald-600 resize-none"
                />
              </div>

              {/* Categoria */}
              <div className="mb-4">
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                  Categoria Temática
                </label>
                <div className="flex gap-2 flex-wrap">
                  {['Cotação', 'Educação', 'Guias', 'Materiais', 'Gestão'].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setArtCategoria(cat)}
                      className={`px-3 py-1 rounded-full text-xs font-bold border transition ${
                        artCategoria === cat
                          ? 'bg-emerald-50 border-emerald-600 text-emerald-800'
                          : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Conteúdo */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                  Conteúdo Completo (em formato Markdown)
                </label>
                <textarea
                  rows={8}
                  value={artConteudo}
                  onChange={(e) => setArtConteudo(e.target.value)}
                  placeholder="Escreva seu artigo aqui. Use subtítulos ## para ranquear no Google e inclua links para os seus lotes..."
                  className="w-full text-xs font-mono py-2.5 px-3 border border-gray-200 rounded-xl focus:outline-none focus:border-emerald-600 leading-relaxed"
                />
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-[#E8EFE9] p-6 shadow-xs">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-gray-100">
                <div>
                  <h3 className="text-sm font-bold text-gray-900">Gerenciador de Artigos & SEO</h3>
                  <p className="text-xs text-gray-400">Publique conteúdos e cotações para posicionar sua empresa no topo do Google.</p>
                </div>
                <button
                  onClick={() => setModoEditorBlog(true)}
                  className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold rounded-xl shadow-xs transition"
                >
                  + Escrever Novo Artigo
                </button>
              </div>

              <div className="divide-y divide-gray-100">
                {meusArtigos.map((art) => (
                  <div key={art.id} className="py-3.5 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-gray-900">{art.titulo}</p>
                      <p className="text-[11px] text-gray-400">{art.cat} • {art.data}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-xs text-gray-600 font-bold">{art.views} leituras</span>
                      <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded capitalize">
                        {art.status}
                      </span>
                      <button
                        onClick={() => {
                          setArtTitulo(art.titulo);
                          setModoEditorBlog(true);
                        }}
                        className="text-xs font-bold text-emerald-700 hover:underline"
                      >
                        Editar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
}
