-- ==============================================================================
-- SUCATAON - ESQUEMA DE BANCO DE DADOS POSTGRESQL / SUPABASE
-- ARQUITETURA MULTI-TENANT COM ISOLAMENTO LÓGICO E ROW LEVEL SECURITY (RLS)
-- ==============================================================================

-- 1. Habilitar extensão de UUID
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. Tabela de Perfis de Usuário (vinculada ao auth.users do Supabase)
CREATE TABLE IF NOT EXISTS public.perfis_usuarios (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    nome VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    telefone VARCHAR(20) NOT NULL,
    tipo_perfil VARCHAR(50) NOT NULL CHECK (tipo_perfil IN ('Pessoa Física', 'Empresa', 'Cooperativa', 'Transportador')),
    cpf_cnpj VARCHAR(20) NOT NULL,
    cidade VARCHAR(100) NOT NULL,
    estado_uf CHAR(2) NOT NULL,
    avatar_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Tabela de Empresas (Dados corporativos para perfis PJ, Cooperativas e Transportadores)
CREATE TABLE IF NOT EXISTS public.empresas (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    usuario_id UUID NOT NULL REFERENCES public.perfis_usuarios(id) ON DELETE CASCADE,
    razao_social VARCHAR(255) NOT NULL,
    nome_fantasia VARCHAR(255),
    cnpj VARCHAR(20) UNIQUE NOT NULL,
    inscricao_estadual VARCHAR(50),
    licenca_ambiental_ibama VARCHAR(100), -- Conformidade legal para reciclagem
    verificado BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Tabela de Materiais Metálicos e Recicláveis
CREATE TABLE IF NOT EXISTS public.materiais (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(100) UNIQUE NOT NULL,
    categoria VARCHAR(20) NOT NULL CHECK (categoria IN ('ferroso', 'nao_ferroso')),
    descricao TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Inserção dos materiais padrão
INSERT INTO public.materiais (nome, categoria) VALUES
('Ferro Fundido', 'ferroso'),
('Aço Carbono', 'ferroso'),
('Aço Inox', 'ferroso'),
('Ferro Misto', 'ferroso'),
('Cavaco de Aço', 'ferroso'),
('Cobre', 'nao_ferroso'),
('Alumínio Perfil', 'nao_ferroso'),
('Bronze', 'nao_ferroso'),
('Latão', 'nao_ferroso'),
('Baterias Automotivas', 'nao_ferroso'),
('Chumbo', 'nao_ferroso'),
('Zinco', 'nao_ferroso')
ON CONFLICT (nome) DO NOTHING;

-- 5. Tabela de Cotações Diárias
CREATE TABLE IF NOT EXISTS public.cotacoes_historico (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    material_id INT REFERENCES public.materiais(id) ON DELETE CASCADE,
    preco_kg NUMERIC(10,2) NOT NULL,
    variacao_percentual NUMERIC(5,2) DEFAULT 0.00,
    data_cotacao DATE DEFAULT CURRENT_DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 6. Tabela de Anúncios de Lotes (Venda e Compra)
CREATE TABLE IF NOT EXISTS public.anuncios (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    usuario_id UUID NOT NULL REFERENCES public.perfis_usuarios(id) ON DELETE CASCADE,
    empresa_id UUID REFERENCES public.empresas(id) ON DELETE SET NULL,
    tipo VARCHAR(10) NOT NULL CHECK (tipo IN ('venda', 'compra')),
    material_id INT NOT NULL REFERENCES public.materiais(id),
    titulo VARCHAR(255) NOT NULL,
    descricao TEXT,
    volume_kg NUMERIC(12,2) NOT NULL,
    preco_kg NUMERIC(10,2) NOT NULL,
    estado_material VARCHAR(20) DEFAULT 'Usado' CHECK (estado_material IN ('Novo', 'Usado', 'Qualquer')),
    cidade VARCHAR(100) NOT NULL,
    estado_uf CHAR(2) NOT NULL,
    destaque BOOLEAN DEFAULT FALSE,
    status VARCHAR(20) DEFAULT 'ativo' CHECK (status IN ('ativo', 'pausado', 'expirado', 'vendido')),
    visualizacoes INT DEFAULT 0,
    contatos_leads INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 7. Tabela de Fotos dos Anúncios
CREATE TABLE IF NOT EXISTS public.fotos_anuncio (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    anuncio_id UUID NOT NULL REFERENCES public.anuncios(id) ON DELETE CASCADE,
    url_storage TEXT NOT NULL,
    ordem INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 8. Tabela de Mensagens do Chat Interno
CREATE TABLE IF NOT EXISTS public.mensagens_chat (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    anuncio_id UUID REFERENCES public.anuncios(id) ON DELETE SET NULL,
    remetente_id UUID NOT NULL REFERENCES public.perfis_usuarios(id) ON DELETE CASCADE,
    destinatario_id UUID NOT NULL REFERENCES public.perfis_usuarios(id) ON DELETE CASCADE,
    mensagem TEXT NOT NULL,
    lida BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 9. Tabela de Artigos do Blog (SEO & Inbound Marketing)
CREATE TABLE IF NOT EXISTS public.artigos_blog (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    autor_id UUID NOT NULL REFERENCES public.perfis_usuarios(id) ON DELETE CASCADE,
    titulo VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    resumo VARCHAR(300) NOT NULL,
    conteudo_markdown TEXT NOT NULL,
    categoria VARCHAR(50) NOT NULL CHECK (categoria IN ('Cotação', 'Educação', 'Guias', 'Materiais', 'Gestão')),
    tags TEXT[] DEFAULT '{}',
    destaque BOOLEAN DEFAULT FALSE,
    status VARCHAR(20) DEFAULT 'publicado' CHECK (status IN ('publicado', 'rascunho')),
    visualizacoes INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ==============================================================================
-- ÍNDICES DE PERFORMANCE PARA O MARKETPLACE
-- ==============================================================================
CREATE INDEX IF NOT EXISTS idx_anuncios_status ON public.anuncios(status);
CREATE INDEX IF NOT EXISTS idx_anuncios_material ON public.anuncios(material_id);
CREATE INDEX IF NOT EXISTS idx_anuncios_localizacao ON public.anuncios(estado_uf, cidade);
CREATE INDEX IF NOT EXISTS idx_anuncios_tipo ON public.anuncios(tipo);
CREATE INDEX IF NOT EXISTS idx_mensagens_remetente_destinatario ON public.mensagens_chat(remetente_id, destinatario_id);
CREATE INDEX IF NOT EXISTS idx_blog_slug ON public.artigos_blog(slug);

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS) - SEGURANÇA MULTI-TENANT
-- ==============================================================================

-- Habilita RLS em todas as tabelas
ALTER TABLE public.perfis_usuarios ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.empresas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.anuncios ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fotos_anuncio ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mensagens_chat ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.artigos_blog ENABLE ROW LEVEL SECURITY;

-- Regras para Anúncios:
-- 1. Qualquer visitante (inclusive anônimo) pode visualizar anúncios ATIVOS
CREATE POLICY "Leitura pública de anúncios ativos"
ON public.anuncios FOR SELECT
USING (status = 'ativo');

-- 2. Cada usuário pode visualizar TODOS os seus próprios anúncios (mesmo pausados/expirados)
CREATE POLICY "Usuário visualiza todos os seus anúncios"
ON public.anuncios FOR SELECT
USING (auth.uid() = usuario_id);

-- 3. Apenas o criador pode INSERIR novos anúncios (sem limite de quantidade)
CREATE POLICY "Usuário cria seus próprios anúncios"
ON public.anuncios FOR INSERT
WITH CHECK (auth.uid() = usuario_id);

-- 4. Apenas o criador pode ATUALIZAR seus anúncios
CREATE POLICY "Usuário atualiza apenas seus anúncios"
ON public.anuncios FOR UPDATE
USING (auth.uid() = usuario_id);

-- 5. Apenas o criador pode EXCLUIR seus anúncios
CREATE POLICY "Usuário remove apenas seus anúncios"
ON public.anuncios FOR DELETE
USING (auth.uid() = usuario_id);

-- Regras para Mensagens:
-- Apenas o remetente e o destinatário podem ver as mensagens trocadas entre si
CREATE POLICY "Acesso restrito de mensagens do chat"
ON public.mensagens_chat FOR SELECT
USING (auth.uid() = remetente_id OR auth.uid() = destinatario_id);

CREATE POLICY "Usuário envia mensagem no chat"
ON public.mensagens_chat FOR INSERT
WITH CHECK (auth.uid() = remetente_id);
