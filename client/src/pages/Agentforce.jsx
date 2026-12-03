import { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button.jsx';
import {
  agentforceFaq,
  agentforceHero,
  agentforceNextSteps,
  agentforceOutcomes,
  agentforceOutcomesIntro,
  agentforcePillars,
  agentforcePlatform,
  agentforceResources,
  agentforceWays,
} from '../data/agentforcePage.js';

function ActionLink({ item, className = '' }) {
  if (item.external) {
    return (
      <a href={item.href} className={className} target="_blank" rel="noreferrer">
        {item.cta || item.label}
      </a>
    );
  }
  return (
    <Link to={item.href} className={className}>
      {item.cta || item.label}
    </Link>
  );
}

export default function Agentforce() {
  const [wayId, setWayId] = useState(agentforceWays[0].id);
  const [pillarId, setPillarId] = useState(agentforcePillars[0].id);
  const [openFaq, setOpenFaq] = useState(
    () => agentforceFaq.find((item) => item.defaultOpen)?.id ?? agentforceFaq[0].id,
  );
  const [imageOk, setImageOk] = useState(true);
  const way = agentforceWays.find((item) => item.id === wayId) ?? agentforceWays[0];
  const pillar = agentforcePillars.find((item) => item.id === pillarId) ?? agentforcePillars[0];

  return (
    <div className="bg-white">
      <section className="bg-sf-navy text-white">
        <div className="container-page grid items-center gap-10 py-16 md:py-24 lg:grid-cols-2">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-sf-teal/40 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-sf-teal">
              <span className="h-1.5 w-1.5 rounded-full bg-sf-teal" aria-hidden="true" />
              {agentforceHero.eyebrow}
            </p>
            <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight md:text-6xl">
              <span className="block text-sf-teal">{agentforceHero.titleLead}</span>
              <span className="mt-1 block">{agentforceHero.titleRest}</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-white/85 md:text-lg">{agentforceHero.body}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button as="a" href={agentforceHero.primary.href} target="_blank" rel="noreferrer" variant="light">
                {agentforceHero.primary.label}
              </Button>
              <Button as={Link} to={agentforceHero.secondary.href} variant="ghost">
                {agentforceHero.secondary.label}
              </Button>
            </div>
          </div>
          {imageOk && (
            <img
              src={agentforceHero.image.src}
              alt={agentforceHero.image.alt}
              className="w-full rounded-2xl border border-white/10 bg-white/5 shadow-lg"
              onError={() => setImageOk(false)}
            />
          )}
        </div>
      </section>

      <section id="ways" className="scroll-mt-24 bg-sf-wash">
        <div className="container-page py-14 md:py-20">
          <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">Explore what's new</p>
          <h2 className="mt-2 max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
            Five new ways to put agents to work
          </h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
            <div
              role="tabpanel"
              id={`way-panel-${way.id}`}
              aria-labelledby={`way-tab-${way.id}`}
              className="rounded-3xl bg-sf-navy p-6 text-white md:p-10"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-sf-teal">{way.eyebrow}</p>
              <h3 className="mt-3 font-display text-2xl font-semibold md:text-3xl">{way.title}</h3>
              <p className="mt-4 max-w-2xl text-base leading-7 text-white/85">{way.body}</p>
            </div>
            <div role="tablist" aria-label="Ways to put agents to work" className="flex flex-col gap-2">
              {agentforceWays.map((item) => {
                const selected = item.id === way.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    id={`way-tab-${item.id}`}
                    aria-selected={selected}
                    aria-controls={`way-panel-${item.id}`}
                    className={`rounded-xl px-4 py-3 text-left text-sm font-semibold transition ${
                      selected ? 'bg-sf-navy text-white' : 'bg-white text-sf-navy hover:bg-white/70'
                    }`}
                    onClick={() => setWayId(item.id)}
                  >
                    {item.title}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section id="proof" className="scroll-mt-24">
        <div className="container-page py-14 md:py-20">
          <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
            Over 18K companies already run on Agentforce. Join them.
          </h2>
          <div role="tablist" aria-label="Agentforce stories" className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {agentforcePillars.map((item) => {
              const selected = item.id === pillar.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`pillar-tab-${item.id}`}
                  aria-selected={selected}
                  aria-controls="pillar-panel"
                  className={`rounded-2xl border px-4 py-4 text-left text-sm font-semibold ${
                    selected
                      ? 'border-sf-navy bg-sf-navy text-white'
                      : 'border-sf-navy/10 bg-white text-sf-navy hover:border-sf-blue-bright/40'
                  }`}
                  onClick={() => setPillarId(item.id)}
                >
                  {item.title}
                </button>
              );
            })}
          </div>
          <div
            role="tabpanel"
            id="pillar-panel"
            aria-labelledby={`pillar-tab-${pillar.id}`}
            className="mt-4 rounded-3xl bg-sf-wash p-6 md:p-10"
          >
            <h3 className="font-display text-2xl font-semibold text-sf-navy">{pillar.title}</h3>
            <p className="mt-3 max-w-2xl text-base leading-7 text-sf-text/85">{pillar.body}</p>
            <ActionLink item={pillar} className="mt-5 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline" />
          </div>
        </div>
      </section>

      <section id="outcomes" className="scroll-mt-24 border-t border-sf-navy/10 bg-sf-wash">
        <div className="container-page py-14 md:py-20">
          <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
            {agentforceOutcomesIntro.title}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-sf-text/85">{agentforceOutcomesIntro.body}</p>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {agentforceOutcomes.map((item) => (
              <article key={item.id} className="rounded-2xl bg-white p-5 shadow-sm">
                <h3 className="font-display text-lg font-semibold text-sf-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-sf-text/80">{item.body}</p>
                <p className="mt-4 text-sm font-semibold text-sf-blue-deep">Benefit: {item.benefit}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="platform" className="scroll-mt-24">
        <div className="container-page py-14 md:py-20">
          <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
            Learn more about the Agentforce Platform.
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {agentforcePlatform.map((item) => (
              <article key={item.id} className="flex flex-col rounded-2xl border border-sf-navy/10 p-5">
                <h3 className="font-display text-lg font-semibold text-sf-navy">{item.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-sf-text/80">{item.body}</p>
                <Link
                  to={`/preview/agentforce/${item.id}`}
                  className="mt-4 text-sm font-semibold text-sf-blue-bright hover:underline"
                >
                  Learn more
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="resources" className="scroll-mt-24 bg-sf-navy text-white">
        <div className="container-page py-14 md:py-20">
          <h2 className="font-display text-3xl font-semibold md:text-4xl">Unlock your Agentforce potential.</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {agentforceResources.map((item) => (
              <article key={item.id} className="flex flex-col rounded-2xl bg-white/10 p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-sf-teal">{item.kind}</p>
                <h3 className="mt-2 font-display text-lg font-semibold">{item.title}</h3>
                <ActionLink item={item} className="mt-4 text-sm font-semibold text-sf-teal hover:underline" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <h2 className="max-w-3xl font-display text-3xl font-semibold text-sf-navy md:text-4xl">
          Ready to take the next step with Agentforce?
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {agentforceNextSteps.map((item) => (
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
            Agentforce Frequently Asked Questions
          </h2>
          <div className="mt-8 divide-y divide-sf-navy/10 rounded-2xl border border-sf-navy/10 bg-white">
            {agentforceFaq.map((item) => {
              const open = openFaq === item.id;
              const panelId = `agentforce-faq-${item.id}`;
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
