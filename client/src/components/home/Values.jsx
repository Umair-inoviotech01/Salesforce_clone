import { useId } from 'react';
import { Link } from 'react-router-dom';
import Button from '../ui/Button.jsx';
import { valuePillars, valuesIntro, valuesPledge } from '../../data/homeValues.js';

/** Measured from live salesforce.com values panel (same family as Phase 4D). */
const PANEL_GRADIENT =
  'linear-gradient(0.19deg, rgb(0, 30, 91) 0.17%, rgb(2, 42, 192) 82.83%, rgb(6, 106, 254) 110.46%, rgb(0, 179, 255) 150.63%, rgb(144, 208, 254) 179.53%, rgb(234, 245, 254) 207.43%)';

function ValuePillar({ pillar }) {
  return (
    <article className="flex flex-col gap-2">
      <h3 className="font-display text-lg leading-snug text-white md:text-xl">{pillar.title}</h3>
      <p className="text-sm leading-relaxed text-white/85 md:text-[0.95rem]">{pillar.body}</p>
      <Link
        to={pillar.cta.href}
        className="font-display mt-1 inline-flex w-fit text-sm text-white underline underline-offset-2 transition-colors hover:text-white/80 hover:no-underline"
      >
        {pillar.cta.label}
      </Link>
    </article>
  );
}

function Values() {
  const baseId = useId();

  return (
    <section
      className="relative w-full"
      style={{ backgroundImage: 'linear-gradient(rgb(144, 208, 254), rgb(234, 245, 254))' }}
      aria-labelledby={`${baseId}-heading`}
    >
      <div
        className="relative mx-auto max-w-[90rem] px-6 py-10 sm:px-10 md:px-16 md:py-20"
        style={{ backgroundImage: PANEL_GRADIENT }}
      >
        <div className="mx-auto max-w-6xl space-y-12 md:space-y-16">
          <div className="flex flex-col items-center gap-8 md:flex-row md:gap-12">
            <div className="flex-1 space-y-4">
              <p className="font-display text-sm tracking-wide text-[#04e1cb] md:text-base">
                {valuesIntro.eyebrow}
              </p>
              <h2
                id={`${baseId}-heading`}
                className="font-display text-2xl leading-tight text-white md:text-4xl"
              >
                {valuesIntro.heading}
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-white/90 md:text-base">
                {valuesIntro.body}
              </p>
              <Button as={Link} to={valuesIntro.cta.href} variant="light" size="md">
                {valuesIntro.cta.label}
              </Button>
            </div>

            <div className="w-full flex-1 overflow-hidden rounded-xl bg-black/10 ring-1 ring-white/10">
              <img
                src={valuesIntro.image.src}
                alt={valuesIntro.image.alt}
                className="aspect-[910/620] h-full w-full object-cover"
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.style.visibility = 'hidden';
                }}
              />
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-5 md:gap-6">
            {valuePillars.map((pillar) => (
              <ValuePillar key={pillar.id} pillar={pillar} />
            ))}
          </div>

          <div className="mx-auto flex max-w-3xl flex-col items-center text-left sm:text-center">
            <h3 className="font-display mb-4 text-xl leading-tight text-white md:text-3xl">
              {valuesPledge.heading}
            </h3>
            <p className="mb-6 text-sm leading-relaxed text-white/90 md:text-base">
              {valuesPledge.body}
            </p>
            <Button as={Link} to={valuesPledge.cta.href} variant="ghost" size="md">
              {valuesPledge.cta.label}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Values;
