import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ScrollProgressBar } from '@/components/effects/ScrollProgressBar';
import { ScrollToTop } from '@/components/effects/ScrollToTop';
import { GlowCursor } from '@/components/effects/GlowCursor';
import { Loader } from '@/components/ui/Loader';
import {
  Hero,
  About,
  TimelineSection,
  Skills,
  SamsungExperience,
  Projects,
  Certifications,
  Stats,
  Contact,
} from '@/sections';
import { seoConfig, jsonLdPerson } from '@/data/seo';

export function HomePage() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <Loader />;
  }

  return (
    <>
      <Helmet>
        <title>{seoConfig.title}</title>
        <meta name="description" content={seoConfig.description} />
        <meta name="keywords" content={seoConfig.keywords} />
        <meta name="author" content={seoConfig.author} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={seoConfig.url} />

        <meta property="og:type" content="website" />
        <meta property="og:title" content={seoConfig.title} />
        <meta property="og:description" content={seoConfig.description} />
        <meta property="og:url" content={seoConfig.url} />
        <meta property="og:image" content={seoConfig.image} />
        <meta property="og:locale" content="pt_BR" />
        <meta property="og:site_name" content={seoConfig.author} />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seoConfig.title} />
        <meta name="twitter:description" content={seoConfig.description} />
        <meta name="twitter:image" content={seoConfig.image} />
        <meta name="twitter:creator" content={seoConfig.twitterHandle} />

        <script type="application/ld+json">{JSON.stringify(jsonLdPerson)}</script>
      </Helmet>

      <ScrollProgressBar />
      <GlowCursor />
      <Navbar />

      <main id="main-content">
        <Hero />
        <About />
        <TimelineSection />
        <Skills />
        <SamsungExperience />
        <Projects />
        <Certifications />
        <Stats />
        <Contact />
      </main>

      <Footer />
      <ScrollToTop />
    </>
  );
}
