import { useEffect, useId, useState } from 'react';
import { Link } from 'react-router-dom';

const capabilities = [
  {
    id: 'customer-context',
    label: 'Customer context',
    eyebrow: 'KNOW EVERY CUSTOMER',
    title: 'Make every interaction feel connected.',
    body: 'Bring customer details and conversations together so your team can respond with confidence and care.',
    cta: 'Explore CRM',
    href: '/crm',
    stat: '1,284',
    statLabel: 'active relationships',
    chartLabel: 'Engagement this month',
  },
  {
    id: 'connected-data',
    label: 'Connected data',
    eyebrow: 'PUT DATA TO WORK',
    title: 'Turn scattered information into a clearer picture.',
    body: 'Unify the signals your business already has and help teams make more informed decisions.',
    cta: 'Explore Data 360',
    href: '/products/data',
    stat: '98.6%',
    statLabel: 'profiles connected',
    chartLabel: 'Data quality trend',
  },
  {
    id: 'smart-workflows',
    label: 'Smart workflows',
    eyebrow: 'MOVE WORK FORWARD',
    title: 'Give routine work a better rhythm.',
    body: 'Coordinate everyday tasks across teams, with the right information ready at each step.',
    cta: 'Explore Service',
    href: '/products/service',
    stat: '3.2 hrs',
    statLabel: 'saved per team weekly',
    chartLabel: 'Workflow activity',
  },
  {
    id: 'team-collaboration',
    label: 'Team collaboration',
    eyebrow: 'WORK AS ONE TEAM',
    title: 'Keep good decisions close to the work.',
    body: 'Bring people and business tools together so teams can share context and keep momentum.',
    cta: 'Explore Slack',
    href: '/products/slack',
    stat: '86%',
    statLabel: 'of teams aligned',
    chartLabel: 'Team activity',
  },
];

function CapabilityPreview({ capability }) {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto w-full max-w-[31rem] rounded-[1.75rem] border border-white/30 bg-white/95 p-4 text-slate-800 shadow-[0_24px_70px_rgba(9,16,75,0.28)] sm:p-6"
    >
      <div className="mb-5 flex items-center justify-between border-b border-slate-200 pb-4">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#57d6c5]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#ffc76b]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#a58bff]" />
        </div>
        <span className="text-xs font-semibold tracking-wide text-slate-500">
          BUSINESS OVERVIEW
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-[1fr_1.15fr]">
        <div className="rounded-2xl bg-[#f1f5ff] p-4">
          <p className="mb-2 text-xs font-medium text-slate-500">{capability.statLabel}</p>
          <p className="font-display text-3xl font-semibold tracking-tight text-[#233b8e]">
            {capability.stat}
          </p>
          <div className="mt-4 flex items-center gap-2">
            <span className="rounded-full bg-[#dcf7ee] px-2 py-1 text-[0.65rem] font-semibold text-[#177458]">
              +12.4%
            </span>
            <span className="text-[0.65rem] text-slate-500">vs. last month</span>
          </div>
        </div>

        <div className="rounded-2xl bg-[#f8f6ff] p-4">
          <p className="mb-4 text-xs font-medium text-slate-500">{capability.chartLabel}</p>
          <div className="flex h-[4.25rem] items-end gap-2">
            {[42, 68, 51, 82, 61, 94, 74].map((height, index) => (
              <span
                key={`${capability.id}-${height}`}
                className="capability-bar flex-1 rounded-t-md bg-gradient-to-t from-[#6758d8] to-[#46c9c4]"
                style={{ height: `${height}%`, animationDelay: `${index * 55}ms` }}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-2xl border border-slate-100 p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-700">Recent activity</span>
          <span className="text-[0.65rem] font-medium text-[#5145cd]">View all</span>
        </div>
        {[0, 1, 2].map((row) => (
          <div
            key={`${capability.id}-row-${row}`}
            className="flex items-center gap-3 border-t border-slate-100 py-2.5 first:border-0"
          >
            <span className="h-7 w-7 rounded-full bg-gradient-to-br from-[#70d9ce] to-[#8572e7]" />
            <span className="h-2 flex-1 rounded-full bg-slate-100" />
            <span className="h-2 w-12 rounded-full bg-slate-100" />
          </div>
        ))}
      </div>
    </div>
  );
}

function CapabilityStack() {
  const baseId = useId();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const active = capabilities[activeIndex];

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener('change', updatePreference);
    return () => mediaQuery.removeEventListener('change', updatePreference);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion) return undefined;

    const intervalId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % capabilities.length);
    }, 6500);

    return () => window.clearInterval(intervalId);
  }, [paused, reducedMotion]);

  function selectIndex(index) {
    setActiveIndex((index + capabilities.length) % capabilities.length);
  }

  function onTabKeyDown(event, index) {
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      selectIndex(index + 1);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      selectIndex(index - 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      selectIndex(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      selectIndex(capabilities.length - 1);
    }
  }

  return (
    <section
      className="overflow-hidden bg-[#f3f8ff]"
      aria-labelledby={`${baseId}-heading`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
      }}
    >
      <div className="container-page section">
        <header className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
          <p className="font-display mb-3 text-sm font-semibold tracking-[0.16em] text-[#5145cd] uppercase">
            One connected experience
          </p>
          <h2
            id={`${baseId}-heading`}
            className="font-display mb-4 text-3xl leading-tight tracking-[-0.03em] text-[#18345b] sm:text-4xl md:text-5xl"
          >
            Better together, from the first conversation on.
          </h2>
          <p className="text-lead mx-auto max-w-2xl">
            Give your people a clearer view of customers, data, and the work that brings it all together.
          </p>
        </header>

        <div className="mx-auto grid max-w-7xl gap-4 lg:grid-cols-[3.5rem_minmax(0,1fr)] lg:items-center">
          <div
            role="tablist"
            aria-label="Explore connected business capabilities"
            aria-orientation="vertical"
            className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0"
          >
            {capabilities.map((capability, index) => {
              const selected = index === activeIndex;
              return (
                <button
                  key={capability.id}
                  id={`${baseId}-tab-${capability.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => selectIndex(index)}
                  onKeyDown={(event) => onTabKeyDown(event, index)}
                  className={`font-display inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5145cd] lg:w-14 lg:justify-center lg:px-0 ${
                    selected
                      ? 'bg-[#5145cd] text-white shadow-md lg:w-14'
                      : 'bg-white text-[#34496e] hover:bg-[#e8eaff]'
                  }`}
                >
                  <span className="lg:sr-only">{capability.label}</span>
                  <span aria-hidden="true" className="lg:inline">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative pt-16 sm:pt-20">
            {[1, 2, 3].map((offset) => {
              const layer = capabilities[(activeIndex + offset) % capabilities.length];
              return (
                <div
                  key={layer.id}
                  aria-hidden="true"
                  className={`absolute inset-x-3 h-24 rounded-t-[1.6rem] border border-white/20 px-6 pt-3 text-white/85 sm:inset-x-8 sm:px-10 ${
                    offset === 1
                      ? 'top-0 bg-[#203b91]'
                      : offset === 2
                        ? 'top-4 bg-[#285899]'
                        : 'top-8 bg-[#257d83]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-display text-xs font-semibold sm:text-sm">
                      {layer.label}
                    </span>
                    <span className="hidden text-xs sm:inline">{layer.eyebrow}</span>
                  </div>
                </div>
              );
            })}

            <div
              key={active.id}
              id={`${baseId}-panel`}
              role="tabpanel"
              aria-labelledby={`${baseId}-tab-${active.id}`}
              className="capability-panel-enter relative z-10 grid min-h-[31rem] items-center gap-8 overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-[#183b70] via-[#3f42a0] to-[#5266d9] p-6 text-white shadow-[0_28px_70px_rgba(29,48,119,0.25)] sm:p-10 md:grid-cols-2 md:gap-10 md:p-12"
            >
              <div className="relative z-10">
                <p className="font-display mb-3 text-xs font-semibold tracking-[0.16em] text-[#a9f3e8] uppercase">
                  {active.eyebrow}
                </p>
                <h3 className="font-display mb-4 max-w-xl text-3xl leading-tight tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
                  {active.title}
                </h3>
                <p className="mb-7 max-w-lg text-base leading-relaxed text-white/85 sm:text-lg">
                  {active.body}
                </p>
                <Link
                  to={active.href}
                  className="font-display inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#263b79] transition-transform hover:-translate-y-0.5 hover:bg-[#eaf7ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  {active.cta}
                  <span aria-hidden="true">→</span>
                </Link>
              </div>

              <div className="capability-float relative z-10">
                <CapabilityPreview capability={active} />
              </div>
              <div
                aria-hidden="true"
                className="capability-orbit pointer-events-none absolute -right-32 -bottom-48 h-[26rem] w-[26rem] rounded-full border border-white/10"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CapabilityStack;
