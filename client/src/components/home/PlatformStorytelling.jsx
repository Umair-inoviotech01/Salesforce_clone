import { Fragment, useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { platformLayers } from '../../data/homePlatform.js';
import { useTranslation } from '../../lib/i18n.js';

const CARD_GRADIENTS = [
  'linear-gradient(270deg, #066afe 0%, #001e5b 100%)',
  'linear-gradient(270deg, #3451de 0%, #001e4a 100%)',
  'linear-gradient(270deg, #066afe 0%, #001e5b 100%)',
  'linear-gradient(270deg, #1f827c 0%, #023434 100%)',
  'linear-gradient(270deg, #5867e8 0%, #321d71 100%)',
];

const STICKY_TOP = 96;
const STACK_GAP = 36;

function cardScale(index, count, progress) {
  const start = index / count;
  const min = 1 - (count - 1 - index) * 0.045;
  if (progress <= start) return 1;
  const span = 1 - start || 1;
  const amount = Math.min(1, (progress - start) / span);
  return 1 - (1 - min) * amount;
}

function PlatformStorytelling() {
  const { t } = useTranslation();
  const baseId = useId();
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);
  const anchorRefs = useRef([]);
  const [active, setActive] = useState(0);
  const [dockedThrough, setDockedThrough] = useState(-1);
  const [progress, setProgress] = useState(0);
  const [navVisible, setNavVisible] = useState(false);
  const count = platformLayers.length;

  useEffect(() => {
    let frame = 0;

    function measure() {
      frame = 0;
      const viewHeight = window.innerHeight;
      let current = 0;
      let docked = -1;

      anchorRefs.current.forEach((anchor, index) => {
        if (!anchor) return;
        if (anchor.getBoundingClientRect().top <= STICKY_TOP + index * STACK_GAP + 8) {
          current = index;
          docked = index;
        }
      });

      setActive(current);
      setDockedThrough(docked);

      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(rect.height - viewHeight, 1);
      const traveled = Math.min(Math.max(-rect.top, 0), scrollable);
      setProgress(traveled / scrollable);
      setNavVisible(rect.top < -80 && rect.bottom > viewHeight * 0.35);
    }

    function onScroll() {
      if (!frame) frame = window.requestAnimationFrame(measure);
    }

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  function goTo(index) {
    const anchor = anchorRefs.current[index];
    if (!anchor) return;
    const top = window.scrollY + anchor.getBoundingClientRect().top - (STICKY_TOP + index * STACK_GAP);
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  }

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-x-clip"
      style={{ background: 'linear-gradient(180deg, #EAF5FE 0%, #EAF5FE 26%, #90D0FE 100%)' }}
      aria-labelledby={`${baseId}-intro`}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-center px-6 pt-12 pb-10 text-center sm:px-16 md:pt-16">
        <h2
          id={`${baseId}-intro`}
          className="font-display text-center text-3xl leading-tight font-normal tracking-[-0.025em] sm:text-7xl"
          style={{ color: '#032D60' }}
        >
          {t.home.platformLead}{' '}
          <strong className="block font-normal sm:inline" style={{ color: '#022AC0' }}>
            {t.home.platformAccent}
          </strong>
        </h2>
        <p className="font-sans mx-auto max-w-3xl pt-4 text-center text-lg leading-7 text-[#032D60] sm:pt-8 sm:text-xl sm:leading-[1.5]">
          {t.home.platformBody}
        </p>
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pb-8 sm:px-8 sm:pb-24">
        {platformLayers.map((layer, index) => {
          const docked = dockedThrough > index;
          return (
            <Fragment key={layer.id}>
            <div
              ref={(node) => {
                anchorRefs.current[index] = node;
              }}
              className="h-px"
              aria-hidden="true"
            />
            <article
              ref={(node) => {
                cardRefs.current[index] = node;
              }}
              id={`${baseId}-panel-${layer.id}`}
              className="sticky mb-16 origin-top overflow-hidden rounded-[30px] border border-white/30"
              style={{
                top: STICKY_TOP + index * STACK_GAP,
                zIndex: index + 1,
                background: CARD_GRADIENTS[index % CARD_GRADIENTS.length],
                transform: `scale(${cardScale(index, count, progress)})`,
                boxShadow: '0 18px 40px rgba(0, 30, 91, 0.28)',
              }}
            >
              <div className={`${docked ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300`}>
                <div className="flex items-center justify-between gap-4 px-6 pt-6 pb-3 md:px-16 md:pt-10">
                  <h3
                    className="m-0 max-w-2xl font-display text-2xl leading-tight font-medium tracking-[-0.02em] md:text-4xl"
                    style={{ color: '#ffffff' }}
                  >
                    {layer.title}
                  </h3>
                  <div className="ml-auto flex shrink-0 flex-row-reverse items-center gap-3">
                    <img src={layer.logo.src} alt={layer.logo.alt} className="h-12 w-12 object-contain md:h-20 md:w-20" />
                    <p className="text-right font-display text-sm text-white md:text-lg">
                      <span className="block">{layer.brand}</span>
                      <span className="mt-0.5 block font-sans text-xs text-white md:text-base">{layer.eyebrow}</span>
                    </p>
                  </div>
                </div>
                <div className="grid items-center gap-6 px-6 pb-8 md:grid-cols-2 md:gap-10 md:px-16">
                  <div>
                    <p className="max-w-xl text-sm leading-7 text-white/90 md:text-lg">{layer.summary}</p>
                    {layer.stat ? (
                      <div className="mt-5 rounded-3xl border-4 border-white/30 px-4 py-3">
                        <p className="flex items-center gap-3 text-white">
                          <span className="font-display text-4xl font-medium md:text-6xl">{layer.stat.value}</span>
                          <span className="font-display text-sm md:text-base">{layer.stat.caption}</span>
                        </p>
                        <p className="mt-1 text-xs text-white/70">{layer.stat.source}</p>
                      </div>
                    ) : null}
                    {layer.cta.external ? (
                      <a
                        href={layer.cta.href}
                        className="mt-6 inline-flex items-center rounded-full border border-white/20 bg-white/20 px-5 py-4 font-display text-sm no-underline backdrop-blur-sm hover:bg-white/30"
                        style={{ color: '#ffffff' }}
                      >
                        {layer.cta.label}
                      </a>
                    ) : layer.cta.primaryWhite ? (
                      <Link
                        to={layer.cta.href}
                        className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-display text-sm font-semibold no-underline shadow-sm transition-colors hover:bg-[#eef4ff]"
                        style={{ color: '#032d60' }}
                      >
                        {layer.cta.label}
                        <span aria-hidden="true">↗</span>
                      </Link>
                    ) : (
                      <Link
                        to={layer.cta.href}
                        className="mt-6 inline-flex items-center rounded-full border border-white/20 bg-white/20 px-5 py-4 font-display text-sm no-underline backdrop-blur-sm hover:bg-white/30"
                        style={{ color: '#ffffff' }}
                      >
                        {layer.cta.label}
                      </Link>
                    )}
                  </div>
                  <img
                    src={layer.image.src}
                    alt={layer.image.alt}
                    className="h-auto max-h-[400px] w-full object-contain"
                    loading="lazy"
                  />
                </div>
              </div>
              {docked ? (
                <button
                  type="button"
                  className="absolute inset-x-0 top-0 flex h-14 items-center justify-between px-6 text-left md:px-10"
                  onClick={() => goTo(index)}
                >
                  <span className="truncate font-display text-base text-white/85 md:text-lg">{layer.title}</span>
                  <span className="shrink-0 font-display text-sm text-white">{layer.brand}</span>
                </button>
              ) : null}
            </article>
            </Fragment>
          );
        })}
        <div className="h-[28vh]" aria-hidden="true" />
      </div>

      <nav
        className="fixed top-1/2 left-4 z-40 hidden -translate-y-1/2 flex-col gap-2 2xl:flex"
        style={{
          opacity: navVisible ? 1 : 0,
          pointerEvents: navVisible ? 'auto' : 'none',
          transition: 'opacity 200ms ease',
        }}
        aria-label="Platform layers"
      >
        {platformLayers.map((layer, index) => {
          const selected = index === active;
          return (
            <button
              key={layer.id}
              type="button"
              aria-current={selected ? 'true' : undefined}
              onClick={() => goTo(index)}
              className={`rounded-full px-4 py-2 text-left font-display text-sm transition ${
                selected
                  ? 'bg-white font-semibold shadow-md'
                  : 'bg-white/65 backdrop-blur-sm hover:bg-white'
              }`}
              style={{ color: '#032D60' }}
            >
              {layer.brand}
            </button>
          );
        })}
      </nav>
    </section>
  );
}

export default PlatformStorytelling;
