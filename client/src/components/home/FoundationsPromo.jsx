import { foundationsPromo } from '../../data/homeFoundations.js';

function FoundationsPromo() {
  return (
    <section className="bg-white" aria-labelledby="foundations-promo-heading">
      <div className="container-page pb-6 md:pb-8">
        <article className="grid items-center gap-6 overflow-hidden rounded-[24px] border border-[#e6edf5] bg-white shadow-[0_10px_30px_rgba(3,45,96,0.06)] md:grid-cols-[1.05fr_0.95fr]">
          <div className="px-6 py-8 sm:px-10 md:py-12">
            <h2
              id="foundations-promo-heading"
              className="font-display max-w-md text-[2rem] leading-tight font-medium md:text-[2.4rem]"
              style={{ color: '#032d60' }}
            >
              {foundationsPromo.heading}
            </h2>
            <p className="mt-5 max-w-md text-sm leading-6 text-[#3e3e3c] md:text-base md:leading-7">
              {foundationsPromo.body}
            </p>
            <a
              href={foundationsPromo.href}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary mt-8 inline-flex"
            >
              {foundationsPromo.cta}
            </a>
          </div>
          <div className="relative min-h-[240px] md:min-h-[320px]">
            <img
              src={foundationsPromo.image}
              alt={foundationsPromo.imageAlt}
              className="absolute inset-0 h-full w-full object-cover object-right"
            />
          </div>
        </article>
      </div>
    </section>
  );
}

export default FoundationsPromo;
