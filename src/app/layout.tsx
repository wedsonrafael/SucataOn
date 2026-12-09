import type { Metadata } from 'next';
import { Suspense } from 'react';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import CotacaoBar from '@/components/layout/CotacaoBar';
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'SucataOn | O Maior Marketplace de Sucata e Metais do Brasil',
  description: 'Compre e venda sucata ferrosa e não ferrosa com segurança. Cotações atualizadas de ferro, cobre, alumínio e aço em tempo real.',
  keywords: 'sucata, reciclagem, comprar sucata, vender sucata, cotação cobre, cotação ferro, resíduos metálicos',
  authors: [{ name: 'SucataOn' }],
  openGraph: {
    title: 'SucataOn | Marketplace de Sucata e Metais',
    description: 'Conectando indústrias, ferros-velhos e recicladores em todo o Brasil.',
    siteName: 'SucataOn',
    locale: 'pt_BR',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen flex flex-col bg-[#F0F4F1] text-[#111827]">
        <Suspense fallback={<div className="h-16 bg-[#0C1C12]" />}>
          <Navbar />
        </Suspense>
        <CotacaoBar />
        <main className="flex-1">
          <Suspense fallback={<div className="p-8 text-center text-xs text-gray-500">Carregando dados...</div>}>
            {children}
          </Suspense>
        </main>
        <Footer />
      </body>
    </html>
  );
}
