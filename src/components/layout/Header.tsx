import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navLinks } from '@/data/nav'
import { EASE_OUT } from '@/lib/motion'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { useTheme } from '@/hooks/useTheme'
import simboloCorUrl from '@/assets/logos/simbolo-cor.svg'
import simboloClaroUrl from '@/assets/logos/simbolo-mono-claro.svg'
import horizontalEscuroUrl from '@/assets/logos/horizontal-mono-escuro.svg'
import horizontalClaroUrl from '@/assets/logos/horizontal-mono-claro.svg'

export function Header({ onOrcamento }: { onOrcamento?: () => void }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState<string>('#top')
  const [scrollProgress, setScrollProgress] = useState(0)
  const { theme } = useTheme()
  const simboloUrl = theme === 'dark' ? simboloClaroUrl : simboloCorUrl
  const horizontalUrl = theme === 'dark' ? horizontalClaroUrl : horizontalEscuroUrl

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 8)
      const total = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(total > 0 ? (window.scrollY / total) * 100 : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMenuOpen])

  useEffect(() => {
    const observers: IntersectionObserver[] = []

    navLinks.forEach((link) => {
      const element = document.querySelector(link.href)
      if (!element) return

      // A thin horizontal band around the vertical center of the viewport,
      // rather than "50% of the section visible". Sections taller than
      // ~2x the viewport (e.g. #projects, with its full card grid + CTA)
      // can never satisfy a 0.5 ratio threshold, so they'd never register
      // as active. Watching for any crossing of the center band works
      // regardless of how tall a section is.
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(link.href)
          }
        },
        { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
      )

      observer.observe(element)
      observers.push(observer)
    })

    return () => observers.forEach((observer) => observer.disconnect())
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ${
        isScrolled
          ? 'bg-surface/95 backdrop-blur border-b border-line/50 shadow-lg'
          : 'bg-surface/50 backdrop-blur-sm'
      }`}
    >
      <nav
        aria-label="Primary"
        className="container-page flex h-20 items-center justify-between"
      >
        {/* Logo */}
        <motion.a
          href="#top"
          className="group relative text-2xl font-display tracking-tight text-ink transition-colors duration-200 hover:text-accent"
          aria-label="Rodrigo Soares, back to top"
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.15 }}
        >
          {/* Mobile: só o símbolo */}
          <img src={simboloUrl} alt="Rodrigo Soares" aria-hidden="true" className="md:hidden h-8" />

          {/* Desktop: crossfade entre símbolo e logo horizontal */}
          <span className="relative hidden md:inline-flex md:items-center">
            <img src={horizontalUrl} alt="" aria-hidden="true" className="invisible h-6" />

            <span
              aria-hidden="true"
              className="absolute inset-0 flex items-center opacity-100 transition-all duration-300 ease-out group-hover:-translate-y-1 group-hover:opacity-0 group-focus-visible:-translate-y-1 group-focus-visible:opacity-0"
            >
              <img src={simboloUrl} alt="" className="h-7" />
            </span>

            <span
              aria-hidden="true"
              className="absolute inset-0 flex translate-y-1 items-center opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
            >
              <img src={horizontalUrl} alt="" className="h-6" />
            </span>
          </span>
        </motion.a>

        {/* Desktop Menu */}
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setActiveSection(link.href)}
                  className="group relative text-sm font-medium text-ink/70 transition-colors duration-200 hover:text-accent"
                >
                  {link.label}

                  {/* Active underline — transform only, so it never triggers layout */}
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-1 left-0 h-0.5 w-full origin-left bg-gradient-to-r from-accent to-accent-dim transition-transform duration-300 ease-out ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />

                  {/* Active dot indicator */}
                  <span
                    aria-hidden="true"
                    className={`absolute -right-5 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-accent transition-transform duration-200 ease-out ${
                      isActive ? 'scale-100' : 'scale-0'
                    }`}
                  />
                </a>
              </li>
            )
          })}
        </ul>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-4 md:flex">
          <ThemeToggle />

          <button
            type="button"
            onClick={onOrcamento}
            className="rounded-xl bg-accent px-6 py-2.5 font-medium text-white transition-[box-shadow,transform] duration-200 hover:shadow-[0_10px_24px_-8px_rgb(var(--c-accent)/0.55)] active:scale-[0.98]"
          >
            Solicitar orçamento
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />

          <motion.button
            type="button"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-all duration-200 ${
              isMenuOpen
                ? 'border-accent bg-accent/10 text-accent'
                : 'border-ink/15 text-ink hover:border-accent/50'
            }`}
            aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsMenuOpen((open) => !open)}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              key={isMenuOpen ? 'close' : 'menu'}
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 90 }}
              transition={{ duration: 0.2 }}
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </motion.div>
          </motion.button>
        </div>
      </nav>

      {/* Scroll progress bar */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 h-[2px] bg-gradient-to-r from-accent to-accent-dim transition-[width] duration-100 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            className="overflow-hidden border-t border-line/50 bg-gradient-to-b from-surface/80 to-surface/40 backdrop-blur-md md:hidden"
          >
            <ul className="container-page flex flex-col gap-1 py-4">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => {
                        setIsMenuOpen(false)
                        setActiveSection(link.href)
                      }}
                      className={`relative flex items-center gap-2 rounded-lg px-3 py-3 text-base font-medium transition-colors duration-200 ${
                        isActive
                          ? 'bg-accent/15 text-accent'
                          : 'text-ink hover:bg-accent/5 hover:text-accent active:bg-accent/10'
                      }`}
                    >
                      {isActive && <span className="h-1.5 w-1.5 rounded-full bg-accent" />}
                      {link.label}
                    </a>
                  </li>
                )
              })}

              <li className="pt-2">
                <button
                  type="button"
                  onClick={() => { setIsMenuOpen(false); onOrcamento?.() }}
                  className="btn btn-solid w-full justify-center"
                >
                  Solicitar orçamento
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

