import { useState } from 'react';
import { Link } from 'react-router-dom';
import AgentforceSubnav from '../components/agentforce/AgentforceSubnav.jsx';
import {
  whyFaq,
  whyHero,
  whyHeroVideo,
  whyIntro,
  whyLibrary,
  whyMedia,
  whyNextSteps,
  whyStages,
} from '../data/agentforceWhy.js';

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

function HeroVideo() {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        title={whyHeroVideo.title}
        src={whyHeroVideo.embed}
        className="aspect-video w-full rounded-2xl bg-[#041e8c]"
        allow="autoplay; fullscreen"
        allowFullScreen
      />
    );
  }

  return (
    <button
      type="button"
      className="block w-full"
      aria-label="Play Why Agentforce video"
      onClick={() => setPlaying(true)}
    >
      <img src={whyHeroVideo.thumbnail} alt="Why Agentforce video" className="w-full rounded-2xl" />
    </button>
  );
}

function StackAnimation() {
  return (
    <video
      className="mx-auto w-full max-w-5xl"
      poster={whyMedia.poster}
      autoPlay
      muted
      loop
      playsInline
      aria-label="Why Agentforce animation"
    >
      <source src={whyMedia.videoWebm} type="video/webm" />
      <source src={whyMedia.videoMp4} type="video/mp4" />
    </video>
  );
}

export default function AgentforceWhy() {
  const [openFaq, setOpenFaq] = useState(whyFaq[0].id);

  return (
    <div className="agentforce-page bg-white text-[#032d60]">
      <AgentforceSubnav />

      <section
        className="relative overflow-hidden bg-[#066afe] bg-cover bg-center"
        style={{ backgroundImage: `url(${whyMedia.hero})` }}
      >
        <div className="container-page grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-20">
          <div>
            <h1 className="font-display text-5xl leading-tight font-semibold md:text-6xl" style={{ color: '#ffffff' }}>
              {whyHero.title}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/95">{whyHero.body}</p>
            <Link
              to={whyHero.cta.href}
              className="mt-8 inline-flex rounded-full border border-white px-6 py-2.5 text-base font-semibold no-underline hover:bg-white/10"
              style={{ color: '#ffffff' }}
            >
              {whyHero.cta.label}
            </Link>
          </div>
          <HeroVideo />
        </div>
        <svg className="absolute bottom-0 left-0 h-16 w-full" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 80V48C280 8 1160 8 1440 48V80H0Z" fill="#ffffff" />
        </svg>
      </section>

      <section className="bg-white pt-8 pb-16">
        <div className="container-page max-w-4xl text-center">
          <h2 className="font-display text-4xl leading-tight font-semibold md:text-5xl" style={{ color: '#001e5b' }}>
            {whyIntro.title}
          </h2>
          <p className="mt-5 text-lg leading-8">{whyIntro.body}</p>
        </div>
      </section>

      <section className="relative bg-[#066afe] py-10">
        <svg className="absolute top-0 left-0 h-12 w-full -translate-y-full" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 60C360 0 1080 0 1440 60V60H0Z" fill="#066afe" />
        </svg>
        <div className="container-page">
          <StackAnimation />
        </div>
      </section>

      {whyStages.map((stage) => (
        <section key={stage.id} id={stage.id} className="bg-[linear-gradient(180deg,#e7f3fe_0%,#ffffff_100%)]">
          <div className="container-page grid items-center gap-10 py-16 lg:grid-cols-2">
            <img
              src={stage.image}
              alt={stage.alt}
              className={`w-full rounded-3xl object-cover shadow-sm ${stage.side === 'right' ? 'lg:order-2' : ''}`}
            />
            <div className={stage.side === 'right' ? 'lg:order-1' : ''}>
              <h2 className="font-display text-4xl leading-tight font-semibold" style={{ color: '#001e5b' }}>
                {stage.title}
              </h2>
              <p className="mt-4 text-lg leading-8">{stage.body}</p>
            </div>
          </div>
        </section>
      ))}

      <section className="bg-[linear-gradient(180deg,#e7f3fe_0%,#ffffff_100%)]">
        <div className="container-page grid items-center gap-10 py-16 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-4xl leading-tight font-semibold" style={{ color: '#001e5b' }}>
              {whyLibrary.title}
            </h2>
            <p className="mt-4 text-lg leading-8">{whyLibrary.body}</p>
            <TextLink item={whyLibrary} className="mt-5 inline-flex font-semibold no-underline" style={{ color: '#066afe' }} />
          </div>
          <img src={whyMedia.promo} alt="Screenshot of Agentforce Builder" className="w-full rounded-3xl object-cover" />
        </div>
      </section>

      <section className="bg-[#f4f8fc] py-16">
        <div className="container-page">
          <h2 className="text-center font-display text-4xl font-semibold" style={{ color: '#001e5b' }}>
            Ready to take the next step with Agentforce?
          </h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {whyNextSteps.map((item) => (
              <article key={item.id} className="rounded-2xl bg-white p-6 shadow-sm">
                <img src={item.icon} alt="" className="mb-4 h-10 w-10" />
                <h3 className="font-display text-2xl font-semibold" style={{ color: '#023248' }}>
                  {item.title}
                </h3>
                <p className="mt-2 leading-7">{item.body}</p>
                <TextLink item={item} className="mt-4 inline-flex font-semibold no-underline" style={{ color: '#066afe' }} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container-page">
          <h2 className="text-center font-display text-4xl font-semibold" style={{ color: '#001e5b' }}>
            Agentforce FAQs
          </h2>
          <div className="mx-auto mt-10 max-w-4xl">
            {whyFaq.map((item) => {
              const open = openFaq === item.id;
              const panelId = `why-faq-${item.id}`;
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
                    <div id={panelId} className="pb-4 leading-7">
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
