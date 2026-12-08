import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import AskPiper from '../components/home/AskPiper.jsx';
import {
  contactCountries,
  contactForm,
  getPhoneCodeForCountry,
  phoneCodes,
} from '../data/contactPage.js';
import { api } from '../lib/api.js';

function slugifyPath(raw) {
  return String(raw || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function titleFromPath(raw) {
  const segments = String(raw || '').split('/').filter(Boolean);
  const last = segments[segments.length - 1] || 'Salesforce Resource';
  return last.replace(/[-_]+/g, ' ').replace(/\b\w/g, (ch) => ch.toUpperCase());
}

export default function CampaignForm() {
  const params = useParams();
  const wildcard = params['*'] || '';
  const slug = slugifyPath(wildcard);

  const [campaign, setCampaign] = useState(() => ({
    slug,
    title: titleFromPath(wildcard),
    group: '/form',
  }));
  const [country, setCountry] = useState('Pakistan');
  const [phoneCode, setPhoneCode] = useState('PK (+92)');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    let active = true;
    if (!slug) return undefined;
    api
      .get(`/api/forms/${encodeURIComponent(slug)}`)
      .then((res) => {
        if (active && res?.data) setCampaign(res.data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [slug]);

  async function handleSubmit(event) {
    event.preventDefault();
    const formEl = event.currentTarget;
    const data = new FormData(formEl);
    const nextErrors = {};

    const firstName = String(data.get('firstName') ?? '').trim();
    const lastName = String(data.get('lastName') ?? '').trim();
    const jobTitle = String(data.get('jobTitle') ?? '').trim();
    const company = String(data.get('company') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const phone = String(data.get('phone') ?? '').trim();

    if (!firstName) nextErrors.firstName = 'Enter first name.';
    if (!lastName) nextErrors.lastName = 'Enter last name.';
    if (!jobTitle) nextErrors.jobTitle = 'Enter job title.';
    if (!company) nextErrors.company = 'Enter company name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Enter valid email address.';
    }
    if (phone.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Enter valid phone number.';
    }

    setErrors(nextErrors);
    setApiError('');
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      await api
        .post(`/api/forms/${encodeURIComponent(slug || 'general')}/submit`, {
          firstName,
          lastName,
          jobTitle,
          company,
          companySize: String(data.get('employees') ?? '').trim(),
          country: String(data.get('country') ?? 'India').trim(),
          email,
          phoneCode: String(data.get('phoneCode') ?? 'IN (+91)').trim(),
          phone,
          comments: String(data.get('comments') ?? '').trim(),
        })
        .catch(async (err) => {
          if (err?.status === 404) {
            return api.post('/api/leads', {
              source: 'contact',
              firstName,
              lastName,
              jobTitle,
              company,
              companySize: String(data.get('employees') ?? '1-20 employees').trim(),
              productInterest: campaign.title,
              country: String(data.get('country') ?? 'India').trim(),
              stateProvince: 'Karnataka',
              email,
              phoneCode: String(data.get('phoneCode') ?? 'IN (+91)').trim(),
              phone,
              comments: String(data.get('comments') ?? '').trim(),
            });
          }
          throw err;
        });

      setSubmitted(true);
      formEl.reset();
    } catch (err) {
      setApiError(err?.message || 'Unable to submit form right now.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="min-h-[80vh]"
      style={{ background: 'linear-gradient(180deg, #E8F1FE 0%, #F4F8FE 55%, #FFFFFF 100%)' }}
    >
      <div className="mx-auto grid max-w-[1160px] items-start gap-12 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:py-20">
        <div className="lg:pt-8">
          <span className="inline-flex rounded-full bg-[#eaf5fe] px-3.5 py-1 text-xs font-bold uppercase tracking-wide text-[#022ac0]">
            Salesforce Resource Access
          </span>
          <h1
            className="mt-4 font-display text-4xl leading-tight font-semibold md:text-5xl"
            style={{ color: '#032d60' }}
          >
            {campaign.title}
          </h1>
          <p className="mt-4 max-w-lg text-base leading-7 text-[#181818]">
            Complete the form to unlock immediate access to this Salesforce demo, report, or
            expert consultation tailored to your team.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-[#032d60]">
            <li className="flex items-center gap-2.5">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-[#066afe] text-xs font-bold text-white">
                ✓
              </span>
              <span>See Agentforce, Data 360, and Customer 360 in action</span>
            </li>
            <li className="flex items-center gap-2.5">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-[#066afe] text-xs font-bold text-white">
                ✓
              </span>
              <span>Actionable playbooks and industry benchmarks</span>
            </li>
            <li className="flex items-center gap-2.5">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-[#066afe] text-xs font-bold text-white">
                ✓
              </span>
              <span>Direct Q&amp;A with a Salesforce specialist</span>
            </li>
          </ul>
          <p className="mt-8 text-sm text-[#444]">
            Need help immediately? Call{' '}
            <a href="tel:1800-420-7332" className="font-semibold text-[#0b5fff] underline">
              1800-420-7332
            </a>{' '}
            or visit{' '}
            <Link to="/contact" className="font-semibold text-[#0b5fff] underline">
              Contact Us
            </Link>
            .
          </p>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-[0_8px_32px_rgba(3,45,96,0.10)] sm:p-9">
          {submitted ? (
            <div role="status" className="py-8 text-center">
              <h2 className="font-display text-2xl font-semibold" style={{ color: '#032d60' }}>
                Thank you! Your request is confirmed.
              </h2>
              <p className="mt-2 text-sm text-[#444]">
                We&apos;ve logged your access request for <strong>{campaign.title}</strong>.
              </p>
              <div className="mt-6 flex justify-center gap-3">
                <Link
                  to="/learning/resources"
                  className="rounded-full bg-[#066afe] px-6 py-2.5 text-sm font-semibold text-white no-underline hover:bg-[#0155cc]"
                  style={{ color: '#ffffff' }}
                >
                  Explore more resources
                </Link>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="rounded-full border border-[#032d60] px-5 py-2.5 text-sm font-semibold text-[#032d60] hover:bg-[#eaf5fe]"
                >
                  Submit another
                </button>
              </div>
            </div>
          ) : (
            <form noValidate onSubmit={handleSubmit}>
              <h2 className="font-display text-xl font-semibold" style={{ color: '#032d60' }}>
                Fill out the form to continue.
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="cf-fn" className="text-xs font-medium text-[#181818]">
                    First name
                  </label>
                  <input id="cf-fn" name="firstName" className="mt-1 block h-11 w-full rounded border border-[#747474] px-3 text-sm" />
                  {errors.firstName ? <p className="mt-1 text-xs text-[#ba0517]">{errors.firstName}</p> : null}
                </div>
                <div>
                  <label htmlFor="cf-ln" className="text-xs font-medium text-[#181818]">
                    Last name
                  </label>
                  <input id="cf-ln" name="lastName" className="mt-1 block h-11 w-full rounded border border-[#747474] px-3 text-sm" />
                  {errors.lastName ? <p className="mt-1 text-xs text-[#ba0517]">{errors.lastName}</p> : null}
                </div>
                <div>
                  <label htmlFor="cf-jt" className="text-xs font-medium text-[#181818]">
                    Job title
                  </label>
                  <input id="cf-jt" name="jobTitle" className="mt-1 block h-11 w-full rounded border border-[#747474] px-3 text-sm" />
                  {errors.jobTitle ? <p className="mt-1 text-xs text-[#ba0517]">{errors.jobTitle}</p> : null}
                </div>
                <div>
                  <label htmlFor="cf-co" className="text-xs font-medium text-[#181818]">
                    Company
                  </label>
                  <input id="cf-co" name="company" className="mt-1 block h-11 w-full rounded border border-[#747474] px-3 text-sm" />
                  {errors.company ? <p className="mt-1 text-xs text-[#ba0517]">{errors.company}</p> : null}
                </div>
                <div>
                  <label htmlFor="cf-size" className="text-xs font-medium text-[#181818]">
                    Company size
                  </label>
                  <select id="cf-size" name="employees" defaultValue="1-20 employees" className="mt-1 block h-11 w-full rounded border border-[#747474] bg-white px-3 text-sm">
                    {contactForm.defaultCompanySizes.map((size) => (
                      <option key={size} value={size}>{size}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="cf-country" className="text-xs font-medium text-[#181818]">
                    Country/region
                  </label>
                  <select
                    id="cf-country"
                    name="country"
                    value={country}
                    onChange={(event) => {
                      const next = event.target.value;
                      setCountry(next);
                      setPhoneCode(getPhoneCodeForCountry(next));
                    }}
                    className="mt-1 block h-11 w-full rounded border border-[#747474] bg-white px-3 text-sm"
                  >
                    {contactCountries.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="cf-email" className="text-xs font-medium text-[#181818]">
                    Email
                  </label>
                  <input id="cf-email" name="email" type="email" className="mt-1 block h-11 w-full rounded border border-[#747474] px-3 text-sm" />
                  {errors.email ? <p className="mt-1 text-xs text-[#ba0517]">{errors.email}</p> : null}
                </div>
                <div>
                  <label htmlFor="cf-phone" className="text-xs font-medium text-[#181818]">
                    Phone
                  </label>
                  <div className="mt-1 flex gap-1.5">
                    <select
                      name="phoneCode"
                      value={phoneCode}
                      onChange={(event) => setPhoneCode(event.target.value)}
                      className="h-11 w-32 shrink-0 rounded border border-[#747474] bg-white px-1.5 text-xs"
                    >
                      {phoneCodes.map((entry) => (
                        <option key={`${entry.iso}-${entry.country}`} value={entry.label}>
                          {entry.fullLabel}
                        </option>
                      ))}
                    </select>
                    <input id="cf-phone" name="phone" type="tel" className="h-11 min-w-0 flex-1 rounded border border-[#747474] px-3 text-sm" />
                  </div>
                  {errors.phone ? <p className="mt-1 text-xs text-[#ba0517]">{errors.phone}</p> : null}
                </div>
              </div>

              {apiError ? (
                <p role="alert" className="mt-4 rounded-lg bg-[#fef1f2] px-3 py-2 text-xs font-medium text-[#ba0517]">
                  {apiError}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 w-full rounded-full bg-[#066afe] py-3.5 font-display text-base font-semibold text-white transition-colors hover:bg-[#0155cc] disabled:opacity-65"
              >
                {submitting ? 'Submitting...' : 'Submit'}
              </button>
            </form>
          )}
        </div>
      </div>

      <AskPiper />
    </div>
  );
}
