import { useState } from 'react';
import { Link } from 'react-router-dom';
import AgentforceSubnav from '../components/agentforce/AgentforceSubnav.jsx';
import { howFaq, howHero, howNextSteps, howPromos, howStages, howTrust } from '../data/agentforceHow.js';

function TextLink({ item, className, style }) {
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

function Scene({ scene }) {
  if (scene === 'builder') {
    return (
      <div className="relative h-full min-h-72 overflow-hidden rounded-2xl bg-[#041e63] p-5 text-white" aria-hidden="true">
        <div className="mb-4 flex gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </div>
        <div className="rounded-xl bg-white/10 p-4">
          <p className="text-xs tracking-wide text-[#9fd4ff] uppercase">Agent Builder</p>
          <p className="mt-2 text-sm">When a case is opened, draft a reply from the knowledge article and the customer’s order history.</p>
        </div>
        <div className="mt-3 grid gap-2">
          <div className="h-8 rounded-lg bg-[#066afe]/80" />
          <div className="h-8 w-4/5 rounded-lg bg-white/15" />
          <div className="h-8 w-2/3 rounded-lg bg-[#04e1cb]/70" />
        </div>
      </div>
    );
  }
  if (scene === 'test') {
    return (
      <div className="relative h-full min-h-72 overflow-hidden rounded-2xl bg-white p-5 shadow-sm" aria-hidden="true">
        <p className="text-xs font-semibold tracking-wide text-[#032d60] uppercase">Testing Center</p>
        {['Greeting matches brand voice', 'Guardrail blocks off-topic reply', 'Order lookup returns the right case'].map((label, index) => (
          <div key={label} className="mt-3 flex items-center justify-between rounded-lg bg-[#f3f8ff] px-3 py-3 text-sm text-[#032d60]">
            <span>{label}</span>
            <span className={index === 2 ? 'text-[#b85c00]' : 'text-[#0b6b3a]'}>{index === 2 ? 'Review' : 'Pass'}</span>
          </div>
        ))}
      </div>
    );
  }
  if (scene === 'monitor') {
    return (
      <div className="relative h-full min-h-72 overflow-hidden rounded-2xl bg-white p-5 shadow-sm" aria-hidden="true">
        <p className="text-xs font-semibold tracking-wide text-[#032d60] uppercase">Command center</p>
        <div className="mt-6 flex h-36 items-end gap-3">
          {[40, 68, 52, 84, 73, 96].map((height) => (
            <div key={height} className="flex-1 rounded-t-md bg-[#066afe]" style={{ height: `${height}%` }} />
          ))}
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs text-[#032d60]">
          <div className="rounded-lg bg-[#eaf5fe] py-2">98% resolved</div>
          <div className="rounded-lg bg-[#eaf5fe] py-2">1.2s reply</div>
          <div className="rounded-lg bg-[#eaf5fe] py-2">12 sessions</div>
        </div>
      </div>
    );
  }
  if (scene === 'labs') {
    return (
      <div className="relative grid h-full min-h-56 place-items-center overflow-hidden rounded-2xl bg-[linear-gradient(145deg,#7a4dff,#066afe)]" aria-hidden="true">
        <div className="h-28 w-28 rounded-full border-8 border-white/70" />
        <div className="absolute h-12 w-12 rounded-full bg-[#04e1cb]" />
      </div>
    );
  }
  return (
    <div className="grid h-full min-h-56 grid-cols-2 gap-3" aria-hidden="true">
      {['Indeed', 'Heathrow', 'Equinox', 'Pearson'].map((name) => (
        <div key={name} className="grid place-items-center rounded-2xl bg-white/10 text-sm font-semibold">
          {name}
        </div>
      ))}
    </div>
  );
}

export default function AgentforceHow() {
  const [openTrust, setOpenTrust] = useState(howTrust.items[0].id);
  const [openFaq, setOpenFaq] = useState(howFaq[0].id);

  return (
    <div className="agentforce-page bg-white text-[#032d60]">
      <AgentforceSubnav />

      <section className="bg-[#066afe]">
        <div className="container-page grid items-center gap-10 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
          <div>
            <h1 className="font-display text-5xl leading-tight font-semibold md:text-7xl" style={{ color: '#ffffff' }}>
              {howHero.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/95">{howHero.body}</p>
            <TextLink item={howHero.cta} className="mt-6 inline-flex text-base font-semibold no-underline" style={{ color: '#ffffff' }} />
          </div>
          <Scene scene="builder" />
        </div>
      </section>

      {howStages.map((stage) => (
        <section key={stage.id} id={stage.id} className="bg-[linear-gradient(180deg,#e7f3fe_0%,#ffffff_100%)]">
          <div className="container-page grid items-center gap-10 py-16 lg:grid-cols-2">
            <div className={stage.image === 'right' ? 'lg:order-2' : ''}>
              <Scene scene={stage.scene} />
            </div>
            <div className={stage.image === 'right' ? 'lg:order-1' : ''}>
              <h2 className="font-display text-4xl leading-tight font-semibold" style={{ color: '#001e5b' }}>
                {stage.title}
              </h2>
              <p className="mt-4 text-lg leading-8 text-[#032d60]">{stage.body}</p>
              <TextLink item={stage} className="mt-5 inline-flex font-semibold no-underline" style={{ color: '#066afe' }} />
            </div>
          </div>
        </section>
      ))}

      <section className="bg-[linear-gradient(180deg,#e7f3fe_0%,#ffffff_70%)] py-16">
        <div className="container-page grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="font-display text-4xl font-semibold" style={{ color: '#032d60' }}>
              {howTrust.title}
            </h2>
            <p className="mt-4 text-lg leading-8">{howTrust.body}</p>
            <TextLink item={howTrust} className="mt-5 inline-flex font-semibold no-underline" style={{ color: '#066afe' }} />
          </div>
          <div>
            {howTrust.items.map((item) => {
              const open = openTrust === item.id;
              return (
                <div key={item.id} className="border-b border-[#c9d7e8]">
                  <h3>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-4 py-4 text-left text-xl font-semibold"
                      style={{ color: '#032d60' }}
                      aria-expanded={open}
                      onClick={() => setOpenTrust(open ? '' : item.id)}
                    >
                      {item.title}
                      <span aria-hidden="true">{open ? '−' : '+'}</span>
                    </button>
                  </h3>
                  {open ? <p className="pb-4 leading-7 text-[#032d60]">{item.body}</p> : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {howPromos.map((promo) => (
        <section key={promo.id} className="bg-[#032d60] text-white">
          <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <h2 className="font-display text-4xl font-semibold" style={{ color: '#ffffff' }}>
                {promo.title}
              </h2>
              <p className="mt-4 max-w-xl text-lg leading-8 text-white/90">{promo.body}</p>
              <TextLink item={promo} className="mt-5 inline-flex font-semibold no-underline" style={{ color: '#ffffff' }} />
            </div>
            <Scene scene={promo.scene} />
          </div>
        </section>
      ))}

      <section className="bg-[#f4f8fc] py-16">
        <div className="container-page">
          <h2 className="text-center font-display text-4xl font-semibold" style={{ color: '#001e5b' }}>
            Ready to take the next step with Agentforce?
          </h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {howNextSteps.map((item) => (
              <article key={item.id} className="rounded-2xl bg-white p-6 shadow-sm">
                <div className="mb-4 grid h-10 w-10 place-items-center rounded-full bg-[#e7f3fe] text-lg" aria-hidden="true" style={{ color: '#032d60' }}>
                  {item.id === 'build' ? '▷' : item.id === 'guidance' ? '☺' : '☎'}
                </div>
                <h3 className="font-display text-2xl font-semibold" style={{ color: '#023248' }}>
                  {item.title}
                </h3>
                <p className="mt-2 leading-7 text-[#032d60]">{item.body}</p>
                <TextLink item={item} className="mt-4 inline-flex font-semibold no-underline" style={{ color: '#066afe' }} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container-page">
          <h2 className="text-center font-display text-4xl font-semibold" style={{ color: '#001e5b' }}>
            Agentforce Frequently Asked Questions
          </h2>
          <div className="mx-auto mt-10 max-w-4xl">
            {howFaq.map((item) => {
              const open = openFaq === item.id;
              const panelId = `how-faq-${item.id}`;
              return (
                <div key={item.id} className="border-b border-[#d5dde8]">
                  <h3>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-4 py-4 text-left text-lg font-semibold"
                      style={{ color: '#032d60' }}
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => setOpenFaq(open ? '' : item.id)}
                    >
                      {item.question}
                      <span aria-hidden="true">{open ? '−' : '+'}</span>
                    </button>
                  </h3>
                  {open ? (
                    <div id={panelId} className="pb-4 leading-7 text-[#032d60]">
                      <p>{item.answer}</p>
                      {item.points ? (
                        <ul className="mt-3 list-disc space-y-2 pl-5">
                          {item.points.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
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
