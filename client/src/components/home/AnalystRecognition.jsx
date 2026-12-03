import { analystIntro, analystReports, analystSpotlight } from '../../data/homeAnalyst.js';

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

function AnalystRecognition() {
  return (
    <section className="relative z-10 -mt-28" aria-labelledby="analyst-recognition-heading">
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        className="block h-28 w-full sm:h-40"
      >
        <path d="M0,180 Q720,0 1440,180 L1440,180 L0,180 Z" fill="#ffffff" />
      </svg>
      <div className="bg-white">
        <div className="container-page pb-8 md:pb-10">
          <h2
            id="analyst-recognition-heading"
            className="font-display mx-auto max-w-4xl text-center text-[2rem] leading-tight font-medium tracking-[-0.02em] md:text-[2.75rem]"
            style={{ color: '#032d60' }}
          >
            {analystIntro.heading}
          </h2>

          <article className="mt-12 grid items-center gap-8 rounded-[24px] border border-[#e6edf5] bg-white p-5 shadow-[0_10px_30px_rgba(3,45,96,0.06)] md:mt-16 md:grid-cols-[1.15fr_0.85fr] md:gap-10 md:p-8">
            <img
              src={analystSpotlight.image}
              alt={analystSpotlight.imageAlt}
              className="h-auto w-full rounded-2xl"
            />
            <div className="px-2 py-2 md:px-4">
              <h3
                className="font-display text-[1.7rem] leading-tight font-medium md:text-[2rem]"
                style={{ color: '#032d60' }}
              >
                {analystSpotlight.title}
              </h3>
              <a
                href={analystSpotlight.href}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex rounded-full border-2 px-5 py-2.5 text-sm font-semibold no-underline"
                style={{ color: '#022ac0', borderColor: '#5b7cff' }}
              >
                {analystSpotlight.label}
              </a>
            </div>
          </article>

          <ul className="m-0 mt-5 grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-2">
            {analystReports.map((report) => (
              <li key={report.id}>
                <article className="flex h-full flex-col rounded-[24px] border border-[#e6edf5] bg-white p-7 shadow-[0_10px_30px_rgba(3,45,96,0.05)] md:p-8">
                  <p className="w-fit rounded-full border border-[#d5e4f5] bg-[#f7fbff] px-3 py-1 text-xs font-medium text-[#5c6f8a]">
                    {report.eyebrow}
                  </p>
                  <h3
                    className="font-display mt-5 text-2xl leading-snug font-medium"
                    style={{ color: '#032d60' }}
                  >
                    {report.title}
                  </h3>
                  <a
                    href={report.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-8 inline-flex items-center gap-1 text-sm font-semibold underline underline-offset-2"
                    style={{ color: '#0b5fff' }}
                  >
                    {report.label}
                    <ExternalIcon />
                  </a>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default AnalystRecognition;
