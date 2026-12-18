import type { VercelRequest, VercelResponse } from '@vercel/node'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') return res.status(200).end()
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const d = req.body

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

  return res.status(200).json({ ok: true })
}
