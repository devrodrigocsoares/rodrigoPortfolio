import { motion } from 'framer-motion'
import { Layers, Brain, Server } from 'lucide-react'
import { services } from '@/data/services'
import { Service } from '@/types'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { revealUp } from '@/lib/motion'

const iconMap: Record<Service['icon'], React.ElementType> = {
  layers: Layers,
  brain: Brain,
  server: Server,
}

export function Services({ onOrcamento }: { onOrcamento?: () => void }) {
  return (
    <section id="services" className="py-24 sm:py-28">
      <div className="container-page">
        <SectionTitle
          eyebrow="O que faço"
          title="Serviços"
          description="Atuo em todas as camadas do produto, do design ao back-end, com foco em resultados reais."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon]
            return (
              <motion.div
                key={service.id}
                custom={(index % 3) * 0.06}
                variants={revealUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
                className="rounded-2xl border border-line bg-surface p-8 transition-[border-color,box-shadow] duration-300 hover:border-accent/50 hover:shadow-cardHover"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <Icon size={20} aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-base font-semibold text-ink">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{service.description}</p>
                <ul className="mt-6 space-y-2">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-ink">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          variants={revealUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <button
            type="button"
            onClick={onOrcamento}
            className="inline-flex rounded-xl bg-accent px-8 py-3 font-medium text-white transition-[box-shadow,transform] duration-200 hover:shadow-[0_10px_24px_-8px_rgb(var(--c-accent)/0.55)] active:scale-[0.98]"
          >
            Solicitar orçamento
          </button>
        </motion.div>
      </div>
    </section>
  )
}
