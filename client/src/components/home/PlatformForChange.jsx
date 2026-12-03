import { Link } from 'react-router-dom';
import { platformForChange } from '../../data/homePlatformForChange.js';

function PlatformForChange() {
  return (
    <section className="bg-white" aria-labelledby="platform-for-change-heading">
      <div className="container-page grid items-center gap-10 py-16 md:grid-cols-2 md:gap-16 md:py-24">
        <div>
          <h2
            id="platform-for-change-heading"
            className="font-display max-w-xl text-[2rem] leading-tight font-medium md:text-[2.6rem]"
            style={{ color: '#032d60' }}
          >
            {platformForChange.heading}
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-7 text-[#3e3e3c] md:text-base">
            {platformForChange.body}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to={platformForChange.primary.href} className="btn btn-primary inline-flex">
              {platformForChange.primary.label}
            </Link>
            <Link
              to={platformForChange.secondary.href}
              className="btn btn-outline inline-flex"
              style={{ color: '#022ac0', borderColor: '#022ac0' }}
            >
              {platformForChange.secondary.label}
            </Link>
          </div>
        </div>
        <img
          src={platformForChange.image.src}
          alt={platformForChange.image.alt}
          className="h-auto w-full rounded-[20px]"
        />
      </div>
    </section>
  );
}

export default PlatformForChange;
