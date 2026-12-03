import { Link } from 'react-router-dom';
import { industrySolutions, industrySolutionsIntro } from '../../data/homeIndustries.js';

const CARD_GRADIENT = 'linear-gradient(161deg, #7526e3 33%, #c29ef1 99.76%)';

function IndustrySolutions() {
  return (
    <section aria-labelledby="industry-solutions-heading">
      <div className="bg-white">
      <div className="mx-auto max-w-4xl px-4 pt-20 text-center sm:px-6 md:pt-28">
        <h2
          id="industry-solutions-heading"
          className="font-display text-[2rem] leading-tight font-medium tracking-[-0.02em] md:text-[2.75rem]"
          style={{ color: '#032d60' }}
        >
          {industrySolutionsIntro.heading}
        </h2>
        <p className="mx-auto mt-6 max-w-3xl text-base leading-7 text-[#181818] md:text-lg md:leading-8">
          {industrySolutionsIntro.body}
        </p>
      </div>

      <div className="container-page mt-12 pb-4 md:mt-16">
        <ul className="m-0 grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 sm:gap-6 xl:grid-cols-4">
          {industrySolutions.map((industry) => (
            <li key={industry.id}>
              <article
                className="flex h-full min-h-[300px] flex-col rounded-[20px] shadow-[0_14px_30px_rgba(70,30,140,0.14)]"
                style={{ backgroundImage: CARD_GRADIENT }}
              >
                <div className="px-7 pt-8">
                  <h3
                    className="font-display text-[2rem] leading-10 font-medium"
                    style={{ color: '#ffffff' }}
                  >
                    {industry.name}
                  </h3>
                  <p className="mt-3 text-sm leading-5" style={{ color: '#ffffff' }}>
                    {industry.description}
                  </p>
                </div>
                <div className="mt-auto flex items-end justify-between px-7 pt-8 pb-7">
                  <Link
                    to={industry.href}
                    className="text-sm underline underline-offset-2"
                    style={{ color: '#ffffff' }}
                    aria-label={`Learn more about ${industry.name}`}
                  >
                    Learn more
                  </Link>
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white">
                    <img src={industry.icon} alt="" width="36" height="36" className="h-9 w-9" />
                  </span>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
      </div>

      <div
        className="px-4 pt-8 pb-32 text-center md:pt-10 md:pb-40"
        style={{ background: 'linear-gradient(180deg, #ffffff 0%, #d9f1ff 28%, #c5e8ff 100%)' }}
      >
        <Link
          to="/industries"
          className="btn btn-outline inline-flex"
          style={{ color: '#022ac0', borderColor: '#022ac0' }}
        >
          See all industries
        </Link>
      </div>
    </section>
  );
}

export default IndustrySolutions;
