import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { agentforceSubnav, agentforceWatchDemos } from '../../data/agentforcePage.js';

function MenuLink({ link, onClick }) {
  const className = 'block rounded px-3 py-2.5 text-sm font-semibold no-underline hover:bg-[#e7f3fe]';
  if (link.external) {
    return (
      <a href={link.href} target="_blank" rel="noreferrer" className={className} style={{ color: '#032d60' }} onClick={onClick}>
        {link.label}
      </a>
    );
  }
  return (
    <Link to={link.href} className={className} style={{ color: '#032d60' }} onClick={onClick}>
      {link.label}
    </Link>
  );
}

export default function AgentforceSubnav() {
  const [openMenu, setOpenMenu] = useState('');
  const { pathname } = useLocation();

  return (
    <nav
      className="sticky top-14 z-30 border-b border-[#e5e5e5] bg-white lg:top-16"
      aria-label="Agentforce"
      onMouseLeave={() => setOpenMenu('')}
    >
      <div className="container-page flex items-center justify-between gap-4 py-2">
        <div className="flex min-w-0 items-center gap-1">
          <Link
            to="/products/agentforce"
            className="mr-3 shrink-0 text-lg font-semibold no-underline"
            style={{ color: '#032d60' }}
            onClick={() => setOpenMenu('')}
          >
            Agentforce
          </Link>
          {agentforceSubnav.map((item) => {
            const open = openMenu === item.id;
            const current = item.href && pathname === item.href;
            return (
              <div
                key={item.id}
                className="relative shrink-0"
                onMouseEnter={() => setOpenMenu(item.links ? item.id : '')}
              >
                {item.links && item.href ? (
                  <div className="inline-flex items-center">
                    <Link
                      to={item.href}
                      className="nav-link rounded-md px-2.5 py-2 no-underline"
                      style={current ? { boxShadow: 'inset 0 -2px 0 #032d60' } : undefined}
                      aria-current={current ? 'page' : undefined}
                      onClick={() => setOpenMenu('')}
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      className="nav-link rounded-md px-1 py-2"
                      aria-label={`${item.label} menu`}
                      aria-expanded={open}
                      aria-haspopup="true"
                      onClick={() => setOpenMenu(open ? '' : item.id)}
                    >
                      ▾
                    </button>
                  </div>
                ) : item.links ? (
                  <button
                    type="button"
                    className="nav-link inline-flex items-center gap-1 rounded-md px-2.5 py-2"
                    aria-expanded={open}
                    aria-haspopup="true"
                    onClick={() => setOpenMenu(open ? '' : item.id)}
                  >
                    {item.label}
                    <span aria-hidden="true">▾</span>
                  </button>
                ) : (
                  <Link
                    to={item.href}
                    className="nav-link inline-flex rounded-md px-2.5 py-2 no-underline"
                    style={current ? { boxShadow: 'inset 0 -2px 0 #032d60' } : undefined}
                    aria-current={current ? 'page' : undefined}
                    onClick={() => setOpenMenu('')}
                  >
                    {item.label}
                  </Link>
                )}
                {item.links && open ? (
                  <div className="absolute top-full left-0 z-50 pt-2">
                    <div className="min-w-60 rounded-md bg-white p-2 shadow-[0_16px_40px_rgb(3_45_96/0.16)]">
                      {item.links.map((link) => (
                        <MenuLink key={link.label} link={link} onClick={() => setOpenMenu('')} />
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
        <a
          href={agentforceWatchDemos.href}
          target="_blank"
          rel="noreferrer"
          className="hidden shrink-0 rounded-full border border-[#032d60] px-4 py-2 text-sm font-semibold no-underline hover:bg-[#f3f6f9] sm:inline-flex"
          style={{ color: '#032d60' }}
        >
          {agentforceWatchDemos.label}
        </a>
      </div>
    </nav>
  );
}
