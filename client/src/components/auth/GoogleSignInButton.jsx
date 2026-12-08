import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../lib/api.js';
import { saveSession } from '../../lib/session.js';

const GOOGLE_ICON =
  'https://a.sfdcstatic.com/digital/@sfdc-www-emu/idx-assets/v1-stable/icons/google.svg';

let gsiLoadPromise = null;

function loadGoogleIdentityScript() {
  if (typeof window === 'undefined') return Promise.reject(new Error('No window'));
  if (window.google?.accounts?.oauth2 || window.google?.accounts?.id) {
    return Promise.resolve(window.google);
  }
  if (!gsiLoadPromise) {
    gsiLoadPromise = new Promise((resolve, reject) => {
      const existing = document.querySelector('script[data-google-gsi="true"]');
      if (existing) {
        existing.addEventListener('load', () => resolve(window.google));
        existing.addEventListener('error', reject);
        return;
      }
      const script = document.createElement('script');
      script.src = 'https://accounts.google.com/gsi/client';
      script.async = true;
      script.defer = true;
      script.dataset.googleGsi = 'true';
      script.onload = () => resolve(window.google);
      script.onerror = () => reject(new Error('Failed to load Google Sign-In script.'));
      document.head.appendChild(script);
    });
  }
  return gsiLoadPromise;
}

export default function GoogleSignInButton({
  label = 'Continue with Google',
  method = 'Trailblazer',
  redirectTo = '/account',
  compact = false,
  className = '',
  onError,
}) {
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [localError, setLocalError] = useState('');
  const tokenClientRef = useRef(null);
  const clientId = (import.meta.env.VITE_GOOGLE_CLIENT_ID || '').trim();

  useEffect(() => {
    if (!clientId) return undefined;
    let active = true;

    loadGoogleIdentityScript()
      .then((google) => {
        if (!active || !google?.accounts?.oauth2) return;
        tokenClientRef.current = google.accounts.oauth2.initTokenClient({
          client_id: clientId,
          scope: 'openid email profile',
          callback: async (tokenResponse) => {
            if (!tokenResponse?.access_token) {
              setBusy(false);
              return;
            }
            try {
              const res = await api.post('/api/auth/google', {
                accessToken: tokenResponse.access_token,
                method,
              });
              const { token, user } = res.data;
              saveSession({ ...user, token, method, provider: 'Google' }, true);
              navigate(redirectTo);
            } catch (err) {
              const msg = err?.message || 'Google sign-in failed. Please try again.';
              setLocalError(msg);
              onError?.(msg);
            } finally {
              setBusy(false);
            }
          },
          error_callback: () => {
            setBusy(false);
          },
        });
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [clientId, method, navigate, redirectTo, onError]);

  async function handleClick() {
    setLocalError('');
    if (!clientId) {
      const msg =
        'Google Sign-In is ready — add VITE_GOOGLE_CLIENT_ID in client/.env and GOOGLE_CLIENT_ID in server/.env to connect your real Google OAuth app, or continue with your real email below.';
      setLocalError(msg);
      onError?.(msg);
      return;
    }

    setBusy(true);
    try {
      const google = await loadGoogleIdentityScript();
      if (!tokenClientRef.current && google?.accounts?.oauth2) {
        tokenClientRef.current = google.accounts.oauth2.initTokenClient({
          client_id: clientId,
          scope: 'openid email profile',
          callback: async (tokenResponse) => {
            if (!tokenResponse?.access_token) {
              setBusy(false);
              return;
            }
            try {
              const res = await api.post('/api/auth/google', {
                accessToken: tokenResponse.access_token,
                method,
              });
              const { token, user } = res.data;
              saveSession({ ...user, token, method, provider: 'Google' }, true);
              navigate(redirectTo);
            } catch (err) {
              const msg = err?.message || 'Google sign-in failed. Please try again.';
              setLocalError(msg);
              onError?.(msg);
            } finally {
              setBusy(false);
            }
          },
          error_callback: () => {
            setBusy(false);
          },
        });
      }

      if (tokenClientRef.current) {
        tokenClientRef.current.requestAccessToken({ prompt: 'select_account' });
      } else {
        throw new Error('Google Sign-In client could not initialize.');
      }
    } catch (err) {
      const msg = err?.message || 'Unable to start Google Sign-In right now.';
      setLocalError(msg);
      onError?.(msg);
      setBusy(false);
    }
  }

  return (
    <div className={compact ? '' : 'w-full'}>
      <button
        type="button"
        disabled={busy}
        onClick={handleClick}
        className={
          className ||
          'flex h-11 w-full items-center justify-center gap-2.5 rounded border border-[#c9c9c9] bg-white px-3 text-[15px] font-medium text-[#181818] transition-colors hover:border-[#0176d3]/50 hover:bg-[#eaf5fe] disabled:cursor-not-allowed disabled:opacity-65'
        }
      >
        <img src={GOOGLE_ICON} alt="" className="h-[18px] w-[18px] shrink-0 object-contain" />
        <span className="truncate">{busy ? 'Connecting...' : label}</span>
      </button>
      {localError && !onError ? (
        <p role="alert" className="mt-2 text-center text-xs leading-5 text-[#ba0517]">
          {localError}
        </p>
      ) : null}
    </div>
  );
}
