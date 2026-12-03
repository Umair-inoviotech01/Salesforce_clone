import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button.jsx';
import {
  customerFilms,
  customerImpactStories,
  customerStoriesHero,
  customerStoryCards,
  customerVoices,
  getStartedCards,
} from '../data/customerStoriesPage.js';

const INITIAL_STORY_COUNT = 6;

const filterGroups = [
  { key: 'products', label: 'Products' },
  { key: 'industries', label: 'Industries' },
  { key: 'businessSizes', label: 'Business sizes' },
  { key: 'topics', label: 'Topics' },
].map((group) => ({
  ...group,
  options: [
    ...new Set(customerStoryCards.flatMap((story) => story[group.key])),
  ].sort((a, b) => a.localeCompare(b)),
}));

function SafeImage({ src, alt, fallbackLabel, className }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={`${fallbackLabel} image unavailable`}
        className={`${className} flex items-center justify-center bg-sf-wash px-4 text-center font-display text-xl font-semibold text-sf-blue-deep`}
      >
        {fallbackLabel}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={className}
      onError={() => setFailed(true)}
    />
  );
}

function ExternalLink({ href, className, children }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {children}
    </a>
  );
}

function ImpactCard({ story }) {
  return (
    <article className="overflow-hidden rounded-2xl bg-white shadow-sm">
      <ExternalLink
        href={story.href}
        className="group block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sf-blue-bright"
      >
        <SafeImage
          src={story.image}
          alt={story.imageAlt}
          fallbackLabel={story.customer}
          className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
        <div className="p-5">
          <div className="flex h-10 items-center">
            <SafeImage
              src={story.logo}
              alt={story.logoAlt}
              fallbackLabel={story.customer}
              className="max-h-9 max-w-32 object-contain object-left"
            />
          </div>
          <p className="mt-4 font-display text-3xl font-semibold text-sf-blue-deep">
            {story.result}
          </p>
          <p className="mt-1 min-h-12 text-sm leading-6 text-sf-text/85">
            {story.detail}
          </p>
          <span className="mt-4 inline-flex text-sm font-semibold text-sf-blue-bright group-hover:underline">
            Explore {story.customer}&apos;s story
          </span>
        </div>
      </ExternalLink>
    </article>
  );
}

function FilterFieldset({ group, selected, onChange }) {
  return (
    <fieldset className="min-w-0 border-b border-sf-navy/10 py-4 last:border-b-0">
      <legend className="font-display text-base font-semibold text-sf-navy">
        {group.label}
      </legend>
      <div className="mt-3 space-y-2">
        {group.options.map((option) => {
          const id = `story-filter-${group.key}-${option
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')}`;
          return (
            <label
              key={option}
              htmlFor={id}
              className="flex cursor-pointer items-start gap-2 text-sm leading-5 text-sf-text/85"
            >
              <input
                id={id}
                type="checkbox"
                checked={selected.includes(option)}
                onChange={(event) =>
                  onChange(group.key, option, event.target.checked)
                }
                className="mt-0.5 size-4 shrink-0 accent-sf-blue-bright"
              />
              <span>{option}</span>
            </label>
          );
        })}
        {group.options.length === 0 ? (
          <p className="text-sm text-sf-text/65">No options in this sample.</p>
        ) : null}
      </div>
    </fieldset>
  );
}

function StoryCard({ story }) {
  const tags = [
    ...story.products.slice(0, 2),
    ...story.industries.slice(0, 1),
  ];

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-sf-navy/10 bg-white shadow-sm">
      <SafeImage
        src={story.image}
        alt={story.imageAlt}
        fallbackLabel={story.customer}
        className="aspect-[16/9] w-full object-cover"
      />
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-sf-blue-deep">
          Customer story
        </p>
        <p className="mt-2 text-sm font-semibold text-sf-navy">{story.customer}</p>
        <h3 className="mt-1 font-display text-xl font-semibold text-sf-navy">
          {story.title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-6 text-sf-text/80">
          {story.description}
        </p>
        {tags.length > 0 ? (
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Story categories">
            {tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-sf-wash px-3 py-1 text-xs font-medium text-sf-navy"
              >
                {tag}
              </li>
            ))}
          </ul>
        ) : null}
        <ExternalLink
          href={story.href}
          className="mt-5 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline"
        >
          Read customer story
        </ExternalLink>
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
  const [showAllStories, setShowAllStories] = useState(false);
  const [filmIndex, setFilmIndex] = useState(0);
  const [voiceIndex, setVoiceIndex] = useState(0);

  const filteredStories = useMemo(() => {
    const searchTerm = query.trim().toLocaleLowerCase();

    return customerStoryCards.filter((story) => {
      const matchesSearch =
        !searchTerm ||
        `${story.customer} ${story.title}`.toLocaleLowerCase().includes(searchTerm);

      const matchesFilters = Object.entries(selectedFilters).every(
        ([group, selected]) =>
          selected.length === 0 ||
          selected.some((option) => story[group].includes(option)),
      );

      return matchesSearch && matchesFilters;
    });
  }, [query, selectedFilters]);

  const visibleStories = showAllStories
    ? filteredStories
    : filteredStories.slice(0, INITIAL_STORY_COUNT);
  const hasActiveFilters =
    query.trim() !== '' ||
    Object.values(selectedFilters).some((selected) => selected.length > 0);

  function updateFilter(group, option, checked) {
    setShowAllStories(false);
    setSelectedFilters((current) => ({
      ...current,
      [group]: checked
        ? [...current[group], option]
        : current[group].filter((selected) => selected !== option),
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
    setShowAllStories(false);
  }

  function shiftFilm(direction) {
    setFilmIndex(
      (current) =>
        (current + direction + customerFilms.length) % customerFilms.length,
    );
  }

  function shiftVoice(direction) {
    setVoiceIndex(
      (current) =>
        (current + direction + customerVoices.length) % customerVoices.length,
    );
  }

  const activeFilm = customerFilms[filmIndex];
  const activeVoice = customerVoices[voiceIndex];

  return (
    <main>
      <section className="bg-sf-wash">
        <div className="container-page py-16 md:py-24">
          <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">
            Customer stories
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-4xl font-semibold leading-tight tracking-tight text-sf-navy md:text-6xl">
            {customerStoriesHero.title}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-sf-text/85">
            {customerStoriesHero.description}
          </p>
          <Button as="a" href="#customer-stories" className="mt-8">
            {customerStoriesHero.ctaLabel}
          </Button>
        </div>
      </section>

      <section className="bg-white">
        <div className="container-page py-14 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">
              Customer impact
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-sf-navy md:text-4xl">
              Impact by the numbers
            </h2>
            <p className="mt-4 text-base leading-7 text-sf-text/80">
              Explore measurable outcomes shared in customer stories.
            </p>
          </div>
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {customerImpactStories.map((story) => (
              <ImpactCard key={story.id} story={story} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sf-wash">
        <div className="container-page py-14 md:py-20">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">
                Customer films
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-sf-navy md:text-4xl">
                Press play on possibility
              </h2>
              <p className="mt-4 text-base leading-7 text-sf-text/80">
                Meet customers sharing their Salesforce journeys and ideas for what comes next.
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                aria-label="Previous customer film"
                onClick={() => shiftFilm(-1)}
                className="inline-flex size-11 items-center justify-center rounded-full border border-sf-navy/20 bg-white text-xl text-sf-navy hover:border-sf-blue-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sf-blue-bright"
              >
                <span aria-hidden="true">←</span>
              </button>
              <button
                type="button"
                aria-label="Next customer film"
                onClick={() => shiftFilm(1)}
                className="inline-flex size-11 items-center justify-center rounded-full border border-sf-navy/20 bg-white text-xl text-sf-navy hover:border-sf-blue-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sf-blue-bright"
              >
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
          <article
            aria-live="polite"
            className="mt-8 grid overflow-hidden rounded-3xl bg-white shadow-sm md:grid-cols-2"
          >
            <SafeImage
              src={activeFilm.image}
              alt={activeFilm.imageAlt}
              fallbackLabel={activeFilm.customer}
              className="aspect-video h-full w-full object-cover"
            />
            <div className="flex flex-col justify-center p-6 md:p-10">
              <SafeImage
                src={activeFilm.logo}
                alt={activeFilm.logoAlt}
                fallbackLabel={activeFilm.customer}
                className="max-h-10 max-w-40 object-contain object-left"
              />
              <h3 className="mt-5 font-display text-2xl font-semibold text-sf-navy">
                {activeFilm.customer}
              </h3>
              <p className="mt-3 text-base leading-7 text-sf-text/80">
                {activeFilm.summary}
              </p>
              <ExternalLink
                href={activeFilm.href}
                className="mt-6 inline-flex font-semibold text-sf-blue-bright hover:underline"
              >
                Explore the customer story
              </ExternalLink>
              <p className="mt-4 text-xs text-sf-text/65">
                Film {filmIndex + 1} of {customerFilms.length}
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className="bg-white">
        <div className="container-page py-14 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">
              Customer perspectives
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-sf-navy md:text-4xl">
              The Salesforce difference
            </h2>
          </div>
          <article
            aria-live="polite"
            className="mx-auto mt-8 max-w-4xl rounded-3xl bg-sf-navy p-6 text-white md:p-10"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-sf-teal">
              {activeVoice.customer}
            </p>
            <p className="mt-4 font-display text-xl leading-8 md:text-2xl">
              {activeVoice.summary}
            </p>
            <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-semibold">{activeVoice.name}</p>
                <p className="mt-1 text-sm text-white/75">{activeVoice.role}</p>
              </div>
              <div className="flex items-center gap-3">
                <ExternalLink
                  href={activeVoice.href}
                  className="text-sm font-semibold text-sf-teal hover:underline"
                >
                  Read their story
                </ExternalLink>
                <button
                  type="button"
                  aria-label="Previous customer perspective"
                  onClick={() => shiftVoice(-1)}
                  className="inline-flex size-10 items-center justify-center rounded-full border border-white/40 text-lg hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span aria-hidden="true">←</span>
                </button>
                <button
                  type="button"
                  aria-label="Next customer perspective"
                  onClick={() => shiftVoice(1)}
                  className="inline-flex size-10 items-center justify-center rounded-full border border-white/40 text-lg hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
            <p className="mt-5 text-xs text-white/65">
              Perspective {voiceIndex + 1} of {customerVoices.length}
            </p>
          </article>
        </div>
      </section>

      <section className="bg-sf-wash">
        <div className="container-page py-14 md:py-20">
          <h2 className="font-display text-center text-3xl font-semibold text-sf-navy md:text-4xl">
            Get started
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {getStartedCards.map((card) => (
              <article
                key={card.id}
                className="flex flex-col rounded-2xl bg-white p-6 shadow-sm"
              >
                <h3 className="font-display text-xl font-semibold text-sf-navy">
                  {card.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-sf-text/80">
                  {card.description}
                </p>
                {card.href.startsWith('/') ? (
                  <Link
                    to={card.href}
                    className="mt-5 text-sm font-semibold text-sf-blue-bright hover:underline"
                  >
                    {card.label}
                  </Link>
                ) : (
                  <ExternalLink
                    href={card.href}
                    className="mt-5 text-sm font-semibold text-sf-blue-bright hover:underline"
                  >
                    {card.label}
                  </ExternalLink>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="customer-stories" className="scroll-mt-24 bg-white">
        <div className="container-page py-14 md:py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">
              Browse customer stories
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-sf-navy md:text-4xl">
              Find a story that sparks your next big idea
            </h2>
            <p className="mt-4 text-base leading-7 text-sf-text/80">
              Search this curated local collection or combine filters to find relevant examples.
            </p>
          </div>

          <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(15rem,0.8fr)_minmax(0,2fr)]">
            <aside className="rounded-2xl border border-sf-navy/10 bg-sf-wash/50 p-5">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-xl font-semibold text-sf-navy">
                  Filter by
                </h3>
                <button
                  type="button"
                  onClick={clearFilters}
                  disabled={!hasActiveFilters}
                  className="text-sm font-semibold text-sf-blue-bright underline-offset-2 hover:underline disabled:cursor-not-allowed disabled:text-sf-text/40 disabled:no-underline"
                >
                  Clear filters
                </button>
              </div>
              <div className="mt-2 divide-y divide-sf-navy/10">
                {filterGroups.map((group) => (
                  <FilterFieldset
                    key={group.key}
                    group={group}
                    selected={selectedFilters[group.key]}
                    onChange={updateFilter}
                  />
                ))}
              </div>
            </aside>

            <div className="min-w-0">
              <label
                htmlFor="customer-story-search"
                className="text-sm font-semibold text-sf-navy"
              >
                Search by customer or story title
              </label>
              <input
                id="customer-story-search"
                type="search"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setShowAllStories(false);
                }}
                placeholder="Search stories"
                className="mt-2 block w-full rounded-xl border border-sf-navy/20 bg-white px-4 py-3 text-base text-sf-navy outline-none focus-visible:ring-2 focus-visible:ring-sf-blue-bright"
              />

              <p
                className="mt-4 text-sm text-sf-text/75"
                aria-live="polite"
                aria-atomic="true"
              >
                Showing {visibleStories.length} of {filteredStories.length} stories
                <span className="sr-only"> in the local sample.</span>
              </p>

              {filteredStories.length > 0 ? (
                <>
                  <div className="mt-4 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                    {visibleStories.map((story) => (
                      <StoryCard key={story.id} story={story} />
                    ))}
                  </div>
                  {filteredStories.length > INITIAL_STORY_COUNT ? (
                    <button
                      type="button"
                      onClick={() => setShowAllStories((visible) => !visible)}
                      className="mt-8 rounded-full border border-sf-blue-bright px-5 py-3 text-sm font-semibold text-sf-blue-deep hover:bg-sf-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sf-blue-bright"
                    >
                      {showAllStories ? 'Show fewer stories' : 'Show more stories'}
                    </button>
                  ) : null}
                </>
              ) : (
                <div className="mt-5 rounded-2xl border border-dashed border-sf-navy/20 bg-sf-wash/50 p-8 text-center">
                  <h3 className="font-display text-xl font-semibold text-sf-navy">
                    No stories found
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-sf-text/75">
                    Try another search or clear some filters to see more customer stories.
                  </p>
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-4 font-semibold text-sf-blue-bright underline underline-offset-2"
                  >
                    Clear search and filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
