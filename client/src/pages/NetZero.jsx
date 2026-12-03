import { Link } from 'react-router-dom';
import Button from '../components/ui/Button.jsx';
import IndustryImage from '../components/industries/IndustryImage.jsx';
import {
  netZeroCapabilities,
  netZeroHero,
  netZeroMetrics,
  netZeroProducts,
} from '../data/netZeroPage.js';

function ResourceCard({ item }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-sf-navy/10 bg-white shadow-sm">
      <IndustryImage
        src={item.image}
        alt={item.imageAlt}
        fallbackLabel={item.title}
        className="h-44 w-full object-cover"
      />
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl font-semibold text-sf-navy">{item.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-6 text-sf-text/80">{item.body}</p>
        <Link to={item.href} className="mt-5 text-sm font-semibold text-sf-blue-bright hover:underline">
          {item.label} <span aria-hidden="true">-&gt;</span>
        </Link>
      </div>
    </article>
  );
}

function ProductCard({ item }) {
  const internal = item.href.startsWith('/');
  const className = 'mt-5 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline';
  return (
    <article className="flex h-full flex-col rounded-2xl border border-sf-navy/10 bg-white p-6 shadow-sm">
      <h3 className="font-display text-xl font-semibold text-sf-navy">{item.title}</h3>
      <p className="mt-3 flex-1 text-sm leading-6 text-sf-text/80">{item.body}</p>
      {internal ? (
        <Link to={item.href} className={className}>{item.label} <span aria-hidden="true">-&gt;</span></Link>
      ) : (
        <a href={item.href} target="_blank" rel="noreferrer" className={className}>
          {item.label} <span aria-hidden="true">-&gt;</span>
        </a>
      )}
    </article>
  );
}

export default function NetZero() {
  return (
    <main>
      <section className="overflow-hidden bg-sf-wash">
        <div className="container-page grid items-center gap-8 py-12 md:py-16 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">{netZeroHero.eyebrow}</p>
            <h1 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-tight tracking-tight text-sf-navy md:text-5xl">
              {netZeroHero.title}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-sf-text/85">{netZeroHero.body}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button as="a" href={netZeroHero.primaryHref} target="_blank" rel="noreferrer" variant="primary">
                {netZeroHero.primaryLabel}
              </Button>
              <Button as={Link} to={netZeroHero.secondaryHref} variant="outline">
                {netZeroHero.secondaryLabel}
              </Button>
            </div>
          </div>
          <IndustryImage
            src={netZeroHero.image}
            alt={netZeroHero.imageAlt}
            fallbackLabel="Net Zero Cloud"
            className="h-64 w-full rounded-3xl object-cover md:h-80"
            loading="eager"
          />
        </div>
      </section>

      <section className="bg-sf-navy text-white">
        <div className="container-page py-14 md:py-20">
          <p className="text-sm font-semibold uppercase tracking-wide text-sf-teal">Customer impact</p>
          <h2 className="mt-2 max-w-3xl font-display text-3xl font-semibold md:text-4xl">
            Improve efficiency while managing environmental impact
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {netZeroMetrics.map((item) => (
              <article key={item.id} className="rounded-2xl border border-white/15 bg-white/5 p-6">
                <p className="font-display text-4xl font-semibold text-sf-teal md:text-5xl">{item.value}</p>
                <h3 className="mt-4 font-display text-xl font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/80">{item.body}</p>
              </article>
            ))}
          </div>
          <p className="mt-5 text-xs leading-5 text-white/70">
            Salesforce reports these metrics for the same Net Zero Cloud customer.
          </p>
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">Net Zero Cloud</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-sf-navy md:text-4xl">
              Move from ESG reporting to sustainability action
            </h2>
            <p className="mt-4 text-base leading-7 text-sf-text/80">
              Manage sustainability data, track emissions, and support reporting workflows with a connected platform.
            </p>
            <Link to="/contact" className="mt-5 inline-flex font-semibold text-sf-blue-bright hover:underline">
              Talk to Salesforce <span aria-hidden="true">-&gt;</span>
            </Link>
          </div>
          <IndustryImage
            src="https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/net_zero_product_marquee_2160x1215.webp?w=1024"
            alt="Net Zero Cloud emissions inventory dashboard"
            fallbackLabel="Net Zero Cloud product"
            className="h-64 w-full rounded-3xl object-cover md:h-80"
          />
        </div>
      </section>

      <section className="bg-sf-wash">
        <div className="container-page py-14 md:py-20">
          <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">Connected sustainability tools</p>
          <h2 className="mt-2 max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
            Bring data, analytics, collaboration, and AI together
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {netZeroCapabilities.map((item) => <ResourceCard key={item.id} item={item} />)}
          </div>
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">Explore the ecosystem</p>
        <h2 className="mt-2 max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
          Extend your sustainability strategy
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {netZeroProducts.map((item) => <ProductCard key={item.id} item={item} />)}
        </div>
      </section>

      <section className="bg-sf-navy text-white">
        <div className="container-page grid gap-7 py-14 md:py-20 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-sf-teal">Net Zero Cloud</p>
            <h2 className="mt-2 max-w-3xl font-display text-3xl font-semibold md:text-4xl">
              Bring sustainability information into the flow of work
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-white/85">
              Explore Net Zero Cloud or talk with Salesforce about your organization’s needs.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button as="a" href={netZeroHero.primaryHref} target="_blank" rel="noreferrer" variant="green">Watch demo</Button>
            <Button as={Link} to="/contact" variant="light">Contact us</Button>
          </div>
        </div>
      </section>
    </main>
  );
}
