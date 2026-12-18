import { motion } from 'framer-motion'
import { heroSkills } from '@/data/heroSkills'
import { useTypewriter } from '@/hooks/useTypewriter'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { heroDev } from '@/data/heroDev'
import { revealUp } from '@/lib/motion'

// A frase mais longa de cada typewriter. Ela é renderizada invisível para
// reservar o espaço máximo, assim o layout não muda de tamanho (nem desliza,
// quando o texto está centralizado) a cada letra digitada ou apagada.
const longest = (words: string[]) => words.reduce((a, b) => (b.length > a.length ? b : a), '')
const longestDev = longest(heroDev)
const longestSkill = longest(heroSkills)

export function Hero({ onOrcamento }: { onOrcamento?: () => void }) {
  const prefersReducedMotion = usePrefersReducedMotion()
  const { text } = useTypewriter(heroSkills,  { disabled: prefersReducedMotion })
  const { textDev } = useTypewriter(heroDev,  { disabled: prefersReducedMotion })

  return (
   <section id="top" className="relative overflow-hidden pt-10 pb-20 sm:pt-16 lg:pt-32">
  <div className="container-page flex min-h-[calc(100vh-8rem)] flex-col items-center justify-center lg:text-center sm:items-start sm:text-left">
    <div className="mx-auto max-w-4xl">

      <motion.h1
        initial="hidden"
        animate="visible"
        custom={0}
        variants={revealUp}
        className="max-w-3xl min-h-[2.2em] whitespace-normal sm:min-h-0 sm:whitespace-nowrap text-4xl font-bold leading-[1.1] tracking-tight text-ink "
      >
        Rodrigo

        {/* No sm+ o título é sempre uma linha: o typewriter ocupa uma caixa de
            largura fixa. No mobile o texto quebra naturalmente e o h1 reserva
            2 linhas (min-h) para o conteúdo abaixo não pular. */}
        <span className="ml-2 sm:inline-grid sm:text-left">
          <span aria-hidden="true" className="invisible col-start-1 row-start-1 hidden sm:block">
            {longestDev}
            <span className="ml-0.5 inline-block">|</span>
          </span>
          <span
            aria-hidden="true"
            className="col-start-1 row-start-1 text-accent-dim transition-colors hover:text-accent"
          >
            {textDev}
            <span className="typewriter-cursor">|</span>
          </span>
        </span>

        <span className="sr-only">
          {heroDev.join(',')}
        </span>
      </motion.h1>

      <motion.p
        initial="hidden"
        animate="visible"
        custom={0.1}
        variants={revealUp}
        className="mt-5 min-h-[1.75rem] font-mono text-sm text-muted sm:text-base"
      >
        <span className="inline-grid text-left">
          <span aria-hidden="true" className="invisible col-start-1 row-start-1">
            {longestSkill}
            <span className="ml-0.5 inline-block">|</span>
          </span>
          <span aria-hidden="true" className="col-start-1 row-start-1 text-accent-dim">
            {text}
            <span className="typewriter-cursor">|</span>
          </span>
        </span>

        <span className="sr-only">
          {heroSkills.join(',')}
        </span>
      </motion.p>

      <div className="mt-16 grid grid-cols-1 items-center gap-10 sm:grid-cols-[1fr_auto]">

       <motion.div
        initial="hidden"
        animate="visible"
        custom={0.2}
        variants={revealUp}
      >
        <p className="max-w-2xl sm:text-xl lg:text-xl font-medium leading-relaxed text-ink ">
          Engenheiro de software focado em criar
          <span className="text-accent">{' landing pages'}</span>
          {', '}
          <span className="text-accent">{'sistemas'}</span>
          {', '}
          <span className="text-accent">{'aplicativos'}</span>
          {' e '}
          <span className="text-accent">{'soluções com IA'}</span>
          .
        </p>

        <motion.p className="mt-5 max-w-xl text-base leading-relaxed text-muted transition-colors hover:text-ink">
          Combino engenharia de software, inteligência artificial
          e pensamento de produto para transformar ideias complexas em soluções simples.
        </motion.p>

        <motion.div
          initial="hidden"
          animate="visible"
          custom={0.3}
          variants={revealUp}
          className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4"
        >
          <button
            type="button"
            onClick={onOrcamento}
            className="rounded-xl bg-accent px-6 py-3 font-medium text-white transition-[box-shadow,transform] duration-200 hover:shadow-[0_10px_24px_-8px_rgb(var(--c-accent)/0.55)] active:scale-[0.98] sm:w-auto w-full"
          >
            Solicitar orçamento
          </button>
          <a
            href="#projects"
            className="rounded-xl border border-line px-6 py-3 font-medium text-ink transition-colors duration-200 hover:border-accent/50 hover:text-accent text-center sm:w-auto w-full"
          >
            Ver projetos
          </a>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="visible"
          custom={0.4}
          variants={revealUp}
          className="mt-12 grid grid-cols-3 gap-x-2 sm:flex sm:flex-wrap sm:gap-8"
        >
          <div>
            <p className="text-2xl font-bold text-ink">3+</p>
            <p className="mt-0.5 text-xs text-muted sm:text-sm">anos de experiência</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-ink">Full Stack</p>
            <p className="mt-0.5 text-xs text-muted sm:text-sm">do design ao deploy</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-ink">IA & ML</p>
            <p className="mt-0.5 text-xs text-muted sm:text-sm">em produção</p>
          </div>
        </motion.div>
      </motion.div>


      </div>

    </div>
  </div>
</section>
  )
}
