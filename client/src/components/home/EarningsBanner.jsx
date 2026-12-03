import { useState } from 'react';
import { earningsBanner } from '../../data/homeHero.js';
import CloudQ3 from './CloudQ3.jsx';

function Chevron({ up }) {
  return (
    <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none">
      <path
        d={up ? 'm5 15 7-7 7 7' : 'm5 9 7 7 7-7'}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  );
}

function GuestMark({ type }) {
  if (type === 'openai') {
    return (
      <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white text-[10px] font-bold text-black">
        ✳
      </span>
    );
  }
  return (
    <span className="grid h-5 w-5 shrink-0 grid-cols-2 gap-0.5 rounded-full bg-white p-1" aria-hidden="true">
      <span className="rounded-full bg-black" />
      <span className="rounded-full bg-black" />
      <span className="rounded-full bg-black" />
      <span className="rounded-full bg-black" />
    </span>
  );
}

function SpeakerCard({ person }) {
  return (
    <figure className="relative overflow-hidden rounded-2xl bg-[#8ecfff]">
      <img src={person.image} alt="" className="aspect-[4/5] w-full object-cover object-top" />
      <figcaption className="absolute inset-x-1.5 bottom-1.5 rounded-2xl bg-[#16324f]/88 px-2 py-1.5 text-center">
        <span className="flex items-center justify-center gap-1 font-display text-[11px] font-semibold leading-tight sm:text-xs">
          {person.mark ? <GuestMark type={person.mark} /> : null}
          {person.name}
        </span>
        <span className="mt-0.5 block text-[10px] leading-tight text-white/80">{person.role}</span>
      </figcaption>
    </figure>
  );
}

function Q3Mark() {
  return (
    <div className="flex items-center gap-2 text-white" aria-hidden="true">
      <svg viewBox="0 0 150 110" className="h-20 w-28 shrink-0 sm:h-24 sm:w-32">
        <path d="M18 22l2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5z" fill="#7ecbff" />
        <path d="M128 14l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5 1.5-4z" fill="#d7f1ff" />
        <path
          d="M38 18c-16 8-24 24-22 42 2 20 18 34 38 36 16 2 32-6 40-20"
          fill="none"
          stroke="#f4fbff"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path d="M78 78c8 10 8 18 2 24" fill="none" stroke="#f4fbff" strokeWidth="7" strokeLinecap="round" />
        <text x="58" y="78" fill="#f4fbff" fontSize="54" fontFamily="Arial, sans-serif" fontWeight="700">
          3
        </text>
      </svg>
      <p className="font-display text-xl leading-none font-semibold sm:text-2xl" style={{ color: '#ffffff' }}>
        FY27
        <span className="mt-1 block font-medium">Financial</span>
        <span className="block font-medium">Results</span>
      </p>
    </div>
  );
}

export default function EarningsBanner() {
  const [open, setOpen] = useState(true);

  if (!open) {
    return (
      <button
        type="button"
        className="flex min-h-[90px] w-full flex-col items-center justify-center gap-2 bg-[#066AFE] px-4 py-3 text-center font-display text-base font-medium leading-snug text-white hover:bg-[#075ce0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-lg"
        aria-expanded="false"
        aria-controls="earnings-marquee-panel"
        onClick={() => setOpen(true)}
      >
        <span className="max-w-2xl">{earningsBanner.collapsedLabel}</span>
        <Chevron />
      </button>
    );
  }

  return (
    <section id="earnings-marquee-panel" className="relative overflow-hidden bg-[#032d60] text-white">
      <div className="container-page grid items-center gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:py-10">
        <div>
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <CloudQ3 className="h-11 w-16 shrink-0" />
              <p className="font-display text-lg font-semibold sm:text-xl">{earningsBanner.kicker}</p>
            </div>
            <button
              type="button"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:hidden"
              aria-expanded="true"
              aria-controls="earnings-marquee-panel"
              aria-label="Collapse earnings details"
              onClick={() => setOpen(false)}
            >
              <Chevron up />
            </button>
          </div>
          <h2
            className="mt-5 max-w-xl font-display text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl"
            style={{ color: '#ffffff' }}
          >
            {earningsBanner.title}
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-6 text-white/90 sm:text-base">{earningsBanner.body}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={earningsBanner.primary.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-white px-5 py-3 font-display text-sm font-semibold text-[#032d60] hover:bg-[#eef3f8]"
            >
              {earningsBanner.primary.label}
            </a>
            <a
              href={earningsBanner.secondary.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-[#0a2348] px-5 py-3 font-display text-sm font-semibold text-white ring-1 ring-white/20 hover:bg-[#12315f]"
            >
              {earningsBanner.secondary.label}
            </a>
          </div>
        </div>

        <div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {earningsBanner.speakers.map((person) => (
              <li key={person.name}>
                <SpeakerCard person={person} />
              </li>
            ))}
          </ul>
          <div className="mt-5 grid items-center gap-4 sm:grid-cols-[auto_1fr]">
            <Q3Mark />
            <div>
              <ul className="grid grid-cols-2 gap-3">
                {earningsBanner.guests.map((person) => (
                  <li key={person.name}>
                    <SpeakerCard person={person} />
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-right text-xs text-white/80 sm:text-sm">{earningsBanner.guestsLabel}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="container-page flex justify-end px-4 pb-5 sm:px-6">
        <button
          type="button"
          className="ml-3 hidden h-10 w-10 place-items-center rounded-full text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:grid"
          aria-expanded="true"
          aria-controls="earnings-marquee-panel"
          aria-label="Collapse earnings details"
          onClick={() => setOpen(false)}
        >
          <Chevron up />
        </button>
      </div>
    </section>
  );
}
