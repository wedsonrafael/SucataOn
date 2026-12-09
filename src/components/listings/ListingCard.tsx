import React from 'react';
import Link from 'next/link';
import { Anuncio } from '@/types';
import { Badge } from '@/components/ui/Badge';
import { Tag } from '@/components/ui/Tag';
import { Stars } from '@/components/ui/Stars';
import { CheckCircle2, MapPin, Package, Navigation, MessageCircle } from 'lucide-react';

interface ListingCardProps {
  anuncio: Anuncio;
}

export const ListingCard: React.FC<ListingCardProps> = ({ anuncio }) => {
  const isVenda = anuncio.tipo === 'venda';

  const rawPhone = (anuncio.telefone || '11987654321').replace(/\D/g, '');
  const cleanPhone = rawPhone.startsWith('55') ? rawPhone : `55${rawPhone}`;
  const zapMsg = `Olá ${anuncio.nomeVendedor}! Vi seu anúncio no *SucataOn*: "${anuncio.titulo}" (${anuncio.volume} de ${anuncio.material} a R$ ${anuncio.precoKg}/kg em ${anuncio.localizacao}). Ainda está disponível?`;
  const zapUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(zapMsg)}`;

  return (
    <div className="card-clean relative overflow-hidden bg-white border border-[#E8EFE9] rounded-xl p-5 hover:border-emerald-500/40 transition duration-200 group">
      
      {/* Side Accent Line */}
      <div 
        className={`absolute left-0 top-0 bottom-0 w-1 ${
          isVenda ? 'bg-emerald-500' : 'bg-blue-500'
        }`}
      />

      {/* Destaque Badge */}
      {anuncio.destaque && (
        <div className="absolute top-0 right-0 bg-gradient-to-r from-amber-500 to-amber-600 text-white text-[10px] font-extrabold px-3 py-1 rounded-bl-lg tracking-wider uppercase shadow-xs">
          Destaque
        </div>
      )}

      {/* Header Badges */}
      <div className="flex items-center gap-2 mb-2.5 flex-wrap">
        <Badge tipo={anuncio.tipo} />
        <Tag>{anuncio.material}</Tag>
        {anuncio.estadoMaterial && (
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-gray-100 text-gray-600 border border-gray-200">
            {anuncio.estadoMaterial}
          </span>
        )}
        {anuncio.verificado && (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-800 bg-emerald-100/80 px-2 py-0.5 rounded border border-emerald-200">
            <CheckCircle2 size={11} className="text-emerald-700" />
            Verificado
          </span>
        )}
      </div>

      {/* Title */}
      <Link href={`/anuncio/${anuncio.id}`}>
        <h3 className="text-base font-bold text-gray-900 group-hover:text-emerald-700 transition leading-snug mb-2">
          {anuncio.titulo}
        </h3>
      </Link>

      {/* Meta Specs */}
      <div className="flex items-center gap-4 text-xs text-gray-500 mb-4 flex-wrap">
        <span className="flex items-center gap-1">
          <Package size={14} className="text-gray-400" />
          {anuncio.volume}
        </span>
        <span className="flex items-center gap-1">
          <MapPin size={14} className="text-gray-400" />
          {anuncio.localizacao}
        </span>
        {anuncio.distancia && (
          <span className="flex items-center gap-1 text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded text-[11px]">
            <Navigation size={12} />
            {anuncio.distancia}
          </span>
        )}
      </div>

      {/* Footer / Price & Contact */}
      <div className="flex items-center justify-between pt-3 border-t border-gray-100 mt-2">
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-black text-emerald-800 tracking-tight">
            R$ {anuncio.precoKg}
          </span>
          <span className="text-xs font-semibold text-gray-400">/kg</span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="text-right hidden sm:block">
            <Stars score={anuncio.avaliacao} />
            <p className="text-[10px] text-gray-400 mt-0.5">{anuncio.nomeVendedor}</p>
          </div>

          {/* Botão Rápido de WhatsApp */}
          <a
            href={zapUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Conversar direto no WhatsApp"
            className="p-2 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-lg shadow-sm transition active:scale-95 flex items-center justify-center"
          >
            <MessageCircle size={15} />
          </a>

          <Link
            href={`/anuncio/${anuncio.id}`}
            className="px-3.5 sm:px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold rounded-lg shadow-sm transition active:scale-95"
          >
            Ver Detalhes
          </Link>
        </div>
      </div>

    </div>
  );
};
