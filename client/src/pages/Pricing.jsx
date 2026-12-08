import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button.jsx';
import { api } from '../lib/api.js';
import {
  industryPricing,
  pricingFaq,
  pricingHero,
  pricingNextSteps,
  pricingTools,
  rolePricing,
} from '../data/pricingPage.js';

function SafeImage({ src, alt, className }) {
  const [loaded, setLoaded] = useState(true);
  if (!loaded) return null;
  return <img src={src} alt={alt} className={className} onError={() => setLoaded(false)} />;
}

function DestinationLink({ href, className, children }) {
  if (href.startsWith('/')) {
    return (
      <Link to={href} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {children}
    </a>
  );
}

function PricingCard({ item }) {
  const contactHref = '/contact';

  return (
    <article className="flex h-full flex-col rounded-2xl border border-sf-navy/10 bg-white p-5 shadow-sm">
      <h3 className="font-display text-xl font-semibold text-sf-navy">{item.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-sf-text/80">{item.body}</p>
      {item.overviewHref ? (
        <Link
          to={item.overviewHref}
          className="mt-5 text-sm font-semibold text-sf-blue-bright hover:underline"
        >
          View product overview
        </Link>
      ) : null}
      {item.contactSales ? (
        <Link
          to={contactHref}
          className="mt-5 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline"
        >
          Contact Sales
        </Link>
      ) : (
        <DestinationLink
          href={item.pricingHref}
          className="mt-3 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline"
        >
          {item.pricingLabel ?? `See all ${item.title} pricing`}
        </DestinationLink>
      )}
    </article>
  );
}

export default function Pricing() {
  const [rolePlans, setRolePlans] = useState(rolePricing);
  const [industryPlans, setIndustryPlans] = useState(industryPricing);
  const [faqs, setFaqs] = useState(pricingFaq);
  const [openFaq, setOpenFaq] = useState(pricingFaq[0].id);

  useEffect(() => {
    let active = true;
    api
      .get('/api/pricing')
      .then((res) => {
        if (!active || !res?.data) return;
        const normalizePlan = (p) => {
          const slug = p.slug || p.id || p._id;
          return {
            ...p,
            id: slug,
            pricingHref: p.contactSales ? undefined : `/pricing/plans/${slug}`,
          };
        };
        if (Array.isArray(res.data.rolePricing) && res.data.rolePricing.length > 0) {
          setRolePlans(res.data.rolePricing.map(normalizePlan));
        }
        if (Array.isArray(res.data.industryPricing) && res.data.industryPricing.length > 0) {
          setIndustryPlans(res.data.industryPricing.map(normalizePlan));
        }
      })
      .catch(() => {});

    api
      .get('/api/faqs?page=pricing')
      .then((res) => {
        if (active && Array.isArray(res?.data?.items) && res.data.items.length > 0) {
          const mapped = res.data.items.map((item) => ({ ...item, id: item.slug || item._id }));
          setFaqs(mapped);
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="bg-white">
      <section className="bg-sf-wash">
        <div className="container-page grid items-center gap-8 py-14 md:py-20 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">
              {pricingHero.eyebrow}
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-sf-navy md:text-6xl">
              {pricingHero.title}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-sf-text/85">{pricingHero.body}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button as="a" href="#products-by-role">
                Explore pricing
              </Button>
              <Button as={Link} to="/contact" variant="outline">
                Talk to an expert
              </Button>
            </div>
          </div>
          <SafeImage
            src={pricingHero.image.src}
            alt={pricingHero.image.alt}
            className="h-auto w-full rounded-3xl shadow-sm"
          />
        </div>
      </section>

      <section className="container-page py-12 md:py-16">
        <div className="grid items-center gap-6 rounded-3xl bg-sf-navy p-6 text-white md:p-10 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-sf-teal">Salesforce Max Edition</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-white md:text-4xl">
              {pricingHero.editionTitle}
            </h2>
            <p className="mt-3 max-w-3xl text-base leading-7 text-white/85">{pricingHero.editionBody}</p>
          </div>
          <Button
            as={Link}
            to={pricingHero.editionHref}
            variant="light"
            className="w-full sm:w-auto"
          >
            {pricingHero.editionLabel}
          </Button>
        </div>
      </section>

      <section id="products-by-role" className="scroll-mt-24 bg-sf-wash">
        <div className="container-page py-14 md:py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">
              Salesforce products
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-sf-navy md:text-4xl">
              Explore products by role.
            </h2>
            <p className="mt-4 text-base leading-7 text-sf-text/80">
              The overview does not publish one price for every configuration. Compare current plans on the
              official product pricing pages.
            </p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {rolePlans.map((item) => (
              <PricingCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section id="products-by-industry" className="scroll-mt-24">
        <div className="container-page py-14 md:py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">
              Industry solutions
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-sf-navy md:text-4xl">
              Explore products by industry.
            </h2>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {industryPlans.map((item) => (
              <PricingCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sf-wash">
        <div className="container-page py-14 md:py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">
              Usage and cost tools
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-sf-navy md:text-4xl">
              Estimate and monitor your costs.
            </h2>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {pricingTools.map((item) => (
              <article
                key={item.id}
                className="overflow-hidden rounded-2xl bg-white shadow-sm"
              >
                <div className="flex flex-col p-6">
                  <h3 className="font-display text-xl font-semibold text-sf-navy">{item.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-sf-text/80">{item.body}</p>
                  <DestinationLink
                    href={item.href}
                    className="mt-5 text-sm font-semibold text-sf-blue-bright hover:underline"
                  >
                    {item.label}
                  </DestinationLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing-faq" className="scroll-mt-24">
        <div className="container-page py-14 md:py-20">
          <h2 className="font-display text-3xl font-semibold text-sf-navy md:text-4xl">
            Frequently asked questions
          </h2>
          <div className="mt-8 divide-y divide-sf-navy/10 rounded-2xl border border-sf-navy/10 bg-white">
            {faqs.map((item) => {
              const isOpen = openFaq === item.id;
              const answerId = `pricing-faq-${item.id}`;

              return (
                <div key={item.id}>
                  <h3>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-semibold text-sf-navy md:text-lg"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => setOpenFaq(isOpen ? '' : item.id)}
                    >
                      {item.question}
                      <span aria-hidden="true" className="text-sf-blue-bright">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                  </h3>
                  {isOpen ? (
                    <div id={answerId} className="px-5 pb-5 text-sm leading-6 text-sf-text/85 md:text-base">
                      <p>{item.answer}</p>
                      {item.href ? (
                        <DestinationLink
                          href={item.href}
                          className="mt-3 inline-flex font-semibold text-sf-blue-bright hover:underline"
                        >
                          {item.linkLabel}
                        </DestinationLink>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-sf-navy/10 bg-sf-wash">
        <div className="container-page py-14 md:py-20">
          <h2 className="font-display text-3xl font-semibold text-sf-navy md:text-4xl">Next steps</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {pricingNextSteps.map((item) => (
              <article key={item.id} className="flex flex-col rounded-2xl bg-white p-6 shadow-sm">
                <h3 className="font-display text-xl font-semibold text-sf-navy">{item.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-sf-text/80">{item.body}</p>
                {item.href.startsWith('/') ? (
                  <Link to={item.href} className="mt-5 text-sm font-semibold text-sf-blue-bright hover:underline">
                    {item.label}
                  </Link>
                ) : (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 text-sm font-semibold text-sf-blue-bright hover:underline"
                  >
                    {item.label}
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
