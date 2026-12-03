import { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button.jsx';
import {
  fieldCases,
  fieldCommunity,
  fieldCurrencies,
  fieldFaq,
  fieldGroups,
  fieldHelp,
  fieldHelpDemo,
  fieldHero,
  fieldIntro,
  fieldLearning,
  fieldLogos,
  fieldNextSteps,
  fieldPartners,
  fieldPlans,
  fieldPricingLink,
  fieldRelated,
  fieldReport,
  fieldResources,
  fieldStats,
  fieldStories,
} from '../data/fieldServicePage.js';

function ActionLink({ item, className = '' }) {
  const label = item.label || item.title;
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
  if (!src || !ok) return null;
  return <img src={src} alt={alt} className={className} onError={() => setOk(false)} />;
}

function FeatureBand({ group, selectedId, onSelect }) {
  const selected = group.items.find((item) => item.id === selectedId) ?? group.items[0];
  return (
    <section className="border-t border-sf-navy/10">
      <div className="container-page grid items-start gap-8 py-14 md:py-20 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-semibold text-sf-navy md:text-4xl">{group.title}</h2>
          {group.links && (
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {group.links.map((link) => (
                <ActionLink
                  key={link.href}
                  item={link}
                  className="text-sm font-semibold text-sf-blue-bright hover:underline"
                />
              ))}
            </div>
          )}
          <div className="mt-6 divide-y divide-sf-navy/10 rounded-2xl border border-sf-navy/10">
            {group.items.map((item) => {
              const open = item.id === selected.id;
              const panelId = `field-${group.id}-${item.id}`;
              return (
                <div key={item.id}>
                  <h3>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-semibold text-sf-navy"
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => onSelect(group.id, item.id)}
                    >
                      {item.name}
                      <span aria-hidden="true" className="text-sf-blue-bright">
                        {open ? '−' : '+'}
                      </span>
                    </button>
                  </h3>
                  {open && (
                    <p id={panelId} className="px-5 pb-5 text-sm leading-6 text-sf-text/85">
                      {item.body}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        <SafeImage
          src={selected.image?.src}
          alt={selected.image?.alt || ''}
          className="h-auto w-full rounded-2xl border border-sf-navy/10 bg-white"
        />
      </div>
    </section>
  );
}

export default function FieldService() {
  const [helpId, setHelpId] = useState(fieldHelp[0].id);
  const [selected, setSelected] = useState(() =>
    Object.fromEntries(fieldGroups.map((group) => [group.id, group.items[0].id])),
  );
  const [storyIndex, setStoryIndex] = useState(0);
  const [currency, setCurrency] = useState('USD');
  const [openFaq, setOpenFaq] = useState(fieldFaq[0].id);
  const help = fieldHelp.find((item) => item.id === helpId) ?? fieldHelp[0];
  const story = fieldStories[storyIndex];

  function showStory(next) {
    setStoryIndex((current) => (current + next + fieldStories.length) % fieldStories.length);
  }

  return (
    <div className="bg-white">
      <section className="bg-sf-wash">
        <div className="container-page max-w-4xl py-16 md:py-24">
          <div className="flex items-center gap-3">
            <SafeImage src={fieldHero.icon.src} alt={fieldHero.icon.alt} className="h-10 w-10" />
            <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">{fieldHero.eyebrow}</p>
          </div>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-sf-navy md:text-6xl">
            {fieldHero.title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-sf-text/85 md:text-lg">{fieldHero.body}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button as="a" href={fieldHero.primary.href} target="_blank" rel="noreferrer" variant="primary">
              {fieldHero.primary.label}
            </Button>
            <Button as="a" href={fieldHero.secondary.href} target="_blank" rel="noreferrer" variant="outline">
              {fieldHero.secondary.label}
            </Button>
          </div>
        </div>
      </section>

      <section className="container-page py-14 md:py-16">
        <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
          Companies of every size and industry scale their field operations with Salesforce.
        </h2>
        <ul className="mt-8 grid grid-cols-2 items-center gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {fieldLogos.map((logo) => (
            <li key={logo.name} className="flex justify-center rounded-xl border border-sf-navy/10 bg-white p-4">
              <SafeImage src={logo.src} alt={`${logo.name} logo`} className="h-10 w-auto max-w-full" />
            </li>
          ))}
        </ul>
        <ActionLink item={fieldReport} className="mt-6 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline" />
      </section>

      <section className="bg-sf-navy text-white">
        <div className="container-page py-14 md:py-20">
          <h2 className="max-w-3xl font-display text-3xl font-semibold md:text-4xl">{fieldIntro.title}</h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-white/85">{fieldIntro.body}</p>
          <h2 className="mt-12 max-w-3xl font-display text-3xl font-semibold md:text-4xl">
            Here's what sets Field Service and Operations apart.
          </h2>
          <dl className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {fieldStats.map((stat) => (
              <div key={stat.id} className="rounded-2xl bg-white/10 p-5">
                <dt className="font-display text-4xl font-semibold text-sf-teal">{stat.value}</dt>
                <dd className="mt-2 text-sm leading-6 text-white/85">{stat.label}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-xs text-white/60">Source: Salesforce Customer Success Metrics 2026</p>
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
          How can Field Service and Operations help your business?
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4" role="tablist" aria-label="Ways Field Service helps">
          {fieldHelp.map((item) => {
            const open = item.id === help.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={open}
                className={`rounded-2xl border p-5 text-left ${
                  open ? 'border-sf-navy bg-sf-wash' : 'border-sf-navy/10 bg-white'
                }`}
                onClick={() => setHelpId(item.id)}
              >
                <h3 className="font-display text-lg font-semibold text-sf-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-sf-text/80">{item.body}</p>
              </button>
            );
          })}
        </div>
        <div className="mt-6 grid items-center gap-6 lg:grid-cols-2">
          <SafeImage src={help.image.src} alt={help.image.alt} className="h-auto w-full rounded-2xl border border-sf-navy/10" />
          <div>
            <h3 className="font-display text-2xl font-semibold text-sf-navy">{help.title}</h3>
            <p className="mt-3 text-base leading-7 text-sf-text/85">{help.body}</p>
            <a
              href={fieldHelpDemo.href}
              className="mt-4 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline"
              target="_blank"
              rel="noreferrer"
            >
              {fieldHelpDemo.label}
            </a>
          </div>
        </div>
      </section>

      {fieldGroups.map((group) => (
        <FeatureBand
          key={group.id}
          group={group}
          selectedId={selected[group.id]}
          onSelect={(groupId, itemId) => setSelected((current) => ({ ...current, [groupId]: itemId }))}
        />
      ))}

      <section className="bg-sf-wash" aria-roledescription="carousel" aria-label="Customer stories">
        <div className="container-page py-14 md:py-20">
          <h2 className="max-w-4xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
            See how companies become an Agentic Enterprise with the most complete field service and operations platform.
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-sf-text/85">
            Unleash human expertise and create capacity in every corner of your operations.
          </p>
          <a
            href="https://www.salesforce.com/form/service-cloud/agentforce-for-field-service-demo/"
            className="mt-3 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline"
            target="_blank"
            rel="noreferrer"
          >
            Meet Agentforce for Field Service and Operations
          </a>
          <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Customer quotes">
            {fieldStories.map((item, index) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={index === storyIndex}
                className={`rounded-full px-4 py-2 text-sm font-semibold ${
                  index === storyIndex ? 'bg-sf-navy text-white' : 'border border-sf-navy/15 text-sf-navy'
                }`}
                onClick={() => setStoryIndex(index)}
              >
                {item.company}
              </button>
            ))}
          </div>
          <article className="mt-6 grid items-center gap-6 rounded-2xl bg-white p-6 md:grid-cols-[auto_1fr]">
            <SafeImage src={story.image.src} alt={story.image.alt} className="h-auto w-36 max-w-full rounded-xl" />
            <div>
              <blockquote>
                <p className="font-display text-xl font-semibold text-sf-navy">“{story.quote}”</p>
              </blockquote>
              <p className="mt-4 font-semibold text-sf-navy">{story.name}</p>
              <p className="text-sm text-sf-text/75">{story.role}</p>
              <ActionLink item={story} className="mt-4 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline" />
            </div>
          </article>
          <div className="mt-4 flex gap-2">
            <button type="button" className="rounded-full border border-sf-navy/15 px-4 py-2 text-sm font-semibold text-sf-navy" onClick={() => showStory(-1)}>
              Previous
            </button>
            <button type="button" className="rounded-full border border-sf-navy/15 px-4 py-2 text-sm font-semibold text-sf-navy" onClick={() => showStory(1)}>
              Next
            </button>
          </div>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {fieldCases.map((item) => (
              <article key={item.id} className="overflow-hidden rounded-2xl bg-white shadow-sm">
                <SafeImage src={item.image.src} alt={item.image.alt} className="h-auto w-full" />
                <div className="p-5">
                  <h3 className="font-display text-lg font-semibold text-sf-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-sf-text/80">{item.body}</p>
                  <ActionLink item={item} className="mt-4 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
          Complete your field service management software with these related products.
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {fieldRelated.map((item) => (
            <article key={item.id} className="flex flex-col rounded-2xl border border-sf-navy/10 p-5">
              <h3 className="font-display text-lg font-semibold text-sf-navy">{item.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-sf-text/80">{item.body}</p>
              <ActionLink item={item} className="mt-4 text-sm font-semibold text-sf-blue-bright hover:underline" />
            </article>
          ))}
        </div>
        <Link to="/products" className="mt-6 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline">
          View all products
        </Link>
      </section>

      <section className="bg-sf-wash" id="pricing">
        <div className="container-page py-14 md:py-20">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="font-display text-3xl font-semibold text-sf-navy md:text-4xl">
                Field Service and Operations Pricing
              </h2>
              <p className="mt-3 text-base text-sf-text/85">Find the right option for your business needs.</p>
            </div>
            <label className="text-sm font-semibold text-sf-navy">
              Currency
              <select
                className="mt-1 block rounded-full border border-sf-navy/20 bg-white px-4 py-2 text-sm"
                value={currency}
                onChange={(event) => setCurrency(event.target.value)}
              >
                {fieldCurrencies.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {fieldPlans.map((plan) => (
              <article key={plan.id} className="flex flex-col rounded-2xl bg-white p-5 shadow-sm">
                <h3 className="font-display text-xl font-semibold text-sf-navy">{plan.name}</h3>
                <p className="mt-2 text-sm leading-6 text-sf-text/80">{plan.body}</p>
                <p className="mt-4 font-display text-2xl font-semibold text-sf-navy">{plan.prices[currency]}</p>
                {plan.billed !== false && <p className="text-xs text-sf-text/60">Billed annually</p>}
                <ul className="mt-4 flex-1 space-y-2 text-sm leading-6 text-sf-text/85">
                  {plan.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <a
                  href={plan.href}
                  className="mt-4 text-sm font-semibold text-sf-blue-bright hover:underline"
                  target="_blank"
                  rel="noreferrer"
                >
                  Contact us
                </a>
              </article>
            ))}
          </div>
          <ActionLink item={fieldPricingLink} className="mt-6 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline" />
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">{fieldPartners.title}</h2>
        <p className="mt-4 max-w-3xl text-base leading-7 text-sf-text/85">{fieldPartners.body}</p>
        <ActionLink item={fieldPartners} className="mt-3 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline" />
        <ul className="mt-8 grid grid-cols-2 items-center gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {fieldPartners.logos.map((logo) => (
            <li key={logo.name} className="flex justify-center rounded-xl border border-sf-navy/10 p-4">
              <SafeImage src={logo.src} alt={`${logo.name} logo`} className="h-10 w-auto max-w-full" />
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-sf-navy text-white">
        <div className="container-page grid gap-10 py-14 md:py-16 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-semibold">{fieldCommunity.title}</h2>
            <p className="mt-3 text-white/85">{fieldCommunity.body}</p>
            <a href={fieldCommunity.href} className="mt-4 inline-flex text-sm font-semibold text-sf-teal underline" target="_blank" rel="noreferrer">
              {fieldCommunity.label}
            </a>
          </div>
          <div>
            <h2 className="font-display text-3xl font-semibold">
              Learn new skills with free, guided learning on Trailhead.
            </h2>
            <ul className="mt-4 space-y-3">
              {fieldLearning.map((item) => (
                <li key={item.id}>
                  <a href={item.href} className="font-semibold text-sf-teal hover:underline" target="_blank" rel="noreferrer">
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
          Hit the ground running with Field Service and Operations tips, tricks, and best practices.
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {fieldResources.map((item) => (
            <article key={item.id} className="flex flex-col overflow-hidden rounded-2xl border border-sf-navy/10">
              <SafeImage src={item.image} alt="" className="h-auto w-full" />
              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-sf-blue-deep">{item.eyebrow}</p>
                <h3 className="mt-2 flex-1 font-display text-lg font-semibold text-sf-navy">{item.title}</h3>
                <ActionLink item={item} className="mt-4 text-sm font-semibold text-sf-blue-bright hover:underline" />
              </div>
            </article>
          ))}
        </div>
        <a
          href="https://www.salesforce.com/blog/service/"
          className="mt-6 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline"
          target="_blank"
          rel="noreferrer"
        >
          See all resources
        </a>
      </section>

      <section className="bg-sf-wash">
        <div className="container-page py-14 md:py-20">
          <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
            Ready to take the next step with the service solution built on the world’s #1 CRM?
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {fieldNextSteps.map((item) => (
              <article key={item.id} className="rounded-2xl bg-white p-5 shadow-sm">
                <h3 className="font-display text-xl font-semibold text-sf-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-sf-text/80">{item.body}</p>
                <ActionLink item={item} className="mt-4 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 border-t border-sf-navy/10">
        <div className="container-page py-14 md:py-20">
          <h2 className="font-display text-3xl font-semibold text-sf-navy md:text-4xl">
            Field Service and Operations Management Software FAQ
          </h2>
          <div className="mt-8 divide-y divide-sf-navy/10 rounded-2xl border border-sf-navy/10">
            {fieldFaq.map((item) => {
              const open = openFaq === item.id;
              const panelId = `field-faq-${item.id}`;
              return (
                <div key={item.id}>
                  <h3>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-semibold text-sf-navy"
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
                    <p id={panelId} className="px-5 pb-5 text-sm leading-6 text-sf-text/85">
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
