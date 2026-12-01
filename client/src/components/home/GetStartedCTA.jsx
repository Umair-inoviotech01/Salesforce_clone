import { useId } from 'react';
import { Link } from 'react-router-dom';
import Button from '../ui/Button.jsx';
import { getStartedCta } from '../../data/homeGetStarted.js';

function GetStartedCTA() {
  const baseId = useId();
  const { headingBefore, headingAccent, subcopy, cta, decorations } = getStartedCta;

  return (
    <section className="relative w-full overflow-hidden" aria-labelledby={`${baseId}-heading`}>
      <div className="relative mx-auto w-full max-w-7xl overflow-hidden px-4 py-16 sm:px-6 md:px-10 md:py-32">
        {decorations.map((decoration) => (
          <img
            key={decoration.id}
            src={decoration.src}
            alt=""
            aria-hidden="true"
            className={decoration.className}
            loading="lazy"
            onError={(event) => {
              event.currentTarget.style.visibility = 'hidden';
            }}
          />
        ))}

        <div className="relative z-[1] mx-auto flex w-full flex-col items-center text-center">
          <h2
            id={`${baseId}-heading`}
            className="font-display m-0 mb-8 text-[clamp(2.5rem,2.8vw,4.25rem)] leading-[1.05] tracking-[-0.025em] text-white md:text-display-1"
          >
            {headingBefore}{' '}
            <br />
            {headingAccent}
          </h2>

          <div className="my-6 w-full sm:w-auto">
            <Button
              as={Link}
              to={cta.href}
              variant="light"
              size="lg"
              className="w-full px-8 sm:w-auto"
              aria-label={cta.ariaLabel}
            >
              {cta.label}
            </Button>
          </div>

          <p className="m-0 text-lg leading-normal text-white sm:text-2xl">{subcopy}</p>
        </div>
      </div>
    </section>
  );
}

export default GetStartedCTA;
