import { Link } from 'react-router-dom';

const CPRA_ICON =
  'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/11/icon-cpra.svg';

const legalLinks = [
  { label: 'Legal', href: '/company/legal', internal: true },
  { label: 'Terms of Service', href: '/company/terms', internal: true },
  { label: 'Privacy Information', href: '/company/privacy', internal: true },
  {
    label: 'Responsible Disclosure',
    href: 'https://www.salesforce.com/company/disclosure/',
    internal: false,
  },
  { label: 'Trust', href: 'https://trust.salesforce.com/en/', internal: false },
  { label: 'Contact', href: '/contact', internal: true },
  {
    label: 'Cookie Preferences',
    href: 'https://www.salesforce.com/company/legal/privacy/',
    internal: false,
  },
];

export default function AuthLegalFooter({ theme = 'light', includeAddress = true }) {
  const isDark = theme === 'dark';

  return (
    <footer
      className={
        isDark
          ? 'bg-[#032e61] text-white'
          : 'border-t border-[#e5e5e5] bg-white text-[#181818]'
      }
    >
      <div className="mx-auto flex max-w-[1280px] flex-col gap-5 px-6 py-6 md:flex-row md:items-start md:gap-8">
        <div className="shrink-0">
          <div
            className={[
              'inline-flex items-center gap-2 rounded border px-3 py-1.5 text-sm font-medium',
              isDark
                ? 'border-white/40 text-white'
                : 'border-[#c9c9c9] bg-white text-[#032d60]',
            ].join(' ')}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" />
              <path
                d="M3.5 12h17M12 3.5c2.2 2.4 3.3 5.2 3.3 8.5s-1.1 6.1-3.3 8.5c-2.2-2.4-3.3-5.2-3.3-8.5s1.1-6.1 3.3-8.5Z"
                stroke="currentColor"
                strokeWidth="1.6"
              />
            </svg>
            <span>Worldwide</span>
          </div>
        </div>

        <div className="min-w-0 flex-1 space-y-2.5 text-xs leading-5">
          <nav aria-label="Legal" className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            {legalLinks.map((item) =>
              item.internal ? (
                <Link
                  key={item.label}
                  to={item.href}
                  className={
                    isDark
                      ? 'text-[#90d0fe] underline underline-offset-2 hover:text-white'
                      : 'text-[#014486] underline underline-offset-2 hover:text-[#032d60]'
                  }
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className={
                    isDark
                      ? 'text-[#90d0fe] underline underline-offset-2 hover:text-white'
                      : 'text-[#014486] underline underline-offset-2 hover:text-[#032d60]'
                  }
                >
                  {item.label}
                </a>
              ),
            )}
            <a
              href="https://www.salesforce.com/form/other/privacy-request/"
              target="_blank"
              rel="noreferrer"
              className={
                isDark
                  ? 'inline-flex items-center gap-1.5 text-[#90d0fe] underline underline-offset-2 hover:text-white'
                  : 'inline-flex items-center gap-1.5 text-[#014486] underline underline-offset-2 hover:text-[#032d60]'
              }
            >
              <img src={CPRA_ICON} alt="" className="h-3.5 w-auto" />
              <span>Your Privacy Choices</span>
            </a>
          </nav>

          <p className={isDark ? 'text-white/85' : 'text-[#444444]'}>
            © Copyright 2026 Salesforce, Inc. All rights reserved. Various trademarks held by
            their respective owners.
            {includeAddress
              ? ' Salesforce, Inc. Salesforce Tower, 415 Mission Street, 3rd Floor, San Francisco, CA 94105, United States'
              : ''}
          </p>
        </div>
      </div>
    </footer>
  );
}
