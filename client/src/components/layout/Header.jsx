import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { languageMenu, loginMenu } from '../../data/headerMenus.js';
import { headerUtility, primaryNav } from '../../data/navigation.js';
import { clearSession, saveSession, useSession } from '../../lib/session.js';
import { api } from '../../lib/api.js';
import { useTranslation } from '../../lib/i18n.js';
import Button from '../ui/Button.jsx';
import DesktopNav from './DesktopNav.jsx';
import Logo from './Logo.jsx';
import MegaMenuPanel from './MegaMenuPanel.jsx';
import MobileNav from './MobileNav.jsx';
import ProductsMenu from './ProductsMenu.jsx';

function Chevron() {
  return (
    <svg viewBox="0 0 16 16" className="h-3 w-3" aria-hidden="true">
      <path d="M4 6.2 8 10l4-3.8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Header() {
  const [openMenuId, setOpenMenuId] = useState(null);
  const [utilityMenu, setUtilityMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef(null);
  const session = useSession();
  const { t, locale, setLocale } = useTranslation();

  const hasSession = Boolean(session);
  const sessionToken = session?.token || '';

  useEffect(() => {
    if (!hasSession) return undefined;
    if (!sessionToken) {
      clearSession();
      return undefined;
    }
    let active = true;
    api
      .get('/api/auth/me')
      .then((res) => {
        if (active && res?.data?.user) {
          saveSession({ ...res.data.user, token: sessionToken }, true);
        }
      })
      .catch((err) => {
        if (active && err?.status === 401) {
          clearSession();
        }
      });
    return () => {
      active = false;
    };
  }, [hasSession, sessionToken]);

  const openItem = primaryNav.find((item) => item.id === openMenuId) ?? null;

  function closeMenus() {
    setOpenMenuId(null);
    setUtilityMenu(null);
  }

  function closeMobile() {
    setMobileOpen(false);
  }

  function openMenu(id) {
    setMobileOpen(false);
    setUtilityMenu(null);
    setOpenMenuId(id);
  }

  function openUtility(id) {
    setOpenMenuId(null);
    setUtilityMenu(id);
  }

  useEffect(() => {
    function onPointerDown(event) {
      if (!headerRef.current?.contains(event.target)) {
        closeMenus();
      }
    }

    function onKeyDown(event) {
      if (event.key === 'Escape') {
        closeMenus();
        closeMobile();
      }
    }

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileOpen]);

  return (
    <header
      ref={headerRef}
      className="site-header sticky top-0"
      onMouseLeave={closeMenus}
    >
      <div className="container-page flex h-14 items-center justify-between gap-3 lg:h-16">
        <div className="flex min-w-0 items-center gap-3 lg:gap-6">
          <button
            type="button"
            className="text-sf-navy inline-flex items-center justify-center rounded-md p-2 lg:hidden"
            aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => {
              closeMenus();
              setMobileOpen((value) => !value);
            }}
          >
            <span className="text-xl" aria-hidden="true">
              {mobileOpen ? '✕' : '☰'}
            </span>
          </button>

          <Logo onNavigate={closeMenus} />

          <DesktopNav
            items={primaryNav}
            openMenuId={openMenuId}
            onOpen={openMenu}
          />
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            to={headerUtility.contact.href}
            className="nav-link hidden no-underline xl:inline"
            onClick={closeMenus}
          >
            {t.nav.contactUs}
          </Link>
          <div
            className="relative hidden lg:block"
            onMouseEnter={() => openUtility('locale')}
          >
            <button
              type="button"
              className="nav-link inline-flex items-center gap-1 p-2"
              aria-label={headerUtility.region.label}
              aria-expanded={utilityMenu === 'locale'}
              aria-haspopup="true"
              onClick={() => openUtility('locale')}
            >
              <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="8.25" stroke="currentColor" strokeWidth="1.6" />
                <path
                  d="M3.75 12h16.5M12 3.75c2.2 2.4 3.3 5.2 3.3 8.25s-1.1 5.85-3.3 8.25c-2.2-2.4-3.3-5.2-3.3-8.25s1.1-5.85 3.3-8.25Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
              </svg>
              <Chevron />
            </button>
            {utilityMenu === 'locale' ? (
              <div data-no-translate className="absolute top-full right-0 z-50 w-[min(46rem,calc(100vw-2rem))] pt-2">
              <div className="rounded-xl border border-[#e5e5e5] bg-white p-4 shadow-xl">
                <div className="grid gap-4 sm:grid-cols-3">
                  {languageMenu.map((group) => (
                    <div key={group.id}>
                      <p className="mb-2 text-xs font-semibold tracking-wide text-[#706e6b] uppercase">{group.label}</p>
                      <ul className="m-0 list-none p-0">
                        {group.items.map((item) => {
                          const selected = item.id === locale;
                          return (
                            <li key={item.id}>
                              <button
                                type="button"
                                className="flex w-full items-center justify-between gap-2 rounded px-2 py-1.5 text-left text-sm hover:bg-[#f3f6f9]"
                                aria-current={selected ? 'true' : undefined}
                                onClick={() => {
                                  setLocale(item.id);
                                  setUtilityMenu(null);
                                }}
                              >
                                <span style={{ color: '#032d60' }}>
                                  {item.label}
                                  <span className="text-[#706e6b]"> · {item.language}</span>
                                </span>
                                {selected ? <span aria-hidden="true">✓</span> : null}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
              </div>
            ) : null}
          </div>
          <div
            className="relative"
            onMouseEnter={() => openUtility('login')}
          >
            <button
              type="button"
              className="nav-link inline-flex items-center gap-1.5"
              aria-expanded={utilityMenu === 'login'}
              aria-haspopup="true"
              onClick={() => openUtility('login')}
            >
              {session?.avatar ? (
                <img
                  src={session.avatar}
                  alt=""
                  className="h-6 w-6 rounded-full object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="8" r="3.25" stroke="currentColor" strokeWidth="1.6" />
                  <path
                    d="M5 19.25a7 7 0 0 1 14 0"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="1.6"
                  />
                </svg>
              )}
              <span className="hidden max-w-36 truncate md:inline">
                {session?.firstName || session?.email || t.nav.login}
              </span>
              <Chevron />
            </button>
            {utilityMenu === 'login' ? (
              <div className="absolute top-full right-0 z-50 w-64 pt-2">
              <div className="rounded-xl border border-[#e5e5e5] bg-white p-2 shadow-xl">
                {session ? (
                  <div className="px-3 py-2">
                    <p className="text-xs text-[#706e6b]">Signed in with {session.method}</p>
                    <p className="truncate text-sm font-semibold" style={{ color: '#032d60' }}>{session.email}</p>
                    <Link
                      to="/account"
                      onClick={closeMenus}
                      className="mt-3 block w-full rounded-full bg-[#066afe] px-3 py-2 text-center text-sm font-semibold text-white no-underline hover:bg-[#0155cc]"
                      style={{ color: '#ffffff' }}
                    >
                      {t.nav.myAccount}
                    </Link>
                    <button
                      type="button"
                      className="mt-2 w-full rounded-full border border-[#032d60] px-3 py-2 text-sm font-semibold hover:bg-[#f3f6f9]"
                      style={{ color: '#032d60' }}
                      onClick={() => {
                        api.post('/api/auth/logout').catch(() => {});
                        clearSession();
                        setUtilityMenu(null);
                      }}
                    >
                      {t.nav.signOut}
                    </button>
                  </div>
                ) : (
                  <ul className="m-0 list-none p-0">
                    {loginMenu.map((item) => (
                      <li key={item.href}>
                        <Link
                          to={item.href}
                          className="block rounded px-3 py-2 text-sm no-underline hover:bg-[#f3f6f9]"
                          style={{ color: '#032d60' }}
                          onClick={closeMenus}
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              </div>
            ) : null}
          </div>
          <Button
            as={Link}
            to={headerUtility.cta.href}
            variant="secondary"
            size="sm"
            className="!rounded-full !px-4 !py-2 text-sm"
            onClick={closeMenus}
          >
            {t.nav.getStarted}
          </Button>
        </div>
      </div>

      {openItem?.type === 'flyout' ? (
        <div id={`menu-panel-${openItem.id}`} className="hidden lg:block">
          <ProductsMenu item={openItem} onNavigate={closeMenus} />
        </div>
      ) : openItem ? (
        <div id={`menu-panel-${openItem.id}`}>
          <MegaMenuPanel item={openItem} onNavigate={closeMenus} />
        </div>
      ) : null}

      <div id="mobile-navigation">
        <MobileNav open={mobileOpen} items={primaryNav} onClose={closeMobile} />
      </div>
    </header>
  );
}

export default Header;
