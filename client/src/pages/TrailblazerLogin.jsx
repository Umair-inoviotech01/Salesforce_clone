import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import GoogleSignInButton from '../components/auth/GoogleSignInButton.jsx';
import AuthLegalFooter from '../components/layout/AuthLegalFooter.jsx';
import { api } from '../lib/api.js';

const LOGO_SRC =
  'https://a.sfdcstatic.com/digital/@sfdc-www-emu/idx-assets/v1-stable/images/salesforce_logo.svg';
const ICON_BASE = 'https://a.sfdcstatic.com/digital/@sfdc-www-emu/idx-assets/v1-stable/icons';
const CLOUD_ICON =
  'https://a.sfdcstatic.com/digital/@sfdc-www-emu/idx-assets/v1-stable/images/cloud.svg';

const primaryAccounts = [
  { id: 'google', label: 'Google', icon: `${ICON_BASE}/google.svg`, type: 'google' },
  { id: 'salesforce', label: 'Salesforce', icon: CLOUD_ICON, route: '/login' },
  { id: 'mulesoft', label: 'MuleSoft', icon: `${ICON_BASE}/mulesoft.svg` },
  { id: 'spiff', label: 'Spiff', icon: `${ICON_BASE}/spiff.svg` },
];

const moreAccounts = [
  { id: 'own', label: 'Own', icon: `${ICON_BASE}/own.svg` },
  { id: 'tableau', label: 'Tableau', icon: `${ICON_BASE}/tableau.svg` },
  {
    id: 'marketing-cloud',
    label: 'Marketing Cloud',
    icon: CLOUD_ICON,
    route: '/login/marketing-cloud',
  },
  { id: 'slack', label: 'Slack', icon: `${ICON_BASE}/slack.svg` },
  { id: 'linkedin', label: 'LinkedIn', icon: `${ICON_BASE}/linkedin.svg` },
  { id: 'apple', label: 'Apple', icon: `${ICON_BASE}/apple.svg` },
];

function AccountButton({ account, onChoose }) {
  return (
    <button
      type="button"
      onClick={() => onChoose(account)}
      className="flex h-10 items-center justify-center gap-2 rounded border border-[#c9c9c9] bg-white px-3 text-sm font-medium text-[#181818] transition-colors hover:border-[#0176d3]/40 hover:bg-[#eaf5fe]"
    >
      <img src={account.icon} alt="" className="h-[18px] w-[18px] shrink-0 object-contain" />
      <span className="truncate">{account.label}</span>
    </button>
  );
}

export default function TrailblazerLogin() {
  const navigate = useNavigate();
  const emailInputRef = useRef(null);
  const [moreOpen, setMoreOpen] = useState(false);
  const [selectedProvider, setSelectedProvider] = useState('Email');
  const [info, setInfo] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  function handleProviderChoice(account) {
    setError('');
    if (account.route) {
      navigate(account.route);
      return;
    }
    setSelectedProvider(account.label);
    setInfo(
      `Enter your ${account.label} business email below to receive a single-use verification code.`,
    );
    emailInputRef.current?.focus();
  }

  async function handleEmail(event) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get('email') ?? '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Enter valid email address.');
      return;
    }
    setSubmitting(true);
    setError('');
    setInfo('');
    try {
      const res = await api.post('/api/auth/request-code', {
        email,
        method: 'Trailblazer',
        provider: selectedProvider,
      });
      navigate('/verify-email', {
        state: {
          email: res.data.email,
          devCode: res.data.devCode || '',
        },
      });
    } catch (err) {
      setError(err?.message || 'Unable to send verification code right now.');
    } finally {
      setSubmitting(false);
    }
  }

  const accounts = moreOpen ? [...primaryAccounts, ...moreAccounts] : primaryAccounts;

  return (
    <div className="flex min-h-screen flex-col bg-[#eef6fe]">
      <main className="flex flex-1 items-center justify-center px-4 py-12 sm:py-16">
        <div className="w-full max-w-[29rem] rounded-2xl bg-white px-6 py-9 shadow-[0_10px_34px_rgba(3,45,96,0.09)] sm:px-10 sm:py-10">
          <Link to="/" className="mx-auto block w-fit" aria-label="Back to Salesforce home">
            <img src={LOGO_SRC} alt="Salesforce" className="mx-auto h-14 w-auto" />
          </Link>

          <h1
            className="mt-5 text-center font-display text-[26px] leading-[1.2] font-semibold tracking-[-0.015em]"
            style={{ color: '#032d60' }}
          >
            Hello, Trailblazer! Log in to your account.
          </h1>
          <p className="mt-3 text-center text-[15px] text-[#181818]">
            Log in using an existing account.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3">
            {accounts.map((account) =>
              account.type === 'google' ? (
                <GoogleSignInButton
                  key={account.id}
                  label="Google"
                  method="Trailblazer"
                  redirectTo="/account"
                  compact
                  className="flex h-10 w-full items-center justify-center gap-2 rounded border border-[#c9c9c9] bg-white px-3 text-sm font-medium text-[#181818] transition-colors hover:border-[#0176d3]/40 hover:bg-[#eaf5fe] disabled:opacity-65"
                  onError={(msg) => setError(msg)}
                />
              ) : (
                <AccountButton
                  key={account.id}
                  account={account}
                  onChoose={handleProviderChoice}
                />
              ),
            )}
          </div>

          {!moreOpen ? (
            <button
              type="button"
              className="mt-4 w-full text-center text-sm font-medium text-[#0176d3] underline underline-offset-2 hover:text-[#032d60]"
              onClick={() => setMoreOpen(true)}
            >
              View more options
            </button>
          ) : null}

          <div className="my-5 flex items-center gap-3 text-xs text-[#706e6b]">
            <span className="h-px flex-1 bg-[#e5e5e5]" />
            <span>Or</span>
            <span className="h-px flex-1 bg-[#e5e5e5]" />
          </div>

          <form noValidate onSubmit={handleEmail}>
            <label htmlFor="business-email" className="block text-sm font-medium text-[#181818]">
              Business email
            </label>
            <input
              ref={emailInputRef}
              id="business-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="name@business-email.com"
              onChange={() => {
                if (error) setError('');
              }}
              aria-invalid={error ? 'true' : undefined}
              className={[
                'mt-2 block h-11 w-full rounded border bg-white px-3 text-[15px] text-[#181818] outline-none transition-colors placeholder:text-[#706e6b]',
                error
                  ? 'border-[#ba0517] focus-visible:border-[#ba0517] focus-visible:ring-2 focus-visible:ring-[#ba0517]/25'
                  : 'border-[#747474] hover:border-[#032d60] focus-visible:border-[#0176d3] focus-visible:ring-2 focus-visible:ring-[#0176d3]/30',
              ].join(' ')}
            />

            {info ? (
              <p role="status" className="mt-2 text-xs leading-5 text-[#032d60]">
                {info}
              </p>
            ) : null}

            {error ? (
              <p role="alert" className="mt-1.5 text-xs font-medium text-[#ba0517]">
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={submitting}
              className="mt-5 w-full rounded-full bg-[#066afe] py-3 font-display text-[15px] font-semibold text-white transition-colors hover:bg-[#0155cc] disabled:cursor-not-allowed disabled:opacity-65"
            >
              {submitting ? 'Sending code...' : 'Next'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm leading-6 text-[#181818]">
            Explore{' '}
            <a
              href="/products"
              className="font-medium text-[#0176d3] underline underline-offset-2 hover:text-[#032d60]"
              target="_blank"
              rel="noreferrer"
            >
              Trailblazer account benefits
            </a>
            .
            <br />
            Don&apos;t have an account?{' '}
            <Link
              to="/signup"
              className="font-medium text-[#0176d3] underline underline-offset-2 hover:text-[#032d60]"
            >
              Sign up for free
            </Link>
            .
          </p>

          <p className="mt-4 text-center text-xs">
            <Link to="/login" className="text-[#0176d3] hover:underline">
              Salesforce login
            </Link>
            <span className="mx-2 text-[#706e6b]">·</span>
            <Link to="/login/marketing-cloud" className="text-[#0176d3] hover:underline">
              Marketing Cloud login
            </Link>
          </p>
        </div>
      </main>

      <AuthLegalFooter theme="light" includeAddress />
    </div>
  );
}
