import { Link } from 'react-router-dom';
import Button from '../ui/Button.jsx';

/**
 * Homepage hero — Phase 4A.
 * Text-only centered hero matching the researched Salesforce homepage intro.
 * Demo/media carousel below the hero is intentionally excluded (Phase 4B+).
 */
function Hero() {
  return (
    <section
      className="bg-hero-gradient text-sf-white relative w-full overflow-hidden"
      aria-labelledby="home-hero-heading"
    >
      <div className="container-page flex flex-col items-center px-4 pt-12 pb-8 text-center sm:px-6 md:pt-16 md:pb-10">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center">
          <h1
            id="home-hero-heading"
            className="font-display mb-6 text-[clamp(2.5rem,6vw,5rem)] leading-[1.05] font-normal tracking-[-0.025em] text-white"
          >
            Get started with the{' '}
            <strong className="text-sf-teal font-normal">
              <br className="hidden sm:block" />
              #1 AI CRM
            </strong>
          </h1>

          <p className="mb-8 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg md:text-xl">
            Your agents, your team, your data — working together so every customer
            interaction reflects your business at its best.
          </p>

          <div className="flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center">
            <Button
              as={Link}
              to="/preview/pricing"
              variant="light"
              className="w-full sm:w-auto"
            >
              Start for free
            </Button>
            <Button
              as="a"
              href="https://www.salesforce.com/small-business/demos/smb-overview/"
              target="_blank"
              rel="noopener noreferrer"
              variant="ghost"
              className="w-full sm:w-auto"
            >
              Watch demo
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
