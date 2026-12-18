import { useState } from 'react'
import { MotionConfig, AnimatePresence } from 'framer-motion'
import { ThemeProvider } from '@/context/ThemeContext'
import { ThemeTransitionOverlay } from '@/components/ui/ThemeTransitionOverlay'
import { OrcamentoModal } from '@/components/ui/OrcamentoModal'
import { Home } from '@/pages/Home'

export const OrcamentoContext = { open: () => {} }

function App() {
  const [orcamentoOpen, setOrcamentoOpen] = useState(false)

  OrcamentoContext.open = () => setOrcamentoOpen(true)

  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <Home onOrcamento={() => setOrcamentoOpen(true)} />
        <AnimatePresence>
          {orcamentoOpen && <OrcamentoModal onClose={() => setOrcamentoOpen(false)} />}
        </AnimatePresence>
        <ThemeTransitionOverlay />
      </ThemeProvider>
    </MotionConfig>
  )
}

export default App
