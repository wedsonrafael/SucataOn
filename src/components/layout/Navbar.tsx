'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Recycle, 
  ChevronDown, 
  PlusCircle, 
  User, 
  Menu, 
  X,
  Truck,
  Wrench,
  Sparkles
} from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const SERVICOS = [
    { title: 'Coleta e Caçambas', desc: 'Descarte e retirada de entulho metálico' },
    { title: 'Transporte e Logística', desc: 'Frete especializado com MTR/SINIR' },
    { title: 'Desmontagem Industrial', desc: 'Desativação de galpões e maquinários' },
    { title: 'Consultoria Ambiental', desc: 'CADRI, IBAMA e conformidade legal' },
  ];

  const EQUIPAMENTOS = [
    { title: 'Prensas Jacaré e Fardos', desc: 'Compactação de alta tonelagem' },
    { title: 'Guilhotinas e Tesouras', desc: 'Corte de chapas e vigas pesadas' },
    { title: 'Caçambas Estacionárias', desc: 'Modelos roll-on roll-off e brooks' },
    { title: 'Fragmentadoras e Moinhos', desc: 'Trituração de carcaças e motores' },
    { title: 'Empilhadeiras e Garras', desc: 'Movimentação ágil de fardos de metal' },
  ];

  const navLinks = [
    { href: '/', label: 'Anúncios' },
    { href: '/blog', label: 'Blog & Cotações' },
    { href: '/publicar', label: 'Publicar' },
    { href: '/painel', label: 'Meu Painel' },
  ];

  return (
    <nav className="bg-[#0C1C12] border-b border-[#1A3A22] text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div className="flex items-center gap-8">
            <Link 
              href="/" 
              className="flex items-center gap-2.5 font-extrabold text-xl tracking-tight text-white hover:opacity-95 transition"
            >
              <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-emerald-700 flex items-center justify-center text-white shadow-md shadow-emerald-900/40">
                <Recycle size={18} className="animate-spin-slow" />
              </span>
              <span>
                Sucata<span className="text-emerald-400">On</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                      isActive
                        ? 'bg-white/10 text-white font-semibold'
                        : 'text-gray-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}

              {/* Dropdown Serviços */}
              <div className="relative">
                <button
                  onClick={() => setMenuOpen(menuOpen === 'servicos' ? null : 'servicos')}
                  className="px-3 py-1.5 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 flex items-center gap-1 transition"
                >
                  <Truck size={15} className="text-emerald-400" />
                  <span>Serviços</span>
                  <ChevronDown size={13} className={`transition-transform duration-200 ${menuOpen === 'servicos' ? 'rotate-180' : ''}`} />
                </button>
                {menuOpen === 'servicos' && (
                  <div className="absolute left-0 mt-2 w-72 bg-[#142A1B] border border-emerald-900/60 rounded-xl p-2 shadow-2xl z-50">
                    <p className="text-[10px] uppercase font-bold tracking-wider text-emerald-400/70 px-3 py-1">
                      Serviços para Reciclagem
                    </p>
                    {SERVICOS.map((item) => (
                      <div
                        key={item.title}
                        onClick={() => setMenuOpen(null)}
                        className="p-2.5 hover:bg-white/5 rounded-lg cursor-pointer transition"
                      >
                        <p className="text-sm font-semibold text-gray-100">{item.title}</p>
                        <p className="text-xs text-gray-400">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Dropdown Equipamentos */}
              <div className="relative">
                <button
                  onClick={() => setMenuOpen(menuOpen === 'equips' ? null : 'equips')}
                  className="px-3 py-1.5 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 flex items-center gap-1 transition"
                >
                  <Wrench size={15} className="text-emerald-400" />
                  <span>Equipamentos</span>
                  <ChevronDown size={13} className={`transition-transform duration-200 ${menuOpen === 'equips' ? 'rotate-180' : ''}`} />
                </button>
                {menuOpen === 'equips' && (
                  <div className="absolute left-0 mt-2 w-72 bg-[#142A1B] border border-emerald-900/60 rounded-xl p-2 shadow-2xl z-50">
                    <p className="text-[10px] uppercase font-bold tracking-wider text-emerald-400/70 px-3 py-1">
                      Máquinas e Pátio
                    </p>
                    {EQUIPAMENTOS.map((item) => (
                      <div
                        key={item.title}
                        onClick={() => setMenuOpen(null)}
                        className="p-2.5 hover:bg-white/5 rounded-lg cursor-pointer transition"
                      >
                        <p className="text-sm font-semibold text-gray-100">{item.title}</p>
                        <p className="text-xs text-gray-400">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>
          </div>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/login"
              className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-gray-200 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg border border-white/10 transition"
            >
              <User size={15} />
              <span>Entrar</span>
            </Link>
            <Link
              href="/publicar"
              className="flex items-center gap-1.5 px-4 py-2 text-sm font-bold text-white bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 rounded-lg shadow-lg shadow-emerald-600/30 transition transform active:scale-95"
            >
              <PlusCircle size={16} />
              <span>Publicar Grátis</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#102417] border-b border-emerald-900/50 px-4 pt-3 pb-6 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-200 hover:bg-white/10"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-4 border-t border-emerald-900/40 flex flex-col gap-2">
            <Link
              href="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2.5 rounded-lg border border-white/10 bg-white/5 text-gray-200 text-sm font-semibold"
            >
              Entrar na conta
            </Link>
            <Link
              href="/publicar"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2.5 rounded-lg bg-emerald-600 text-white text-sm font-bold shadow-md"
            >
              + Publicar anúncio grátis
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
