import { motion } from 'framer-motion';
import {
  Brain,
  ChartBar,
  Code,
  Database,
  Layout,
  Network,
  Server,
  type LucideIcon,
} from 'lucide-react';
import { Card } from './Card';
import { cn } from '@/utils/cn';

const iconMap: Record<string, LucideIcon> = {
  code: Code,
  layout: Layout,
  server: Server,
  database: Database,
  chart: ChartBar,
  brain: Brain,
  network: Network,
};

interface SkillCardProps {
  title: string;
  skills: string[];
  icon: string;
  index?: number;
}

export function SkillCard({ title, skills, icon, index = 0 }: SkillCardProps) {
  const Icon = iconMap[icon] ?? Code;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card className="h-full">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-blue/10 text-primary-blue">
            <Icon size={20} aria-hidden="true" />
          </div>
          <h3 className="font-display text-lg font-semibold text-white">{title}</h3>
        </div>
        <ul className="flex flex-wrap gap-2" role="list">
          {skills.map((skill) => (
            <li key={skill}>
              <span
                className={cn(
                  'inline-block rounded-lg border border-border/60 bg-secondary-bg/50 px-3 py-1.5 text-sm text-gray transition-colors hover:border-primary-blue/40 hover:text-white',
                )}
              >
                {skill}
              </span>
            </li>
          ))}
        </ul>
      </Card>
    </motion.div>
  );
}
