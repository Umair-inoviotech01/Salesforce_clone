import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../ui/Button.jsx';
import { platformIntro, platformLayers } from '../../data/homePlatform.js';

function PlatformLayerCard({ layer, expanded, onToggle, panelId }) {
  return (
    <article className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#022ac0] to-[#066afe] text-white shadow-[0_16px_40px_rgba(3,45,96,0.2)]">
      <div className="grid items-center gap-6 p-6 md:grid-cols-2 md:gap-8 md:p-8 lg:p-10">
        <div>
          <p className="font-display mb-1 text-sm tracking-wide text-white/80">
            <span className="font-semibold text-white">{layer.brand}</span>
            <span className="mx-2 text-white/40">·</span>
            <span>{layer.eyebrow}</span>
          </p>
          <h3 className="font-display mb-3 text-2xl leading-tight tracking-[-0.02em] text-white md:text-3xl">
            {layer.title}
          </h3>
          <p className="mb-5 text-sm leading-relaxed text-white/90 md:text-base">
            {layer.summary}
          </p>

          <button
            type="button"
            className="font-display inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm text-white ring-1 ring-white/25 transition-colors hover:bg-white/25"
            aria-expanded={expanded}
            aria-controls={panelId}
            onClick={onToggle}
          >
            {expanded ? 'Hide details' : `Explore ${layer.brand}`}
            <span aria-hidden="true">{expanded ? '−' : '+'}</span>
          </button>

          {expanded ? (
            <div id={panelId} className="mt-4 rounded-2xl bg-black/15 p-4 ring-1 ring-white/10">
              <p className="mb-4 text-sm leading-relaxed text-white/90">
                {layer.details}
              </p>
              <Button as={Link} to={layer.cta.href} variant="light" size="sm">
                {layer.cta.label}
              </Button>
            </div>
          ) : null}
        </div>

        <div className="overflow-hidden rounded-2xl bg-white/10 ring-1 ring-white/15">
          <img
            src={layer.image.src}
            alt={layer.image.alt}
            className="aspect-[4/3] h-full w-full object-cover object-top"
            loading="lazy"
            onError={(event) => {
              event.currentTarget.style.visibility = 'hidden';
            }}
          />
        </div>
      </div>
    </article>
  );
}

function PlatformStorytelling() {
  const baseId = useId();
  const [openId, setOpenId] = useState(platformLayers[0]?.id ?? null);

  function toggle(id) {
    setOpenId((current) => (current === id ? null : id));
  }

  return (
    <section
      className="surface-wash relative w-full"
      aria-labelledby={`${baseId}-intro`}
    >
      <div className="container-page section">
        <div className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
          <h2
            id={`${baseId}-intro`}
            className="font-display text-sf-navy mb-4 text-3xl leading-tight tracking-[-0.02em] md:text-4xl lg:text-5xl"
          >
            {platformIntro.heading}
          </h2>
          <p className="text-lead text-sf-navy/80 mx-auto max-w-2xl">
            {platformIntro.body}
          </p>
        </div>

        <div className="mx-auto flex max-w-6xl flex-col gap-6 md:gap-8">
          {platformLayers.map((layer) => (
            <PlatformLayerCard
              key={layer.id}
              layer={layer}
              expanded={openId === layer.id}
              onToggle={() => toggle(layer.id)}
              panelId={`${baseId}-panel-${layer.id}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default PlatformStorytelling;
