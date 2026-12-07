import { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthLegalFooter from '../components/layout/AuthLegalFooter.jsx';
import { contactCountries, contactForm, phoneCodes } from '../data/contactPage.js';
import { api } from '../lib/api.js';

const LOGO_SRC =
  'https://a.sfdcstatic.com/shared/images/c360-nav/salesforce-with-type-logo.svg';
const CHECK_ICON =
  'https://a.sfdcstatic.com/shared/images/pbc/icons/check.svg';
const HERO_ILLUSTRATION =
  'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/03/salescloud-demoform-nostat.png?w=768';

const trialBenefits = [
  'Pre-loaded data or upload your own',
  'Pre-configured processes, reports, and dashboards',
  'Guided experiences for sales reps, leaders, and administrators',
  'Online training and on demand webinars for onboarding new hires',
];

function getInputClass(hasError) {
  return [
    'mt-1.5 block h-11 w-full rounded border bg-white px-3 text-[15px] text-[#181818] outline-none transition-colors',
    hasError
      ? 'border-[#ba0517] focus-visible:border-[#ba0517] focus-visible:ring-2 focus-visible:ring-[#ba0517]/25'
      : 'border-[#747474] hover:border-[#032d60] focus-visible:border-[#0176d3] focus-visible:ring-2 focus-visible:ring-[#0176d3]/30',
  ].join(' ');
}

export default function SalesFreeTrial() {
  const [country, setCountry] = useState('India');
  const [phoneCode, setPhoneCode] = useState('IN (+91)');
  const [companySize, setCompanySize] = useState('');
  const [stateProvince, setStateProvince] = useState('');
  const [agreed, setAgreed] = useState(false);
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

  function handleCountryChange(nextCountry) {
    setCountry(nextCountry);
    setCompanySize('');
    setStateProvince('');
    clearError('stateProvince');
    clearError('employees');
    const matched = phoneCodes.find((item) => item.country === nextCountry);
    if (matched) setPhoneCode(matched.label);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const formEl = event.currentTarget;
    const data = new FormData(formEl);
    const nextErrors = {};

    const required = {
      firstName: 'Enter first name.',
      lastName: 'Enter last name.',
      jobTitle: 'Enter job title.',
      company: 'Enter company name.',
      employees: 'Select company size.',
      email: 'Enter valid email address.',
      phone: 'Enter valid phone number.',
    };

    for (const [name, message] of Object.entries(required)) {
      if (!String(data.get(name) ?? '').trim()) nextErrors[name] = message;
    }
    if (stateOptions && !String(data.get('stateProvince') ?? '').trim()) {
      nextErrors.stateProvince = 'Select state/province.';
    }
    const email = String(data.get('email') ?? '').trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Enter valid email address.';
    }
    const phone = String(data.get('phone') ?? '').trim();
    if (phone && phone.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Enter valid phone number.';
    }
    if (!agreed) {
      nextErrors.agreed = 'Please agree to the Main Services Agreement to continue.';
    }

    setErrors(nextErrors);
    setApiError('');
    setSubmitted(false);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      await api.post('/api/leads', {
        source: 'sales-free-trial',
        firstName: String(data.get('firstName') ?? '').trim(),
        lastName: String(data.get('lastName') ?? '').trim(),
        jobTitle: String(data.get('jobTitle') ?? '').trim(),
        company: String(data.get('company') ?? '').trim(),
        companySize: String(data.get('employees') ?? '').trim(),
        country,
        stateProvince: String(data.get('stateProvince') ?? '').trim(),
        email,
        phoneCode,
        phone,
        agreedToTerms: agreed,
      });

      setSubmitted(true);
      formEl.reset();
      setCountry('India');
      setPhoneCode('IN (+91)');
      setCompanySize('');
      setStateProvince('');
      setAgreed(false);
    } catch (err) {
      if (err?.errors) setErrors(err.errors);
      setApiError(err?.message || 'Unable to start your trial right now.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <main
        className="flex-1"
        style={{
          background: 'linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 55%, #D9F7F4 100%)',
        }}
      >
        <div className="mx-auto max-w-[1220px] px-4 pt-8 pb-16 sm:px-6 lg:pt-12 lg:pb-20">
          <Link to="/" className="inline-block" aria-label="Back to Salesforce home">
            <img src={LOGO_SRC} alt="Salesforce" className="h-11 w-auto" />
          </Link>

          <div className="mt-8 grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,33rem)] lg:gap-14">
            {/* Left column: Value proposition + Zebra Sales Mascot Illustration */}
            <div>
              <h1
                className="font-display text-4xl leading-[1.12] font-semibold tracking-[-0.02em] md:text-[48px]"
                style={{ color: '#032d60' }}
              >
                Start your free sales trial.
              </h1>
              <p className="mt-5 text-base font-bold text-[#032d60]">
                No credit card required, no software to install.
              </p>
              <p className="mt-4 text-base text-[#181818]">
                With your 30-day free trial, you get:
              </p>

              <ul className="mt-4 space-y-3.5">
                {trialBenefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-[15px] leading-6 text-[#181818]">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#eaf5fe]">
                      <img src={CHECK_ICON} alt="" className="h-3.5 w-3.5" />
                    </span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-[15px] text-[#181818]">
                Questions? Talk to an expert:{' '}
                <a
                  href="tel:1800-420-7332"
                  className="font-semibold text-[#0b5fff] underline underline-offset-2 hover:text-[#032d60]"
                >
                  1800-420-7332
                </a>
              </p>

              <div className="mt-8 max-w-[540px]">
                <img
                  src={HERO_ILLUSTRATION}
                  alt="Sales Cloud dashboard preview with Einstein Score and Salesforce mascot"
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>

            {/* Right column: Trial Signup Card */}
            <div className="rounded-2xl bg-white px-6 py-8 shadow-[0_8px_32px_rgba(3,45,96,0.10)] sm:px-9 sm:py-9">
              <h2
                className="font-display text-[22px] leading-snug font-semibold"
                style={{ color: '#032d60' }}
              >
                Sign up now to start your free trial.
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#181818]">
                Complete the form to start your free trial. Our team will be in touch to help
                you make the most of your trial.
              </p>

              <form className="mt-6" noValidate onSubmit={handleSubmit}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    label="First name"
                    id="trial-firstName"
                    error={errors.firstName}
                    onChange={() => clearError('firstName')}
                  >
                    <input
                      id="trial-firstName"
                      name="firstName"
                      autoComplete="given-name"
                      className={getInputClass(Boolean(errors.firstName))}
                    />
                  </Field>

                  <Field
                    label="Last name"
                    id="trial-lastName"
                    error={errors.lastName}
                    onChange={() => clearError('lastName')}
                  >
                    <input
                      id="trial-lastName"
                      name="lastName"
                      autoComplete="family-name"
                      className={getInputClass(Boolean(errors.lastName))}
                    />
                  </Field>

                  <Field
                    label="Job title"
                    id="trial-jobTitle"
                    error={errors.jobTitle}
                    onChange={() => clearError('jobTitle')}
                  >
                    <input
                      id="trial-jobTitle"
                      name="jobTitle"
                      autoComplete="organization-title"
                      className={getInputClass(Boolean(errors.jobTitle))}
                    />
                  </Field>

                  <Field
                    label="Company"
                    id="trial-company"
                    error={errors.company}
                    onChange={() => clearError('company')}
                  >
                    <input
                      id="trial-company"
                      name="company"
                      autoComplete="organization"
                      className={getInputClass(Boolean(errors.company))}
                    />
                  </Field>

                  <Field
                    label="Company size"
                    id="trial-employees"
                    error={errors.employees}
                    onChange={() => clearError('employees')}
                  >
                    <select
                      id="trial-employees"
                      name="employees"
                      value={companySize}
                      onChange={(event) => setCompanySize(event.target.value)}
                      className={getInputClass(Boolean(errors.employees))}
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

                  <Field label="Country/region" id="trial-country">
                    <select
                      id="trial-country"
                      name="country"
                      value={country}
                      onChange={(event) => handleCountryChange(event.target.value)}
                      className={getInputClass(false)}
                    >
                      {contactCountries.map((entry) => (
                        <option key={entry} value={entry}>
                          {entry}
                        </option>
                      ))}
                    </select>
                  </Field>

                  {stateOptions ? (
                    <div className="sm:col-span-2">
                      <Field
                        label="State/province"
                        id="trial-stateProvince"
                        error={errors.stateProvince}
                        onChange={() => clearError('stateProvince')}
                      >
                        <select
                          id="trial-stateProvince"
                          name="stateProvince"
                          value={stateProvince}
                          onChange={(event) => setStateProvince(event.target.value)}
                          className={getInputClass(Boolean(errors.stateProvince))}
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
                    </div>
                  ) : null}

                  <Field
                    label="Email"
                    id="trial-email"
                    error={errors.email}
                    onChange={() => clearError('email')}
                  >
                    <input
                      id="trial-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      className={getInputClass(Boolean(errors.email))}
                    />
                  </Field>

                  <Field
                    label="Phone"
                    id="trial-phone"
                    error={errors.phone}
                    onChange={() => clearError('phone')}
                  >
                    <div className="mt-1.5 flex gap-2">
                      <select
                        aria-label="Country dial code"
                        name="phoneCode"
                        value={phoneCode}
                        onChange={(event) => setPhoneCode(event.target.value)}
                        className="h-11 w-[6.5rem] shrink-0 rounded border border-[#747474] bg-white px-2 text-sm text-[#181818] outline-none focus-visible:border-[#0176d3] focus-visible:ring-2 focus-visible:ring-[#0176d3]/30"
                      >
                        {phoneCodes.map((entry) => (
                          <option key={entry.label} value={entry.label}>
                            {entry.label}
                          </option>
                        ))}
                      </select>
                      <input
                        id="trial-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        aria-label="Phone number"
                        className={getInputClass(Boolean(errors.phone)).replace('mt-1.5 ', '')}
                      />
                    </div>
                  </Field>
                </div>

                <div className="mt-5">
                  <label className="flex items-start gap-2.5 text-xs leading-5 text-[#181818]">
                    <input
                      type="checkbox"
                      checked={agreed}
                      onChange={(event) => {
                        setAgreed(event.target.checked);
                        clearError('agreed');
                      }}
                      className="mt-0.5 h-4 w-4 rounded border-[#747474] accent-[#066afe]"
                    />
                    <span>
                      I agree to the{' '}
                      <a
                        href="https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Salesforce_MSA.pdf"
                        target="_blank"
                        rel="noreferrer"
                        className="text-[#0b5fff] underline"
                      >
                        Main Services Agreement
                      </a>{' '}
                      and the{' '}
                      <a
                        href="https://slack.com/terms-of-service/user"
                        target="_blank"
                        rel="noreferrer"
                        className="text-[#0b5fff] underline"
                      >
                        Slack User Terms of Service
                      </a>
                      .
                    </span>
                  </label>
                  {errors.agreed ? (
                    <p role="alert" className="mt-1 text-xs font-medium text-[#ba0517]">
                      {errors.agreed}
                    </p>
                  ) : null}
                </div>

                <p className="mt-3 text-xs leading-5 text-[#444444]">
                  Your free trial may be provisioned on or migrated to Hyperforce,
                  Salesforce&apos;s public cloud infrastructure.
                </p>

                <p className="mt-2 text-xs leading-5 text-[#444444]">
                  We value your privacy. To learn more, visit our{' '}
                  <a
                    href="https://www.salesforce.com/company/legal/privacy/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#0b5fff] underline"
                  >
                    Privacy Statement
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
                    Your 30-day Sales Enterprise Edition trial request has been received.
                  </div>
                ) : null}

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-5 w-full rounded-full bg-[#066afe] px-6 py-3.5 font-display text-base font-semibold text-white transition-colors hover:bg-[#0155cc] disabled:cursor-not-allowed disabled:opacity-65"
                >
                  {submitting ? 'Starting trial...' : 'Start my free trial'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>

      <AuthLegalFooter theme="dark" includeAddress={false} />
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
