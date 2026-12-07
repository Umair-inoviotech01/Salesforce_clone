import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AskPiper from '../components/home/AskPiper.jsx';
import { api } from '../lib/api.js';
import {
  resourcesAnnouncement,
  resourcesHero,
  resourcesPreFooter,
  resourcesSections,
} from '../data/learningResourcesPage.js';

function ConvexWhiteArch() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative -mb-[1px] aspect-[1440/76] w-full overflow-hidden"
    >
      <svg
        viewBox="0 0 1440 76"
        preserveAspectRatio="none"
        className="block h-[calc(100%+1px)] w-full"
        fill="none"
      >
        <path
          d="M0 77C222.344 27.5 466.507 0 720 0C974.953 0 1216.61 27 1440 77H0Z"
          fill="#FFFFFF"
        />
      </svg>
    </div>
  );
}

function ResourceCard({ card }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_6px_24px_rgba(3,45,96,0.09)] ring-1 ring-[#032D60]/6 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(3,45,96,0.15)]">
      <div className="aspect-[16/9] w-full overflow-hidden bg-[#EAF5FE]">
        <img
          src={card.image}
          alt={card.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3
          className="font-display text-xl leading-7 font-bold"
          style={{ color: '#032D60' }}
        >
          {card.title}
        </h3>
        <p className="mt-3 flex-1 font-sans text-base leading-6 text-[#181818]">
          {card.description}
        </p>
        <Link
          to={card.href}
          className="mt-6 inline-flex w-fit font-sans text-base font-bold text-[#014486] underline decoration-1 underline-offset-4 transition-colors hover:text-[#0176D3]"
          style={{ color: '#014486' }}
        >
          {card.ctaLabel}
        </Link>
      </div>
    </article>
  );
}

export default function LearningResources() {
  const [sections, setSections] = useState(resourcesSections);

  useEffect(() => {
    window.scrollTo(0, 0);
    let active = true;
    api
      .get('/api/resources')
      .then((res) => {
        if (active && Array.isArray(res?.data?.sections) && res.data.sections.length > 0) {
          setSections(res.data.sections);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="product-page bg-white text-[#181818]">
      {/* Top Promo Announcement Banner */}
      <div className="bg-[#032D60] px-4 py-3 text-center text-white">
        <p className="font-sans text-sm leading-6 font-bold text-white">
          {resourcesAnnouncement.text}{' '}
          <a
            href={resourcesAnnouncement.ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 inline-block font-bold text-white underline decoration-1 underline-offset-4 hover:text-[#90D0FE]"
            style={{ color: '#ffffff' }}
          >
            {resourcesAnnouncement.ctaLabel}
          </a>
        </p>
      </div>

      {/* Hero Section with White-to-Pale-Blue Gradient & Convex White Arch */}
      <section
        className="relative overflow-hidden"
        style={{ background: 'linear-gradient(180deg, #FFFFFF 0%, #EAF5FE 100%)' }}
      >
        <div className="mx-auto max-w-[920px] px-4 pt-14 pb-16 text-center sm:px-6 md:pt-20 md:pb-20">
          <h1
            className="font-display m-0 text-4xl leading-[1.14] font-bold tracking-[-0.015em] md:text-[3.25rem] md:leading-[3.75rem]"
            style={{ color: '#032D60' }}
          >
            {resourcesHero.title}
          </h1>
        </div>
        <ConvexWhiteArch />
      </section>

      {/* 5 Curated Resource Sections (25 Photo Cards Total) */}
      {sections.map((section) => (
        <section key={section.id} className="bg-white py-12 md:py-16">
          <div className="container-page px-4 sm:px-6">
            <h2
              className="font-display mx-auto max-w-3xl text-center text-3xl leading-[1.2] font-bold md:text-[2.25rem] md:leading-[2.75rem]"
              style={{ color: '#032D60' }}
            >
              {section.heading}
            </h2>

            <div
              className={
                section.columns === 4
                  ? 'mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4'
                  : 'mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3'
              }
            >
              {section.cards.map((card) => (
                <ResourceCard key={card.id} card={card} />
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Section 6: Pre-Footer CTA Band on Pale Blue Curved Backdrop */}
      <section
        className="relative overflow-hidden pt-14 md:pt-20"
        style={{ background: 'linear-gradient(180deg, #FFFFFF 0%, #EAF5FE 100%)' }}
      >
        <div className="container-page px-4 pb-16 sm:px-6 md:pb-20">
          <h2
            className="font-display text-center text-3xl leading-[1.2] font-bold md:text-[2.25rem] md:leading-[2.75rem]"
            style={{ color: '#032D60' }}
          >
            {resourcesPreFooter.heading}
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {resourcesPreFooter.cards.map((card) => (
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
                <p className="mt-3 flex-1 font-sans text-base leading-6 text-[#181818]">
                  {card.description}
                </p>
                <Link
                  to={card.href}
                  className="mt-6 inline-flex w-fit font-sans text-base font-bold text-[#014486] underline decoration-1 underline-offset-4 transition-colors hover:text-[#0176D3]"
                  style={{ color: '#014486' }}
                >
                  {card.ctaLabel}
                </Link>
              </article>
            ))}
          </div>
        </div>

        <ConvexWhiteArch />
      </section>

      <AskPiper />
    </main>
  );
}
