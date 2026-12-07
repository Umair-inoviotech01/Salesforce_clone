import { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button.jsx';
import {
  salesCommunity,
  salesFaq,
  salesFormula,
  salesHero,
  salesInsights,
  salesNews,
  salesNextSteps,
  salesPaths,
  salesProof,
  salesSuite,
} from '../data/salesPage.js';

function ActionLink({ item, className = '' }) {
  const label = item.cta || item.label;
  if (item.external) {
    return (
      <a href={item.href} className={className} target="_blank" rel="noreferrer">
        {label}
      </a>
    );
  }
  return (
    <Link to={item.href} className={className}>
      {label}
    </Link>
  );
}

function SafeImage({ src, alt, className }) {
  const [ok, setOk] = useState(true);
  if (!ok) return null;
  return <img src={src} alt={alt} className={className} onError={() => setOk(false)} />;
}

export default function Sales() {
  const [formulaId, setFormulaId] = useState(
    () => salesFormula.find((item) => item.defaultOpen)?.id ?? salesFormula[0].id,
  );
  const [pathId, setPathId] = useState(salesPaths[0].id);
  const [openFaq, setOpenFaq] = useState(
    () => salesFaq.find((item) => item.defaultOpen)?.id ?? salesFaq[0].id,
  );
  const path = salesPaths.find((item) => item.id === pathId) ?? salesPaths[0];

  return (
    <div className="sales-page bg-white">
      <section
        className="bg-sf-wash bg-cover bg-center"
        style={{
          backgroundImage:
            'url(https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/10/test-marquee-background-sales.webp)',
        }}
      >
        <div className="container-page grid items-center gap-10 py-16 md:py-24 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">{salesHero.eyebrow}</p>
            <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-sf-navy md:text-5xl">
              {salesHero.title}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-sf-text/85 md:text-lg">{salesHero.body}</p>
            <p className="mt-4 text-sm font-semibold text-sf-navy">{salesHero.proof}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button as="a" href={salesHero.primary.href} target="_blank" rel="noreferrer" variant="primary">
                {salesHero.primary.label}
              </Button>
              <Button as="a" href={salesHero.secondary.href} target="_blank" rel="noreferrer" variant="outline">
                {salesHero.secondary.label}
              </Button>
            </div>
          </div>
          <SafeImage
            src={salesHero.image.src}
            alt={salesHero.image.alt}
            className="h-auto w-full rounded-2xl border border-sf-navy/10 bg-white shadow-sm"
          />
        </div>
      </section>

      <section id="formula" className="scroll-mt-24">
        <div className="container-page py-14 md:py-20">
          <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
            Your new formula for growth
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-sf-text/85">
            Sales Cloud answers the forecast question with truth that grounds the number in deal reality, context that
            helps sellers win, and action that hands the grind to agents.
          </p>
          <div className="mt-8 divide-y divide-sf-navy/10 rounded-2xl border border-sf-navy/10">
            {salesFormula.map((item) => {
              const open = formulaId === item.id;
              const panelId = `sales-formula-${item.id}`;
              return (
                <div key={item.id}>
                  <h3>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-lg font-semibold text-sf-navy"
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => setFormulaId(open ? '' : item.id)}
                    >
                      {item.title}
                      <span aria-hidden="true" className="text-sf-blue-bright">
                        {open ? '−' : '+'}
                      </span>
                    </button>
                  </h3>
                  {open && (
                    <p id={panelId} className="px-5 pb-5 text-sm leading-6 text-sf-text/85 md:text-base">
                      {item.body}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="paths" className="scroll-mt-24 bg-sf-navy text-white">
        <div className="container-page py-14 md:py-20">
          <p className="text-xs font-semibold uppercase tracking-wide text-sf-teal">The new revenue playbook</p>
          <h2 className="mt-2 max-w-3xl font-display text-3xl font-semibold md:text-4xl">
            Choose your path to revenue growth
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/85">
            From a data foundation to the revenue lifecycle, Sales Cloud helps every team move the number.
          </p>
          <div className="mt-8 grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
            <div role="tablist" aria-label="Paths to revenue growth" className="flex flex-col gap-2">
              {salesPaths.map((item) => {
                const selected = item.id === path.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    id={`path-tab-${item.id}`}
                    aria-selected={selected}
                    aria-controls={`path-panel-${item.id}`}
                    className={`rounded-xl px-4 py-3 text-left text-sm font-semibold ${
                      selected ? 'bg-white text-sf-navy' : 'bg-white/10 text-white hover:bg-white/15'
                    }`}
                    onClick={() => setPathId(item.id)}
                  >
                    {item.title}
                  </button>
                );
              })}
            </div>
            <div
              role="tabpanel"
              id={`path-panel-${path.id}`}
              aria-labelledby={`path-tab-${path.id}`}
              className="rounded-3xl bg-white p-6 text-sf-navy md:p-10"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-sf-blue-deep">{path.eyebrow}</p>
              <h3 className="mt-3 font-display text-2xl font-semibold md:text-3xl">{path.title}</h3>
              <p className="mt-4 max-w-2xl text-base leading-7 text-sf-text/85">{path.body}</p>
              <Link
                to={path.href}
                className="mt-6 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline"
              >
                Learn more
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
          See how sales teams of every size and every industry grow with Salesforce
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {salesProof.map((item) => (
            <article key={item.id} className="flex flex-col rounded-2xl border border-sf-navy/10 p-5">
              {item.image && (
                <SafeImage src={item.image.src} alt={item.image.alt} className="mb-4 h-8 w-auto" />
              )}
              <h3 className="font-display text-lg font-semibold text-sf-navy">{item.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-sf-text/80">{item.body}</p>
              <ActionLink item={item} className="mt-4 text-sm font-semibold text-sf-blue-bright hover:underline" />
            </article>
          ))}
        </div>
      </section>

      <section className="bg-sf-wash">
        <div className="container-page py-14 md:py-20">
          <h2 className="font-display text-3xl font-semibold text-sf-navy md:text-4xl">Discover what's new in Sales</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {salesNews.map((item) => (
              <Link
                key={item.id}
                to={item.href}
                className="rounded-2xl bg-white p-5 font-display text-lg font-semibold text-sf-navy shadow-sm hover:text-sf-blue-deep"
              >
                {item.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
          Accelerate revenue with Sales Cloud's integrated suite
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {salesSuite.map((item) => (
            <article key={item.id} className="rounded-2xl border border-sf-navy/10 p-5">
              <h3 className="font-display text-lg font-semibold text-sf-navy">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-sf-text/80">{item.body}</p>
              <Link to={item.href} className="mt-4 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline">
                Learn more
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-sf-navy text-white">
        <div className="container-page grid gap-8 py-14 md:py-20 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-semibold">{salesCommunity.title}</h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-white/85">{salesCommunity.body}</p>
            <a
              href={salesCommunity.href}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex text-sm font-semibold text-sf-teal hover:underline"
            >
              {salesCommunity.cta}
            </a>
          </div>
          <div className="rounded-3xl bg-white/10 p-6">
            <h3 className="font-display text-2xl font-semibold">{salesCommunity.trailTitle}</h3>
            <a
              href={salesCommunity.trailHref}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex text-sm font-semibold text-sf-teal hover:underline"
            >
              {salesCommunity.trailCta}
            </a>
          </div>
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
          Keep up with the latest sales trends, insights, and conversations
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {salesInsights.map((item) => (
            <article key={item.id} className="flex flex-col rounded-2xl bg-sf-wash p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-sf-blue-deep">{item.kind}</p>
              <h3 className="mt-2 flex-1 font-display text-lg font-semibold text-sf-navy">{item.title}</h3>
              <ActionLink item={item} className="mt-4 text-sm font-semibold text-sf-blue-bright hover:underline" />
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-sf-navy/10 bg-sf-wash">
        <div className="container-page py-14 md:py-20">
          <h2 className="font-display text-3xl font-semibold text-sf-navy md:text-4xl">Take the next step with us</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {salesNextSteps.map((item) => (
              <article key={item.id} className="rounded-2xl bg-white p-5 shadow-sm">
                <h3 className="font-display text-xl font-semibold text-sf-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-sf-text/80">{item.body}</p>
                <ActionLink item={item} className="mt-4 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24">
        <div className="container-page py-14 md:py-20">
          <h2 className="font-display text-3xl font-semibold text-sf-navy md:text-4xl">Sales Cloud FAQs</h2>
          <div className="mt-8 divide-y divide-sf-navy/10 rounded-2xl border border-sf-navy/10">
            {salesFaq.map((item) => {
              const open = openFaq === item.id;
              const panelId = `sales-faq-${item.id}`;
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
                    <p id={panelId} className="px-5 pb-5 text-sm leading-6 text-sf-text/85 md:text-base">
                      {item.answer}
                    </p>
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
