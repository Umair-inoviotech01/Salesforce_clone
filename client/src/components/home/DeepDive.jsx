import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { deepDiveSection, deepDiveTabs } from '../../data/homeDeepDive.js';

function ArrowIcon({ className = '' }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M5 12h14M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ResourceCard({ card }) {
  const isLight = card.theme === 'light';
  const isCover = card.theme === 'cover' || card.image.placement === 'cover';
  const titleSize =
    card.span === 2
      ? 'sm:text-3xl lg:text-4xl lg:pr-32'
      : 'sm:text-2xl lg:text-3xl';

  const badgeClass = isLight
    ? 'bg-sf-navy/10 text-sf-navy'
    : isCover
      ? 'bg-black/50 text-white backdrop-blur-lg'
      : 'bg-[#001A51]/20 text-white backdrop-blur-lg';

  const titleClass = isLight
    ? 'text-sf-navy decoration-sf-navy/40'
    : 'text-white decoration-white/60';

  const content = (
    <>
      <div
        aria-hidden="true"
        className="absolute right-4 top-4 z-10 size-10 sm:right-6 sm:top-6 sm:size-14"
      >
        <span className="text-sf-navy pointer-events-none relative inline-flex size-10 flex-shrink-0 items-center justify-center overflow-clip rounded-full bg-white sm:size-14">
          <ArrowIcon className="relative size-4 sm:size-5" />
        </span>
      </div>

      {isCover ? (
        <>
          <img
            src={card.image.src}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 size-full object-cover"
            loading="lazy"
            onError={(event) => {
              event.currentTarget.style.visibility = 'hidden';
            }}
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-sf-navy via-sf-navy/70 to-sf-navy/10"
            aria-hidden="true"
          />
          <div className="relative flex h-full flex-col justify-between">
            <div>
              <span
                className={`mb-2 inline-block w-fit rounded-full px-2 py-0.5 font-display text-xs tracking-wide sm:px-3 sm:py-1 sm:text-base ${badgeClass}`}
              >
                {card.badge}
              </span>
              <span
                className={`block pt-4 font-display text-xl leading-tight underline-offset-4 group-hover:underline ${titleClass} ${titleSize}`}
              >
                {card.title}
              </span>
            </div>
          </div>
        </>
      ) : card.image.placement === 'side' ? (
        <div className="relative flex h-full flex-col gap-6 sm:flex-row sm:items-end">
          <div className="flex flex-1 flex-col">
            <span
              className={`mb-2 inline-block w-fit rounded-full px-2 py-0.5 font-display text-xs tracking-wide sm:px-3 sm:py-1 sm:text-base ${badgeClass}`}
            >
              {card.badge}
            </span>
            <span
              className={`block pt-4 font-display text-xl leading-tight underline-offset-4 group-hover:underline ${titleClass} ${titleSize}`}
            >
              {card.title}
            </span>
            {card.ctaLabel ? (
              <span className="text-sf-navy group-hover:bg-sf-mist mt-4 inline-flex w-fit items-center justify-center rounded-full bg-white px-5 py-3 font-display tracking-[-0.4px] transition-colors sm:mt-auto sm:py-4">
                {card.ctaLabel}
              </span>
            ) : null}
          </div>
          <div className="flex w-full items-end justify-center md:w-1/2 md:justify-end">
            <img
              src={card.image.src}
              alt={card.image.alt}
              className="max-h-[200px] object-contain"
              loading="lazy"
              onError={(event) => {
                event.currentTarget.style.visibility = 'hidden';
              }}
            />
          </div>
        </div>
      ) : (
        <div className="relative flex h-full flex-col justify-between">
          <div>
            <span
              className={`mb-2 inline-block w-fit rounded-full px-2 py-0.5 font-display text-xs tracking-wide sm:px-3 sm:py-1 sm:text-base ${badgeClass}`}
            >
              {card.badge}
            </span>
            <span
              className={`block pt-4 font-display text-xl leading-tight underline-offset-4 group-hover:underline ${titleClass} ${titleSize}`}
            >
              {card.title}
            </span>
          </div>
          <img
            src={card.image.src}
            alt={card.image.alt}
            className="mt-4 w-full rounded-lg object-contain"
            loading="lazy"
            onError={(event) => {
              event.currentTarget.style.visibility = 'hidden';
            }}
          />
        </div>
      )}
    </>
  );

  const className =
    'group relative block h-full min-h-[280px] overflow-hidden rounded-2xl p-4 shadow-2xl transition-[transform,box-shadow] duration-300 hover:scale-[1.02] hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:p-6 md:min-h-[400px] lg:p-8';

  const style = { backgroundColor: card.bg };
  const ariaLabel = `${card.badge}: ${card.title}`;

  if (card.external) {
    return (
      <a
        href={card.href}
        aria-label={ariaLabel}
        className={className}
        style={style}
        target="_blank"
        rel="noopener noreferrer"
      >
        {content}
      </a>
    );
  }

  return (
    <Link to={card.href} aria-label={ariaLabel} className={className} style={style}>
      {content}
    </Link>
  );
}

function DeepDive() {
  const baseId = useId();
  const [activeTabId, setActiveTabId] = useState(deepDiveTabs[0].id);
  const activeTab = deepDiveTabs.find((tab) => tab.id === activeTabId) ?? deepDiveTabs[0];

  return (
    <section className="relative w-full" aria-labelledby={`${baseId}-heading`}>
      <div className="mx-auto max-w-7xl overflow-hidden px-4 pt-16 pb-8 sm:px-6 md:px-10 md:pt-24 md:pb-10">
        <div className="mx-auto mb-8 flex max-w-6xl flex-col items-center text-center sm:mb-10">
          <h2
            id={`${baseId}-heading`}
            className="font-display text-center text-3xl leading-tight text-white sm:text-6xl md:text-7xl"
          >
            {deepDiveSection.heading}
          </h2>
        </div>

        <div
          role="tablist"
          aria-label={deepDiveSection.heading}
          className="mx-auto mb-8 flex w-full flex-col gap-2 rounded-3xl border border-white/20 bg-white/10 p-2 sm:mb-10 sm:w-fit sm:flex-row md:rounded-full"
        >
          {deepDiveTabs.map((tab) => {
            const selected = tab.id === activeTabId;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`${baseId}-tab-${tab.id}`}
                aria-selected={selected}
                aria-controls={`${baseId}-panel-${tab.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveTabId(tab.id)}
                className={`font-display rounded-full px-5 py-3 text-sm tracking-[-0.2px] outline-none transition-all duration-200 focus-visible:ring-2 focus-visible:ring-white sm:text-base ${
                  selected
                    ? 'border-sf-navy bg-sf-navy border text-white shadow-sm'
                    : 'border border-white bg-white text-sf-navy hover:bg-white/80'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {deepDiveTabs.map((tab) => {
          const selected = tab.id === activeTabId;
          return (
            <div
              key={tab.id}
              role="tabpanel"
              id={`${baseId}-panel-${tab.id}`}
              aria-labelledby={`${baseId}-tab-${tab.id}`}
              hidden={!selected}
              className="outline-none"
            >
              {selected ? (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                  {activeTab.cards.map((card) => (
                    <div
                      key={card.id}
                      className={card.span === 2 ? 'h-full lg:col-span-2' : 'h-full lg:col-span-1'}
                    >
                      <ResourceCard card={card} />
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default DeepDive;
