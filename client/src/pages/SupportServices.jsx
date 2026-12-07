import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import AskPiper from '../components/home/AskPiper.jsx';
import {
  agentforceFoundation,
  equinoxTestimonial,
  solutionsCarousels,
  supportAnnouncement,
  supportContactCta,
  supportFaq,
  supportHero,
  supportLogoWall,
  supportPromoBlades,
  supportSubnav,
  supportTrendsSection,
  trailheadModulesSection,
} from '../data/supportServicesPage.js';

function ExternalIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0" fill="none" aria-hidden="true">
      <path
        d="M6.5 3.5H3.5v9h9v-3M9.5 2.5h4v4M13.5 2.5l-6 6"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronDown({ open }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 6l4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SupportSubnav() {
  const [openMenu, setOpenMenu] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    function handleOutside(event) {
      if (!navRef.current?.contains(event.target)) setOpenMenu(null);
    }
    function handleEsc(event) {
      if (event.key === 'Escape') setOpenMenu(null);
    }
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  return (
    <nav
      ref={navRef}
      aria-label="Customer Success navigation"
      className="sticky top-14 z-30 border-b border-[#e5ebf2] bg-white/95 backdrop-blur-md lg:top-16"
    >
      <div className="container-page flex min-h-[56px] items-center gap-5 overflow-x-visible py-2 sm:gap-7">
        <Link
          to={supportSubnav.brandHref}
          className="flex shrink-0 items-center gap-2.5 font-display text-lg font-bold text-[#032D60] no-underline sm:text-xl"
          style={{ color: '#032D60' }}
        >
          <img src={supportSubnav.logo} alt="" className="h-6 w-auto" />
          <span>{supportSubnav.brand}</span>
        </Link>

        <ul className="m-0 hidden list-none items-center gap-5 p-0 md:flex lg:gap-7">
          <li>
            <Link
              to="/customer-success"
              aria-current="page"
              className="inline-flex border-b-2 border-[#0176D3] py-3 font-sans text-sm font-bold text-[#032D60] no-underline"
              style={{ color: '#032D60' }}
            >
              Overview
            </Link>
          </li>

          <li className="relative">
            <button
              type="button"
              aria-expanded={openMenu === 'solutions'}
              onClick={() => setOpenMenu(openMenu === 'solutions' ? null : 'solutions')}
              className="inline-flex cursor-pointer items-center gap-1.5 py-3 font-sans text-sm font-semibold text-[#032D60] transition-colors hover:text-[#0176D3]"
            >
              <span>Solutions</span>
              <ChevronDown open={openMenu === 'solutions'} />
            </button>
            {openMenu === 'solutions' ? (
              <div className="absolute top-full left-0 z-40 mt-1 w-[28rem] rounded-2xl border border-[#e5ebf2] bg-white p-5 shadow-[0_14px_36px_rgba(3,45,96,0.16)]">
                <div className="grid gap-6 sm:grid-cols-2 sm:divide-x sm:divide-[#e5ebf2]">
                  {supportSubnav.solutionsGroups.map((group, idx) => (
                    <div key={group.heading} className={idx > 0 ? 'sm:pl-5' : ''}>
                      <p className="font-sans text-xs font-bold tracking-wider text-[#5c6b73] uppercase">
                        {group.heading}
                      </p>
                      <ul className="m-0 mt-3 list-none space-y-2 p-0">
                        {group.items.map((item) => (
                          <li key={item.label}>
                            <Link
                              to={item.href}
                              onClick={() => setOpenMenu(null)}
                              className="block rounded-lg px-2 py-1.5 font-sans text-sm font-semibold text-[#032D60] no-underline hover:bg-[#EAF5FE] hover:text-[#0176D3]"
                              style={{ color: '#032D60' }}
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </li>

          <li className="relative">
            <button
              type="button"
              aria-expanded={openMenu === 'resources'}
              onClick={() => setOpenMenu(openMenu === 'resources' ? null : 'resources')}
              className="inline-flex cursor-pointer items-center gap-1.5 py-3 font-sans text-sm font-semibold text-[#032D60] transition-colors hover:text-[#0176D3]"
            >
              <span>Resources</span>
              <ChevronDown open={openMenu === 'resources'} />
            </button>
            {openMenu === 'resources' ? (
              <div className="absolute top-full left-0 z-40 mt-1 w-80 rounded-2xl border border-[#e5ebf2] bg-white p-3 shadow-[0_14px_36px_rgba(3,45,96,0.16)]">
                <ul className="m-0 list-none space-y-1 p-0">
                  {supportSubnav.resourceLinks.map((item) => (
                    <li key={item.label}>
                      <Link
                        to={item.href}
                        onClick={() => setOpenMenu(null)}
                        className="block rounded-lg px-3 py-2 font-sans text-sm font-semibold text-[#032D60] no-underline hover:bg-[#EAF5FE] hover:text-[#0176D3]"
                        style={{ color: '#032D60' }}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </li>

          <li>
            <Link
              to="/customer-success/awards"
              className="inline-flex py-3 font-sans text-sm font-semibold text-[#032D60] no-underline transition-colors hover:text-[#0176D3]"
              style={{ color: '#032D60' }}
            >
              Customer Success Awards
            </Link>
          </li>

          <li>
            <Link
              to="/pricing"
              className="inline-flex py-3 font-sans text-sm font-semibold text-[#032D60] no-underline transition-colors hover:text-[#0176D3]"
              style={{ color: '#032D60' }}
            >
              Pricing
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

function SolutionCarouselRow({ row }) {
  const trackRef = useRef(null);
  const [scrollPct, setScrollPct] = useState(0);

  function updateProgress() {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setScrollPct(max > 0 ? Math.round((el.scrollLeft / max) * 100) : 0);
  }

  function nudge(direction) {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 340, behavior: 'smooth' });
  }

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[15rem_minmax(0,1fr)]">
      <div className="pt-2">
        <h3
          className="font-display text-2xl leading-tight font-bold md:text-[1.75rem]"
          style={{ color: '#032D60' }}
        >
          {row.title}
        </h3>
        <Link
          to={row.ctaHref}
          className="mt-4 inline-flex font-sans text-base font-bold text-[#0176D3] underline decoration-1 underline-offset-4 hover:text-[#032D60]"
          style={{ color: '#0176D3' }}
        >
          {row.ctaLabel}
        </Link>
      </div>

      <div className="relative min-w-0">
        <div
          ref={trackRef}
          onScroll={updateProgress}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {row.cards.map((card) => (
            <article
              key={card.id}
              className="flex w-[290px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl bg-white shadow-[0_6px_22px_rgba(3,45,96,0.09)] ring-1 ring-[#032D60]/6 sm:w-[310px]"
            >
              <div
                aria-hidden="true"
                className="h-2 w-full"
                style={{ background: 'linear-gradient(90deg, #78b0fd 0%, #90d0fe 100%)' }}
              />
              <div className="flex flex-1 flex-col p-6">
                <h4
                  className="font-display text-xl leading-7 font-bold"
                  style={{ color: '#032D60' }}
                >
                  {card.title}
                </h4>
                <p className="mt-3 flex-1 font-sans text-sm leading-6 text-[#181818]">
                  {card.body}
                </p>
                <Link
                  to={card.href}
                  className="mt-5 inline-flex w-fit font-sans text-sm font-bold text-[#0176D3] underline decoration-1 underline-offset-4 hover:text-[#032D60]"
                  style={{ color: '#0176D3' }}
                >
                  Learn more
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-2 flex items-center justify-between gap-4">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#d8e8f8]">
            <div
              className="h-full rounded-full bg-[#0176D3] transition-all duration-200"
              style={{ width: `${Math.max(30, scrollPct)}%` }}
            />
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              aria-label={`Previous ${row.title} slide`}
              onClick={() => nudge(-1)}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-[#032D60] shadow-[0_4px_12px_rgba(3,45,96,0.14)] ring-1 ring-[#032D60]/10 transition-colors hover:bg-[#EAF5FE]"
            >
              <img
                src={solutionsCarousels.chevronIcon}
                alt=""
                className="h-3.5 w-3.5 rotate-180 object-contain"
              />
            </button>
            <button
              type="button"
              aria-label={`Next ${row.title} slide`}
              onClick={() => nudge(1)}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-[#032D60] shadow-[0_4px_12px_rgba(3,45,96,0.14)] ring-1 ring-[#032D60]/10 transition-colors hover:bg-[#EAF5FE]"
            >
              <img
                src={solutionsCarousels.chevronIcon}
                alt=""
                className="h-3.5 w-3.5 object-contain"
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SupportServices() {
  const [openFaqIds, setOpenFaqIds] = useState(() =>
    supportFaq.filter((item) => item.defaultOpen).map((item) => item.id),
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  function toggleFaq(id) {
    setOpenFaqIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  return (
    <main className="product-page bg-white text-[#181818]">
      <SupportSubnav />

      {/* Top Mint-Teal Announcement Banner */}
      <div className="bg-[#05e1bd] px-4 py-3 text-center text-[#032D60]">
        <p className="font-sans text-sm leading-6 font-bold text-[#032D60]">
          {supportAnnouncement.text}{' '}
          <a
            href={supportAnnouncement.ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 inline-block font-bold text-[#0b5cab] underline decoration-1 underline-offset-4 hover:text-[#032D60]"
            style={{ color: '#0b5cab' }}
          >
            {supportAnnouncement.ctaLabel}
          </a>
        </p>
      </div>

      {/* Hero Section (2-Column Split Marquee) */}
      <section className="relative overflow-hidden bg-white">
        <img
          src={supportHero.background}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-full w-full object-cover object-top"
        />

        <div className="container-page relative z-10 grid items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-2 lg:gap-14">
          <div>
            <h1
              className="font-display m-0 max-w-xl text-4xl leading-[1.12] font-bold tracking-[-0.02em] md:text-[3.25rem] md:leading-[3.75rem]"
              style={{ color: '#032D60' }}
            >
              {supportHero.title}
            </h1>
            <p className="mt-5 max-w-xl font-sans text-base leading-7 text-[#181818] md:text-lg md:leading-7">
              {supportHero.body}
            </p>
            <div className="mt-8">
              <Link
                to={supportHero.ctaHref}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0176D3] px-8 py-3.5 font-sans text-base font-bold text-white no-underline transition-colors duration-200 hover:bg-[#0b5cab] hover:text-white"
                style={{ color: '#ffffff' }}
              >
                <span>{supportHero.ctaLabel}</span>
              </Link>
            </div>
          </div>

          <div className="flex justify-center">
            <img
              src={supportHero.image}
              alt={supportHero.imageAlt}
              className="h-auto w-full max-w-[500px] object-contain"
            />
          </div>
        </div>
      </section>

      {/* Section 4.1: Global Organisations Customer Logo Wall */}
      <section className="relative isolate overflow-hidden bg-white py-14 md:py-20">
        <img
          src={supportLogoWall.background}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 left-0 -z-10 h-auto w-full object-cover object-bottom"
        />

        <div className="container-page px-4 text-center sm:px-6">
          <h2
            className="font-display mx-auto max-w-4xl text-3xl leading-[1.2] font-bold md:text-[2.25rem] md:leading-[2.75rem]"
            style={{ color: '#032D60' }}
          >
            {supportLogoWall.heading}
          </h2>

          <div className="mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-5 md:grid-cols-4">
            {supportLogoWall.logos.slice(0, 4).map((logo) => (
              <a
                key={logo.name}
                href={logo.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-28 items-center justify-center rounded-xl bg-white p-6 shadow-[0_6px_20px_rgba(3,45,96,0.08)] ring-1 ring-[#032D60]/5 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(3,45,96,0.14)]"
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  loading="lazy"
                  className="max-h-12 w-auto max-w-[160px] object-contain"
                />
              </a>
            ))}
          </div>

          <div className="mx-auto mt-5 grid max-w-xl grid-cols-2 gap-5">
            {supportLogoWall.logos.slice(4).map((logo) => (
              <a
                key={logo.name}
                href={logo.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-28 items-center justify-center rounded-xl bg-white p-6 shadow-[0_6px_20px_rgba(3,45,96,0.08)] ring-1 ring-[#032D60]/5 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(3,45,96,0.14)]"
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  loading="lazy"
                  className="max-h-12 w-auto max-w-[160px] object-contain"
                />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4.2: Agentforce Foundation (3 Accent-Bar Cards) */}
      <section className="bg-white py-14 md:py-20">
        <div className="container-page px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h2
              className="font-display text-3xl leading-[1.2] font-bold md:text-[2.25rem] md:leading-[2.75rem]"
              style={{ color: '#032D60' }}
            >
              {agentforceFoundation.heading}
            </h2>
            <p className="mt-4 font-sans text-base leading-7 text-[#181818] md:text-lg">
              {agentforceFoundation.body}
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {agentforceFoundation.cards.map((card) => (
              <article
                key={card.id}
                className="flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_6px_24px_rgba(3,45,96,0.09)] ring-1 ring-[#032D60]/6 transition-transform duration-200 hover:-translate-y-1"
              >
                <div
                  aria-hidden="true"
                  className="h-2 w-full"
                  style={{ background: 'linear-gradient(90deg, #78b0fd 0%, #90d0fe 100%)' }}
                />
                <div className="flex flex-1 flex-col p-7">
                  <h3
                    className="font-display text-xl leading-7 font-bold"
                    style={{ color: '#032D60' }}
                  >
                    {card.title}
                  </h3>
                  <p className="mt-3 flex-1 font-sans text-base leading-6 text-[#181818]">
                    {card.body}
                  </p>
                  <Link
                    to={card.href}
                    className="mt-6 inline-flex w-fit font-sans text-base font-bold text-[#0176D3] underline decoration-1 underline-offset-4 hover:text-[#032D60]"
                    style={{ color: '#0176D3' }}
                  >
                    {card.ctaLabel}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4.3: Solutions Showcase — Two Stacked Horizontal Card Carousels */}
      <section className="relative isolate overflow-hidden bg-white py-14 md:py-20">
        <img
          src={solutionsCarousels.background}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 left-0 -z-10 h-auto w-full object-cover object-bottom"
        />

        <div className="container-page px-4 sm:px-6">
          <h2
            className="font-display mx-auto max-w-3xl text-center text-3xl leading-[1.2] font-bold md:text-[2.25rem] md:leading-[2.75rem]"
            style={{ color: '#032D60' }}
          >
            {solutionsCarousels.heading}
          </h2>

          <div className="mt-12 space-y-14">
            {solutionsCarousels.rows.map((row) => (
              <SolutionCarouselRow key={row.id} row={row} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 4.4: Three Stacked Promo Blades */}
      <section className="bg-white py-10 md:py-16">
        <div className="container-page space-y-8 px-4 sm:px-6">
          {supportPromoBlades.map((blade) => {
            const imageRight = blade.imageSide === 'right';
            return (
              <div
                key={blade.id}
                className="mx-auto grid max-w-5xl items-center gap-8 overflow-hidden rounded-3xl bg-white p-8 shadow-[0_10px_32px_rgba(3,45,96,0.1)] ring-1 ring-[#032D60]/6 md:grid-cols-2 md:p-12"
              >
                <div className={`flex justify-center ${imageRight ? 'md:order-2' : ''}`}>
                  <img
                    src={blade.image}
                    alt={blade.imageAlt}
                    loading="lazy"
                    className="h-auto w-full max-w-[360px] rounded-2xl object-contain"
                  />
                </div>
                <div className={imageRight ? 'md:order-1' : ''}>
                  <h2
                    className="font-display text-2xl leading-tight font-bold md:text-[2rem] md:leading-[2.5rem]"
                    style={{ color: '#032D60' }}
                  >
                    {blade.heading}
                  </h2>
                  <div className="mt-6">
                    {blade.external ? (
                      <a
                        href={blade.ctaHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0176D3] px-7 py-3.5 font-sans text-base font-bold text-white no-underline transition-colors hover:bg-[#0b5cab] hover:text-white"
                        style={{ color: '#ffffff' }}
                      >
                        <span>{blade.ctaLabel}</span>
                        <ExternalIcon />
                      </a>
                    ) : (
                      <Link
                        to={blade.ctaHref}
                        className="inline-flex items-center justify-center rounded-full bg-[#0176D3] px-7 py-3.5 font-sans text-base font-bold text-white no-underline transition-colors hover:bg-[#0b5cab] hover:text-white"
                        style={{ color: '#ffffff' }}
                      >
                        {blade.ctaLabel}
                      </Link>
                    )}
                  </div>
                  {blade.footnote ? (
                    <p className="mt-5 font-sans text-xs leading-5 text-[#5c6b73]">
                      {blade.footnote}
                    </p>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 4.5: Equinox Customer Testimonial Card */}
      <section className="bg-white py-10 md:py-16">
        <div className="container-page px-4 sm:px-6">
          <div className="mx-auto grid max-w-5xl items-center gap-8 rounded-3xl bg-white p-8 shadow-[0_10px_32px_rgba(3,45,96,0.1)] ring-1 ring-[#032D60]/6 md:grid-cols-[minmax(0,0.45fr)_minmax(0,1fr)] md:gap-12 md:p-12">
            <div className="flex justify-center">
              <img
                src={equinoxTestimonial.logo}
                alt={equinoxTestimonial.logoAlt}
                loading="lazy"
                className="max-h-14 w-auto max-w-[220px] object-contain"
              />
            </div>

            <div>
              <img
                src={equinoxTestimonial.quoteIcon}
                alt=""
                className="mb-4 h-7 w-auto object-contain"
              />
              <blockquote className="m-0">
                <h3
                  className="font-display text-xl leading-snug font-bold md:text-2xl"
                  style={{ color: '#032D60' }}
                >
                  {equinoxTestimonial.quote}
                </h3>
              </blockquote>
              <p className="mt-5 font-sans text-base font-bold text-[#032D60]">
                {equinoxTestimonial.authorName}
              </p>
              <p className="mt-1 font-sans text-sm text-[#5c6b73]">
                {equinoxTestimonial.authorTitle}
              </p>
              <div className="mt-6">
                <a
                  href={equinoxTestimonial.ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border-2 border-[#0176D3] bg-white px-7 py-3 font-sans text-sm font-bold text-[#0176D3] no-underline transition-colors hover:bg-[#EAF5FE]"
                  style={{ color: '#0176D3' }}
                >
                  {equinoxTestimonial.ctaLabel}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4.6: Guided Learning on Trailhead + Wave Backdrop */}
      <section className="relative isolate overflow-hidden bg-white pt-12 pb-28 sm:pb-36 md:pt-16">
        <img
          src={trailheadModulesSection.background}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 left-0 -z-10 h-auto w-full object-cover object-bottom"
        />

        <div className="container-page px-4 sm:px-6">
          <h2
            className="font-display mx-auto max-w-3xl text-center text-3xl leading-[1.2] font-bold md:text-[2.25rem] md:leading-[2.75rem]"
            style={{ color: '#032D60' }}
          >
            {trailheadModulesSection.heading}
          </h2>

          <div className="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-2">
            {trailheadModulesSection.modules.map((mod) => (
              <article
                key={mod.id}
                className="flex flex-col rounded-2xl bg-white p-8 shadow-[0_8px_28px_rgba(3,45,96,0.1)] ring-1 ring-[#032D60]/6 transition-transform duration-200 hover:-translate-y-1"
              >
                <img
                  src={mod.badge}
                  alt={mod.title}
                  loading="lazy"
                  className="mx-auto h-24 w-24 object-contain"
                />
                <span className="mt-5 inline-flex w-fit rounded-full bg-[#d8edff] px-3 py-1 font-sans text-xs font-bold text-[#032D60]">
                  {mod.tag}
                </span>
                <h3
                  className="font-display mt-3 text-xl leading-7 font-bold"
                  style={{ color: '#032D60' }}
                >
                  {mod.title}
                </h3>
                <p className="mt-2.5 flex-1 font-sans text-base leading-6 text-[#181818]">
                  {mod.description}
                </p>
                <a
                  href={mod.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-fit font-sans text-base font-bold text-[#0176D3] underline decoration-1 underline-offset-4 hover:text-[#032D60]"
                  style={{ color: '#0176D3' }}
                >
                  {mod.ctaLabel}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4.7: Trends, Insights & Conversations (4-Column Resource Cards) */}
      <section className="bg-white py-14 md:py-20">
        <div className="container-page px-4 sm:px-6">
          <h2
            className="font-display mx-auto max-w-4xl text-center text-3xl leading-[1.2] font-bold md:text-[2.25rem] md:leading-[2.75rem]"
            style={{ color: '#032D60' }}
          >
            {supportTrendsSection.heading}
          </h2>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {supportTrendsSection.cards.map((card) => (
              <article
                key={card.id}
                className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_6px_24px_rgba(3,45,96,0.09)] ring-1 ring-[#032D60]/6 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(3,45,96,0.15)]"
              >
                <div className="aspect-[16/9] w-full overflow-hidden bg-[#EAF5FE]">
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="inline-flex w-fit rounded-full bg-[#d8edff] px-3 py-1 font-sans text-xs font-bold text-[#032D60]">
                    {card.tag}
                  </span>
                  <h3
                    className="font-display mt-3 flex-1 text-lg leading-snug font-bold"
                    style={{ color: '#032D60' }}
                  >
                    {card.title}
                  </h3>
                  <div className="mt-5">
                    {card.external ? (
                      <a
                        href={card.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-sans text-sm font-bold text-[#0176D3] underline decoration-1 underline-offset-4 hover:text-[#032D60]"
                        style={{ color: '#0176D3' }}
                      >
                        <span>{card.ctaLabel}</span>
                        <ExternalIcon />
                      </a>
                    ) : (
                      <Link
                        to={card.href}
                        className="inline-flex font-sans text-sm font-bold text-[#0176D3] underline decoration-1 underline-offset-4 hover:text-[#032D60]"
                        style={{ color: '#0176D3' }}
                      >
                        {card.ctaLabel}
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4.8: Pre-Footer Contact CTA (2-Column 1-Up Split) */}
      <section className="bg-white py-12 md:py-16">
        <div className="container-page grid items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14">
          <div>
            <h2
              className="font-display max-w-xl text-3xl leading-[1.2] font-bold md:text-[2.5rem] md:leading-[3rem]"
              style={{ color: '#032D60' }}
            >
              {supportContactCta.heading}
            </h2>
            <p className="mt-4 max-w-lg font-sans text-base leading-7 text-[#181818] md:text-lg">
              {supportContactCta.body}
            </p>
            <div className="mt-7">
              <Link
                to={supportContactCta.ctaHref}
                className="inline-flex items-center justify-center rounded-full bg-[#0176D3] px-8 py-3.5 font-sans text-base font-bold text-white no-underline transition-colors hover:bg-[#0b5cab] hover:text-white"
                style={{ color: '#ffffff' }}
              >
                {supportContactCta.ctaLabel}
              </Link>
            </div>
          </div>

          <div className="flex justify-center">
            <img
              src={supportContactCta.image}
              alt={supportContactCta.imageAlt}
              loading="lazy"
              className="h-auto w-full max-w-[480px] object-contain"
            />
          </div>
        </div>
      </section>

      {/* Section 4.9: FAQ Accordion (5 items, multi-open) */}
      <section className="bg-white py-14 md:py-20">
        <div className="container-page px-4 sm:px-6">
          <h2
            className="font-display text-center text-3xl leading-[1.2] font-bold md:text-[2.25rem]"
            style={{ color: '#032D60' }}
          >
            Salesforce Customer Success
          </h2>

          <div className="mx-auto mt-10 max-w-[840px] divide-y divide-[#d8dee6] border-t border-b border-[#d8dee6]">
            {supportFaq.map((item) => {
              const isOpen = openFaqIds.includes(item.id);
              const panelId = `support-faq-${item.id}`;
              return (
                <div key={item.id}>
                  <h3 className="m-0">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleFaq(item.id)}
                      className="group flex w-full cursor-pointer items-center justify-between gap-4 py-6 text-left font-display text-lg leading-snug font-bold text-[#032D60] transition-colors hover:text-[#0176D3] sm:text-xl"
                    >
                      <span>{item.question}</span>
                      <span
                        aria-hidden="true"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#eaf5fe] text-xl leading-none font-bold text-[#032D60] transition-colors group-hover:bg-[#0176D3] group-hover:text-white"
                      >
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                  </h3>
                  {isOpen ? (
                    <div id={panelId} className="space-y-4 pb-6">
                      {item.paragraphs.map((text, idx) => (
                        <p key={idx} className="font-sans text-base leading-7 text-[#181818]">
                          {text}
                        </p>
                      ))}
                    </div>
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
