import { useState } from 'react';
import { Link } from 'react-router-dom';
import AskPiper from '../components/home/AskPiper.jsx';
import { api } from '../lib/api.js';
import {
  contactCountries,
  contactForm,
  contactHeadline,
  contactMoreWays,
  contactOptions,
  phoneCodes,
} from '../data/contactPage.js';

function getInputClass(hasError) {
  return [
    'mt-1.5 block h-11 w-full rounded border bg-white px-3 text-[15px] text-[#181818] outline-none transition-colors',
    hasError
      ? 'border-[#ba0517] pr-9 focus-visible:border-[#ba0517] focus-visible:ring-2 focus-visible:ring-[#ba0517]/25'
      : 'border-[#747474] hover:border-[#032d60] focus-visible:border-[#0176d3] focus-visible:ring-2 focus-visible:ring-[#0176d3]/30',
  ].join(' ');
}

function ErrorIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      className="pointer-events-none absolute top-1/2 right-2.5 h-4 w-4 -translate-y-1/2 text-[#ba0517]"
      aria-hidden="true"
    >
      <circle cx="10" cy="10" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M6.4 6.4 13.6 13.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function ValidCheckIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      className="pointer-events-none absolute top-1/2 right-8 h-4 w-4 -translate-y-1/2 text-[#2e844a]"
      aria-hidden="true"
    >
      <path
        d="M4.5 10.4 8.2 14.1 15.8 6.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function OptionLink({ item }) {
  if (item.internal) {
    return (
      <Link
        to={item.href}
        className="font-semibold text-[#0b5fff] underline decoration-1 underline-offset-2 transition-colors hover:text-[#032d60]"
      >
        {item.linkLabel}
      </Link>
    );
  }
  const openNewTab = item.href.startsWith('https://');
  return (
    <a
      href={item.href}
      className="font-semibold text-[#0b5fff] underline decoration-1 underline-offset-2 transition-colors hover:text-[#032d60]"
      target={openNewTab ? '_blank' : undefined}
      rel={openNewTab ? 'noreferrer' : undefined}
    >
      {item.linkLabel}
    </a>
  );
}

export default function Contact() {
  const [country, setCountry] = useState('India');
  const [phoneCode, setPhoneCode] = useState('IN (+91)');
  const [companySize, setCompanySize] = useState('');
  const [stateProvince, setStateProvince] = useState('');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const companySizes =
    country === 'India' ? contactForm.indiaCompanySizes : contactForm.defaultCompanySizes;
  const stateOptions =
    country === 'India'
      ? contactForm.indiaStates
      : country === 'United States'
        ? contactForm.usStates
        : null;

  function handleCountryChange(nextCountry) {
    setCountry(nextCountry);
    setCompanySize('');
    setStateProvince('');
    clearError('stateProvince');
    clearError('employees');
    const matchedCode = phoneCodes.find((entry) => entry.country === nextCountry);
    if (matchedCode) setPhoneCode(matchedCode.label);
  }

  function clearError(name) {
    setErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
    setApiError('');
    setSubmitted(false);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const formEl = event.currentTarget;
    const formData = new FormData(formEl);
    const nextErrors = {};

    const required = {
      firstName: 'Enter first name.',
      lastName: 'Enter last name.',
      jobTitle: 'Enter job title.',
      company: 'Enter company name.',
      employees: 'Select company size.',
      productInterest: 'Select product interest',
      email: 'Enter valid email address.',
      phone: 'Enter valid phone number.',
    };

    for (const [name, message] of Object.entries(required)) {
      const value = String(formData.get(name) ?? '').trim();
      if (!value) nextErrors[name] = message;
    }

    if (stateOptions && !String(formData.get('stateProvince') ?? '').trim()) {
      nextErrors.stateProvince = 'Select state/province.';
    }

    const email = String(formData.get('email') ?? '').trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Enter valid email address.';
    }
    const phone = String(formData.get('phone') ?? '').trim();
    if (phone && phone.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Enter valid phone number.';
    }

    setErrors(nextErrors);
    setApiError('');
    setSubmitted(false);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      await api.post('/api/leads', {
        source: 'contact',
        firstName: String(formData.get('firstName') ?? '').trim(),
        lastName: String(formData.get('lastName') ?? '').trim(),
        jobTitle: String(formData.get('jobTitle') ?? '').trim(),
        company: String(formData.get('company') ?? '').trim(),
        companySize: String(formData.get('employees') ?? '').trim(),
        productInterest: String(formData.get('productInterest') ?? '').trim(),
        country,
        stateProvince: String(formData.get('stateProvince') ?? '').trim(),
        email,
        phoneCode,
        phone,
        comments: String(formData.get('comments') ?? '').trim(),
      });

      setSubmitted(true);
      formEl.reset();
      setCountry('India');
      setPhoneCode('IN (+91)');
      setCompanySize('');
      setStateProvince('');
    } catch (err) {
      if (err?.errors) setErrors(err.errors);
      setApiError(err?.message || 'Unable to submit your request right now.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-white">
      <section
        style={{
          background: 'linear-gradient(180deg, #E8F1FE 0%, #F4F8FE 55%, #FFFFFF 100%)',
        }}
      >
        <div className="mx-auto grid max-w-[1200px] items-start gap-12 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,33rem)_minmax(0,1fr)] lg:gap-16 lg:py-16">
          {/* Left Column: Request a call form card */}
          <div className="rounded-2xl bg-white px-6 py-8 shadow-[0_8px_32px_rgba(3,45,96,0.10)] sm:px-9 sm:py-9">
            <h2
              className="font-display text-[22px] leading-snug font-semibold tracking-[-0.01em]"
              style={{ color: '#032d60' }}
            >
              {contactForm.title}
            </h2>
            <p className="mt-2 text-[15px] leading-6 text-[#181818]">{contactForm.description}</p>

            <form className="mt-6" noValidate onSubmit={handleSubmit}>
              <div className="grid gap-x-4 gap-y-4 sm:grid-cols-2">
                <Field
                  label="First name"
                  id="firstName"
                  error={errors.firstName}
                  onChange={() => clearError('firstName')}
                >
                  <div className="relative">
                    <input
                      id="firstName"
                      name="firstName"
                      autoComplete="given-name"
                      className={getInputClass(Boolean(errors.firstName))}
                      aria-invalid={errors.firstName ? 'true' : undefined}
                    />
                    {errors.firstName ? <ErrorIcon /> : null}
                  </div>
                </Field>

                <Field
                  label="Last name"
                  id="lastName"
                  error={errors.lastName}
                  onChange={() => clearError('lastName')}
                >
                  <div className="relative">
                    <input
                      id="lastName"
                      name="lastName"
                      autoComplete="family-name"
                      className={getInputClass(Boolean(errors.lastName))}
                      aria-invalid={errors.lastName ? 'true' : undefined}
                    />
                    {errors.lastName ? <ErrorIcon /> : null}
                  </div>
                </Field>

                <Field
                  label="Job title"
                  id="jobTitle"
                  error={errors.jobTitle}
                  onChange={() => clearError('jobTitle')}
                >
                  <div className="relative">
                    <input
                      id="jobTitle"
                      name="jobTitle"
                      autoComplete="organization-title"
                      className={getInputClass(Boolean(errors.jobTitle))}
                      aria-invalid={errors.jobTitle ? 'true' : undefined}
                    />
                    {errors.jobTitle ? <ErrorIcon /> : null}
                  </div>
                </Field>

                <Field
                  label="Company"
                  id="company"
                  error={errors.company}
                  onChange={() => clearError('company')}
                >
                  <div className="relative">
                    <input
                      id="company"
                      name="company"
                      autoComplete="organization"
                      className={getInputClass(Boolean(errors.company))}
                      aria-invalid={errors.company ? 'true' : undefined}
                    />
                    {errors.company ? <ErrorIcon /> : null}
                  </div>
                </Field>

                <Field
                  label="Company size"
                  id="employees"
                  error={errors.employees}
                  onChange={() => clearError('employees')}
                >
                  <select
                    id="employees"
                    name="employees"
                    value={companySize}
                    onChange={(event) => setCompanySize(event.target.value)}
                    className={getInputClass(Boolean(errors.employees))}
                    aria-invalid={errors.employees ? 'true' : undefined}
                  >
                    <option value="" disabled>
                      Select company size
                    </option>
                    {companySizes.map((size) => (
                      <option key={size} value={size}>
                        {size}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field
                  label="Product interest"
                  id="productInterest"
                  error={errors.productInterest}
                  onChange={() => clearError('productInterest')}
                >
                  <select
                    id="productInterest"
                    name="productInterest"
                    defaultValue=""
                    className={getInputClass(Boolean(errors.productInterest))}
                    aria-invalid={errors.productInterest ? 'true' : undefined}
                  >
                    <option value="" disabled>
                      Select product interest.
                    </option>
                    {contactForm.productInterests.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label="Country/region" id="country">
                  <div className="relative">
                    <select
                      id="country"
                      name="country"
                      value={country}
                      onChange={(event) => handleCountryChange(event.target.value)}
                      className={`${getInputClass(false)} pr-12`}
                    >
                      {contactCountries.map((entry) => (
                        <option key={entry} value={entry}>
                          {entry}
                        </option>
                      ))}
                    </select>
                    {country ? <ValidCheckIcon /> : null}
                  </div>
                </Field>

                {stateOptions ? (
                  <Field
                    label="State/province"
                    id="stateProvince"
                    error={errors.stateProvince}
                    onChange={() => clearError('stateProvince')}
                  >
                    <select
                      id="stateProvince"
                      name="stateProvince"
                      value={stateProvince}
                      onChange={(event) => setStateProvince(event.target.value)}
                      className={getInputClass(Boolean(errors.stateProvince))}
                      aria-invalid={errors.stateProvince ? 'true' : undefined}
                    >
                      <option value="" disabled>
                        Select state/province
                      </option>
                      {stateOptions.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </Field>
                ) : null}

                <Field
                  label="Email"
                  id="email"
                  error={errors.email}
                  onChange={() => clearError('email')}
                >
                  <div className="relative">
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      className={getInputClass(Boolean(errors.email))}
                      aria-invalid={errors.email ? 'true' : undefined}
                    />
                    {errors.email ? <ErrorIcon /> : null}
                  </div>
                </Field>

                <Field
                  label="Phone"
                  id="phone"
                  error={errors.phone}
                  onChange={() => clearError('phone')}
                >
                  <div className="mt-1.5 flex gap-2">
                    <select
                      aria-label="Country dial code"
                      name="phoneCode"
                      value={phoneCode}
                      onChange={(event) => setPhoneCode(event.target.value)}
                      className="h-11 w-[6.5rem] shrink-0 rounded border border-[#747474] bg-white px-2 text-sm text-[#181818] outline-none transition-colors hover:border-[#032d60] focus-visible:border-[#0176d3] focus-visible:ring-2 focus-visible:ring-[#0176d3]/30"
                    >
                      {phoneCodes.map((entry) => (
                        <option key={entry.label} value={entry.label}>
                          {entry.label}
                        </option>
                      ))}
                    </select>
                    <div className="relative min-w-0 flex-1">
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        aria-label="Phone number"
                        className={[
                          'h-11 w-full rounded border bg-white px-3 text-[15px] text-[#181818] outline-none transition-colors',
                          errors.phone
                            ? 'border-[#ba0517] pr-9 focus-visible:border-[#ba0517] focus-visible:ring-2 focus-visible:ring-[#ba0517]/25'
                            : 'border-[#747474] hover:border-[#032d60] focus-visible:border-[#0176d3] focus-visible:ring-2 focus-visible:ring-[#0176d3]/30',
                        ].join(' ')}
                        aria-invalid={errors.phone ? 'true' : undefined}
                      />
                      {errors.phone ? <ErrorIcon /> : null}
                    </div>
                  </div>
                </Field>

                <div className="sm:col-span-2">
                  <label htmlFor="comments" className="text-[13px] font-medium text-[#181818]">
                    Questions/Comments (Optional)
                  </label>
                  <textarea
                    id="comments"
                    name="comments"
                    rows={3}
                    className="mt-1.5 block w-full resize-y rounded border border-[#747474] bg-white px-3 py-2.5 text-[15px] text-[#181818] outline-none transition-colors hover:border-[#032d60] focus-visible:border-[#0176d3] focus-visible:ring-2 focus-visible:ring-[#0176d3]/30"
                  />
                </div>
              </div>

              <p className="mt-4 text-xs leading-5 text-[#444444]">
                {contactForm.privacyText}{' '}
                <a
                  href={contactForm.privacyHref}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-[#0b5fff] underline hover:text-[#032d60]"
                >
                  {contactForm.privacyLabel}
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

              {submitted ? (
                <div
                  role="status"
                  className="mt-4 rounded-lg border border-[#2e844a]/30 bg-[#eef9f2] px-4 py-3 text-sm font-medium text-[#1b5e32]"
                >
                  Thank you for contacting Salesforce. A representative will be in touch shortly.
                </div>
              ) : null}

              <button
                type="submit"
                disabled={submitting}
                className="mt-5 w-full rounded-full bg-[#066afe] px-6 py-3.5 font-display text-base font-semibold text-white transition-colors hover:bg-[#0155cc] disabled:cursor-not-allowed disabled:opacity-65"
              >
                {submitting ? 'Submitting...' : contactForm.submitLabel}
              </button>
            </form>
          </div>

          {/* Right Column: Contact options */}
          <div className="lg:pt-12">
            <h1
              className="max-w-lg font-display text-4xl leading-[1.15] font-semibold tracking-[-0.02em] md:text-[48px]"
              style={{ color: '#032d60' }}
            >
              {contactHeadline}
            </h1>
            <ul className="mt-9 space-y-6">
              {contactOptions.map((item) => (
                <li key={item.id} className="flex items-center gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#eaf5fe]">
                    <img
                      src={item.iconUrl}
                      alt=""
                      className="h-6 w-6 object-contain"
                      loading="eager"
                    />
                  </span>
                  <p className="text-base leading-6 text-[#181818]">
                    {item.text} <OptionLink item={item} />
                    {item.suffix || ''}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* More ways to contact */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1040px] px-4 py-16 text-center sm:px-6 md:py-20">
          <h2
            className="font-display text-3xl font-semibold tracking-[-0.02em] md:text-[40px]"
            style={{ color: '#032d60' }}
          >
            {contactMoreWays.heading}
          </h2>
          <div className="mt-10 grid gap-6 text-left md:grid-cols-2">
            {contactMoreWays.cards.map((card) => (
              <article
                key={card.id}
                className="rounded-2xl bg-white p-7 shadow-[0_8px_28px_rgba(3,45,96,0.09)] transition-shadow hover:shadow-[0_12px_36px_rgba(3,45,96,0.14)]"
              >
                <span className="mb-5 grid h-12 w-12 place-items-center rounded-full bg-[#eaf5fe]">
                  <img src={card.iconUrl} alt="" className="h-6 w-6 object-contain" />
                </span>
                <h3
                  className="font-display text-[22px] leading-snug font-semibold"
                  style={{ color: '#032d60' }}
                >
                  {card.title}
                </h3>
                <p className="mt-2 text-[15px] leading-6 text-[#444444]">{card.body}</p>
                {card.internal ? (
                  <Link
                    to={card.href}
                    className="mt-5 inline-flex text-[15px] font-semibold text-[#0b5fff] underline decoration-1 underline-offset-2 hover:text-[#032d60]"
                  >
                    {card.label}
                  </Link>
                ) : (
                  <a
                    href={card.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex text-[15px] font-semibold text-[#0b5fff] underline decoration-1 underline-offset-2 hover:text-[#032d60]"
                  >
                    {card.label}
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <AskPiper />
    </div>
  );
}

function Field({ label, id, error, onChange, children }) {
  return (
    <div onChange={onChange}>
      <label htmlFor={id} className="text-[13px] font-medium text-[#181818]">
        {label}
      </label>
      {children}
      {error ? (
        <p className="mt-1 text-xs font-medium text-[#ba0517]" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
