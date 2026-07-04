import type { SkillCategory } from '@/types';

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Linguagens',
    icon: 'code',
    skills: ['Python', 'Java', 'JavaScript', 'TypeScript', 'Node', 'R'],
  },
  {
    id: 'frontend',
    title: 'Front-end',
    icon: 'layout',
    skills: ['React', 'HTML', 'CSS', 'Tailwind'],
  },
  {
    id: 'backend',
    title: 'Back-end',
    icon: 'server',
    skills: ['Node', 'APIs REST'],
  },
  {
    id: 'database',
    title: 'Banco de Dados',
    icon: 'database',
    skills: ['MySQL', 'MongoDB', 'Neo4j', 'SQL'],
  },
  {
    id: 'bi',
    title: 'Business Intelligence',
    icon: 'chart',
    skills: ['SAP', 'Excel', 'Tableau', 'Dashboards'],
  },
  {
    id: 'ai',
    title: 'Inteligência Artificial',
    icon: 'brain',
    skills: ['Machine Learning', 'Deep Learning', 'Redes Neurais'],
  },
  {
    id: 'infra',
    title: 'Infraestrutura',
    icon: 'network',
    skills: ['TCP/IP', 'DNS', 'Firewall', 'Linux'],
  },
];
