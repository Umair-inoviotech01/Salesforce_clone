import { agentblazerIntro, agentblazerLevels } from '../../data/homeAgentblazer.js';

function Agentblazer() {
  return (
    <section className="bg-white" aria-labelledby="agentblazer-heading">
      <div className="container-page px-4 pt-16 pb-20 text-center md:pt-20 md:pb-28">
        <h2
          id="agentblazer-heading"
          className="font-display text-[2rem] leading-tight font-medium md:text-[2.75rem]"
          style={{ color: '#032d60' }}
        >
          {agentblazerIntro.heading}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-[#181818]">
          {agentblazerIntro.body}
        </p>
        <a
          href={agentblazerIntro.href}
          target="_blank"
          rel="noreferrer"
          className="btn btn-primary mt-8 inline-flex"
        >
          {agentblazerIntro.cta}
        </a>

        <ul className="m-0 mt-12 grid list-none grid-cols-1 gap-5 p-0 text-left md:grid-cols-3">
          {agentblazerLevels.map((level) => (
            <li key={level.id}>
              <article className="flex h-full flex-col rounded-[24px] border border-[#e6edf5] bg-white p-6 shadow-[0_10px_30px_rgba(3,45,96,0.05)] md:p-8">
                <img
                  src={level.image}
                  alt={level.imageAlt}
                  className="mx-auto h-40 w-40 object-contain"
                />
                <p className="mt-6 w-fit rounded-full bg-[#f3f6fb] px-2.5 py-1 text-xs font-medium text-[#5c6f8a]">
                  {level.level}
                </p>
                <h3
                  className="font-display mt-4 text-2xl font-medium"
                  style={{ color: '#032d60' }}
                >
                  {level.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#3e3e3c]">{level.body}</p>
                <a
                  href={level.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex text-sm font-semibold underline underline-offset-2"
                  style={{ color: '#0b5fff' }}
                >
                  Start learning
                </a>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Agentblazer;
