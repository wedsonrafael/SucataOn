'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Recycle, Mail, Lock, ArrowRight, ShieldCheck } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulação de login com redirecionamento para o Painel
    setTimeout(() => {
      router.push('/painel');
    }, 600);
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4 bg-gradient-to-br from-[#0C1C12] via-[#102417] to-[#142D1C]">
      <div className="w-full max-w-md bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl p-8 shadow-2xl text-white">
        
        {/* Brand Icon */}
        <div className="text-center mb-6">
          <Link href="/" className="inline-flex w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-700 items-center justify-center text-white mb-3 shadow-lg shadow-emerald-900/50">
            <Recycle size={24} />
          </Link>
          <h1 className="text-2xl font-black tracking-tight">Bem-vindo ao SucataOn</h1>
          <p className="text-xs text-gray-400 mt-1">Acesse sua conta para gerenciar anúncios e propostas</p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1.5">
              E-mail corporativo ou pessoal
            </label>
            <div className="relative">
              <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@empresa.com.br"
                className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-xs sm:text-sm placeholder-gray-500 focus:outline-none focus:border-emerald-400 transition"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-gray-300">
                Senha de acesso
              </label>
              <a href="#" className="text-[11px] text-emerald-400 hover:underline">
                Esqueceu a senha?
              </a>
            </div>
            <div className="relative">
              <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="password"
                required
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-xs sm:text-sm placeholder-gray-500 focus:outline-none focus:border-emerald-400 transition"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-extrabold text-xs sm:text-sm rounded-xl shadow-lg shadow-emerald-900/40 transition flex items-center justify-center gap-2 mt-2"
          >
            <span>{loading ? 'Entrando no painel...' : 'Entrar na Conta'}</span>
            <ArrowRight size={16} />
          </button>
        </form>

        {/* Separator & Footer */}
        <div className="mt-8 pt-6 border-t border-white/10 text-center">
          <p className="text-xs text-gray-400">
            Ainda não tem conta?{' '}
            <Link href="/cadastro" className="text-emerald-400 font-bold hover:underline">
              Cadastre-se gratuitamente →
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
}
