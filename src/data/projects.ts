import type { Project } from '@/types';

export const projects: Project[] = [
  {
    id: 'news-portal',
    title: 'Portal de Notícias',
    description:
      'Plataforma de notícias com curadoria inteligente, categorização automática e experiência de leitura premium.',
    category: 'Web Application',
    tags: ['React', 'TypeScript', 'API REST'],
    status: 'coming-soon',
    icon: 'newspaper',
  },
  {
    id: 'react-apps',
    title: 'Aplicações React',
    description:
      'Suite de aplicações web modernas com arquitetura escalável, design system e performance otimizada.',
    category: 'Front-end',
    tags: ['React', 'Tailwind', 'Vite'],
    status: 'coming-soon',
    icon: 'react',
  },
  {
    id: 'ai-solutions',
    title: 'Soluções de IA',
    description:
      'Projetos de inteligência artificial aplicada a problemas reais de negócio com modelos preditivos e NLP.',
    category: 'Inteligência Artificial',
    tags: ['Python', 'ML', 'Deep Learning'],
    status: 'coming-soon',
    icon: 'brain',
  },
  {
    id: 'dashboards',
    title: 'Dashboards Executivos',
    description:
      'Painéis analíticos interativos para monitoramento de KPIs, tendências e insights estratégicos em tempo real.',
    category: 'Business Intelligence',
    tags: ['Tableau', 'SAP', 'Excel'],
    status: 'coming-soon',
    icon: 'chart',
  },
  {
    id: 'ml-models',
    title: 'Machine Learning',
    description:
      'Modelos de machine learning para previsão, classificação e otimização de processos empresariais.',
    category: 'Data Science',
    tags: ['Python', 'Scikit-learn', 'TensorFlow'],
    status: 'coming-soon',
    icon: 'cpu',
  },
  {
    id: 'mobile-apps',
    title: 'Apps Mobile',
    description:
      'Aplicações mobile multiplataforma com foco em usabilidade, performance e integração com backends robustos.',
    category: 'Mobile',
    tags: ['React Native', 'APIs', 'UX'],
    status: 'coming-soon',
    icon: 'smartphone',
  },
];
