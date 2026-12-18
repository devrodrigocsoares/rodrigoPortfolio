import type { VercelRequest, VercelResponse } from '@vercel/node'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

const SERVICOS: Record<string, string> = {
  landing: 'Site / Landing Page',
  webapp: 'Aplicativo Web',
  mobile: 'Aplicativo Mobile',
  ia: 'IA / Automação',
  integracao: 'Integração de Sistemas',
  outro: 'Outro',
}

const PRAZO: Record<string, string> = {
  'sem-pressa': 'Sem pressa (3+ meses)',
  '1-3-meses': '1 a 3 meses',
  'ate-1-mes': 'Até 1 mês',
  urgente: 'Urgente',
}

const INVEST: Record<string, string> = {
  combinar: 'A combinar',
  'ate-2k': 'Até R$ 2.000',
  '2k-5k': 'R$ 2.000 a R$ 5.000',
  '5k-10k': 'R$ 5.000 a R$ 10.000',
  'acima-10k': 'Acima de R$ 10.000',
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') return res.status(200).end()
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const d = req.body

  // Save to Supabase
  const { error } = await supabase.from('orcamentos').insert({
    tipo_servico: d.tipoServico,
    nome_projeto: d.nomeProjeto || null,
    descricao: d.descricao,
    problema: d.problema,
    tem_login: d.temLogin === 'sim',
    tem_pagamento: d.temPagamento === 'sim',
    tem_painel: d.temPainel === 'sim',
    referencia: d.referencia || null,
    integracao: d.integracao === 'sim',
    integracao_detalhe: d.integracaoDetalhe || null,
    prazo: d.prazo,
    investimento: d.investimento,
    nome: d.nome,
    whatsapp: d.whatsapp,
    email: d.email || null,
    como_conheceu: d.comoConheceu || null,
    status: 'novo',
  })

  if (error) {
    console.error('Supabase error:', error)
    return res.status(500).json({ error: 'Erro ao salvar' })
  }

  // WhatsApp notification (text only)
  const msg = encodeURIComponent(
    `🔔 *Novo orçamento recebido!*\n\n` +
    `*Cliente:* ${d.nome}\n` +
    `*WhatsApp:* ${d.whatsapp}\n` +
    (d.email ? `*E-mail:* ${d.email}\n` : '') +
    `\n*Projeto:* ${SERVICOS[d.tipoServico] ?? d.tipoServico}\n` +
    (d.nomeProjeto ? `*Nome:* ${d.nomeProjeto}\n` : '') +
    `*Descrição:* ${d.descricao}\n` +
    `\n*Prazo:* ${PRAZO[d.prazo] ?? d.prazo}\n` +
    `*Investimento:* ${INVEST[d.investimento] ?? d.investimento}\n` +
    `\n👉 Ver detalhes completos no painel: https://www.rodrigosoares.dev.br/admin`
  )

  return res.status(200).json({
    ok: true,
    whatsappUrl: `https://wa.me/5588998427392?text=${msg}`,
  })
}
