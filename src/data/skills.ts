import { SkillGroup } from '@/types'

export const skillGroups: SkillGroup[] = [
  {
    category: 'Frontend',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'Framer Motion'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Python', 'FastAPI'],
  },
  {
    category: 'Database',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Supabase'],
  },
  {
    category: 'DevOps/Cloud',
    items: ['Docker', 'AWS', 'Serverless', 'Git', 'GitHub'],
  },
  {
    category: 'IA & ML',
    items: ['SageMaker', 'Bedrock', 'Lex', 'NLP', 'Machine Learning'],
  },
]
