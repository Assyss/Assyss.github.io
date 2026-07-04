import { motion } from 'framer-motion';
import { ChartBar, Clock, Folder, Layers, type LucideIcon } from 'lucide-react';
import { Container, SectionTitle } from '@/components/ui/SectionTitle';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { Card } from '@/components/ui/Card';
import { stats } from '@/data/stats';

const iconMap: Record<string, LucideIcon> = {
  folder: Folder,
  layers: Layers,
  clock: Clock,
  chart: ChartBar,
};

export function Stats() {
  return (
    <section
      id="stats"
      className="section-padding bg-secondary-bg/30"
      aria-label="Estatísticas"
    >
      <Container>
        <SectionTitle
          subtitle="Números"
          title="Em Números"
          description="Resultados que refletem dedicação, experiência e impacto em projetos de dados e tecnologia."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = iconMap[stat.icon] ?? Folder;

            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Card hover={false} padding="lg" className="text-center">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-blue/10 text-primary-blue">
                    <Icon size={24} aria-hidden="true" />
                  </div>
                  <p className="font-display text-4xl font-bold text-white md:text-5xl">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-2 text-sm text-secondary-gray">{stat.label}</p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
