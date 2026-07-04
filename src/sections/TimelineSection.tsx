import { Container, SectionTitle } from '@/components/ui/SectionTitle';
import { Timeline } from '@/components/ui/Timeline';
import { timelineItems } from '@/data/timeline';

export function TimelineSection() {
  return (
    <section id="timeline" className="section-padding" aria-label="Linha do tempo profissional">
      <Container>
        <SectionTitle
          subtitle="Trajetória"
          title="Linha do Tempo"
          description="Uma jornada de evolução contínua em dados, tecnologia e business intelligence."
        />
        <Timeline items={timelineItems} />
      </Container>
    </section>
  );
}
