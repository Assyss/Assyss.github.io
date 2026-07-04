import { Heart } from 'lucide-react';
import { Container } from '@/components/ui/SectionTitle';
import { SocialLinks } from './SocialLinks';
import { navigation } from '@/data/navigation';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-secondary-bg/50" role="contentinfo">
      <Container className="py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <a href="#hero" className="focus-ring font-display text-2xl font-bold">
              <span className="gradient-text">Bruno Assis</span>
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-secondary-gray">
              Data Scientist, Business Intelligence Analyst e Full Stack Developer
              transformando dados em soluções inteligentes.
            </p>
            <SocialLinks className="mt-5" />
          </div>

          <div>
            <h3 className="mb-4 font-display text-sm font-semibold uppercase tracking-wider text-white">
              Navegação
            </h3>
            <ul className="grid grid-cols-2 gap-2" role="list">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="focus-ring text-sm text-secondary-gray transition-colors hover:text-primary-blue"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-display text-sm font-semibold uppercase tracking-wider text-white">
              Contato
            </h3>
            <ul className="space-y-2 text-sm text-secondary-gray" role="list">
              <li>
                <a
                  href="mailto:bruno.assis@example.com"
                  className="focus-ring transition-colors hover:text-primary-blue"
                >
                  bruno.assis@example.com
                </a>
              </li>
              <li>São Paulo, Brasil</li>
              <li>Disponível para projetos Remote</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-sm text-secondary-gray">
            © {currentYear} Bruno Assis Pereira. Todos os direitos reservados.
          </p>
          <p className="flex items-center gap-1.5 text-sm text-secondary-gray">
            Desenvolvido com
            <Heart size={14} className="text-success-green" aria-label="amor" />
            e React
          </p>
        </div>
      </Container>
    </footer>
  );
}
