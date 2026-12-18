import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LogOut, RefreshCw, Eye, EyeOff, X, ChevronRight,
  Inbox, Zap, CheckCircle, ArrowUpRight, Circle, Moon, Sun,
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

// ─── Theme tokens ─────────────────────────────────────────────────────────────

const T = {
  light: {
    page:        'bg-[#f5f5f7]',
    header:      'bg-white border-black/6',
    stats:       'bg-white border-black/6',
    filterBar:   'bg-white border-black/6',
    table:       'bg-white',
    tableHead:   'text-black/30',
    tableRow:    'border-black/5 hover:bg-black/[0.02]',
    tableRowSel: 'bg-blue-50',
    panel:       'bg-white border-black/8',
    panelField:  'border-black/5',
    login:       'bg-[#f5f5f7]',
    loginCard:   'bg-white ring-black/8 shadow-sm',
    input:       'bg-white ring-black/10 text-gray-900 placeholder:text-black/20',
    inputErr:    'ring-red-400',
    inputFocus:  'focus:ring-blue-500/60',
    text:        'text-gray-900',
    textSub:     'text-gray-400',
    textMuted:   'text-gray-300',
    iconBtn:     'text-gray-400 hover:bg-black/5 hover:text-gray-700',
    filterActive:'bg-gray-900 text-white',
    filterInact: 'text-gray-400 hover:text-gray-700',
    statVal:     'text-gray-900',
    statLbl:     'text-gray-400',
    divider:     'bg-black/5',
    badge: {
      novo:              'bg-blue-50 text-blue-600 ring-blue-200',
      visualizado:       'bg-violet-50 text-violet-600 ring-violet-200',
      'em andamento':    'bg-amber-50 text-amber-600 ring-amber-200',
      'proposta enviada':'bg-orange-50 text-orange-600 ring-orange-200',
      concluído:         'bg-emerald-50 text-emerald-600 ring-emerald-200',
      cancelado:         'bg-red-50 text-red-500 ring-red-200',
    },
    statusBtn: (active: boolean, s: string) =>
      active
        ? { novo:'bg-blue-50 text-blue-600 ring-blue-200', visualizado:'bg-violet-50 text-violet-600 ring-violet-200', 'em andamento':'bg-amber-50 text-amber-600 ring-amber-200', 'proposta enviada':'bg-orange-50 text-orange-600 ring-orange-200', concluído:'bg-emerald-50 text-emerald-600 ring-emerald-200', cancelado:'bg-red-50 text-red-500 ring-red-200' }[s] ?? 'bg-gray-100 text-gray-600 ring-gray-200'
        : 'text-gray-300 ring-black/5 hover:text-gray-500 hover:ring-black/15',
  },
  dark: {
    page:        'bg-[#080a12]',
    header:      'bg-[#0d1017] border-white/6',
    stats:       'bg-[#0d1017] border-white/6',
    filterBar:   'bg-[#0d1017] border-white/6',
    table:       'bg-transparent',
    tableHead:   'text-white/25',
    tableRow:    'border-white/5 hover:bg-white/[0.02]',
    tableRowSel: 'bg-white/5',
    panel:       'bg-[#0d1017] border-white/8',
    panelField:  'border-white/5',
    login:       'bg-[#080a12]',
    loginCard:   'bg-white/[0.03] ring-white/8',
    input:       'bg-white/5 ring-white/8 text-white placeholder:text-white/15',
    inputErr:    'ring-red-500/50',
    inputFocus:  'focus:ring-blue-500/50',
    text:        'text-white',
    textSub:     'text-white/40',
    textMuted:   'text-white/25',
    iconBtn:     'text-white/40 hover:bg-white/5 hover:text-white/70',
    filterActive:'bg-white/8 text-white',
    filterInact: 'text-white/35 hover:text-white/60',
    statVal:     'text-white',
    statLbl:     'text-white/30',
    divider:     'bg-white/5',
    badge: {
      novo:              'bg-blue-500/10 text-blue-400 ring-blue-500/20',
      visualizado:       'bg-violet-500/10 text-violet-400 ring-violet-500/20',
      'em andamento':    'bg-amber-500/10 text-amber-400 ring-amber-500/20',
      'proposta enviada':'bg-orange-500/10 text-orange-400 ring-orange-500/20',
      concluído:         'bg-emerald-500/10 text-emerald-400 ring-emerald-500/20',
      cancelado:         'bg-red-500/10 text-red-400 ring-red-500/20',
    },
    statusBtn: (active: boolean, s: string) =>
      active
        ? { novo:'bg-blue-500/10 text-blue-400 ring-blue-500/20', visualizado:'bg-violet-500/10 text-violet-400 ring-violet-500/20', 'em andamento':'bg-amber-500/10 text-amber-400 ring-amber-500/20', 'proposta enviada':'bg-orange-500/10 text-orange-400 ring-orange-500/20', concluído:'bg-emerald-500/10 text-emerald-400 ring-emerald-500/20', cancelado:'bg-red-500/10 text-red-400 ring-red-500/20' }[s] ?? 'bg-white/8 text-white ring-white/15'
        : 'text-white/25 ring-white/8 hover:text-white/50 hover:ring-white/20',
  },
} as const

type ThemeKey = keyof typeof T
type Theme = { page: string; header: string; stats: string; filterBar: string; table: string; tableHead: string; tableRow: string; tableRowSel: string; panel: string; panelField: string; login: string; loginCard: string; input: string; inputErr: string; inputFocus: string; text: string; textSub: string; textMuted: string; iconBtn: string; filterActive: string; filterInact: string; statVal: string; statLbl: string; divider: string; badge: Record<string, string>; statusBtn: (active: boolean, s: string) => string }

// ─── Maps ─────────────────────────────────────────────────────────────────────

const SERVICO_LABEL: Record<string, string> = {
  landing: 'Site / Landing Page', webapp: 'Aplicativo Web', mobile: 'App Mobile',
  ia: 'IA / Automação', integracao: 'Integração', outro: 'Outro',
}
const PRAZO_LABEL: Record<string, string> = {
  'sem-pressa': 'Sem pressa', '1-3-meses': '1 – 3 meses', 'ate-1-mes': 'Até 1 mês', urgente: 'Urgente',
}
const INVEST_LABEL: Record<string, string> = {
  combinar: 'A combinar', 'ate-2k': 'Até R$ 2.000', '2k-5k': 'R$ 2k – 5k',
  '5k-10k': 'R$ 5k – 10k', 'acima-10k': 'Acima de R$ 10k',
}
const STATUS_OPTS = ['novo','visualizado','em andamento','proposta enviada','concluído','cancelado']
const DOT: Record<string, string> = {
  novo:'bg-blue-500', visualizado:'bg-violet-500', 'em andamento':'bg-amber-500',
  'proposta enviada':'bg-orange-500', concluído:'bg-emerald-500', cancelado:'bg-red-500',
}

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

// ─── Badge ────────────────────────────────────────────────────────────────────

function Badge({ status, t }: { status: string; t: Theme }) {
  const cls = t.badge[status as keyof typeof t.badge] ?? 'bg-gray-100 text-gray-500 ring-gray-200'
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset capitalize ${cls}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${DOT[status] ?? 'bg-gray-400'}`} />
      {status}
    </span>
  )
}

// ─── Detail Panel ─────────────────────────────────────────────────────────────

function DetailPanel({ o, token, onClose, onUpdate, t }: {
  o: Orcamento; token: string; onClose: () => void; onUpdate: () => void; t: Theme
}) {
  const [status, setStatus] = useState(o.status)
  const [saving, setSaving] = useState(false)

  const updateStatus = async (next: string) => {
    setSaving(true); setStatus(next)
    await fetch('/api/orcamentos', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ id: o.id, status: next }),
    })
    setSaving(false); onUpdate()
  }

  const Field = ({ label, value }: { label: string; value?: string | boolean | null }) => {
    if (value === null || value === undefined || value === '') return null
    const display = typeof value === 'boolean' ? (value ? 'Sim' : 'Não') : value
    return (
      <div className={`py-3 border-b last:border-0 ${t.panelField}`}>
        <p className={`text-[11px] uppercase tracking-wider mb-0.5 ${t.textMuted}`}>{label}</p>
        <p className={`text-sm ${t.textSub}`}>{display}</p>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ x: 24, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 24, opacity: 0 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className={`flex h-full w-[360px] shrink-0 flex-col overflow-hidden border-l ${t.panel}`}
    >
      <div className={`flex items-start justify-between gap-4 border-b px-5 pt-5 pb-4 ${t.panelField}`}>
        <div>
          <p className={`font-semibold ${t.text}`}>{o.nome}</p>
          <p className={`text-xs mt-0.5 ${t.textSub}`}>{formatDate(o.created_at)} · {SERVICO_LABEL[o.tipo_servico] ?? o.tipo_servico}</p>
        </div>
        <button onClick={onClose} className={`mt-0.5 rounded-lg p-1.5 transition-colors ${t.iconBtn}`}>
          <X size={15} />
        </button>
      </div>

      <div className={`border-b px-5 py-4 ${t.panelField}`}>
        <p className={`text-[11px] uppercase tracking-wider mb-2 ${t.textMuted}`}>Status</p>
        <div className="flex flex-wrap gap-1.5">
          {STATUS_OPTS.map(s => (
            <button key={s} type="button" disabled={saving} onClick={() => updateStatus(s)}
              className={`rounded-full px-3 py-1 text-xs font-medium capitalize ring-1 ring-inset transition-all ${t.statusBtn(status === s, s)}`}>
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-2">
        <p className={`text-[11px] uppercase tracking-wider py-3 ${t.textMuted}`}>Contato</p>
        <Field label="Nome" value={o.nome} />
        <Field label="WhatsApp" value={o.whatsapp} />
        <Field label="E-mail" value={o.email} />
        <Field label="Como conheceu" value={o.como_conheceu} />
        <p className={`text-[11px] uppercase tracking-wider pt-5 pb-3 ${t.textMuted}`}>Projeto</p>
        <Field label="Tipo" value={SERVICO_LABEL[o.tipo_servico] ?? o.tipo_servico} />
        <Field label="Nome do projeto" value={o.nome_projeto} />
        <Field label="Descrição" value={o.descricao} />
        <Field label="Objetivo" value={o.problema} />
        <p className={`text-[11px] uppercase tracking-wider pt-5 pb-3 ${t.textMuted}`}>Requisitos</p>
        <Field label="Login / cadastro" value={o.tem_login} />
        <Field label="Pagamento online" value={o.tem_pagamento} />
        <Field label="Painel admin" value={o.tem_painel} />
        <Field label="Referência visual" value={o.referencia} />
        <Field label="Integração" value={o.integracao ? `Sim — ${o.integracao_detalhe ?? ''}` : 'Não'} />
        <p className={`text-[11px] uppercase tracking-wider pt-5 pb-3 ${t.textMuted}`}>Prazo e valor</p>
        <Field label="Prazo" value={PRAZO_LABEL[o.prazo] ?? o.prazo} />
        <Field label="Investimento" value={INVEST_LABEL[o.investimento] ?? o.investimento} />
      </div>

      <div className={`border-t px-5 py-4 ${t.panelField}`}>
        <a href={`https://wa.me/${o.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 py-2.5 text-sm font-medium text-white transition-all hover:bg-emerald-600 active:scale-[0.98]">
          Abrir WhatsApp <ArrowUpRight size={14} />
        </a>
      </div>
    </motion.div>
  )
}

// ─── Table Row ────────────────────────────────────────────────────────────────

function TableRow({ o, selected, onClick, t }: {
  o: Orcamento; selected: boolean; onClick: () => void; t: Theme
}) {
  return (
    <motion.tr initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      onClick={onClick}
      className={`group cursor-pointer border-b transition-colors ${t.tableRow} ${selected ? t.tableRowSel : ''}`}
    >
      <td className="py-3.5 pl-6 pr-4">
        <div className="flex items-center gap-3">
          {o.status === 'novo' && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500 ring-2 ring-blue-500/25" />}
          <div>
            <p className={`text-sm font-medium ${t.text}`}>{o.nome}</p>
            <p className={`text-xs mt-0.5 ${t.textSub}`}>{o.email ?? o.whatsapp}</p>
          </div>
        </div>
      </td>
      <td className="py-3.5 px-4 hidden md:table-cell">
        <p className={`text-sm ${t.textSub}`}>{SERVICO_LABEL[o.tipo_servico] ?? o.tipo_servico}</p>
        {o.nome_projeto && <p className={`text-xs mt-0.5 truncate max-w-[180px] ${t.textMuted}`}>{o.nome_projeto}</p>}
      </td>
      <td className="py-3.5 px-4 hidden lg:table-cell">
        <p className={`text-sm ${t.textSub}`}>{INVEST_LABEL[o.investimento] ?? o.investimento}</p>
        <p className={`text-xs mt-0.5 ${t.textMuted}`}>{PRAZO_LABEL[o.prazo] ?? o.prazo}</p>
      </td>
      <td className="py-3.5 px-4"><Badge status={o.status} t={t} /></td>
      <td className={`py-3.5 pl-4 pr-6 text-right hidden sm:table-cell text-xs ${t.textMuted}`}>{timeAgo(o.created_at)}</td>
      <td className="py-3.5 pr-4">
        <ChevronRight size={14} className={`transition-colors ${t.textMuted} group-hover:${t.textSub}`} />
      </td>
    </motion.tr>
  )
}

// ─── Login ────────────────────────────────────────────────────────────────────

function Login({ onLogin, t }: { onLogin: (token: string) => void; t: Theme }) {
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
    <div className={`flex min-h-screen flex-col items-center justify-center px-4 ${t.login}`}>
      <div className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{ backgroundImage: 'linear-gradient(#000 1px,transparent 1px),linear-gradient(90deg,#000 1px,transparent 1px)', backgroundSize: '48px 48px' }} />

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }} className="relative w-full max-w-sm">
        <div className="mb-8 text-center">
          <div className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl mb-4 ${t.loginCard}`}>
            <span className={`text-lg font-bold ${t.text}`}>R</span>
          </div>
          <h1 className={`text-xl font-semibold ${t.text}`}>Painel Admin</h1>
          <p className={`mt-1 text-sm ${t.textSub}`}>rodrigosoares.dev.br</p>
        </div>

        <div className={`rounded-2xl p-6 ring-1 ${t.loginCard}`}>
          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className={`mb-1.5 block text-xs font-medium ${t.textSub}`}>Senha de acesso</label>
              <div className="relative">
                <input type={show ? 'text' : 'password'} value={password}
                  onChange={e => setPassword(e.target.value)} placeholder="••••••••••••" autoFocus
                  className={`w-full rounded-xl px-4 py-3 pr-20 text-sm outline-none ring-1 transition-all ${t.input} ${error ? t.inputErr : t.inputFocus}`} />
                <button type="button" onClick={() => setShow(v => !v)}
                  className={`absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 text-[11px] transition-colors ${t.textSub} hover:${t.text}`}>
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
              className="w-full rounded-xl bg-gray-900 py-3 text-sm font-medium text-white transition-all hover:bg-gray-700 active:scale-[0.98] disabled:opacity-40 disabled:pointer-events-none">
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
  const [theme, setTheme] = useState<ThemeKey>(() =>
    (localStorage.getItem('admin_theme') as ThemeKey) ?? 'light'
  )

  const t = T[theme]

  const toggleTheme = () => {
    const next: ThemeKey = theme === 'light' ? 'dark' : 'light'
    setTheme(next)
    localStorage.setItem('admin_theme', next)
  }

  const load = useCallback(async (tk: string) => {
    setLoading(true)
    const res = await fetch('/api/orcamentos', { headers: { Authorization: `Bearer ${tk}` } })
    if (res.ok) setData(await res.json())
    setLoading(false)
  }, [])

  useEffect(() => { if (token) load(token) }, [token, load])

  const logout = () => { sessionStorage.removeItem('admin_token'); setToken(''); setData([]); setSelected(null) }

  if (!token) return <Login onLogin={tk => { setToken(tk); load(tk) }} t={t} />

  const counts = {
    total: data.length,
    novo: data.filter(o => o.status === 'novo').length,
    andamento: data.filter(o => o.status === 'em andamento').length,
    concluido: data.filter(o => o.status === 'concluído').length,
  }

  const STATS = [
    { label: 'Total', value: counts.total, icon: Inbox, color: t.textSub },
    { label: 'Novos', value: counts.novo, icon: Circle, color: 'text-blue-500' },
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
    <div className={`flex h-screen flex-col overflow-hidden ${t.page}`}>

      {/* Top bar */}
      <header className={`flex h-14 shrink-0 items-center justify-between border-b px-6 ${t.header}`}>
        <div className="flex items-center gap-3">
          <div className={`flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold ring-1 ${t.loginCard} ${t.text}`}>R</div>
          <span className={`text-sm font-medium ${t.textSub}`}>Admin</span>
          <span className={t.textMuted}>/</span>
          <span className={`text-sm ${t.textSub}`}>Orçamentos</span>
        </div>
        <div className="flex items-center gap-1">
          <button onClick={toggleTheme} className={`rounded-lg p-2 transition-colors ${t.iconBtn}`} aria-label="Alternar tema">
            {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
          </button>
          <button onClick={() => load(token)} disabled={loading}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs transition-colors ${t.iconBtn} disabled:opacity-40`}>
            <RefreshCw size={12} className={loading ? 'animate-spin' : ''} /> Atualizar
          </button>
          <button onClick={logout}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs transition-colors ${t.iconBtn} hover:text-red-500`}>
            <LogOut size={12} /> Sair
          </button>
        </div>
      </header>

      {/* Stats */}
      <div className={`flex shrink-0 items-center gap-px border-b px-6 ${t.stats}`}>
        {STATS.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="flex items-center gap-3 py-4 pr-8">
            <Icon size={15} className={color} />
            <div>
              <p className={`text-xl font-semibold leading-none ${t.statVal}`}>{value}</p>
              <p className={`mt-0.5 text-[11px] ${t.statLbl}`}>{label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">

        {/* List */}
        <div className="flex flex-1 flex-col overflow-hidden">
          {/* Filter tabs */}
          <div className={`flex shrink-0 items-center gap-1 overflow-x-auto border-b px-6 py-2 ${t.filterBar}`}>
            {FILTERS.map(({ key, label }) => {
              const count = key === 'todos' ? data.length : data.filter(o => o.status === key).length
              return (
                <button key={key} onClick={() => setFilter(key)}
                  className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${filter === key ? t.filterActive : t.filterInact}`}>
                  {label}
                  {count > 0 && <span className="ml-1.5 text-[10px] opacity-50">{count}</span>}
                </button>
              )
            })}
          </div>

          {/* Table */}
          <div className={`flex-1 overflow-y-auto ${t.table}`}>
            {loading ? (
              <div className={`flex items-center justify-center py-24 ${t.textMuted}`}>
                <RefreshCw size={18} className="animate-spin" />
              </div>
            ) : filtered.length === 0 ? (
              <div className={`flex flex-col items-center justify-center gap-3 py-24 ${t.textMuted}`}>
                <Inbox size={28} />
                <p className="text-sm">Nenhum orçamento aqui</p>
              </div>
            ) : (
              <table className="w-full">
                <thead>
                  <tr className={`border-b ${t.panelField}`}>
                    {['Cliente','Projeto','Valor / Prazo','Status','Recebido',''].map((h, i) => (
                      <th key={i} className={`py-2.5 ${i===0?'pl-6 pr-4':i===5?'pr-4':'px-4'} text-left text-[11px] font-medium uppercase tracking-wider ${t.tableHead} ${i===1?'hidden md:table-cell':''} ${i===2?'hidden lg:table-cell':''} ${i===4?'hidden sm:table-cell text-right':''}`}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(o => (
                    <TableRow key={o.id} o={o} selected={selected?.id === o.id} t={t}
                      onClick={() => setSelected(prev => prev?.id === o.id ? null : o)} />
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* Detail panel */}
        <AnimatePresence>
          {selected && (
            <DetailPanel key={selected.id} o={selected} token={token} t={t}
              onClose={() => setSelected(null)} onUpdate={() => load(token)} />
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
