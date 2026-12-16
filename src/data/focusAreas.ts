import { FocusArea } from '@/types'

export const focusAreas: FocusArea[] = [
  {
    icon: 'layers',
    title: 'Designer',
    description:
      'Design pra mim não é sobre deixar bonito. É sobre fazer o usuário chegar onde precisa sem nem perceber o caminho. Quando isso acontece, o trabalho foi bem feito.',
    groups: [
      { label: 'O que entrego', items: ['Interfaces intuitivas', 'Protótipos no Figma', 'Design Systems'] },
    ],
  },
  {
    icon: 'terminal',
    title: 'Dev Frontend',
    description:
      'Gosto quando o front está tão bem feito que parece que simplesmente funciona. Sem travar, sem quebrar, sem surpresa. É isso que busco em cada projeto.',
    groups: [
      { label: 'O que entrego', items: ['SPAs com React', 'Alta performance', 'Mobile-first'] },
    ],
  },
  {
    icon: 'server',
    title: 'Dev Backend',
    description:
      'Trabalho no back-end porque é onde a lógica real mora. Quando você adiciona IA a essa lógica, o sistema começa a trabalhar por você. Isso me motiva.',
    groups: [
      { label: 'O que entrego', items: ['APIs robustas', 'Integração com IA', 'Cloud AWS'] },
    ],
  },
]
