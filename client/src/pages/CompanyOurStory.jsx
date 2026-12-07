import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AskPiper from '../components/home/AskPiper.jsx';
import {
  agentforceInnovation,
  customerVideoTabs,
  historyTimeline,
  impactEcosystemBand,
  learnMoreAboutUs,
  ourStoryCloser,
  ourStoryHero,
  stakeholderPledge,
  trailblazersSection,
  valuesSection,
} from '../data/companyOurStoryPage.js';

function VidyardPlayer({ video }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#032D60] shadow-[0_12px_32px_rgba(3,45,96,0.14)]">
        <iframe
          title={video.title}
          src={`https://play.vidyard.com/${video.uuid}?disable_popouts=1&type=inline&autoplay=1`}
          className="h-full w-full border-0"
          allow="autoplay; fullscreen"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Play ${video.title}`}
      className="group relative block aspect-video w-full cursor-pointer overflow-hidden rounded-2xl bg-[#032D60] shadow-[0_12px_32px_rgba(3,45,96,0.14)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0176D3]"
    >
      <img
        src={video.poster}
        alt={video.title}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
      />
      <span className="absolute inset-0 flex items-center justify-center bg-[#032D60]/15 transition-colors group-hover:bg-[#032D60]/25">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0176D3] text-white shadow-[0_8px_24px_rgba(3,45,96,0.4)] transition-transform duration-200 group-hover:scale-105 group-hover:bg-[#032D60]">
          <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 fill-current" aria-hidden="true">
            <path d="M8 5.5v13l11-6.5-11-6.5z" />
          </svg>
        </span>
      </span>
    </button>
  );
}

function ValueCard({ card }) {
  return (
    <article className="flex h-full flex-col text-left">
      <div className="aspect-square w-full overflow-hidden rounded-2xl bg-[#f7fbff]">
        <img
          src={card.image}
          alt={card.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
        />
      </div>
      <h3
        className="font-display mt-5 text-2xl leading-snug font-bold"
        style={{ color: '#032D60' }}
      >
        {card.title}
      </h3>
      <p className="mt-3 flex-1 font-sans text-base leading-7 text-[#181818]">{card.body}</p>
      <Link
        to={card.href}
        className="mt-5 inline-flex w-fit font-sans text-base font-bold text-[#0176D3] underline decoration-1 underline-offset-4 hover:text-[#032D60]"
        style={{ color: '#0176D3' }}
      >
        {card.linkLabel}
      </Link>
    </article>
  );
}

export default function CompanyOurStory() {
  const [activeTabId, setActiveTabId] = useState(customerVideoTabs.tabs[0].id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const activeCustomer =
    customerVideoTabs.tabs.find((tab) => tab.id === activeTabId) ??
    customerVideoTabs.tabs[0];

  return (
    <main className="product-page bg-white text-[#181818]">
      {/* Section 1: Centered Two-Tone Hero Marquee */}
      <section className="relative overflow-hidden bg-white">
        <img
          src={ourStoryHero.background}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 left-0 h-auto w-full object-cover object-bottom"
        />

        <div className="container-page relative z-10 flex flex-col items-center px-4 pt-14 pb-8 text-center sm:px-6 md:pt-20 md:pb-12">
          <h1
            className="font-display m-0 max-w-3xl text-4xl leading-[1.12] font-bold tracking-[-0.02em] md:text-[3.5rem] md:leading-[4rem]"
            style={{ color: '#032D60' }}
          >
            {ourStoryHero.line1}
            <span className="block">
              {ourStoryHero.line2Prefix}
              <span style={{ color: '#0D9DDA' }}>{ourStoryHero.line2Accent}</span>
            </span>
          </h1>

          <p className="mt-6 max-w-[680px] font-sans text-base leading-7 text-[#181818] md:text-lg md:leading-[1.65]">
            {ourStoryHero.body}
          </p>

          <img
            src={ourStoryHero.foreground}
            alt={ourStoryHero.foregroundAlt}
            className="mt-8 h-auto w-full max-w-[820px] object-contain md:mt-10"
          />
        </div>
      </section>

      {/* Section 2: Centered Innovation Heading + Agentforce Video Split */}
      <section className="bg-white py-14 md:py-20">
        <div className="container-page px-4 sm:px-6">
          <h2
            className="font-display mx-auto max-w-3xl text-center text-3xl leading-[1.18] font-bold md:text-[2.5rem] md:leading-[3rem]"
            style={{ color: '#032D60' }}
          >
            {agentforceInnovation.sectionHeading}
          </h2>

          <div className="mt-12 grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <h3
                className="font-display text-3xl leading-[1.2] font-bold md:text-[2.25rem]"
                style={{ color: '#032D60' }}
              >
                {agentforceInnovation.title}
              </h3>
              <p className="mt-5 font-sans text-base leading-7 text-[#181818] md:text-lg">
                {agentforceInnovation.body}
              </p>
              <div className="mt-8">
                <Link
                  to={agentforceInnovation.ctaHref}
                  className="inline-flex items-center justify-center rounded-full bg-[#0176D3] px-8 py-3.5 font-sans text-base font-bold text-white no-underline transition-colors hover:bg-[#032D60] hover:text-white"
                  style={{ color: '#ffffff' }}
                >
                  {agentforceInnovation.ctaLabel}
                </Link>
              </div>
            </div>

            <div>
              <VidyardPlayer video={agentforceInnovation.video} />
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: History Timeline Split */}
      <section className="bg-white py-14 md:py-20">
        <div className="container-page grid items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
          <div className="overflow-hidden rounded-2xl shadow-[0_10px_30px_rgba(3,45,96,0.1)]">
            <img
              src={historyTimeline.image}
              alt={historyTimeline.imageAlt}
              loading="lazy"
              className="block h-auto w-full object-cover"
            />
          </div>

          <div>
            <h2
              className="font-display text-3xl leading-[1.2] font-bold md:text-[2.25rem] md:leading-[2.75rem]"
              style={{ color: '#032D60' }}
            >
              {historyTimeline.heading}
            </h2>

            <ul className="m-0 mt-7 list-none space-y-5 p-0">
              {historyTimeline.milestones.map((item) => (
                <li key={item.year} className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EAF5FE]">
                    <img
                      src={historyTimeline.checkIcon}
                      alt=""
                      width={14}
                      height={14}
                      className="h-3.5 w-3.5 object-contain"
                    />
                  </span>
                  <p className="font-sans text-base leading-6 text-[#181818]">
                    <strong className="font-bold text-[#032D60]">{item.year}</strong>{' '}
                    {item.linkLabel ? (
                      <>
                        {item.beforeLink}
                        <Link
                          to={item.linkHref}
                          className="font-semibold text-[#0176D3] underline decoration-1 underline-offset-2 hover:text-[#032D60]"
                        >
                          {item.linkLabel}
                        </Link>
                        {item.afterLink}
                      </>
                    ) : (
                      item.text
                    )}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Link
                to={historyTimeline.ctaHref}
                className="inline-flex items-center justify-center rounded-full bg-[#0176D3] px-8 py-3.5 font-sans text-base font-bold text-white no-underline transition-colors hover:bg-[#032D60] hover:text-white"
                style={{ color: '#ffffff' }}
              >
                {historyTimeline.ctaLabel}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Customer Success Tabbed Video Showcase */}
      <section className="bg-white py-14 md:py-20">
        <div className="container-page px-4 sm:px-6">
          <h2
            className="font-display mx-auto max-w-3xl text-center text-3xl leading-[1.2] font-bold md:text-[2.5rem] md:leading-[3rem]"
            style={{ color: '#032D60' }}
          >
            {customerVideoTabs.heading}
          </h2>

          <div
            role="tablist"
            aria-label="Customer success video stories"
            className="mt-10 flex justify-center gap-6 border-b border-[#d8dee6] sm:gap-12"
          >
            {customerVideoTabs.tabs.map((tab) => {
              const selected = tab.id === activeCustomer.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`story-tab-${tab.id}`}
                  aria-selected={selected}
                  aria-controls={`story-panel-${tab.id}`}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`relative cursor-pointer pb-4 font-display text-base font-bold transition-colors sm:text-lg ${
                    selected
                      ? 'text-[#0176D3] after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:rounded-full after:bg-[#0176D3]'
                      : 'text-[#032D60] hover:text-[#0176D3]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id={`story-panel-${activeCustomer.id}`}
            aria-labelledby={`story-tab-${activeCustomer.id}`}
            className="mt-12 grid items-center gap-10 lg:grid-cols-2 lg:gap-14"
          >
            <div>
              <h3
                className="font-display text-2xl leading-snug font-bold md:text-[2rem] md:leading-[2.5rem]"
                style={{ color: '#032D60' }}
              >
                {activeCustomer.quote}
              </h3>

              {activeCustomer.authorName ? (
                <div className="mt-5">
                  <p className="font-sans text-base font-bold text-[#032D60]">
                    {activeCustomer.authorName}
                  </p>
                  <p className="mt-1 font-sans text-sm text-[#444]">
                    {activeCustomer.authorRole}
                  </p>
                </div>
              ) : null}

              {activeCustomer.body ? (
                <p className="mt-4 font-sans text-base leading-7 text-[#181818] md:text-lg">
                  {activeCustomer.body}
                </p>
              ) : null}

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={activeCustomer.ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-[#0176D3] px-7 py-3.5 font-sans text-base font-bold text-white no-underline transition-colors hover:bg-[#032D60] hover:text-white"
                  style={{ color: '#ffffff' }}
                >
                  {activeCustomer.ctaLabel}
                </a>
                <Link
                  to={customerVideoTabs.secondaryCtaHref}
                  className="inline-flex items-center justify-center rounded-full border-[1.5px] border-[#0176D3] bg-white px-7 py-3 font-sans text-base font-bold text-[#0176D3] no-underline transition-colors hover:bg-[#EAF5FE]"
                  style={{ color: '#0176D3' }}
                >
                  {customerVideoTabs.secondaryCtaLabel}
                </Link>
              </div>
            </div>

            <div>
              <VidyardPlayer key={activeCustomer.id} video={activeCustomer.video} />
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Centered Impact Statement + Cloud/Ecosystem Artwork Band */}
      <section className="bg-white pt-14 md:pt-20">
        <div className="container-page px-4 text-center sm:px-6">
          <h2
            className="font-display mx-auto max-w-4xl text-3xl leading-[1.2] font-bold md:text-[2.25rem] md:leading-[2.75rem]"
            style={{ color: '#032D60' }}
          >
            {impactEcosystemBand.heading}
          </h2>
        </div>
        <img
          src={impactEcosystemBand.image}
          alt={impactEcosystemBand.imageAlt}
          loading="lazy"
          className="mt-8 block h-auto w-full object-cover"
        />
      </section>

      {/* Section 6: We are Trailblazers + Wide Collage */}
      <section className="bg-white py-14 md:py-20">
        <div className="container-page px-4 text-center sm:px-6">
          <h2
            className="font-display text-3xl leading-[1.2] font-bold md:text-[2.5rem]"
            style={{ color: '#032D60' }}
          >
            {trailblazersSection.heading}
          </h2>
          <p className="mx-auto mt-5 max-w-3xl font-sans text-base leading-7 text-[#181818] md:text-lg">
            {trailblazersSection.body}
          </p>
          <div className="mt-8">
            <Link
              to={trailblazersSection.ctaHref}
              className="inline-flex items-center justify-center rounded-full bg-[#0176D3] px-8 py-3.5 font-sans text-base font-bold text-white no-underline transition-colors hover:bg-[#032D60] hover:text-white"
              style={{ color: '#ffffff' }}
            >
              {trailblazersSection.ctaLabel}
            </Link>
          </div>

          <div className="mt-10 overflow-hidden rounded-2xl">
            <img
              src={trailblazersSection.image}
              alt={trailblazersSection.imageAlt}
              loading="lazy"
              className="block h-auto w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Section 7: Driven by our values (5 Mascot Editorial Cards: 3 + 2 Centered) */}
      <section className="bg-white py-14 md:py-20">
        <div className="container-page px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h2
              className="font-display text-3xl leading-[1.2] font-bold md:text-[2.5rem]"
              style={{ color: '#032D60' }}
            >
              {valuesSection.heading}
            </h2>
            <p className="mt-5 font-sans text-base leading-7 text-[#181818] md:text-lg">
              {valuesSection.subtitle}
            </p>
          </div>

          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {valuesSection.cards.slice(0, 3).map((card) => (
              <ValueCard key={card.id} card={card} />
            ))}
          </div>

          <div className="mx-auto mt-10 grid max-w-4xl gap-10 md:grid-cols-2">
            {valuesSection.cards.slice(3).map((card) => (
              <ValueCard key={card.id} card={card} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: Stakeholder Capitalism Intro + 1-1-1 Model Video Split */}
      <section className="bg-white py-14 md:py-20">
        <div className="container-page px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h2
              className="font-display text-3xl leading-[1.2] font-bold md:text-[2.5rem] md:leading-[3rem]"
              style={{ color: '#032D60' }}
            >
              {stakeholderPledge.heading}
            </h2>
            <p className="mt-5 font-sans text-base leading-7 text-[#181818] md:text-lg">
              {stakeholderPledge.body}
            </p>
            <div className="mt-8">
              <Link
                to={stakeholderPledge.ctaHref}
                className="inline-flex items-center justify-center rounded-full bg-[#0176D3] px-8 py-3.5 font-sans text-base font-bold text-white no-underline transition-colors hover:bg-[#032D60] hover:text-white"
                style={{ color: '#ffffff' }}
              >
                {stakeholderPledge.ctaLabel}
              </Link>
            </div>
          </div>

          <div className="mt-16 grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <VidyardPlayer video={stakeholderPledge.video} />
            </div>

            <div>
              <h3
                className="font-display text-3xl leading-[1.2] font-bold md:text-[2.25rem]"
                style={{ color: '#032D60' }}
              >
                {stakeholderPledge.pledgeTitle}
              </h3>
              <p className="mt-5 font-sans text-base leading-7 text-[#181818] md:text-lg">
                {stakeholderPledge.pledgeBody}
              </p>
              <div className="mt-8">
                <Link
                  to={stakeholderPledge.pledgeCtaHref}
                  className="inline-flex items-center justify-center rounded-full bg-[#0176D3] px-8 py-3.5 font-sans text-base font-bold text-white no-underline transition-colors hover:bg-[#032D60] hover:text-white"
                  style={{ color: '#ffffff' }}
                >
                  {stakeholderPledge.pledgeCtaLabel}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 9: Learn more about us (3-Column Card Grid) */}
      <section className="bg-white py-14 md:py-20">
        <div className="container-page px-4 sm:px-6">
          <h2
            className="font-display text-center text-3xl leading-[1.2] font-bold md:text-[2.5rem]"
            style={{ color: '#032D60' }}
          >
            {learnMoreAboutUs.heading}
          </h2>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {learnMoreAboutUs.cards.map((card) => (
              <article key={card.id} className="group flex h-full flex-col">
                <div className="aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[#EAF5FE]">
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <h3
                  className="font-display mt-5 text-2xl leading-snug font-bold"
                  style={{ color: '#032D60' }}
                >
                  {card.title}
                </h3>
                <p className="mt-2.5 flex-1 font-sans text-base leading-6 text-[#181818]">
                  {card.body}
                </p>
                <Link
                  to={card.href}
                  className="mt-5 inline-flex w-fit font-sans text-base font-bold text-[#0176D3] underline decoration-1 underline-offset-4 hover:text-[#032D60]"
                  style={{ color: '#0176D3' }}
                >
                  {card.linkLabel}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 10: Pre-Footer Closer CTA Split */}
      <section className="bg-white py-14 md:py-20">
        <div className="container-page grid items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14">
          <div>
            <h2
              className="font-display max-w-xl text-3xl leading-[1.2] font-bold md:text-[2.5rem] md:leading-[3rem]"
              style={{ color: '#032D60' }}
            >
              {ourStoryCloser.heading}
            </h2>
            <p className="mt-4 max-w-lg font-sans text-base leading-7 text-[#181818] md:text-lg">
              {ourStoryCloser.body}
            </p>
            <div className="mt-8">
              <Link
                to={ourStoryCloser.ctaHref}
                className="inline-flex items-center justify-center rounded-full bg-[#0176D3] px-8 py-3.5 font-sans text-base font-bold text-white no-underline transition-colors hover:bg-[#032D60] hover:text-white"
                style={{ color: '#ffffff' }}
              >
                {ourStoryCloser.ctaLabel}
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl">
            <img
              src={ourStoryCloser.image}
              alt={ourStoryCloser.imageAlt}
              loading="lazy"
              className="block h-auto w-full object-cover"
            />
          </div>
        </div>
      </section>

      <AskPiper />
    </main>
  );
}
