import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LogOut, RefreshCw, Eye, EyeOff, X, ChevronRight,
  Inbox, Zap, CheckCircle, Circle, Moon, Sun, Trash2,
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
  landing: 'Site / Landing Page', webapp: 'Aplicativo Web', mobile: 'App Mobile',
  ia: 'IA / Automação', integracao: 'Integração', outro: 'Outro',
}
const PRAZO_LABEL: Record<string, string> = {
  'sem-pressa': 'Sem pressa', '1-3-meses': '1 – 3 meses',
  'ate-1-mes': 'Até 1 mês', urgente: 'Urgente',
}
const INVEST_LABEL: Record<string, string> = {
  combinar: 'A combinar', 'ate-2k': 'Até R$ 2.000', '2k-5k': 'R$ 2k – 5k',
  '5k-10k': 'R$ 5k – 10k', 'acima-10k': 'Acima de R$ 10k',
}
const STATUS_OPTS = ['novo','visualizado','em andamento','proposta enviada','concluído','cancelado']

const STATUS_CLS: Record<string, string> = {
  novo:               'bg-accent-soft text-accent ring-accent/20',
  visualizado:        'bg-violet-100 text-violet-600 ring-violet-200 dark:bg-violet-500/10 dark:text-violet-400 dark:ring-violet-500/20',
  'em andamento':     'bg-amber-100 text-amber-700 ring-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:ring-amber-500/20',
  'proposta enviada': 'bg-orange-100 text-orange-700 ring-orange-200 dark:bg-orange-500/10 dark:text-orange-400 dark:ring-orange-500/20',
  concluído:          'bg-emerald-100 text-emerald-700 ring-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:ring-emerald-500/20',
  cancelado:          'bg-red-100 text-red-600 ring-red-200 dark:bg-red-500/10 dark:text-red-400 dark:ring-red-500/20',
}
const DOT_CLS: Record<string, string> = {
  novo:'bg-accent', visualizado:'bg-violet-500', 'em andamento':'bg-amber-500',
  'proposta enviada':'bg-orange-500', concluído:'bg-emerald-500', cancelado:'bg-red-500',
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('pt-BR', { day:'2-digit', month:'short', year:'numeric' })
}
function timeAgo(iso: string) {
  const m = Math.floor((Date.now() - new Date(iso).getTime()) / 60000)
  if (m < 1) return 'agora'
  if (m < 60) return `${m}m atrás`
  const h = Math.floor(m / 60)
  if (h < 24) return `${h}h atrás`
  return `${Math.floor(h / 24)}d atrás`
}

function Badge({ status }: { status: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset capitalize ${STATUS_CLS[status] ?? 'bg-surface text-muted ring-line'}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${DOT_CLS[status] ?? 'bg-muted'}`} />
      {status}
    </span>
  )
}

// ─── Detail Modal ─────────────────────────────────────────────────────────────

function DetailModal({ o, token, onClose, onUpdate }: {
  o: Orcamento; token: string; onClose: () => void; onUpdate: () => void
}) {
  const [status, setStatus] = useState(o.status)
  const [saving, setSaving] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const updateStatus = async (next: string) => {
    setSaving(true); setStatus(next)
    await fetch('/api/orcamentos', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ id: o.id, status: next }),
    })
    setSaving(false); onUpdate()
  }

  const handleDelete = async () => {
    setDeleting(true)
    await fetch('/api/orcamentos', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ id: o.id }),
    })
    setDeleting(false)
    onUpdate()
    onClose()
  }

  const Field = ({ label, value }: { label: string; value?: string | boolean | null }) => {
    if (value === null || value === undefined || value === '') return null
    const display = typeof value === 'boolean' ? (value ? 'Sim' : 'Não') : value
    return (
      <div>
        <p className="mb-1 text-[11px] uppercase tracking-wider text-muted">{label}</p>
        <p className="text-sm text-ink">{display}</p>
      </div>
    )
  }

  const Chip = ({ label, active }: { label: string; active: boolean }) => (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset ${
      active ? 'bg-accent-soft text-accent ring-accent/20' : 'text-muted ring-line'
    }`}>
      <span className={`h-1.5 w-1.5 rounded-full ${active ? 'bg-accent' : 'bg-muted/40'}`} />
      {label}
    </span>
  )

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal — drawer on mobile, centered on sm+ */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 40 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex w-full max-h-[92vh] flex-col overflow-hidden rounded-t-2xl border border-line bg-paper shadow-2xl sm:max-w-3xl sm:rounded-2xl sm:max-h-[88vh]"
      >
        {/* Drag handle (mobile only) */}
        <div className="flex justify-center pt-3 pb-1 sm:hidden">
          <div className="h-1 w-10 rounded-full bg-line" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4 sm:px-7 sm:py-5">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-sm font-bold text-accent">
              {o.nome.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="truncate font-semibold text-ink">{o.nome}</p>
              <p className="text-xs text-muted">{formatDate(o.created_at)} · {SERVICO_LABEL[o.tipo_servico] ?? o.tipo_servico}</p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <Badge status={status} />
            <button onClick={() => setConfirmDelete(v => !v)}
              className={`ml-1 rounded-lg p-2 transition-colors ${confirmDelete ? 'bg-red-50 text-red-500 dark:bg-red-500/10' : 'text-muted hover:bg-surface hover:text-red-500'}`}
              title="Excluir orçamento">
              <Trash2 size={15} />
            </button>
            <button onClick={onClose} className="rounded-lg p-2 text-muted transition-colors hover:bg-surface hover:text-ink">
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Confirm delete banner */}
        <AnimatePresence>
          {confirmDelete && (
            <motion.div
              initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="flex items-center justify-between gap-3 bg-red-50 px-5 py-3 dark:bg-red-500/10 sm:px-7">
                <p className="text-sm text-red-600 dark:text-red-400">Excluir este orçamento permanentemente?</p>
                <div className="flex shrink-0 gap-2">
                  <button onClick={() => setConfirmDelete(false)}
                    className="rounded-lg px-3 py-1.5 text-xs font-medium text-muted hover:text-ink transition-colors">
                    Cancelar
                  </button>
                  <button onClick={handleDelete} disabled={deleting}
                    className="rounded-lg bg-red-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-600 transition-colors disabled:opacity-50">
                    {deleting ? 'Excluindo...' : 'Confirmar'}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Status bar */}
        <div className="border-b border-line bg-surface px-5 py-3 sm:px-7">
          <p className="mb-2 text-[11px] uppercase tracking-wider text-muted">Status</p>
          <div className="flex flex-wrap gap-2">
            {STATUS_OPTS.map(s => (
              <button key={s} type="button" disabled={saving} onClick={() => updateStatus(s)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium capitalize ring-1 ring-inset transition-all ${
                  status === s
                    ? (STATUS_CLS[s] ?? 'bg-accent-soft text-accent ring-accent/20')
                    : 'text-muted ring-line hover:text-ink'
                }`}>
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Body — two columns */}
        <div className="flex-1 overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-2">

            {/* Left: contato + prazo/valor */}
            <div className="border-b border-line p-5 md:border-b-0 md:border-r md:p-7 space-y-6">
              <div>
                <p className="mb-3 text-[11px] uppercase tracking-wider text-muted">Contato</p>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-1">
                  <Field label="Nome" value={o.nome} />
                  <Field label="WhatsApp" value={o.whatsapp} />
                  {o.email && <Field label="E-mail" value={o.email} />}
                  {o.como_conheceu && <Field label="Como conheceu" value={o.como_conheceu} />}
                </div>
              </div>

              <div className="border-t border-line pt-5">
                <p className="mb-3 text-[11px] uppercase tracking-wider text-muted">Prazo e investimento</p>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-1">
                  <Field label="Prazo desejado" value={PRAZO_LABEL[o.prazo] ?? o.prazo} />
                  <Field label="Faixa de investimento" value={INVEST_LABEL[o.investimento] ?? o.investimento} />
                </div>
              </div>

              <div className="border-t border-line pt-5">
                <p className="mb-3 text-[11px] uppercase tracking-wider text-muted">Requisitos</p>
                <div className="flex flex-wrap gap-2">
                  <Chip label="Login / cadastro" active={o.tem_login} />
                  <Chip label="Pagamento online" active={o.tem_pagamento} />
                  <Chip label="Painel admin" active={o.tem_painel} />
                  <Chip label="Integração" active={o.integracao} />
                </div>
                {o.integracao && o.integracao_detalhe && (
                  <p className="mt-3 text-xs text-muted">Sistema: {o.integracao_detalhe}</p>
                )}
                {o.referencia && (
                  <p className="mt-3 text-xs text-muted">Referencia visual: {o.referencia}</p>
                )}
              </div>
            </div>

            {/* Right: projeto */}
            <div className="p-5 md:p-7 space-y-5">
              <p className="text-[11px] uppercase tracking-wider text-muted">Projeto</p>
              {o.nome_projeto && <Field label="Nome do projeto" value={o.nome_projeto} />}
              <div>
                <p className="mb-1 text-[11px] uppercase tracking-wider text-muted">Descricao</p>
                <p className="text-sm text-ink leading-relaxed">{o.descricao}</p>
              </div>
              <div>
                <p className="mb-1 text-[11px] uppercase tracking-wider text-muted">Objetivo / problema a resolver</p>
                <p className="text-sm text-ink leading-relaxed">{o.problema}</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

// ─── Table Row ────────────────────────────────────────────────────────────────

function TableRow({ o, selected, onClick }: { o: Orcamento; selected: boolean; onClick: () => void }) {
  return (
    <motion.tr initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={onClick}
      className={`group cursor-pointer border-b border-line transition-colors ${selected ? 'bg-accent-soft' : 'hover:bg-surface'}`}>
      <td className="py-3.5 pl-6 pr-4">
        <div className="flex items-center gap-3">
          {o.status === 'novo' && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent ring-2 ring-accent/25" />}
          <div>
            <p className="text-sm font-medium text-ink">{o.nome}</p>
            <p className="mt-0.5 text-xs text-muted">{o.email ?? o.whatsapp}</p>
          </div>
        </div>
      </td>
      <td className="hidden px-4 py-3.5 md:table-cell">
        <p className="text-sm text-muted">{SERVICO_LABEL[o.tipo_servico] ?? o.tipo_servico}</p>
        {o.nome_projeto && <p className="mt-0.5 max-w-[180px] truncate text-xs text-muted/60">{o.nome_projeto}</p>}
      </td>
      <td className="hidden px-4 py-3.5 lg:table-cell">
        <p className="text-sm text-muted">{INVEST_LABEL[o.investimento] ?? o.investimento}</p>
        <p className="mt-0.5 text-xs text-muted/60">{PRAZO_LABEL[o.prazo] ?? o.prazo}</p>
      </td>
      <td className="px-4 py-3.5"><Badge status={o.status} /></td>
      <td className="hidden py-3.5 pl-4 pr-6 text-right text-xs text-muted/60 sm:table-cell">{timeAgo(o.created_at)}</td>
      <td className="py-3.5 pr-4">
        <ChevronRight size={14} className="text-muted/40 transition-colors group-hover:text-muted" />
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
    e.preventDefault(); setLoading(true); setError('')
    const res = await fetch('/api/orcamentos', { headers: { Authorization: `Bearer ${password}` } })
    setLoading(false)
    if (res.ok) { sessionStorage.setItem('admin_token', password); onLogin(password) }
    else if (res.status === 401) setError('Senha incorreta')
    else { const j = await res.json().catch(() => ({})) as { error?: string }; setError(`Erro: ${j.error ?? res.status}`) }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-surface px-4">
      <div className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{ backgroundImage: 'linear-gradient(rgb(var(--c-ink)) 1px,transparent 1px),linear-gradient(90deg,rgb(var(--c-ink)) 1px,transparent 1px)', backgroundSize: '48px 48px' }} />

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }} className="relative w-full max-w-sm">
        <div className="mb-8 text-center">
          <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-line bg-paper shadow-sm">
            <span className="text-lg font-bold text-ink">R</span>
          </div>
          <h1 className="text-xl font-semibold text-ink">Painel Admin</h1>
          <p className="mt-1 text-sm text-muted">rodrigosoares.dev.br</p>
        </div>

        <div className="rounded-2xl border border-line bg-paper p-6 shadow-card">
          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted">Senha de acesso</label>
              <div className="relative">
                <input type={show ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••••••" autoFocus
                  className={`w-full rounded-xl border bg-surface px-4 py-3 pr-20 text-sm text-ink placeholder:text-muted/40 outline-none transition-all focus:border-accent focus:ring-1 focus:ring-accent/30 ${error ? 'border-red-400' : 'border-line'}`} />
                <button type="button" onClick={() => setShow(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 text-[11px] text-muted transition-colors hover:text-ink">
                  {show ? <EyeOff size={13} /> : <Eye size={13} />}
                  {show ? 'ocultar' : 'mostrar'}
                </button>
              </div>
              <AnimatePresence>
                {error && (
                  <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                    className="mt-2 text-xs text-red-500">{error}</motion.p>
                )}
              </AnimatePresence>
            </div>
            <button type="submit" disabled={loading || !password}
              className="w-full rounded-xl bg-accent py-3 text-sm font-medium text-white transition-all hover:shadow-[0_8px_20px_-6px_rgb(var(--c-accent)/0.5)] active:scale-[0.98] disabled:opacity-40 disabled:pointer-events-none">
              {loading
                ? <span className="inline-flex items-center gap-2"><span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/30 border-t-white" />Verificando...</span>
                : 'Entrar'}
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
  const [dark, setDark] = useState(() => localStorage.getItem('admin_theme') === 'dark')

  useEffect(() => {
    const html = document.documentElement
    if (dark) html.setAttribute('data-theme', 'dark')
    else html.removeAttribute('data-theme')
    localStorage.setItem('admin_theme', dark ? 'dark' : 'light')
  }, [dark])

  const load = useCallback(async (tk: string) => {
    setLoading(true)
    const res = await fetch('/api/orcamentos', { headers: { Authorization: `Bearer ${tk}` } })
    if (res.ok) setData(await res.json())
    setLoading(false)
  }, [])

  useEffect(() => { if (token) load(token) }, [token, load])

  const logout = () => {
    sessionStorage.removeItem('admin_token')
    setToken(''); setData([]); setSelected(null)
  }

  if (!token) return <Login onLogin={tk => { setToken(tk); load(tk) }} />

  const counts = {
    total: data.length,
    novo: data.filter(o => o.status === 'novo').length,
    andamento: data.filter(o => o.status === 'em andamento').length,
    concluido: data.filter(o => o.status === 'concluído').length,
  }

  const STATS = [
    { label: 'Total', value: counts.total, icon: Inbox, color: 'text-muted' },
    { label: 'Novos', value: counts.novo, icon: Circle, color: 'text-accent' },
    { label: 'Em andamento', value: counts.andamento, icon: Zap, color: 'text-amber-500' },
    { label: 'Concluídos', value: counts.concluido, icon: CheckCircle, color: 'text-emerald-500' },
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

  const filtered = filter === 'todos' ? data : data.filter(o => o.status === filter)

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-surface">

      {/* Top bar */}
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-line bg-paper px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-line bg-surface text-xs font-bold text-ink">R</div>
          <span className="text-sm font-medium text-muted">Admin</span>
          <span className="text-muted/40">/</span>
          <span className="text-sm text-muted">Orçamentos</span>
        </div>
        <div className="flex items-center gap-1">
          <button onClick={() => setDark(v => !v)}
            className="rounded-lg p-2 text-muted transition-colors hover:bg-surface hover:text-ink" aria-label="Alternar tema">
            {dark ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <button onClick={() => load(token)} disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-lg p-2 text-muted transition-colors hover:bg-surface hover:text-ink disabled:opacity-40 sm:px-3 sm:py-1.5"
            title="Atualizar">
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
            <span className="hidden sm:inline text-xs">Atualizar</span>
          </button>
          <button onClick={logout}
            className="inline-flex items-center gap-1.5 rounded-lg p-2 text-muted transition-colors hover:bg-surface hover:text-red-500 sm:px-3 sm:py-1.5"
            title="Sair">
            <LogOut size={14} />
            <span className="hidden sm:inline text-xs">Sair</span>
          </button>
        </div>
      </header>

      {/* Stats */}
      <div className="grid grid-cols-2 shrink-0 border-b border-line bg-paper sm:flex sm:items-center">
        {STATS.map(({ label, value, icon: Icon, color }, i) => (
          <div key={label} className={`flex items-center gap-3 px-5 py-3.5 sm:py-4 sm:pr-8 sm:pl-6 ${i % 2 === 0 ? 'border-r border-line sm:border-r-0' : ''} ${i < 2 ? 'border-b border-line sm:border-b-0' : ''}`}>
            <Icon size={15} className={`shrink-0 ${color}`} />
            <div>
              <p className="text-lg font-semibold leading-none text-ink sm:text-xl">{value}</p>
              <p className="mt-0.5 text-[11px] text-muted">{label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        <div className="flex flex-1 flex-col overflow-hidden relative">

          {/* Filters */}
          <div className="flex shrink-0 items-center gap-1 overflow-x-auto border-b border-line bg-paper px-6 py-2">
            {FILTERS.map(({ key, label }) => {
              const count = key === 'todos' ? data.length : data.filter(o => o.status === key).length
              return (
                <button key={key} onClick={() => setFilter(key)}
                  className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                    filter === key ? 'bg-ink text-paper' : 'text-muted hover:text-ink'
                  }`}>
                  {label}
                  {count > 0 && <span className="ml-1.5 text-[10px] opacity-50">{count}</span>}
                </button>
              )
            })}
          </div>

          {/* Table */}
          <div className="flex-1 overflow-y-auto bg-paper">
            {loading ? (
              <div className="flex items-center justify-center py-24 text-muted">
                <RefreshCw size={18} className="animate-spin" />
              </div>
            ) : filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-3 py-24 text-muted">
                <Inbox size={28} />
                <p className="text-sm">Nenhum orçamento aqui</p>
              </div>
            ) : (
              <table className="w-full">
                <thead>
                  <tr className="border-b border-line">
                    {['Cliente','Projeto','Valor / Prazo','Status','Recebido',''].map((h, i) => (
                      <th key={i} className={`py-2.5 text-left text-[11px] font-medium uppercase tracking-wider text-muted ${i===0?'pl-6 pr-4':i===5?'pr-4':'px-4'} ${i===1?'hidden md:table-cell':''} ${i===2?'hidden lg:table-cell':''} ${i===4?'hidden sm:table-cell text-right':''}`}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(o => (
                    <TableRow key={o.id} o={o} selected={selected?.id === o.id}
                      onClick={() => setSelected(prev => prev?.id === o.id ? null : o)} />
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

      </div>

      {/* Detail modal */}
      <AnimatePresence>
        {selected && (
          <DetailModal key={selected.id} o={selected} token={token}
            onClose={() => setSelected(null)} onUpdate={() => load(token)} />
        )}
      </AnimatePresence>
    </div>
  )
}
