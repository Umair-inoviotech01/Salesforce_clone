import { Link } from 'react-router-dom';
import IndustryImage from '../industries/IndustryImage.jsx';
import { homepagePartnership } from '../../data/homeHero.js';

function PartnershipFeature() {
  return (
    <section className="bg-white" aria-labelledby="home-partnership-heading">
      <div className="container-page grid items-center gap-8 py-10 md:py-14 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">
            {homepagePartnership.eyebrow}
          </p>
          <h2
            id="home-partnership-heading"
            className="mt-3 max-w-2xl font-display text-3xl font-semibold leading-tight text-sf-navy md:text-4xl"
          >
            {homepagePartnership.title}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-7 text-sf-text/80">
            {homepagePartnership.body}
          </p>
          <Link
            to={homepagePartnership.ctaHref}
            className="mt-5 inline-flex font-semibold text-sf-blue-bright hover:underline"
          >
            {homepagePartnership.ctaLabel} <span aria-hidden="true">-&gt;</span>
          </Link>
        </div>
        <div className="flex min-h-56 flex-col items-center justify-center gap-6 rounded-3xl bg-sf-wash p-6 sm:flex-row sm:gap-10">
          <IndustryImage
            src={homepagePartnership.brandImage}
            alt={homepagePartnership.brandImageAlt}
            fallbackLabel="ChatGPTforce"
            className="max-h-14 w-full max-w-52 object-contain"
          />
          <IndustryImage
            src={homepagePartnership.lockupImage}
            alt={homepagePartnership.lockupImageAlt}
            fallbackLabel="Salesforce and OpenAI"
            className="max-h-20 w-full max-w-60 object-contain"
          />
        </div>
      </div>
    </section>
  );
}

export default PartnershipFeature;
