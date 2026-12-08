import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import AskPiper from '../components/home/AskPiper.jsx';
import { api } from '../lib/api.js';
import {
  agentforceSuccessSection,
  customerStoriesHero,
  customerStoryCards,
  data360SuccessSection,
  directorySection,
  nextStepSection,
} from '../data/customerStoriesPage.js';

const PAGE_SIZE = 12;

const filterGroups = [
  { key: 'products', label: 'Products' },
  { key: 'industries', label: 'Industries' },
  { key: 'businessSizes', label: 'Business Sizes' },
  { key: 'topics', label: 'Topics' },
].map((group) => ({
  ...group,
  options: [
    ...new Set(customerStoryCards.flatMap((story) => story[group.key])),
  ].sort((a, b) => a.localeCompare(b)),
}));

function AccordionChevron({ open }) {
  return (
    <svg
      viewBox="0 0 18 11"
      className={`h-3 w-4 shrink-0 text-[#032d60] transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M1.5 1.5L9 9L16.5 1.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function HeroVideo({ video }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#001e5b] shadow-[0_14px_36px_rgba(3,45,96,0.16)]">
        <iframe
          title={video.title}
          src={video.embedUrl}
          className="h-full w-full border-0"
          allow="autoplay; fullscreen"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Play ${video.title}`}
      className="group relative block aspect-video w-full cursor-pointer overflow-hidden rounded-2xl bg-[#001e5b] shadow-[0_14px_36px_rgba(3,45,96,0.16)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#066afe]"
    >
      <img
        src={video.poster}
        alt={video.title}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
      />
      <span className="absolute inset-0 flex items-center justify-center bg-[#001e5b]/15 transition-colors group-hover:bg-[#001e5b]/25">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#066afe] text-white shadow-[0_8px_24px_rgba(2,42,192,0.45)] transition-transform duration-200 group-hover:scale-105 group-hover:bg-[#022ac0]">
          <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 fill-current" aria-hidden="true">
            <path d="M8 5.5v13l11-6.5-11-6.5z" />
          </svg>
        </span>
      </span>
    </button>
  );
}

function FeaturedResourceCard({ card }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_6px_22px_rgba(3,45,96,0.09)] ring-1 ring-[#032d60]/5 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(3,45,96,0.15)]">
      <div className="aspect-[16/9] w-full overflow-hidden bg-[#eaf5fe]">
        <img
          src={card.image}
          alt={card.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <span className="inline-flex w-fit rounded-full bg-[#eaf5fe] px-3 py-1 font-sans text-xs font-bold text-[#032d60]">
          {card.badge}
        </span>
        <h3
          className="font-display mt-3 text-xl leading-7 font-normal"
          style={{ color: '#023248' }}
        >
          {card.title}
        </h3>
        <p className="mt-3 flex-1 font-sans text-base leading-6 text-[#181818]">
          {card.description}
        </p>
        {card.href?.startsWith('/') ? (
          <Link
            to={card.href}
            className="mt-5 inline-flex w-fit font-sans text-base leading-6 font-bold text-[#022ac0] underline decoration-1 underline-offset-4 transition-colors hover:text-[#066afe]"
            style={{ color: '#022ac0' }}
          >
            {card.ctaLabel}
          </Link>
        ) : (
          <a
            href={card.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex w-fit font-sans text-base leading-6 font-bold text-[#022ac0] underline decoration-1 underline-offset-4 transition-colors hover:text-[#066afe]"
            style={{ color: '#022ac0' }}
          >
            {card.ctaLabel}
          </a>
        )}
      </div>
    </article>
  );
}

function DirectoryCard({ story }) {
  const isContain = story.imageFit === 'contain';
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_6px_22px_rgba(3,45,96,0.08)] ring-1 ring-[#032d60]/8 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(3,45,96,0.14)]">
      <div
        className={`aspect-[16/9] w-full overflow-hidden ${isContain ? 'bg-white p-5' : 'bg-[#eaf5fe]'}`}
      >
        <img
          src={story.image}
          alt={story.imageAlt}
          loading="lazy"
          className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.03] ${isContain ? 'object-contain' : 'object-cover'}`}
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <span className="inline-flex w-fit rounded-full bg-[#eaf5fe] px-3 py-0.5 font-sans text-xs font-bold text-[#032d60]">
          Customer Story
        </span>
        <h3
          className="font-display mt-3 text-lg leading-snug font-normal"
          style={{ color: '#023248' }}
        >
          {story.title}
        </h3>
        <p className="mt-2.5 flex-1 font-sans text-sm leading-6 text-[#181818]">
          {story.description}
        </p>
        <Link
          to={story.href?.startsWith('/') ? story.href : `/customer-stories/${story.id}`}
          className="mt-4 inline-flex w-fit font-sans text-sm font-bold text-[#022ac0] underline decoration-1 underline-offset-4 transition-colors hover:text-[#066afe]"
          style={{ color: '#022ac0' }}
        >
          Read story
        </Link>
      </div>
    </article>
  );
}

export default function CustomerStories() {
  const [query, setQuery] = useState('');
  const [selectedFilters, setSelectedFilters] = useState({
    products: [],
    industries: [],
    businessSizes: [],
    topics: [],
  });
  const [openAccordions, setOpenAccordions] = useState({});
  const [page, setPage] = useState(1);
  const [remoteState, setRemoteState] = useState({
    active: false,
    loading: false,
    items: [],
    total: 0,
    totalPages: 1,
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams();
    params.set('section', 'directory');
    params.set('page', String(page));
    params.set('limit', String(PAGE_SIZE));
    if (query.trim()) params.set('q', query.trim());
    for (const [key, list] of Object.entries(selectedFilters)) {
      if (list.length > 0) params.set(key, list.join(','));
    }

    const timer = setTimeout(() => {
      setRemoteState((prev) => ({ ...prev, loading: true }));
      api
        .get(`/api/customer-stories?${params.toString()}`, {
          signal: controller.signal,
        })
        .then((res) => {
          const data = res?.data;
          if (data && Array.isArray(data.items) && (data.total > 0 || query.trim() || Object.values(selectedFilters).some((v) => v.length > 0))) {
            setRemoteState({
              active: true,
              loading: false,
              items: data.items.map((item) => ({ ...item, id: item.slug || item._id })),
              total: data.total,
              totalPages: data.totalPages || 1,
            });
          } else {
            setRemoteState((prev) => ({ ...prev, loading: false }));
          }
        })
        .catch((err) => {
          if (err?.name === 'AbortError') return;
          setRemoteState((prev) => ({ ...prev, active: false, loading: false }));
        });
    }, 150);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, selectedFilters, page]);

  const filteredStories = useMemo(() => {
    const term = query.trim().toLowerCase();
    return customerStoryCards.filter((story) => {
      const matchesSearch =
        !term ||
        `${story.customer} ${story.title} ${story.description}`
          .toLowerCase()
          .includes(term);

      const matchesFilters = Object.entries(selectedFilters).every(
        ([group, selected]) =>
          selected.length === 0 ||
          selected.some((option) => story[group].includes(option)),
      );

      return matchesSearch && matchesFilters;
    });
  }, [query, selectedFilters]);

  const totalResults = remoteState.active ? remoteState.total : filteredStories.length;
  const totalPages = remoteState.active
    ? remoteState.totalPages
    : Math.max(1, Math.ceil(filteredStories.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visibleStories = remoteState.active
    ? remoteState.items
    : filteredStories.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const activeFilterChips = Object.entries(selectedFilters).flatMap(([group, options]) =>
    options.map((option) => ({ group, option })),
  );
  const hasActiveFilters = query.trim() !== '' || activeFilterChips.length > 0;

  function toggleAccordion(key) {
    setOpenAccordions((current) => ({ ...current, [key]: !current[key] }));
  }

  function updateFilter(group, option, checked) {
    setPage(1);
    setSelectedFilters((current) => ({
      ...current,
      [group]: checked
        ? [...current[group], option]
        : current[group].filter((item) => item !== option),
    }));
  }

  function clearFilters() {
    setQuery('');
    setSelectedFilters({
      products: [],
      industries: [],
      businessSizes: [],
      topics: [],
    });
    setPage(1);
  }

  return (
    <main className="product-page bg-white text-[#181818]">
      {/* Section 0: Hero with Right-Side Vidyard Video */}
      <section
        className="relative overflow-hidden"
        style={{ background: 'linear-gradient(180deg, #eaf5fe 0%, #ffffff 100%)' }}
      >
        <img
          src={customerStoriesHero.background}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-auto w-full object-cover object-bottom opacity-90"
        />

        <div className="container-page relative z-10 grid items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-2 lg:gap-14">
          <div>
            <h1
              className="font-display m-0 text-4xl leading-[1.15] font-normal tracking-[-0.48px] md:text-[3rem] md:leading-[3.5rem]"
              style={{ color: '#001e5b' }}
            >
              {customerStoriesHero.title}
            </h1>
            <p className="mt-5 max-w-xl font-sans text-lg leading-7 text-[#181818] md:text-xl md:leading-[1.875rem]">
              {customerStoriesHero.description}
            </p>
          </div>

          <div>
            <HeroVideo video={customerStoriesHero.video} />
          </div>
        </div>
      </section>

      {/* Section 1: Customer Success with Agentforce (3 cards) */}
      <section className="bg-white py-12 md:py-16">
        <div className="container-page px-4 sm:px-6">
          <h2
            className="font-display text-center text-[1.75rem] leading-tight font-normal tracking-[-0.128px] md:text-[2rem] md:leading-10"
            style={{ color: '#001e5b' }}
          >
            {agentforceSuccessSection.heading}
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {agentforceSuccessSection.cards.map((card) => (
              <FeaturedResourceCard key={card.id} card={card} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Customer Success with Data 360 (5 cards: 3 + 2 centered) */}
      <section className="bg-white py-12 md:py-16">
        <div className="container-page px-4 sm:px-6">
          <h2
            className="font-display text-center text-[1.75rem] leading-tight font-normal tracking-[-0.128px] md:text-[2rem] md:leading-10"
            style={{ color: '#001e5b' }}
          >
            {data360SuccessSection.heading}
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {data360SuccessSection.cards.slice(0, 3).map((card) => (
              <FeaturedResourceCard key={card.id} card={card} />
            ))}
          </div>

          <div className="mx-auto mt-6 grid max-w-4xl gap-6 md:grid-cols-2">
            {data360SuccessSection.cards.slice(3).map((card) => (
              <FeaturedResourceCard key={card.id} card={card} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Explore all our customer stories (Filterable Directory + Pagination) */}
      <section id="customer-stories" className="relative scroll-mt-24 overflow-hidden bg-white py-14 md:py-20">
        <img
          src={directorySection.background}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-auto w-full object-cover object-top opacity-75"
        />

        <div className="container-page relative z-10 px-4 sm:px-6">
          <h2
            className="font-display text-center text-[1.75rem] leading-tight font-normal tracking-[-0.128px] md:text-[2rem] md:leading-10"
            style={{ color: '#001e5b' }}
          >
            {directorySection.heading}
          </h2>

          <div className="mt-10 grid items-start gap-8 lg:grid-cols-[17rem_minmax(0,1fr)]">
            {/* Filter Sidebar */}
            <aside className="rounded-2xl bg-white p-5 shadow-[0_6px_22px_rgba(3,45,96,0.08)] ring-1 ring-[#032d60]/8">
              <div className="flex items-center justify-between gap-2 pb-3">
                <h3
                  className="font-display m-0 text-xl leading-7 font-medium"
                  style={{ color: '#032d60' }}
                >
                  Filter by
                </h3>
                {hasActiveFilters ? (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="inline-flex cursor-pointer items-center gap-1.5 font-sans text-xs font-bold text-[#022ac0] underline underline-offset-2 hover:text-[#066afe]"
                  >
                    <span>Clear all</span>
                    <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" aria-hidden="true">
                      <path
                        d="M4 4l8 8M12 4l-8 8"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                      />
                    </svg>
                  </button>
                ) : null}
              </div>

              <div className="divide-y divide-[#d8dee6] border-t border-[#d8dee6]">
                {filterGroups.map((group) => {
                  const isOpen = Boolean(openAccordions[group.key]);
                  const selectedCount = selectedFilters[group.key].length;
                  const panelId = `filter-panel-${group.key}`;
                  return (
                    <div key={group.key}>
                      <h4 className="m-0">
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => toggleAccordion(group.key)}
                          className="flex w-full cursor-pointer items-center justify-between gap-2 py-4 text-left font-display text-base leading-6 font-medium text-[#032d60] hover:text-[#066afe]"
                        >
                          <span>
                            {group.label}
                            {selectedCount > 0 ? ` (${selectedCount})` : ''}
                          </span>
                          <AccordionChevron open={isOpen} />
                        </button>
                      </h4>
                      {isOpen ? (
                        <div id={panelId} className="space-y-2.5 pb-4">
                          {group.options.map((option) => {
                            const checked = selectedFilters[group.key].includes(option);
                            const inputId = `story-${group.key}-${option.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
                            return (
                              <label
                                key={option}
                                htmlFor={inputId}
                                className="flex cursor-pointer items-start gap-2.5 font-sans text-sm leading-5 text-[#181818]"
                              >
                                <input
                                  id={inputId}
                                  type="checkbox"
                                  checked={checked}
                                  onChange={(event) =>
                                    updateFilter(group.key, option, event.target.checked)
                                  }
                                  className="mt-0.5 size-4 shrink-0 accent-[#066afe]"
                                />
                                <span>{option}</span>
                              </label>
                            );
                          })}
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </aside>

            {/* Directory Results */}
            <div className="min-w-0">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p
                  className="font-sans text-base font-bold text-[#032d60]"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  {totalResults} {totalResults === 1 ? 'Result' : 'Results'}
                  {remoteState.loading ? (
                    <span className="ml-2 text-xs font-normal text-[#5c6b73]">Updating...</span>
                  ) : null}
                </p>

                <div className="w-full sm:max-w-xs">
                  <label htmlFor="customer-story-search" className="sr-only">
                    Search customer stories
                  </label>
                  <input
                    id="customer-story-search"
                    type="search"
                    value={query}
                    onChange={(event) => {
                      setQuery(event.target.value);
                      setPage(1);
                    }}
                    placeholder="Search customer stories"
                    className="block h-11 w-full rounded-full border border-[#c9c9c9] bg-white px-4 font-sans text-sm text-[#181818] outline-none focus-visible:border-[#066afe] focus-visible:ring-2 focus-visible:ring-[#066afe]"
                  />
                </div>
              </div>

              {activeFilterChips.length > 0 ? (
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {activeFilterChips.map(({ group, option }) => (
                    <button
                      key={`${group}-${option}`}
                      type="button"
                      onClick={() => updateFilter(group, option, false)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#eaf5fe] px-3 py-1 font-sans text-xs font-bold text-[#032d60] hover:bg-[#d7ecff]"
                    >
                      <span>{option}</span>
                      <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" aria-hidden="true">
                        <path
                          d="M4 4l8 8M12 4l-8 8"
                          stroke="currentColor"
                          strokeWidth="1.9"
                          strokeLinecap="round"
                        />
                      </svg>
                    </button>
                  ))}
                </div>
              ) : null}

              {visibleStories.length > 0 ? (
                <>
                  <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                    {visibleStories.map((story) => (
                      <DirectoryCard key={story.id} story={story} />
                    ))}
                  </div>

                  {totalPages > 1 ? (
                    <nav
                      aria-label="Customer stories pagination"
                      className="mt-10 flex items-center justify-center gap-2"
                    >
                      <button
                        type="button"
                        disabled={safePage <= 1}
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                        aria-label="Previous page"
                        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#d8dee6] bg-white text-sm font-bold text-[#032d60] transition-colors hover:bg-[#eaf5fe] disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        ‹
                      </button>

                      {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pageNum) => {
                        const active = pageNum === safePage;
                        return (
                          <button
                            key={pageNum}
                            type="button"
                            aria-current={active ? 'page' : undefined}
                            onClick={() => setPage(pageNum)}
                            className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-full font-sans text-sm font-bold transition-colors ${
                              active
                                ? 'bg-[#066afe] text-white'
                                : 'border border-[#d8dee6] bg-white text-[#032d60] hover:bg-[#eaf5fe]'
                            }`}
                          >
                            {pageNum}
                          </button>
                        );
                      })}

                      <button
                        type="button"
                        disabled={safePage >= totalPages}
                        onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                        aria-label="Next page"
                        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#d8dee6] bg-white text-sm font-bold text-[#032d60] transition-colors hover:bg-[#eaf5fe] disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        ›
                      </button>
                    </nav>
                  ) : null}
                </>
              ) : (
                <div className="mt-6 rounded-2xl border border-dashed border-[#c9c9c9] bg-[#f8fbff] p-10 text-center">
                  <h3
                    className="font-display text-2xl font-normal md:text-[2rem]"
                    style={{ color: '#032d60' }}
                  >
                    No items found
                  </h3>
                  <p className="mt-2 font-sans text-sm text-[#5c6b73]">
                    Try adjusting your search or clearing active filters to explore more stories.
                  </p>
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-5 inline-flex cursor-pointer items-center justify-center rounded-full bg-[#066afe] px-6 py-2.5 font-sans text-sm font-bold text-white hover:bg-[#022ac0]"
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Ready to take the next step? Pre-footer + Bottom Backdrop */}
      <section className="relative isolate overflow-hidden pt-14 pb-36 sm:pb-44 md:pt-20 md:pb-52">
        <img
          src={nextStepSection.backdropImage}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 left-0 -z-10 h-auto w-full object-cover object-bottom"
        />

        <div className="container-page px-4 sm:px-6">
          <h2
            className="font-display text-center text-[1.75rem] leading-tight font-normal tracking-[-0.128px] md:text-[2rem] md:leading-10"
            style={{ color: '#001e5b' }}
          >
            {nextStepSection.heading}
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {nextStepSection.cards.map((card) => (
              <article
                key={card.id}
                className="flex flex-col rounded-2xl bg-white p-8 shadow-[0_8px_28px_rgba(3,45,96,0.1)] ring-1 ring-[#032d60]/5 transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#eaf5fe]">
                  <img src={card.icon} alt="" width={20} height={20} className="h-5 w-5 object-contain" />
                </div>
                <h3
                  className="font-display mt-5 text-2xl leading-8 font-normal"
                  style={{ color: '#023248' }}
                >
                  {card.title}
                </h3>
                <p className="mt-3 flex-1 font-sans text-base leading-6 text-[#181818]">
                  {card.description}
                </p>
                {card.href?.startsWith('/') ? (
                  <Link
                    to={card.href}
                    className="mt-6 inline-flex w-fit font-sans text-base leading-6 font-bold text-[#022ac0] underline decoration-1 underline-offset-4 hover:text-[#066afe]"
                    style={{ color: '#022ac0' }}
                  >
                    {card.ctaLabel}
                  </Link>
                ) : (
                  <a
                    href={card.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex w-fit font-sans text-base leading-6 font-bold text-[#022ac0] underline decoration-1 underline-offset-4 hover:text-[#066afe]"
                    style={{ color: '#022ac0' }}
                  >
                    {card.ctaLabel}
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <AskPiper />
    </main>
  );
}
