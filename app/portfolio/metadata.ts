import { Metadata } from 'next';
import { generateMetadata } from '@/lib/seo';

export const metadata: Metadata = generateMetadata({
  title: 'Portfolio | Websites for Fire Protection, Home Services & Local Businesses',
  description: 'Websites we built for fire protection contractors, Fann\'s Cleaning Services, Martinez Insurance Solutions and more, with real results from local SEO. Based in New Orleans.',
  keywords: [
    'web development portfolio',
    'New Orleans web design projects',
    'NOLA website examples',
    'custom website portfolio',
    'non-profit web design',
    'professional services websites',
    'WordPress development examples',
    'Firebase web applications',
    'tax services website',
    'charity website design',
    'cleaning services website',
    'home services web design',
    'local business SEO',
  ],
  canonicalUrl: '/portfolio',
  ogImage: '/images/portfolio-og.jpg',
});
