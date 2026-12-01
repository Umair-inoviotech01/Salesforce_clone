import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { promoContent } from '../../data/navigation.js';

const STORAGE_KEY = 'sf-clone-promo-dismissed';

function PromoBar() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === promoContent.id) {
        setVisible(false);
      }
    } catch {
      // sessionStorage may be unavailable; keep banner visible
    }
  }, []);

  function dismiss() {
    setVisible(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, promoContent.id);
    } catch {
      // ignore storage failures
    }
  }

  if (!visible) return null;

  return (
    <div className="bg-sf-purple text-sf-white relative z-10">
      <div className="container-page flex flex-col items-start gap-2 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <p className="pr-8 text-sm leading-snug sm:pr-0">
          <span className="font-display mr-2 text-xs tracking-wider uppercase opacity-90">
            {promoContent.eyebrow}
          </span>
          {promoContent.text}{' '}
          <Link
            to={promoContent.ctaHref}
            className="font-display text-sf-white underline decoration-white/70 underline-offset-2 hover:decoration-white"
          >
            {promoContent.ctaLabel}
          </Link>
        </p>
        <button
          type="button"
          onClick={dismiss}
          className="font-display absolute top-2.5 right-3 rounded-full px-2 py-1 text-sm text-white/90 hover:bg-white/10 hover:text-white sm:static sm:shrink-0"
          aria-label="Dismiss promotional banner"
        >
          ✕
        </button>
      </div>
    </div>
  );
}

export default PromoBar;
