import { FocusArea } from '@/types'

export const focusAreas: FocusArea[] = [
  {
    icon: 'layers',
    title: 'Designer',
    description:
      'Valorizo estrutura de conteúdo simples, padrões de design limpos e interações bem pensadas.',
    groups: [
      { label: 'O que gosto de criar', items: ['UX', 'UI', 'Web'] },
      { label: 'Ferramentas de design', items: ['Figma'] },
    ],
  },
  {
    icon: 'terminal',
    title: 'Dev Frontend',
    description:
      'Gosto de programar do zero e de dar vida às ideias no navegador.',
    groups: [
      { label: 'Linguagens que falo', items: ['HTML5', 'CSS3', 'JavaScript', 'ReactJS'] },
      { label: 'Ferramentas', items: ['Bootstrap', 'Tailwind CSS'] },
    ],
  },
  {
    icon: 'server',
    title: 'Dev Backend',
    description:
      'Integrar machine learning e regras de negócio no back-end automatiza decisões e melhora a experiência do usuário.',
    groups: [
      { label: 'Linguagens que falo', items: ['C', 'JavaScript', 'TypeScript', 'Python'] },
      { label: 'Ferramentas', items: ['PostgreSQL', 'MongoDB', 'Node', 'AWS'] },
    ],
  },
]
