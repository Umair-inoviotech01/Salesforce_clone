import { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  customerStories,
  customerStoriesSection,
} from '../../data/homeCustomerStories.js';

const AUTOPLAY_MS = 4500;

function StoryCard({ story }) {
  return (
    <Link
      to={story.href}
      className="group relative mx-2 block aspect-[3/4] max-h-[70vh] w-[min(86vw,360px)] shrink-0 overflow-hidden rounded-[27px] bg-black/40 shadow-2xl outline-none focus-visible:ring-2 focus-visible:ring-white sm:aspect-video sm:max-h-none sm:w-[480px] md:w-[680px] lg:mx-4 lg:w-[860px] xl:w-[960px]"
    >
      <img
        src={story.poster.src}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        loading="lazy"
        onError={(event) => {
          event.currentTarget.style.visibility = 'hidden';
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-black via-black/70 to-transparent sm:h-2/3"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-3 p-5 text-left md:p-10">
        <img
          src={story.logo.src}
          alt={story.logo.alt}
          className="h-8 w-auto max-w-[60%] object-contain object-left"
          loading="lazy"
          onError={(event) => {
            event.currentTarget.style.visibility = 'hidden';
          }}
        />
        <h3 className="font-display m-0 max-w-[360px] text-lg leading-tight tracking-tight text-white lg:text-2xl">
          {story.title}
        </h3>
        <span className="font-display mt-2 inline-flex w-full max-w-[360px] items-center justify-center self-start rounded-full border border-white/30 bg-white px-5 py-3 text-sm text-[#023248] transition-colors group-hover:bg-white/90 sm:w-fit sm:text-base">
          {story.ctaLabel}
        </span>
      </div>
      <span className="sr-only">{story.poster.alt}</span>
    </Link>
  );
}

function ControlButton({ label, onClick, children }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="text-sf-navy hover:bg-sf-navy flex h-10 w-10 items-center justify-center rounded-full bg-white transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white"
    >
      {children}
    </button>
  );
}

function CustomerStories() {
  const baseId = useId();
  const trackRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = customerStories.length;

  function goTo(nextIndex) {
    setIndex((nextIndex + count) % count);
  }

  useEffect(() => {
    if (paused) return undefined;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % count);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [paused, count]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const active = track.children[index];
    if (!active) return;
    active.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }, [index]);

  return (
    <section
      className="bg-sf-soft-blue relative w-full overflow-x-clip py-10 md:py-14"
      aria-labelledby={`${baseId}-heading`}
      aria-roledescription="carousel"
    >
      <div className="mx-auto mb-8 flex max-w-6xl flex-col items-center px-6 text-center sm:mb-12 sm:px-0 lg:pt-8">
        <h2
          id={`${baseId}-heading`}
          className="font-display text-3xl leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
        >
          {customerStoriesSection.headingBefore}
          <span className="text-[#00b3ff]">{customerStoriesSection.headingAccent}</span>
        </h2>
      </div>

      <div
        ref={trackRef}
        className="flex w-full snap-x snap-mandatory gap-0 overflow-x-auto scroll-smooth px-[max(1rem,calc((100%-960px)/2))] pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-live="polite"
      >
        {customerStories.map((story, storyIndex) => (
          <div
            key={story.id}
            className="snap-center"
            aria-hidden={storyIndex !== index}
            aria-label={`Slide ${storyIndex + 1} of ${count}`}
          >
            <StoryCard story={story} />
          </div>
        ))}
      </div>

      <div className="relative flex flex-row justify-center px-5 pt-6 md:px-10">
        <div className="inline-flex flex-row items-center gap-2 rounded-full border border-white/40 bg-white/20 p-2">
          <ControlButton
            label={paused ? 'Play carousel' : 'Pause carousel'}
            onClick={() => setPaused((value) => !value)}
          >
            {paused ? (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                <path d="M8 5v14l11-7z" fill="currentColor" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" fill="currentColor" />
              </svg>
            )}
          </ControlButton>
          <ControlButton label="Previous slide" onClick={() => goTo(index - 1)}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
              <path d="M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z" fill="currentColor" />
            </svg>
          </ControlButton>
          <ControlButton label="Next slide" onClick={() => goTo(index + 1)}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
              <path d="M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" fill="currentColor" />
            </svg>
          </ControlButton>
        </div>
      </div>
    </section>
  );
}

export default CustomerStories;
