import { useEffect, useState } from 'react';
import { homeChapterStage } from '../../data/homeHero.js';
import CloudQ3 from './CloudQ3.jsx';

function TopicIcon({ type }) {
  if (type === 'q3') {
    return <CloudQ3 className="h-9 w-12 shrink-0" />;
  }
  if (type === 'cloud') {
    return (
      <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" aria-hidden="true">
        <path
          d="M29 27H13.5a6.5 6.5 0 1 1 1.2-12.9A7.2 7.2 0 0 1 28.6 18 5 5 0 0 1 29 27z"
          fill="#32b4ff"
        />
      </svg>
    );
  }
  if (type === 'spark') {
    return (
      <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" aria-hidden="true">
        <path d="M20 6l2.2 8.2L30 16.5l-7.8 2.3L20 27l-2.2-8.2L10 16.5l7.8-2.3L20 6z" fill="#8fd4ff" />
      </svg>
    );
  }
  if (type === 'grid') {
    return (
      <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" aria-hidden="true">
        {[0, 1, 2].map((row) =>
          [0, 1, 2].map((col) => (
            <rect
              key={`${row}-${col}`}
              x={9 + col * 8}
              y={9 + row * 8}
              width="5.5"
              height="5.5"
              rx="1.2"
              fill="#ffffff"
            />
          )),
        )}
      </svg>
    );
  }
  if (type === 'diamond') {
    return (
      <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" aria-hidden="true">
        <path
          d="M20 8l10 12-10 12L10 20 20 8z"
          fill="none"
          stroke="#9ad7ff"
          strokeWidth="2.2"
        />
        <path d="M14 20h12" stroke="#9ad7ff" strokeWidth="2.2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" aria-hidden="true">
      <circle cx="16" cy="16" r="5" fill="#ff5c5c" />
      <circle cx="25" cy="15" r="5" fill="#3ddc84" />
      <circle cx="15" cy="25" r="5" fill="#3b82f6" />
      <circle cx="24" cy="25" r="5" fill="#f5c542" />
    </svg>
  );
}

function ControlIcon({ type }) {
  if (type === 'play') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <path d="M8 6.5v11l9-5.5-9-5.5z" fill="#032d60" />
      </svg>
    );
  }
  if (type === 'pause') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <path d="M7 6h3.2v12H7V6zm6.8 0H17v12h-3.2V6z" fill="#032d60" />
      </svg>
    );
  }
  const left = type === 'prev';
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <path
        d={left ? 'M14.5 6.5 8.5 12l6 5.5' : 'M9.5 6.5 15.5 12l-6 5.5'}
        fill="none"
        stroke="#032d60"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ChapterStage() {
  const { topics } = homeChapterStage;
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % topics.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [playing, topics.length]);

  function step(direction) {
    setActive((current) => (current + direction + topics.length) % topics.length);
  }

  return (
    <section
      className="relative overflow-hidden text-white"
      style={{ background: 'linear-gradient(180deg, #02164f 0%, #0326a6 46%, #0434d4 100%)' }}
      aria-labelledby="home-chapter-heading"
    >
      <div className="px-4 pt-8 sm:px-6">
        <div className="mx-auto max-w-6xl overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex w-max min-w-full justify-center gap-3 pb-1" role="list">
            {topics.map((topic, index) => {
              const selected = index === active;
              return (
                <button
                  key={topic.id}
                  type="button"
                  role="listitem"
                  aria-pressed={selected}
                  onClick={() => setActive(index)}
                  className={`flex w-[164px] shrink-0 items-center gap-2.5 rounded-[18px] px-3 py-3 text-left transition ${
                    selected
                      ? 'border-2 border-white bg-[#071433]'
                      : 'border border-white/25 bg-[#071433]/80 hover:border-white/50'
                  }`}
                >
                  <TopicIcon type={topic.icon} />
                  <span className="font-display text-[13px] leading-tight font-semibold text-white">
                    {topic.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 p-1.5">
            <button
              type="button"
              className="grid h-9 w-9 place-items-center rounded-full bg-white"
              aria-label={playing ? 'Pause topics' : 'Play topics'}
              onClick={() => setPlaying((current) => !current)}
            >
              <ControlIcon type={playing ? 'pause' : 'play'} />
            </button>
            <button
              type="button"
              className="grid h-9 w-9 place-items-center rounded-full bg-white"
              aria-label="Previous topic"
              onClick={() => step(-1)}
            >
              <ControlIcon type="prev" />
            </button>
            <button
              type="button"
              className="grid h-9 w-9 place-items-center rounded-full bg-white"
              aria-label="Next topic"
              onClick={() => step(1)}
            >
              <ControlIcon type="next" />
            </button>
          </div>
        </div>
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pt-16 pb-4 sm:px-6 sm:pt-20">
        <h2
          id="home-chapter-heading"
          className="mx-auto max-w-4xl text-center font-display text-[clamp(2.15rem,4.7vw,4.35rem)] leading-[1.08] font-semibold tracking-[-0.03em] sm:px-16"
          style={{ color: '#ffffff' }}
        >
          {homeChapterStage.headingLead}
          <span className="mt-1 block">
            {homeChapterStage.headingRest}{' '}
            <span style={{ color: '#1aa7ff' }}>{homeChapterStage.headingAccent}</span>
          </span>
        </h2>
      </div>
    </section>
  );
}
