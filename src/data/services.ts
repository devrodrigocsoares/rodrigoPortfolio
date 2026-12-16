import { Service } from '@/types'

export const services: Service[] = [
  {
    id: 'frontend',
    title: 'Sites & Aplicativos',
    description: 'Do site da sua empresa ao aplicativo que seu cliente vai usar todo dia — bonito, rápido e fácil de usar.',
    items: ['Site institucional ou landing page', 'Aplicativo web para o seu negócio', 'Loja virtual ou sistema de agendamento', 'Design moderno e adaptado para celular'],
    icon: 'layers',
  },
  {
    id: 'ai-ml',
    title: 'Inteligência Artificial',
    description: 'Automatize tarefas repetitivas e deixe a tecnologia trabalhar enquanto você foca no que importa.',
    items: ['Chatbot que responde clientes automaticamente', 'Análise automática de dados', 'Recomendações personalizadas para usuários', 'Automação de processos manuais'],
    icon: 'brain',
  },
  {
    id: 'backend',
    title: 'Sistemas & Integrações',
    description: 'O motor que faz tudo funcionar nos bastidores — seguro, estável e pronto para crescer com você.',
    items: ['Integração com pagamentos e WhatsApp', 'Painel para gerenciar seu negócio', 'Conexão entre plataformas e serviços', 'Sistema que não trava com muitos usuários'],
    icon: 'server',
  },
]
