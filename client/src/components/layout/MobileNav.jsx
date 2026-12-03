import { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../ui/Button.jsx';
import { headerUtility } from '../../data/navigation.js';

function MobileLink({ item, onNavigate }) {
  if (item.external) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sf-navy block py-2 text-base no-underline"
        onClick={onNavigate}
      >
        {item.label}
      </a>
    );
  }

  return (
    <Link
      to={item.href}
      className="text-sf-navy block py-2 text-base no-underline"
      onClick={onNavigate}
    >
      {item.label}
    </Link>
  );
}

function MobileGroup({ item, onNavigate }) {
  const [open, setOpen] = useState(false);
  const panelId = `mobile-panel-${item.id}`;

  const groups =
    item.type === 'flyout' || item.type === 'products'
      ? item.items.map((entry) =>
          entry.links
            ? {
                heading: entry.label,
                links: [
                  { label: entry.cta, href: entry.href, external: entry.external },
                  ...entry.links,
                ],
              }
            : { heading: null, links: [entry] },
        )
      : item.type === 'mega'
        ? item.columns.map((column) => ({
            heading: column.title,
            links: column.links,
          }))
        : [{ heading: null, links: item.links }];

  return (
    <div className="border-sf-border border-b">
      <button
        type="button"
        className="font-display text-sf-navy flex w-full items-center justify-between py-3 text-left text-base font-medium"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        {item.label}
        <span aria-hidden="true" className="text-sf-text-secondary">
          {open ? '−' : '+'}
        </span>
      </button>
      {open ? (
        <div id={panelId} className="pb-3">
          {groups.map((group) => (
            <div key={group.heading ?? 'links'} className="mb-3">
              {group.heading ? (
                <p className="text-muted mb-1 text-xs font-semibold tracking-wide uppercase">
                  {group.heading}
                </p>
              ) : null}
              <ul className="m-0 list-none p-0">
                {group.links.map((link) => (
                  <li key={`${item.id}-${group.heading}-${link.label}`}>
                    <MobileLink item={link} onNavigate={onNavigate} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function MobileNav({ open, items, onClose }) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-40 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
    >
      <button
        type="button"
        className="absolute inset-0 bg-black/40"
        aria-label="Close menu overlay"
        onClick={onClose}
      />
      <div className="absolute inset-y-0 left-0 flex w-[min(100%,24rem)] flex-col bg-white shadow-xl">
        <div className="border-sf-border flex items-center justify-between border-b px-4 py-3">
          <p className="font-display text-sf-navy m-0 text-lg font-semibold">Menu</p>
          <button
            type="button"
            className="text-sf-navy rounded-md px-2 py-1 text-xl"
            aria-label="Close menu"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-2">
          {items.map((item) => (
            <MobileGroup key={item.id} item={item} onNavigate={onClose} />
          ))}

          <div className="mt-4 space-y-2 pb-6">
            <Link
              to={headerUtility.contact.href}
              className="text-sf-navy block py-2 no-underline"
              onClick={onClose}
            >
              {headerUtility.contact.label}
            </Link>
            <Link
              to={headerUtility.region.href}
              className="text-sf-navy block py-2 no-underline"
              onClick={onClose}
            >
              {headerUtility.region.label}
            </Link>
            <a
              href={headerUtility.login.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sf-navy block py-2 no-underline"
              onClick={onClose}
            >
              {headerUtility.login.label} (external)
            </a>
            <Button
              as={Link}
              to={headerUtility.cta.href}
              variant="secondary"
              size="sm"
              className="mt-2 w-full"
              onClick={onClose}
            >
              {headerUtility.cta.label}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MobileNav;
