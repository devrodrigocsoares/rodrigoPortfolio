import { motion } from 'framer-motion'
import { skillGroups } from '@/data/skills'
import { revealUp } from '@/lib/motion'
import { SectionTitle } from '@/components/ui/SectionTitle'

const COLUMNS = 4

const chipContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.05, delayChildren: 0.15 },
  },
}

const chipItem = {
  hidden: { opacity: 0, scale: 0.8, y: 6 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.25, ease: 'easeOut' },
  },
}

export function TechStack() {
  return (
    <section aria-labelledby="tech-stack-heading" className="py-24 sm:py-28">
      <div className="container-page">
        <div id="tech-stack-heading">
          <SectionTitle
            eyebrow="Ferramentas"
            title="Tecnologias com as quais trabalho"
            description="As linguagens, frameworks e infraestrutura que mais utilizo, agrupadas por onde se encaixam na stack."
          />
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.category}
              custom={(index % COLUMNS) * 0.06}
              variants={revealUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, margin: '-60px' }}
              className="rounded-2xl border border-line bg-surface p-6 shadow-card transition-[border-color,box-shadow] duration-300 hover:border-accent/50 hover:shadow-cardHover"
            >
              <h3 className="text-sm font-semibold uppercase tracking-wide text-accent">
                {group.category}
              </h3>

              <motion.ul
                className="mt-4 flex flex-wrap gap-2"
                variants={chipContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, margin: '-60px' }}
              >
                {group.items.map((item) => (
                  <motion.li
                    key={item}
                    variants={chipItem}
                    className="rounded-full bg-accent-soft px-3 py-1 font-mono text-xs text-accent-dim transition-colors duration-200 hover:bg-accent hover:text-white"
                  >
                    {item}
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
