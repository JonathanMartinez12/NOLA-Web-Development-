import { Metadata } from 'next';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string[];
  ogImage?: string;
  ogType?: string;
  canonicalUrl?: string;
}

export const defaultKeywords = [
  'web design New Orleans',
  'web design Metairie',
  'web design Kenner',
  'New Orleans SEO company',
  'local SEO New Orleans',
  'small business website New Orleans',
  'Google Business Profile setup',
  'web design for contractors',
  'fire protection company website',
  'Next.js web development',
];

export const siteConfig = {
  name: 'NOLA Web Development',
  defaultTitle: 'NOLA Web Development | Web Design & Local SEO in New Orleans, Metairie & Kenner',
  description: 'Custom websites and local SEO for service businesses in New Orleans, Metairie and Kenner. Your website is included with our monthly SEO plan. Get a free website audit.',
  url: 'https://nolawebdevelopment.com',
  ogImage: '/images/og-image.jpg',
  creator: 'NOLA Web Development',
  company: {
    name: 'NOLA Web Development',
    address: 'New Orleans, Louisiana',
    phone: '(281) 382-1778',
    email: 'nolawebdev@gmail.com',
  },
};

export function generateMetadata({
  title,
  description = siteConfig.description,
  keywords = defaultKeywords,
  ogImage = siteConfig.ogImage,
  ogType = 'website',
  canonicalUrl,
}: SEOProps = {}): Metadata {
  const fullTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.defaultTitle;

  return {
    title: fullTitle,
    description,
    keywords: keywords.join(', '),
    authors: [{ name: siteConfig.creator }],
    creator: siteConfig.creator,
    publisher: siteConfig.name,
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: canonicalUrl || '/',
    },
    openGraph: {
      type: ogType as any,
      locale: 'en_US',
      url: canonicalUrl || siteConfig.url,
      title: fullTitle,
      description,
      siteName: siteConfig.name,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: siteConfig.name,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    // Set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION in Vercel if you verify with a meta tag.
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } }
      : {}),
  };
}

export const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: siteConfig.name,
  description: siteConfig.description,
  url: siteConfig.url,
  logo: `${siteConfig.url}/logo.png`,
  telephone: siteConfig.company.phone,
  email: siteConfig.company.email,
  image: `${siteConfig.url}${siteConfig.ogImage}`,
  priceRange: '$$',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'New Orleans',
    addressRegion: 'LA',
    addressCountry: 'US',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: '29.9511',
    longitude: '-90.0715',
  },
  areaServed: ['New Orleans', 'Metairie', 'Kenner', 'Harahan', 'River Ridge', 'Gretna', 'Mandeville', 'Slidell'].map(
    (name) => ({ '@type': 'City', name }),
  ),
  serviceType: [
    'Web Development',
    'SEO Services',
    'Website Design',
    'Digital Marketing',
    'E-commerce Development',
  ],
};
