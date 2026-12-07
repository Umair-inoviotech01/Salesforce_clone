import { useState } from 'react';
import { Link } from 'react-router-dom';
import AgentforceSubnav from '../components/agentforce/AgentforceSubnav.jsx';
import {
  agentforceFaq,
  agentforceHero,
  agentforceLogos,
  agentforceNextSteps,
  agentforceOutcomes,
  agentforceOutcomesIntro,
  agentforcePillars,
  agentforcePlatform,
  agentforceResources,
  agentforceWays,
} from '../data/agentforcePage.js';

function ActionLink({ item, className = '', style }) {
  const content = (
    <>
      {item.cta || item.label}
      <span aria-hidden="true"> ›</span>
    </>
  );
  if (item.external) {
    return (
      <a href={item.href} className={className} style={style} target="_blank" rel="noreferrer">
        {content}
      </a>
    );
  }
  return (
    <Link to={item.href} className={className} style={style}>
      {content}
    </Link>
  );
}

function WayArt() {
  return (
    <div className="relative h-full min-h-56 overflow-hidden bg-[linear-gradient(180deg,#7ecbff_0%,#d7f3ff_42%,#7ddea0_42%,#2f9e57_100%)]" aria-hidden="true">
      <div className="absolute top-6 left-8 h-8 w-8 rotate-12 rounded-md bg-[#7aa6ff]" />
      <div className="absolute top-14 right-10 h-6 w-6 rounded-full bg-[#9b7bff]" />
      <svg viewBox="0 0 320 180" className="absolute inset-x-0 bottom-8 mx-auto h-28 w-56">
        <path d="M10 120c40-50 70-50 100 0s70 50 110 0 60-40 90-10" fill="none" stroke="#ffffff" strokeWidth="10" />
      </svg>
      <div className="absolute top-10 left-1/2 grid h-24 w-24 -translate-x-1/2 place-items-center rounded-full bg-white shadow-lg">
        <div className="h-14 w-14 rounded-full bg-[#16325c]">
          <div className="flex h-full items-center justify-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#7ecbff]" />
            <span className="h-2 w-2 rounded-full bg-[#7ecbff]" />
          </div>
        </div>
      </div>
    </div>
  );
}

function SlideRow({ items, index, setIndex, renderItem, label }) {
  const max = Math.max(items.length - 1, 1);
  const progress = ((index + 1) / items.length) * 100;

  return (
    <div>
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-300"
          style={{ transform: `translateX(-${index * 78}%)` }}
        >
          {items.map((item) => (
            <div key={item.id} className="w-[78%] shrink-0 pr-4 sm:w-[46%] lg:w-[32%]">
              {renderItem(item)}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-5 flex items-center gap-4">
        <div className="h-1 flex-1 rounded-full bg-white/25" aria-hidden="true">
          <div className="h-1 rounded-full bg-white" style={{ width: `${progress}%` }} />
        </div>
        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-full border border-white/40 text-white hover:bg-white/10"
          aria-label={`Next ${label}`}
          onClick={() => setIndex((current) => (current + 1) % items.length)}
        >
          ›
        </button>
      </div>
      <span className="sr-only">Slide {index + 1} of {max + 1}</span>
    </div>
  );
}

export default function Agentforce() {
  const [wayId, setWayId] = useState(agentforceWays[0].id);
  const [pillarId, setPillarId] = useState(agentforcePillars[0].id);
  const [outcomeIndex, setOutcomeIndex] = useState(0);
  const [platformIndex, setPlatformIndex] = useState(0);
  const [resourceIndex, setResourceIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState('');
  const way = agentforceWays.find((item) => item.id === wayId) ?? agentforceWays[0];

  return (
    <div className="agentforce-page bg-[#03124d] text-white">
      <AgentforceSubnav />

      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_70%_20%,#0b4ec8_0%,#041448_55%,#020b2e_100%)]">
        <div className="pointer-events-none absolute top-16 left-[18%] h-3 w-3 rotate-45 bg-[#7ecbff]" aria-hidden="true" />
        <div className="pointer-events-none absolute top-28 left-[8%] h-2 w-2 rounded-full bg-[#f5c542]" aria-hidden="true" />
        <div className="container-page py-20 md:py-28">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#04e1cb] px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-[#04e1cb] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#04e1cb]" aria-hidden="true" />
            {agentforceHero.eyebrow}
          </p>
          <h1 className="mt-8 max-w-3xl font-display text-5xl leading-none font-semibold tracking-[-0.03em] md:text-7xl">
            <span className="block border-b-4 border-[#04e1cb] pb-2 text-[#04e1cb]" style={{ color: '#04e1cb' }}>
              {agentforceHero.titleLead}
            </span>
            <span className="mt-3 block" style={{ color: '#ffffff' }}>
              {agentforceHero.titleRest}
            </span>
          </h1>
          <p className="mt-8 max-w-xl text-base leading-7 text-white/90 md:text-lg">{agentforceHero.body}</p>
          <a
            href={agentforceHero.primary.href}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#04e1cb] bg-[#041033] px-5 py-3 text-sm font-semibold no-underline hover:bg-[#08205a]"
            style={{ color: '#ffffff' }}
          >
            {agentforceHero.primary.label}
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      <section id="ways" className="scroll-mt-28 bg-[#071a62] py-16 md:py-20">
        <div className="container-page">
          <h2 className="text-center font-display text-4xl font-semibold md:text-5xl" style={{ color: '#ffffff' }}>
            Five new ways to put agents to work
          </h2>
          <div className="mt-6 text-center">
            <a
              href="#ways"
              className="inline-flex rounded-full border border-white/30 bg-[#041448] px-4 py-2 text-sm font-semibold no-underline"
              style={{ color: '#ffffff' }}
            >
              Check out what&apos;s new
            </a>
          </div>
          <article className="mt-8 overflow-hidden rounded-3xl border border-white/10 bg-[#0a2268] shadow-xl lg:grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <WayArt />
            <div className="p-6 md:p-10">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#04e1cb] uppercase">{way.eyebrow}</p>
              <h3 className="mt-3 font-display text-3xl font-semibold md:text-4xl" style={{ color: '#ffffff' }}>{way.title}</h3>
              <p className="mt-4 max-w-xl text-base leading-7 text-white/85">{way.body}</p>
            </div>
          </article>
          <div role="tablist" aria-label="Ways to put agents to work" className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
            {agentforceWays.map((item) => {
              const selected = item.id === way.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={`rounded-xl px-3 py-3 text-left text-sm font-semibold ${selected ? 'bg-[#16398a] text-white' : 'bg-[#0a2268] text-white/80 hover:bg-[#12307a]'}`}
                  onClick={() => setWayId(item.id)}
                >
                  {item.title}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section id="logos" className="scroll-mt-28 bg-[#071a62] pb-16">
        <div className="container-page">
          <h2 className="mx-auto max-w-3xl text-center font-display text-4xl font-semibold md:text-5xl" style={{ color: '#ffffff' }}>
            Over 18K companies already run on Agentforce. Join them.
          </h2>
          <div className="mt-8 flex gap-3 overflow-x-auto pb-3">
            {agentforceLogos.map((name) => (
              <div key={name} className="grid h-16 min-w-40 shrink-0 place-items-center rounded-xl bg-white px-4 text-lg font-semibold" style={{ color: '#032d60' }}>
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="why" className="scroll-mt-28 bg-[#08206e] py-16">
        <div className="container-page grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {agentforcePillars.map((item) => {
            const open = item.id === pillarId;
            return (
              <article key={item.id} className={`rounded-2xl p-5 ${open ? 'bg-[#1b6dff]' : 'bg-[#07184f]'}`}>
                <div className="flex items-start justify-between gap-3">
                  <h2 className="font-display text-xl font-semibold" style={{ color: open ? '#ffffff' : '#04e1cb' }}>
                    {item.title}
                  </h2>
                  {open ? null : (
                    <button
                      type="button"
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/40 text-lg"
                      aria-label={`Open ${item.title}`}
                      onClick={() => setPillarId(item.id)}
                    >
                      +
                    </button>
                  )}
                </div>
                {open ? (
                  <>
                    <p className="mt-4 text-sm leading-6 text-white/95">{item.body}</p>
                    <ActionLink item={item} className="mt-6 inline-flex text-sm font-semibold no-underline" style={{ color: '#ffffff' }} />
                  </>
                ) : null}
              </article>
            );
          })}
        </div>
      </section>

      <section id="how" className="scroll-mt-28 bg-[#08206e] py-8">
        <div className="container-page">
          <h2 className="text-center font-display text-4xl font-semibold" style={{ color: '#ffffff' }}>
            {agentforceOutcomesIntro.title}
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-center text-sm leading-6 text-white/80 md:text-base">{agentforceOutcomesIntro.body}</p>
        </div>
      </section>

      <section id="outcomes" className="scroll-mt-28 bg-[#08206e] pb-16">
        <div className="container-page">
          <SlideRow
            items={agentforceOutcomes}
            index={outcomeIndex}
            setIndex={setOutcomeIndex}
            label="outcome"
            renderItem={(item) => (
              <article className="h-full rounded-2xl bg-[#1b4fd6] p-4">
                <div className="mb-4 h-36 rounded-xl bg-[#d7ecff]" aria-hidden="true">
                  <div className="m-4 h-20 rounded-lg bg-white/80" />
                </div>
                <h3 className="font-display text-xl font-semibold" style={{ color: '#ffffff' }}>{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/90">{item.body}</p>
                <p className="mt-4 text-sm text-white/90">Benefit: {item.benefit}</p>
              </article>
            )}
          />
        </div>
      </section>

      <section id="platform" className="scroll-mt-28 bg-[#0a3ec8] py-16">
        <div className="container-page">
          <h2 className="font-display text-4xl font-semibold" style={{ color: '#ffffff' }}>
            Learn more about the Agentforce Platform.
          </h2>
          <div className="mt-8">
            <SlideRow
              items={agentforcePlatform}
              index={platformIndex}
              setIndex={setPlatformIndex}
              label="platform topic"
              renderItem={(item) => (
                <article className="flex h-full min-h-52 flex-col rounded-2xl bg-[#1b5fe0] p-5">
                  <h3 className="font-display text-xl font-semibold" style={{ color: '#ffffff' }}>{item.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-white/90">{item.body}</p>
                  <Link to={`/products/agentforce#${item.id}`} className="mt-4 text-sm font-semibold no-underline" style={{ color: '#ffffff' }}>
                    Learn more ›
                  </Link>
                </article>
              )}
            />
          </div>

          <article className="mt-10 grid items-center gap-6 rounded-[2rem] border border-[#7ecbff]/40 bg-[#06164a] p-6 md:grid-cols-[16rem_minmax(0,1fr)] md:p-10">
            <div className="relative h-44 overflow-hidden rounded-2xl bg-[#0b2f86]" aria-hidden="true">
              <div className="absolute top-6 left-6 h-16 w-16 rounded-full bg-[#7ecbff]/40" />
              <div className="absolute right-6 bottom-6 h-20 w-20 rounded-full bg-[#1b6dff]/50" />
              <div className="absolute top-10 right-10 h-10 w-24 rounded-full border-4 border-[#f5c542]" />
            </div>
            <div>
              <h3 className="font-display text-3xl font-semibold md:text-4xl" style={{ color: '#ffffff' }}>
                Salesforce Is a Leader in Agentic AI Platforms
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-6 text-white/85">
                Discover Salesforce&apos;s position in the IDC MarketScape: Worldwide Agentic AI Platforms 2025 Vendor Assessment.
              </p>
              <a
                href="https://www.salesforce.com/news/stories/idc-marketscape-agentic-ai/"
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex rounded-full border border-white/50 px-4 py-2 text-sm font-semibold no-underline"
                style={{ color: '#ffffff' }}
              >
                Get the excerpt ›
              </a>
            </div>
          </article>

          <article className="mt-6 grid items-center gap-6 rounded-[2rem] bg-[#08206e] p-6 md:grid-cols-[minmax(0,1fr)_16rem] md:p-10">
            <div>
              <h3 className="font-display text-3xl font-semibold" style={{ color: '#ffffff' }}>The #1 Leader by G2 for:</h3>
              <ul className="mt-4 space-y-2 text-sm text-white/90">
                {['AI Agents', 'AI Customer Support Agents', 'AI Agent Builders', 'Conversational Interface Agents'].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#04e1cb]" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href="https://www.g2.com/products/salesforce-agentforce/reviews"
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex rounded-full border border-white/50 px-4 py-2 text-sm font-semibold no-underline"
                style={{ color: '#ffffff' }}
              >
                Read the reviews ›
              </a>
            </div>
            <div className="grid h-40 place-items-center rounded-2xl bg-white text-5xl font-semibold" style={{ color: '#ff492c' }} aria-hidden="true">
              G2
            </div>
          </article>
        </div>
      </section>

      <section id="resources" className="scroll-mt-28 bg-[#0b5fff] py-16">
        <div className="container-page">
          <h2 className="font-display text-4xl font-semibold" style={{ color: '#ffffff' }}>
            Unlock your Agentforce potential.
          </h2>
          <div className="mt-8">
            <SlideRow
              items={agentforceResources}
              index={resourceIndex}
              setIndex={setResourceIndex}
              label="resource"
              renderItem={(item) => (
                <article className="overflow-hidden rounded-2xl bg-[#07184f]">
                  <div className={`h-36 ${item.id === 'grown-ups' ? 'bg-[#f5c542]' : item.id === 'practical' ? 'bg-[#7ecbff]' : 'bg-[#8fd0c6]'}`} aria-hidden="true" />
                  <div className="p-5">
                    <p className="text-xs font-semibold tracking-wide text-white/70 uppercase">{item.kind}</p>
                    <h3 className="mt-2 font-display text-xl font-semibold" style={{ color: '#ffffff' }}>{item.title}</h3>
                    <ActionLink item={item} className="mt-4 inline-flex text-sm font-semibold no-underline" style={{ color: '#ffffff' }} />
                  </div>
                </article>
              )}
            />
          </div>
        </div>
      </section>

      <section className="bg-[#0b5fff] pb-16">
        <div className="container-page">
          <h2 className="text-center font-display text-4xl font-semibold" style={{ color: '#ffffff' }}>
            Ready to take the next step with Agentforce?
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {agentforceNextSteps.map((item) => (
              <article key={item.id} className="rounded-2xl bg-[#4d8dff] p-6">
                <div className="mb-4 grid h-10 w-10 place-items-center rounded-full border border-white/70 text-lg" aria-hidden="true">
                  {item.id === 'build' ? '▷' : item.id === 'guidance' ? '☺' : '☎'}
                </div>
                <h3 className="font-display text-2xl font-semibold" style={{ color: '#ffffff' }}>{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/90">{item.body}</p>
                <ActionLink item={item} className="mt-4 inline-flex text-sm font-semibold no-underline" style={{ color: '#ffffff' }} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-28 bg-[#066afe] py-16">
        <div className="container-page">
          <h2 className="text-center font-display text-4xl font-semibold" style={{ color: '#ffffff' }}>
            Agentforce Frequently Asked Questions
          </h2>
          <div className="mx-auto mt-10 max-w-5xl">
            {agentforceFaq.map((item) => {
              const open = openFaq === item.id;
              const panelId = `agentforce-faq-${item.id}`;
              return (
                <div key={item.id} className="border-b border-white/70">
                  <h3>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-4 py-4 text-left text-lg font-semibold"
                      style={{ color: '#ffffff' }}
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => setOpenFaq(open ? '' : item.id)}
                    >
                      {item.question}
                      <span aria-hidden="true">{open ? '−' : '+'}</span>
                    </button>
                  </h3>
                  {open ? (
                    <p id={panelId} className="pb-4 text-sm leading-6 text-white/90 md:text-base">
                      {item.answer}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
