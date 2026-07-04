import { motion } from 'framer-motion';
import { Download, Github, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/SectionTitle';
import { SocialLinks } from '@/components/layout/SocialLinks';
import { ParticlesBackground } from '@/components/effects/ParticlesBackground';
import profileImage from '@/assets/profile.svg';

const titles = ['Data Scientist', 'Business Intelligence', 'Full Stack Developer'];

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-20"
      aria-label="Apresentação"
    >
      <div className="absolute inset-0 bg-gradient-radial from-primary-blue/5 via-transparent to-transparent" />
      <ParticlesBackground />

      <Container className="relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <motion.span
              className="mb-4 inline-block rounded-full border border-border bg-card/50 px-4 py-1.5 text-sm text-gray backdrop-blur-sm"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              Disponível para novos projetos
            </motion.span>

            <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Olá, sou{' '}
              <span className="gradient-text">Bruno Assis Pereira</span>
            </h1>

            <div className="mt-4 flex flex-wrap gap-2">
              {titles.map((title, index) => (
                <motion.span
                  key={title}
                  className="rounded-lg border border-border/60 bg-secondary-bg/50 px-3 py-1 text-sm font-medium text-gray"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  {title}
                </motion.span>
              ))}
            </div>

            <motion.p
              className="mt-6 max-w-lg text-lg leading-relaxed text-secondary-gray"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Transformando dados em soluções inteligentes para negócios.
            </motion.p>

            <motion.div
              className="mt-8 flex flex-wrap gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Button
                href={`${import.meta.env.BASE_URL}cv-bruno-assis.pdf`}
                download
                leftIcon={<Download size={18} />}
                aria-label="Download do currículo"
              >
                Download CV
              </Button>
              <Button
                variant="outline"
                href="https://github.com/Assyss"
                external
                leftIcon={<Github size={18} />}
              >
                GitHub
              </Button>
              <Button
                variant="outline"
                href="https://linkedin.com/in/bruno-assis-pereira"
                external
                leftIcon={<Linkedin size={18} />}
              >
                LinkedIn
              </Button>
              <Button
                variant="ghost"
                href="#contact"
                leftIcon={<Mail size={18} />}
              >
                Contato
              </Button>
            </motion.div>

            <motion.div
              className="mt-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <SocialLinks />
            </motion.div>
          </motion.div>

          <motion.div
            className="relative mx-auto flex justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div className="relative">
              <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-primary-blue/20 to-success-green/10 blur-2xl" />
              <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-2 shadow-glow">
                <img
                  src={profileImage}
                  alt="Foto profissional de Bruno Assis Pereira"
                  className="h-72 w-72 rounded-2xl object-cover sm:h-80 sm:w-80 lg:h-96 lg:w-96"
                  loading="eager"
                  width={384}
                  height={384}
                />
              </div>
              <motion.div
                className="absolute -bottom-4 -right-4 rounded-2xl border border-border glass px-4 py-3 shadow-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
              >
                <p className="text-xs text-secondary-gray">Atualmente em</p>
                <p className="font-display font-semibold text-white">Samsung</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
