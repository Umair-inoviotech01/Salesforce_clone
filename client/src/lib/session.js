import { useEffect, useState } from 'react';

const SESSION_KEY = 'sf-clone-session';
const LOCALE_KEY = 'sf-clone-locale';

export function readSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY);
    const session = raw ? JSON.parse(raw) : null;
    if (!session || typeof session.email !== 'string' || !session.email) return null;
    return session;
  } catch {
    return null;
  }
}

export function saveSession(session, remember = true) {
  const payload = JSON.stringify(session);
  if (remember) {
    localStorage.setItem(SESSION_KEY, payload);
    sessionStorage.removeItem(SESSION_KEY);
  } else {
    sessionStorage.setItem(SESSION_KEY, payload);
    localStorage.removeItem(SESSION_KEY);
  }
  window.dispatchEvent(new Event('sf-session'));
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
  sessionStorage.removeItem(SESSION_KEY);
  window.dispatchEvent(new Event('sf-session'));
}

export function readLocale() {
  return localStorage.getItem(LOCALE_KEY) || 'en-in';
}

export function saveLocale(id) {
  localStorage.setItem(LOCALE_KEY, id);
  window.dispatchEvent(new Event('sf-locale'));

  const session = readSession();
  if (session?.token) {
    fetch('/api/auth/locale', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.token}`,
      },
      body: JSON.stringify({ locale: id }),
    }).catch(() => {});
  }
}

export function useSession() {
  const [session, setSession] = useState(() => readSession());

  useEffect(() => {
    const sync = () => setSession(readSession());
    window.addEventListener('sf-session', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('sf-session', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  return session;
}

export function useLocale() {
  const [locale, setLocale] = useState(() => readLocale());

  useEffect(() => {
    const sync = () => setLocale(readLocale());
    window.addEventListener('sf-locale', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('sf-locale', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  return [locale, saveLocale];
}
