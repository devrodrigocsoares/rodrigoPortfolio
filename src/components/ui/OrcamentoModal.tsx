import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronRight, ChevronLeft, Check, Send } from 'lucide-react'
import { jsPDF } from 'jspdf'

// ─── Types ───────────────────────────────────────────────────────────────────

interface FormData {
  // Step 1
  tipoServico: string
  // Step 2
  nomeProjeto: string
  descricao: string
  problema: string
  // Step 3
  temLogin: string
  temPagamento: string
  temPainel: string
  referencia: string
  integracao: string
  integracaoDetalhe: string
  // Step 4
  prazo: string
  investimento: string
  // Step 5
  nome: string
  whatsapp: string
  email: string
  comoConheceu: string
}

const initial: FormData = {
  tipoServico: '',
  nomeProjeto: '',
  descricao: '',
  problema: '',
  temLogin: '',
  temPagamento: '',
  temPainel: '',
  referencia: '',
  integracao: '',
  integracaoDetalhe: '',
  prazo: '',
  investimento: '',
  nome: '',
  whatsapp: '',
  email: '',
  comoConheceu: '',
}

// ─── Step data ───────────────────────────────────────────────────────────────

const SERVICOS = [
  { id: 'landing', label: 'Site / Landing Page', desc: 'Presença online, captação de leads', emoji: '🌐' },
  { id: 'webapp', label: 'Aplicativo Web', desc: 'Sistema, plataforma ou painel', emoji: '💻' },
  { id: 'mobile', label: 'Aplicativo Mobile', desc: 'iOS e/ou Android', emoji: '📱' },
  { id: 'ia', label: 'IA / Automação', desc: 'Chatbot, análise de dados, automação', emoji: '🤖' },
  { id: 'integracao', label: 'Integração de Sistemas', desc: 'APIs, conectar plataformas existentes', emoji: '🔗' },
  { id: 'outro', label: 'Outro', desc: 'Fora das categorias acima', emoji: '✨' },
]

const PRAZO_OPTS = [
  { id: 'sem-pressa', label: 'Sem pressa', desc: 'Mais de 3 meses' },
  { id: '1-3-meses', label: '1 a 3 meses', desc: 'Prazo razoável' },
  { id: 'ate-1-mes', label: 'Até 1 mês', desc: 'Projeto urgente' },
  { id: 'urgente', label: 'Urgente', desc: 'O mais rápido possível' },
]

const INVEST_OPTS = [
  { id: 'combinar', label: 'A combinar', desc: 'Prefiro discutir antes' },
  { id: 'ate-2k', label: 'Até R$ 2.000', desc: 'Projetos menores' },
  { id: '2k-5k', label: 'R$ 2.000 a R$ 5.000', desc: 'Projetos médios' },
  { id: '5k-10k', label: 'R$ 5.000 a R$ 10.000', desc: 'Projetos completos' },
  { id: 'acima-10k', label: 'Acima de R$ 10.000', desc: 'Projetos robustos' },
]

const CONHECEU_OPTS = ['Instagram', 'LinkedIn', 'Google', 'Indicação', 'GitHub', 'Outro']

const STEPS = [
  'Tipo de projeto',
  'Sobre o projeto',
  'Requisitos',
  'Prazo e investimento',
  'Seus dados',
]

// ─── PDF generation ──────────────────────────────────────────────────────────

function gerarPDF(d: FormData): jsPDF {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })
  const navy = [11, 14, 26] as [number, number, number]
  const accent = [47, 111, 237] as [number, number, number]
  const muted = [91, 96, 114] as [number, number, number]
  const W = 210
  let y = 0

  // Header band
  doc.setFillColor(...navy)
  doc.rect(0, 0, W, 42, 'F')
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(20)
  doc.setFont('helvetica', 'bold')
  doc.text('Briefing de Projeto', 14, 18)
  doc.setFontSize(10)
  doc.setFont('helvetica', 'normal')
  doc.setTextColor(156, 162, 184)
  doc.text('rodrigosoares.dev.br', 14, 28)
  doc.setTextColor(90, 148, 255)
  const dataStr = new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })
  doc.text(dataStr, 14, 36)

  y = 54

  const section = (title: string) => {
    doc.setFillColor(...accent)
    doc.rect(14, y - 4, 3, 7, 'F')
    doc.setTextColor(...navy)
    doc.setFontSize(12)
    doc.setFont('helvetica', 'bold')
    doc.text(title, 20, y)
    y += 8
  }

  const row = (label: string, value: string) => {
    if (!value) return
    doc.setTextColor(...muted)
    doc.setFontSize(9)
    doc.setFont('helvetica', 'normal')
    doc.text(label, 20, y)
    doc.setTextColor(...navy)
    doc.setFontSize(10)
    doc.setFont('helvetica', 'bold')
    const lines = doc.splitTextToSize(value, 160)
    doc.text(lines, 20, y + 5)
    y += 5 + lines.length * 5 + 4
  }

  const divider = () => {
    doc.setDrawColor(231, 232, 238)
    doc.setLineWidth(0.3)
    doc.line(14, y, W - 14, y)
    y += 8
  }

  // 1. Identificação
  section('Identificação do Cliente')
  row('Nome', d.nome)
  row('WhatsApp', d.whatsapp)
  row('E-mail', d.email)
  row('Como conheceu', d.comoConheceu)
  divider()

  // 2. Projeto
  section('Sobre o Projeto')
  row('Tipo de serviço', SERVICOS.find(s => s.id === d.tipoServico)?.label ?? d.tipoServico)
  row('Nome do projeto', d.nomeProjeto || 'Não informado')
  row('Descrição', d.descricao)
  row('Problema / objetivo', d.problema)
  divider()

  // 3. Requisitos
  section('Requisitos Técnicos')
  row('Login / cadastro de usuários', d.temLogin === 'sim' ? 'Sim' : 'Não')
  row('Pagamento online', d.temPagamento === 'sim' ? 'Sim' : 'Não')
  row('Painel administrativo', d.temPainel === 'sim' ? 'Sim' : 'Não')
  row('Referência visual', d.referencia || 'Não informada')
  row('Integração com sistemas', d.integracao === 'sim' ? `Sim — ${d.integracaoDetalhe}` : 'Não')
  divider()

  // 4. Prazo e investimento
  section('Prazo e Investimento')
  row('Prazo desejado', PRAZO_OPTS.find(p => p.id === d.prazo)?.label ?? d.prazo)
  row('Faixa de investimento', INVEST_OPTS.find(i => i.id === d.investimento)?.label ?? d.investimento)

  // Footer
  doc.setFillColor(...navy)
  doc.rect(0, 285, W, 12, 'F')
  doc.setTextColor(90, 148, 255)
  doc.setFontSize(8)
  doc.setFont('helvetica', 'normal')
  doc.text('Gerado em rodrigosoares.dev.br', 14, 292)

  return doc
}

// ─── Upload PDF and open WhatsApp ─────────────────────────────────────────────

async function uploadPDF(blob: Blob, filename: string): Promise<string | null> {
  try {
    const form = new FormData()
    form.append('file', blob, filename)
    const res = await fetch('https://file.io?expires=14d', { method: 'POST', body: form })
    const json = await res.json()
    return json.success ? json.link : null
  } catch {
    return null
  }
}

function gerarMensagemWA(d: FormData, pdfUrl: string | null): string {
  const servico = SERVICOS.find(s => s.id === d.tipoServico)?.label ?? d.tipoServico
  const prazo = PRAZO_OPTS.find(p => p.id === d.prazo)?.label ?? d.prazo
  const invest = INVEST_OPTS.find(i => i.id === d.investimento)?.label ?? d.investimento

  return encodeURIComponent(
    `Olá, Rodrigo! Preenchi o formulário de orçamento no seu site.\n\n` +
    `*Tipo de projeto:* ${servico}\n` +
    `*Projeto:* ${d.nomeProjeto || 'Sem nome ainda'}\n` +
    `*Descrição:* ${d.descricao}\n` +
    `*Objetivo:* ${d.problema}\n\n` +
    `*Login/cadastro:* ${d.temLogin === 'sim' ? 'Sim' : 'Não'}\n` +
    `*Pagamento:* ${d.temPagamento === 'sim' ? 'Sim' : 'Não'}\n` +
    `*Painel admin:* ${d.temPainel === 'sim' ? 'Sim' : 'Não'}\n` +
    (d.referencia ? `*Referência:* ${d.referencia}\n` : '') +
    (d.integracao === 'sim' ? `*Integração:* ${d.integracaoDetalhe}\n` : '') +
    `\n*Prazo:* ${prazo}\n` +
    `*Investimento:* ${invest}\n\n` +
    `*Nome:* ${d.nome}\n` +
    `*E-mail:* ${d.email}\n\n` +
    (pdfUrl
      ? `📄 *Briefing completo (PDF):* ${pdfUrl}`
      : `*(briefing completo enviado pelo formulário)*`)
  )
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function RadioCard({
  selected, onClick, children,
}: { selected: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center gap-3 w-full rounded-xl border px-4 py-3 text-left transition-all duration-200 ${
        selected
          ? 'border-accent bg-accent/8 text-ink'
          : 'border-line text-muted hover:border-accent/40 hover:text-ink'
      }`}
    >
      {children}
      {selected && <Check size={16} className="ml-auto text-accent shrink-0" />}
    </button>
  )
}

function YesNo({
  label, value, onChange,
}: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <p className="mb-2 text-sm font-medium text-ink">{label}</p>
      <div className="flex gap-3">
        {['sim', 'nao'].map(opt => (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            className={`flex-1 rounded-xl border py-2.5 text-sm font-medium transition-all duration-200 ${
              value === opt
                ? 'border-accent bg-accent/8 text-accent'
                : 'border-line text-muted hover:border-accent/40 hover:text-ink'
            }`}
          >
            {opt === 'sim' ? 'Sim' : 'Não'}
          </button>
        ))}
      </div>
    </div>
  )
}

function Input({
  label, placeholder, value, onChange, type = 'text', required,
}: {
  label: string; placeholder: string; value: string
  onChange: (v: string) => void; type?: string; required?: boolean
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-ink">
        {label}{required && <span className="ml-0.5 text-accent">*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-muted/60 outline-none transition-all duration-200 focus:border-accent focus:ring-1 focus:ring-accent/30"
      />
    </div>
  )
}

function Textarea({
  label, placeholder, value, onChange, required,
}: {
  label: string; placeholder: string; value: string; onChange: (v: string) => void; required?: boolean
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-ink">
        {label}{required && <span className="ml-0.5 text-accent">*</span>}
      </label>
      <textarea
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        rows={3}
        className="w-full resize-none rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-muted/60 outline-none transition-all duration-200 focus:border-accent focus:ring-1 focus:ring-accent/30"
      />
    </div>
  )
}

// ─── Steps ────────────────────────────────────────────────────────────────────

function Step1({ d, set }: { d: FormData; set: (k: keyof FormData, v: string) => void }) {
  return (
    <div className="space-y-3">
      <h2 className="text-xl font-bold text-ink">Que tipo de projeto você precisa?</h2>
      <p className="text-sm text-muted">Selecione a opção que melhor descreve o que você quer construir.</p>
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {SERVICOS.map(s => (
          <RadioCard key={s.id} selected={d.tipoServico === s.id} onClick={() => set('tipoServico', s.id)}>
            <span className="text-xl">{s.emoji}</span>
            <div>
              <p className="text-sm font-medium text-ink">{s.label}</p>
              <p className="text-xs text-muted">{s.desc}</p>
            </div>
          </RadioCard>
        ))}
      </div>
    </div>
  )
}

function Step2({ d, set }: { d: FormData; set: (k: keyof FormData, v: string) => void }) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-ink">Conte sobre o seu projeto</h2>
      <p className="text-sm text-muted">Quanto mais detalhes, mais preciso será o orçamento.</p>
      <Input
        label="Nome do projeto (opcional)"
        placeholder="Ex: App de agendamento da clínica"
        value={d.nomeProjeto}
        onChange={v => set('nomeProjeto', v)}
      />
      <Textarea
        label="Descreva o projeto em poucas palavras"
        placeholder="Ex: Quero um site profissional para minha clínica de estética com galeria de fotos e formulário de agendamento."
        value={d.descricao}
        onChange={v => set('descricao', v)}
        required
      />
      <Textarea
        label="Qual problema isso vai resolver? Qual é o objetivo principal?"
        placeholder="Ex: Hoje perco clientes porque não tenho presença online. Quero atrair novas pessoas e facilitar o agendamento."
        value={d.problema}
        onChange={v => set('problema', v)}
        required
      />
    </div>
  )
}

function Step3({ d, set }: { d: FormData; set: (k: keyof FormData, v: string) => void }) {
  return (
    <div className="space-y-5">
      <h2 className="text-xl font-bold text-ink">Requisitos técnicos</h2>
      <p className="text-sm text-muted">Ajuda a entender o escopo e a complexidade do projeto.</p>
      <YesNo label="Precisa de login / cadastro de usuários?" value={d.temLogin} onChange={v => set('temLogin', v)} />
      <YesNo label="Precisa de pagamento online?" value={d.temPagamento} onChange={v => set('temPagamento', v)} />
      <YesNo label="Precisa de painel administrativo?" value={d.temPainel} onChange={v => set('temPainel', v)} />
      <Input
        label="Tem alguma referência visual? (site, app ou link)"
        placeholder="Ex: https://exemplo.com.br (opcional)"
        value={d.referencia}
        onChange={v => set('referencia', v)}
      />
      <YesNo label="Vai integrar com algum sistema já existente?" value={d.integracao} onChange={v => set('integracao', v)} />
      {d.integracao === 'sim' && (
        <Input
          label="Qual sistema?"
          placeholder="Ex: ERP da empresa, sistema de estoque, WhatsApp Business"
          value={d.integracaoDetalhe}
          onChange={v => set('integracaoDetalhe', v)}
        />
      )}
    </div>
  )
}

function Step4({ d, set }: { d: FormData; set: (k: keyof FormData, v: string) => void }) {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-ink">Prazo e investimento</h2>
      <p className="text-sm text-muted">Sem compromisso, serve para eu entender o contexto.</p>
      <div>
        <p className="mb-2 text-sm font-medium text-ink">Qual é o prazo desejado?</p>
        <div className="space-y-2">
          {PRAZO_OPTS.map(p => (
            <RadioCard key={p.id} selected={d.prazo === p.id} onClick={() => set('prazo', p.id)}>
              <div>
                <p className="text-sm font-medium text-ink">{p.label}</p>
                <p className="text-xs text-muted">{p.desc}</p>
              </div>
            </RadioCard>
          ))}
        </div>
      </div>
      <div>
        <p className="mb-2 text-sm font-medium text-ink">Faixa de investimento que você considera?</p>
        <div className="space-y-2">
          {INVEST_OPTS.map(i => (
            <RadioCard key={i.id} selected={d.investimento === i.id} onClick={() => set('investimento', i.id)}>
              <div>
                <p className="text-sm font-medium text-ink">{i.label}</p>
                <p className="text-xs text-muted">{i.desc}</p>
              </div>
            </RadioCard>
          ))}
        </div>
      </div>
    </div>
  )
}

function Step5({ d, set }: { d: FormData; set: (k: keyof FormData, v: string) => void }) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-ink">Seus dados para contato</h2>
      <p className="text-sm text-muted">Entrarei em contato em até 24 horas com uma proposta personalizada.</p>
      <Input label="Nome completo" placeholder="Seu nome" value={d.nome} onChange={v => set('nome', v)} required />
      <Input label="WhatsApp" placeholder="(88) 99999-9999" value={d.whatsapp} onChange={v => set('whatsapp', v)} type="tel" required />
      <Input label="E-mail" placeholder="seu@email.com" value={d.email} onChange={v => set('email', v)} type="email" />
      <div>
        <p className="mb-2 text-sm font-medium text-ink">Como me conheceu?</p>
        <div className="flex flex-wrap gap-2">
          {CONHECEU_OPTS.map(op => (
            <button
              key={op}
              type="button"
              onClick={() => set('comoConheceu', op)}
              className={`rounded-full border px-4 py-1.5 text-sm transition-all duration-200 ${
                d.comoConheceu === op
                  ? 'border-accent bg-accent/8 text-accent font-medium'
                  : 'border-line text-muted hover:border-accent/40 hover:text-ink'
              }`}
            >
              {op}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── Validation ───────────────────────────────────────────────────────────────

function canAdvance(step: number, d: FormData): boolean {
  if (step === 0) return !!d.tipoServico
  if (step === 1) return !!d.descricao && !!d.problema
  if (step === 2) return true
  if (step === 3) return !!d.prazo && !!d.investimento
  if (step === 4) return !!d.nome && !!d.whatsapp
  return true
}

// ─── Main modal ───────────────────────────────────────────────────────────────

interface Props { onClose: () => void }

export function OrcamentoModal({ onClose }: Props) {
  const [step, setStep] = useState(0)
  const [direction, setDirection] = useState(1)
  const [data, setData] = useState<FormData>(initial)
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)

  const set = useCallback((k: keyof FormData, v: string) => {
    setData(prev => ({ ...prev, [k]: v }))
  }, [])

  // Close on ESC
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  // Lock scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  const goNext = () => {
    if (step < STEPS.length - 1) { setDirection(1); setStep(s => s + 1) }
  }
  const goPrev = () => {
    if (step > 0) { setDirection(-1); setStep(s => s - 1) }
  }

  const handleSubmit = async () => {
    setSending(true)
    const doc = gerarPDF(data)
    const filename = `briefing-${data.nome.replace(/\s+/g, '-').toLowerCase() || 'projeto'}.pdf`
    const blob = doc.output('blob')

    const pdfUrl = await uploadPDF(blob, filename)
    const msg = gerarMensagemWA(data, pdfUrl)
    window.open(`https://wa.me/5588998427392?text=${msg}`, '_blank')

    setSending(false)
    setSubmitted(true)
  }

  const steps = [Step1, Step2, Step3, Step4, Step5]
  const StepComp = steps[step]

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -60 : 60, opacity: 0 }),
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Formulário de orçamento"
    >
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0 bg-navy/80 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />

      {/* Panel */}
      <motion.div
        className="relative z-10 flex h-full max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl bg-paper shadow-2xl"
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-line px-6 py-4 shrink-0">
          <div>
            <p className="text-xs font-mono text-muted">
              {submitted ? 'Concluído' : `Passo ${step + 1} de ${STEPS.length}`}
            </p>
            <p className="text-sm font-semibold text-ink">
              {submitted ? 'Briefing enviado!' : STEPS[step]}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-accent/50 hover:text-accent"
            aria-label="Fechar"
          >
            <X size={16} />
          </button>
        </div>

        {/* Progress bar */}
        {!submitted && (
          <div className="h-1 w-full bg-line shrink-0">
            <motion.div
              className="h-full bg-gradient-to-r from-accent to-accent-dim"
              animate={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            />
          </div>
        )}

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          <AnimatePresence mode="wait" custom={direction}>
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center gap-4 py-10 text-center"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 text-accent">
                  <Check size={32} />
                </div>
                <h2 className="text-xl font-bold text-ink">Briefing enviado com sucesso!</h2>
                <p className="max-w-xs text-sm text-muted">
                  Seu briefing foi enviado pelo WhatsApp com o link do PDF. Entrarei em contato em breve.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-4 rounded-xl bg-accent px-6 py-3 text-sm font-medium text-white transition-[box-shadow] hover:shadow-[0_8px_20px_-6px_rgb(var(--c-accent)/0.55)]"
                >
                  Fechar
                </button>
              </motion.div>
            ) : (
              <motion.div
                key={step}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.25, ease: 'easeOut' }}
              >
                <StepComp d={data} set={set} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer nav */}
        {!submitted && (
          <div className="flex items-center justify-between border-t border-line px-6 py-4 shrink-0">
            <button
              type="button"
              onClick={goPrev}
              disabled={step === 0}
              className="inline-flex items-center gap-1.5 rounded-xl border border-line px-4 py-2.5 text-sm font-medium text-muted transition-all duration-200 hover:border-accent/50 hover:text-ink disabled:pointer-events-none disabled:opacity-30"
            >
              <ChevronLeft size={16} /> Voltar
            </button>

            {step < STEPS.length - 1 ? (
              <button
                type="button"
                onClick={goNext}
                disabled={!canAdvance(step, data)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:shadow-[0_8px_20px_-6px_rgb(var(--c-accent)/0.55)] active:scale-[0.98] disabled:opacity-40 disabled:pointer-events-none"
              >
                Próximo <ChevronRight size={16} />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={!canAdvance(step, data) || sending}
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:shadow-[0_8px_20px_-6px_rgb(var(--c-accent)/0.55)] active:scale-[0.98] disabled:opacity-40 disabled:pointer-events-none"
              >
                {sending ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Enviando...
                  </>
                ) : (
                  <><Send size={15} /> Enviar briefing</>
                )}
              </button>
            )}
          </div>
        )}
      </motion.div>
    </div>
  )
}
