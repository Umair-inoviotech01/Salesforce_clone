import { useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import AuthLegalFooter from '../components/layout/AuthLegalFooter.jsx';
import { api } from '../lib/api.js';
import { saveSession } from '../lib/session.js';

const LOGO_SRC =
  'https://a.sfdcstatic.com/digital/@sfdc-www-emu/idx-assets/v1-stable/images/salesforce_logo.svg';

export default function VerifyEmail() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const initialEmail =
    location.state?.email || searchParams.get('email') || '';
  const initialDevCode = location.state?.devCode || '';

  const [email, setEmail] = useState(initialEmail);
  const [digits, setDigits] = useState(['', '', '', '', '', '']);
  const [submitting, setSubmitting] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState('');
  const [status, setStatus] = useState(
    initialDevCode
      ? `Dev mode (SMTP not configured): your single-use code is ${initialDevCode}`
      : '',
  );
  const inputRefs = useRef([]);

  function handleDigitChange(index, rawValue) {
    const clean = rawValue.replace(/\D/g, '');
    if (!clean) {
      setDigits((prev) => {
        const next = [...prev];
        next[index] = '';
        return next;
      });
      return;
    }

    if (clean.length > 1) {
      const chars = clean.slice(0, 6).split('');
      setDigits((prev) => {
        const next = [...prev];
        chars.forEach((ch, offset) => {
          if (index + offset < 6) next[index + offset] = ch;
        });
        return next;
      });
      const focusIndex = Math.min(5, index + chars.length);
      inputRefs.current[focusIndex]?.focus();
      setError('');
      return;
    }

    setDigits((prev) => {
      const next = [...prev];
      next[index] = clean;
      return next;
    });
    setError('');
    if (index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  }

  function handleKeyDown(index, event) {
    if (event.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  }

  function handlePaste(event) {
    const pasted = event.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!pasted) return;
    event.preventDefault();
    const next = ['', '', '', '', '', ''];
    pasted.split('').forEach((ch, idx) => {
      next[idx] = ch;
    });
    setDigits(next);
    setError('');
    inputRefs.current[Math.min(5, pasted.length)]?.focus();
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const trimmedEmail = email.trim();
    const code = digits.join('');

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Enter valid email address.');
      return;
    }
    if (code.length !== 6) {
      setError('Enter all 6 digits of your single-use code.');
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      const res = await api.post('/api/auth/verify-email', {
        email: trimmedEmail,
        code,
      });
      const { token, user } = res.data;
      saveSession({ ...user, token }, true);
      navigate('/account');
    } catch (err) {
      setError(err?.message || 'Unable to verify code. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleResend() {
    const trimmedEmail = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Enter valid email address to resend your code.');
      return;
    }
    setResending(true);
    setError('');
    setStatus('');
    try {
      const res = await api.post('/api/auth/resend-verification', {
        email: trimmedEmail,
      });
      const devNote = res?.data?.devCode
        ? ` (Dev mode code: ${res.data.devCode})`
        : '';
      setStatus(`${res.message}${devNote}`);
      setDigits(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
    } catch (err) {
      setError(err?.message || 'Unable to resend verification email.');
    } finally {
      setResending(false);
    }
  }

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
            Check your inbox for your single-use code.
          </h1>

          <p className="mt-4 text-center text-[15px] leading-6 text-[#181818]">
            Let’s get you verified. We sent an email to{' '}
            <strong className="font-semibold text-[#032d60]">
              {email || 'your business email'}
            </strong>
          </p>

          <p className="mt-2 text-center text-xs font-medium text-[#5c6b73]">
            Never share your single-use code with anyone.
          </p>

          <form className="mt-6" noValidate onSubmit={handleSubmit}>
            {!initialEmail ? (
              <div className="mb-5">
                <label htmlFor="verify-email" className="block text-sm font-medium text-[#181818]">
                  Business email
                </label>
                <input
                  id="verify-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="name@business-email.com"
                  className="mt-1.5 block h-11 w-full rounded border border-[#747474] bg-white px-3 text-sm text-[#181818] outline-none focus-visible:border-[#0176d3] focus-visible:ring-2 focus-visible:ring-[#0176d3]/30"
                />
              </div>
            ) : null}

            <label className="block text-center text-sm font-semibold text-[#181818]">
              Single-use code
            </label>

            <div
              className="mt-3 flex items-center justify-center gap-4"
              onPaste={handlePaste}
            >
              <div className="flex gap-2">
                {[0, 1, 2].map((idx) => (
                  <input
                    key={idx}
                    ref={(el) => {
                      inputRefs.current[idx] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    aria-label={`Digit ${idx + 1} of 6`}
                    value={digits[idx]}
                    onChange={(event) => handleDigitChange(idx, event.target.value)}
                    onKeyDown={(event) => handleKeyDown(idx, event)}
                    className="h-12 w-11 rounded border border-[#747474] bg-white text-center font-display text-xl font-semibold text-[#032d60] outline-none transition-colors focus-visible:border-[#0176d3] focus-visible:ring-2 focus-visible:ring-[#0176d3]/30"
                  />
                ))}
              </div>

              <div className="flex gap-2">
                {[3, 4, 5].map((idx) => (
                  <input
                    key={idx}
                    ref={(el) => {
                      inputRefs.current[idx] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    aria-label={`Digit ${idx + 1} of 6`}
                    value={digits[idx]}
                    onChange={(event) => handleDigitChange(idx, event.target.value)}
                    onKeyDown={(event) => handleKeyDown(idx, event)}
                    className="h-12 w-11 rounded border border-[#747474] bg-white text-center font-display text-xl font-semibold text-[#032d60] outline-none transition-colors focus-visible:border-[#0176d3] focus-visible:ring-2 focus-visible:ring-[#0176d3]/30"
                  />
                ))}
              </div>
            </div>

            {error ? (
              <p role="alert" className="mt-4 text-center text-xs font-medium text-[#ba0517]">
                {error}
              </p>
            ) : null}

            {status ? (
              <p role="status" className="mt-4 rounded-lg bg-[#eef9f2] px-3 py-2 text-center text-xs font-medium text-[#1b5e32]">
                {status}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={submitting}
              className="mt-6 w-full rounded-full bg-[#066afe] py-3 font-display text-[15px] font-semibold text-white transition-colors hover:bg-[#0155cc] disabled:cursor-not-allowed disabled:opacity-65"
            >
              {submitting ? 'Verifying...' : 'Submit code'}
            </button>
          </form>

          <div className="mt-6 text-center text-sm leading-6 text-[#181818]">
            <p className="font-semibold text-[#032d60]">Didn’t get the email?</p>
            <p className="mt-1 text-xs text-[#444]">
              Check your spam folder. If you still can’t find it,{' '}
              <button
                type="button"
                disabled={resending}
                onClick={handleResend}
                className="cursor-pointer font-semibold text-[#0176d3] underline underline-offset-2 hover:text-[#032d60] disabled:opacity-60"
              >
                {resending ? 'sending...' : 'resend the email'}
              </button>
              .
            </p>
          </div>
        </div>
      </main>

      <AuthLegalFooter theme="light" includeAddress />
    </div>
  );
}
