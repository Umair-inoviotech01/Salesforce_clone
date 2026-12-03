import { useState } from 'react';
import Button from '../components/ui/Button.jsx';
import {
  slackAnnouncement,
  slackClouds,
  slackFaq,
  slackHero,
  slackLogos,
  slackNext,
  slackResources,
  slackStartCards,
  slackStats,
  slackTeams,
  slackUpdates,
  slackWays,
} from '../data/slackPage.js';

function SafeImage({ src, alt, className }) {
  const [ok, setOk] = useState(true);
  if (!src || !ok) return null;
  return <img src={src} alt={alt} className={className} onError={() => setOk(false)} />;
}

function ExternalLink({ href, label, className }) {
  return (
    <a href={href} className={className} target={href.startsWith('#') ? undefined : '_blank'} rel={href.startsWith('#') ? undefined : 'noreferrer'}>
      {label}
    </a>
  );
}

export default function Slack() {
  const [updateIndex, setUpdateIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState(slackFaq[0].id);
  const visibleUpdates = slackUpdates.slice(updateIndex, updateIndex + 3);

  function showUpdate(next) {
    setUpdateIndex((current) => (current + next + slackUpdates.length) % slackUpdates.length);
  }

  return (
    <div>
      <section className="bg-sf-navy text-white">
        <div className="container-page flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-white/90">{slackAnnouncement.body}</p>
          <ExternalLink href={slackAnnouncement.href} label={slackAnnouncement.label} className="text-sm font-semibold text-sf-teal hover:underline" />
        </div>
      </section>

      <section className="bg-white">
        <div className="container-page grid items-center gap-10 py-14 md:py-20 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">{slackHero.eyebrow}</p>
            <h1 className="mt-3 max-w-2xl font-display text-4xl font-semibold leading-tight text-sf-navy md:text-5xl">{slackHero.title}</h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-sf-text/85">{slackHero.body}</p>
            <a href={slackHero.learnHref} target="_blank" rel="noreferrer" className="mt-2 inline-flex text-sm font-semibold text-sf-blue-bright underline">Learn more</a>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button as="a" href={slackHero.primary.href} target="_blank" rel="noreferrer">{slackHero.primary.label}</Button>
              <Button as="a" variant="outline" href={slackHero.secondary.href} target="_blank" rel="noreferrer">{slackHero.secondary.label}</Button>
            </div>
          </div>
          <SafeImage src={slackHero.image} alt="Slack and Salesforce work OS" className="h-auto w-full rounded-3xl shadow-lg" />
        </div>
      </section>

      <section className="border-y border-sf-navy/10 bg-sf-wash">
        <div className="container-page py-10">
          <div className="grid grid-cols-3 items-center gap-5 sm:grid-cols-5 lg:grid-cols-9">
            {slackLogos.map((logo) => (
              <SafeImage key={logo.id} src={logo.src} alt={logo.name} className="mx-auto max-h-10 w-auto max-w-full object-contain" />
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <h2 className="font-display text-3xl font-semibold text-sf-navy md:text-4xl">Getting started with Slack</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {slackStartCards.map((card) => (
            <article key={card.id} className="overflow-hidden rounded-2xl border border-sf-navy/10 bg-white">
              <SafeImage src={card.image} alt="" className="h-44 w-full object-cover" />
              <div className="p-6">
                <h3 className="font-display text-xl font-semibold text-sf-navy">{card.title}</h3>
                <ExternalLink href={card.href} label="Learn more" className="mt-5 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline" />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-sf-wash">
        <div className="container-page py-14 md:py-20">
          <div className="flex items-end justify-between gap-4">
            <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">What's New in Slack</h2>
            <div className="flex gap-2">
              <button type="button" aria-label="Previous Slack update" className="h-10 w-10 rounded-full border border-sf-navy/20 text-sf-navy" onClick={() => showUpdate(-1)}>←</button>
              <button type="button" aria-label="Next Slack update" className="h-10 w-10 rounded-full border border-sf-navy/20 text-sf-navy" onClick={() => showUpdate(1)}>→</button>
            </div>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {(visibleUpdates.length === 3 ? visibleUpdates : [...visibleUpdates, ...slackUpdates].slice(0, 3)).map((item) => (
              <article key={item.id} className="flex flex-col overflow-hidden rounded-2xl bg-white">
                <SafeImage src={item.image} alt="" className="h-44 w-full object-cover" />
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-semibold text-sf-text/60">{item.date}</p>
                  <h3 className="mt-2 font-display text-lg font-semibold text-sf-navy">{item.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-sf-text/80">{item.body}</p>
                  <ExternalLink href={item.href} label="Read more" className="mt-4 text-sm font-semibold text-sf-blue-bright hover:underline" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="slack-and-salesforce" className="container-page py-14 scroll-mt-24 md:py-20">
        <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">See what Slack can do for you</h2>
        <p className="mt-3 text-lg font-semibold text-sf-navy">Slack and Salesforce</p>
        <p className="mt-2 max-w-2xl text-base text-sf-text/80">Slack surfaces the right records, people, and agents — exactly when it matters.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {slackClouds.map((item) => (
            <article key={item.id} className="flex flex-col rounded-2xl border border-sf-navy/10 p-5">
              <SafeImage src={item.icon} alt="" className="h-10 w-10" />
              <h3 className="mt-4 font-display text-lg font-semibold text-sf-navy">{item.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-sf-text/80">{item.body}</p>
              <ExternalLink href={item.href} label="Learn more" className="mt-4 text-sm font-semibold text-sf-blue-bright hover:underline" />
            </article>
          ))}
        </div>
      </section>

      <section id="slack-capabilities" className="bg-sf-wash py-14 scroll-mt-24 md:py-20">
        <div className="container-page">
          <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">More ways to work, right inside Slack</h2>
          <p className="mt-3 max-w-2xl text-sf-text/80">Beyond messaging — connect your data, apps, agents, and team members in one place.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {slackWays.map((item) => (
              <article key={item.id} className="grid items-center gap-5 overflow-hidden rounded-2xl bg-white p-5 md:grid-cols-[12rem_1fr]">
                <SafeImage src={item.image} alt="" className="h-36 w-full rounded-xl object-cover" />
                <div>
                  <h3 className="font-display text-xl font-semibold text-sf-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-sf-text/80">{item.body}</p>
                  <ExternalLink href={item.href} label="Learn more" className="mt-4 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <h2 className="font-display text-3xl font-semibold text-sf-navy md:text-4xl">Where real work happens</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {slackStats.map((stat) => (
            <article key={stat.id} className="rounded-2xl border border-sf-navy/10 p-6">
              <p className="font-display text-5xl font-semibold text-sf-navy">{stat.value}<span className="text-2xl">{stat.suffix}</span></p>
              <p className="mt-3 font-semibold text-sf-navy">{stat.caption}</p>
              <p className="mt-3 text-sm leading-6 text-sf-text/80">{stat.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container-page pb-14 md:pb-20">
        <article className="grid items-center gap-8 rounded-3xl bg-sf-wash p-6 md:p-10 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-semibold text-sf-navy">{slackTeams.title}</h2>
            <p className="mt-2 font-display text-2xl font-semibold text-sf-blue-deep">{slackTeams.highlight}</p>
            <p className="mt-4 max-w-xl text-sm leading-7 text-sf-text/85">{slackTeams.body}</p>
            <Button as="a" className="mt-6" href={slackTeams.href} target="_blank" rel="noreferrer">{slackTeams.label}</Button>
          </div>
          <SafeImage src={slackTeams.image} alt="Slack and Microsoft Teams" className="h-auto w-full rounded-2xl" />
        </article>
      </section>

      <section className="bg-sf-wash">
        <div className="container-page py-14 md:py-20">
          <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">Explore more about working in Slack</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {slackResources.map((item) => (
              <article key={item.id} className="overflow-hidden rounded-2xl bg-white">
                <SafeImage src={item.image} alt="" className="h-44 w-full object-cover" />
                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-sf-blue-deep">{item.eyebrow}</p>
                  <h3 className="mt-2 font-display text-lg font-semibold text-sf-navy">{item.title}</h3>
                  <ExternalLink href={item.href} label="Read more" className="mt-4 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <h2 className="font-display text-3xl font-semibold text-sf-navy md:text-4xl">Ready to take the next step?</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {slackNext.map((item) => (
            <article key={item.id} className="rounded-2xl border border-sf-navy/10 p-6">
              <h3 className="font-display text-xl font-semibold text-sf-navy">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-sf-text/80">{item.body}</p>
              <ExternalLink href={item.href} label={item.label} className="mt-5 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline" />
            </article>
          ))}
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 border-t border-sf-navy/10">
        <div className="container-page py-14 md:py-20">
          <h2 className="font-display text-3xl font-semibold text-sf-navy md:text-4xl">Slack FAQs</h2>
          <div className="mt-8 divide-y divide-sf-navy/10 rounded-2xl border border-sf-navy/10">
            {slackFaq.map((item) => {
              const open = openFaq === item.id;
              const panelId = `slack-faq-${item.id}`;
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
