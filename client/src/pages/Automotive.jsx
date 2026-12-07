import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button.jsx';
import IndustryImage from '../components/industries/IndustryImage.jsx';
import {
  automotiveCapabilities,
  automotiveChallenges,
  automotiveCloud,
  automotiveCustomerStories,
  automotiveHero,
  automotiveMetrics,
  automotiveResources,
  automotiveUseCases,
} from '../data/automotivePage.js';

function DestinationLink({ href, external = false, className, children }) {
  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <Link to={href} className={className}>
      {children}
    </Link>
  );
}

function ContentCard({ item }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-sf-navy/10 bg-white shadow-sm">
      <IndustryImage
        src={item.image}
        alt={item.imageAlt}
        fallbackLabel={item.title}
        className="h-44 w-full object-cover"
      />
      <div className="flex flex-1 flex-col p-5">
        {item.eyebrow ? (
          <p className="text-xs font-semibold uppercase tracking-wide text-sf-blue-deep">
            {item.eyebrow}
          </p>
        ) : null}
        <h3 className="mt-2 font-display text-xl font-semibold text-sf-navy">
          {item.title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-6 text-sf-text/80">
          {item.body}
        </p>
        {item.solution ? (
          <DestinationLink
            href={item.href}
            className="mt-5 text-sm font-semibold text-sf-blue-bright hover:underline"
          >
            {item.solution}
          </DestinationLink>
        ) : null}
        {item.linkLabel ? (
          <DestinationLink
            href={item.href}
            external={item.external}
            className="mt-5 text-sm font-semibold text-sf-blue-bright hover:underline"
          >
            {item.linkLabel}
          </DestinationLink>
        ) : null}
      </div>
    </article>
  );
}

function AutomotiveFilm() {
  const [playing, setPlaying] = useState(false);
  const uuid = '1PyyVwPWgzmA7zNpUf2BZ2';
  return (
    <section className="container-page py-12">
      <h2 className="max-w-3xl text-3xl" style={{ color: '#032d60' }}>
        Drive success with the #1 Agentic CRM for automotive
      </h2>
      <div className="mt-6 max-w-4xl">
        {playing ? (
          <iframe
            title="Automotive Cloud film"
            src={`https://play.vidyard.com/${uuid}.html?autoplay=1`}
            className="aspect-video w-full rounded-2xl bg-[#032d60]"
            allow="autoplay; fullscreen"
            allowFullScreen
          />
        ) : (
          <button type="button" className="relative block w-full" aria-label="Play the Automotive film" onClick={() => setPlaying(true)}>
            <img src={`https://play.vidyard.com/${uuid}.jpg`} alt="" className="aspect-video w-full rounded-2xl object-cover" />
            <span className="absolute inset-0 grid place-items-center">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-black/70 text-2xl text-white">▶</span>
            </span>
          </button>
        )}
      </div>
    </section>
  );
}

export default function Automotive() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="product-page">
      <section
        className="overflow-hidden bg-[#eaf5fe]"
        style={{
          backgroundImage: `url(${automotiveHero.background})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="container-page grid items-center gap-8 py-12 md:py-16 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">
              {automotiveHero.eyebrow}
            </p>
            <h1 className="mt-3 max-w-2xl text-4xl leading-tight tracking-tight md:text-5xl" style={{ color: '#001e5b' }}>
              {automotiveHero.title}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-sf-text/85">
              {automotiveHero.description}
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button
                as="a"
                href={automotiveHero.trialHref}
                target="_blank"
                rel="noreferrer"
                variant="primary"
              >
                Try for free
              </Button>
              <Button as={Link} to="/contact" variant="outline">
                Request a call
              </Button>
            </div>
          </div>
          <IndustryImage
            src={automotiveHero.image}
            alt={automotiveHero.imageAlt}
            fallbackLabel="Salesforce for Automotive"
            className="h-64 w-full rounded-3xl object-cover md:h-80"
            loading="eager"
          />
        </div>
      </section>

      <AutomotiveFilm />

      <section className="container-page py-12 md:py-16">
        <h2 className="text-center font-display text-2xl font-semibold text-sf-navy md:text-3xl">
          See how automotive leaders drive real results with Salesforce
        </h2>
        <p className="mt-2 text-center text-sm text-sf-text/75">
          Explore verified customer stories from Salesforce.
        </p>
        <div className="mt-7 grid grid-cols-2 items-center gap-4 sm:grid-cols-4">
          {automotiveCustomerStories.map((customer) => (
            <a
              key={customer.name}
              href={customer.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`Read the Salesforce ${customer.name} customer story`}
              className="flex h-24 items-center justify-center rounded-xl border border-sf-navy/10 bg-white p-4 transition hover:border-sf-blue-bright/40 hover:shadow-sm"
            >
              <IndustryImage
                src={customer.image}
                alt={customer.imageAlt}
                fallbackLabel={customer.name}
                className="max-h-14 max-w-full object-contain"
              />
            </a>
          ))}
        </div>
      </section>

      <section className="bg-sf-navy text-white">
        <div className="container-page py-14 md:py-20">
          <p className="text-sm font-semibold uppercase tracking-wide text-sf-teal">
            Salesforce customer success survey
          </p>
          <h2 className="mt-2 max-w-3xl font-display text-3xl font-semibold md:text-4xl">
            Automotive outcomes reported by Salesforce customers
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {automotiveMetrics.slice(1).map((metric) => (
              <article
                key={metric.value}
                className="rounded-2xl border border-white/15 bg-white/5 p-6"
              >
                <p className="font-display text-4xl font-semibold text-white md:text-5xl">
                  {metric.value}
                </p>
                <p className="mt-3 text-base leading-6 text-white/85">
                  {metric.label}
                </p>
              </article>
            ))}
          </div>
          <p className="mt-5 text-xs leading-5 text-white/65">
            Source: Salesforce 2024 Customer Success Survey, as cited on the
            official Salesforce for Automotive page.
          </p>
        </div>
      </section>

      <section className="container-page grid items-center gap-8 py-14 md:py-20 lg:grid-cols-2 lg:gap-12">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">
            {automotiveCloud.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-sf-navy md:text-4xl">
            {automotiveCloud.title}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-7 text-sf-text/80">
            {automotiveCloud.body}
          </p>
          <DestinationLink
            href={automotiveCloud.href}
            external
            className="mt-6 inline-flex font-semibold text-sf-blue-bright hover:underline"
          >
            {automotiveCloud.linkLabel}
          </DestinationLink>
        </div>
        <IndustryImage
          src={automotiveCloud.image}
          alt={automotiveCloud.imageAlt}
          fallbackLabel="Automotive Cloud"
          className="h-64 w-full rounded-2xl object-cover md:h-80"
        />
      </section>

      <section className="bg-sf-wash">
        <div className="container-page py-14 md:py-20">
          <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">
            Challenges and solutions
          </p>
          <h2 className="mt-2 max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
            Connect the teams and information behind every journey
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-sf-text/80">
            Salesforce positions Automotive Cloud, data, collaboration, and AI
            as connected tools for automotive organizations.
          </p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {automotiveChallenges.map((item) => (
              <ContentCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">
          Connected capabilities
        </p>
        <h2 className="mt-2 max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
          Bring products and teams into the automotive workflow
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-7 text-sf-text/80">
          Explore Automotive Cloud alongside Salesforce products for AI, data,
          analytics, and collaboration.
        </p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {automotiveCapabilities.map((item) => (
            <ContentCard
              key={item.id}
              item={{ ...item, linkLabel: 'Learn more' }}
            />
          ))}
        </div>
      </section>

      <section className="bg-sf-wash">
        <div className="container-page py-14 md:py-20">
          <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">
            Automotive use cases
          </p>
          <h2 className="mt-2 max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
            Explore solutions for different parts of the industry
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {automotiveUseCases.map((item) => (
              <article
                key={item.id}
                className="flex h-full flex-col rounded-2xl bg-white p-6 shadow-sm"
              >
                <h3 className="font-display text-xl font-semibold text-sf-navy">
                  {item.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-sf-text/80">
                  {item.body}
                </p>
                <DestinationLink
                  href={item.href}
                  external
                  className="mt-5 text-sm font-semibold text-sf-blue-bright hover:underline"
                >
                  Explore solution
                </DestinationLink>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
          Automotive insights and resources
        </h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {automotiveResources.map((item) => (
            <ContentCard
              key={item.id}
              item={{ ...item, external: true }}
            />
          ))}
        </div>
      </section>

      <section className="bg-sf-navy text-white">
        <div className="container-page py-14 md:py-20">
          <p className="text-sm font-semibold uppercase tracking-wide text-sf-teal">
            Salesforce for Automotive
          </p>
          <h2 className="mt-2 max-w-3xl font-display text-3xl font-semibold md:text-4xl">
            Explore the next step for your automotive organization
          </h2>
          <p className="mt-4 max-w-2xl leading-7 text-white/80">
            Visit Salesforce for trial and demo details, or contact the local
            clone's inquiry page.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button
              as="a"
              href={automotiveHero.trialHref}
              target="_blank"
              rel="noreferrer"
              variant="green"
            >
              Try for free
            </Button>
            <Button as={Link} to="/contact" variant="light">
              Request a call
            </Button>
            <Button
              as="a"
              href="https://www.salesforce.com/automotive/demos/automotive-demo/?d=pb&pr="
              target="_blank"
              rel="noreferrer"
              variant="outline"
            >
              Watch a demo
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
