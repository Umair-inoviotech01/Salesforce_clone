import { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button.jsx';
import {
  productAudiences,
  productGroups,
  productHighlights,
  productsFaq,
  productsHero,
} from '../data/productsPage.js';

function ProductCard({ product }) {
  return (
    <Link
      to={product.href ?? `/preview/products/${product.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-sf-navy/10 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-sf-blue-bright/40 hover:shadow-md"
    >
      <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sf-wash font-display text-sm font-semibold text-sf-navy">
        {product.name.slice(0, 1)}
      </span>
      <h3 className="font-display text-lg font-semibold text-sf-navy group-hover:text-sf-blue-deep">
        {product.name}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-sf-text/80">{product.description}</p>
      <span className="mt-4 text-sm font-semibold text-sf-blue-bright">Learn more</span>
    </Link>
  );
}

export default function Products() {
  const [audienceId, setAudienceId] = useState(productAudiences[0].id);
  const [openFaq, setOpenFaq] = useState(
    () => productsFaq.find((item) => item.defaultOpen)?.id ?? productsFaq[0].id,
  );
  const audience = productAudiences.find((item) => item.id === audienceId) ?? productAudiences[0];

  return (
    <div className="bg-white">
      <section className="bg-sf-wash">
        <div className="container-page py-16 md:py-24">
          <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">
            {productsHero.eyebrow}
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight text-sf-navy md:text-6xl">
            {productsHero.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-sf-text/85">{productsHero.body}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button as={Link} to={productsHero.tourHref} variant="primary">
              {productsHero.tourLabel}
            </Button>
            <Button as="a" href={productsHero.jumpHref} variant="outline">
              {productsHero.jumpLabel}
            </Button>
          </div>
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
          Salesforce delivers value fast for companies of all sizes
        </h2>
        <div role="tablist" aria-label="Company size" className="mt-8 flex flex-wrap gap-2">
          {productAudiences.map((item) => {
            const selected = item.id === audience.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`audience-tab-${item.id}`}
                aria-selected={selected}
                aria-controls={`audience-panel-${item.id}`}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  selected
                    ? 'bg-sf-navy text-white'
                    : 'bg-sf-wash text-sf-navy hover:bg-sf-navy/10'
                }`}
                onClick={() => setAudienceId(item.id)}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <div
          role="tabpanel"
          id={`audience-panel-${audience.id}`}
          aria-labelledby={`audience-tab-${audience.id}`}
          className="mt-6 rounded-3xl bg-sf-navy px-6 py-8 text-white md:px-10 md:py-12"
        >
          <h3 className="max-w-2xl font-display text-2xl font-semibold md:text-3xl">{audience.title}</h3>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/85">{audience.body}</p>
          <Link
            to={audience.href}
            className="mt-6 inline-flex text-sm font-semibold text-sf-teal hover:underline"
          >
            {audience.cta}
          </Link>
        </div>
      </section>

      <section className="bg-sf-wash">
        <div className="container-page grid gap-4 py-14 md:grid-cols-2 md:py-20 xl:grid-cols-4">
          {productHighlights.map((item) => (
            <article key={item.id} className="flex flex-col rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="font-display text-xl font-semibold text-sf-navy">{item.title}</h2>
              <p className="mt-3 flex-1 text-sm leading-6 text-sf-text/80">{item.body}</p>
              <Link to={item.href} className="mt-5 text-sm font-semibold text-sf-blue-bright hover:underline">
                Learn more
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section id="all-products" className="scroll-mt-24">
        <div className="container-page py-14 md:py-20">
          <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
            All Salesforce products. One deeply unified platform.
          </h2>
          <nav aria-label="Product categories" className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
            {productGroups.map((group) => (
              <a key={group.id} href={`#product-group-${group.id}`} className="text-sm font-semibold text-sf-blue-deep hover:underline">
                {group.title}
              </a>
            ))}
          </nav>

          <div className="mt-12 space-y-14">
            {productGroups.map((group) => (
              <div key={group.id} id={`product-group-${group.id}`} className="scroll-mt-24">
                <h3 className="font-display text-2xl font-semibold text-sf-navy">{group.title}</h3>
                <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {group.products.map((product) => (
                    <ProductCard key={product.slug} product={product} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-sf-navy/10 bg-sf-wash">
        <div className="container-page py-14 md:py-20">
          <h2 className="font-display text-3xl font-semibold text-sf-navy md:text-4xl">
            Frequently asked questions
          </h2>
          <div className="mt-8 divide-y divide-sf-navy/10 rounded-2xl border border-sf-navy/10 bg-white">
            {productsFaq.map((item) => {
              const open = openFaq === item.id;
              const panelId = `products-faq-${item.id}`;
              return (
                <div key={item.id}>
                  <h3>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-semibold text-sf-navy md:text-lg"
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => setOpenFaq(open ? '' : item.id)}
                    >
                      {item.question}
                      <span aria-hidden="true" className="text-sf-blue-bright">
                        {open ? '−' : '+'}
                      </span>
                    </button>
                  </h3>
                  {open && (
                    <div id={panelId} className="px-5 pb-5 text-sm leading-6 text-sf-text/85 md:text-base">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
