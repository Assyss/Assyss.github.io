import { Container, SectionTitle } from '@/components/ui/SectionTitle';
import { SkillCard } from '@/components/ui/SkillCard';
import { skillCategories } from '@/data/skills';

export function Skills() {
  return (
    <section
      id="skills"
      className="section-padding bg-secondary-bg/30"
      aria-label="Habilidades técnicas"
    >
      <Container>
        <SectionTitle
          subtitle="Competências"
          title="Skills & Tecnologias"
          description="Stack completo para análise de dados, business intelligence e desenvolvimento de software."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {skillCategories.map((category, index) => (
            <SkillCard
              key={category.id}
              title={category.title}
              skills={category.skills}
              icon={category.icon}
              index={index}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
