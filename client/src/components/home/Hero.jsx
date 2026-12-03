import Button from '../ui/Button.jsx';
import { homeHero } from '../../data/homeHero.js';

function Hero() {
  return (
    <section
      className="relative w-full overflow-hidden bg-[#032dce] text-white"
      aria-labelledby="home-hero-heading"
    >
      <div className="container-page flex flex-col items-center px-4 pt-12 pb-20 text-center sm:px-6 md:pt-16 md:pb-20">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center">
          <h1
            id="home-hero-heading"
            className="font-display mb-8 text-[clamp(2.75rem,6vw,5rem)] leading-[1.05] font-semibold tracking-[-0.025em] text-white"
          >
            {homeHero.title}
            <span className="block font-normal text-[#00e1d3]">{homeHero.highlight}</span>
          </h1>
          <p className="mb-8 max-w-3xl text-lg leading-relaxed font-semibold text-white/95 md:text-xl">
            {homeHero.body}
          </p>
          <div className="flex w-full flex-col items-stretch justify-center gap-4 sm:w-auto sm:flex-row sm:items-center">
            <Button
              as="a"
              href={homeHero.primaryHref}
              target="_blank"
              rel="noopener noreferrer"
              variant="light"
              className="w-full sm:w-auto"
            >
              {homeHero.primaryLabel}
            </Button>
            <Button
              as="a"
              href={homeHero.secondaryHref}
              target="_blank"
              rel="noopener noreferrer"
              variant="ghost"
              className="w-full sm:w-auto"
            >
              {homeHero.secondaryLabel}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
