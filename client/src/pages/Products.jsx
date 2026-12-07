import { Fragment, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import AskPiper from '../components/home/AskPiper.jsx';
import { api } from '../lib/api.js';
import {
  allInOnePromo,
  audienceSection,
  catalogSection,
  g2Promo,
  platformShowcase,
  productsFaq,
  productsHero,
  productsSubnav,
  starterSuitePromo,
  systemPillars,
} from '../data/productsPage.js';

function ExternalIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0" fill="none" aria-hidden="true">
      <path
        d="M6.5 3.5H3.5v9h9v-3M9.5 2.5h4v4M13.5 2.5l-6 6"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronDown({ open }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 6l4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ActionButton({ label, href, external, variant = 'primary' }) {
  const base =
    variant === 'primary'
      ? 'inline-flex items-center justify-center gap-2 rounded-full bg-[#066afe] px-8 py-3.5 font-sans text-base font-bold leading-6 text-white no-underline transition-colors duration-200 hover:bg-[#022ac0] hover:text-white'
      : 'inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#022ac0] bg-transparent px-8 py-3 font-sans text-base font-bold leading-6 text-[#022ac0] no-underline transition-colors duration-200 hover:bg-[#eaf5fe] hover:text-[#002775]';
  const style = variant === 'primary' ? { color: '#ffffff' } : { color: '#022ac0' };

  if (external || href.startsWith('http')) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={base}
        style={style}
      >
        <span>{label}</span>
        <ExternalIcon />
      </a>
    );
  }

  if (href.startsWith('#')) {
    return (
      <a href={href} className={base} style={style}>
        {label}
      </a>
    );
  }

  return (
    <Link to={href} className={base} style={style}>
      {label}
    </Link>
  );
}

function ConvexArc({ fill = '#eaf5fe', className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative -mb-[1px] aspect-[1440/72] w-full overflow-hidden ${className}`}
    >
      <svg viewBox="0 0 1440 72" preserveAspectRatio="none" className="block h-[calc(100%+1px)] w-full">
        <path
          d="M720 0C985.756 0 1233.11 26.5 1440 72H0C206.886 26.5 454.244 0 720 0Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

function ProductsSubnav() {
  const [openDropdown, setOpenDropdown] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    function handleOutsideClick(event) {
      if (!navRef.current?.contains(event.target)) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  return (
    <nav
      ref={navRef}
      aria-label="Salesforce Products navigation"
      className="sticky top-14 z-30 border-b border-[#e5ebf2] bg-white/95 backdrop-blur-md lg:top-16"
    >
      <div className="container-page flex min-h-[60px] items-center justify-between gap-4 py-2">
        <div className="flex min-w-0 items-center gap-5 lg:gap-7">
          <Link
            to={productsSubnav.brandHref}
            className="flex shrink-0 items-center gap-2.5 font-display text-base font-medium text-[#001e5b] no-underline sm:text-lg"
            style={{ color: '#001e5b' }}
          >
            <img src={productsSubnav.logo} alt="" className="h-6 w-auto" />
            <span>{productsSubnav.brand}</span>
          </Link>

          <ul className="m-0 hidden list-none items-center gap-5 p-0 md:flex">
            {productsSubnav.links.map((item) => {
              if (!item.items) {
                return (
                  <li key={item.id}>
                    <Link
                      to={item.href}
                      aria-current="page"
                      className="inline-flex border-b-2 border-[#066afe] py-3 font-sans text-sm font-bold text-[#001e5b] no-underline"
                      style={{ color: '#001e5b' }}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              }
              const isOpen = openDropdown === item.id;
              return (
                <li key={item.id} className="relative">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenDropdown(isOpen ? null : item.id)}
                    className="inline-flex cursor-pointer items-center gap-1.5 py-3 font-sans text-sm font-semibold text-[#001e5b] transition-colors hover:text-[#066afe]"
                  >
                    <span>{item.label}</span>
                    <ChevronDown open={isOpen} />
                  </button>
                  {isOpen ? (
                    <div className="absolute top-full left-0 z-40 mt-1 w-56 rounded-xl border border-[#e5ebf2] bg-white p-2 shadow-[0_12px_32px_rgba(3,45,96,0.14)]">
                      <ul className="m-0 list-none p-0">
                        {item.items.map((sub) => (
                          <li key={sub.label}>
                            <Link
                              to={sub.href}
                              onClick={() => setOpenDropdown(null)}
                              className="block rounded-lg px-3 py-2 text-sm font-semibold text-[#001e5b] no-underline hover:bg-[#eaf5fe] hover:text-[#022ac0]"
                              style={{ color: '#001e5b' }}
                            >
                              {sub.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </div>

        <a
          href={productsSubnav.ctaHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#066afe] px-4 py-2 font-sans text-xs font-bold text-white no-underline transition-colors hover:bg-[#022ac0] sm:px-5 sm:py-2.5 sm:text-sm"
          style={{ color: '#ffffff' }}
        >
          <span>{productsSubnav.ctaLabel}</span>
          <ExternalIcon />
        </a>
      </div>
    </nav>
  );
}

function FaqParagraph({ parts }) {
  return (
    <p className="text-base leading-7 text-[#181818]">
      {parts.map((part, idx) => {
        if (typeof part === 'string') {
          return <Fragment key={idx}>{part}</Fragment>;
        }
        if (part.external) {
          return (
            <a
              key={idx}
              href={part.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#0b5cab] underline decoration-1 underline-offset-2 hover:text-[#022ac0]"
            >
              {part.text}
            </a>
          );
        }
        if (part.anchor) {
          return (
            <a
              key={idx}
              href={part.href}
              className="font-semibold text-[#0b5cab] underline decoration-1 underline-offset-2 hover:text-[#022ac0]"
            >
              {part.text}
            </a>
          );
        }
        return (
          <Link
            key={idx}
            to={part.href}
            className="font-semibold text-[#0b5cab] underline decoration-1 underline-offset-2 hover:text-[#022ac0]"
          >
            {part.text}
          </Link>
        );
      })}
    </p>
  );
}

export default function Products() {
  const [audienceId, setAudienceId] = useState(audienceSection.tabs[0].id);
  const [catalogProducts, setCatalogProducts] = useState(catalogSection.products);
  const [faqItems, setFaqItems] = useState(productsFaq);
  const [openFaqIds, setOpenFaqIds] = useState(() =>
    productsFaq.filter((item) => item.defaultOpen).map((item) => item.id),
  );

  useEffect(() => {
    let active = true;
    api
      .get('/api/products')
      .then((res) => {
        if (active && Array.isArray(res?.data?.items) && res.data.items.length > 0) {
          setCatalogProducts(res.data.items);
        }
      })
      .catch(() => {});

    api
      .get('/api/faqs?page=products')
      .then((res) => {
        if (active && Array.isArray(res?.data?.items) && res.data.items.length > 0) {
          const mapped = res.data.items.map((item) => ({
            ...item,
            id: item.slug?.replace(/^products-/, '') || item._id,
          }));
          setFaqItems(mapped);
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  const catalogRows = [
    catalogProducts.slice(0, 8),
    catalogProducts.slice(8, 15),
    catalogProducts.slice(15),
  ];

  const audience =
    audienceSection.tabs.find((tab) => tab.id === audienceId) ?? audienceSection.tabs[0];

  function toggleFaq(id) {
    setOpenFaqIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  return (
    <div className="product-page bg-white text-[#181818]">
      <ProductsSubnav />

      {/* 1. Hero Marquee */}
      <section id="products-marquee" className="relative overflow-hidden bg-white">
        <img
          src={productsHero.desktopBg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 hidden h-full w-full object-cover object-top md:block"
        />
        <img
          src={productsHero.mobileBg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-full w-full object-cover object-top md:hidden"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-white"
        />

        <div className="container-page relative z-10 flex flex-col items-center px-4 pt-14 pb-20 text-center sm:px-6 md:pt-20 md:pb-24">
          <h1
            className="font-display m-0 max-w-[860px] text-[2.5rem] leading-[1.16] font-normal tracking-[-0.012em] xl:text-[3.5rem] xl:leading-[4rem]"
            style={{ color: '#001e5b' }}
          >
            {productsHero.titleLead}
            <span className="block" style={{ color: '#01a9e8' }}>
              {productsHero.titleAccent}
            </span>
          </h1>

          <p className="mt-6 max-w-[740px] text-base leading-7 text-[#181818] md:text-lg md:leading-[1.6]">
            {productsHero.body}
          </p>

          <div className="mt-8 flex w-full flex-col items-stretch justify-center gap-4 sm:w-auto sm:flex-row sm:items-center">
            <ActionButton
              label={productsHero.tourLabel}
              href={productsHero.tourHref}
              external
              variant="primary"
            />
            <ActionButton
              label={productsHero.jumpLabel}
              href={productsHero.jumpHref}
              variant="secondary"
            />
          </div>
        </div>
      </section>

      {/* 2. Audience Tabs & Customer Logos */}
      <section className="relative bg-white pt-10 md:pt-14">
        <div className="container-page px-4 text-center sm:px-6">
          <h2
            className="font-display mx-auto max-w-[820px] text-3xl leading-[1.2] font-normal md:text-[2.5rem] md:leading-[3rem]"
            style={{ color: '#001e5b' }}
          >
            {audienceSection.headingStart}
            <span style={{ color: '#01a9e8' }}>{audienceSection.headingAccent}</span>
            {audienceSection.headingEnd}
          </h2>

          <div
            role="tablist"
            aria-label="Company size"
            className="mt-10 flex justify-center gap-8 border-b border-[#d8dee6] sm:gap-12"
          >
            {audienceSection.tabs.map((tab) => {
              const selected = tab.id === audience.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`audience-tab-${tab.id}`}
                  aria-selected={selected}
                  aria-controls={`audience-panel-${tab.id}`}
                  onClick={() => setAudienceId(tab.id)}
                  className={`relative cursor-pointer pb-4 font-display text-base font-medium transition-colors ${
                    selected
                      ? 'text-[#066afe] after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:rounded-full after:bg-[#066afe]'
                      : 'text-[#001e5b] hover:text-[#066afe]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          role="tabpanel"
          id={`audience-panel-${audience.id}`}
          aria-labelledby={`audience-tab-${audience.id}`}
          className="relative bg-gradient-to-b from-white via-[#f3f9ff] to-[#eaf5fe] pt-10 pb-8"
        >
          <div className="container-page px-4 text-center sm:px-6">
            <h3
              className="font-display mx-auto max-w-2xl text-2xl leading-snug font-normal md:text-[2rem]"
              style={{ color: '#001e5b' }}
            >
              {audience.heading}
            </h3>

            <div className="mt-6">
              <ActionButton
                label={audience.ctaLabel}
                href={audience.ctaHref}
                variant="primary"
              />
            </div>

            <div className="mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              {audience.logos.map((logo) => (
                <a
                  key={logo.name}
                  href={logo.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${logo.name} customer story`}
                  className="flex h-28 items-center justify-center rounded-2xl bg-white p-6 shadow-[0_8px_24px_rgba(3,45,96,0.08)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(3,45,96,0.14)] sm:h-32"
                >
                  <img
                    src={logo.src}
                    alt={logo.name}
                    className="max-h-14 w-auto max-w-[150px] object-contain"
                    loading="lazy"
                  />
                </a>
              ))}
            </div>
          </div>

          <ConvexArc fill="#ffffff" className="mt-12" />
        </div>
      </section>

      {/* 3. Agentforce 360 Showcase Banner */}
      <section className="bg-white py-12 md:py-20">
        <div className="container-page px-4 text-center sm:px-6">
          <h2
            className="font-display mx-auto max-w-3xl text-3xl leading-[1.2] font-normal md:text-[2.5rem] md:leading-[3rem]"
            style={{ color: '#001e5b' }}
          >
            {platformShowcase.heading}
          </h2>

          <div className="mx-auto mt-10 max-w-5xl overflow-hidden rounded-2xl shadow-[0_14px_40px_rgba(3,45,96,0.1)]">
            <img
              src={platformShowcase.image}
              alt={platformShowcase.imageAlt}
              className="block h-auto w-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* 4. Four Alternating 2-Column "System of ..." Pillars */}
      <div className="bg-white">
        {systemPillars.map((pillar) => {
          const imageLeft = pillar.imageSide === 'left';
          return (
            <section key={pillar.id} className="py-12 md:py-16">
              <div className="container-page grid items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
                <div className={imageLeft ? 'lg:order-2' : ''}>
                  <p className="font-sans text-sm font-bold tracking-wide text-[#001e5b]">
                    {pillar.eyebrow}
                  </p>
                  <h2
                    className="font-display mt-3 text-3xl leading-[1.2] font-normal md:text-[2.5rem] md:leading-[3rem]"
                    style={{ color: '#001e5b' }}
                  >
                    {pillar.title}
                  </h2>
                  <p className="mt-5 text-base leading-7 text-[#181818]">
                    {pillar.bodyLink ? (
                      <>
                        {pillar.bodyPrefix}
                        <Link
                          to={pillar.bodyLink.href}
                          className="font-semibold text-[#0b5cab] underline decoration-1 underline-offset-2 hover:text-[#022ac0]"
                        >
                          {pillar.bodyLink.label}
                        </Link>
                        {pillar.bodySuffix}
                      </>
                    ) : (
                      pillar.body
                    )}
                  </p>
                  <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                    <ActionButton
                      label={pillar.primary.label}
                      href={pillar.primary.href}
                      variant="primary"
                    />
                    <ActionButton
                      label={pillar.secondary.label}
                      href={pillar.secondary.href}
                      external={pillar.secondary.external}
                      variant="secondary"
                    />
                  </div>
                </div>

                <div className={`flex justify-center ${imageLeft ? 'lg:order-1' : ''}`}>
                  <img
                    src={pillar.image}
                    alt={pillar.imageAlt}
                    className="h-auto w-full max-w-[520px] object-contain"
                    loading="lazy"
                  />
                </div>
              </div>
            </section>
          );
        })}

        <ConvexArc fill="#eaf5fe" className="mt-4" />
      </div>

      {/* 5. All Salesforce Products Catalog (#products-list) */}
      <section
        id="products-list"
        className="scroll-mt-32 bg-gradient-to-b from-[#eaf5fe] via-[#eef7ff] to-[#eaf5fe] pt-12 md:pt-16"
      >
        <div className="container-page px-4 text-center sm:px-6">
          <h2
            className="font-display mx-auto max-w-3xl text-3xl leading-[1.2] font-normal md:text-[2.5rem] md:leading-[3rem]"
            style={{ color: '#001e5b' }}
          >
            {catalogSection.headingLead}
            <span style={{ color: '#01a9e8' }}>{catalogSection.headingAccent}</span>
          </h2>

          <div className="mt-7">
            <ActionButton
              label={catalogSection.ctaLabel}
              href={catalogSection.ctaHref}
              external
              variant="primary"
            />
          </div>

          {/* Desktop exact 8 / 7 / 2 centered rows */}
          <div className="mt-14 hidden space-y-10 xl:block">
            {catalogRows.map((row, rowIndex) => (
              <ul
                key={rowIndex}
                className="m-0 flex list-none items-start justify-center gap-x-6 p-0"
              >
                {row.map((product) => (
                  <li key={product.name} className="w-[122px] shrink-0">
                    <Link
                      to={product.href}
                      className="group flex flex-col items-center text-center no-underline"
                    >
                      <span className="flex h-[92px] w-[92px] items-center justify-center rounded-full bg-white shadow-[0_8px_24px_rgba(3,45,96,0.1)] transition-all duration-200 group-hover:-translate-y-1 group-hover:shadow-[0_14px_32px_rgba(3,45,96,0.16)]">
                        <img
                          src={product.icon}
                          alt=""
                          className="h-12 w-12 object-contain"
                          loading="lazy"
                        />
                      </span>
                      <span
                        className="mt-4 block font-sans text-base leading-6 font-bold transition-colors group-hover:text-[#066afe]"
                        style={{ color: '#001e5b' }}
                      >
                        {product.name}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ))}
          </div>

          {/* Tablet/mobile fluid centered wrap (no orphan rows) */}
          <ul className="m-0 mt-12 flex list-none flex-wrap items-start justify-center gap-x-6 gap-y-8 p-0 xl:hidden">
            {catalogProducts.map((product) => (
              <li key={product.name} className="w-[118px] sm:w-[130px]">
                <Link
                  to={product.href}
                  className="group flex flex-col items-center text-center no-underline"
                >
                  <span className="flex h-[84px] w-[84px] items-center justify-center rounded-full bg-white shadow-[0_8px_24px_rgba(3,45,96,0.1)] transition-all duration-200 group-hover:-translate-y-1 group-hover:shadow-[0_14px_32px_rgba(3,45,96,0.16)] sm:h-[92px] sm:w-[92px]">
                    <img
                      src={product.icon}
                      alt=""
                      className="h-10 w-10 object-contain sm:h-12 sm:w-12"
                      loading="lazy"
                    />
                  </span>
                  <span
                    className="mt-4 block font-sans text-sm leading-5 font-bold transition-colors group-hover:text-[#066afe] sm:text-base sm:leading-6"
                    style={{ color: '#001e5b' }}
                  >
                    {product.name}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <ConvexArc fill="#ffffff" className="mt-16" />
      </section>

      {/* 6. G2 Recognition Promo Card */}
      <section className="bg-white py-12 md:py-16">
        <div className="container-page px-4 sm:px-6">
          <div className="mx-auto grid max-w-5xl items-center gap-8 overflow-hidden rounded-3xl bg-white p-8 shadow-[0_12px_36px_rgba(3,45,96,0.1)] ring-1 ring-[#032d60]/5 md:grid-cols-2 md:p-12">
            <div>
              <h2
                className="font-display text-3xl leading-[1.2] font-normal md:text-[2.25rem]"
                style={{ color: '#001e5b' }}
              >
                {g2Promo.heading}
              </h2>
              <p className="mt-4 text-base leading-7 text-[#181818]">{g2Promo.body}</p>
              <div className="mt-7">
                <ActionButton
                  label={g2Promo.ctaLabel}
                  href={g2Promo.ctaHref}
                  external
                  variant="primary"
                />
              </div>
            </div>
            <div className="flex justify-center">
              <img
                src={g2Promo.image}
                alt={g2Promo.imageAlt}
                className="h-auto w-full max-w-[400px] rounded-2xl object-contain"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 7. All-in-One CRM Promo Blade */}
      <section className="relative bg-gradient-to-b from-white via-[#f5faff] to-[#eaf5fe] pt-10 md:pt-16">
        <div className="container-page grid items-center gap-10 px-4 pb-8 sm:px-6 lg:grid-cols-2 lg:gap-16">
          <div className="flex justify-center">
            <img
              src={allInOnePromo.image}
              alt={allInOnePromo.imageAlt}
              className="h-auto w-full max-w-[500px] object-contain"
              loading="lazy"
            />
          </div>
          <div>
            <h2
              className="font-display text-3xl leading-[1.2] font-normal md:text-[2.5rem] md:leading-[3rem]"
              style={{ color: '#001e5b' }}
            >
              {allInOnePromo.heading}
            </h2>
            <p className="mt-5 text-base leading-7 text-[#181818]">{allInOnePromo.body}</p>
            <div className="mt-7">
              <ActionButton
                label={allInOnePromo.ctaLabel}
                href={allInOnePromo.ctaHref}
                external
                variant="primary"
              />
            </div>
          </div>
        </div>

        <ConvexArc fill="#ffffff" className="mt-8" />
      </section>

      {/* 8. Starter Suite Small Business Promo Card */}
      <section className="bg-white py-12 md:py-16">
        <div className="container-page px-4 sm:px-6">
          <div className="mx-auto grid max-w-5xl items-center gap-8 overflow-hidden rounded-3xl bg-white p-8 shadow-[0_12px_36px_rgba(3,45,96,0.1)] ring-1 ring-[#032d60]/5 md:grid-cols-2 md:p-12">
            <div className="flex justify-center">
              <img
                src={starterSuitePromo.image}
                alt={starterSuitePromo.imageAlt}
                className="h-auto w-full max-w-[380px] rounded-2xl object-contain"
                loading="lazy"
              />
            </div>
            <div>
              <h2
                className="font-display text-3xl leading-[1.2] font-normal md:text-[2.25rem]"
                style={{ color: '#001e5b' }}
              >
                {starterSuitePromo.heading}
              </h2>
              <p className="mt-4 text-base leading-7 text-[#181818]">{starterSuitePromo.body}</p>
              <div className="mt-7">
                <ActionButton
                  label={starterSuitePromo.ctaLabel}
                  href={starterSuitePromo.ctaHref}
                  external
                  variant="primary"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Frequently Asked Questions (15 items, multi-open) */}
      <section className="bg-white py-14 md:py-20">
        <div className="container-page px-4 sm:px-6">
          <h2
            className="font-display text-center text-3xl leading-[1.2] font-normal md:text-[2.5rem]"
            style={{ color: '#001e5b' }}
          >
            Frequently asked questions
          </h2>

          <div className="mx-auto mt-10 max-w-[840px] divide-y divide-[#d8dee6] border-t border-b border-[#d8dee6]">
            {faqItems.map((item) => {
              const isOpen = openFaqIds.includes(item.id);
              const panelId = `products-faq-${item.id}`;
              return (
                <div key={item.id}>
                  <h3 className="m-0">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleFaq(item.id)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 py-6 text-left font-display text-lg leading-snug font-normal text-[#001e5b] transition-colors hover:text-[#066afe] sm:text-xl"
                    >
                      <span>{item.question}</span>
                      <span
                        aria-hidden="true"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#eaf5fe] text-xl leading-none font-bold text-[#0b5cab]"
                      >
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                  </h3>
                  {isOpen ? (
                    <div id={panelId} className="space-y-4 pb-6">
                      {item.paragraphs.map((parts, pIndex) => (
                        <FaqParagraph key={pIndex} parts={parts} />
                      ))}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <AskPiper />
    </div>
  );
}
