import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { headerUtility, primaryNav } from '../../data/navigation.js';
import Button from '../ui/Button.jsx';
import DesktopNav from './DesktopNav.jsx';
import Logo from './Logo.jsx';
import MegaMenuPanel from './MegaMenuPanel.jsx';
import MobileNav from './MobileNav.jsx';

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

  function toggleMenu(id) {
    setMobileOpen(false);
    setOpenMenuId((current) => (current === id ? null : id));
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
    <header ref={headerRef} className="site-header relative">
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
            onToggle={toggleMenu}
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
            className="nav-link hidden no-underline xl:inline"
            onClick={closeMenus}
          >
            {headerUtility.region.label}
          </Link>
          <a
            href={headerUtility.login.href}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link hidden no-underline md:inline"
            onClick={closeMenus}
          >
            {headerUtility.login.label}
          </a>
          <Button
            as={Link}
            to={headerUtility.cta.href}
            variant="green"
            size="sm"
            className="!px-4 !py-2 text-sm"
            onClick={closeMenus}
          >
            {headerUtility.cta.label}
          </Button>
        </div>
      </div>

      {openItem ? (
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
