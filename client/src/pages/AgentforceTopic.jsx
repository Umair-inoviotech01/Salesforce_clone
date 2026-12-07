import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import AgentforceSubnav from '../components/agentforce/AgentforceSubnav.jsx';
import { agentforceTopics } from '../data/agentforceTopics.js';

function Action({ item, className, style }) {
  const content = (
    <>
      {item.cta || item.label}
      {item.chevron ? <span aria-hidden="true"> ›</span> : null}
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

function Media({ video, image, alt }) {
  const [playing, setPlaying] = useState(false);
  if (video && playing) {
    return (
      <iframe
        title={alt || 'Agentforce video'}
        src={`https://play.vidyard.com/${video}.html?autoplay=1`}
        className="aspect-video w-full rounded-2xl bg-[#041e8c]"
        allow="autoplay; fullscreen"
        allowFullScreen
      />
    );
  }
  if (video) {
    return (
      <button type="button" className="relative block w-full" aria-label={`Play ${alt || 'video'}`} onClick={() => setPlaying(true)}>
        <img src={`https://play.vidyard.com/${video}.jpg`} alt={alt || ''} className="aspect-video w-full rounded-2xl object-cover" />
        <span className="absolute inset-0 grid place-items-center">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-black/70 text-2xl text-white">▶</span>
        </span>
      </button>
    );
  }
  if (!image) return null;
  return <img src={image} alt={alt || ''} className="w-full rounded-2xl object-cover" />;
}

function Points({ points }) {
  const [open, setOpen] = useState(points[0]?.title || '');
  return (
    <div className="mt-4">
      {points.map((point) => {
        const expanded = open === point.title;
        return (
          <div key={point.title} className="border-b border-[#d5dde8]">
            <h3>
              <button
                type="button"
                className="flex w-full items-center justify-between gap-4 py-3 text-left text-lg font-semibold"
                style={{ color: '#032d60' }}
                aria-expanded={expanded}
                onClick={() => setOpen(expanded ? '' : point.title)}
              >
                {point.title}
                <span aria-hidden="true">{expanded ? '−' : '+'}</span>
              </button>
            </h3>
            {expanded ? <p className="pb-3 leading-7">{point.body}</p> : null}
          </div>
        );
      })}
    </div>
  );
}

function FeaturePicker({ feature }) {
  const [active, setActive] = useState(0);
  const item = feature.items[active];
  return (
    <section className="bg-[#001639] py-16 text-white md:py-20">
      <div className="container-page">
        <h2 className="max-w-3xl text-4xl leading-tight md:text-5xl" style={{ color: '#ffffff' }}>
          {feature.title}
        </h2>
        <div className="mt-10 grid items-center gap-8 lg:grid-cols-[16rem_minmax(0,1fr)_minmax(0,1.15fr)]">
          <ul className="border-l border-white/20">
            {feature.items.map((entry, index) => {
              const selected = index === active;
              return (
                <li key={entry.title}>
                  <button
                    type="button"
                    className="block w-full border-l-2 px-4 py-3 text-left text-base leading-6"
                    style={{
                      marginLeft: '-1px',
                      borderColor: selected ? '#04e1cb' : 'transparent',
                      color: selected ? '#04e1cb' : '#ffffff',
                    }}
                    aria-pressed={selected}
                    onClick={() => setActive(index)}
                  >
                    {entry.title}
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="text-lg leading-8" style={{ color: '#ffffff' }}>
            {item.body}
          </p>
          <img src={feature.image} alt={feature.alt} className="w-full rounded-3xl" />
        </div>
      </div>
    </section>
  );
}

function LogoRail({ logos }) {
  const scroller = useRef(null);
  const move = (direction) => {
    scroller.current?.scrollBy({ left: direction * 280, behavior: 'smooth' });
  };
  return (
    <section className="bg-[#001639] pb-16 text-white">
      <div className="container-page">
        <h2 className="text-center text-4xl md:text-5xl" style={{ color: '#ffffff' }}>
          Look who’s talking
        </h2>
        <div className="relative mt-8">
          <button type="button" aria-label="Previous logos" className="absolute top-1/2 left-0 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-xl" style={{ color: '#ffffff' }} onClick={() => move(-1)}>
            ‹
          </button>
          <ul ref={scroller} className="flex gap-4 overflow-x-auto scroll-smooth px-12 pb-2 [scrollbar-width:none]">
            {logos.map((logo) => (
              <li key={logo.name} className="grid h-24 w-52 shrink-0 place-items-center rounded-2xl bg-white px-4">
                <img src={logo.src} alt={`${logo.name} logo`} className="max-h-14 w-full object-contain" />
              </li>
            ))}
          </ul>
          <button type="button" aria-label="Next logos" className="absolute top-1/2 right-0 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-xl" style={{ color: '#ffffff' }} onClick={() => move(1)}>
            ›
          </button>
        </div>
      </div>
    </section>
  );
}

function StoryCards({ cards }) {
  return (
    <section
      className="relative overflow-hidden bg-[#0250d9] bg-cover py-20"
      style={{ backgroundImage: 'url(https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/07/stars.png)' }}
    >
      <svg viewBox="0 0 1440 72" className="absolute top-0 left-0 w-full" aria-hidden="true">
        <path d="M0 0h1440v18C980 72 460 72 0 18V0Z" fill="#001639" />
      </svg>
      <div className="container-page relative">
        <h2 className="text-center text-4xl md:text-5xl" style={{ color: '#ffffff' }}>
          Go further with Agentforce Voice
        </h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {cards.map((card) => (
            <article key={card.title} className="flex flex-col rounded-2xl p-3" style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}>
              <img src={card.image} alt={card.alt} className="h-40 w-full rounded-xl object-cover" />
              <p className="mt-4 px-2 text-sm font-bold" style={{ color: '#9fd6ff' }}>
                {card.kicker}
              </p>
              <h3 className="mt-2 px-2 text-xl leading-7" style={{ color: '#ffffff' }}>
                {card.title}
              </h3>
              <p className="mt-3 flex-1 px-2 text-sm leading-6" style={{ color: '#ffffff' }}>
                {card.body}
              </p>
              <Action
                item={{ ...card, label: card.cta }}
                className="mt-4 px-2 pb-2 text-sm font-bold no-underline"
                style={{ color: '#ffffff' }}
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Block({ block }) {
  return (
    <section className="bg-[linear-gradient(0deg,#eaf5fe_-6.8%,#cfe9fe_99%)]">
      <div className="container-page grid items-center gap-10 py-14 lg:grid-cols-2">
        <img
          src={block.image}
          alt={block.alt}
          className={`w-full rounded-3xl object-cover ${block.side === 'right' ? 'lg:order-2' : ''}`}
        />
        <div className={block.side === 'right' ? 'lg:order-1' : ''}>
          <h2 className="text-3xl leading-tight md:text-4xl" style={{ color: '#001e5b' }}>
            {block.title}
          </h2>
          {block.body ? <p className="mt-4 text-lg leading-8">{block.body}</p> : null}
          {block.points ? <Points points={block.points} /> : null}
        </div>
      </div>
    </section>
  );
}

function Faq({ items }) {
  const [open, setOpen] = useState(items[0]?.q || '');
  return (
    <section className="bg-white py-16">
      <div className="container-page max-w-3xl">
        <h2 className="text-center text-4xl" style={{ color: '#001e5b' }}>
          Frequently asked questions
        </h2>
        <div className="mt-8">
          {items.map((item) => {
            const expanded = open === item.q;
            return (
              <div key={item.q} className="border-b border-[#d5dde8]">
                <h3>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 py-4 text-left text-lg"
                    style={{ color: '#032d60' }}
                    aria-expanded={expanded}
                    onClick={() => setOpen(expanded ? '' : item.q)}
                  >
                    {item.q}
                    <span aria-hidden="true">{expanded ? '−' : '+'}</span>
                  </button>
                </h3>
                {expanded ? <p className="pb-4 leading-7">{item.a}</p> : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function AgentforceTopic({ topic }) {
  const page = agentforceTopics[topic];
  const dark = page.dark;
  const center = page.layout === 'center';
  const ink = dark ? '#ffffff' : '#032d60';
  const layers = [page.backgroundImage ? `url(${page.backgroundImage})` : null, page.backgroundGradient].filter(Boolean);

  return (
    <div className="agentforce-page bg-white text-[#032d60]">
      <AgentforceSubnav />
      <section
        className="relative overflow-hidden bg-[#032d60] bg-cover bg-center"
        style={{
          backgroundColor: page.background || '#032d60',
          backgroundImage: layers.join(', ') || undefined,
        }}
      >
        <div className={`container-page items-center gap-10 py-16 lg:py-20 ${center ? 'mx-auto max-w-4xl text-center' : 'grid lg:grid-cols-2'}`}>
          <div>
            {page.eyebrow ? (
              <p
                className={page.eyebrowPill ? 'mb-4 inline-flex rounded-full border px-3 py-1 text-xs font-bold tracking-wide uppercase' : 'mb-3 text-sm font-bold'}
                style={page.eyebrowPill ? { color: '#04e1cb', borderColor: 'rgba(4, 225, 203, 0.3)', backgroundColor: 'rgba(4, 225, 203, 0.1)' } : { color: ink }}
              >
                {page.eyebrow}
              </p>
            ) : null}
            <h1
              className="text-4xl leading-tight md:text-6xl"
              style={page.titleGradient
                ? { backgroundImage: page.titleGradient, WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent', color: 'transparent' }
                : { color: ink }}
            >
              {page.title}
            </h1>
            {page.body ? (
              <p className={`mt-6 text-lg leading-8 ${center ? 'mx-auto max-w-2xl' : 'max-w-xl'}`} style={{ color: ink }}>
                {page.body}
              </p>
            ) : null}
            {page.cta || page.secondary ? (
              <div className={`mt-8 flex flex-wrap gap-3 ${center ? 'justify-center' : ''}`}>
                {page.cta ? (
                  <Action
                    item={page.cta}
                    className="inline-flex rounded-full border px-6 py-2.5 text-base font-bold no-underline"
                    style={{ color: ink, borderColor: ink }}
                  />
                ) : null}
                {page.secondary ? (
                  <Action
                    item={{ ...page.secondary, cta: page.secondary.label }}
                    className="inline-flex rounded-full border px-6 py-2.5 text-base font-bold no-underline"
                    style={{ color: ink, borderColor: ink }}
                  />
                ) : null}
              </div>
            ) : null}
          </div>
          {center ? null : <Media video={page.video} image={page.image} alt={page.alt || page.title} />}
        </div>
      </section>

      {page.intro ? (
        <section className="bg-white py-16">
          <div className="container-page max-w-4xl text-center">
            <h2 className="font-display text-4xl leading-tight font-semibold" style={{ color: '#001e5b' }}>
              {page.intro.title}
            </h2>
            <p className="mt-5 text-lg leading-8">{page.intro.body}</p>
          </div>
        </section>
      ) : null}

      {page.blocks?.map((block) => <Block key={block.title} block={block} />)}
      {page.feature ? <FeaturePicker feature={page.feature} /> : null}
      {page.logos && page.logoStyle === 'rail' ? <LogoRail logos={page.logos} /> : null}
      {page.logos && page.logoStyle !== 'rail' ? (
        <section className="bg-white py-10">
          <div className="container-page">
            <h2 className="text-center text-3xl" style={{ color: '#001e5b' }}>
              Look who’s talking
            </h2>
            <ul className="mt-8 flex flex-wrap items-center justify-center gap-4">
              {page.logos.map((logo) => (
                <li key={logo.name} className="grid h-20 w-36 place-items-center rounded-xl bg-white px-3">
                  <img src={logo.src} alt={`${logo.name} logo`} className="max-h-12 w-full object-contain" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
      {page.laterBlocks?.map((block) => <Block key={block.title} block={block} />)}
      {page.cards && page.cardStyle === 'resources' ? <StoryCards cards={page.cards} /> : null}
      {page.cards && page.cardStyle !== 'resources' ? (
        <section className="bg-[#f4f8fc] py-16">
          <div className="container-page grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {page.cards.map((card) => (
              <article key={card.title} className="overflow-hidden rounded-2xl bg-white shadow-sm">
                <img src={card.image} alt={card.alt} className="h-48 w-full object-cover" />
                <h3 className="p-5 text-xl" style={{ color: '#032d60' }}>
                  {card.title}
                </h3>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {page.promo ? (
        <section className="bg-[#032d60]">
          <div className="container-page grid items-center gap-8 py-14 lg:grid-cols-2">
            <div>
              <h2 className="text-4xl" style={{ color: '#ffffff' }}>
                {page.promo.title}
              </h2>
              <p className="mt-4 text-lg leading-8" style={{ color: '#ffffff' }}>
                {page.promo.body}
              </p>
              <Action
                item={{ ...page.promo, label: page.promo.cta, chevron: true }}
                className="mt-6 inline-flex font-bold no-underline"
                style={{ color: '#ffffff' }}
              />
            </div>
            <img src={page.promo.image} alt="" className="w-full rounded-3xl object-cover" />
          </div>
        </section>
      ) : null}

      <section className="bg-white py-16">
        <div className="container-page">
          <h2 className="text-center text-4xl" style={{ color: '#001e5b' }}>
            Ready to take the next step with Agentforce?
          </h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {page.nextSteps.map((item) => (
              <article key={item.id} className="rounded-2xl bg-[#f4f8fc] p-6">
                <img src={item.icon} alt="" className="mb-4 h-10 w-10" />
                <h3 className="font-display text-2xl font-semibold" style={{ color: '#023248' }}>
                  {item.title}
                </h3>
                <p className="mt-2 leading-7">{item.body}</p>
                <Action item={{ ...item, chevron: true }} className="mt-4 inline-flex font-semibold no-underline" style={{ color: '#066afe' }} />
              </article>
            ))}
          </div>
        </div>
      </section>
      {page.faq ? <Faq items={page.faq} /> : null}
    </div>
  );
}
