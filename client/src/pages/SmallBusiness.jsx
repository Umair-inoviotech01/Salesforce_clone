import { Link } from 'react-router-dom';
import Button from '../components/ui/Button.jsx';
import IndustryImage from '../components/industries/IndustryImage.jsx';
import {
  smallBusinessBenefits,
  smallBusinessHero,
  smallBusinessStories,
  smallBusinessSuites,
} from '../data/smallBusinessPage.js';

function PageLink({ href, children, className }) {
  if (href.startsWith('/')) {
    return <Link to={href} className={className}>{children}</Link>;
  }
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {children}
    </a>
  );
}

function ContentCard({ item, image = false }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-sf-navy/10 bg-white shadow-sm">
      {image ? (
        <IndustryImage
          src={item.image}
          alt={item.imageAlt}
          fallbackLabel={item.title}
          className="h-48 w-full object-cover"
        />
      ) : null}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl font-semibold text-sf-navy">{item.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-6 text-sf-text/80">{item.body}</p>
        <PageLink href={item.href} className="mt-5 text-sm font-semibold text-sf-blue-bright hover:underline">
          {item.label ?? 'Read the customer story'} <span aria-hidden="true">-&gt;</span>
        </PageLink>
      </div>
    </article>
  );
}

export default function SmallBusiness() {
  return (
    <main>
      <section className="overflow-hidden bg-sf-wash">
        <div className="container-page grid items-center gap-8 py-12 md:py-16 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">{smallBusinessHero.eyebrow}</p>
            <h1 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-tight tracking-tight text-sf-navy md:text-5xl">
              {smallBusinessHero.title}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-sf-text/85">{smallBusinessHero.body}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button as="a" href={smallBusinessHero.primaryHref} target="_blank" rel="noreferrer" variant="green">
                {smallBusinessHero.primaryLabel}
              </Button>
              <Button as={Link} to={smallBusinessHero.secondaryHref} variant="outline">
                {smallBusinessHero.secondaryLabel}
              </Button>
            </div>
          </div>
          <IndustryImage
            src={smallBusinessHero.image}
            alt={smallBusinessHero.imageAlt}
            fallbackLabel="Salesforce for Small Business"
            className="h-64 w-full rounded-3xl object-cover md:h-80"
            loading="eager"
          />
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">More capacity for a lean team</p>
        <h2 className="mt-2 max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
          Agents and customer context, ready to work for you
        </h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {smallBusinessBenefits.map((item) => <ContentCard key={item.id} item={item} />)}
        </div>
      </section>

      <section id="small-business-suites" className="scroll-mt-24 bg-sf-wash">
        <div className="container-page py-14 md:py-20">
          <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">Small Business products</p>
          <h2 className="mt-2 max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
            Made for where your business is today, with room for what’s next
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-sf-text/80">
            Explore Salesforce suites and tailored options for different team needs.
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {smallBusinessSuites.map((item) => <ContentCard key={item.id} item={item} image />)}
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button as="a" href={smallBusinessHero.primaryHref} target="_blank" rel="noreferrer" variant="green">
              Start for free
            </Button>
            <Button as={Link} to="/pricing" variant="outline">See pricing</Button>
          </div>
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">Customer stories</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-sf-navy md:text-4xl">
              Small businesses making big ambitions real
            </h2>
          </div>
          <Link to="/customer-stories" className="font-semibold text-sf-blue-bright hover:underline">
            See all customer stories <span aria-hidden="true">-&gt;</span>
          </Link>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {smallBusinessStories.map((item) => <ContentCard key={item.id} item={item} image />)}
        </div>
      </section>

      <section className="bg-sf-navy text-white">
        <div className="container-page grid gap-7 py-14 md:py-20 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-sf-teal">Get started</p>
            <h2 className="mt-2 max-w-3xl font-display text-3xl font-semibold md:text-4xl">
              Put connected customer work to use in your business
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-white/85">
              Explore Salesforce for Small Business or talk with a team member about your needs.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button as="a" href={smallBusinessHero.primaryHref} target="_blank" rel="noreferrer" variant="green">
              Start for free
            </Button>
            <Button as={Link} to="/contact" variant="light">Contact us</Button>
          </div>
        </div>
      </section>
    </main>
  );
}
