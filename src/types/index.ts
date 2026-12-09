export type TipoAnuncio = 'venda' | 'compra';

export type PerfilUsuario = 'Pessoa Física' | 'Empresa' | 'Cooperativa' | 'Transportador';

export type EstadoMaterial = 'Novo' | 'Usado' | 'Qualquer';

export type CategoriaBlog = 'Cotação' | 'Educação' | 'Guias' | 'Materiais' | 'Gestão';

export interface CotacaoItem {
  material: string;
  precoKg: string;
  variacao: number;
}

export interface Anuncio {
  id: string;
  tipo: TipoAnuncio;
  titulo: string;
  material: string;
  volume: string;
  precoKg: string;
  localizacao: string;
  estadoUf: string;
  cidade: string;
  perfilVendedor: PerfilUsuario;
  destaque: boolean;
  nomeVendedor: string;
  avaliacao: number;
  visualizacoes: number;
  contatos: number;
  verificado: boolean;
  distancia?: string;
  estadoMaterial: EstadoMaterial;
  descricao: string;
  fotos?: string[];
  criadoEm: string;
  telefone?: string;
}

export interface ArtigoBlog {
  id: string;
  slug: string;
  titulo: string;
  resumo: string;
  categoria: CategoriaBlog;
  autor: string;
  data: string;
  tempoLeitura: string;
  destaque: boolean;
  tags: string[];
  conteudo: Array<{
    tipo: 'p' | 'h2' | 'h3';
    texto: string;
  }>;
}

export interface MensagemChat {
  id: string;
  de: string;
  remetenteNome: string;
  mensagem: string;
  horario: string;
  isMinha: boolean;
  naoLida?: boolean;
}

export interface MeuAnuncioItem {
  id: string;
  titulo: string;
  material: string;
  status: 'ativo' | 'pausado' | 'expirado';
  visualizacoes: number;
  contatos: number;
  validade: string;
}
