'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  FaCode,
  FaSearch,
  FaRocket,
  FaMobile,
  FaMapMarkerAlt,
  FaUserTie,
  FaArrowRight,
  FaExternalLinkAlt,
  FaCheckCircle,
} from 'react-icons/fa';
import { work, fannsResults } from '@/lib/work';
import { siteConfig } from '@/lib/seo';

const features = [
  {
    icon: FaCode,
    title: 'Custom Websites',
    description:
      'Hand-built Next.js sites, not page-builder templates. Fast, secure and easy to grow as your business does.',
  },
  {
    icon: FaSearch,
    title: 'Local SEO',
    description:
      'Google Business Profile, service pages and on-page SEO so customers in your area find you before your competitors.',
  },
  {
    icon: FaRocket,
    title: 'Built for Speed',
    description:
      'Modern hosting on Vercel with fast load times on phones, which Google rewards and customers notice.',
  },
  {
    icon: FaMobile,
    title: 'Mobile First',
    description:
      'Most of your customers find you on a phone. Every page, form and button is built for that first.',
  },
  {
    icon: FaUserTie,
    title: 'You Talk to the Developer',
    description:
      'No account managers or call centers. The person who builds your site answers your texts and emails.',
  },
  {
    icon: FaMapMarkerAlt,
    title: 'Local to New Orleans',
    description:
      'Based in the Metairie and Kenner area, working with businesses across Greater New Orleans and beyond.',
  },
];

const fireCount = work.filter((w) => w.category === 'Fire & Life Safety').length;

const proof = [
  { number: `${work.length}`, label: 'Client sites live' },
  { number: '~8x', label: "More Google clicks for Fann's Cleaning" },
  { number: fannsResults.impressions, label: "Google appearances for Fann's in 2026" },
  { number: `${fireCount}`, label: 'Fire protection companies served' },
];

const steps = [
  {
    title: 'Free audit and call',
    description:
      'We look at your current site and Google listing and show you exactly what is costing you calls.',
  },
  {
    title: 'We build your site',
    description:
      'Your new website is included when you sign up for a monthly SEO and hosting plan. No big upfront bill.',
  },
  {
    title: 'You get found and get reports',
    description:
      'We keep improving your Google presence every month and send you plain-English reports on clicks and calls.',
  },
];

const serviceAreas = [
  'New Orleans',
  'Metairie',
  'Kenner',
  'Harahan',
  'River Ridge',
  'Gretna',
  'Mandeville',
  'Slidell',
];

const featuredWork = work.filter((w) => w.featured);

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-primary-900 to-accent-900 text-white pt-20">
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute -top-40 -right-40 w-96 h-96 bg-primary-500 rounded-full opacity-20 blur-3xl"
          />
          <motion.div
            animate={{ scale: [1, 1.3, 1], rotate: [0, -90, 0] }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
            className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent-500 rounded-full opacity-20 blur-3xl"
          />
        </div>

        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                New Orleans Web Design{' '}
                <span className="block mt-2 bg-gradient-to-r from-primary-300 via-accent-300 to-primary-300 bg-clip-text text-transparent">
                  That Brings In Calls
                </span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl mb-8 text-slate-200 leading-relaxed"
            >
              Fast custom websites and local SEO for service businesses in Metairie, Kenner
              and Greater New Orleans. Your site is included with our monthly SEO plan.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link href="/audit" className="btn-primary text-lg px-8 py-4">
                Get a Free Website Audit
              </Link>
              <Link
                href="/portfolio"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-lg font-medium rounded-lg text-white bg-transparent hover:bg-white hover:text-slate-900 transition-all duration-200"
              >
                See Our Work
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8"
            >
              {proof.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                    {stat.number}
                  </div>
                  <div className="text-sm text-slate-300">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Recent Work */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Recent Work</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Real sites for real businesses, from fire protection contractors to cleaning
              companies and local agencies.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredWork.map((item, index) => (
              <motion.div
                key={item.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card flex flex-col"
              >
                <span className="inline-block self-start px-3 py-1 text-xs font-semibold bg-primary-100 text-primary-700 rounded-full mb-4">
                  {item.category}
                </span>
                <h3 className="text-2xl font-bold text-slate-800 mb-1">{item.title}</h3>
                <p className="text-sm text-slate-500 mb-4">{item.location}</p>
                <p className="text-slate-600 leading-relaxed mb-6">{item.description}</p>
                <div className="mt-auto pt-4 border-t border-slate-200 flex items-center justify-between">
                  <div>
                    <div className="text-xl font-bold text-primary-600">
                      {item.highlights[0].value}
                    </div>
                    <div className="text-xs text-slate-500">{item.highlights[0].label}</div>
                  </div>
                  {item.caseStudy ? (
                    <Link
                      href={item.caseStudy}
                      className="inline-flex items-center gap-2 font-semibold text-primary-600 hover:text-accent-600"
                    >
                      Read case study <FaArrowRight />
                    </Link>
                  ) : (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-semibold text-primary-600 hover:text-accent-600"
                    >
                      Visit site <FaExternalLinkAlt />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/portfolio" className="btn-secondary">
              View the full portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* Results highlight */}
      <section className="section-padding bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-sm font-semibold uppercase tracking-wide text-primary-600">
                Case study
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-6">
                Fann&apos;s Cleaning went from 3 or 4 Google clicks a month to about 30
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-6">
                We rebuilt their site, added a working quote form and kept working on their
                Google presence every month. Their search clicks and click rate have climbed
                since we started in January 2026.
              </p>
              <Link href="/work/fanns-cleaning" className="btn-primary">
                Read the case study
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 gap-6"
            >
              {[
                { value: fannsResults.clicksBefore, label: 'Clicks a month before (late 2025)' },
                { value: fannsResults.clicksAfter, label: 'Clicks a month in 2026' },
                { value: fannsResults.impressions, label: 'Google appearances in 2026' },
                { value: fannsResults.ctrAfter, label: `Click rate, up from ${fannsResults.ctrBefore}` },
              ].map((s) => (
                <div key={s.label} className="card text-center">
                  <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent mb-2">
                    {s.value}
                  </div>
                  <div className="text-sm text-slate-600">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Why Local Businesses Choose Us
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card group"
              >
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="text-white text-3xl" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-slate-800">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section-padding bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">How It Works</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              One simple monthly plan covers your website, hosting, updates and local SEO.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card"
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 text-white font-bold text-xl flex items-center justify-center mb-6">
                  {index + 1}
                </div>
                <h3 className="text-2xl font-bold mb-3 text-slate-800">{step.title}</h3>
                <p className="text-slate-600 leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <h3 className="text-xl font-semibold text-slate-800 mb-4">Areas we serve</h3>
            <ul className="flex flex-wrap justify-center gap-3">
              {serviceAreas.map((area) => (
                <li
                  key={area}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow text-slate-700"
                >
                  <FaCheckCircle className="text-primary-500" /> {area}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-br from-primary-600 via-accent-600 to-primary-600 text-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Want to see what your site is costing you?
            </h2>
            <p className="text-xl mb-8 text-white/90 leading-relaxed">
              Get a free audit of your website and Google listing, with three specific fixes
              you can make whether or not you work with us.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/audit"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-lg font-semibold rounded-lg text-primary-700 hover:bg-slate-100 transition-all duration-200 shadow-lg"
              >
                Get My Free Audit
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-lg font-medium rounded-lg text-white bg-transparent hover:bg-white hover:text-primary-600 transition-all duration-200"
              >
                Contact {siteConfig.name}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
