import { Service } from '@/types'

export const services: Service[] = [
  {
    id: 'frontend',
    title: 'Sites & Aplicativos Web',
    description: 'Landing pages, sistemas web e aplicativos modernos que convertem e encantam.',
    items: ['Landing pages e sites institucionais', 'Aplicativos web completos', 'React & Next.js', 'Performance e acessibilidade'],
    icon: 'layers',
  },
  {
    id: 'ai-ml',
    title: 'Sistemas com IA & ML',
    description: 'Automatize decisões e adicione inteligência real ao seu produto.',
    items: ['Modelos de machine learning', 'NLP e processamento de texto', 'Integração com AWS AI', 'Chatbots e assistentes'],
    icon: 'brain',
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    description: 'Sistemas robustos, escaláveis e prontos para crescer com o seu negócio.',
    items: ['APIs REST com Node.js e Python', 'Arquitetura serverless na AWS', 'Banco de dados e performance', 'Integrações e automações'],
    icon: 'server',
  },
]
