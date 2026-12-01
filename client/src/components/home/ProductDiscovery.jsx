import { useId } from 'react';
import { Link } from 'react-router-dom';
import Button from '../ui/Button.jsx';
import {
  agentExchangeBlock,
  agentExchangeQuote,
  aiIntegrations,
  capabilityCards,
  headlessBlock,
  headlessQuote,
  openIntro,
  partnerIntegrations,
} from '../../data/homeProductDiscovery.js';

const PANEL_GRADIENT =
  'linear-gradient(0.19deg, rgb(0, 30, 91) 0.17%, rgb(2, 42, 192) 82.83%, rgb(6, 106, 254) 110.46%, rgb(0, 179, 255) 150.63%, rgb(144, 208, 254) 179.53%, rgb(234, 245, 254) 207.43%)';

function LogoPill({ logo, asLink = false }) {
  const img = (
    <img
      src={logo.src}
      alt={logo.alt}
      className="h-6 w-auto max-w-[7.5rem] object-contain brightness-0 invert sm:h-8"
      loading="lazy"
      onError={(event) => {
        event.currentTarget.style.visibility = 'hidden';
      }}
    />
  );

  const className =
    'inline-flex items-center justify-center rounded-full border border-white/40 px-4 py-2 outline-none transition-colors hover:border-white/80 focus-visible:ring-2 focus-visible:ring-white/70';

  if (asLink && logo.href) {
    return (
      <Link to={logo.href} className={className} aria-label={logo.alt}>
        {img}
      </Link>
    );
  }

  return <div className={className}>{img}</div>;
}

function QuoteCard({ item }) {
  return (
    <figure className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/5 p-8 md:p-10">
      <blockquote className="mb-6 text-base leading-relaxed text-white/90 md:text-lg">
        “{item.quote}”
      </blockquote>
      <figcaption className="mt-auto">
        <p className="font-display text-sm font-semibold text-white">{item.attribution}</p>
        <p className="mb-4 text-sm text-white/70">{item.role}</p>
        <Button as={Link} to={item.cta.href} variant="ghost" size="sm">
          {item.cta.label}
        </Button>
      </figcaption>
    </figure>
  );
}

function FeatureRow({ eyebrow, heading, body, cta, media, headingId }) {
  return (
    <div className="flex flex-col items-center gap-8 md:flex-row md:gap-12">
      <div className="flex-1 space-y-4">
        <p className="font-display text-sm tracking-wide text-[#04e1cb] md:text-base">{eyebrow}</p>
        <h3 id={headingId} className="font-display text-2xl leading-tight text-white md:text-4xl">
          {heading}
        </h3>
        <p className="max-w-xl text-sm leading-relaxed text-white/90 md:text-base">{body}</p>
        <Button as={Link} to={cta.href} variant="light" size="md">
          {cta.label}
        </Button>
      </div>
      <div className="w-full flex-1 overflow-hidden rounded-xl bg-black/20 ring-1 ring-white/10">
        <img
          src={media.src}
          alt={media.alt}
          className="aspect-video h-full w-full object-cover"
          loading="lazy"
          onError={(event) => {
            event.currentTarget.style.visibility = 'hidden';
          }}
        />
      </div>
    </div>
  );
}

function ProductDiscovery() {
  const baseId = useId();

  return (
    <section
      className="relative w-full"
      style={{ backgroundImage: 'linear-gradient(rgb(144, 208, 254), rgb(234, 245, 254))' }}
      aria-labelledby={`${baseId}-intro`}
    >
      <div className="container-page section pb-6 md:pb-10">
        <div className="mx-auto mb-8 flex max-w-6xl flex-col items-center px-2 text-center sm:mb-12">
          <h2
            id={`${baseId}-intro`}
            className="font-display text-sf-navy mb-4 text-3xl leading-tight tracking-[-0.02em] sm:text-5xl md:text-6xl lg:text-7xl"
          >
            {openIntro.heading}
          </h2>
          <p className="text-lead text-sf-navy/80 mx-auto max-w-3xl">{openIntro.body}</p>
        </div>
      </div>

      <div
        className="relative mx-auto max-w-[90rem] rounded-t-[2rem] px-6 py-10 sm:px-10 md:rounded-t-[2.5rem] md:px-16 md:py-24"
        style={{ backgroundImage: PANEL_GRADIENT }}
      >
        <div className="mx-auto max-w-6xl space-y-16 md:space-y-20">
          <FeatureRow
            eyebrow={headlessBlock.eyebrow}
            heading={headlessBlock.heading}
            body={headlessBlock.body}
            cta={headlessBlock.cta}
            media={headlessBlock.media}
            headingId={`${baseId}-headless`}
          />

          <div>
            <h3 className="font-display mb-8 text-center text-xl text-white md:text-2xl">
              {aiIntegrations.heading}
            </h3>
            <ul className="m-0 flex list-none flex-wrap items-center justify-center gap-3 p-0 sm:gap-4">
              {aiIntegrations.logos.map((logo) => (
                <li key={logo.alt}>
                  <LogoPill logo={logo} />
                </li>
              ))}
            </ul>

            <div className="mt-8 grid gap-6 md:mt-12 md:grid-cols-3 md:gap-6">
              {capabilityCards.map((card) => (
                <article key={card.id} className="flex flex-col gap-2">
                  <p className="font-display text-xs tracking-wider text-white/80 uppercase sm:text-sm">
                    {card.code}
                  </p>
                  <h4 className="font-display text-lg leading-snug text-white md:text-xl">{card.title}</h4>
                  <p className="text-sm leading-relaxed text-white/85 md:text-base">{card.body}</p>
                </article>
              ))}
            </div>
          </div>

          <QuoteCard item={headlessQuote} />

          <FeatureRow
            eyebrow={agentExchangeBlock.eyebrow}
            heading={agentExchangeBlock.heading}
            body={agentExchangeBlock.body}
            cta={agentExchangeBlock.cta}
            media={agentExchangeBlock.media}
            headingId={`${baseId}-agentexchange`}
          />

          <div>
            <h3 className="font-display mb-8 text-center text-xl text-white md:text-2xl">
              {partnerIntegrations.heading}
            </h3>
            <ul className="m-0 flex list-none flex-wrap items-center justify-center gap-3 p-0 sm:gap-4">
              {partnerIntegrations.logos.map((logo) => (
                <li key={logo.alt}>
                  <LogoPill logo={logo} asLink />
                </li>
              ))}
            </ul>
          </div>

          <QuoteCard item={agentExchangeQuote} />
        </div>
      </div>
    </section>
  );
}

export default ProductDiscovery;
