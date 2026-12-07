import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import AskPiper from '../home/AskPiper.jsx';
import Button from '../ui/Button.jsx';
import { api } from '../../lib/api.js';

function Film({ uuid, title }) {
  const [playing, setPlaying] = useState(false);
  if (!uuid) return null;
  if (playing) {
    return (
      <iframe
        title={title}
        src={`https://play.vidyard.com/${uuid}.html?autoplay=1`}
        className="aspect-video w-full rounded-2xl bg-[#032d60]"
        allow="autoplay; fullscreen"
      />
    );
  }
  return (
    <button
      type="button"
      className="group relative block w-full cursor-pointer overflow-hidden rounded-2xl shadow-[0_12px_32px_rgba(3,45,96,0.14)]"
      aria-label={`Play ${title}`}
      onClick={() => setPlaying(true)}
    >
      <img
        src={`https://play.vidyard.com/${uuid}.jpg`}
        alt=""
        className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
      />
      <span className="absolute inset-0 grid place-items-center bg-[#001e5b]/15 transition-colors group-hover:bg-[#001e5b]/25">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-[#066afe] text-white shadow-lg transition-transform group-hover:scale-105">
          <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 fill-current" aria-hidden="true">
            <path d="M8 5.5v13l11-6.5-11-6.5z" />
          </svg>
        </span>
      </span>
    </button>
  );
}

function defaultHighlights(category, page) {
  const name = page.title || page.eyebrow || 'Salesforce';
  return [
    {
      eyebrow: page.eyebrow || category.toUpperCase(),
      title: 'Unified on the #1 AI CRM',
      body: `Connect ${name} with Agentforce, Data 360, and Customer 360 apps so every team works from one trusted source of truth.`,
      ctaLabel: 'Explore all products',
      ctaHref: '/products',
    },
    {
      eyebrow: 'Customer Success',
      title: 'Proven enterprise outcomes',
      body: 'Discover how global Trailblazers transform sales, service, marketing, and operations with autonomous AI agents and trusted data.',
      ctaLabel: 'Read customer stories',
      ctaHref: '/customer-stories',
    },
    {
      eyebrow: 'Get Started',
      title: 'Talk to a Salesforce specialist',
      body: 'Have questions about implementation, pricing, or tailored plans? Connect directly with our team or launch a free trial today.',
      ctaLabel: 'Contact Salesforce',
      ctaHref: '/contact',
    },
  ];
}

export default function TopicPageView({
  category,
  navLabel,
  links,
  topics,
  fallbackHref,
  fallbackLabel,
  secondaryCta = { label: 'Contact us', href: '/contact' },
  videoHeading = 'Watch',
  imageContain = false,
}) {
  const { topic } = useParams();
  const staticPage = topics[topic];
  const [remoteState, setRemoteState] = useState({ key: '', data: null });

  useEffect(() => {
    let active = true;
    if (!topic) return undefined;
    const key = `${category}/${topic}`;

    api
      .get(`/api/pages/${encodeURIComponent(category)}/${encodeURIComponent(topic)}`)
      .then((res) => {
        if (active && res?.data) {
          setRemoteState({ key, data: res.data });
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [category, topic]);

  const page = remoteState.key === `${category}/${topic}` && remoteState.data ? remoteState.data : staticPage;

  if (!page) {
    return (
      <div className="product-page container-page py-20 text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-[#022ac0]">
          {navLabel}
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold" style={{ color: '#032d60' }}>
          This {navLabel.toLowerCase()} page is not available
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-base text-[#444]">
          The topic you requested could not be found. Explore our overview page or contact our team.
        </p>
        <div className="mt-7 flex justify-center gap-3">
          <Button as={Link} to={fallbackHref} variant="primary">
            Back to {fallbackLabel}
          </Button>
          <Button as={Link} to="/contact" variant="outline">
            Contact us
          </Button>
        </div>
      </div>
    );
  }

  const bodyCopy =
    page.body ||
    `Explore official Salesforce ${page.eyebrow || navLabel} resources, guidance, and solutions designed to help your business succeed with trusted AI and CRM.`;
  const blocks = (page.blocks || []).filter((block) => block && block.title);
  const highlights =
    page.highlights && page.highlights.length > 0
      ? page.highlights
      : defaultHighlights(category, page);
  const primaryHref = page.primary?.href || '';
  const isPrimaryInternal = primaryHref.startsWith('/');

  const relatedTopics = Object.entries(topics)
    .filter(([slug]) => slug !== topic)
    .slice(0, 6)
    .map(([slug, entry]) => ({
      slug,
      title: entry.title,
      eyebrow: entry.eyebrow,
      href: `/${category}/${slug}`,
    }));

  return (
    <div className="product-page bg-white text-[#032d60]">
      <nav aria-label={navLabel} className="border-b border-[#d5dde8] bg-white">
        <div className="container-page flex gap-2 overflow-x-auto py-3">
          {links.map((link) => {
            const current = link.href === `/${category}/${topic}`;
            return (
              <Link
                key={link.href}
                to={link.href}
                aria-current={current ? 'page' : undefined}
                className={`shrink-0 rounded-full px-3 py-1.5 text-sm font-semibold no-underline transition-colors ${
                  current ? 'bg-[#032d60]' : 'hover:bg-[#eaf5fe]'
                }`}
                style={{ color: current ? '#ffffff' : '#032d60' }}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Hero Section */}
      <section
        className="bg-[#eaf5fe] bg-cover bg-center"
        style={page.background ? { backgroundImage: `url(${page.background})` } : undefined}
      >
        <div className="container-page grid items-center gap-10 py-16 md:py-24 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-[#022ac0]">
              {page.eyebrow}
            </p>
            <h1
              className="mt-3 max-w-xl font-display text-4xl leading-[1.15] font-semibold tracking-tight md:text-5xl"
              style={{ color: '#001e5b' }}
            >
              {page.title}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-[#181818] md:text-lg">
              {bodyCopy}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {primaryHref ? (
                isPrimaryInternal ? (
                  <Button as={Link} to={primaryHref} variant="primary">
                    {page.primary.label}
                  </Button>
                ) : (
                  <Button
                    as="a"
                    href={primaryHref}
                    target="_blank"
                    rel="noreferrer"
                    variant="primary"
                  >
                    {page.primary.label}
                  </Button>
                )
              ) : null}
              <Button as={Link} to={secondaryCta.href} variant="outline">
                {secondaryCta.label}
              </Button>
            </div>
          </div>

          {page.image ? (
            <img
              src={page.image}
              alt={page.title}
              className={`h-auto w-full rounded-2xl bg-white/80 shadow-[0_12px_32px_rgba(3,45,96,0.12)] ${
                imageContain ? 'object-contain' : 'object-cover'
              }`}
            />
          ) : null}
        </div>
      </section>

      {/* Optional Vidyard Video */}
      {page.video ? (
        <section className="container-page py-14 md:py-20">
          <h2 className="max-w-3xl font-display text-3xl font-semibold md:text-4xl" style={{ color: '#032d60' }}>
            {videoHeading}
          </h2>
          <div className="mt-8 max-w-4xl">
            <Film uuid={page.video} title={page.title} />
          </div>
        </section>
      ) : null}

      {/* Structured Content Blocks (when present) */}
      {blocks.map((block, index) => (
        <section key={block.title} className={index % 2 ? 'bg-[#eaf5fe]' : 'bg-white'}>
          <div className="container-page grid items-center gap-10 py-14 md:grid-cols-2 md:py-20">
            {block.image ? (
              <img
                src={block.image}
                alt={block.title}
                className={`w-full rounded-2xl bg-white shadow-sm ${index % 2 ? 'md:order-2' : ''}`}
              />
            ) : null}
            <div className={block.image ? '' : 'md:col-span-2'}>
              <h2 className="font-display text-3xl font-semibold md:text-4xl" style={{ color: '#032d60' }}>
                {block.title}
              </h2>
              {block.body ? (
                <p className="mt-4 max-w-2xl text-base leading-7 text-[#181818]">{block.body}</p>
              ) : null}
            </div>
          </div>
        </section>
      ))}

      {/* Key Highlights Section (ensures every subpage is rich & complete) */}
      <section className="bg-[#f4f8fe] py-14 md:py-20">
        <div className="container-page">
          <h2
            className="text-center font-display text-3xl font-semibold md:text-4xl"
            style={{ color: '#032d60' }}
          >
            Explore how Salesforce supports your goals
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {highlights.map((item) => (
              <article
                key={item.title}
                className="flex flex-col rounded-2xl bg-white p-7 shadow-[0_6px_24px_rgba(3,45,96,0.08)] ring-1 ring-[#032d60]/6"
              >
                {item.eyebrow ? (
                  <span className="inline-flex w-fit rounded-full bg-[#eaf5fe] px-3 py-1 text-xs font-bold text-[#032d60]">
                    {item.eyebrow}
                  </span>
                ) : null}
                <h3
                  className="mt-4 font-display text-xl font-semibold"
                  style={{ color: '#032d60' }}
                >
                  {item.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-[#444]">{item.body}</p>
                {item.ctaHref ? (
                  <Link
                    to={item.ctaHref}
                    className="mt-5 inline-flex text-sm font-bold text-[#0b5fff] underline underline-offset-4 hover:text-[#032d60]"
                  >
                    {item.ctaLabel || 'Learn more'}
                  </Link>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Related Topics Navigation */}
      {relatedTopics.length > 0 ? (
        <section className="bg-white py-14 md:py-16">
          <div className="container-page">
            <h2 className="font-display text-2xl font-semibold md:text-3xl" style={{ color: '#032d60' }}>
              More in {navLabel}
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedTopics.map((item) => (
                <Link
                  key={item.slug}
                  to={item.href}
                  className="group rounded-xl border border-[#d8dee6] bg-white p-5 no-underline transition-all hover:-translate-y-0.5 hover:border-[#066afe] hover:shadow-md"
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#022ac0]">
                    {item.eyebrow}
                  </p>
                  <p
                    className="mt-1.5 font-display text-base font-semibold group-hover:text-[#066afe]"
                    style={{ color: '#032d60' }}
                  >
                    {item.title}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Closer CTA Band */}
      <section className="bg-[#032d60] py-16 text-white">
        <div className="container-page flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="max-w-xl font-display text-3xl font-semibold" style={{ color: '#ffffff' }}>
              Ready to take the next step with Salesforce?
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-white/85">
              Start a free 30-day trial or connect with our team for a personalized walkthrough.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button as={Link} to="/get-started" variant="light">
              Start for free
            </Button>
            <Button as={Link} to="/contact" variant="secondary">
              Contact us
            </Button>
          </div>
        </div>
      </section>

      <AskPiper />
    </div>
  );
}
