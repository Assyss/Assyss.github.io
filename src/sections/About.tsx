import {
  Brain,
  Building2,
  Clock,
  Code,
  Database,
  Globe,
  LineChart,
  Table,
} from 'lucide-react';
import { Container, SectionTitle } from '@/components/ui/SectionTitle';
import { Card } from '@/components/ui/Card';
import { ScrollReveal } from '@/components/effects/ScrollReveal';

const experiences = [
  { icon: Database, label: 'SAP' },
  { icon: Database, label: 'Extração de bases' },
  { icon: Clock, label: 'Automação de processos' },
  { icon: Clock, label: 'Schedule' },
  { icon: Globe, label: 'Remote' },
  { icon: Table, label: 'Excel Avançado' },
  { icon: LineChart, label: 'Tableau' },
  { icon: LineChart, label: 'Business Intelligence' },
  { icon: Brain, label: 'Machine Learning' },
  { icon: Brain, label: 'Inteligência Artificial' },
  { icon: Code, label: 'Desenvolvimento Full Stack' },
];

export function About() {
  return (
    <section id="about" className="section-padding bg-secondary-bg/30" aria-label="Sobre mim">
      <Container>
        <SectionTitle
          subtitle="Sobre Mim"
          title="Transformando dados em valor"
          description="Profissional multidisciplinar com paixão por tecnologia, análise de dados e desenvolvimento de soluções inteligentes."
        />

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <ScrollReveal direction="left">
            <div className="space-y-4 text-base leading-relaxed text-gray">
              <p>
                Sou <strong className="font-semibold text-white">Bruno Assis Pereira</strong>,
                profissional de tecnologia e dados com sólida experiência em transformar
                informações complexas em insights acionáveis para negócios.
              </p>
              <p>
                Atualmente atuo na{' '}
                <strong className="font-semibold text-primary-blue">Samsung</strong>, onde
                desenvolvo soluções de Business Intelligence, automação de processos e
                extração de dados corporativos, contribuindo diretamente para a tomada de
                decisões estratégicas.
              </p>
              <p>
                Minha trajetória combina expertise técnica em{' '}
                <strong className="font-semibold text-white">SAP</strong>,{' '}
                <strong className="font-semibold text-white">Tableau</strong>,{' '}
                <strong className="font-semibold text-white">Excel Avançado</strong> e{' '}
                <strong className="font-semibold text-white">Machine Learning</strong> com
                habilidades de desenvolvimento Full Stack, permitindo criar soluções
                end-to-end que conectam dados, análise e tecnologia.
              </p>
              <p>
                Acredito que a combinação entre análise de dados, inteligência artificial e
                desenvolvimento de software é o caminho para construir soluções que
                realmente impactam os resultados dos negócios.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.2}>
            <Card hover={false} className="h-full">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-blue/10 text-primary-blue">
                  <Building2 size={20} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-white">Experiência</h3>
                  <p className="text-sm text-secondary-gray">Principais competências</p>
                </div>
              </div>

              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2" role="list">
                {experiences.map(({ icon: Icon, label }) => (
                  <li
                    key={label}
                    className="flex items-center gap-3 rounded-xl border border-border/40 bg-background/50 px-4 py-3 transition-colors hover:border-primary-blue/30"
                  >
                    <Icon size={16} className="shrink-0 text-primary-blue" aria-hidden="true" />
                    <span className="text-sm text-gray">{label}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
