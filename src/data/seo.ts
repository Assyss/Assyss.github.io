import { BASE_URL, SITE_DESCRIPTION, SITE_NAME } from '@/utils/constants';

export const seoConfig = {
  title: `${SITE_NAME} | Data Scientist & Full Stack Developer`,
  description: SITE_DESCRIPTION,
  keywords: [
    'Bruno Assis Pereira',
    'Data Scientist',
    'Business Intelligence',
    'Full Stack Developer',
    'Samsung',
    'SAP',
    'Tableau',
    'Machine Learning',
    'Python',
    'React',
    'Dashboards',
    'Análise de Dados',
  ].join(', '),
  author: SITE_NAME,
  url: BASE_URL,
  image: `${BASE_URL}/og-image.svg`,
  twitterHandle: '@Assyss',
};

export const jsonLdPerson = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: SITE_NAME,
  jobTitle: ['Data Scientist', 'Business Intelligence Analyst', 'Full Stack Developer'],
  description: SITE_DESCRIPTION,
  url: BASE_URL,
  sameAs: [
    'https://github.com/Assyss',
    'https://linkedin.com/in/bruno-assis-pereira',
  ],
  worksFor: {
    '@type': 'Organization',
    name: 'Samsung',
  },
  knowsAbout: [
    'Data Science',
    'Business Intelligence',
    'Machine Learning',
    'Full Stack Development',
    'SAP',
    'Tableau',
    'Python',
    'React',
  ],
};
