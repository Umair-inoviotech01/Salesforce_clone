import { aiSuccessCards, aiSuccessIntro } from '../../data/homeAiSuccess.js';

function ExternalIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="h-3.5 w-3.5">
      <path
        d="M4 4h8v8M12 4 4 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function AiSuccess() {
  return (
    <section className="bg-white" aria-labelledby="ai-success-heading">
      <div className="container-page pb-8 md:pb-12">
        <h2
          id="ai-success-heading"
          className="font-display mx-auto max-w-3xl text-center text-[2rem] leading-tight font-medium md:text-[2.6rem]"
          style={{ color: '#032d60' }}
        >
          {aiSuccessIntro.heading}
        </h2>
        <ul className="m-0 mt-12 grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-3">
          {aiSuccessCards.map((card) => (
            <li key={card.id}>
              <article className="flex h-full flex-col rounded-[24px] border border-[#e6edf5] bg-white p-4 shadow-[0_10px_28px_rgba(3,45,96,0.05)]">
                <img
                  src={card.image.src}
                  alt={card.image.alt}
                  className="h-44 w-full rounded-2xl object-cover"
                />
                <h3
                  className="font-display mt-6 px-2 text-xl leading-snug font-medium"
                  style={{ color: '#032d60' }}
                >
                  {card.title}
                </h3>
                <a
                  href={card.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-auto inline-flex items-center gap-1 px-2 pt-6 pb-3 text-sm font-semibold underline underline-offset-2"
                  style={{ color: '#0b5fff' }}
                >
                  {card.label}
                  {card.showIcon ? <ExternalIcon /> : null}
                </a>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default AiSuccess;
