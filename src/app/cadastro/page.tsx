'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ESTADOS_BRASIL } from '@/data/mock-data';
import { 
  Recycle, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  Building2, 
  User, 
  Truck, 
  Leaf,
  Lock,
  Mail,
  Phone,
  FileCheck,
  Search,
  Sparkles,
  ShieldCheck,
  AlertCircle,
  Loader2
} from 'lucide-react';

interface CnpjResultado {
  razaoSocial: string;
  nomeFantasia: string;
  situacao: string;
  cnae: string;
  qualificadoReciclagem: boolean;
  municipio: string;
  uf: string;
}

export default function CadastroPage() {
  const router = useRouter();
  const [passo, setPasso] = useState<number>(1);
  const [perfil, setPerfil] = useState<'pf' | 'pj' | 'coop' | 'trans'>('pj');
  const [nome, setNome] = useState('');
  const [documento, setDocumento] = useState('');
  const [telefone, setTelefone] = useState('');
  const [uf, setUf] = useState('SP');
  const [cidade, setCidade] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmaSenha, setConfirmaSenha] = useState('');
  const [termosAceitos, setTermosAceitos] = useState(false);
  const [sucesso, setSucesso] = useState(false);

  // Estados da Consulta Automática de CNPJ
  const [consultandoCnpj, setConsultandoCnpj] = useState(false);
  const [cnpjResultado, setCnpjResultado] = useState<CnpjResultado | null>(null);
  const [cnpjErro, setCnpjErro] = useState<string | null>(null);

  // Funções de formatação e máscaras
  const formatarDocumento = (val: string) => {
    const limpo = val.replace(/\D/g, '');
    if (perfil === 'pf') {
      // CPF: 000.000.000-00
      return limpo
        .slice(0, 11)
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    } else {
      // CNPJ: 00.000.000/0001-00
      return limpo
        .slice(0, 14)
        .replace(/(\d{2})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1/$2')
        .replace(/(\d{4})(\d{1,2})$/, '$1-$2');
    }
  };

  const formatarTelefone = (val: string) => {
    const limpo = val.replace(/\D/g, '').slice(0, 11);
    if (limpo.length <= 10) {
      return limpo
        .replace(/(\d{2})(\d)/, '($1) $2')
        .replace(/(\d{4})(\d{1,4})$/, '$1-$2');
    }
    return limpo
      .replace(/(\d{2})(\d)/, '($1) $2')
      .replace(/(\d{5})(\d{1,4})$/, '$1-$2');
  };

  // ⚡ MELHORIA 3: CONSULTA AUTOMÁTICA DE CNPJ NA RECEITA FEDERAL (BrasilAPI)
  const consultarCnpjNaReceita = async (cnpjParaConsultar?: string) => {
    const valorAlvo = cnpjParaConsultar || documento;
    const cleanCnpj = valorAlvo.replace(/\D/g, '');

    if (cleanCnpj.length !== 14) {
      setCnpjErro('O CNPJ deve conter 14 dígitos para consulta.');
      return;
    }

    setConsultandoCnpj(true);
    setCnpjErro(null);

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 7000);

      const response = await fetch(`https://brasilapi.com.br/api/cnpj/v1/${cleanCnpj}`, {
        signal: controller.signal,
      });
      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error('CNPJ não encontrado na base pública da Receita Federal.');
      }

      const data = await response.json();

      // Preenche dados cadastrais automaticamente
      const razao = data.razao_social || data.nome_fantasia || '';
      setNome(razao);

      if (data.municipio) setCidade(data.municipio);
      if (data.uf && ESTADOS_BRASIL.includes(data.uf)) setUf(data.uf);

      if (data.ddd_telefone_1) {
        const telFormatado = formatarTelefone(data.ddd_telefone_1);
        setTelefone(telFormatado);
      }

      // Analisa o CNAE para verificar afinidade com o setor de sucata e reciclagem
      const cnaeDesc = (data.cnae_fiscal_descricao || '').toLowerCase();
      const cnaesSecundarios = (data.cnaes_secundarios || []).map((c: any) => (c.descricao || '').toLowerCase()).join(' ');
      const textoCnaeCompleto = `${cnaeDesc} ${cnaesSecundarios}`;

      const termosReciclagem = [
        'sucata', 'recuperação', 'metal', 'resíduo', 'descarte',
        'ferro', 'aço', 'alumínio', 'cobre', 'fundição', 'comércio atacadista',
        'transporte', 'coleta', 'reciclagem'
      ];

      const qualificado = termosReciclagem.some((t) => textoCnaeCompleto.includes(t));

      setCnpjResultado({
        razaoSocial: data.razao_social || '',
        nomeFantasia: data.nome_fantasia || '',
        situacao: data.descricao_situacao_cadastral || 'ATIVA',
        cnae: data.cnae_fiscal_descricao || 'Atividade comercial',
        qualificadoReciclagem: qualificado,
        municipio: data.municipio || '',
        uf: data.uf || '',
      });
    } catch (err: any) {
      console.warn('Erro ao consultar CNPJ:', err.message);
      setCnpjErro(
        'Não foi possível consultar os dados automaticamente agora. Você pode preenchê-los manualmente nos campos abaixo.'
      );
    } finally {
      setConsultandoCnpj(false);
    }
  };

  // Mudança do campo documento com trigger automático ao atingir 14 dígitos de CNPJ
  const handleDocumentoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatado = formatarDocumento(e.target.value);
    setDocumento(formatado);

    const digitos = formatado.replace(/\D/g, '');
    if (perfil !== 'pf' && digitos.length === 14 && !consultandoCnpj) {
      consultarCnpjNaReceita(formatado);
    }
  };

  // Validador de força de senha
  const temTamanho = senha.length >= 8;
  const temMaiuscula = /[A-Z]/.test(senha);
  const temNumero = /[0-9]/.test(senha);
  const forcaSenha = [temTamanho, temMaiuscula, temNumero].filter(Boolean).length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!termosAceitos) {
      alert('Você precisa aceitar os Termos de Uso e Política de Privacidade.');
      return;
    }
    if (senha !== confirmaSenha) {
      alert('As senhas não coincidem.');
      return;
    }
    setSucesso(true);
  };

  const perfis = [
    { id: 'pf', titulo: 'Pessoa Física', desc: 'Vendo sucata do dia a dia ou pequenas quantidades', icon: <User size={22} className="text-emerald-400" /> },
    { id: 'pj', titulo: 'Empresa / Indústria', desc: 'Compro ou vendo em nome de ferro-velho ou indústria', icon: <Building2 size={22} className="text-emerald-400" /> },
    { id: 'coop', titulo: 'Cooperativa', desc: 'Represento associação ou cooperativa de catadores', icon: <Leaf size={22} className="text-emerald-400" /> },
    { id: 'trans', titulo: 'Transportador', desc: 'Ofereço serviços de frete e caçambas com MTR', icon: <Truck size={22} className="text-emerald-400" /> },
  ];

  if (sucesso) {
    return (
      <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4 bg-[#0C1C12]">
        <div className="max-w-md w-full bg-white/5 border border-white/10 rounded-2xl p-8 text-center text-white">
          <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-400/40 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 size={32} />
          </div>
          <h2 className="text-2xl font-black mb-2">Conta Criada com Sucesso!</h2>
          <p className="text-xs text-gray-300 mb-6 leading-relaxed">
            Bem-vindo ao SucataOn. Sua empresa está credenciada para negociar no maior marketplace de resíduos do Brasil.
          </p>

          {cnpjResultado && cnpjResultado.qualificadoReciclagem && (
            <div className="bg-emerald-950/80 border border-emerald-500/50 p-3 rounded-xl mb-6 text-left flex items-start gap-2.5">
              <ShieldCheck size={20} className="text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-emerald-300">CNPJ Homologado na Receita</p>
                <p className="text-[11px] text-gray-300 leading-snug">
                  Seu cadastro já foi pré-aprovado com o <strong>Selo de Vendedor Verificado</strong>.
                </p>
              </div>
            </div>
          )}

          <div className="flex flex-col gap-2">
            <Link
              href="/publicar"
              className="py-3 bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-extrabold text-xs sm:text-sm rounded-xl transition"
            >
              Publicar Primeiro Anúncio Grátis
            </Link>
            <Link
              href="/painel"
              className="py-2.5 bg-white/10 hover:bg-white/15 text-white font-semibold text-xs rounded-xl transition"
            >
              Ir para Meu Painel
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4 bg-gradient-to-br from-[#0C1C12] via-[#102417] to-[#142D1C]">
      <div className="w-full max-w-lg bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl p-6 sm:p-8 shadow-2xl text-white">
        
        {/* Header */}
        <div className="text-center mb-6">
          <Link href="/" className="inline-flex w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-700 items-center justify-center text-white mb-2 shadow-lg">
            <Recycle size={22} />
          </Link>
          <h1 className="text-2xl font-black">Crie sua Conta Gratuita</h1>
          <p className="text-xs text-gray-400 mt-1">Negocie sucata e resíduos com preços de mercado</p>
        </div>

        {/* Stepper */}
        <div className="flex items-center justify-center gap-2 mb-6">
          {['1. Perfil', '2. Dados & CNPJ', '3. Acesso'].map((label, idx) => {
            const stepNum = idx + 1;
            const isAtivo = passo === stepNum;
            const isPassado = passo > stepNum;
            return (
              <div
                key={label}
                className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5 transition ${
                  isAtivo
                    ? 'bg-emerald-500 text-emerald-950 font-bold'
                    : isPassado
                    ? 'bg-white/20 text-emerald-300'
                    : 'bg-white/5 text-gray-500'
                }`}
              >
                <span>{isPassado ? '✓' : stepNum}</span>
                <span>{label.replace(/^\d+\.\s*/, '')}</span>
              </div>
            );
          })}
        </div>

        {/* PASSO 1: Seleção de Perfil */}
        {passo === 1 && (
          <div className="space-y-4">
            <p className="text-xs font-bold text-gray-300 uppercase tracking-wider mb-2">
              Qual é o perfil da sua conta?
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {perfis.map((p) => {
                const isSel = perfil === p.id;
                return (
                  <div
                    key={p.id}
                    onClick={() => {
                      setPerfil(p.id as any);
                      setCnpjResultado(null);
                      setCnpjErro(null);
                    }}
                    className={`p-4 rounded-xl border cursor-pointer transition ${
                      isSel
                        ? 'border-emerald-400 bg-emerald-500/10 shadow-md'
                        : 'border-white/10 hover:border-white/20 bg-white/5'
                    }`}
                  >
                    <div className="mb-2">{p.icon}</div>
                    <p className="text-xs font-bold text-white">{p.titulo}</p>
                    <p className="text-[11px] text-gray-400 mt-1 leading-snug">{p.desc}</p>
                  </div>
                );
              })}
            </div>
            <button
              onClick={() => setPasso(2)}
              className="w-full mt-4 py-3 bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold text-xs sm:text-sm rounded-xl transition flex items-center justify-center gap-2"
            >
              <span>Continuar</span>
              <ArrowRight size={16} />
            </button>
          </div>
        )}

        {/* PASSO 2: Dados Cadastrais com Busca Automática de CNPJ */}
        {passo === 2 && (
          <div className="space-y-3.5">
            
            {/* Campo CNPJ / CPF colocado em primeiro lugar para empresas */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-semibold text-gray-300">
                  {perfil === 'pf' ? 'CPF do Titular' : 'CNPJ da Empresa (Busca Automática)'}
                </label>
                {perfil !== 'pf' && (
                  <span className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
                    <Sparkles size={11} /> Consulta Receita Federal
                  </span>
                )}
              </div>

              <div className="relative">
                <input
                  type="text"
                  required
                  value={documento}
                  onChange={handleDocumentoChange}
                  placeholder={perfil === 'pf' ? '000.000.000-00' : '00.000.000/0001-00'}
                  className="w-full px-3.5 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-xs placeholder-gray-500 focus:outline-none focus:border-emerald-400 font-mono"
                />

                {perfil !== 'pf' && (
                  <button
                    type="button"
                    disabled={consultandoCnpj || documento.replace(/\D/g, '').length < 14}
                    onClick={() => consultarCnpjNaReceita()}
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 px-2.5 py-1 bg-emerald-700 hover:bg-emerald-600 disabled:opacity-40 text-white text-[11px] font-bold rounded-lg transition flex items-center gap-1"
                  >
                    {consultandoCnpj ? (
                      <Loader2 size={12} className="animate-spin" />
                    ) : (
                      <Search size={12} />
                    )}
                    <span>{consultandoCnpj ? 'Buscando...' : 'Buscar'}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Aviso de Sucesso da Consulta do CNPJ */}
            {cnpjResultado && (
              <div className="bg-emerald-950/70 border border-emerald-500/50 p-3 rounded-xl text-xs space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-emerald-300 flex items-center gap-1">
                    <CheckCircle2 size={13} className="text-emerald-400" />
                    {cnpjResultado.razaoSocial}
                  </span>
                  <span className="text-[10px] font-extrabold text-emerald-950 bg-emerald-400 px-1.5 py-0.2 rounded">
                    {cnpjResultado.situacao}
                  </span>
                </div>
                <p className="text-[11px] text-gray-300">
                  <strong>CNAE:</strong> {cnpjResultado.cnae}
                </p>
                {cnpjResultado.qualificadoReciclagem ? (
                  <p className="text-[10px] text-emerald-400 font-semibold pt-1 border-t border-emerald-900/60 flex items-center gap-1">
                    <ShieldCheck size={13} />
                    CNAE compatível com Reciclagem e Metais (Selo Verificado Ouro Elegível)
                  </p>
                ) : (
                  <p className="text-[10px] text-gray-400 pt-1 border-t border-emerald-900/60">
                    Dados validados na base da Receita Federal.
                  </p>
                )}
              </div>
            )}

            {/* Aviso de Erro ou Orientação */}
            {cnpjErro && (
              <div className="bg-amber-950/40 border border-amber-600/40 p-2.5 rounded-xl text-[11px] text-amber-200 flex items-center gap-2">
                <AlertCircle size={14} className="text-amber-400 shrink-0" />
                <span>{cnpjErro}</span>
              </div>
            )}

            {/* Nome / Razão Social (preenchido automaticamente ou manual) */}
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">
                {perfil === 'pj' || perfil === 'coop' ? 'Razão Social / Nome da Empresa' : 'Nome Completo'}
              </label>
              <input
                type="text"
                required
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder={perfil === 'pj' ? 'Ex: Metalúrgica Brasil Ltda' : 'Ex: Carlos Silva'}
                className="w-full px-3.5 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-xs placeholder-gray-500 focus:outline-none focus:border-emerald-400"
              />
            </div>

            {/* Telefone / WhatsApp */}
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">
                Telefone / WhatsApp com DDD
              </label>
              <input
                type="text"
                required
                value={telefone}
                onChange={(e) => setTelefone(formatarTelefone(e.target.value))}
                placeholder="(11) 99999-9999"
                className="w-full px-3.5 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-xs placeholder-gray-500 focus:outline-none focus:border-emerald-400 font-mono"
              />
            </div>

            {/* Estado e Cidade */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Estado (UF)</label>
                <select
                  value={uf}
                  onChange={(e) => setUf(e.target.value)}
                  className="w-full px-3 py-2.5 bg-[#142A1B] border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-emerald-400"
                >
                  {ESTADOS_BRASIL.map((st) => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Cidade</label>
                <input
                  type="text"
                  required
                  value={cidade}
                  onChange={(e) => setCidade(e.target.value)}
                  placeholder="Sua cidade"
                  className="w-full px-3.5 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-xs placeholder-gray-500 focus:outline-none focus:border-emerald-400"
                />
              </div>
            </div>

            {/* Botões de Ação */}
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setPasso(1)}
                className="px-4 py-2.5 bg-white/10 text-xs font-semibold text-gray-300 rounded-xl hover:bg-white/15"
              >
                Voltar
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!nome || !documento) {
                    alert('Por favor, preencha o documento e o nome antes de prosseguir.');
                    return;
                  }
                  setPasso(3);
                }}
                className="flex-1 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition active:scale-98"
              >
                <span>Avançar para Acesso</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        )}

        {/* PASSO 3: Dados de Acesso */}
        {passo === 3 && (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">E-mail</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com.br"
                className="w-full px-3.5 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-xs placeholder-gray-500 focus:outline-none focus:border-emerald-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">Senha</label>
              <input
                type="password"
                required
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                placeholder="Mínimo 8 dígitos"
                className="w-full px-3.5 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-xs placeholder-gray-500 focus:outline-none focus:border-emerald-400"
              />
              {/* Barra de Força */}
              <div className="flex gap-1.5 mt-2">
                {[1, 2, 3].map((lvl) => (
                  <div
                    key={lvl}
                    className={`h-1 flex-1 rounded-full transition ${
                      forcaSenha >= lvl ? 'bg-emerald-400' : 'bg-white/10'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">Confirmar Senha</label>
              <input
                type="password"
                required
                value={confirmaSenha}
                onChange={(e) => setConfirmaSenha(e.target.value)}
                placeholder="Repita a senha"
                className="w-full px-3.5 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-xs placeholder-gray-500 focus:outline-none focus:border-emerald-400"
              />
            </div>

            <label className="flex items-start gap-2.5 pt-2 cursor-pointer">
              <input
                type="checkbox"
                checked={termosAceitos}
                onChange={(e) => setTermosAceitos(e.target.checked)}
                className="accent-emerald-500 w-4 h-4 mt-0.5 rounded"
              />
              <span className="text-[11px] text-gray-300 leading-relaxed">
                Declaro que li e concordo com os Termos de Uso e Política de Privacidade da plataforma SucataOn (em conformidade com a LGPD e normas ambientais).
              </span>
            </label>

            <div className="flex gap-2 pt-3">
              <button
                type="button"
                onClick={() => setPasso(2)}
                className="px-4 py-2.5 bg-white/10 text-xs font-semibold text-gray-300 rounded-xl hover:bg-white/15"
              >
                Voltar
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-black text-xs rounded-xl shadow-lg transition flex items-center justify-center gap-1.5 active:scale-98"
              >
                <CheckCircle2 size={16} />
                <span>Finalizar Cadastro Grátis</span>
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
}
