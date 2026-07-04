import { motion } from 'framer-motion';
import {
  Brain,
  ChartBar,
  Cpu,
  Layout,
  Newspaper,
  Smartphone,
  type LucideIcon,
} from 'lucide-react';
import { SiReact } from 'react-icons/si';
import { Card } from './Card';
import { cn } from '@/utils/cn';
import type { Project } from '@/types';

const iconMap: Record<string, LucideIcon | typeof SiReact> = {
  newspaper: Newspaper,
  react: SiReact,
  brain: Brain,
  chart: ChartBar,
  cpu: Cpu,
  smartphone: Smartphone,
  layout: Layout,
};

const statusLabels: Record<Project['status'], string> = {
  'coming-soon': 'Em breve',
  'in-progress': 'Em desenvolvimento',
  completed: 'Concluído',
};

const statusColors: Record<Project['status'], string> = {
  'coming-soon': 'bg-primary-blue/10 text-primary-blue',
  'in-progress': 'bg-success-green/10 text-success-green',
  completed: 'bg-secondary-gray/10 text-secondary-gray',
};

interface ProjectCardProps {
  project: Project;
  index?: number;
}

export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const Icon = iconMap[project.icon] ?? Layout;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="h-full"
    >
      <Card className="group flex h-full flex-col">
        <div className="mb-4 flex items-start justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-subtle text-primary-blue transition-transform duration-300 group-hover:scale-110">
            <Icon size={24} aria-hidden="true" />
          </div>
          <span
            className={cn(
              'rounded-full px-3 py-1 text-xs font-medium',
              statusColors[project.status],
            )}
          >
            {statusLabels[project.status]}
          </span>
        </div>

        <span className="mb-2 text-xs font-medium uppercase tracking-wider text-secondary-gray">
          {project.category}
        </span>

        <h3 className="mb-2 font-display text-xl font-semibold text-white">
          {project.title}
        </h3>

        <p className="mb-4 flex-1 text-sm leading-relaxed text-secondary-gray">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-border/40 bg-background/50 px-2.5 py-1 text-xs text-gray"
            >
              {tag}
            </span>
          ))}
        </div>
      </Card>
    </motion.div>
  );
}
