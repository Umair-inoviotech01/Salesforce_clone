import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import AskPiper from '../components/home/AskPiper.jsx';
import { api } from '../lib/api.js';
import { contactCountries, getPhoneCodeForCountry, phoneCodes } from '../data/contactPage.js';
import {
  industriesContact,
  industriesCustomerStories,
  industriesHero,
  industriesOverviewGrid,
  industriesSubnav,
} from '../data/industriesPage.js';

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

function IndustriesSubnav() {
  const [openPopover, setOpenPopover] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    function handleOutside(event) {
      if (!navRef.current?.contains(event.target)) {
        setOpenPopover(null);
      }
    }
    function handleEsc(event) {
      if (event.key === 'Escape') setOpenPopover(null);
    }
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  return (
    <nav
      ref={navRef}
      aria-label="Industries navigation"
      className="sticky top-14 z-30 border-b border-[#e5ebf2] bg-white/95 backdrop-blur-md lg:top-16"
    >
      <div className="container-page relative flex min-h-[64px] items-center justify-between gap-4 py-2">
        <div className="flex min-w-0 items-center gap-6 lg:gap-8">
          <Link
            to={industriesSubnav.brandHref}
            className="flex shrink-0 items-center gap-2.5 font-display text-xl font-bold text-[#032D60] no-underline sm:text-2xl"
            style={{ color: '#032D60' }}
          >
            <img src={industriesSubnav.logo} alt="" className="h-6 w-auto sm:hidden" />
            <span>{industriesSubnav.brand}</span>
          </Link>

          <ul className="m-0 hidden list-none items-center gap-6 p-0 md:flex">
            <li>
              <Link
                to="/industries"
                aria-current="page"
                className="inline-flex border-b-2 border-[#066AFE] py-3 font-sans text-sm font-bold text-[#032D60] no-underline"
                style={{ color: '#032D60' }}
              >
                Overview
              </Link>
            </li>

            <li>
              <button
                type="button"
                aria-expanded={openPopover === 'subverticals'}
                onClick={() =>
                  setOpenPopover(openPopover === 'subverticals' ? null : 'subverticals')
                }
                className="inline-flex cursor-pointer items-center gap-1.5 py-3 font-sans text-sm font-semibold text-[#032D60] transition-colors hover:text-[#066AFE]"
              >
                <span>Subverticals</span>
                <ChevronDown open={openPopover === 'subverticals'} />
              </button>
            </li>

            <li>
              <button
                type="button"
                aria-expanded={openPopover === 'solutions'}
                onClick={() =>
                  setOpenPopover(openPopover === 'solutions' ? null : 'solutions')
                }
                className="inline-flex cursor-pointer items-center gap-1.5 py-3 font-sans text-sm font-semibold text-[#032D60] transition-colors hover:text-[#066AFE]"
              >
                <span>Solutions</span>
                <ChevronDown open={openPopover === 'solutions'} />
              </button>
            </li>
          </ul>
        </div>

        <a
          href={industriesSubnav.ctaHref}
          className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#066AFE] px-6 py-2.5 font-sans text-sm font-bold text-white no-underline transition-colors duration-200 hover:bg-[#022AC0] hover:text-white sm:text-base"
          style={{ color: '#ffffff' }}
        >
          {industriesSubnav.ctaLabel}
        </a>

        {openPopover === 'subverticals' ? (
          <div className="absolute top-full left-4 z-40 mt-1 w-[min(60rem,calc(100vw-2rem))] rounded-2xl border border-[#e5ebf2] bg-white p-6 shadow-[0_16px_40px_rgba(3,45,96,0.16)] sm:left-6">
            <div className="grid gap-6 md:grid-cols-3 md:divide-x md:divide-[#e5ebf2]">
              {industriesSubnav.subverticalColumns.map((col, idx) => (
                <ul
                  key={idx}
                  className={`m-0 list-none space-y-2.5 p-0 ${idx > 0 ? 'md:pl-6' : ''}`}
                >
                  {col.map((item) => (
                    <li key={item.label}>
                      <Link
                        to={item.href}
                        onClick={() => setOpenPopover(null)}
                        className="block rounded-lg px-2 py-1.5 font-sans text-sm font-semibold text-[#001E5B] no-underline transition-colors hover:bg-[#EAF5FE] hover:text-[#066AFE]"
                        style={{ color: '#001E5B' }}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        ) : null}

        {openPopover === 'solutions' ? (
          <div className="absolute top-full left-4 z-40 mt-1 w-[min(40rem,calc(100vw-2rem))] rounded-2xl border border-[#e5ebf2] bg-white p-6 shadow-[0_16px_40px_rgba(3,45,96,0.16)] sm:left-6">
            <div className="grid gap-6 md:grid-cols-2 md:divide-x md:divide-[#e5ebf2]">
              {industriesSubnav.solutionColumns.map((col, idx) => (
                <div key={col.eyebrow} className={idx > 0 ? 'md:pl-6' : ''}>
                  <p className="font-sans text-xs font-bold tracking-wider text-[#5c6b73] uppercase">
                    {col.eyebrow}
                  </p>
                  <ul className="m-0 mt-3 list-none space-y-3 p-0">
                    {col.items.map((item) => (
                      <li key={item.label}>
                        <Link
                          to={item.href}
                          onClick={() => setOpenPopover(null)}
                          className="block rounded-lg p-2 no-underline transition-colors hover:bg-[#EAF5FE]"
                        >
                          <span
                            className="block font-sans text-sm font-bold text-[#001E5B]"
                            style={{ color: '#001E5B' }}
                          >
                            {item.label}
                          </span>
                          <span className="mt-1 block font-sans text-xs leading-5 text-[#5c6b73]">
                            {item.description}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </nav>
  );
}

const inputClass =
  'mt-1.5 block h-11 w-full rounded-md border border-[#c9c9c9] bg-white px-3 font-sans text-sm text-[#181818] outline-none transition focus-visible:border-[#066AFE] focus-visible:ring-2 focus-visible:ring-[#066AFE]';

function FormField({ label, id, error, onChange, children }) {
  return (
    <div onChange={onChange}>
      <label htmlFor={id} className="block font-sans text-xs font-semibold text-[#181818]">
        {label}
      </label>
      {children}
      {error ? (
        <p role="alert" className="mt-1 text-xs text-[#ba0517]">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function IndustriesContactForm() {
  const [selectedCountry, setSelectedCountry] = useState('Pakistan');
  const [selectedPhoneCode, setSelectedPhoneCode] = useState('PK (+92)');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function clearError(field) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
    setApiError('');
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const formEl = event.currentTarget;
    const formData = new FormData(formEl);
    const nextErrors = {};
    const requiredFields = {
      firstName: 'Enter your first name.',
      lastName: 'Enter your last name.',
      jobTitle: 'Enter your job title.',
      company: 'Enter your company name.',
      country: 'Select your country/region.',
      email: 'Enter a valid email address.',
      phoneNumber: 'Enter a valid phone number.',
    };

    for (const [key, message] of Object.entries(requiredFields)) {
      if (!String(formData.get(key) ?? '').trim()) {
        nextErrors[key] = message;
      }
    }

    const email = String(formData.get('email') ?? '').trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Enter a valid email address.';
    }

    const phone = String(formData.get('phoneNumber') ?? '').trim();
    if (phone && phone.replace(/\D/g, '').length < 7) {
      nextErrors.phoneNumber = 'Enter a valid phone number.';
    }

    setErrors(nextErrors);
    setApiError('');
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      await api.post('/api/leads', {
        source: 'industries-contact',
        firstName: String(formData.get('firstName') ?? '').trim(),
        lastName: String(formData.get('lastName') ?? '').trim(),
        jobTitle: String(formData.get('jobTitle') ?? '').trim(),
        company: String(formData.get('company') ?? '').trim(),
        country: String(formData.get('country') ?? 'India').trim(),
        email,
        phoneCode: String(formData.get('phoneCountry') ?? 'IN (+91)').trim(),
        phone,
        comments: String(formData.get('comments') ?? '').trim(),
      });
      setSubmitted(true);
      formEl.reset();
    } catch (err) {
      if (err?.errors) setErrors(err.errors);
      setApiError(err?.message || 'Unable to submit your inquiry right now.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact-us" className="scroll-mt-28 bg-white py-14 md:py-20">
      <div className="container-page px-4 text-center sm:px-6">
        <h2
          className="font-display m-0 text-[2rem] leading-10 font-semibold tracking-[-0.8px] sm:text-[2.25rem]"
          style={{ color: '#001E5B' }}
        >
          {industriesContact.heading}
        </h2>
        <p
          className="font-display mt-2 text-lg leading-7 font-semibold sm:text-xl"
          style={{ color: '#001E5B' }}
        >
          {industriesContact.subheadingPrefix}
          <a
            href={industriesContact.phoneHref}
            className="text-[#001E5B] underline decoration-1 underline-offset-2 hover:text-[#066AFE]"
          >
            {industriesContact.phoneDisplay}
          </a>
          .
        </p>

        <div
          className="mx-auto mt-8 max-w-[620px] rounded-2xl bg-white p-6 text-left sm:p-8"
          style={{
            boxShadow:
              'rgba(23, 23, 23, 0.08) 0px 2px 8px -2px, rgba(23, 23, 23, 0.16) 0px 8px 12px -2px',
          }}
        >
          {submitted ? (
            <div className="py-8 text-center" role="status">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#EAF5FE] text-[#066AFE]">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
                  <path
                    d="M5 13l4 4L19 7"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3
                className="font-display text-2xl font-semibold"
                style={{ color: '#001E5B' }}
              >
                {industriesContact.confirmationHeading}
              </h3>
              <p className="mt-2 font-sans text-base text-[#181818]">
                {industriesContact.confirmationBody}
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 inline-flex cursor-pointer items-center justify-center rounded-full border-2 border-[#022AC0] px-6 py-2.5 font-sans text-sm font-bold text-[#022AC0] transition-colors hover:bg-[#EAF5FE]"
              >
                Send another inquiry
              </button>
            </div>
          ) : (
            <form noValidate onSubmit={handleSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField
                  label="First name"
                  id="ind-firstName"
                  error={errors.firstName}
                  onChange={() => clearError('firstName')}
                >
                  <input
                    id="ind-firstName"
                    name="firstName"
                    type="text"
                    maxLength={80}
                    autoComplete="given-name"
                    className={inputClass}
                    aria-invalid={errors.firstName ? 'true' : undefined}
                  />
                </FormField>

                <FormField
                  label="Last name"
                  id="ind-lastName"
                  error={errors.lastName}
                  onChange={() => clearError('lastName')}
                >
                  <input
                    id="ind-lastName"
                    name="lastName"
                    type="text"
                    maxLength={80}
                    autoComplete="family-name"
                    className={inputClass}
                    aria-invalid={errors.lastName ? 'true' : undefined}
                  />
                </FormField>

                <FormField
                  label="Job title"
                  id="ind-jobTitle"
                  error={errors.jobTitle}
                  onChange={() => clearError('jobTitle')}
                >
                  <input
                    id="ind-jobTitle"
                    name="jobTitle"
                    type="text"
                    maxLength={80}
                    autoComplete="organization-title"
                    className={inputClass}
                    aria-invalid={errors.jobTitle ? 'true' : undefined}
                  />
                </FormField>

                <FormField
                  label="Company"
                  id="ind-company"
                  error={errors.company}
                  onChange={() => clearError('company')}
                >
                  <input
                    id="ind-company"
                    name="company"
                    type="text"
                    maxLength={80}
                    autoComplete="organization"
                    className={inputClass}
                    aria-invalid={errors.company ? 'true' : undefined}
                  />
                </FormField>

                <FormField
                  label="Country/region"
                  id="ind-country"
                  error={errors.country}
                  onChange={() => clearError('country')}
                >
                  <select
                    id="ind-country"
                    name="country"
                    value={selectedCountry}
                    onChange={(event) => {
                      const next = event.target.value;
                      setSelectedCountry(next);
                      setSelectedPhoneCode(getPhoneCodeForCountry(next));
                    }}
                    className={inputClass}
                  >
                    {contactCountries.map((country) => (
                      <option key={country} value={country}>
                        {country}
                      </option>
                    ))}
                  </select>
                </FormField>

                <FormField
                  label="Email"
                  id="ind-email"
                  error={errors.email}
                  onChange={() => clearError('email')}
                >
                  <input
                    id="ind-email"
                    name="email"
                    type="email"
                    maxLength={80}
                    autoComplete="email"
                    className={inputClass}
                    aria-invalid={errors.email ? 'true' : undefined}
                  />
                </FormField>

                <FormField
                  label="Phone"
                  id="ind-phone"
                  error={errors.phoneNumber}
                  onChange={() => clearError('phoneNumber')}
                >
                  <div className="mt-1.5 flex gap-2">
                    <select
                      aria-label="Country dial code"
                      name="phoneCountry"
                      value={selectedPhoneCode}
                      onChange={(event) => setSelectedPhoneCode(event.target.value)}
                      className="h-11 w-[8.25rem] shrink-0 rounded-md border border-[#c9c9c9] bg-white px-2 font-sans text-xs text-[#181818] outline-none focus-visible:border-[#066AFE] focus-visible:ring-2 focus-visible:ring-[#066AFE]"
                    >
                      {phoneCodes.map((entry) => (
                        <option key={`${entry.iso}-${entry.country}`} value={entry.label}>
                          {entry.fullLabel}
                        </option>
                      ))}
                    </select>
                    <input
                      id="ind-phone"
                      name="phoneNumber"
                      type="tel"
                      maxLength={20}
                      autoComplete="tel"
                      className="h-11 min-w-0 flex-1 rounded-md border border-[#c9c9c9] bg-white px-3 font-sans text-sm text-[#181818] outline-none focus-visible:border-[#066AFE] focus-visible:ring-2 focus-visible:ring-[#066AFE]"
                      aria-invalid={errors.phoneNumber ? 'true' : undefined}
                    />
                  </div>
                </FormField>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="ind-comments"
                  className="block font-sans text-xs font-semibold text-[#181818]"
                >
                  Questions/Comments (Optional)
                </label>
                <textarea
                  id="ind-comments"
                  name="comments"
                  maxLength={1000}
                  className="mt-1.5 block h-24 w-full resize-y rounded-md border border-[#c9c9c9] bg-white p-3 font-sans text-sm text-[#181818] outline-none transition focus-visible:border-[#066AFE] focus-visible:ring-2 focus-visible:ring-[#066AFE]"
                />
              </div>

              <p className="mt-4 font-sans text-xs leading-5 text-[#444]">
                {industriesContact.privacyPrefix}
                <a
                  href={industriesContact.privacyHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#0b5cab] underline underline-offset-2 hover:text-[#022AC0]"
                >
                  {industriesContact.privacyLabel}
                </a>
                .
              </p>

              {apiError ? (
                <div
                  role="alert"
                  className="mt-4 rounded-lg border border-[#ba0517]/30 bg-[#fef1f2] px-4 py-3 text-sm font-medium text-[#ba0517]"
                >
                  {apiError}
                </div>
              ) : null}

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 h-[50px] w-full cursor-pointer rounded-full bg-[#066AFE] px-8 py-3 font-sans text-base font-bold text-white transition-colors duration-200 hover:bg-[#022AC0] disabled:cursor-not-allowed disabled:opacity-65"
                style={{ color: '#ffffff' }}
              >
                {submitting ? 'Submitting...' : industriesContact.submitLabel}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default function Industries() {
  const [gridItems, setGridItems] = useState(industriesOverviewGrid);

  useEffect(() => {
    window.scrollTo(0, 0);
    let active = true;
    api
      .get('/api/industries')
      .then((res) => {
        if (active && Array.isArray(res?.data?.items) && res.data.items.length > 0) {
          setGridItems(
            res.data.items.map((item) => ({
              label: item.name,
              name: item.name,
              icon: item.icon,
              href: item.href,
            })),
          );
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const industryRows = [gridItems.slice(0, 8), gridItems.slice(8, 16)];

  return (
    <main className="product-page bg-white text-[#181818]">
      <IndustriesSubnav />

      {/* Section 1: Lavender Gradient Centered Hero + Convex White Arc */}
      <section
        className="relative overflow-hidden"
        style={{ background: 'linear-gradient(180deg, #FFFFFF 0%, #F9F0FF 100%)' }}
      >
        <div className="mx-auto flex max-w-[840px] flex-col items-center px-4 pt-12 pb-16 text-center sm:px-6 md:pt-16 md:pb-20">
          <img
            src={industriesHero.icon}
            alt={industriesHero.iconAlt}
            width={56}
            height={56}
            className="mb-5 h-14 w-14 object-contain"
          />
          <h1
            className="font-display m-0 text-4xl leading-[1.14] font-normal tracking-[-0.012em] md:text-[3.5rem] md:leading-[4rem]"
            style={{ color: '#001E5B' }}
          >
            {industriesHero.title}
          </h1>
          <p className="mt-5 max-w-[728px] font-sans text-lg leading-[1.5] text-[#181818] md:text-xl md:leading-[1.875rem]">
            {industriesHero.description}
          </p>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none relative -mb-[1px] aspect-[1440/98] w-full overflow-hidden"
        >
          <svg
            viewBox="0 0 1440 98"
            preserveAspectRatio="none"
            className="block h-[calc(100%+1px)] w-full"
            fill="none"
          >
            <path
              d="M0 99C222.344 35.8084 466.507 0 720 0C974.953 0 1216.61 35.1147 1440 99H0Z"
              fill="#FFFFFF"
            />
          </svg>
        </div>
      </section>

      {/* Section 2: Choose your industry to get started (16 Circular Medallions, 2 rows × 8 cols on xl) */}
      <section id="choose-industry" className="scroll-mt-28 bg-white py-12 md:py-16">
        <div className="container-page px-4 text-center sm:px-6">
          <h2
            className="font-display m-0 text-3xl leading-[1.2] font-normal tracking-[-0.32px] md:text-[2.5rem] md:leading-[3rem]"
            style={{ color: '#001E5B' }}
          >
            Choose your industry to get started.
          </h2>

          {/* Exact 2 × 8 rows on xl+ */}
          <div className="mt-12 hidden space-y-10 xl:block">
            {industryRows.map((row, rowIndex) => (
              <ul
                key={rowIndex}
                className="m-0 flex list-none items-start justify-center gap-x-4 p-0"
              >
                {row.map((industry) => (
                  <li key={industry.id} className="w-[132px] shrink-0">
                    <Link
                      to={industry.href}
                      className="group flex flex-col items-center text-center no-underline"
                    >
                      <span
                        className="flex h-[88px] w-[88px] items-center justify-center rounded-full border border-[#171717]/[0.04] bg-white transition-transform duration-200 group-hover:-translate-y-1"
                        style={{
                          boxShadow:
                            'rgba(23, 23, 23, 0.08) 0px 2px 8px -2px, rgba(23, 23, 23, 0.16) 0px 8px 12px -2px',
                        }}
                      >
                        <img
                          src={industry.icon}
                          alt=""
                          width={40}
                          height={40}
                          className="h-10 w-10 object-contain"
                        />
                      </span>
                      <span className="mt-4 block font-sans text-base leading-6 font-bold text-[#001E5B] transition-colors duration-100 group-hover:text-[#066AFE]">
                        {industry.name}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ))}
          </div>

          {/* Fluid centered wrap below xl */}
          <ul className="m-0 mt-10 flex list-none flex-wrap items-start justify-center gap-x-5 gap-y-8 p-0 xl:hidden">
            {industriesOverviewGrid.map((industry) => (
              <li key={industry.id} className="w-[124px] sm:w-[132px]">
                <Link
                  to={industry.href}
                  className="group flex flex-col items-center text-center no-underline"
                >
                  <span
                    className="flex h-[88px] w-[88px] items-center justify-center rounded-full border border-[#171717]/[0.04] bg-white transition-transform duration-200 group-hover:-translate-y-1"
                    style={{
                      boxShadow:
                        'rgba(23, 23, 23, 0.08) 0px 2px 8px -2px, rgba(23, 23, 23, 0.16) 0px 8px 12px -2px',
                    }}
                  >
                    <img
                      src={industry.icon}
                      alt=""
                      width={40}
                      height={40}
                      className="h-10 w-10 object-contain"
                    />
                  </span>
                  <span className="mt-4 block font-sans text-sm leading-5 font-bold text-[#001E5B] transition-colors duration-100 group-hover:text-[#066AFE] sm:text-base sm:leading-6">
                    {industry.name}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Section 3: Inline Contact Us Form Card */}
      <IndustriesContactForm />

      {/* Section 4: Customer Stories Logo Grid + Overlapping Mountain/Lavender Curve Backdrop */}
      <section className="relative isolate overflow-hidden pt-12 pb-32 sm:pb-44 md:pt-16 md:pb-52">
        <img
          src={industriesCustomerStories.backdropImage}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 left-0 -z-10 h-auto w-full object-cover object-bottom"
        />

        <div className="container-page px-4 text-center sm:px-6">
          <h2
            className="font-display m-0 text-3xl leading-[1.2] font-normal tracking-[-0.32px] md:text-[2.5rem] md:leading-[3rem]"
            style={{ color: '#001E5B' }}
          >
            {industriesCustomerStories.heading}
          </h2>
          <p className="mx-auto mt-5 max-w-[840px] font-sans text-base leading-7 text-[#181818] sm:text-lg sm:leading-7">
            {industriesCustomerStories.body}
          </p>

          <div className="mt-7">
            <Link
              to={industriesCustomerStories.ctaHref}
              className="inline-flex items-center justify-center rounded-full bg-[#066AFE] px-8 py-3.5 font-sans text-base font-bold text-white no-underline transition-colors duration-200 hover:bg-[#022AC0] hover:text-white"
              style={{ color: '#ffffff' }}
            >
              {industriesCustomerStories.ctaLabel}
            </Link>
          </div>

          <ul className="m-0 mt-10 flex list-none flex-wrap items-center justify-center gap-4 p-0">
            {industriesCustomerStories.logos.map((logo) => (
              <li
                key={logo.name}
                className="flex h-[100px] w-[200px] items-center justify-center rounded-lg bg-white p-4 shadow-[0_6px_20px_rgba(3,45,96,0.08)]"
              >
                <img
                  src={logo.image}
                  alt={logo.imageAlt}
                  className="max-h-[72px] max-w-[140px] object-contain"
                  loading="lazy"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <AskPiper />
    </main>
  );
}
