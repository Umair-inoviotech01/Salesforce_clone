import { useState } from 'react';
import Button from '../components/ui/Button.jsx';
import {
  analyticsAnalyst,
  analyticsAnnouncement,
  analyticsCategoriesBackground,
  analyticsCategories,
  analyticsCto,
  analyticsFaq,
  analyticsHero,
  analyticsIntro,
  analyticsNext,
  analyticsOutcomes,
  analyticsReport,
  analyticsResources,
  analyticsResourcesMore,
  analyticsStory,
  analyticsTrailhead,
} from '../data/analyticsPage.js';

function SafeImage({ src, alt, className }) {
  const [ok, setOk] = useState(true);
  if (!src || !ok) return null;
  return <img src={src} alt={alt} className={className} onError={() => setOk(false)} />;
}

function ExternalLink({ href, label, className }) {
  return (
    <a href={href} className={className} target="_blank" rel="noreferrer">
      {label}
    </a>
  );
}

export default function Analytics() {
  const [categoryId, setCategoryId] = useState(analyticsCategories[0].id);
  const [openFaq, setOpenFaq] = useState(analyticsFaq[0].id);
  const category = analyticsCategories.find((item) => item.id === categoryId) ?? analyticsCategories[0];

  return (
    <div>
      <section className="bg-sf-navy text-white">
        <div className="container-page flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-white/90">{analyticsAnnouncement.body}</p>
          <ExternalLink
            href={analyticsAnnouncement.href}
            label={analyticsAnnouncement.label}
            className="text-sm font-semibold text-sf-teal hover:underline"
          />
        </div>
      </section>

      <section className="relative overflow-hidden bg-sf-wash">
        <SafeImage
          src={analyticsHero.backgroundMobile}
          alt=""
          className="absolute inset-0 h-full w-full object-cover md:hidden"
        />
        <SafeImage
          src={analyticsHero.background}
          alt=""
          className="absolute inset-0 hidden h-full w-full object-cover md:block"
        />
        <div className="container-page relative grid items-center gap-10 py-14 md:py-20 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">{analyticsHero.eyebrow}</p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-tight text-sf-navy md:text-5xl">
              {analyticsHero.title}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-sf-text/85">{analyticsHero.body}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button as="a" href={analyticsHero.primary.href} target="_blank" rel="noreferrer">
                {analyticsHero.primary.label}
              </Button>
              <Button as="a" variant="outline" href={analyticsHero.secondary.href} target="_blank" rel="noreferrer">
                {analyticsHero.secondary.label}
              </Button>
            </div>
          </div>
          <SafeImage src={analyticsHero.video.src} alt={analyticsHero.video.alt} className="h-auto w-full rounded-2xl shadow-lg" />
        </div>
      </section>

      <section className="bg-white">
        <div className="container-page py-12 text-center md:py-16">
          <h2 className="mx-auto max-w-4xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
            {analyticsIntro.title}
          </h2>
        </div>
      </section>

      <section className="relative overflow-hidden bg-sf-wash">
        <SafeImage src={analyticsCategoriesBackground} alt="" className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-70" />
        <div className="container-page relative py-14 md:py-20">
          <label htmlFor="analytics-category" className="text-sm font-semibold text-sf-navy">
            Select product category
          </label>
          <select
            id="analytics-category"
            className="mt-3 w-full max-w-xl rounded-xl border border-sf-navy/15 bg-white px-4 py-3 text-base text-sf-navy"
            value={categoryId}
            onChange={(event) => setCategoryId(event.target.value)}
          >
            {analyticsCategories.map((item) => (
              <option key={item.id} value={item.id}>
                {item.title}
              </option>
            ))}
          </select>
          <h2 className="mt-8 max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">{category.title}</h2>
          <div className={`mt-8 grid gap-4 ${category.cards.length > 2 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'}`}>
            {category.cards.map((card) => (
              <article key={card.id} className="flex flex-col rounded-2xl border-t-4 border-sf-blue-deep bg-white p-6 shadow-sm">
                <h3 className="font-display text-xl font-semibold text-sf-navy">{card.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-sf-text/85">{card.body}</p>
                <ExternalLink href={card.href} label={card.label} className="mt-4 text-sm font-semibold text-sf-blue-bright hover:underline" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <div className="flex items-center gap-3">
          <SafeImage src={analyticsOutcomes.icon} alt="" className="h-10 w-10" />
          <h2 className="font-display text-3xl font-semibold text-sf-navy md:text-4xl">{analyticsOutcomes.title}</h2>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {analyticsOutcomes.stats.map((stat) => (
            <article key={stat.id} className="flex flex-col overflow-hidden rounded-2xl border border-sf-navy/10 bg-white">
              <div className="px-6 pt-8 text-center">
                <p className="font-display text-5xl font-semibold text-sf-navy">
                  {stat.value}
                  <span className="align-super text-2xl">{stat.suffix}</span>
                </p>
                <p className="mt-3 text-sm leading-6 text-sf-text/80">{stat.caption}</p>
              </div>
              <SafeImage src={stat.image} alt="" className="mt-6 h-28 w-full object-cover object-top" />
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-sf-text/70">{analyticsOutcomes.source}</p>
      </section>

      <section className="bg-sf-navy text-white">
        <div className="container-page grid items-center gap-8 py-14 md:py-20 lg:grid-cols-2">
          <SafeImage src={analyticsAnalyst.image.src} alt={analyticsAnalyst.image.alt} className="h-auto w-full rounded-2xl" />
          <div>
            <h2 className="font-display text-3xl font-semibold md:text-4xl">{analyticsAnalyst.title}</h2>
            <Button as="a" variant="light" className="mt-6" href={analyticsAnalyst.href} target="_blank" rel="noreferrer">
              {analyticsAnalyst.label}
            </Button>
          </div>
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <article className="grid items-center gap-8 rounded-2xl border border-sf-navy/10 p-6 md:p-8 lg:grid-cols-[16rem_1fr]">
          <SafeImage src={analyticsStory.image} alt="" className="mx-auto h-auto w-full max-w-xs rounded-2xl" />
          <div>
            <blockquote className="font-display text-xl font-semibold leading-snug text-sf-navy md:text-2xl">
              “ {analyticsStory.quote} ”
            </blockquote>
            <p className="mt-4 text-sm font-semibold text-sf-navy">{analyticsStory.name}</p>
            <p className="text-sm text-sf-text/70">{analyticsStory.role}</p>
            <ExternalLink href={analyticsStory.href} label={analyticsStory.label} className="mt-4 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline" />
          </div>
        </article>
      </section>

      <section className="bg-sf-wash">
        <div className="container-page grid items-center gap-8 py-14 md:py-20 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-semibold text-sf-navy md:text-4xl">{analyticsReport.title}</h2>
            <p className="mt-4 text-base leading-7 text-sf-text/85">{analyticsReport.body}</p>
            <Button as="a" className="mt-6" href={analyticsReport.href} target="_blank" rel="noreferrer">
              {analyticsReport.label}
            </Button>
          </div>
          <SafeImage src={analyticsReport.image} alt="" className="h-auto w-full rounded-2xl" />
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">{analyticsTrailhead.title}</h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {analyticsTrailhead.modules.map((module) => (
            <li key={module.id}>
              <a
                href={module.href}
                target="_blank"
                rel="noreferrer"
                className="flex h-full flex-col rounded-2xl border border-sf-navy/10 p-5 hover:border-sf-blue-bright"
              >
                <span className="text-xs font-semibold uppercase tracking-wide text-sf-blue-deep">Trailhead</span>
                <span className="mt-2 font-display text-lg font-semibold text-sf-navy">{module.title}</span>
                <span className="mt-4 text-sm font-semibold text-sf-blue-bright">Start learning</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-sf-wash">
        <div className="container-page py-14 md:py-20">
          <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
            Keep up with the latest data and analytics trends, insights, and conversations.
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {analyticsResources.map((item) => (
              <article key={item.id} className="flex flex-col overflow-hidden rounded-2xl bg-white">
                <SafeImage src={item.image} alt={item.alt} className="h-40 w-full object-cover" />
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-sf-blue-deep">{item.eyebrow}</p>
                  <h3 className="mt-2 flex-1 font-display text-lg font-semibold text-sf-navy">{item.title}</h3>
                  <ExternalLink href={item.href} label={item.label} className="mt-4 text-sm font-semibold text-sf-blue-bright hover:underline" />
                </div>
              </article>
            ))}
          </div>
          <ExternalLink
            href={analyticsResourcesMore.href}
            label={analyticsResourcesMore.label}
            className="mt-6 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline"
          />
        </div>
      </section>

      <section className="container-page grid items-center gap-8 py-14 md:py-20 lg:grid-cols-2">
        <SafeImage src={analyticsCto.image.src} alt={analyticsCto.image.alt} className="h-auto w-full max-w-md rounded-2xl" />
        <div>
          <h2 className="font-display text-3xl font-semibold text-sf-navy md:text-4xl">{analyticsCto.title}</h2>
          <p className="mt-4 text-base leading-7 text-sf-text/85">{analyticsCto.body}</p>
          <Button as="a" variant="outline" className="mt-6" href={analyticsCto.href} target="_blank" rel="noreferrer">
            {analyticsCto.label}
          </Button>
        </div>
      </section>

      <section className="relative overflow-hidden bg-sf-wash">
        <SafeImage src={analyticsNext.background} alt="" className="pointer-events-none absolute inset-0 h-full w-full object-cover" />
        <div className="container-page relative py-14 md:py-20">
          <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">{analyticsNext.title}</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {analyticsNext.paths.map((item) => (
              <article key={item.id} className="rounded-2xl bg-white p-6 shadow-sm">
                <SafeImage src={item.icon} alt="" className="h-10 w-10" />
                <h3 className="mt-4 font-display text-xl font-semibold text-sf-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-sf-text/80">{item.body}</p>
                <ExternalLink href={item.href} label={item.label} className="mt-4 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 border-t border-sf-navy/10">
        <div className="container-page py-14 md:py-20">
          <h2 className="font-display text-3xl font-semibold text-sf-navy md:text-4xl">Salesforce analytics from Tableau FAQ</h2>
          <div className="mt-8 divide-y divide-sf-navy/10 rounded-2xl border border-sf-navy/10">
            {analyticsFaq.map((item) => {
              const open = openFaq === item.id;
              const panelId = `analytics-faq-${item.id}`;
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
                    <p id={panelId} className="whitespace-pre-line px-5 pb-5 text-sm leading-6 text-sf-text/85">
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
