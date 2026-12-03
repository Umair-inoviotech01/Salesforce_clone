import { useState } from 'react';
import { Link } from 'react-router-dom';

function RowChevron() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" className="shrink-0">
      <path
        d="M5 3l4 4-4 4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MenuAnchor({ item, className, style, onNavigate, children }) {
  if (item.external) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        style={style}
        onClick={onNavigate}
      >
        {children}
      </a>
    );
  }

  return (
    <Link to={item.href} className={className} style={style} onClick={onNavigate}>
      {children}
    </Link>
  );
}

function ProductsMenu({ item, onNavigate }) {
  const [activeId, setActiveId] = useState(null);
  const active = item.items.find((entry) => entry.id === activeId && entry.links) ?? null;

  return (
    <div className="absolute top-full left-0 z-50 w-full">
      <div className="container-page flex items-start">
        <div className="flex items-start overflow-hidden rounded-b-md bg-white shadow-[0_16px_40px_rgb(3_45_96/0.16)]">
          <div className="w-[17.75rem] max-h-[min(38rem,calc(100vh-4.5rem))] overflow-y-auto bg-white py-5">
            <h2
              className="m-0 px-6 pb-3 text-[1.75rem] leading-tight font-semibold"
              style={{ color: '#032d60' }}
            >
              {item.label}
            </h2>
            <ul className="m-0 list-none p-0" aria-label={item.label}>
              {item.items.map((entry) => {
                const selected = active?.id === entry.id;
                const rowClass =
                  'flex w-full cursor-pointer items-center justify-between gap-3 px-6 py-2.5 text-left text-[0.95rem] no-underline';
                const rowStyle = {
                  color: '#032d60',
                  backgroundColor: selected ? '#e7f3fe' : 'transparent',
                  fontWeight: selected ? 600 : 500,
                };

                if (!entry.links) {
                  return (
                    <li key={entry.id} onMouseEnter={() => setActiveId(null)}>
                      <MenuAnchor
                        item={entry}
                        className={rowClass}
                        style={rowStyle}
                        onNavigate={onNavigate}
                      >
                        {entry.label}
                      </MenuAnchor>
                    </li>
                  );
                }

                return (
                  <li key={entry.id}>
                    <button
                      type="button"
                      className={rowClass}
                      style={rowStyle}
                      aria-expanded={selected}
                      onMouseEnter={() => setActiveId(entry.id)}
                      onFocus={() => setActiveId(entry.id)}
                    >
                      {entry.label}
                      <RowChevron />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {active ? (
            <div
              className="w-[22.5rem] max-h-[min(38rem,calc(100vh-4.5rem))] self-stretch overflow-y-auto px-8 py-8"
              style={{ backgroundColor: '#eef6fc' }}
              onMouseEnter={() => setActiveId(active.id)}
            >
              {active.icon ? (
                <img src={active.icon} alt="" className="mb-4 h-10 w-10 object-contain" />
              ) : null}
              <h3 className="m-0 text-xl font-semibold" style={{ color: '#032d60' }}>
                {active.title}
              </h3>
              <p className="mt-2 mb-4 text-sm leading-6" style={{ color: '#032d60' }}>
                {active.description}
              </p>
              <MenuAnchor
                item={active}
                className="text-sm font-semibold underline underline-offset-2"
                style={{ color: '#0b5fff' }}
                onNavigate={onNavigate}
              >
                {active.cta}
              </MenuAnchor>
              {active.links.length ? (
                <ul className="m-0 mt-6 list-none space-y-3 p-0">
                  {active.links.map((link) => (
                    <li key={`${active.id}-${link.label}`}>
                      <MenuAnchor
                        item={link}
                        className="block text-[0.95rem] font-semibold no-underline"
                        style={{ color: '#032d60' }}
                        onNavigate={onNavigate}
                      >
                        {link.label}
                      </MenuAnchor>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default ProductsMenu;
