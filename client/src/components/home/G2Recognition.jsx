import { useId } from 'react';
import Button from '../ui/Button.jsx';
import { g2Recognition } from '../../data/homeG2.js';

function G2Recognition() {
  const baseId = useId();
  const { headingBefore, headingAccent, body, cta, badge } = g2Recognition;

  return (
    <section
      className="relative w-full overflow-hidden px-4 pt-16 pb-16 sm:px-8 md:pt-24 md:pb-20"
      style={{
        backgroundImage:
          'radial-gradient(100% 44.76% at 50% 5.24%, rgb(144, 208, 254) 99.6%, rgb(2, 42, 192) 100%)',
      }}
      aria-labelledby={`${baseId}-heading`}
    >
      <div
        className="relative mx-auto w-full max-w-6xl"
        style={{
          backgroundImage: 'linear-gradient(rgb(234, 245, 254) 0%, rgb(144, 208, 254) 100%)',
          borderRadius: '1.5rem',
        }}
      >
        <div className="flex flex-col items-center gap-8 px-6 py-10 sm:px-12 md:gap-12 md:py-16">
          <div className="flex max-w-3xl flex-col items-center gap-6 text-center">
            <h2
              id={`${baseId}-heading`}
              className="font-display text-sf-navy text-3xl leading-tight md:text-4xl"
            >
              {headingBefore}
              <span className="text-sf-blue-bright font-normal">{headingAccent}</span>
            </h2>

            <div className="flex w-full flex-col items-center justify-center gap-6 sm:flex-row sm:items-center sm:gap-12 md:gap-16">
              <div className="flex max-w-[220px] shrink-0 justify-center">
                <img
                  src={badge.src}
                  alt={badge.alt}
                  className="h-auto w-full max-w-[220px] object-contain"
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.style.visibility = 'hidden';
                  }}
                />
              </div>

              <div className="flex w-full flex-col items-start gap-6 text-left">
                <p className="text-sf-navy/80 text-sm leading-relaxed md:text-base">{body}</p>
                <Button
                  as="a"
                  href={cta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="light"
                  size="md"
                  className="w-full sm:w-auto"
                >
                  {cta.label}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default G2Recognition;
