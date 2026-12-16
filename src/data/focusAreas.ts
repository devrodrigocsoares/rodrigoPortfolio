import { FocusArea } from '@/types'

export const focusAreas: FocusArea[] = [
  {
    icon: 'layers',
    title: 'Designer',
    description:
      'Valorizo estrutura de conteúdo simples, padrões de design limpos e interações bem pensadas.',
    groups: [
      { label: 'Especialidades', items: ['UX', 'UI', 'Web'] },
      { label: 'Ferramentas', items: ['Figma'] },
    ],
  },
  {
    icon: 'terminal',
    title: 'Dev Frontend',
    description:
      'Gosto de programar do zero e de dar vida às ideias no navegador.',
    groups: [
      { label: 'Linguagens', items: ['HTML5', 'CSS3', 'JavaScript', 'ReactJS'] },
      { label: 'Ferramentas', items: ['Bootstrap', 'Tailwind CSS'] },
    ],
  },
  {
    icon: 'server',
    title: 'Dev Backend',
    description:
      'Integrar machine learning e regras de negócio no back-end automatiza decisões e melhora a experiência do usuário.',
    groups: [
      { label: 'Linguagens', items: ['C', 'JavaScript', 'TypeScript', 'Python'] },
      { label: 'Ferramentas', items: ['PostgreSQL', 'MongoDB', 'Node', 'AWS'] },
    ],
  },
]
