import { Link } from 'react-router-dom';

/** Official public Salesforce cloud wordmark (same CDN asset as footer). */
const LOGO_SRC =
  'https://a.sfdcstatic.com/shared/images/c360-nav/salesforce-with-type-logo.svg';

/**
 * Site logo — Phase 5 QA uses the public Salesforce CDN wordmark
 * for closer visual match to the live header/footer.
 * Educational clone — not affiliated with Salesforce, Inc.
 */
function Logo({ className = '', onNavigate }) {
  return (
    <Link
      to="/"
      className={`inline-flex items-center no-underline ${className}`}
      aria-label="Salesforce clone home"
      onClick={onNavigate}
    >
      <img
        src={LOGO_SRC}
        alt=""
        width={92}
        height={64}
        className="h-8 w-auto md:h-9"
        decoding="async"
      />
    </Link>
  );
}

export default Logo;
