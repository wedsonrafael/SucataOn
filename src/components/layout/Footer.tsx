'use client';

import React from 'react';
import Link from 'next/link';
import { Recycle, ShieldCheck, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0C1C12] text-gray-300 pt-14 pb-8 border-t border-[#183620] mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Col */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2.5 font-extrabold text-xl text-white">
              <span className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-white">
                <Recycle size={18} />
              </span>
              <span>
                Sucata<span className="text-emerald-400">On</span>
              </span>
            </Link>
            <p className="text-xs text-gray-400 leading-relaxed">
              O ecossistema digital que conecta geradores de resíduos, ferros-velhos, transportadores e siderúrgicas para negociar metais com segurança e valorização justa.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold bg-emerald-950/60 p-2.5 rounded-lg border border-emerald-800/50">
              <ShieldCheck size={16} />
              <span>Conformidade com MTR/SINIR e Política Nacional de Resíduos Sólidos</span>
            </div>
          </div>

          {/* Links 1 */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Materiais
            </h4>
            <ul className="space-y-2 text-xs">
              <li><Link href="/?mat=Ferro" className="hover:text-emerald-400 transition">Sucata de Ferro e Aço</Link></li>
              <li><Link href="/?mat=Cobre" className="hover:text-emerald-400 transition">Cobre Mel e Queimado</Link></li>
              <li><Link href="/?mat=Alumínio" className="hover:text-emerald-400 transition">Alumínio Perfil e Estamparia</Link></li>
              <li><Link href="/?mat=Aço+Inox" className="hover:text-emerald-400 transition">Aço Inox 304 e 316</Link></li>
              <li><Link href="/?mat=Baterias+Automotivas" className="hover:text-emerald-400 transition">Baterias Chumbo-Ácido</Link></li>
              <li><Link href="/?mat=Bronze" className="hover:text-emerald-400 transition">Bronze e Latão Usinado</Link></li>
            </ul>
          </div>

          {/* Links 2 */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Plataforma
            </h4>
            <ul className="space-y-2 text-xs">
              <li><Link href="/publicar" className="hover:text-emerald-400 transition">Publicar Anúncio Grátis</Link></li>
              <li><Link href="/blog" className="hover:text-emerald-400 transition">Tabela de Cotações Diárias</Link></li>
              <li><Link href="/painel" className="hover:text-emerald-400 transition">Painel do Anunciante</Link></li>
              <li><Link href="/cadastro" className="hover:text-emerald-400 transition">Cadastrar como Cooperativa ou Transportador</Link></li>
              <li><Link href="/publicar" className="hover:text-emerald-400 transition">Anúncios Gratuitos e Ilimitados</Link></li>
            </ul>
          </div>

          {/* Contact Col */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Atendimento e Segurança
            </h4>
            <ul className="space-y-3 text-xs">
              <li className="flex items-center gap-2">
                <Mail size={15} className="text-emerald-400" />
                <span>contato@sucataon.com.br</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={15} className="text-emerald-400" />
                <span>(11) 4002-8922 / WhatsApp</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={15} className="text-emerald-400 shrink-0 mt-0.5" />
                <span>Av. Paulista, 1000 - São Paulo, SP - Brasil</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© 2026 SucataOn Tecnologia S.A. Todos os direitos reservados. CNPJ 00.000.000/0001-00</p>
          <div className="flex gap-4">
            <Link href="/" className="hover:text-gray-300">Termos de Uso</Link>
            <Link href="/" className="hover:text-gray-300">Privacidade (LGPD)</Link>
            <Link href="/" className="hover:text-gray-300">Regulamentação Ambiental</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
