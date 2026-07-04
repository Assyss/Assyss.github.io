import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Home, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/SectionTitle';
import { ParticlesBackground } from '@/components/effects/ParticlesBackground';
import { seoConfig } from '@/data/seo';

export function NotFoundPage() {
  return (
    <>
      <Helmet>
        <title>404 — Página não encontrada | {seoConfig.author}</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
        <ParticlesBackground />
        <div className="absolute inset-0 bg-gradient-radial from-primary-blue/5 via-transparent to-transparent" />

        <Container className="relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="font-display text-8xl font-bold gradient-text md:text-9xl">404</p>
            <h1 className="mt-4 font-display text-2xl font-semibold text-white md:text-3xl">
              Página não encontrada
            </h1>
            <p className="mx-auto mt-4 max-w-md text-secondary-gray">
              A página que você procura não existe ou foi movida. Volte para a página
              inicial para continuar explorando o portfólio.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link to="/">
                <Button leftIcon={<Home size={18} />}>Página Inicial</Button>
              </Link>
              <Button
                variant="outline"
                leftIcon={<ArrowLeft size={18} />}
                onClick={() => window.history.back()}
              >
                Voltar
              </Button>
            </div>
          </motion.div>
        </Container>
      </section>
    </>
  );
}
