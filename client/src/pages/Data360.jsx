import { useEffect, useState } from 'react';
import Button from '../components/ui/Button.jsx';
import {
  dataAnalyst,
  dataAnnouncement,
  dataCapabilities,
  dataCapabilityIntro,
  dataCommunity,
  dataFaq,
  dataGap,
  dataGapCards,
  dataHero,
  dataLogos,
  dataNextSteps,
  dataResources,
  dataResourcesMore,
  dataStories,
  dataZeroCopy,
} from '../data/data360Page.js';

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

export default function Data360() {
  const [gapIndex, setGapIndex] = useState(0);
  const [capabilityId, setCapabilityId] = useState(dataCapabilities[0].id);
  const [logoIndex, setLogoIndex] = useState(0);
  const [logosPaused, setLogosPaused] = useState(false);
  const [storyIndex, setStoryIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState(dataFaq[0].id);
  const gap = dataGapCards[gapIndex];
  const capability = dataCapabilities.find((item) => item.id === capabilityId) ?? dataCapabilities[0];
  const story = dataStories[storyIndex];
  const visibleLogos = [0, 1, 2, 3, 4, 5].map((offset) => dataLogos[(logoIndex + offset) % dataLogos.length]);

  useEffect(() => {
    if (logosPaused) return undefined;
    const timer = window.setInterval(() => {
      setLogoIndex((current) => (current + 1) % dataLogos.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [logosPaused]);

  function showGap(next) {
    setGapIndex((current) => (current + next + dataGapCards.length) % dataGapCards.length);
  }

  function showStory(next) {
    setStoryIndex((current) => (current + next + dataStories.length) % dataStories.length);
  }

  function onCapabilityKey(event) {
    const ids = dataCapabilities.map((item) => item.id);
    const index = ids.indexOf(capabilityId);
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      setCapabilityId(ids[(index + 1) % ids.length]);
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setCapabilityId(ids[(index - 1 + ids.length) % ids.length]);
    }
  }

  return (
    <div>
      <section className="bg-sf-navy text-white">
        <div className="container-page flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-white/90">{dataAnnouncement.body}</p>
          <ExternalLink href={dataAnnouncement.href} label={dataAnnouncement.label} className="text-sm font-semibold text-sf-teal hover:underline" />
        </div>
      </section>

      <section className="bg-sf-wash">
        <div className="container-page grid items-center gap-10 py-14 md:py-20 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">{dataHero.eyebrow}</p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-tight text-sf-navy md:text-5xl">
              {dataHero.title}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-sf-text/85">{dataHero.body}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button as="a" href={dataHero.primary.href} target="_blank" rel="noreferrer">
                {dataHero.primary.label}
              </Button>
              <Button as="a" variant="outline" href={dataHero.secondary.href} target="_blank" rel="noreferrer">
                {dataHero.secondary.label}
              </Button>
            </div>
          </div>
          <SafeImage src={dataHero.image.src} alt={dataHero.image.alt} className="h-auto w-full rounded-2xl" />
        </div>
      </section>

      <section className="container-page py-14 md:py-20" aria-roledescription="carousel" aria-label="What is new with Data 360">
        <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">{dataGap.title}</h2>
        <p className="mt-4 max-w-3xl text-base leading-7 text-sf-text/85">{dataGap.body}</p>
        <article className="mt-8 grid items-center gap-8 rounded-2xl border border-sf-navy/10 p-6 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-sf-blue-deep">{gap.eyebrow}</p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-sf-navy">{gap.title}</h3>
            <p className="mt-3 text-sm leading-6 text-sf-text/85">{gap.body}</p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              {gap.links.map((link) => (
                <ExternalLink
                  key={link.label}
                  href={link.href}
                  label={link.label}
                  className="text-sm font-semibold text-sf-blue-bright hover:underline"
                />
              ))}
            </div>
          </div>
          <SafeImage src={gap.image} alt="" className="h-auto w-full rounded-xl" />
        </article>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button type="button" className="rounded-full border border-sf-navy/15 px-4 py-2 text-sm font-semibold text-sf-navy" onClick={() => showGap(-1)}>
            Previous
          </button>
          <button type="button" className="rounded-full border border-sf-navy/15 px-4 py-2 text-sm font-semibold text-sf-navy" onClick={() => showGap(1)}>
            Next
          </button>
          <p className="text-sm text-sf-text/70">
            {gapIndex + 1} of {dataGapCards.length}
          </p>
        </div>
      </section>

      <section className="border-t border-sf-navy/10 bg-white">
        <div className="container-page py-14 md:py-20">
          <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">{dataCapabilityIntro}</h2>
          <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Data 360 capabilities" onKeyDown={onCapabilityKey}>
            {dataCapabilities.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`data-tab-${item.id}`}
                aria-selected={item.id === capability.id}
                aria-controls={`data-panel-${item.id}`}
                tabIndex={item.id === capability.id ? 0 : -1}
                className={`rounded-full px-4 py-2 text-sm font-semibold ${
                  item.id === capability.id ? 'bg-sf-navy text-white' : 'border border-sf-navy/15 text-sf-navy'
                }`}
                onClick={() => setCapabilityId(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div
            id={`data-panel-${capability.id}`}
            role="tabpanel"
            aria-labelledby={`data-tab-${capability.id}`}
            className="mt-8 grid items-start gap-8 lg:grid-cols-2"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-sf-blue-deep">{capability.kicker}</p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-sf-navy">{capability.title}</h3>
              <p className="mt-3 text-sm leading-6 text-sf-text/85">{capability.body}</p>
              <ol className="mt-6 space-y-4">
                {capability.items.map((item, index) => (
                  <li key={item.name}>
                    <p className="font-display font-semibold text-sf-navy">
                      {String(index + 1).padStart(2, '0')} {item.name}
                    </p>
                    <p className="mt-1 text-sm leading-6 text-sf-text/80">{item.body}</p>
                  </li>
                ))}
              </ol>
            </div>
            <SafeImage src={capability.image} alt="" className="h-auto w-full rounded-2xl border border-sf-navy/10" />
          </div>
        </div>
      </section>

      <section className="bg-sf-wash" aria-label="Trusted organizations">
        <div className="container-page py-14 md:py-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
              Trusted by Leading Organizations Worldwide
            </h2>
            <button
              type="button"
              className="rounded-full border border-sf-navy/15 bg-white px-4 py-2 text-sm font-semibold text-sf-navy"
              aria-pressed={logosPaused}
              onClick={() => setLogosPaused((current) => !current)}
            >
              {logosPaused ? 'Play' : 'Pause'}
            </button>
          </div>
          <ul className="mt-8 grid grid-cols-2 items-center gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {visibleLogos.map((logo) => (
              <li key={logo.name} className="flex h-16 items-center justify-center rounded-xl bg-white px-3">
                <SafeImage src={logo.src} alt={`${logo.name} logo`} className="h-8 w-auto max-w-full" />
              </li>
            ))}
          </ul>

          <article className="mt-10 grid items-center gap-6 rounded-2xl bg-white p-6 md:grid-cols-2" aria-roledescription="carousel" aria-label="Customer stories">
            <SafeImage src={story.image} alt="" className="h-auto w-full rounded-xl" />
            <div>
              <h3 className="font-display text-2xl font-semibold text-sf-navy">{story.title}</h3>
              <ExternalLink href={story.href} label={story.label} className="mt-4 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline" />
              <p className="mt-4 text-sm text-sf-text/70">
                {storyIndex + 1} of {dataStories.length}
              </p>
              <div className="mt-4 flex gap-2">
                <button type="button" className="rounded-full border border-sf-navy/15 px-4 py-2 text-sm font-semibold text-sf-navy" onClick={() => showStory(-1)}>
                  Previous
                </button>
                <button type="button" className="rounded-full border border-sf-navy/15 px-4 py-2 text-sm font-semibold text-sf-navy" onClick={() => showStory(1)}>
                  Next
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
          Read the latest reports and research from top analyst firms
        </h2>
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {dataAnalyst.map((item) => (
            <article key={item.id} className="overflow-hidden rounded-2xl border border-sf-navy/10">
              <SafeImage src={item.image} alt="" className="h-auto w-full" />
              <div className="p-5">
                <h3 className="font-display text-xl font-semibold text-sf-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-sf-text/80">{item.body}</p>
                <ExternalLink href={item.href} label={item.label} className="mt-4 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline" />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-sf-navy text-white">
        <div className="container-page grid items-center gap-8 py-14 md:py-20 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-semibold md:text-4xl">{dataCommunity.title}</h2>
            <p className="mt-4 text-white/85">{dataCommunity.body}</p>
            <ExternalLink href={dataCommunity.href} label={dataCommunity.label} className="mt-4 inline-flex text-sm font-semibold text-sf-teal hover:underline" />
          </div>
          <SafeImage src={dataCommunity.image} alt="" className="h-auto w-full max-w-sm rounded-2xl" />
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">{dataZeroCopy.title}</h2>
        <p className="mt-4 max-w-3xl text-base leading-7 text-sf-text/85">{dataZeroCopy.body}</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {dataZeroCopy.cards.map((card) => (
            <article key={card.id} className="overflow-hidden rounded-2xl border border-sf-navy/10">
              <SafeImage src={card.image} alt="" className="h-auto w-full" />
              <div className="p-5">
                <h3 className="font-display text-lg font-semibold text-sf-navy">{card.title}</h3>
                <ExternalLink href={card.href} label={card.label} className="mt-4 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline" />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-sf-wash">
        <div className="container-page py-14 md:py-20">
          <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
            Get the most of our Data 360 with these resources.
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {dataResources.map((item) => (
              <article key={item.id} className="flex flex-col overflow-hidden rounded-2xl bg-white">
                <SafeImage src={item.image} alt="" className="h-auto w-full" />
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="flex-1 font-display text-lg font-semibold text-sf-navy">{item.title}</h3>
                  <ExternalLink href={item.href} label={item.label} className="mt-4 text-sm font-semibold text-sf-blue-bright hover:underline" />
                </div>
              </article>
            ))}
          </div>
          <ExternalLink
            href={dataResourcesMore.href}
            label={dataResourcesMore.label}
            className="mt-6 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline"
          />
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
          Ready to take the next step with Data 360?
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {dataNextSteps.map((item) => (
            <article key={item.id} className="rounded-2xl border border-sf-navy/10 p-5">
              <h3 className="font-display text-xl font-semibold text-sf-navy">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-sf-text/80">{item.body}</p>
              <ExternalLink href={item.href} label={item.label} className="mt-4 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline" />
            </article>
          ))}
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 border-t border-sf-navy/10">
        <div className="container-page py-14 md:py-20">
          <h2 className="font-display text-3xl font-semibold text-sf-navy md:text-4xl">Frequently Asked Questions</h2>
          <div className="mt-8 divide-y divide-sf-navy/10 rounded-2xl border border-sf-navy/10">
            {dataFaq.map((item) => {
              const open = openFaq === item.id;
              const panelId = `data-faq-${item.id}`;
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
