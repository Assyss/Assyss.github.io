import { Container, SectionTitle } from '@/components/ui/SectionTitle';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { projects } from '@/data/projects';

export function Projects() {
  return (
    <section
      id="projects"
      className="section-padding bg-secondary-bg/30"
      aria-label="Projetos"
    >
      <Container>
        <SectionTitle
          subtitle="Portfólio"
          title="Projetos"
          description="Seleção de projetos em desenvolvimento e soluções preparadas para o futuro."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
