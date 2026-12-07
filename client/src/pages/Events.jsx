import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import AskPiper from '../components/home/AskPiper.jsx';
import { api } from '../lib/api.js';
import {
  eventCategorySection,
  eventsHero,
  eventsPromoStrip,
  eventsQuestionsSection,
  eventsSubnav,
  featuredEvents,
  salesforcePlusSpotlight,
  smbGrowthPromo,
  upcomingEventsSection,
  worldTourSection,
} from '../data/eventsPage.js';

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

function EventsSubnav() {
  const [exploreOpen, setExploreOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    function handleOutside(event) {
      if (!navRef.current?.contains(event.target)) {
        setExploreOpen(false);
      }
    }
    function handleEsc(event) {
      if (event.key === 'Escape') setExploreOpen(false);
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
      aria-label="Events navigation"
      className="sticky top-14 z-30 border-b border-[#e5ebf2] bg-white/95 backdrop-blur-md lg:top-16"
    >
      <div className="container-page flex min-h-[56px] items-center gap-6 py-2 sm:gap-8">
        <a
          href={eventsSubnav.brandHref}
          className="flex shrink-0 items-center gap-2.5 font-display text-lg font-bold text-[#032D60] no-underline sm:text-xl"
          style={{ color: '#032D60' }}
        >
          <img src={eventsSubnav.logo} alt="" className="h-6 w-auto" />
          <span>{eventsSubnav.brand}</span>
        </a>

        <ul className="m-0 flex list-none items-center gap-5 p-0 sm:gap-7">
          <li>
            <a
              href="#upcoming"
              className="inline-flex border-b-2 border-[#0176D3] py-3 font-sans text-sm font-bold text-[#032D60] no-underline"
              style={{ color: '#032D60' }}
            >
              Upcoming Events
            </a>
          </li>
          <li>
            <Link
              to="/events/webinars"
              className="inline-flex py-3 font-sans text-sm font-semibold text-[#032D60] no-underline transition-colors hover:text-[#0176D3]"
              style={{ color: '#032D60' }}
            >
              Webinars
            </Link>
          </li>
          <li className="relative">
            <button
              type="button"
              aria-expanded={exploreOpen}
              onClick={() => setExploreOpen((open) => !open)}
              className="inline-flex cursor-pointer items-center gap-1.5 py-3 font-sans text-sm font-semibold text-[#032D60] transition-colors hover:text-[#0176D3]"
            >
              <span>Explore more</span>
              <ChevronDown open={exploreOpen} />
            </button>

            {exploreOpen ? (
              <div className="absolute top-full left-0 z-40 mt-1 w-80 rounded-2xl border border-[#e5ebf2] bg-white p-3 shadow-[0_14px_36px_rgba(3,45,96,0.16)]">
                <ul className="m-0 list-none space-y-1 p-0">
                  {eventsSubnav.exploreItems.map((item) => (
                    <li key={item.label}>
                      <Link
                        to={item.href}
                        onClick={() => setExploreOpen(false)}
                        className="block rounded-xl p-3 no-underline transition-colors hover:bg-[#EAF5FE]"
                      >
                        <span
                          className="block font-sans text-sm font-bold text-[#032D60]"
                          style={{ color: '#032D60' }}
                        >
                          {item.label}
                        </span>
                        <span className="mt-1 block font-sans text-xs leading-5 text-[#444]">
                          {item.description}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </li>
        </ul>
      </div>
    </nav>
  );
}

function EventCard({ event }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_6px_24px_rgba(3,45,96,0.09)] ring-1 ring-[#032D60]/6 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(3,45,96,0.15)]">
      <div className="aspect-[16/9] w-full overflow-hidden bg-[#EAF5FE]">
        <img
          src={event.image}
          alt={event.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <span className="inline-flex w-fit rounded-full bg-[#EAF5FE] px-3 py-1 font-sans text-xs font-bold text-[#032D60]">
          {event.badge}
        </span>

        <h3
          className="font-display mt-4 text-xl leading-7 font-bold"
          style={{ color: '#032D60' }}
        >
          {event.title}
        </h3>

        <p className="mt-2 font-sans text-sm font-bold text-[#181818]">{event.date}</p>

        {event.description ? (
          <p className="mt-3 font-sans text-sm leading-6 text-[#444]">{event.description}</p>
        ) : null}

        <div className="mt-auto pt-5">
          {event.external ? (
            <a
              href={event.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-sans text-sm font-bold text-[#0B5CAB] underline decoration-1 underline-offset-4 transition-colors hover:text-[#032D60]"
              style={{ color: '#0B5CAB' }}
            >
              <span>{event.linkLabel}</span>
              <ExternalIcon />
            </a>
          ) : (
            <Link
              to={event.href}
              className="inline-flex items-center gap-1.5 font-sans text-sm font-bold text-[#0B5CAB] underline decoration-1 underline-offset-4 transition-colors hover:text-[#032D60]"
              style={{ color: '#0B5CAB' }}
            >
              <span>{event.linkLabel}</span>
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Events() {
  const [eventsList, setEventsList] = useState(featuredEvents);
  const [loadingEvents, setLoadingEvents] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    let active = true;

    api
      .get('/api/events')
      .then((res) => {
        if (active && Array.isArray(res?.data?.items) && res.data.items.length > 0) {
          setEventsList(
            res.data.items.map((item) => ({
              ...item,
              id: item.slug || item._id,
              linkLabel: item.linkLabel || item.ctaLabel || 'Learn more',
            })),
          );
        }
      })
      .catch(() => {
        // Keep seeded static fallback if backend is offline
      })
      .finally(() => {
        if (active) setLoadingEvents(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="product-page bg-white text-[#181818]">
      <EventsSubnav />

      {/* Section 1: Top Navy Announcement Strip */}
      <div className="border-b border-white/15 bg-[#032D60] px-4 py-3 text-center text-white">
        <p className="font-sans text-sm leading-6 font-bold text-white">
          {eventsPromoStrip.text}{' '}
          <Link
            to={eventsPromoStrip.ctaHref}
            className="ml-1 inline-block font-bold text-white underline decoration-1 underline-offset-4 hover:text-[#90D0FE]"
            style={{ color: '#ffffff' }}
          >
            {eventsPromoStrip.ctaLabel}
          </Link>
        </p>
      </div>

      {/* Section 2: Dark Navy Split Hero */}
      <section className="bg-[#032D60] text-white">
        <div className="container-page grid items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="font-sans text-sm font-bold text-white/95">{eventsHero.eyebrow}</p>
            <h1
              className="font-display mt-3 max-w-xl text-4xl leading-[1.12] font-bold tracking-[-0.02em] text-white md:text-[3rem] md:leading-[3.45rem]"
              style={{ color: '#ffffff' }}
            >
              {eventsHero.title}
            </h1>
            <p className="mt-5 max-w-xl font-sans text-base leading-7 text-white/90 md:text-lg md:leading-7">
              {eventsHero.body}
            </p>
            <div className="mt-8">
              <Link
                to={eventsHero.primaryHref}
                className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3.5 font-sans text-base font-bold text-[#014486] no-underline transition-colors duration-200 hover:bg-[#EAF5FE] hover:text-[#032D60]"
                style={{ color: '#014486' }}
              >
                {eventsHero.primaryLabel}
              </Link>
            </div>
          </div>

          <div className="flex justify-center">
            <img
              src={eventsHero.image}
              alt={eventsHero.imageAlt}
              className="h-auto w-full max-w-[540px] object-contain"
            />
          </div>
        </div>
      </section>

      {/* Section 3: Elevated SMB Growth Kit Promo Card */}
      <section className="bg-white py-12 md:py-16">
        <div className="container-page px-4 sm:px-6">
          <div className="mx-auto grid max-w-5xl items-center gap-8 rounded-2xl bg-white p-6 shadow-[0_10px_32px_rgba(3,45,96,0.1)] ring-1 ring-[#032D60]/6 sm:p-10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-12">
            <div className="flex justify-center">
              <img
                src={smbGrowthPromo.image}
                alt={smbGrowthPromo.imageAlt}
                className="h-auto w-full max-w-[360px] object-contain"
                loading="lazy"
              />
            </div>
            <div>
              <h2
                className="font-display text-2xl leading-tight font-bold md:text-[2rem] md:leading-[2.5rem]"
                style={{ color: '#032D60' }}
              >
                {smbGrowthPromo.heading}
              </h2>
              <p className="mt-4 font-sans text-base leading-7 text-[#444]">
                {smbGrowthPromo.body}
              </p>
              <div className="mt-7">
                <Link
                  to={smbGrowthPromo.ctaHref}
                  className="inline-flex items-center justify-center rounded-full bg-[#0176D3] px-7 py-3.5 font-sans text-base font-bold text-white no-underline transition-colors duration-200 hover:bg-[#032D60] hover:text-white"
                  style={{ color: '#ffffff' }}
                >
                  {smbGrowthPromo.ctaLabel}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Upcoming Events 17-Card Grid + Scenic Pine-Hills Backdrop */}
      <section
        id="upcoming"
        className="relative isolate scroll-mt-28 overflow-hidden bg-white pt-10 pb-28 sm:pb-36 md:pt-14 md:pb-44"
        aria-labelledby="upcoming-events-heading"
      >
        <img
          src={upcomingEventsSection.backdropImage}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 left-0 -z-10 h-auto w-full object-cover object-bottom"
        />

        <div className="container-page px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h2
              id="upcoming-events-heading"
              className="font-display text-3xl leading-tight font-bold md:text-[2.5rem] md:leading-[3rem]"
              style={{ color: '#032D60' }}
            >
              {upcomingEventsSection.heading}
            </h2>
            <p className="mt-4 font-sans text-base leading-7 text-[#444] md:text-lg">
              {upcomingEventsSection.subtitle}
            </p>
          </div>

          <div
            className={`mt-10 grid gap-6 transition-opacity sm:grid-cols-2 lg:grid-cols-3 ${loadingEvents ? 'opacity-90' : 'opacity-100'}`}
          >
            {eventsList.map((event) => (
              <EventCard key={event.id || event.slug} event={event} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Agentforce World Tour Spotlight Banner with Soft Downward Curve */}
      <section
        className="relative overflow-hidden"
        style={{ background: 'linear-gradient(180deg, #FFFFFF 0%, #EAF5FE 100%)' }}
      >
        <div className="mx-auto max-w-4xl px-4 pt-12 pb-16 text-center sm:px-6 md:pt-16 md:pb-20">
          <h2
            className="font-display text-3xl leading-tight font-bold md:text-[2.5rem] md:leading-[3rem]"
            style={{ color: '#032D60' }}
          >
            {worldTourSection.heading}
          </h2>
          <p className="mt-5 font-sans text-base leading-7 text-[#181818] md:text-lg md:leading-7">
            {worldTourSection.body}
          </p>
          <div className="mt-8">
            <Link
              to={worldTourSection.ctaHref}
              className="inline-flex items-center justify-center rounded-full bg-[#0176D3] px-8 py-3.5 font-sans text-base font-bold text-white no-underline transition-colors duration-200 hover:bg-[#032D60] hover:text-white"
              style={{ color: '#ffffff' }}
            >
              {worldTourSection.ctaLabel}
            </Link>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none relative -mb-[1px] aspect-[1440/72] w-full overflow-hidden"
        >
          <svg viewBox="0 0 1440 72" preserveAspectRatio="none" className="block h-[calc(100%+1px)] w-full">
            <path
              d="M0 0C360 64 1080 64 1440 0V72H0V0Z"
              fill="#FFFFFF"
            />
          </svg>
        </div>
      </section>

      {/* Section 6: Salesforce+ Split Spotlight + Footnote */}
      <section className="bg-white py-14 md:py-20">
        <div className="container-page px-4 sm:px-6">
          <div className="mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="overflow-hidden rounded-2xl shadow-[0_10px_28px_rgba(3,45,96,0.1)]">
              <img
                src={salesforcePlusSpotlight.image}
                alt={salesforcePlusSpotlight.imageAlt}
                className="block aspect-video w-full object-cover"
                loading="lazy"
              />
            </div>

            <div>
              <h2
                className="font-display text-3xl leading-tight font-bold md:text-[2.25rem] md:leading-[2.75rem]"
                style={{ color: '#032D60' }}
              >
                {salesforcePlusSpotlight.heading}
              </h2>
              <p className="mt-4 font-sans text-base leading-7 text-[#444] md:text-lg">
                {salesforcePlusSpotlight.bodyPrefix}
                <Link
                  to={salesforcePlusSpotlight.linkHref}
                  className="font-bold text-[#0B5CAB] underline decoration-1 underline-offset-4 hover:text-[#032D60]"
                >
                  {salesforcePlusSpotlight.linkLabel}
                </Link>
                {salesforcePlusSpotlight.bodySuffix}
              </p>
            </div>
          </div>

          <p className="mt-12 text-center font-sans text-xs text-[#5c6b73]">
            {salesforcePlusSpotlight.footnote}
          </p>
        </div>
      </section>

      {/* Section 7: 4-Card Event Categories Grid */}
      <section className="bg-white py-12 md:py-16">
        <div className="container-page px-4 sm:px-6">
          <h2
            className="font-display mx-auto max-w-3xl text-center text-3xl leading-tight font-bold md:text-[2.5rem] md:leading-[3rem]"
            style={{ color: '#032D60' }}
          >
            {eventCategorySection.heading}
          </h2>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {eventCategorySection.cards.map((card) => (
              <article
                key={card.id}
                className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_6px_24px_rgba(3,45,96,0.09)] ring-1 ring-[#032D60]/6 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(3,45,96,0.15)]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#EAF5FE]">
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3
                    className="font-display text-lg leading-snug font-bold"
                    style={{ color: '#032D60' }}
                  >
                    {card.title}
                  </h3>
                  <p className="mt-3 flex-1 font-sans text-sm leading-6 text-[#444]">
                    {card.description}
                  </p>
                  <Link
                    to={card.href}
                    className="mt-5 inline-flex w-fit font-sans text-sm font-bold text-[#0B5CAB] underline decoration-1 underline-offset-4 hover:text-[#032D60]"
                    style={{ color: '#0B5CAB' }}
                  >
                    {card.ctaLabel}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: Pre-Footer "Questions?" 2-Card Section + Trailblazer/Astro Forest-Hills Backdrop */}
      <section className="relative isolate overflow-hidden pt-14 pb-36 sm:pb-44 md:pt-20 md:pb-56">
        <img
          src={eventsQuestionsSection.backdropImage}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 left-0 -z-10 h-auto w-full object-cover object-bottom"
        />

        <div className="container-page px-4 sm:px-6">
          <h2
            className="font-display text-center text-3xl leading-tight font-bold md:text-[2.5rem] md:leading-[3rem]"
            style={{ color: '#032D60' }}
          >
            {eventsQuestionsSection.heading}
          </h2>

          <div className="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-2">
            {eventsQuestionsSection.cards.map((card) => (
              <article
                key={card.id}
                className="flex flex-col rounded-2xl bg-white p-8 shadow-[0_8px_28px_rgba(3,45,96,0.1)] ring-1 ring-[#032D60]/6 transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EAF5FE]">
                  <img
                    src={card.icon}
                    alt=""
                    width={22}
                    height={22}
                    className="h-5 w-5 object-contain"
                  />
                </div>
                <h3
                  className="font-display mt-5 text-2xl leading-8 font-bold"
                  style={{ color: '#032D60' }}
                >
                  {card.title}
                </h3>
                <p className="mt-3 flex-1 font-sans text-base leading-6 text-[#444]">
                  {card.description}
                </p>
                {card.external ? (
                  <a
                    href={card.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex w-fit items-center gap-1.5 font-sans text-base font-bold text-[#0B5CAB] underline decoration-1 underline-offset-4 hover:text-[#032D60]"
                    style={{ color: '#0B5CAB' }}
                  >
                    <span>{card.ctaLabel}</span>
                    <ExternalIcon />
                  </a>
                ) : (
                  <Link
                    to={card.href}
                    className="mt-6 inline-flex w-fit items-center gap-1.5 font-sans text-base font-bold text-[#0B5CAB] underline decoration-1 underline-offset-4 hover:text-[#032D60]"
                    style={{ color: '#0B5CAB' }}
                  >
                    <span>{card.ctaLabel}</span>
                  </Link>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <AskPiper />
    </main>
  );
}
