import Link from 'next/link';
import { Metadata } from 'next';
import { FaExternalLinkAlt, FaCheckCircle } from 'react-icons/fa';
import { generateMetadata } from '@/lib/seo';
import { fannsResults } from '@/lib/work';

export const metadata: Metadata = generateMetadata({
  title: "Case Study: Fann's Cleaning Services, ~8x More Google Clicks",
  description:
    "How a new Next.js website and monthly local SEO took Fann's Cleaning Services from 3-4 Google clicks a month to about 30, with 20,899 search appearances in 2026.",
  canonicalUrl: '/work/fanns-cleaning',
});

const whatWeDid = [
  'Rebuilt the website in Next.js, fast on phones and easy to update',
  'Added an online quote form that sends requests straight to the owner',
  'On-page SEO on every page: titles, descriptions and content for local cleaning searches',
  'Set up and keep improving their Google Business Profile',
  'Monthly updates and plain-English reports on clicks, calls and reviews',
];

export default function FannsCaseStudy() {
  const max = Math.max(...fannsResults.monthly.map((m) => m.clicks));

  return (
    <div className="pt-20">
      <section className="section-padding bg-gradient-to-br from-slate-900 via-primary-900 to-accent-900 text-white">
        <div className="container-custom max-w-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary-300 mb-4">
            Case study · Home services · Tomball, TX
          </p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Fann&apos;s Cleaning Services
          </h1>
          <p className="text-xl text-slate-200 leading-relaxed">
            From {fannsResults.clicksBefore} Google clicks a month to about 30, after a new
            website and monthly local SEO.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: `${fannsResults.clicksBefore} → ${fannsResults.clicksAfter}`, label: 'Google clicks a month' },
            { value: fannsResults.impressions, label: 'Search appearances, Jan to Dec 2026' },
            { value: `${fannsResults.ctrBefore} → ${fannsResults.ctrAfter}`, label: 'Click rate, Feb to Nov' },
            { value: fannsResults.rating, label: `Stars on ${fannsResults.reviews} Google reviews` },
          ].map((s) => (
            <div key={s.label} className="card text-center">
              <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent mb-2">
                {s.value}
              </div>
              <div className="text-sm text-slate-600">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="section-padding bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="container-custom max-w-4xl space-y-12">
          <div>
            <h2 className="text-3xl font-bold mb-4">The problem</h2>
            <p className="text-lg text-slate-700 leading-relaxed">
              Fann&apos;s had loyal customers and strong reviews, but almost nobody found
              them on Google. In late 2025 their site got 3 or 4 clicks a month from search,
              and it showed up in Google results only a few hundred times all year.
            </p>
          </div>

          <div>
            <h2 className="text-3xl font-bold mb-4">What we did</h2>
            <ul className="space-y-3">
              {whatWeDid.map((item) => (
                <li key={item} className="flex items-start gap-3 text-lg text-slate-700">
                  <FaCheckCircle className="text-primary-500 mt-1 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-3xl font-bold mb-4">The results</h2>
            <p className="text-lg text-slate-700 leading-relaxed mb-8">
              Since we started in January 2026 the site has earned {fannsResults.totalClicks}{' '}
              clicks from Google and {fannsResults.impressions} search appearances. Clicks
              settled at about 30 a month, and more people click when they see the listing.
            </p>
            <div className="card">
              <p className="text-sm font-semibold text-slate-600 mb-4">
                Google search clicks per month, 2026
              </p>
              <div className="flex items-end gap-2 h-48" role="img" aria-label="Monthly Google clicks for Fann's Cleaning, February to November 2026">
                {fannsResults.monthly.map((m) => (
                  <div key={m.month} className="flex-1 flex flex-col items-center justify-end h-full">
                    <span className="text-xs text-slate-600 mb-1">{m.clicks}</span>
                    <div
                      className="w-full rounded-t bg-gradient-to-t from-primary-600 to-accent-500"
                      style={{ height: `${(m.clicks / max) * 100}%` }}
                    />
                    <span className="text-xs text-slate-500 mt-2">{m.month}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-500 mt-4">
                Source: Fann&apos;s Cleaning Services Google Search Console. Late 2025
                averaged 3 to 4 clicks a month.
              </p>
            </div>
          </div>

          {/* Add a client quote here once Fann's approves one. */}

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="https://fannscleaningservices.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              Visit fannscleaningservices.com <FaExternalLinkAlt className="ml-2" />
            </a>
            <Link href="/audit" className="btn-primary">
              Get a free audit of your site
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
