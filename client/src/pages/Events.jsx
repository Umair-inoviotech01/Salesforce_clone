import { useEffect } from 'react';
import Button from '../components/ui/Button.jsx';
import {
  eventFormats,
  eventsHero,
  eventsOnDemand,
  featuredEvents,
  worldTourSection,
} from '../data/eventsPage.js';

const eventArtworkThemes = {
  dreamforce: 'bg-gradient-to-br from-sf-blue-deep via-sf-blue-bright to-sf-teal',
  worldTour: 'bg-gradient-to-br from-sf-navy via-blue-800 to-indigo-500',
  tdx: 'bg-gradient-to-br from-indigo-700 via-sf-blue-bright to-cyan-400',
  tableau: 'bg-gradient-to-br from-slate-800 via-slate-600 to-slate-400',
  connections: 'bg-gradient-to-br from-pink-800 via-rose-500 to-amber-400',
};

function EventArtwork({ event }) {
  return (
    <div
      aria-hidden="true"
      className={`relative flex h-48 items-end overflow-hidden p-5 text-white ${eventArtworkThemes[event.theme]}`}
    >
      <span className="absolute -right-8 -top-12 size-44 rounded-full border border-white/30" />
      <span className="absolute right-8 top-8 size-20 rounded-full border border-white/25" />
      <span className="absolute bottom-8 right-16 size-10 rounded-full bg-white/15" />
      <span className="relative font-display text-2xl font-bold tracking-wide">
        {event.artLabel}
      </span>
    </div>
  );
}

function EventCard({ event }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-sf-navy/10 bg-white shadow-sm">
      <EventArtwork event={event} />
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap gap-2 text-xs font-semibold text-sf-blue-deep">
          <span className="rounded-full bg-sf-wash px-3 py-1">{event.location}</span>
          {event.channel ? (
            <span className="rounded-full bg-sf-wash px-3 py-1">{event.channel}</span>
          ) : null}
        </div>
        <h3 className="mt-4 font-display text-xl font-semibold text-sf-navy">
          {event.title}
        </h3>
        <p className="mt-2 text-sm font-semibold text-sf-blue-deep">
          {event.date ?? event.label}
        </p>
        <p className="mt-3 flex-1 text-sm leading-6 text-sf-text/80">
          {event.description}
        </p>
        <a
          href={event.href}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex font-semibold text-sf-blue-bright hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sf-blue-bright"
          aria-label={`${event.linkLabel}: ${event.title}`}
        >
          {event.linkLabel}
        </a>
      </div>
    </article>
  );
}

export default function Events() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main>
      <section className="relative overflow-hidden bg-sf-navy text-white">
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-28 size-96 rounded-full border border-white/10"
        />
        <div className="container-page relative grid items-center gap-10 py-14 md:py-20 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-sf-teal">
              {eventsHero.eyebrow}
            </p>
            <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              {eventsHero.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/85">
              {eventsHero.body}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button as="a" href="#featured-events" variant="green">
                {eventsHero.primaryLabel}
              </Button>
              <Button
                as="a"
                href={eventsHero.secondaryHref}
                target="_blank"
                rel="noreferrer"
                variant="light"
              >
                {eventsHero.secondaryLabel}
              </Button>
            </div>
          </div>
          <div
            aria-hidden="true"
            className="relative flex min-h-64 flex-col justify-between overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-sf-blue-bright via-indigo-600 to-sf-teal p-7 shadow-xl md:min-h-80 md:p-9"
          >
            <span className="absolute -right-12 -top-16 size-56 rounded-full border border-white/30" />
            <span className="absolute right-12 top-14 size-28 rounded-full border border-white/25" />
            <span className="relative text-sm font-semibold uppercase tracking-[0.2em] text-white/80">
              Meet | Learn | Build
            </span>
            <span className="relative max-w-sm font-display text-4xl font-semibold leading-tight md:text-5xl">
              Ideas are better when shared.
            </span>
            <span className="relative text-sm text-white/80">
              Live gatherings and on-demand sessions
            </span>
          </div>
        </div>
      </section>

      <section
        id="featured-events"
        className="scroll-mt-24 bg-sf-wash"
        aria-labelledby="featured-events-heading"
      >
        <div className="container-page py-14 md:py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">
              Find your next event
            </p>
            <h2
              id="featured-events-heading"
              className="mt-2 font-display text-3xl font-semibold text-sf-navy md:text-4xl"
            >
              Featured and upcoming events
            </h2>
            <p className="mt-4 text-base leading-7 text-sf-text/80">
              Browse the currently listed Salesforce events and follow their
              official pages for registration and schedule updates.
            </p>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
          <p className="mt-6 text-sm text-sf-text/70">
            Event dates can change, and additional events may be announced.
            Confirm details on each official event page.
          </p>
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">
            Ways to take part
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-sf-navy md:text-4xl">
            Choose a format that works for you
          </h2>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {eventFormats.map((format) => (
            <article
              key={format.id}
              className="rounded-2xl border border-sf-navy/10 bg-white p-6 shadow-sm"
            >
              <p className="font-display text-sm font-bold tracking-widest text-sf-blue-bright">
                {format.number}
              </p>
              <h3 className="mt-4 font-display text-xl font-semibold text-sf-navy">
                {format.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-sf-text/80">
                {format.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-sf-wash">
        <div className="container-page grid gap-8 py-14 md:py-20 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">
              {worldTourSection.eyebrow}
            </p>
            <h2 className="mt-2 max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
              {worldTourSection.title}
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-7 text-sf-text/80">
              {worldTourSection.body}
            </p>
          </div>
          <Button
            as="a"
            href={worldTourSection.ctaHref}
            target="_blank"
            rel="noreferrer"
            variant="primary"
          >
            {worldTourSection.ctaLabel}
          </Button>
        </div>
      </section>

      <section className="bg-sf-navy text-white">
        <div className="container-page grid gap-8 py-14 md:py-20 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-sf-teal">
              {eventsOnDemand.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold md:text-4xl">
              {eventsOnDemand.title}
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-white/80">
              {eventsOnDemand.body}
            </p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-white/5 p-5 lg:min-w-64">
            <p className="font-display text-4xl font-semibold text-white">
              {eventsOnDemand.featuredCount}
            </p>
            <p className="mt-1 text-sm text-white/80">
              {eventsOnDemand.featuredLabel}
            </p>
            <Button
              as="a"
              href={eventsOnDemand.ctaHref}
              target="_blank"
              rel="noreferrer"
              variant="light"
              className="mt-5 w-full"
            >
              {eventsOnDemand.ctaLabel}
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
