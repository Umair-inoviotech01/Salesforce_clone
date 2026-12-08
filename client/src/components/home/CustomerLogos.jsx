import { useState } from 'react';
import { customerLogos } from '../../data/homeLogos.js';
import { useTranslation } from '../../lib/i18n.js';

function CustomerLogos() {
  const { t } = useTranslation();
  const [paused, setPaused] = useState(false);

  return (
    <>
      <section
        data-testid="agentic-php-logogrid-blade"
        className="relative w-full pt-8 pb-16"
        aria-labelledby="customer-logos-heading"
      >
        <h2
          id="customer-logos-heading"
          className="font-display mx-auto w-full px-4 text-center text-2xl leading-tight font-normal text-white sm:max-w-4xl sm:px-0 md:text-[2.625rem] md:leading-[3.28rem]"
          style={{ color: '#ffffff' }}
        >
          {t.home.logosHeading}
        </h2>

        <div className="relative my-14 sm:my-16">
          <div className="logogrid-marquee-mask relative w-full overflow-hidden">
            <div
              className="logogrid-marquee-track flex w-max items-center"
              style={{ animationPlayState: paused ? 'paused' : 'running' }}
            >
              {[0, 1].map((copy) => (
                <ul
                  key={copy}
                  aria-hidden={copy === 1 ? 'true' : undefined}
                  className="m-0 flex shrink-0 list-none items-center p-0"
                >
                  {customerLogos.map((logo) => (
                    <li
                      key={`${copy}-${logo.alt}`}
                      className="flex shrink-0 items-center justify-center px-6 md:px-10"
                    >
                      <img
                        src={logo.src}
                        alt={copy === 0 ? `${logo.alt} Logo` : ''}
                        className="h-6 w-auto object-contain sm:h-8"
                        loading="lazy"
                      />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>

          <div className="flex w-full justify-end px-6 pt-3">
            <button
              type="button"
              onClick={() => setPaused((value) => !value)}
              aria-pressed={paused}
              aria-label={paused ? 'Play customer logo marquee' : 'Pause customer logo marquee'}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-lg transition-colors duration-200 hover:bg-white hover:text-[#231F20]"
            >
              {paused ? (
                <svg width="9" height="11" viewBox="0 0 9 11" fill="none" aria-hidden="true">
                  <path d="M1 0.8L8.4 5.5L1 10.2V0.8Z" fill="currentColor" />
                </svg>
              ) : (
                <svg width="8" height="11" viewBox="0 0 8 11" fill="none" aria-hidden="true">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M0.57087 0H1.9189C2.22977 0 2.48634 0.256577 2.48634 0.567442V9.58023C2.48634 9.89452 2.22977 10.1511 1.9189 10.1511H0.57087C0.256577 10.1511 0 9.89452 0 9.58023V0.567442C0 0.256577 0.256577 0 0.57087 0Z"
                    fill="currentColor"
                  />
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M5.95173 0H7.29976C7.61406 0 7.8672 0.256577 7.8672 0.567442V9.58023C7.8672 9.89452 7.61406 10.1511 7.29976 10.1511H5.95173C5.63744 10.1511 5.38086 9.89452 5.38086 9.58023V0.567442C5.38086 0.256577 5.63744 0 5.95173 0Z"
                    fill="currentColor"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </section>

      <div
        aria-hidden="true"
        className="pointer-events-none relative -mb-[1px] aspect-[1440/80] w-full overflow-hidden"
      >
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="block h-[calc(100%+1px)] w-full">
          <path
            d="M720 0C985.756 0 1233.11 29.4157 1440 80H0C206.886 29.4157 454.244 0 720 0Z"
            fill="#EAF5FE"
          />
        </svg>
      </div>
    </>
  );
}

export default CustomerLogos;
