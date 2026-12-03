import { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button.jsx';
import {
  serviceFaqGroups,
  serviceFin,
  serviceGroups,
  serviceHero,
  serviceIndustries,
  serviceLogos,
  serviceNews,
  serviceNextSteps,
  serviceRoles,
  serviceStories,
} from '../data/servicePage.js';

function ActionLink({ item, className = '' }) {
  const label = item.cta || item.label || item.title;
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

export default function Service() {
  const [faqGroupId, setFaqGroupId] = useState(serviceFaqGroups[0].id);
  const [openFaq, setOpenFaq] = useState(() => {
    const first = serviceFaqGroups[0];
    return first.items.find((item) => item.defaultOpen)?.id ?? first.items[0].id;
  });
  const faqGroup = serviceFaqGroups.find((group) => group.id === faqGroupId) ?? serviceFaqGroups[0];

  function selectFaqGroup(id) {
    const group = serviceFaqGroups.find((item) => item.id === id) ?? serviceFaqGroups[0];
    setFaqGroupId(group.id);
    setOpenFaq(group.items.find((item) => item.defaultOpen)?.id ?? group.items[0].id);
  }

  return (
    <div className="bg-white">
      <section className="bg-sf-wash">
        <div className="container-page grid items-center gap-10 py-16 md:py-24 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">{serviceHero.eyebrow}</p>
            <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-sf-navy md:text-5xl">
              {serviceHero.title}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-sf-text/85 md:text-lg">{serviceHero.body}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button as="a" href={serviceHero.primary.href} target="_blank" rel="noreferrer" variant="primary">
                {serviceHero.primary.label}
              </Button>
              <Button as="a" href={serviceHero.secondary.href} target="_blank" rel="noreferrer" variant="outline">
                {serviceHero.secondary.label}
              </Button>
            </div>
          </div>
          <SafeImage
            src={serviceHero.image.src}
            alt={serviceHero.image.alt}
            className="h-auto w-full rounded-2xl border border-sf-navy/10 bg-white shadow-sm"
          />
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
          See how service teams of every size and industry grow with Salesforce
        </h2>
        <ul className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          {serviceLogos.map((logo) => (
            <li key={logo.name}>
              <SafeImage src={logo.src} alt={`${logo.name} logo`} className="h-8 w-auto" />
            </li>
          ))}
        </ul>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {serviceStories.map((story) => (
            <article key={story.id} className="flex flex-col rounded-2xl border border-sf-navy/10 p-5">
              <h3 className="font-display text-lg font-semibold text-sf-navy">{story.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-sf-text/80">{story.body}</p>
              <ActionLink item={story} className="mt-4 text-sm font-semibold text-sf-blue-bright hover:underline" />
            </article>
          ))}
        </div>
      </section>

      <section className="bg-sf-navy text-white">
        <div className="container-page py-14 md:py-20">
          <h2 className="max-w-3xl font-display text-3xl font-semibold md:text-4xl">{serviceFin.title}</h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/85">{serviceFin.body}</p>
          <ActionLink item={serviceFin} className="mt-6 inline-flex text-sm font-semibold text-sf-teal hover:underline" />
          <h3 className="mt-12 font-display text-2xl font-semibold">AI agents built for every role</h3>
          <p className="mt-2 text-sm text-white/75">Delivered on the #1 platform for agentic service.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {serviceRoles.map((role) => (
              <article key={role.id} className="rounded-2xl bg-white/10 p-5">
                <h4 className="font-display text-lg font-semibold">{role.title}</h4>
                <p className="mt-2 text-sm leading-6 text-white/80">{role.body}</p>
                <Link
                  to={`/preview/products/service/${role.id}`}
                  className="mt-4 inline-flex text-sm font-semibold text-sf-teal hover:underline"
                >
                  Learn more
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sf-wash">
        <div className="container-page py-14 md:py-20">
          <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
            Service Cloud powers every industry
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-sf-text/85">
            Industry workflows, data, and actions help service agents stay relevant for each kind of business.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {serviceIndustries.map((item) => (
              <article key={item.id} className="rounded-2xl bg-white p-5 shadow-sm">
                <h3 className="font-display text-lg font-semibold text-sf-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-sf-text/80">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page space-y-14 py-14 md:py-20">
        <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
          Turn every service interaction into an agentic experience
        </h2>
        {serviceGroups.map((group) => (
          <div key={group.id}>
            <h3 className="font-display text-2xl font-semibold text-sf-navy">{group.title}</h3>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {group.items.map((item) => (
                <article key={item.name} className="rounded-2xl border border-sf-navy/10 p-5">
                  <h4 className="font-display text-lg font-semibold text-sf-navy">{item.name}</h4>
                  <p className="mt-2 text-sm leading-6 text-sf-text/80">{item.body}</p>
                  <Link
                    to={`/preview/products/service/${group.id}`}
                    className="mt-4 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline"
                  >
                    Learn more
                  </Link>
                </article>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="bg-sf-wash">
        <div className="container-page py-14 md:py-20">
          <h2 className="font-display text-3xl font-semibold text-sf-navy md:text-4xl">See what's new in Service</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {serviceNews.map((item) => (
              <ActionLink
                key={item.id}
                item={item}
                className="rounded-2xl bg-white p-5 font-display text-lg font-semibold text-sf-navy shadow-sm hover:text-sf-blue-deep"
              />
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
          Ready to take the next step with the service solution built on the world’s #1 CRM?
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {serviceNextSteps.map((item) => (
            <article key={item.id} className="rounded-2xl border border-sf-navy/10 p-5">
              <h3 className="font-display text-xl font-semibold text-sf-navy">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-sf-text/80">{item.body}</p>
              <ActionLink item={item} className="mt-4 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline" />
            </article>
          ))}
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 border-t border-sf-navy/10 bg-sf-wash">
        <div className="container-page py-14 md:py-20">
          <h2 className="font-display text-3xl font-semibold text-sf-navy md:text-4xl">
            Salesforce Customer Service Software FAQ
          </h2>
          <div role="tablist" aria-label="FAQ topics" className="mt-8 flex flex-wrap gap-2">
            {serviceFaqGroups.map((group) => {
              const selected = group.id === faqGroup.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={`rounded-full px-4 py-2 text-sm font-semibold ${
                    selected ? 'bg-sf-navy text-white' : 'bg-white text-sf-navy hover:bg-white/70'
                  }`}
                  onClick={() => selectFaqGroup(group.id)}
                >
                  {group.label}
                </button>
              );
            })}
          </div>
          <div className="mt-4 divide-y divide-sf-navy/10 rounded-2xl border border-sf-navy/10 bg-white">
            {faqGroup.items.map((item) => {
              const open = openFaq === item.id;
              const panelId = `service-faq-${item.id}`;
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
