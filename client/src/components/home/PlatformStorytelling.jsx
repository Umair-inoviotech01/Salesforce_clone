import { Fragment, useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { platformIntro, platformLayers } from '../../data/homePlatform.js';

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
      setNavVisible(rect.top < viewHeight * 0.75 && rect.bottom > viewHeight * 0.35);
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
      style={{ background: 'linear-gradient(180deg, #eaf5fe 0%, #7ec8fb 42%, #066afe 100%)' }}
      aria-labelledby={`${baseId}-intro`}
    >
      <div className="container-page px-4 pt-16 pb-6 text-center sm:px-6 md:pt-20">
        <h2
          id={`${baseId}-intro`}
          className="font-display mb-4 text-3xl leading-tight tracking-[-0.02em] md:text-5xl"
          style={{ color: '#032d60' }}
        >
          {platformIntro.heading}
        </h2>
        <p className="mx-auto max-w-2xl text-lg leading-8" style={{ color: '#032d60' }}>
          {platformIntro.body}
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
              <div className={`grid items-center gap-6 px-6 py-8 md:grid-cols-2 md:gap-10 md:px-12 md:py-14 ${docked ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300`}>
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <h3
                      className="max-w-xl font-display text-2xl leading-tight font-medium tracking-[-0.02em] md:text-4xl"
                      style={{ color: '#ffffff' }}
                    >
                      {layer.title}
                    </h3>
                    <p className="shrink-0 text-right font-display text-sm text-white">
                      <span className="block font-semibold">{layer.brand}</span>
                      <span className="mt-1 block text-white/75">{layer.eyebrow}</span>
                    </p>
                  </div>
                  <p className="mt-4 max-w-xl text-sm leading-7 text-white/90 md:text-base">{layer.summary}</p>
                  <Link
                    to={layer.cta.href}
                    className="mt-6 inline-flex items-center rounded-full bg-white px-5 py-3 font-display text-sm no-underline hover:bg-white/90"
                    style={{ color: '#032d60' }}
                  >
                    {layer.cta.label}
                  </Link>
                </div>
                <img
                  src={layer.image.src}
                  alt={layer.image.alt}
                  className="h-auto max-h-[320px] w-full object-contain"
                  loading="lazy"
                />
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
        className="fixed top-1/2 left-4 z-40 hidden -translate-y-1/2 flex-col gap-2 lg:flex"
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
                selected ? 'bg-white font-semibold shadow-md' : 'text-white hover:bg-white/20'
              }`}
              style={{ color: selected ? '#032d60' : '#ffffff' }}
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
