import { customerLogos, logoSection } from '../../data/homeLogos.js';

function CustomerLogos() {
  return (
    <section
      className="bg-hero-gradient relative w-full px-4 pt-8 pb-16 sm:px-6"
      aria-labelledby="customer-logos-heading"
    >
      <div className="container-page">
        <h2
          id="customer-logos-heading"
          className="font-display mx-auto mb-10 max-w-3xl text-center text-xl leading-snug tracking-[-0.02em] text-white sm:text-2xl md:text-3xl"
        >
          {logoSection.heading}
        </h2>

        <ul className="m-0 flex list-none flex-wrap items-center justify-center gap-x-10 gap-y-8 p-0 md:gap-x-12">
          {customerLogos.map((logo) => (
            <li key={logo.alt} className="flex items-center justify-center">
              <img
                src={logo.src}
                alt={logo.alt}
                className="h-7 w-auto max-w-[140px] object-contain opacity-95 sm:h-8 sm:max-w-[180px]"
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.style.visibility = 'hidden';
                }}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default CustomerLogos;
