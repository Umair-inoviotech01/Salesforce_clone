import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import AskPiper from '../components/home/AskPiper.jsx';
import { industryPricing, pricingFaq, rolePricing } from '../data/pricingPage.js';
import { api } from '../lib/api.js';

const CURRENCIES = {
  USD: { symbol: '$', rate: 1, label: 'USD ($)' },
  INR: { symbol: '₹', rate: 84, label: 'INR (₹)' },
  EUR: { symbol: '€', rate: 0.92, label: 'EUR (€)' },
  GBP: { symbol: '£', rate: 0.79, label: 'GBP (£)' },
};

const HERO_HILLS_BG =
  'https://wp.sfdcdigital.com/en-in/wp-content/uploads/sites/21/2023/06/contact-us-footer.jpg?w=1024';

function buildEditions(plan) {
  const name = plan.title;
  const isIndustry = plan.group === 'industry';

  if (plan.id === 'public-sector') {
    return [
      {
        name: 'Enterprise Edition',
        usdMonthly: 300,
        badge: '',
        description:
          'Deliver modern digital government services, licensing, permitting, and constituent case management.',
        ctaLabel: 'Start free trial',
        ctaHref: '/get-started',
        features: [
          'Constituent 360 & OmniStudio digital workflows',
          'Licensing, permitting, and inspections management',
          'Case & grant lifecycle tracking with audit trails',
          'FedRAMP / Government Cloud security controls',
        ],
      },
      {
        name: 'Unlimited Edition',
        usdMonthly: 475,
        badge: 'Most Popular',
        description:
          'Complete public sector automation with 24/7 Premier Support, full sandboxes, and built-in analytics.',
        ctaLabel: 'Start free trial',
        ctaHref: '/get-started',
        features: [
          'Everything in Enterprise Edition',
          'Full sandbox environments & automated testing',
          'Predictive analytics & agency performance dashboards',
          '24/7 Premier Success Plan included',
        ],
      },
      {
        name: 'Agentforce 1 Public Sector',
        usdMonthly: 650,
        badge: 'AI-Powered',
        description:
          'Combine autonomous Agentforce AI agents, Data 360, and trusted governance to serve citizens faster.',
        ctaLabel: 'Contact Sales',
        ctaHref: '/contact',
        features: [
          'Everything in Unlimited Edition',
          'Autonomous Agentforce citizen-service & intake agents',
          'Data 360 unified agency data & zero-copy integration',
          'Einstein Trust Layer with zero data retention',
        ],
      },
    ];
  }

  return [
    {
      name: isIndustry ? `${name} Enterprise` : 'Starter Suite',
      usdMonthly: isIndustry ? 300 : 25,
      badge: '',
      description: isIndustry
        ? `Industry-tailored workflows, data model, and automation built specifically for ${name}.`
        : `All-in-one ${name} essentials with quick setup, guided onboarding, and out-of-the-box CRM.`,
      ctaLabel: 'Start free trial',
      ctaHref: '/get-started',
      features: [
        `Pre-built ${name} data model & workflows`,
        'Unified customer profiles & activity timeline',
        'Custom reports, dashboards & mobile access',
        'Standard Success Plan & Trailhead onboarding',
      ],
    },
    {
      name: isIndustry ? `${name} Unlimited` : 'Enterprise Edition',
      usdMonthly: isIndustry ? 475 : 165,
      badge: 'Most Popular',
      description: `Deeply customizable ${name} automation, workflow approvals, and API integration at scale.`,
      ctaLabel: 'Start free trial',
      ctaHref: '/get-started',
      features: [
        'Everything in the previous tier',
        'Advanced Flow automation & approval orchestration',
        'Web services API & MuleSoft / AppExchange connectors',
        'Full sandbox testing & role-based permissions',
      ],
    },
    {
      name: 'Agentforce 1 Edition',
      usdMonthly: isIndustry ? 650 : 550,
      badge: 'Best AI Value',
      description: `Maximize ${name} productivity with autonomous Agentforce AI agents, Data 360, Slack, and Premier Support.`,
      ctaLabel: 'Contact Sales',
      ctaHref: '/contact',
      features: [
        'Everything in Enterprise & Unlimited',
        'Autonomous Agentforce AI agents with Trust Layer',
        'Data 360 harmonization & real-time customer context',
        'Integrated Slack workspace & 24/7 Premier Support',
      ],
    },
  ];
}

function formatPrice(usdAmount, currencyKey) {
  const cur = CURRENCIES[currencyKey] || CURRENCIES.USD;
  const converted = Math.round(usdAmount * cur.rate);
  return `${cur.symbol}${converted.toLocaleString()}`;
}

export default function PricingDetail() {
  const { slug } = useParams();
  const [currency, setCurrency] = useState('USD');
  const [openFaq, setOpenFaq] = useState(pricingFaq[0].id);
  const [remotePlan, setRemotePlan] = useState(null);

  const staticRole = rolePricing.find((item) => item.id === slug);
  const staticIndustry = industryPricing.find((item) => item.id === slug);
  const staticPlan = staticRole
    ? { ...staticRole, group: 'role' }
    : staticIndustry
      ? { ...staticIndustry, group: 'industry' }
      : null;

  useEffect(() => {
    let active = true;
    const prefix = staticIndustry ? `industry-${slug}` : `role-${slug}`;
    api
      .get(`/api/pricing/${encodeURIComponent(prefix)}`)
      .then((res) => {
        if (active && res?.data) setRemotePlan(res.data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [slug, staticIndustry]);

  const plan = remotePlan
    ? {
        id: slug,
        title: remotePlan.title,
        body: remotePlan.body,
        group: remotePlan.group,
        overviewHref: remotePlan.overviewHref || staticPlan?.overviewHref,
      }
    : staticPlan || {
        id: slug,
        title: String(slug || 'Salesforce')
          .replace(/-/g, ' ')
          .replace(/\b\w/g, (ch) => ch.toUpperCase()),
        body: 'Drive efficient growth with fully customizable Salesforce CRM and Agentforce software.',
        group: 'role',
        overviewHref: '/products',
      };

  const editions = buildEditions(plan);
  const overviewHref =
    plan.overviewHref ||
    (plan.group === 'industry' ? `/industries/${plan.id}` : '/products');

  return (
    <main className="product-page bg-white text-[#181818]">
      {/* Sticky Subnav matching live salesforce.com/<product>/pricing/ */}
      <nav
        aria-label={`${plan.title} pricing navigation`}
        className="sticky top-14 z-30 border-b border-[#e5ebf2] bg-white/95 backdrop-blur-md lg:top-16"
      >
        <div className="container-page flex min-h-[54px] items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-6 overflow-x-auto">
            <span className="shrink-0 font-display text-base font-bold text-[#032d60]">
              {plan.title}
            </span>
            <Link
              to={overviewHref}
              className="shrink-0 py-3 text-sm font-semibold text-[#032d60] no-underline hover:text-[#066afe]"
            >
              Overview
            </Link>
            <a
              href="#editions"
              className="shrink-0 border-b-2 border-[#0176d3] py-3 text-sm font-bold text-[#032d60] no-underline"
            >
              Pricing
            </a>
            <a
              href="#pricing-faq"
              className="shrink-0 py-3 text-sm font-semibold text-[#032d60] no-underline hover:text-[#066afe]"
            >
              FAQ
            </a>
            <Link
              to="/pricing"
              className="shrink-0 py-3 text-sm font-semibold text-[#032d60] no-underline hover:text-[#066afe]"
            >
              All Product Pricing
            </Link>
          </div>

          <Link
            to="/contact"
            className="hidden shrink-0 rounded-full bg-[#066afe] px-4 py-1.5 text-xs font-bold text-white no-underline hover:bg-[#0155cc] sm:inline-flex"
            style={{ color: '#ffffff' }}
          >
            Contact Sales
          </Link>
        </div>
      </nav>

      {/* Hero matching live salesforce.com/government/pricing/ */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#f4f9ff] to-[#eaf5fe] pt-14 pb-24 text-center md:pt-20 md:pb-28">
        <img
          src={HERO_HILLS_BG}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 w-full object-cover object-bottom opacity-85 sm:h-44"
        />

        <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6">
          <Link
            to="/pricing"
            className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#022ac0] no-underline hover:underline"
          >
            ← Back to All Pricing
          </Link>
          <h1
            className="mt-4 font-display text-4xl leading-[1.12] font-bold tracking-[-0.02em] md:text-[3.5rem]"
            style={{ color: '#032d60' }}
          >
            {plan.title} CRM Pricing
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#181818] md:text-lg">
            {plan.id === 'public-sector'
              ? 'Drive efficient growth with fully customizable sales force automation and constituent service software.'
              : plan.body}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/get-started"
              className="inline-flex rounded-full bg-[#066afe] px-7 py-3 font-display text-sm font-semibold text-white no-underline hover:bg-[#0155cc]"
              style={{ color: '#ffffff' }}
            >
              Start for free
            </Link>
            <Link
              to="/contact"
              className="inline-flex rounded-full border-2 border-[#022ac0] bg-white px-7 py-3 font-display text-sm font-semibold text-[#022ac0] no-underline hover:bg-[#eaf5fe]"
            >
              Contact Sales
            </Link>
          </div>
        </div>
      </section>

      {/* Editions Grid */}
      <section id="editions" className="scroll-mt-24 bg-white py-14 md:py-20">
        <div className="container-page px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h2
              className="font-display text-3xl leading-tight font-bold md:text-[2.5rem]"
              style={{ color: '#032d60' }}
            >
              First, choose the right {plan.title.toLowerCase()} products for your organization.
            </h2>
            <p className="mt-3 text-sm text-[#5c6b73]">
              All prices shown per user, per month (billed annually). Switch currency below.
            </p>

            {/* Currency Switcher */}
            <div className="mt-6 inline-flex flex-wrap justify-center gap-2 rounded-full border border-[#d8dee6] bg-[#f4f8fe] p-1">
              {Object.entries(CURRENCIES).map(([key, cfg]) => {
                const active = key === currency;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setCurrency(key)}
                    className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                      active
                        ? 'bg-[#032d60] text-white'
                        : 'text-[#032d60] hover:bg-white'
                    }`}
                  >
                    {cfg.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {editions.map((edition) => {
              const highlighted = edition.badge === 'Most Popular';
              return (
                <article
                  key={edition.name}
                  className={`flex flex-col rounded-2xl bg-white p-7 transition-shadow ${
                    highlighted
                      ? 'border-2 border-[#066afe] shadow-[0_14px_38px_rgba(6,106,254,0.16)]'
                      : 'border border-[#d8dee6] shadow-[0_6px_24px_rgba(3,45,96,0.08)]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      className="font-display text-2xl font-bold"
                      style={{ color: '#032d60' }}
                    >
                      {edition.name}
                    </h3>
                    {edition.badge ? (
                      <span className="rounded-full bg-[#eaf5fe] px-3 py-1 text-xs font-bold text-[#022ac0]">
                        {edition.badge}
                      </span>
                    ) : null}
                  </div>

                  <p className="mt-3 text-sm leading-6 text-[#444]">{edition.description}</p>

                  <div className="mt-6 border-y border-[#eef2f7] py-5">
                    <p
                      className="font-display text-4xl font-bold tracking-tight"
                      style={{ color: '#032d60' }}
                    >
                      {formatPrice(edition.usdMonthly, currency)}
                    </p>
                    <p className="mt-1 text-xs text-[#5c6b73]">
                      {currency} / user / month (billed annually)
                    </p>
                  </div>

                  <div className="mt-6 flex flex-col gap-2.5">
                    <Link
                      to={edition.ctaHref}
                      className="w-full rounded-full bg-[#066afe] py-3 text-center font-display text-sm font-semibold text-white no-underline transition-colors hover:bg-[#0155cc]"
                      style={{ color: '#ffffff' }}
                    >
                      {edition.ctaLabel}
                    </Link>
                    <Link
                      to="/contact"
                      className="w-full rounded-full border border-[#032d60] py-2.5 text-center font-display text-sm font-semibold text-[#032d60] no-underline transition-colors hover:bg-[#eaf5fe]"
                    >
                      Request a custom quote
                    </Link>
                  </div>

                  <ul className="mt-6 space-y-3 border-t border-[#eef2f7] pt-6 text-sm text-[#181818]">
                    {edition.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#eaf5fe] text-xs font-bold text-[#066afe]">
                          ✓
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="pricing-faq" className="scroll-mt-24 bg-[#f4f8fe] py-14 md:py-20">
        <div className="container-page max-w-4xl px-4 sm:px-6">
          <h2
            className="text-center font-display text-3xl font-bold md:text-4xl"
            style={{ color: '#032d60' }}
          >
            Frequently Asked Questions
          </h2>
          <div className="mt-8 divide-y divide-[#d8dee6] rounded-2xl bg-white px-6 shadow-sm">
            {pricingFaq.slice(0, 6).map((item) => {
              const isOpen = openFaq === item.id;
              return (
                <div key={item.id} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? '' : item.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 text-left font-display text-lg font-semibold text-[#032d60]"
                  >
                    <span>{item.question}</span>
                    <span className="text-2xl leading-none text-[#066afe]">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen ? (
                    <p className="mt-3 text-sm leading-6 text-[#444]">{item.answer}</p>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <AskPiper />
    </main>
  );
}
