import { Link } from 'react-router-dom';
import { homeHero } from '../../data/homeHero.js';
import { useTranslation } from '../../lib/i18n.js';

function Hero() {
  const { t } = useTranslation();
  const isPrimaryInternal = homeHero.primaryHref.startsWith('/');
  const isSecondaryInternal = homeHero.secondaryHref.startsWith('/');
  const primaryClasses =
    'font-display inline-flex h-14 items-center justify-center rounded-full bg-white px-8 py-4 text-base leading-6 tracking-[-0.4px] text-[#023248] no-underline transition-all duration-200 hover:bg-[#ECEFF3] hover:text-[#023248]';
  const secondaryClasses =
    'font-display inline-flex h-14 items-center justify-center rounded-full border border-white/15 bg-white/20 px-8 py-4 text-base leading-6 tracking-[-0.4px] text-white no-underline backdrop-blur-[8px] transition-all duration-200 hover:bg-white/30 hover:text-white';

  return (
    <section
      className="relative w-full overflow-hidden px-4 pt-12 pb-16 sm:px-6 md:pt-16"
      aria-labelledby="home-hero-heading"
    >
      <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
        <h1
          id="home-hero-heading"
          className="font-display m-0 mb-8 text-[clamp(40px,5.5vw,56px)] leading-[1.08] font-normal tracking-[-0.025em] text-white md:text-[5rem] md:leading-[5.5rem]"
          style={{ color: '#ffffff' }}
        >
          {t.hero.title}
          <br />
          <strong className="font-normal text-[#04E1CB]">{t.hero.highlight}</strong>
        </h1>

        <p className="font-display mb-8 max-w-[760px] text-lg leading-[1.5] font-normal tracking-[-0.01em] text-balance text-white sm:text-pretty md:text-xl">
          {t.hero.body}
        </p>

        <div className="flex w-full flex-col items-stretch justify-center gap-4 sm:w-auto sm:flex-row sm:items-center">
          {isPrimaryInternal ? (
            <Link
              to={homeHero.primaryHref}
              aria-label={homeHero.primaryAriaLabel}
              className={primaryClasses}
              style={{ color: '#023248' }}
            >
              {t.hero.primary}
            </Link>
          ) : (
            <a
              href={homeHero.primaryHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={homeHero.primaryAriaLabel}
              className={primaryClasses}
              style={{ color: '#023248' }}
            >
              {t.hero.primary}
            </a>
          )}

          {isSecondaryInternal ? (
            <Link
              to={homeHero.secondaryHref}
              aria-label={homeHero.secondaryAriaLabel}
              className={secondaryClasses}
              style={{ color: '#ffffff' }}
            >
              {t.hero.secondary}
            </Link>
          ) : homeHero.secondaryHref.startsWith('#') ? (
            <a
              href={homeHero.secondaryHref}
              aria-label={homeHero.secondaryAriaLabel}
              className={secondaryClasses}
              style={{ color: '#ffffff' }}
            >
              {t.hero.secondary}
            </a>
          ) : (
            <a
              href={homeHero.secondaryHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={homeHero.secondaryAriaLabel}
              className={secondaryClasses}
              style={{ color: '#ffffff' }}
            >
              {t.hero.secondary}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

export default Hero;
