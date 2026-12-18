import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LogOut, RefreshCw, Eye, EyeOff, X, ChevronRight,
  Inbox, Clock, Zap, CheckCircle, ArrowUpRight, Circle,
} from 'lucide-react'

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
  mobile: 'App Mobile',
  ia: 'IA / Automação',
  integracao: 'Integração',
  outro: 'Outro',
}

const PRAZO_LABEL: Record<string, string> = {
  'sem-pressa': 'Sem pressa',
  '1-3-meses': '1 – 3 meses',
  'ate-1-mes': 'Até 1 mês',
  urgente: 'Urgente',
}

const INVEST_LABEL: Record<string, string> = {
  combinar: 'A combinar',
  'ate-2k': 'Até R$ 2.000',
  '2k-5k': 'R$ 2k – 5k',
  '5k-10k': 'R$ 5k – 10k',
  'acima-10k': 'Acima de R$ 10k',
}

const STATUS_OPTS = [
  'novo',
  'visualizado',
  'em andamento',
  'proposta enviada',
  'concluído',
  'cancelado',
]

const STATUS_META: Record<string, { color: string; dot: string }> = {
  novo:              { color: 'bg-blue-500/10 text-blue-400 ring-blue-500/20',    dot: 'bg-blue-400' },
  visualizado:       { color: 'bg-violet-500/10 text-violet-400 ring-violet-500/20', dot: 'bg-violet-400' },
  'em andamento':    { color: 'bg-amber-500/10 text-amber-400 ring-amber-500/20', dot: 'bg-amber-400' },
  'proposta enviada':{ color: 'bg-orange-500/10 text-orange-400 ring-orange-500/20', dot: 'bg-orange-400' },
  concluído:         { color: 'bg-emerald-500/10 text-emerald-400 ring-emerald-500/20', dot: 'bg-emerald-400' },
  cancelado:         { color: 'bg-red-500/10 text-red-400 ring-red-500/20',       dot: 'bg-red-400' },
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function Badge({ status }: { status: string }) {
  const m = STATUS_META[status] ?? { color: 'bg-white/5 text-white/40 ring-white/10', dot: 'bg-white/40' }
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset capitalize ${m.color}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${m.dot}`} />
      {status}
    </span>
  )
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('pt-BR', {
    day: '2-digit', month: 'short', year: 'numeric',
  })
}

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime()
  const m = Math.floor(diff / 60000)
  if (m < 1) return 'agora'
  if (m < 60) return `${m}m atrás`
  const h = Math.floor(m / 60)
  if (h < 24) return `${h}h atrás`
  return `${Math.floor(h / 24)}d atrás`
}

// ─── Detail Panel ─────────────────────────────────────────────────────────────

function DetailPanel({
  o, token, onClose, onUpdate,
}: {
  o: Orcamento; token: string; onClose: () => void; onUpdate: () => void
}) {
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

  const Field = ({ label, value }: { label: string; value?: string | boolean | null }) => {
    if (value === null || value === undefined || value === '') return null
    const display = typeof value === 'boolean' ? (value ? 'Sim' : 'Não') : value
    return (
      <div className="py-3 border-b border-white/5 last:border-0">
        <p className="text-[11px] uppercase tracking-wider text-white/30 mb-0.5">{label}</p>
        <p className="text-sm text-white/80">{display}</p>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ x: 24, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 24, opacity: 0 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="flex h-full flex-col overflow-hidden border-l border-white/8 bg-[#0d1017] w-[380px] shrink-0"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4 px-5 pt-5 pb-4 border-b border-white/8">
        <div>
          <p className="font-semibold text-white">{o.nome}</p>
          <p className="text-xs text-white/40 mt-0.5">{formatDate(o.created_at)} · {SERVICO_LABEL[o.tipo_servico] ?? o.tipo_servico}</p>
        </div>
        <button onClick={onClose} className="mt-0.5 rounded-lg p-1.5 text-white/30 hover:bg-white/5 hover:text-white/70 transition-colors">
          <X size={16} />
        </button>
      </div>

      {/* Status */}
      <div className="px-5 py-4 border-b border-white/8">
        <p className="text-[11px] uppercase tracking-wider text-white/30 mb-2">Status</p>
        <div className="flex flex-wrap gap-1.5">
          {STATUS_OPTS.map(s => (
            <button
              key={s}
              type="button"
              disabled={saving}
              onClick={() => updateStatus(s)}
              className={`rounded-full px-3 py-1 text-xs font-medium capitalize ring-1 ring-inset transition-all ${
                status === s
                  ? (STATUS_META[s]?.color ?? 'bg-white/10 text-white ring-white/20')
                  : 'bg-transparent text-white/30 ring-white/8 hover:text-white/60 hover:ring-white/20'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto px-5 py-2">
        <p className="text-[11px] uppercase tracking-wider text-white/30 py-3">Contato</p>
        <Field label="Nome" value={o.nome} />
        <Field label="WhatsApp" value={o.whatsapp} />
        <Field label="E-mail" value={o.email} />
        <Field label="Como conheceu" value={o.como_conheceu} />

        <p className="text-[11px] uppercase tracking-wider text-white/30 pt-5 pb-3">Projeto</p>
        <Field label="Tipo" value={SERVICO_LABEL[o.tipo_servico] ?? o.tipo_servico} />
        <Field label="Nome do projeto" value={o.nome_projeto} />
        <Field label="Descrição" value={o.descricao} />
        <Field label="Objetivo" value={o.problema} />

        <p className="text-[11px] uppercase tracking-wider text-white/30 pt-5 pb-3">Requisitos</p>
        <Field label="Login / cadastro" value={o.tem_login} />
        <Field label="Pagamento online" value={o.tem_pagamento} />
        <Field label="Painel administrativo" value={o.tem_painel} />
        <Field label="Referência visual" value={o.referencia} />
        <Field label="Integração" value={o.integracao ? `Sim — ${o.integracao_detalhe ?? ''}` : 'Não'} />

        <p className="text-[11px] uppercase tracking-wider text-white/30 pt-5 pb-3">Prazo e valor</p>
        <Field label="Prazo" value={PRAZO_LABEL[o.prazo] ?? o.prazo} />
        <Field label="Investimento" value={INVEST_LABEL[o.investimento] ?? o.investimento} />
      </div>

      {/* Actions */}
      <div className="px-5 py-4 border-t border-white/8">
        <a
          href={`https://wa.me/${o.whatsapp.replace(/\D/g, '')}`}
          target="_blank"
          rel="noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500/10 py-2.5 text-sm font-medium text-emerald-400 ring-1 ring-inset ring-emerald-500/20 transition-all hover:bg-emerald-500/15"
        >
          Abrir WhatsApp <ArrowUpRight size={14} />
        </a>
      </div>
    </motion.div>
  )
}

// ─── Row ──────────────────────────────────────────────────────────────────────

function Row({
  o, selected, onClick,
}: {
  o: Orcamento; selected: boolean; onClick: () => void
}) {
  return (
    <motion.tr
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      onClick={onClick}
      className={`group cursor-pointer border-b border-white/5 transition-colors ${
        selected ? 'bg-white/5' : 'hover:bg-white/3'
      }`}
    >
      <td className="py-3.5 pl-6 pr-4">
        <div className="flex items-center gap-3">
          {o.status === 'novo' && (
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400 ring-2 ring-blue-400/30" />
          )}
          <div>
            <p className="text-sm font-medium text-white/90">{o.nome}</p>
            <p className="text-xs text-white/35 mt-0.5">{o.email ?? o.whatsapp}</p>
          </div>
        </div>
      </td>
      <td className="py-3.5 px-4 hidden md:table-cell">
        <p className="text-sm text-white/50">{SERVICO_LABEL[o.tipo_servico] ?? o.tipo_servico}</p>
        {o.nome_projeto && <p className="text-xs text-white/25 mt-0.5 truncate max-w-[180px]">{o.nome_projeto}</p>}
      </td>
      <td className="py-3.5 px-4 hidden lg:table-cell">
        <p className="text-sm text-white/50">{INVEST_LABEL[o.investimento] ?? o.investimento}</p>
        <p className="text-xs text-white/25 mt-0.5">{PRAZO_LABEL[o.prazo] ?? o.prazo}</p>
      </td>
      <td className="py-3.5 px-4">
        <Badge status={o.status} />
      </td>
      <td className="py-3.5 pl-4 pr-6 text-right hidden sm:table-cell">
        <p className="text-xs text-white/30">{timeAgo(o.created_at)}</p>
      </td>
      <td className="py-3.5 pr-4">
        <ChevronRight size={14} className="text-white/20 group-hover:text-white/40 transition-colors" />
      </td>
    </motion.tr>
  )
}

// ─── Login ────────────────────────────────────────────────────────────────────

function Login({ onLogin }: { onLogin: (token: string) => void }) {
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    const res = await fetch('/api/orcamentos', {
      headers: { Authorization: `Bearer ${password}` },
    })
    setLoading(false)
    if (res.ok) {
      sessionStorage.setItem('admin_token', password)
      onLogin(password)
    } else if (res.status === 401) {
      setError('Senha incorreta')
    } else {
      const json = await res.json().catch(() => ({})) as { error?: string }
      setError(`Erro: ${json.error ?? res.status}`)
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#080a12] px-4">
      {/* Grid background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: 'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)', backgroundSize: '48px 48px' }}
      />

      {/* Glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/8 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-sm"
      >
        {/* Logo */}
        <div className="mb-8 text-center">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-white/10 mb-4">
            <span className="text-lg font-bold text-white">R</span>
          </div>
          <h1 className="text-xl font-semibold text-white">Painel Admin</h1>
          <p className="mt-1 text-sm text-white/35">rodrigosoares.dev.br</p>
        </div>

        {/* Card */}
        <div className="rounded-2xl bg-white/[0.03] p-6 ring-1 ring-white/8 backdrop-blur-sm">
          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-white/40">Senha de acesso</label>
              <div className="relative">
                <input
                  type={show ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  autoFocus
                  className={`w-full rounded-xl bg-white/5 px-4 py-3 pr-20 text-sm text-white placeholder:text-white/15 outline-none ring-1 transition-all ${
                    error ? 'ring-red-500/50' : 'ring-white/8 focus:ring-blue-500/50'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShow(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 text-[11px] text-white/25 hover:text-white/50 transition-colors"
                >
                  {show ? <EyeOff size={13} /> : <Eye size={13} />}
                  {show ? 'ocultar' : 'mostrar'}
                </button>
              </div>
              <AnimatePresence>
                {error && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-2 text-xs text-red-400"
                  >
                    {error}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <button
              type="submit"
              disabled={loading || !password}
              className="relative w-full overflow-hidden rounded-xl bg-blue-600 py-3 text-sm font-medium text-white transition-all hover:bg-blue-500 active:scale-[0.98] disabled:opacity-40 disabled:pointer-events-none"
            >
              {loading ? (
                <span className="inline-flex items-center gap-2">
                  <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Verificando...
                </span>
              ) : 'Entrar'}
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  )
}

// ─── Main ─────────────────────────────────────────────────────────────────────

export function Admin() {
  const [token, setToken] = useState(() => sessionStorage.getItem('admin_token') ?? '')
  const [data, setData] = useState<Orcamento[]>([])
  const [loading, setLoading] = useState(false)
  const [filter, setFilter] = useState('todos')
  const [selected, setSelected] = useState<Orcamento | null>(null)

  const load = useCallback(async (t: string) => {
    setLoading(true)
    const res = await fetch('/api/orcamentos', {
      headers: { Authorization: `Bearer ${t}` },
    })
    if (res.ok) setData(await res.json())
    setLoading(false)
  }, [])

  useEffect(() => { if (token) load(token) }, [token, load])

  const logout = () => {
    sessionStorage.removeItem('admin_token')
    setToken('')
    setData([])
    setSelected(null)
  }

  if (!token) return <Login onLogin={t => { setToken(t); load(t) }} />

  const counts = {
    total: data.length,
    novo: data.filter(o => o.status === 'novo').length,
    andamento: data.filter(o => o.status === 'em andamento').length,
    concluido: data.filter(o => o.status === 'concluído').length,
  }

  const filtered = filter === 'todos' ? data : data.filter(o => o.status === filter)

  const STATS = [
    { label: 'Total', value: counts.total, icon: Inbox, color: 'text-white/60' },
    { label: 'Novos', value: counts.novo, icon: Circle, color: 'text-blue-400' },
    { label: 'Em andamento', value: counts.andamento, icon: Zap, color: 'text-amber-400' },
    { label: 'Concluídos', value: counts.concluido, icon: CheckCircle, color: 'text-emerald-400' },
  ]

  const FILTERS = [
    { key: 'todos', label: 'Todos' },
    { key: 'novo', label: 'Novos' },
    { key: 'visualizado', label: 'Visualizados' },
    { key: 'em andamento', label: 'Em andamento' },
    { key: 'proposta enviada', label: 'Proposta enviada' },
    { key: 'concluído', label: 'Concluídos' },
    { key: 'cancelado', label: 'Cancelados' },
  ]

  return (
    <div className="flex h-screen flex-col bg-[#080a12] text-white overflow-hidden">

      {/* Top bar */}
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-white/6 px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/5 ring-1 ring-white/10 text-xs font-bold">R</div>
          <span className="text-sm font-medium text-white/70">Admin</span>
          <span className="text-white/15">/</span>
          <span className="text-sm text-white/40">Orçamentos</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => load(token)}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs text-white/40 transition-colors hover:bg-white/5 hover:text-white/70 disabled:opacity-40"
          >
            <RefreshCw size={12} className={loading ? 'animate-spin' : ''} />
            Atualizar
          </button>
          <button
            onClick={logout}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs text-white/40 transition-colors hover:bg-white/5 hover:text-red-400"
          >
            <LogOut size={12} /> Sair
          </button>
        </div>
      </header>

      {/* Stats */}
      <div className="flex shrink-0 items-center gap-px border-b border-white/6 px-6">
        {STATS.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="flex items-center gap-3 py-4 pr-8">
            <Icon size={15} className={color} />
            <div>
              <p className="text-xl font-semibold leading-none text-white">{value}</p>
              <p className="mt-0.5 text-[11px] text-white/30">{label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">

        {/* Left: list */}
        <div className="flex flex-1 flex-col overflow-hidden">

          {/* Filter tabs */}
          <div className="flex shrink-0 items-center gap-1 overflow-x-auto border-b border-white/6 px-6 py-2 no-scrollbar">
            {FILTERS.map(({ key, label }) => {
              const count = key === 'todos' ? data.length : data.filter(o => o.status === key).length
              return (
                <button
                  key={key}
                  onClick={() => setFilter(key)}
                  className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                    filter === key
                      ? 'bg-white/8 text-white'
                      : 'text-white/35 hover:text-white/60'
                  }`}
                >
                  {label}
                  {count > 0 && (
                    <span className={`ml-1.5 text-[10px] ${filter === key ? 'text-white/50' : 'text-white/20'}`}>
                      {count}
                    </span>
                  )}
                </button>
              )
            })}
          </div>

          {/* Table */}
          <div className="flex-1 overflow-y-auto">
            {loading ? (
              <div className="flex items-center justify-center py-24 text-white/20">
                <RefreshCw size={18} className="animate-spin" />
              </div>
            ) : filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-3 py-24 text-white/20">
                <Inbox size={28} />
                <p className="text-sm">Nenhum orçamento aqui</p>
              </div>
            ) : (
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/5">
                    <th className="py-2.5 pl-6 pr-4 text-left text-[11px] font-medium uppercase tracking-wider text-white/25">Cliente</th>
                    <th className="py-2.5 px-4 text-left text-[11px] font-medium uppercase tracking-wider text-white/25 hidden md:table-cell">Projeto</th>
                    <th className="py-2.5 px-4 text-left text-[11px] font-medium uppercase tracking-wider text-white/25 hidden lg:table-cell">Valor / Prazo</th>
                    <th className="py-2.5 px-4 text-left text-[11px] font-medium uppercase tracking-wider text-white/25">Status</th>
                    <th className="py-2.5 pl-4 pr-6 text-right text-[11px] font-medium uppercase tracking-wider text-white/25 hidden sm:table-cell">Recebido</th>
                    <th className="py-2.5 pr-4" />
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(o => (
                    <Row
                      key={o.id}
                      o={o}
                      selected={selected?.id === o.id}
                      onClick={() => setSelected(prev => prev?.id === o.id ? null : o)}
                    />
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* Right: detail panel */}
        <AnimatePresence>
          {selected && (
            <DetailPanel
              key={selected.id}
              o={selected}
              token={token}
              onClose={() => setSelected(null)}
              onUpdate={() => load(token)}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
