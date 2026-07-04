import { motion } from 'framer-motion';
import { Award, Brain, BadgeCheck, Code, type LucideIcon } from 'lucide-react';
import { Card } from './Card';
import type { Certification } from '@/types';

const iconMap: Record<string, LucideIcon> = {
  award: Award,
  certificate: BadgeCheck,
  brain: Brain,
  code: Code,
};

interface CertificationCardProps {
  certification: Certification;
  index?: number;
}

export function CertificationCard({ certification, index = 0 }: CertificationCardProps) {
  const Icon = iconMap[certification.icon] ?? Award;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="h-full"
    >
      <Card padding="md" className="group h-full">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-success-green/10 text-success-green transition-transform duration-300 group-hover:scale-110">
            <Icon size={22} aria-hidden="true" />
          </div>
          <span className="rounded-full bg-primary-blue/10 px-3 py-1 text-xs font-medium text-primary-blue">
            {certification.year}
          </span>
        </div>

        <h3 className="mb-1 font-display text-lg font-semibold text-white">
          {certification.title}
        </h3>
        <p className="mb-2 text-sm text-secondary-gray">{certification.issuer}</p>

        {certification.credentialId && (
          <p className="text-xs text-secondary-gray/70">
            ID: {certification.credentialId}
          </p>
        )}
      </Card>
    </motion.div>
  );
}
