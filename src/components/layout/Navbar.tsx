import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { navigation } from '@/data/navigation';
import { cn } from '@/utils/cn';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('#hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = navigation.map((item) => item.href.replace('#', ''));
      for (const section of sections.reverse()) {
        const element = document.getElementById(section);
        if (element && element.getBoundingClientRect().top <= 120) {
          setActiveSection(`#${section}`);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    setActiveSection(href);
  };

  return (
    <header
      className={cn(
        'fixed left-0 right-0 top-0 z-50 transition-all duration-300',
        isScrolled ? 'glass-strong shadow-lg' : 'bg-transparent',
      )}
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"
        aria-label="Navegação principal"
      >
        <a
          href="#hero"
          className="focus-ring font-display text-xl font-bold text-white"
          aria-label="Ir para início"
        >
          <span className="gradient-text">BA</span>
          <span className="hidden sm:inline">.</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex" role="list">
          {navigation.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={cn(
                  'focus-ring rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  activeSection === item.href
                    ? 'text-primary-blue'
                    : 'text-gray hover:text-white',
                )}
                aria-current={activeSection === item.href ? 'page' : undefined}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="focus-ring hidden rounded-xl bg-primary-blue px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-hover-blue lg:inline-flex"
        >
          Contato
        </a>

        <button
          type="button"
          className="focus-ring flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card text-white lg:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-border/50 glass-strong lg:hidden"
          >
            <ul className="space-y-1 px-4 py-4" role="list">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => handleNavClick(item.href)}
                    className={cn(
                      'focus-ring block rounded-xl px-4 py-3 text-base font-medium transition-colors',
                      activeSection === item.href
                        ? 'bg-primary-blue/10 text-primary-blue'
                        : 'text-gray hover:bg-card hover:text-white',
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href="#contact"
                  onClick={() => handleNavClick('#contact')}
                  className="focus-ring block rounded-xl bg-primary-blue px-4 py-3 text-center text-base font-medium text-white"
                >
                  Contato
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
