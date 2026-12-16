export interface Service {
  id: string
  title: string
  description: string
  items: string[]
}

export const services: Service[] = [
  {
    id: 'frontend',
    title: 'Desenvolvimento Frontend',
    description: 'Interfaces modernas, rápidas e responsivas que os usuários adoram usar.',
    items: ['React & Next.js', 'Design systems', 'Animações e microinterações', 'Performance e acessibilidade'],
  },
  {
    id: 'ai-ml',
    title: 'Sistemas com IA & ML',
    description: 'Automatize decisões e adicione inteligência real ao seu produto.',
    items: ['Modelos de machine learning', 'NLP e processamento de texto', 'Integração com AWS AI', 'Chatbots e assistentes'],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    description: 'Sistemas robustos, escaláveis e prontos para crescer com o seu negócio.',
    items: ['APIs REST com Node.js e Python', 'Arquitetura serverless na AWS', 'Banco de dados e performance', 'Integrações e automações'],
  },
]
