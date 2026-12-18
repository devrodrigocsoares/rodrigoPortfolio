import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { LogOut, RefreshCw, ChevronDown, ChevronUp, Eye } from 'lucide-react'

// ─── Types ───────────────────────────────────────────────────────────────────

interface Orcamento {
  id: string
  created_at: string
  tipo_servico: string
  nome_projeto: string | null
  descricao: string
  problema: string
  tem_login: boolean
  tem_pagamento: boolean
  tem_painel: boolean
  referencia: string | null
  integracao: boolean
  integracao_detalhe: string | null
  prazo: string
  investimento: string
  nome: string
  whatsapp: string
  email: string | null
  como_conheceu: string | null
  status: string
}

// ─── Maps ─────────────────────────────────────────────────────────────────────

const SERVICO_LABEL: Record<string, string> = {
  landing: 'Site / Landing Page',
  webapp: 'Aplicativo Web',
  mobile: 'Aplicativo Mobile',
  ia: 'IA / Automação',
  integracao: 'Integração de Sistemas',
  outro: 'Outro',
}

const PRAZO_LABEL: Record<string, string> = {
  'sem-pressa': 'Sem pressa',
  '1-3-meses': '1 a 3 meses',
  'ate-1-mes': 'Até 1 mês',
  urgente: 'Urgente',
}

const INVEST_LABEL: Record<string, string> = {
  combinar: 'A combinar',
  'ate-2k': 'Até R$ 2.000',
  '2k-5k': 'R$ 2.000 – R$ 5.000',
  '5k-10k': 'R$ 5.000 – R$ 10.000',
  'acima-10k': 'Acima de R$ 10.000',
}

const STATUS_OPTS = ['novo', 'visualizado', 'em andamento', 'proposta enviada', 'concluído', 'cancelado']

const STATUS_COLOR: Record<string, string> = {
  novo: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
  visualizado: 'bg-purple-500/15 text-purple-400 border-purple-500/30',
  'em andamento': 'bg-yellow-500/15 text-yellow-400 border-yellow-500/30',
  'proposta enviada': 'bg-orange-500/15 text-orange-400 border-orange-500/30',
  concluído: 'bg-green-500/15 text-green-400 border-green-500/30',
  cancelado: 'bg-red-500/15 text-red-400 border-red-500/30',
}

// ─── Components ───────────────────────────────────────────────────────────────

function Badge({ status }: { status: string }) {
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize ${STATUS_COLOR[status] ?? 'bg-gray-500/15 text-gray-400 border-gray-500/30'}`}>
      {status}
    </span>
  )
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  if (!value && value !== false) return null
  return (
    <div className="flex gap-4">
      <span className="w-40 shrink-0 text-xs text-white/40">{label}</span>
      <span className="text-sm text-white/80">{String(value)}</span>
    </div>
  )
}

function Card({ o, token, onUpdate }: { o: Orcamento; token: string; onUpdate: () => void }) {
  const [open, setOpen] = useState(false)
  const [status, setStatus] = useState(o.status)
  const [saving, setSaving] = useState(false)

  const updateStatus = async (next: string) => {
    setSaving(true)
    setStatus(next)
    await fetch('/api/orcamentos', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ id: o.id, status: next }),
    })
    setSaving(false)
    onUpdate()
  }

  const date = new Date(o.created_at).toLocaleDateString('pt-BR', {
    day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit',
  })

  return (
    <div className="rounded-2xl border border-white/8 bg-white/4 overflow-hidden">
      {/* Header row */}
      <div className="flex items-center gap-4 px-5 py-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 flex-wrap">
            <p className="font-semibold text-white truncate">{o.nome}</p>
            <Badge status={status} />
            {status === 'novo' && (
              <span className="h-2 w-2 rounded-full bg-blue-400 animate-pulse" />
            )}
          </div>
          <p className="mt-0.5 text-xs text-white/40">
            {SERVICO_LABEL[o.tipo_servico] ?? o.tipo_servico} · {date}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={`https://wa.me/${o.whatsapp.replace(/\D/g, '')}`}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-white/10 px-3 py-1.5 text-xs text-white/60 transition-colors hover:border-green-500/50 hover:text-green-400"
          >
            WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setOpen(v => !v)}
            className="rounded-lg border border-white/10 p-1.5 text-white/40 transition-colors hover:border-white/30 hover:text-white"
          >
            {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        </div>
      </div>

      {/* Detail panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-white/8"
          >
            <div className="grid gap-6 px-5 py-5 sm:grid-cols-2">
              {/* Contact */}
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-widest text-white/30">Contato</p>
                <Row label="Nome" value={o.nome} />
                <Row label="WhatsApp" value={o.whatsapp} />
                <Row label="E-mail" value={o.email} />
                <Row label="Como conheceu" value={o.como_conheceu} />
              </div>

              {/* Project */}
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-widest text-white/30">Projeto</p>
                <Row label="Tipo" value={SERVICO_LABEL[o.tipo_servico] ?? o.tipo_servico} />
                <Row label="Nome" value={o.nome_projeto} />
                <Row label="Descrição" value={o.descricao} />
                <Row label="Objetivo" value={o.problema} />
              </div>

              {/* Technical */}
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-widest text-white/30">Requisitos</p>
                <Row label="Login/cadastro" value={o.tem_login ? 'Sim' : 'Não'} />
                <Row label="Pagamento" value={o.tem_pagamento ? 'Sim' : 'Não'} />
                <Row label="Painel admin" value={o.tem_painel ? 'Sim' : 'Não'} />
                <Row label="Referência" value={o.referencia} />
                <Row label="Integração" value={o.integracao ? `Sim — ${o.integracao_detalhe ?? ''}` : 'Não'} />
              </div>

              {/* Timeline */}
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-widest text-white/30">Prazo e valor</p>
                <Row label="Prazo" value={PRAZO_LABEL[o.prazo] ?? o.prazo} />
                <Row label="Investimento" value={INVEST_LABEL[o.investimento] ?? o.investimento} />
              </div>
            </div>

            {/* Status changer */}
            <div className="border-t border-white/8 px-5 py-4">
              <p className="mb-2 text-xs text-white/40">Alterar status</p>
              <div className="flex flex-wrap gap-2">
                {STATUS_OPTS.map(s => (
                  <button
                    key={s}
                    type="button"
                    disabled={saving}
                    onClick={() => updateStatus(s)}
                    className={`rounded-full border px-3 py-1 text-xs font-medium capitalize transition-all ${
                      status === s
                        ? STATUS_COLOR[s] ?? 'bg-white/10 text-white border-white/20'
                        : 'border-white/10 text-white/40 hover:border-white/30 hover:text-white/70'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// ─── Login ────────────────────────────────────────────────────────────────────

function Login({ onLogin }: { onLogin: (token: string) => void }) {
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    const res = await fetch('/api/orcamentos', {
      headers: { Authorization: `Bearer ${password}` },
    })
    if (res.ok) {
      sessionStorage.setItem('admin_token', password)
      onLogin(password)
    } else if (res.status === 401) {
      setError('Senha incorreta')
      setTimeout(() => setError(''), 3000)
    } else {
      const json = await res.json().catch(() => ({})) as { error?: string }
      setError(`Erro do servidor: ${json.error ?? res.status}`)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0B0E1A]">
      <motion.form
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        onSubmit={submit}
        className="w-full max-w-sm space-y-4 rounded-2xl border border-white/8 bg-white/4 p-8"
      >
        <div className="mb-6 text-center">
          <p className="text-xs font-mono text-white/30">rodrigosoares.dev.br</p>
          <h1 className="mt-1 text-xl font-bold text-white">Painel Admin</h1>
        </div>
        <div className="relative">
          <input
            type={show ? 'text' : 'password'}
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Senha de acesso"
            className={`w-full rounded-xl border px-4 py-3 pr-12 text-sm text-white outline-none transition-all ${
              error
                ? 'border-red-500/50 bg-red-500/5'
                : 'border-white/10 bg-white/5 focus:border-blue-500/50'
            }`}
          />
          <button
            type="button"
            onClick={() => setShow(v => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-white/30 hover:text-white/70 transition-colors"
          >
            {show ? 'ocultar' : 'mostrar'}
          </button>
        </div>
        {error && <p className="text-xs text-red-400">{error}</p>}
        <button
          type="submit"
          className="w-full rounded-xl bg-blue-600 py-3 text-sm font-medium text-white transition-all hover:bg-blue-500 active:scale-[0.98]"
        >
          Entrar
        </button>
      </motion.form>
    </div>
  )
}

// ─── Main ─────────────────────────────────────────────────────────────────────

export function Admin() {
  const [token, setToken] = useState(() => sessionStorage.getItem('admin_token') ?? '')
  const [data, setData] = useState<Orcamento[]>([])
  const [loading, setLoading] = useState(false)
  const [filter, setFilter] = useState('todos')

  const load = useCallback(async (t: string) => {
    setLoading(true)
    const res = await fetch('/api/orcamentos', {
      headers: { Authorization: `Bearer ${t}` },
    })
    if (res.ok) setData(await res.json())
    setLoading(false)
  }, [])

  useEffect(() => {
    if (token) load(token)
  }, [token, load])

  const logout = () => {
    sessionStorage.removeItem('admin_token')
    setToken('')
    setData([])
  }

  if (!token) return <Login onLogin={t => { setToken(t); load(t) }} />

  const counts = data.reduce((acc, o) => {
    acc[o.status] = (acc[o.status] ?? 0) + 1
    return acc
  }, {} as Record<string, number>)

  const filtered = filter === 'todos' ? data : data.filter(o => o.status === filter)

  return (
    <div className="min-h-screen bg-[#0B0E1A] text-white">
      {/* Header */}
      <div className="border-b border-white/8 px-6 py-4">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <div>
            <p className="text-xs font-mono text-white/30">rodrigosoares.dev.br</p>
            <h1 className="text-lg font-bold text-white">Orçamentos</h1>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => load(token)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-xs text-white/50 transition-colors hover:border-white/30 hover:text-white disabled:opacity-40"
            >
              <RefreshCw size={13} className={loading ? 'animate-spin' : ''} />
              Atualizar
            </button>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-xs text-white/50 transition-colors hover:border-red-500/40 hover:text-red-400"
            >
              <LogOut size={13} /> Sair
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-6 py-8">
        {/* Stats */}
        <div className="mb-6 flex flex-wrap gap-3">
          {[
            { key: 'todos', label: 'Todos', count: data.length },
            { key: 'novo', label: 'Novos', count: counts['novo'] ?? 0 },
            { key: 'em andamento', label: 'Em andamento', count: counts['em andamento'] ?? 0 },
            { key: 'concluído', label: 'Concluídos', count: counts['concluído'] ?? 0 },
          ].map(({ key, label, count }) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`rounded-xl border px-4 py-2 text-sm transition-all ${
                filter === key
                  ? 'border-blue-500/50 bg-blue-500/10 text-blue-400'
                  : 'border-white/8 bg-white/4 text-white/50 hover:border-white/20 hover:text-white/80'
              }`}
            >
              {label} <span className="ml-1 opacity-60">{count}</span>
            </button>
          ))}
        </div>

        {/* List */}
        {loading ? (
          <div className="flex items-center justify-center py-20 text-white/30">
            <RefreshCw size={20} className="animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-2 py-20 text-white/30">
            <Eye size={28} />
            <p className="text-sm">Nenhum orçamento encontrado</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map(o => (
              <Card key={o.id} o={o} token={token} onUpdate={() => load(token)} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
