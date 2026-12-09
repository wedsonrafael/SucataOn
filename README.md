# ♻️ SucataOn - Marketplace de Sucata e Resíduos Industriais

Plataforma profissional de classificados e intermediação comercial de sucatas e metais recicláveis no Brasil, desenvolvida em **Next.js (App Router), TypeScript e Tailwind CSS**.

---

## 🚀 Como Executar o Projeto Localmente

1. Acesse o diretório do projeto:
   ```bash
   cd sucataon-app
   ```

2. Instale as dependências (já instaladas):
   ```bash
   npm install
   ```

3. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

4. Abra no seu navegador:
   ```
   http://localhost:3000
   ```

Para gerar a versão de produção otimizada:
```bash
npm run build
npm run start
```

---

## 📁 Estrutura de Arquivos Criada

```
sucataon-app/
├── src/
│   ├── app/
│   │   ├── page.tsx               # Marketplace Home (Busca, Filtros, Cotações, Anúncios)
│   │   ├── layout.tsx             # Layout global com Navbar, CotacaoBar e Footer
│   │   ├── globals.css            # Variáveis de tema e utilitários
│   │   ├── anuncio/[id]/page.tsx  # Detalhe do Anúncio (Galeria, Specs, Chat em tempo real)
│   │   ├── publicar/page.tsx      # Wizard em 4 etapas para publicação de lotes
│   │   ├── painel/page.tsx        # Dashboard (Métricas, Meus Anúncios, Chat, Blog CMS com SEO)
│   │   ├── blog/page.tsx          # Hub de Artigos e Cotações do Setor
│   │   ├── blog/[slug]/page.tsx   # Leitura completa do Artigo com H2s e CTA
│   │   ├── login/page.tsx         # Login corporativo e individual
│   │   └── cadastro/page.tsx      # Cadastro inteligente (PF, PJ, Cooperativa, Transportador)
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx         # Barra de navegação com dropdowns de Serviços e Equipamentos
│   │   │   ├── CotacaoBar.tsx     # Ticker de cotações em tempo real (Ferro, Cobre, Alumínio, etc.)
│   │   │   └── Footer.tsx         # Rodapé com links regulatórios (MTR, SINIR, LGPD)
│   │   ├── listings/
│   │   │   ├── ListingCard.tsx    # Card de anúncio com preço/kg, selo verificado e destaque
│   │   │   └── FilterSidebar.tsx  # Filtros por metais ferrosos/não ferrosos, tipo e estado
│   │   └── ui/
│   │       ├── Avatar.tsx         # Avatar com iniciais e cores de perfil
│   │       ├── Badge.tsx          # Badge de Venda / Compra
│   │       ├── Stars.tsx          # Sistema de avaliação de 1 a 5 estrelas
│   │       └── Tag.tsx            # Tags de classificação de materiais
│   ├── data/
│   │   └── mock-data.ts           # Banco de dados inicial realista para testes
│   ├── lib/
│   │   └── payments.ts            # Módulo de integração com Asaas / Mercado Pago (PIX e Cartão)
│   └── types/
│       └── index.ts               # Tipagens estritas do TypeScript
├── supabase/
│   └── schema.sql                 # Script SQL PostgreSQL com tabelas e Row Level Security (RLS)
├── .env.example                   # Modelo de configuração de variáveis de ambiente
└── README.md
```

---

## 🗄️ Banco de Dados (PostgreSQL / Supabase)

O script `supabase/schema.sql` contém a modelagem completa:
* **Tabelas:** `perfis_usuarios`, `empresas`, `materiais`, `cotacoes_historico`, `anuncios`, `fotos_anuncio`, `mensagens_chat`, `artigos_blog`.
* **Multi-tenant Seguro:** Através de **Row Level Security (RLS)**, onde dados privados de mensagens são visíveis apenas para os participantes da conversa e a gestão de anúncios é restrita ao autor (sem limites de publicação).
* **Busca Otimizada:** Índices criados para ordenação por preço, material e geolocalização por estado.

Para rodar no Supabase:
1. Crie um projeto gratuito em [supabase.com](https://supabase.com).
2. Vá até o menu **SQL Editor**.
3. Copie o conteúdo de `supabase/schema.sql` e execute.
4. Preencha as chaves no arquivo `.env.local` com base no `.env.example`.

---

## 🤝 Modelo Aberto (Gratuito e Sem Limites)

Por decisão estratégica de crescimento, a plataforma opera **100% gratuita e sem limite de anúncios ou contatos**, permitindo que empresas, cooperativas e autônomos publiquem livremente e indiquem o SucataOn para seus parceiros comerciais.

*(O módulo `src/lib/payments.ts` permanece disponível como referência arquitetural para futuras funcionalidades opcionais, como destaques pagos ou intermediação logística.)*
