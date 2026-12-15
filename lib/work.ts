// Real client work shown on the home page, the portfolio and case study pages.
// Only put verifiable facts here. Results should come from the client's own
// Search Console / Google Business Profile data.

export type WorkCategory =
  | 'Fire & Life Safety'
  | 'Home Services'
  | 'Professional Services'
  | 'Non-Profit';

export interface WorkItem {
  slug: string;
  title: string;
  category: WorkCategory;
  location: string;
  description: string;
  tags: string[];
  link: string;
  image?: string; // add a 1200x800 screenshot to /public/images/portfolio
  highlights: { value: string; label: string }[];
  caseStudy?: string; // path to a case study page
  featured?: boolean;
}

export const work: WorkItem[] = [
  {
    slug: 'fanns-cleaning',
    title: "Fann's Cleaning Services",
    category: 'Home Services',
    location: 'Tomball, TX',
    description:
      'New Next.js site with an online quote form, plus monthly local SEO and Google Business Profile work for a residential and commercial cleaning company.',
    tags: ['Next.js', 'Local SEO', 'Google Business Profile', 'Quote form'],
    link: 'https://fannscleaningservices.com/',
    image: '/images/portfolio/fanns-cleaning-services.png',
    highlights: [
      { value: '~8x', label: 'More Google clicks a month' },
      { value: '20,899', label: 'Google search appearances in 2026' },
      { value: '2.8%', label: 'Click rate, up from 1.9%' },
    ],
    caseStudy: '/work/fanns-cleaning',
    featured: true,
  },
  {
    slug: 'atlantis-fire',
    title: 'Atlantis Fire Protection',
    category: 'Fire & Life Safety',
    location: 'Nationwide',
    description:
      'Parent-company site for a group of fire alarm, sprinkler and special hazard companies, with a careers page tied into their HR platform and a DNS move that kept their Microsoft 365 email running.',
    tags: ['Next.js', 'Vercel', 'Careers integration', 'DNS migration'],
    link: 'https://atlantisfire.com/',
    highlights: [
      { value: 'Multi', label: 'Company portfolio' },
      { value: 'M365', label: 'Email kept running' },
      { value: 'Next.js', label: 'Fast, modern build' },
    ],
    featured: true,
  },
  {
    slug: 'palmetto-fire',
    title: 'Palmetto Fire Services',
    category: 'Fire & Life Safety',
    location: 'Little River, SC',
    description:
      'Fire alarm, mass notification and life safety contractor site with a page for each service line and a domain setup that kept their existing email intact.',
    tags: ['Next.js', 'Vercel', 'Service pages'],
    link: 'https://palmettofireservices.com/',
    highlights: [
      { value: '7', label: 'Service lines covered' },
      { value: 'Local', label: 'SEO-ready structure' },
      { value: 'Next.js', label: 'Fast, modern build' },
    ],
    featured: true,
  },
  {
    slug: 'austin-morgan-fire',
    title: 'Austin Morgan Fire & Safety',
    category: 'Fire & Life Safety',
    location: 'Rockwall, TX',
    description:
      'Commercial fire alarm, monitoring and extinguisher service site, launched in December 2026 with a same-day DNS cutover.',
    tags: ['Next.js', 'Vercel', 'Go-live cutover'],
    link: 'https://austinmorganfire.com/',
    highlights: [
      { value: '4', label: 'Core services' },
      { value: 'Dec 2026', label: 'Launched' },
      { value: 'Next.js', label: 'Fast, modern build' },
    ],
  },
  {
    slug: 'mccoy-fire',
    title: 'McCoy Fire & Safety',
    category: 'Fire & Life Safety',
    location: 'Southeast US',
    description:
      'Full rebuild for a sprinkler, alarm and suppression contractor serving eight Southeastern states, with service pages for each system type.',
    tags: ['Next.js', 'Vercel', 'Multi-state'],
    link: 'https://mccoyfire.com/',
    highlights: [
      { value: '8', label: 'States served' },
      { value: '10', label: 'Service pages' },
      { value: 'Next.js', label: 'Fast, modern build' },
    ],
  },
  {
    slug: 'martinez-insurance',
    title: 'Martinez Insurance Solutions',
    category: 'Professional Services',
    location: 'Metairie, LA',
    description:
      'Bilingual English/Spanish site and Google Business Profile for a local Medicare agency, built to rank for Medicare searches in Metairie and New Orleans.',
    tags: ['Next.js', 'English & Spanish', 'Local SEO'],
    link: 'https://martinezinsurancesolutions.com/',
    highlights: [
      { value: 'EN / ES', label: 'Bilingual' },
      { value: 'Metairie', label: 'Local SEO target' },
      { value: 'GBP', label: 'Profile set up' },
    ],
  },
  {
    slug: 'mendez-income-tax',
    title: 'Mendez Income Tax',
    category: 'Professional Services',
    location: 'Louisiana',
    description:
      'Bilingual tax preparation site with appointment booking and a custom domain.',
    tags: ['English & Spanish', 'Booking', 'Custom domain'],
    link: 'https://mendezincometax.com/',
    image: '/images/portfolio/mendez-income-tax.png',
    highlights: [
      { value: 'EN / ES', label: 'Bilingual' },
      { value: 'Online', label: 'Appointment booking' },
      { value: 'Custom', label: 'Domain & email' },
    ],
  },
  {
    slug: 'krewe-of-christmas',
    title: 'Krewe of Christmas',
    category: 'Non-Profit',
    location: 'New Orleans, LA',
    description:
      'Festive site for a New Orleans non-profit with event information, a photo gallery and a contact form.',
    tags: ['Firebase', 'Gallery', 'Donations'],
    link: 'https://krewe-of-christmas-website.web.app/',
    image: '/images/portfolio/krewe-of-christmas.png',
    highlights: [
      { value: 'NOLA', label: 'Non-profit' },
      { value: 'Events', label: 'Calendar & info' },
      { value: 'Gallery', label: 'Animated photos' },
    ],
  },
];

export const workCategories: ('All' | WorkCategory)[] = [
  'All',
  'Fire & Life Safety',
  'Home Services',
  'Professional Services',
  'Non-Profit',
];

// Fann's Cleaning results, from Google Search Console (Jan 20 - Dec 12, 2026)
export const fannsResults = {
  clicksBefore: '3-4',
  clicksAfter: '~30',
  totalClicks: '332',
  impressions: '20,899',
  ctrBefore: '1.9%',
  ctrAfter: '2.8%',
  rating: '4.9',
  reviews: '79',
  monthly: [
    { month: 'Feb', clicks: 25 },
    { month: 'Mar', clicks: 26 },
    { month: 'Apr', clicks: 27 },
    { month: 'May', clicks: 35 },
    { month: 'Jun', clicks: 32 },
    { month: 'Jul', clicks: 30 },
    { month: 'Aug', clicks: 36 },
    { month: 'Sep', clicks: 21 },
    { month: 'Oct', clicks: 29 },
    { month: 'Nov', clicks: 33 },
  ],
};
