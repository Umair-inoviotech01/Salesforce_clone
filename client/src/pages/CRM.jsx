import { Link } from 'react-router-dom';
import Button from '../components/ui/Button.jsx';
import IndustryImage from '../components/industries/IndustryImage.jsx';
import {
  crmBenefits,
  crmBusinessSizes,
  crmHero,
  crmProducts,
  crmStories,
} from '../data/crmPage.js';

function CRMCard({ item }) {
  const imageCard = Boolean(item.image);
  const internal = item.href.startsWith('/');
  const storyLinkClass = 'mt-5 text-sm font-semibold text-sf-blue-bright hover:underline';
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-sf-navy/10 bg-white shadow-sm">
      {imageCard ? (
        <IndustryImage
          src={item.image}
          alt={item.imageAlt}
          fallbackLabel={item.title}
          className="h-40 w-full object-contain p-8"
        />
      ) : null}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl font-semibold text-sf-navy">{item.title}</h3>
        {item.body ? <p className="mt-3 flex-1 text-sm leading-6 text-sf-text/80">{item.body}</p> : null}
        {internal ? (
          <Link to={item.href} className={storyLinkClass}>
            {item.label ?? 'Read customer story'} <span aria-hidden="true">-&gt;</span>
          </Link>
        ) : (
          <a href={item.href} target="_blank" rel="noreferrer" className={storyLinkClass}>
            {item.label ?? 'Read customer story'} <span aria-hidden="true">-&gt;</span>
          </a>
        )}
      </div>
    </article>
  );
}

export default function CRM() {
  return (
    <main>
      <section className="overflow-hidden bg-sf-wash">
        <div className="container-page grid items-center gap-8 py-12 md:py-16 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">{crmHero.eyebrow}</p>
            <h1 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-tight tracking-tight text-sf-navy md:text-5xl">
              {crmHero.title}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-sf-text/85">{crmHero.body}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button as="a" href={crmHero.primaryHref} variant="primary">Explore CRM products</Button>
              <Button as="a" href={crmHero.secondaryHref} target="_blank" rel="noreferrer" variant="outline">
                {crmHero.secondaryLabel}
              </Button>
            </div>
          </div>
          <IndustryImage
            src={crmHero.image}
            alt={crmHero.imageAlt}
            fallbackLabel="Salesforce CRM"
            className="h-64 w-full rounded-3xl object-cover md:h-80"
            loading="eager"
          />
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">Connected customer relationships</p>
        <h2 className="mt-2 max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
          CRM that brings teams, data, and work together
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-7 text-sf-text/80">
          Give teams and AI agents a shared foundation for customer interactions, workflows, and decisions.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {crmBenefits.map((item) => <CRMCard key={item.id} item={item} />)}
        </div>
      </section>

      <section id="crm-products" className="scroll-mt-24 bg-sf-wash">
        <div className="container-page py-14 md:py-20">
          <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">One connected platform</p>
          <h2 className="mt-2 max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
            Explore the products that strengthen customer relationships
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {crmProducts.map((item) => <CRMCard key={item.id} item={item} />)}
          </div>
          <Link to="/products" className="mt-7 inline-flex font-semibold text-sf-blue-bright hover:underline">
            View all products <span aria-hidden="true">-&gt;</span>
          </Link>
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">For every stage of growth</p>
        <h2 className="mt-2 max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
          Find a CRM that fits your business
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {crmBusinessSizes.map((item) => <CRMCard key={item.id} item={item} />)}
        </div>
      </section>

      <section className="bg-sf-wash">
        <div className="container-page py-14 md:py-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">Customer stories</p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-sf-navy md:text-4xl">
                See how customers use CRM
              </h2>
            </div>
            <Link to="/customer-stories" className="font-semibold text-sf-blue-bright hover:underline">
              Browse customer stories <span aria-hidden="true">-&gt;</span>
            </Link>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {crmStories.map((item) => <CRMCard key={item.id} item={item} />)}
          </div>
        </div>
      </section>

      <section className="bg-sf-navy text-white">
        <div className="container-page grid gap-7 py-14 md:py-20 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-sf-teal">Salesforce CRM</p>
            <h2 className="mt-2 max-w-3xl font-display text-3xl font-semibold md:text-4xl">
              Bring your customer relationships into focus
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-white/85">
              Explore the Salesforce platform, or connect with our team to discuss your goals.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button as={Link} to="/products" variant="green">Explore products</Button>
            <Button as={Link} to="/contact" variant="light">Talk to Salesforce</Button>
          </div>
        </div>
      </section>
    </main>
  );
}
