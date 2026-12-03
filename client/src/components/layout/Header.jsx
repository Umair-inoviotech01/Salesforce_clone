import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { headerUtility, primaryNav } from '../../data/navigation.js';
import Button from '../ui/Button.jsx';
import DesktopNav from './DesktopNav.jsx';
import Logo from './Logo.jsx';
import MegaMenuPanel from './MegaMenuPanel.jsx';
import MobileNav from './MobileNav.jsx';
import ProductsMenu from './ProductsMenu.jsx';

function Header() {
  const [openMenuId, setOpenMenuId] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef(null);

  const openItem = primaryNav.find((item) => item.id === openMenuId) ?? null;

  function closeMenus() {
    setOpenMenuId(null);
  }

  function closeMobile() {
    setMobileOpen(false);
  }

  function openMenu(id) {
    setMobileOpen(false);
    setOpenMenuId(id);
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
      className="site-header relative"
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
            {headerUtility.contact.label}
          </Link>
          <Link
            to={headerUtility.region.href}
            className="nav-link hidden items-center justify-center p-2 no-underline lg:inline-flex"
            aria-label={headerUtility.region.label}
            onClick={closeMenus}
          >
            <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="8.25" stroke="currentColor" strokeWidth="1.6" />
              <path
                d="M3.75 12h16.5M12 3.75c2.2 2.4 3.3 5.2 3.3 8.25s-1.1 5.85-3.3 8.25c-2.2-2.4-3.3-5.2-3.3-8.25s1.1-5.85 3.3-8.25Z"
                stroke="currentColor"
                strokeWidth="1.6"
              />
            </svg>
          </Link>
          <a
            href={headerUtility.login.href}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link inline-flex items-center gap-1.5 no-underline"
            onClick={closeMenus}
          >
            <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="8" r="3.25" stroke="currentColor" strokeWidth="1.6" />
              <path
                d="M5 19.25a7 7 0 0 1 14 0"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="1.6"
              />
            </svg>
            <span className="hidden md:inline">{headerUtility.login.label}</span>
          </a>
          <Button
            as={Link}
            to={headerUtility.cta.href}
            variant="secondary"
            size="sm"
            className="!rounded-full !px-4 !py-2 text-sm"
            onClick={closeMenus}
          >
            {headerUtility.cta.label}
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
