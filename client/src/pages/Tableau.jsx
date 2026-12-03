import { useState } from 'react';
import Button from '../components/ui/Button.jsx';
import {
  tableauAnnouncement,
  tableauCommunity,
  tableauCurrencies,
  tableauFaq,
  tableauGroups,
  tableauHero,
  tableauPricing,
  tableauProof,
  tableauRelated,
  tableauResources,
  tableauStory,
} from '../data/tableauPage.js';

function SafeImage({ src, alt, className }) {
  const [ok, setOk] = useState(true);
  if (!src || !ok) return null;
  return <img src={src} alt={alt} className={className} onError={() => setOk(false)} />;
}

function ExternalLink({ href, label, className }) {
  const internal = href.startsWith('/');
  return (
    <a href={href} className={className} target={internal ? undefined : '_blank'} rel={internal ? undefined : 'noreferrer'}>
      {label}
    </a>
  );
}

export default function Tableau() {
  const [groupId, setGroupId] = useState(tableauGroups[0].id);
  const [currencyId, setCurrencyId] = useState('USD');
  const [openFaq, setOpenFaq] = useState(tableauFaq[0].id);
  const group = tableauGroups.find((item) => item.id === groupId) ?? tableauGroups[0];
  const currency = tableauCurrencies.find((item) => item.id === currencyId) ?? tableauCurrencies[0];

  return (
    <div>
      <section className="bg-sf-navy text-white">
        <div className="container-page flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-white/90">{tableauAnnouncement.body}</p>
          <a href={tableauAnnouncement.href} target="_blank" rel="noreferrer" className="text-sm font-semibold text-sf-teal hover:underline">{tableauAnnouncement.label}</a>
        </div>
      </section>

      <section className="relative overflow-hidden bg-sf-wash">
        <SafeImage src={tableauHero.mobileBackground} alt="" className="absolute inset-0 h-full w-full object-cover md:hidden" />
        <SafeImage src={tableauHero.desktopBackground} alt="" className="absolute inset-0 hidden h-full w-full object-cover md:block" />
        <div className="container-page relative py-16 md:py-24">
          <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">{tableauHero.eyebrow}</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold leading-tight text-sf-navy md:text-6xl">{tableauHero.title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-sf-text/85">{tableauHero.body}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button as="a" href={tableauHero.primary.href} target="_blank" rel="noreferrer">{tableauHero.primary.label}</Button>
            <Button as="a" variant="outline" href={tableauHero.secondary.href} target="_blank" rel="noreferrer">{tableauHero.secondary.label}</Button>
          </div>
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <h2 className="mx-auto max-w-4xl text-center font-display text-3xl font-semibold text-sf-navy md:text-4xl">{tableauProof.title}</h2>
        <div className="mt-8 grid grid-cols-2 items-center gap-6 md:grid-cols-4">
          {tableauProof.logos.map((logo) => (
            <a key={logo.id} href={logo.href} target="_blank" rel="noreferrer" className="flex h-20 items-center justify-center rounded-xl border border-sf-navy/10 bg-white p-4">
              <SafeImage src={logo.src} alt={logo.name} className="max-h-12 w-auto max-w-full object-contain" />
            </a>
          ))}
        </div>
        <p className="mt-5 text-center text-xs leading-5 text-sf-text/60">{tableauProof.source}</p>
      </section>

      <section className="bg-sf-wash">
        <div className="container-page py-14 md:py-20">
          <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">What can you do with Tableau?</p>
          <h2 className="mt-3 max-w-4xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
            Tableau is the broadest and deepest end-to-end analytics platform, with built-in Salesforce AI.
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-sf-text/80">
            Use data responsibly to drive better outcomes with integrated data management, governance, visualization, storytelling, and collaboration.
          </p>
          <div role="tablist" aria-label="Tableau capabilities" className="mt-8 flex flex-wrap gap-2">
            {tableauGroups.map((item) => {
              const selected = item.id === groupId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setGroupId(item.id)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold ${selected ? 'bg-sf-navy text-white' : 'border border-sf-navy/15 bg-white text-sf-navy'}`}
                >
                  {item.id === 'explore' ? 'Explore and prepare' : item.id === 'productivity' ? 'Boost productivity' : 'Data agility'}
                </button>
              );
            })}
          </div>
          <h3 className="mt-8 max-w-3xl font-display text-2xl font-semibold text-sf-navy md:text-3xl">{group.title}</h3>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {group.cards.map((card) => (
              <article key={card.id} className="overflow-hidden rounded-2xl bg-white shadow-sm">
                <SafeImage src={card.image} alt={`${card.title} interface`} className="h-52 w-full object-cover" />
                <div className="p-6">
                  <h4 className="font-display text-xl font-semibold text-sf-navy">{card.title}</h4>
                  <p className="mt-3 text-sm leading-6 text-sf-text/80">{card.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">Extend the power of Tableau with related products.</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {tableauRelated.map((item) => (
            item.href.startsWith('/') ? (
              <article key={item.id} className="flex flex-col rounded-2xl border border-sf-navy/10 p-6">
                <h3 className="font-display text-xl font-semibold text-sf-navy">{item.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-sf-text/80">{item.body}</p>
                <Button as="a" href={item.href} variant="outline" size="sm" className="mt-5">{item.label}</Button>
              </article>
            ) : (
              <article key={item.id} className="flex flex-col rounded-2xl border border-sf-navy/10 p-6">
                <h3 className="font-display text-xl font-semibold text-sf-navy">{item.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-sf-text/80">{item.body}</p>
                <ExternalLink href={item.href} label={item.label} className="mt-5 text-sm font-semibold text-sf-blue-bright hover:underline" />
              </article>
            )
          ))}
        </div>
      </section>

      <section className="bg-sf-wash">
        <div className="container-page py-14 md:py-20">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">Tableau Pricing</p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-sf-navy md:text-4xl">Choose the right edition for your team.</h2>
            </div>
            <label className="text-sm font-semibold text-sf-navy">
              Currency
              <select value={currencyId} onChange={(event) => setCurrencyId(event.target.value)} className="ml-3 rounded-lg border border-sf-navy/20 bg-white px-3 py-2">
                {tableauCurrencies.map((item) => <option key={item.id} value={item.id}>{item.id}</option>)}
              </select>
            </label>
          </div>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {tableauPricing.map((item) => (
              <article key={item.id} className="flex flex-col rounded-2xl bg-white p-6 shadow-sm">
                <h3 className="font-display text-2xl font-semibold text-sf-navy">{item.name}</h3>
                <p className="mt-3 text-sm leading-6 text-sf-text/80">{item.body}</p>
                <p className="mt-6 font-display text-4xl font-semibold text-sf-navy">
                  {currency.symbol}{item.prices[currency.id]}
                </p>
                <p className="mt-1 text-xs font-semibold text-sf-text/70">{currency.suffix}</p>
                <p className="mt-1 text-xs text-sf-text/60">(Billed annually)</p>
                <ul className="mt-5 flex-1 space-y-2 text-sm text-sf-text/80">
                  {item.features.map((feature) => <li key={feature}>• {feature}</li>)}
                </ul>
                <Button as="a" variant="outline" className="mt-6" href="https://www.tableau.com/pricing/teams-orgs" target="_blank" rel="noreferrer">Contact us</Button>
              </article>
            ))}
          </div>
          <p className="mt-5 text-xs leading-5 text-sf-text/60">Pricing is subject to change. Contact a sales representative for current and detailed pricing.</p>
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <article className="grid items-center gap-8 rounded-3xl border border-sf-navy/10 p-6 md:p-8 lg:grid-cols-[16rem_1fr]">
          <SafeImage src={tableauStory.image} alt={`${tableauStory.name}, ${tableauStory.role}`} className="mx-auto h-auto w-full max-w-xs rounded-2xl" />
          <div>
            <blockquote className="font-display text-xl font-semibold leading-snug text-sf-navy md:text-2xl">“{tableauStory.quote}”</blockquote>
            <p className="mt-4 text-sm font-semibold text-sf-navy">{tableauStory.name}</p>
            <p className="text-sm text-sf-text/70">{tableauStory.role}</p>
            <ExternalLink href={tableauStory.href} label="Read the story" className="mt-4 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline" />
          </div>
        </article>
      </section>

      <section className="bg-sf-navy text-white">
        <div className="container-page grid items-center gap-8 py-14 md:py-20 lg:grid-cols-2">
          <SafeImage src={tableauCommunity.image} alt="Tableau community members" className="h-auto w-full rounded-2xl" />
          <div>
            <h2 className="font-display text-3xl font-semibold md:text-4xl">{tableauCommunity.title}</h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-white/85">{tableauCommunity.body}</p>
            <Button as="a" variant="light" className="mt-6" href={tableauCommunity.href} target="_blank" rel="noreferrer">Get started</Button>
          </div>
        </div>
      </section>

      <section className="bg-sf-wash">
        <div className="container-page py-14 md:py-20">
          <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">Analytics tips, tricks, and best practices.</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {tableauResources.map((item) => (
              <article key={item.id} className="flex flex-col overflow-hidden rounded-2xl bg-white">
                <SafeImage src={item.image} alt="" className="h-40 w-full object-cover" />
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-sf-blue-deep">{item.eyebrow}</p>
                  <h3 className="mt-2 flex-1 font-display text-lg font-semibold text-sf-navy">{item.title}</h3>
                  <ExternalLink href={item.href} label="Learn more" className="mt-4 text-sm font-semibold text-sf-blue-bright hover:underline" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <h2 className="font-display text-3xl font-semibold text-sf-navy md:text-4xl">Take the next step with the world's leading analytics platform.</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            { title: 'Start your Tableau trial.', body: 'Try Tableau for free—a fully-hosted solution for deep data exploration.', label: 'Try for free', href: 'https://www.tableau.com/products/trial' },
            { title: 'Start your CRM Analytics trial.', body: 'Try contextual analytics inside your existing Salesforce workflows.', label: 'Try for free', href: 'https://www.salesforce.com/form/signup/freetrial-crm-analytics/' },
            { title: 'Talk to an expert.', body: 'Tell us a bit more so the right person can reach out faster.', label: 'Contact us', href: 'https://www.salesforce.com/form/contact/analytics_contactme/' },
          ].map((item) => (
            <article key={item.title} className="rounded-2xl border border-sf-navy/10 p-6">
              <h3 className="font-display text-xl font-semibold text-sf-navy">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-sf-text/80">{item.body}</p>
              <ExternalLink href={item.href} label={item.label} className="mt-5 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline" />
            </article>
          ))}
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 border-t border-sf-navy/10">
        <div className="container-page py-14 md:py-20">
          <h2 className="font-display text-3xl font-semibold text-sf-navy md:text-4xl">Tableau FAQ</h2>
          <div className="mt-8 divide-y divide-sf-navy/10 rounded-2xl border border-sf-navy/10">
            {tableauFaq.map((item) => {
              const open = openFaq === item.id;
              const panelId = `tableau-faq-${item.id}`;
              return (
                <div key={item.id}>
                  <h3>
                    <button type="button" aria-expanded={open} aria-controls={panelId} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-semibold text-sf-navy" onClick={() => setOpenFaq(open ? '' : item.id)}>
                      {item.question}<span aria-hidden="true" className="text-sf-blue-bright">{open ? '−' : '+'}</span>
                    </button>
                  </h3>
                  {open && <p id={panelId} className="px-5 pb-5 text-sm leading-6 text-sf-text/85">{item.answer}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
