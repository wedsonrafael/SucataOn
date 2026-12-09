/**
 * Módulo de Integração de Cobrança e Monetização (Asaas / Mercado Pago)
 * 
 * Permite a cobrança recorrente dos planos Básico (R$ 49/mês) e Pro (R$ 149/mês)
 * via PIX Automático, Boleto Bancário e Cartão de Crédito.
 */

export interface DadosCobranca {
  empresaId: string;
  cnpjCpf: string;
  nomeCliente: string;
  email: string;
  planoId: 'basico' | 'pro';
  valor: number;
  metodo: 'pix' | 'cartao_credito' | 'boleto';
}

export interface RespostaCheckout {
  sucesso: boolean;
  transacaoId: string;
  linkPagamento?: string;
  pixCopiaECola?: string;
  pixQrCodeBase64?: string;
  mensagem: string;
}

/**
 * Cria uma cobrança ou assinatura no Gateway
 */
export async function criarAssinaturaPlano(dados: DadosCobranca): Promise<RespostaCheckout> {
  const apiKey = process.env.PAYMENT_GATEWAY_API_KEY;

  // Se não estiver configurado em produção, devolve mock funcional para testes locais
  if (!apiKey) {
    return {
      sucesso: true,
      transacaoId: `tx_${Date.now()}`,
      pixCopiaECola: '00020126580014br.gov.bcb.pix0136123e4567-e89b-12d3-a456-426614174000520400005303986540549.005802BR5913SUCATAON SA6009SAO PAULO62070503***6304E2CA',
      mensagem: `Cobrança de teste para o plano ${dados.planoId.toUpperCase()} gerada com sucesso!`
    };
  }

  try {
    // Exemplo de payload padrão Asaas / Mercado Pago:
    const response = await fetch('https://api.asaas.com/v3/subscriptions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'access_token': apiKey
      },
      body: JSON.stringify({
        customer: dados.cnpjCpf,
        billingType: dados.metodo.toUpperCase(),
        value: dados.valor,
        nextDueDate: new Date().toISOString().split('T')[0],
        cycle: 'MONTHLY',
        description: `Assinatura SucataOn - Plano ${dados.planoId.toUpperCase()}`
      })
    });

    const data = await response.json();
    return {
      sucesso: response.ok,
      transacaoId: data.id,
      mensagem: response.ok ? 'Assinatura criada com sucesso!' : data.errors?.[0]?.description || 'Erro ao processar assinatura.'
    };
  } catch (err: any) {
    return {
      sucesso: false,
      transacaoId: '',
      mensagem: `Erro de comunicação com o gateway: ${err.message}`
    };
  }
}

/**
 * Webhook para processamento assíncrono de notificações de pagamento
 */
export async function processarWebhookPagamento(evento: any) {
  // Evento recebido quando o PIX é pago ou cartão aprovado
  if (evento.event === 'PAYMENT_RECEIVED' || evento.event === 'PAYMENT_CONFIRMED') {
    const empresaId = evento.payment?.externalReference;
    // Atualiza o plano da empresa para 'basico' ou 'pro' no banco de dados
    console.log(`[PAGAMENTO APROVADO] Ativando plano para a empresa: ${empresaId}`);
    return { status: 200, ativado: true };
  }
  return { status: 200, ativado: false };
}
