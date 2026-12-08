import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { customerStories } from '../../data/homeCustomerStories.js';

const AUTOPLAY_MS = 5000;
const GAP = 20;

function StoryCard({ story, playing, onInteract }) {
  const videoRef = useRef(null);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || expanded) return undefined;
    if (playing) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
    return undefined;
  }, [playing, expanded]);

  function handlePlayClick() {
    onInteract?.();
    if (!story.video) return;
    setExpanded(true);
    const video = videoRef.current;
    if (video) {
      video.muted = false;
      video.currentTime = 0;
      video.play().catch(() => {});
    }
  }

  return (
    <article
      data-story-card
      className="relative aspect-video w-[min(86vw,920px)] shrink-0 overflow-hidden rounded-[27px] bg-black shadow-2xl"
    >
      {story.video ? (
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          poster={story.poster.src}
          muted={!expanded}
          controls={expanded}
          loop={!expanded}
          playsInline
          preload="metadata"
        >
          <source src={story.video} type="video/mp4" />
        </video>
      ) : (
        <img src={story.poster.src} alt="" className="absolute inset-0 h-full w-full object-cover" />
      )}
      {!expanded ? (
        <>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black via-black/70 to-transparent" />
          {story.video ? (
            <button
              type="button"
              onClick={handlePlayClick}
              aria-label={`Play ${story.title}`}
              className="absolute top-[38%] left-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/95 shadow-lg transition-transform hover:scale-105"
            >
              <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7">
                <path d="M8 5.5v13l11-6.5-11-6.5z" fill="#032d60" />
              </svg>
            </button>
          ) : (
            <Link
              to={story.href}
              aria-label={`Read ${story.title}`}
              className="absolute top-[38%] left-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/95 shadow-lg transition-transform hover:scale-105"
            >
              <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7">
                <path d="M8 5.5v13l11-6.5-11-6.5z" fill="#032d60" />
              </svg>
            </Link>
          )}
          <div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-3 p-5 text-left md:p-8">
            <img src={story.logo.src} alt={story.logo.alt} className="h-8 w-auto max-w-[55%] object-contain object-left" />
            <h3
              className="m-0 max-w-[420px] font-display text-lg leading-tight font-medium tracking-tight lg:text-2xl"
              style={{ color: '#ffffff' }}
            >
              {story.title}
            </h3>
            <Link
              to={story.href}
              className="mt-1 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-display text-sm no-underline hover:bg-white/90 sm:text-base"
              style={{ color: '#032d60' }}
            >
              {story.ctaLabel}
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </>
      ) : (
        <button
          type="button"
          onClick={() => setExpanded(false)}
          aria-label="Close video player controls"
          className="absolute top-4 right-4 z-10 cursor-pointer rounded-full bg-black/75 px-3 py-1.5 text-xs font-semibold text-white hover:bg-black"
        >
          Close
        </button>
      )}
    </article>
  );
}

function ControlButton({ label, onClick, children }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#032d60] transition-colors hover:bg-[#032d60] hover:text-white focus-visible:ring-2 focus-visible:ring-white"
    >
      {children}
    </button>
  );
}

function CustomerStories() {
  const trackRef = useRef(null);
  const dragRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [cardWidth, setCardWidth] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const count = customerStories.length;

  useEffect(() => {
    function measure() {
      const card = trackRef.current?.querySelector('[data-story-card]');
      if (card) setCardWidth(card.getBoundingClientRect().width);
    }
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  function goTo(nextIndex) {
    setIndex((nextIndex + count) % count);
  }

  function onPointerDown(event) {
    if (event.target.closest('a, button')) return;
    dragRef.current = { startX: event.clientX, lastX: event.clientX };
    setDragging(true);
    setPaused(true);
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      /* Pointer capture is unavailable for some synthetic events. */
    }
  }

  function onPointerMove(event) {
    if (!dragRef.current) return;
    dragRef.current.lastX = event.clientX;
    setDragX(event.clientX - dragRef.current.startX);
  }

  function onPointerUp() {
    if (!dragRef.current) return;
    const moved = dragRef.current.lastX - dragRef.current.startX;
    dragRef.current = null;
    setDragging(false);
    setDragX(0);
    if (moved <= -48) goTo(index + 1);
    else if (moved >= 48) goTo(index - 1);
  }

  useEffect(() => {
    if (paused) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % count);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [paused, count]);

  const offset = cardWidth
    ? `translateX(calc(50vw - ${index * (cardWidth + GAP) + cardWidth / 2}px + ${dragX}px))`
    : 'translateX(max(1rem, calc(50vw - 460px)))';

  return (
    <section
      className="relative w-full overflow-x-clip pt-2 pb-10"
      style={{ backgroundColor: '#0434d4' }}
      aria-roledescription="carousel"
      aria-label="Customer stories"
    >
      <div className="overflow-hidden">
        <div
          ref={trackRef}
          className={`flex w-max cursor-grab touch-pan-y active:cursor-grabbing ${dragging ? '' : 'transition-transform duration-500 ease-out'}`}
          style={{ gap: `${GAP}px`, transform: offset }}
          aria-live="polite"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          {customerStories.map((story, storyIndex) => (
            <StoryCard
              key={story.id}
              story={story}
              playing={!paused && Math.abs(storyIndex - index) <= 1}
              onInteract={() => setPaused(true)}
            />
          ))}
        </div>
      </div>

      <div className="relative flex flex-row justify-center px-5 pt-6 md:px-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/15 p-2">
          <ControlButton
            label={paused ? 'Play carousel' : 'Pause carousel'}
            onClick={() => setPaused((value) => !value)}
          >
            {paused ? (
              <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                <path d="M8 5v14l11-7z" fill="currentColor" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" fill="currentColor" />
              </svg>
            )}
          </ControlButton>
          <ControlButton label="Previous slide" onClick={() => goTo(index - 1)}>
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
              <path d="M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z" fill="currentColor" />
            </svg>
          </ControlButton>
          <ControlButton label="Next slide" onClick={() => goTo(index + 1)}>
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
              <path d="M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" fill="currentColor" />
            </svg>
          </ControlButton>
        </div>
      </div>
    </section>
  );
}

export default CustomerStories;
