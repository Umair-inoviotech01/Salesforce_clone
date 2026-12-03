import { useId, useState } from 'react';
import { demoSection, demoSparks, demoTabs, demoVisuals } from '../../data/homeDemo.js';

function DemoExperience() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [videoFailed, setVideoFailed] = useState(false);
  const baseId = useId();
  const active = demoTabs[activeIndex];

  function selectIndex(index) {
    const next = (index + demoTabs.length) % demoTabs.length;
    setVideoFailed(false);
    setActiveIndex(next);
  }

  function onTabKeyDown(event, index) {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      selectIndex(index + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      selectIndex(index - 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      selectIndex(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      selectIndex(demoTabs.length - 1);
    }
  }

  return (
    <section
      id="home-demo-experience"
      className="bg-hero-gradient text-sf-white relative w-full overflow-x-clip px-4 pt-4 pb-16 sm:px-6 md:px-10"
      aria-labelledby={`${baseId}-heading`}
    >
      <div className="container-page">
        <h2
          id={`${baseId}-heading`}
          className="font-display mx-auto mb-8 max-w-4xl text-center text-2xl leading-tight tracking-[-0.02em] text-white sm:text-3xl md:text-4xl"
        >
          {demoSection.heading}
        </h2>

        <div className="relative mx-auto max-w-6xl">
          {demoVisuals.map((visual) => (
            <video
              key={visual.id}
              className={`home-float pointer-events-none absolute z-10 hidden md:block ${visual.className}`}
              autoPlay
              muted
              loop
              playsInline
              aria-hidden="true"
            >
              <source src={visual.src} type="video/webm" />
            </video>
          ))}
          {demoSparks.map((spark) => (
            <img
              key={spark.id}
              src={spark.src}
              alt=""
              aria-hidden="true"
              style={{ animationDelay: spark.delay }}
              className={`home-spark pointer-events-none absolute z-10 hidden md:block ${spark.className}`}
            />
          ))}
          <div
            role="tablist"
            aria-label="Digital teammate demos"
            className="mb-6 flex gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {demoTabs.map((tab, index) => {
              const selected = index === activeIndex;
              return (
                <button
                  key={tab.id}
                  id={`${baseId}-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel`}
                  tabIndex={selected ? 0 : -1}
                  className={`home-chip-in inline-flex shrink-0 items-center gap-2 rounded-full px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                    selected
                      ? 'bg-white/20 text-white ring-1 ring-white/40'
                      : 'bg-white/10 text-white/85 hover:bg-white/15'
                  }`}
                  style={{ animationDelay: `${index * 70}ms` }}
                  onClick={() => selectIndex(index)}
                  onKeyDown={(event) => onTabKeyDown(event, index)}
                >
                  <img
                    src={tab.icon}
                    alt=""
                    width={24}
                    height={24}
                    className="h-6 w-6 object-contain"
                  />
                  <span className="font-display tracking-[-0.2px]">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div
            id={`${baseId}-panel`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${active.id}`}
            className="relative"
          >
            <div
              key={active.id}
              className="home-panel-in overflow-hidden rounded-2xl bg-[#520170]/40 shadow-[0_20px_60px_rgba(0,0,0,0.25)] ring-1 ring-white/40 backdrop-blur-md"
            >
              <div className="border-b border-white/10 px-4 py-3 sm:px-6">
                <h3 className="font-display m-0 text-base font-medium text-white sm:text-lg">
                  {active.caption}
                </h3>
              </div>
              <div className="bg-[#2a0850]/50 aspect-[16/9] w-full">
                {videoFailed ? (
                  <img
                    src={active.poster}
                    alt={`${active.label} product demo preview`}
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <video
                    key={active.id}
                    className="h-full w-full object-contain"
                    poster={active.poster}
                    autoPlay
                    muted
                    loop
                    playsInline
                    aria-label={`${active.label} product demo`}
                    onError={() => setVideoFailed(true)}
                  >
                    <source src={active.webm} type="video/webm" />
                    <source src={active.mp4} type="video/mp4" />
                  </video>
                )}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className="font-display inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
                  aria-label="Previous demo"
                  onClick={() => selectIndex(activeIndex - 1)}
                >
                  ‹
                </button>
                <button
                  type="button"
                  className="font-display inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
                  aria-label="Next demo"
                  onClick={() => selectIndex(activeIndex + 1)}
                >
                  ›
                </button>
              </div>
              <a
                href={demoSection.watchAllHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-display text-sm text-white underline decoration-white/50 underline-offset-4 hover:decoration-white"
              >
                {demoSection.watchAllLabel}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DemoExperience;
