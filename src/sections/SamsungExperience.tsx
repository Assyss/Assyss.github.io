import { motion } from 'framer-motion';
import {
  ChartBar,
  Database,
  Download,
  Layout,
  Table,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { Container, SectionTitle } from '@/components/ui/SectionTitle';
import { Card } from '@/components/ui/Card';
import { samsungHighlights } from '@/data/samsung';

const iconMap: Record<string, LucideIcon> = {
  database: Database,
  table: Table,
  chart: ChartBar,
  zap: Zap,
  download: Download,
  layout: Layout,
};

const metrics = [
  { label: 'Dashboards Criados', value: '30+' },
  { label: 'Processos Automatizados', value: '15+' },
  { label: 'Bases Extraídas', value: '50+' },
  { label: 'Relatórios SAP', value: '100+' },
];

export function SamsungExperience() {
  return (
    <section
      id="samsung"
      className="section-padding relative overflow-hidden"
      aria-label="Experiência Samsung"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-primary-blue/5 via-transparent to-success-green/5" />

      <Container className="relative">
        <SectionTitle
          subtitle="Experiência Premium"
          title="Samsung"
          description="Atuação estratégica em Business Intelligence, automação e extração de dados corporativos."
        />

        <div className="mb-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card hover={false} padding="md" className="text-center">
                <p className="font-display text-2xl font-bold gradient-text md:text-3xl">
                  {metric.value}
                </p>
                <p className="mt-1 text-xs text-secondary-gray md:text-sm">{metric.label}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {samsungHighlights.map((highlight, index) => {
            const Icon = iconMap[highlight.icon] ?? Database;

            return (
              <motion.div
                key={highlight.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="group h-full">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-subtle text-primary-blue transition-transform duration-300 group-hover:scale-110">
                      <Icon size={24} aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {highlight.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-secondary-gray">
                    {highlight.description}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          className="mt-12 rounded-2xl border border-border glass p-6 md:p-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="font-display text-xl font-semibold text-white">
                Impacto na Samsung
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-secondary-gray">
                Desenvolvimento de soluções integradas que otimizam processos, reduzem
                tempo operacional e elevam a qualidade das análises estratégicas da
                organização.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {['SAP', 'Excel', 'Tableau', 'Automação', 'BI', 'Remote'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-primary-blue/30 bg-primary-blue/10 px-4 py-1.5 text-sm font-medium text-primary-blue"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
