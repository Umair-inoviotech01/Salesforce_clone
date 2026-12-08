import { Link } from 'react-router-dom';
import { newsletterPromo } from '../../data/homeNewsletter.js';

function NewsletterPromo() {
  return (
    <section className="bg-white" aria-labelledby="newsletter-promo-heading">
      <div className="container-page pb-16 md:pb-24">
        <article className="grid items-center gap-6 overflow-hidden rounded-[28px] border border-[#e6edf5] bg-white p-4 shadow-[0_10px_30px_rgba(3,45,96,0.05)] md:grid-cols-2 md:p-6">
          <div className="relative min-h-[240px] overflow-hidden rounded-[20px] md:min-h-[300px]">
            <img
              src={newsletterPromo.image}
              alt={newsletterPromo.imageAlt}
              className="absolute inset-0 h-full w-full object-cover object-left"
            />
          </div>
          <div className="px-4 py-6 md:px-8">
            <h2
              id="newsletter-promo-heading"
              className="font-display max-w-md text-[2rem] leading-tight font-medium md:text-[2.4rem]"
              style={{ color: '#032d60' }}
            >
              {newsletterPromo.heading}
            </h2>
            <Link
              to={newsletterPromo.href}
              className="btn btn-primary mt-8 inline-flex items-center gap-2"
            >
              {newsletterPromo.cta}
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}

export default NewsletterPromo;
