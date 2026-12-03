import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button.jsx';
import IndustryImage from '../components/industries/IndustryImage.jsx';
import {
  industryAssessment,
  industries,
  industriesHero,
  industryArchitecture,
  industryCustomers,
} from '../data/industriesPage.js';

function DestinationLink({ href, external, className, children }) {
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

function IndustryCard({ industry }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-sf-navy/10 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-sf-blue-bright/40 hover:shadow-md">
      <span
        aria-hidden="true"
        className="flex size-12 items-center justify-center rounded-xl bg-sf-wash font-display text-sm font-bold text-sf-blue-deep"
      >
        {industry.mark}
      </span>
      <h3 className="mt-4 font-display text-lg font-semibold text-sf-navy">
        {industry.name}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-sf-text/80">
        {industry.description}
      </p>
      <DestinationLink
        href={industry.href}
        external={industry.external}
        className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-sf-blue-bright hover:underline"
      >
        {industry.external ? 'Explore on Salesforce.com' : 'Explore Automotive'}
        <span aria-hidden="true">-&gt;</span>
      </DestinationLink>
    </article>
  );
}

export default function Industries() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main>
      <section className="overflow-hidden bg-sf-wash">
        <div className="container-page grid items-center gap-8 py-12 md:py-16 lg:grid-cols-2 lg:gap-12">
          <div>
            <div className="flex items-center gap-3">
              <IndustryImage
                src={industriesHero.icon}
                alt="Salesforce for Industries"
                fallbackLabel="SF"
                className="size-12 object-contain"
              />
              <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">
                {industriesHero.eyebrow}
              </p>
            </div>
            <h1 className="mt-5 max-w-2xl font-display text-4xl font-semibold leading-tight tracking-tight text-sf-navy md:text-5xl">
              {industriesHero.title}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-sf-text/85">
              {industriesHero.description}
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button as="a" href="#choose-industry" variant="primary">
                Explore industries
              </Button>
              <Button as={Link} to="/contact" variant="outline">
                Talk to Salesforce
              </Button>
            </div>
          </div>
          <IndustryImage
            src={industriesHero.image}
            alt={industriesHero.imageAlt}
            fallbackLabel="Salesforce for Industries"
            className="h-64 w-full rounded-3xl object-cover md:h-80"
            loading="eager"
          />
        </div>
      </section>

      <section id="choose-industry" className="scroll-mt-24">
        <div className="container-page py-14 md:py-20">
          <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">
            Salesforce for Industries
          </p>
          <h2 className="mt-2 max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
            Choose your industry to get started
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-sf-text/80">
            Explore Salesforce industry destinations. Automotive has a local
            page in this clone; other links open their official Salesforce
            pages.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {industries.map((industry) => (
              <IndustryCard key={industry.id} industry={industry} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sf-wash">
        <div className="container-page py-14 md:py-20">
          <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">
            One connected foundation
          </p>
          <h2 className="mt-2 max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
            Technology for the way industries work
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-sf-text/80">
            Salesforce describes its industry architecture through connected
            data, applications, AI, analytics, and customer engagement.
          </p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industryArchitecture.map((item) => (
              <article
                key={item.id}
                className="flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm"
              >
                <IndustryImage
                  src={item.image}
                  alt={item.imageAlt}
                  fallbackLabel={item.title}
                  className="h-44 w-full object-cover"
                />
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-xl font-semibold text-sf-navy">
                    {item.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-sf-text/80">
                    {item.body}
                  </p>
                  <Link
                    to={item.href}
                    className="mt-5 text-sm font-semibold text-sf-blue-bright hover:underline"
                  >
                    {item.linkLabel}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <h2 className="text-center font-display text-3xl font-semibold text-sf-navy md:text-4xl">
          Organizations across industries use Salesforce
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-base leading-7 text-sf-text/80">
          Customer logos featured on the Salesforce Industries page.
        </p>
        <div className="mt-8 grid grid-cols-2 items-center gap-6 sm:grid-cols-3 lg:grid-cols-5">
          {industryCustomers.map((customer) => (
            <div
              key={customer.name}
              className="flex h-24 items-center justify-center rounded-xl border border-sf-navy/10 bg-white p-4"
            >
              <IndustryImage
                src={customer.image}
                alt={customer.imageAlt}
                fallbackLabel={customer.name}
                className="max-h-14 max-w-full object-contain"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-sf-navy text-white">
        <div className="container-page grid gap-8 py-14 md:py-20 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-sf-teal">
              Take the next step
            </p>
            <h2 className="mt-2 max-w-3xl font-display text-3xl font-semibold md:text-4xl">
              {industryAssessment.title}
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-white/80">
              {industryAssessment.body}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Button
              as="a"
              href={industryAssessment.href}
              target="_blank"
              rel="noreferrer"
              variant="green"
            >
              {industryAssessment.label}
            </Button>
            <Button as={Link} to="/customer-stories" variant="light">
              See customer stories
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
