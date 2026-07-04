import { Container, SectionTitle } from '@/components/ui/SectionTitle';
import { CertificationCard } from '@/components/ui/CertificationCard';
import { certifications } from '@/data/certifications';

export function Certifications() {
  return (
    <section id="certifications" className="section-padding" aria-label="Certificações">
      <Container>
        <SectionTitle
          subtitle="Qualificações"
          title="Certificações"
          description="Formação contínua em data science, business intelligence e desenvolvimento de software."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((cert, index) => (
            <CertificationCard key={cert.id} certification={cert} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
