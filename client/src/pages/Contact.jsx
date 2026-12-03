import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button.jsx';
import { contactForm, contactHero, contactMoreWays, contactOptions } from '../data/contactPage.js';

function ExternalLink({ href, className, children }) {
  const openNewTab = href.startsWith('https://');
  return (
    <a
      href={href}
      className={className}
      target={openNewTab ? '_blank' : undefined}
      rel={openNewTab ? 'noreferrer' : undefined}
    >
      {children}
    </a>
  );
}

export default function Contact() {
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const errorSummaryRef = useRef(null);

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const nextErrors = {};

    for (const field of contactForm.fields) {
      const value = String(formData.get(field.name) ?? '').trim();
      if (field.required && !value) {
        nextErrors[field.name] = `Enter your ${field.label.toLowerCase()}.`;
      } else if (field.type === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        nextErrors[field.name] = 'Enter a valid email address.';
      }
    }

    setErrors(nextErrors);
    setStatus('');

    if (Object.keys(nextErrors).length > 0) {
      requestAnimationFrame(() => errorSummaryRef.current?.focus());
      return;
    }

    setStatus(
      'Your details passed local validation only. This educational demo does not send or store form submissions.',
    );
  }

  function handleChange(event) {
    const { name } = event.target;
    setErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
    setStatus('');
  }

  const errorEntries = Object.entries(errors);

  return (
    <div className="bg-white">
      <section className="bg-sf-wash">
        <div className="container-page py-14 text-center md:py-20">
          <p className="text-sm font-semibold uppercase tracking-wide text-sf-blue-deep">Contact Salesforce</p>
          <h1 className="mx-auto mt-3 max-w-4xl font-display text-4xl font-semibold tracking-tight text-sf-navy md:text-6xl">
            {contactHero.title}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-sf-text/85">{contactHero.body}</p>
        </div>
      </section>

      <section className="container-page grid gap-8 py-12 md:py-16 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start">
        <div>
          <h2 className="font-display text-3xl font-semibold text-sf-navy">Ways to get in touch</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {contactOptions.map((item) => (
              <article key={item.id} className="rounded-2xl border border-sf-navy/10 bg-white p-5 shadow-sm">
                <h3 className="font-display text-xl font-semibold text-sf-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-sf-text/80">{item.body}</p>
                <ExternalLink
                  href={item.href}
                  className="mt-4 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline"
                >
                  {item.label}
                </ExternalLink>
              </article>
            ))}
          </div>
          <div className="mt-6 rounded-2xl bg-sf-navy p-6 text-white">
            <h3 className="font-display text-xl font-semibold text-white">Looking at plans?</h3>
            <p className="mt-2 text-sm leading-6 text-white/85">
              Review product and industry pricing, then request a call if you would like to discuss options.
            </p>
            <Link to="/pricing" className="mt-4 inline-flex text-sm font-semibold text-sf-teal hover:underline">
              Explore pricing
            </Link>
          </div>
        </div>

        <div className="rounded-3xl border border-sf-navy/10 bg-white p-5 shadow-sm sm:p-8">
          <h2 className="font-display text-3xl font-semibold text-sf-navy">{contactForm.title}</h2>
          <p className="mt-3 text-sm leading-6 text-sf-text/80">{contactForm.description}</p>

          {errorEntries.length > 0 ? (
            <div
              ref={errorSummaryRef}
              id="contact-error-summary"
              tabIndex="-1"
              role="alert"
              aria-live="assertive"
              className="mt-6 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-900"
            >
              <p className="font-semibold">Please review the following fields:</p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                {errorEntries.map(([name, message]) => {
                  const field = contactForm.fields.find((item) => item.name === name);
                  return (
                    <li key={name}>
                      <a className="text-red-900 underline" href={`#${field.id}`}>
                        {field.label}
                      </a>
                      : {message}
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : null}

          <form className="mt-6" noValidate onSubmit={handleSubmit} onChange={handleChange}>
            <div className="grid gap-5 sm:grid-cols-2">
              {contactForm.fields.map((field) => {
                const error = errors[field.name];
                const errorId = `${field.id}-error`;
                const fieldClass =
                  'mt-2 block w-full rounded-lg border px-3 py-3 text-base text-sf-navy outline-none focus-visible:ring-2 focus-visible:ring-sf-blue-bright ' +
                  (error ? 'border-red-600' : 'border-sf-navy/20 bg-white');

                return (
                  <div key={field.name} className="min-w-0">
                    <label htmlFor={field.id} className="text-sm font-semibold text-sf-navy">
                      {field.label}
                      {field.required ? (
                        <>
                          <span aria-hidden="true"> *</span>
                          <span className="sr-only"> (required)</span>
                        </>
                      ) : null}
                    </label>
                    {field.type === 'select' ? (
                      <select
                        id={field.id}
                        name={field.name}
                        required={field.required}
                        aria-required={field.required}
                        aria-invalid={error ? 'true' : undefined}
                        aria-describedby={error ? errorId : undefined}
                        className={fieldClass}
                        defaultValue=""
                      >
                        <option value="" disabled>
                          Select company size
                        </option>
                        {field.options.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        id={field.id}
                        name={field.name}
                        type={field.type}
                        autoComplete={field.autoComplete}
                        required={field.required}
                        aria-required={field.required}
                        aria-invalid={error ? 'true' : undefined}
                        aria-describedby={error ? errorId : undefined}
                        className={fieldClass}
                      />
                    )}
                    {error ? (
                      <p id={errorId} className="mt-1 text-sm text-red-700">
                        {error}
                      </p>
                    ) : null}
                  </div>
                );
              })}
            </div>

            <p className="mt-5 text-xs leading-5 text-sf-text/70">
              {contactForm.privacyText}{' '}
              <a
                href={contactForm.privacyHref}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-sf-blue-bright underline"
              >
                Privacy Statement
              </a>
            </p>

            {status ? (
              <p role="status" aria-live="polite" className="mt-5 rounded-xl bg-sf-wash p-4 text-sm text-sf-navy">
                {status}{' '}
                <a
                  href={contactForm.officialFormHref}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-sf-blue-bright underline"
                >
                  Use Salesforce's official contact form.
                </a>
              </p>
            ) : null}

            <Button type="submit" className="mt-6 w-full sm:w-auto">
              {contactForm.submitLabel}
            </Button>
          </form>
        </div>
      </section>

      <section className="bg-sf-wash">
        <div className="container-page py-14 md:py-20">
          <h2 className="font-display text-3xl font-semibold text-sf-navy md:text-4xl">
            More ways to contact
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {contactMoreWays.map((item) => (
              <article key={item.id} className="rounded-2xl bg-white p-6 shadow-sm">
                <h3 className="font-display text-xl font-semibold text-sf-navy">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-sf-text/80">{item.body}</p>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex text-sm font-semibold text-sf-blue-bright hover:underline"
                >
                  {item.label}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
